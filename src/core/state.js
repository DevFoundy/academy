/*
 * Learner state: shape, normalisation, legacy migration and cross-device merge.
 * Pure module — persistence lives in store.js, sync in services/sync.js.
 *
 * Every user-visible fact carries a timestamp so two devices can be merged
 * field-by-field without a stale device erasing newer progress.
 */

import { mergeDay, trimDays } from "./activity.js";
import { mergeCard } from "./review.js";
import { emptyProfile, normalizeProfile, normalizePrefs } from "./profile.js";

export const STATE_VERSION = 2;
export const MAX_RECENT = 20;
export const MAX_PRACTICE = 300;
export const MAX_VERSIONS = 20; // Prompt Lab

export function emptyState() {
  return {
    version: STATE_VERSION,
    profile: emptyProfile(), // see core/profile.js (name, bio, accent, avatar choice, subjects, mascot outfit)
    courses: {},
    notes: {}, // "course/lesson" → { text, updatedAt }
    bookmarks: {}, // "course/lesson" → { on, at }
    recent: [], // [{ course, lesson, at }] newest first
    practice: [], // [{ id, kind, course, ref, label, passed, score, at }]
    certificates: {}, // courseId → { id, name, issuedAt, courseTitle, skills, hours, fingerprint }
    labs: {}, // labId → small saved state (e.g. prompt versions)
    prefs: { theme: "", mascot: "full", updatedAt: 0 }, // synced learning preferences
    migratedFrom: null,
    updatedAt: 0,
  };
}

export function emptyCourse() {
  // lessons: completed only ({ completedAt, at }); undone: lessonId → time it was un-marked (tombstone)
  return { enrolledAt: 0, lastLesson: null, lastAt: 0, lessons: {}, undone: {}, checks: {}, exercises: {}, assessments: {}, project: { milestones: {} }, completedAt: 0 };
}

const obj = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v : {});
const arr = (v) => (Array.isArray(v) ? v : []);
const num = (v) => (Number.isFinite(v) ? v : 0);

/** Fields that only ever hold a number, wherever they appear in a save. */
const NUMBERS = new Set([
  "at", "completedAt", "updatedAt", "enrolledAt", "lastAt", "passedAt", "issuedAt", "goalAt", "onAt",
  "score", "best", "attempts", "avg", "correct", "total",
]);
const isText = (v) => typeof v === "string" || Array.isArray(v);
/**
 * Pages print these numbers as they are, so text in their place (from an edited
 * backup, say) could carry markup. Drop it, at any depth. Healthy data is
 * returned as it came, not copied. An object under one of these names is kept:
 * it can be an entry whose id happens to be "score".
 */
function numbersOnly(v) {
  if (!v || typeof v !== "object") return v;
  let out = v;
  for (const [k, x] of Object.entries(v)) {
    const bad = !Array.isArray(v) && NUMBERS.has(k) && isText(x);
    const y = bad ? undefined : numbersOnly(x);
    if (y === x) continue;
    if (out === v) out = Array.isArray(v) ? [...v] : { ...v };
    if (bad) delete out[k];
    else out[k] = y;
  }
  return out;
}
const assessment = (a) => (Number.isFinite(obj(a).best) && Number.isFinite(obj(a).attempts) ? a : { ...obj(a), best: num(obj(a).best), attempts: num(obj(a).attempts) });

/** Coerce anything (old saves, synced docs, imports) into a valid state. */
export function normalizeState(raw) {
  const input = numbersOnly(raw);
  const base = emptyState();
  const s = obj(input);
  base.profile = normalizeProfile(s.profile);
  for (const [id, c] of Object.entries(obj(s.courses))) {
    const e = emptyCourse();
    const src = obj(c);
    base.courses[id] = {
      ...e,
      enrolledAt: num(src.enrolledAt),
      lastLesson: typeof src.lastLesson === "string" ? src.lastLesson : null,
      lastAt: num(src.lastAt),
      lessons: obj(src.lessons),
      undone: obj(src.undone),
      checks: obj(src.checks),
      exercises: obj(src.exercises),
      assessments: Object.fromEntries(Object.entries(obj(src.assessments)).map(([k, a]) => [k, assessment(a)])),
      project: { milestones: obj(obj(src.project).milestones) },
      completedAt: num(src.completedAt),
    };
  }
  base.notes = obj(s.notes);
  base.bookmarks = obj(s.bookmarks);
  base.recent = arr(s.recent).filter((r) => r && r.course && r.lesson).slice(0, MAX_RECENT);
  base.practice = arr(s.practice).filter((p) => p && p.id).slice(0, MAX_PRACTICE);
  base.certificates = obj(s.certificates);
  base.labs = obj(s.labs);
  base.prefs = normalizePrefs(s.prefs);
  base.migratedFrom = s.migratedFrom || null;
  base.updatedAt = num(s.updatedAt);
  return base;
}

/* ------------------------------------------------------------ legacy (v1) */

/**
 * Convert the original single-course save ("devfoundy-academy-v1") into v2.
 * `legacyMap` maps old lesson ids ("1-1") → new lesson ids in the rebuilt
 * flagship course. Quizzes are not carried over (the assessments changed);
 * lesson completions, bookmarks, the reflection note and position are.
 */
export function migrateLegacy(v1, legacyMap, courseId = "ai-assisted-development", now = Date.now()) {
  const s = emptyState();
  const old = obj(v1);
  const c = emptyCourse();
  const map = (id) => legacyMap[id] || null;
  const completed = arr(old.completed).map(map).filter(Boolean);
  completed.forEach((lid) => (c.lessons[lid] = { completedAt: now }));
  const last = map(old.last);
  if (completed.length || last) {
    c.enrolledAt = now;
    c.lastLesson = last || completed[completed.length - 1] || null;
    c.lastAt = now;
    s.courses[courseId] = c;
  }
  arr(old.bookmarks).map(map).filter(Boolean).forEach((lid) => (s.bookmarks[`${courseId}/${lid}`] = { on: true, at: now }));
  const reflection = obj(old.notes).reflection;
  const reflectionLesson = map("6-3");
  if (typeof reflection === "string" && reflection.trim() && reflectionLesson) s.notes[`${courseId}/${reflectionLesson}`] = { text: reflection, updatedAt: now };
  s.migratedFrom = { version: 1, at: now, lessons: completed.length, quizzesNotMigrated: Object.values(obj(old.quizzes)).filter(Boolean).length };
  s.updatedAt = now;
  return s;
}

/* -------------------------------------------------------------- merging */

// Newest wins; exact timestamp ties are broken by content so every device
// picks the same winner (keeps the merge commutative → devices converge).
const tieBreak = (a, b) => (canonicalJSON(b) > canonicalJSON(a) ? b : a);
const newer = (a, b, key) => {
  const x = num(obj(a)[key]);
  const y = num(obj(b)[key]);
  return y > x ? b : x > y ? a : tieBreak(a, b);
};

function mergeKeyed(a, b, pick) {
  const out = { ...obj(a) };
  for (const [k, v] of Object.entries(obj(b))) out[k] = k in out ? pick(out[k], v) : v;
  return out;
}

function mergeCourse(a, b) {
  const x = { ...emptyCourse(), ...obj(a) };
  const y = { ...emptyCourse(), ...obj(b) };
  const earliest = (p, q) => (p && q ? Math.min(p, q) : p || q || 0);
  const lastFrom = newer({ lastAt: x.lastAt, lastLesson: x.lastLesson }, { lastAt: y.lastAt, lastLesson: y.lastLesson }, "lastAt");
  // Completions win unless a later, explicit "mark as not done" exists on any device.
  const undone = mergeKeyed(x.undone, y.undone, (p, q) => Math.max(num(p), num(q)));
  const lessons = mergeKeyed(x.lessons, y.lessons, (p, q) => ({
    completedAt: earliest(num(p.completedAt), num(q.completedAt)),
    at: Math.max(num(p.at) || num(p.completedAt), num(q.at) || num(q.completedAt)),
  }));
  for (const [id, l] of Object.entries(lessons)) if (num(undone[id]) > (num(l.at) || num(l.completedAt))) delete lessons[id];
  return {
    enrolledAt: earliest(x.enrolledAt, y.enrolledAt),
    lastLesson: lastFrom.lastLesson,
    lastAt: Math.max(num(x.lastAt), num(y.lastAt)),
    lessons,
    undone,
    checks: mergeKeyed(x.checks, y.checks, (p, q) => {
      const rp = num(p.correct) / Math.max(1, num(p.total));
      const rq = num(q.correct) / Math.max(1, num(q.total));
      return rq > rp ? q : rp > rq ? p : newer(p, q, "at");
    }),
    exercises: mergeKeyed(x.exercises, y.exercises, (p, q) => (q.passed && !p.passed ? q : p.passed && !q.passed ? p : newer(p, q, "at"))),
    // Best score wins; passed if passed anywhere. Attempts take the max so the
    // merge stays idempotent (summing would grow on every sync round-trip).
    assessments: mergeKeyed(x.assessments, y.assessments, (p, q) => ({
      best: Math.max(num(p.best), num(q.best)),
      passed: !!(p.passed || q.passed),
      attempts: Math.max(num(p.attempts), num(q.attempts)),
      at: Math.max(num(p.at), num(q.at)),
      passedAt: earliest(p.passedAt, q.passedAt),
    })),
    project: { milestones: mergeKeyed(obj(x.project).milestones, obj(y.project).milestones, (p, q) => newer(p, q, "at")) },
    completedAt: earliest(x.completedAt, y.completedAt),
  };
}

/**
 * Union of saved Prompt Lab versions, oldest first, newest MAX_VERSIONS kept.
 * There are no tombstones: the lab has no "delete version", so none is needed.
 * If one is ever added, it must record what was deleted or a merge brings it back.
 */
export function mergeVersions(a, b) {
  const byKey = new Map();
  for (const v of [...arr(a), ...arr(b)]) {
    if (!v || typeof v !== "object" || !v.parts || typeof v.parts !== "object") continue;
    const k = `${String(num(v.at)).padStart(16, "0")}|${canonicalJSON(v.parts)}`;
    const prev = byKey.get(k);
    if (!prev) byKey.set(k, v);
    else {
      const evaluation = prev.evaluation && v.evaluation ? newer(prev.evaluation, v.evaluation, "at") : prev.evaluation || v.evaluation;
      const kept = tieBreak(prev, v);
      byKey.set(k, evaluation ? { ...kept, evaluation } : kept);
    }
  }
  return [...byKey.entries()].sort(([p], [q]) => (p < q ? -1 : p > q ? 1 : 0)).slice(-MAX_VERSIONS).map(([, v]) => v);
}

/** When each Code Lab draft was last edited. Drafts saved before `draftAt` existed use the lab's own time. */
export function draftTimes(code) {
  const { drafts, draftAt, updatedAt } = obj(code);
  return Object.fromEntries(Object.keys(obj(drafts)).map((lang) => [lang, num(obj(draftAt)[lang]) || num(updatedAt)]));
}

/** The newer lab save wins, except for collections of finished work, which are combined. */
function mergeLab(a, b) {
  const p = obj(a);
  const q = obj(b);
  const out = { ...newer(p, q, "updatedAt") };
  if (p.versions || q.versions) out.versions = mergeVersions(p.versions, q.versions);
  for (const f of ["solved", "fixed", "passed"]) {
    if (p[f] || q[f]) out[f] = mergeKeyed(p[f], q[f], (x, y) => (x && y ? tieBreak(x, y) : x || y));
  }
  // Learning days and review cards are facts from different days and devices, so they are combined one by one.
  if (p.days || q.days) out.days = trimDays(mergeKeyed(p.days, q.days, mergeDay));
  if (p.cards || q.cards) out.cards = mergeKeyed(p.cards, q.cards, mergeCard);
  // A chosen setting carries its own time: saving a card later mustn't undo a choice made on another device.
  for (const f of ["goal", "on"]) {
    const from = newer({ v: p[f] ?? null, at: p[`${f}At`] }, { v: q[f] ?? null, at: q[`${f}At`] }, "at");
    if (p[`${f}At`] || q[`${f}At`]) [out[f], out[`${f}At`]] = [from.v, from.at];
  }
  if (p.drafts || q.drafts) {
    const [tp, tq] = [draftTimes(p), draftTimes(q)];
    const timed = (lab, times) => Object.fromEntries(Object.entries(obj(lab.drafts)).map(([lang, text]) => [lang, { text, at: times[lang] }]));
    const best = mergeKeyed(timed(p, tp), timed(q, tq), (x, y) => newer(x, y, "at"));
    out.drafts = Object.fromEntries(Object.entries(best).map(([lang, d]) => [lang, d.text]));
    out.draftAt = Object.fromEntries(Object.entries(best).map(([lang, d]) => [lang, d.at]));
  }
  // A tab still running the previous version keeps whichever lab is newer, whole. Date the combined one after
  // both, so that tab can't replace it with a copy that is missing days or cards. Merging it again adds nothing.
  const facts = (lab) => canonicalJSON(["days", "cards", "goal", "goalAt", "on", "onAt"].map((f) => lab[f]));
  if (facts(out) !== facts(newer(p, q, "updatedAt"))) out.updatedAt = Math.max(num(p.updatedAt), num(q.updatedAt)) + 1;
  return out;
}

/** Merge two states (e.g. this device and the account copy). Commutative for completions. */
export function mergeStates(aIn, bIn) {
  const a = normalizeState(aIn);
  const b = normalizeState(bIn);
  const out = emptyState();
  out.profile = newer(a.profile, b.profile, "updatedAt");
  const ids = new Set([...Object.keys(a.courses), ...Object.keys(b.courses)]);
  for (const id of ids) out.courses[id] = a.courses[id] && b.courses[id] ? mergeCourse(a.courses[id], b.courses[id]) : a.courses[id] || b.courses[id];
  out.notes = mergeKeyed(a.notes, b.notes, (p, q) => newer(p, q, "updatedAt"));
  out.bookmarks = mergeKeyed(a.bookmarks, b.bookmarks, (p, q) => newer(p, q, "at"));
  const recent = new Map();
  for (const r of [...a.recent, ...b.recent]) {
    const k = `${r.course}/${r.lesson}`;
    recent.set(k, recent.has(k) ? newer(recent.get(k), r, "at") : r);
  }
  out.recent = [...recent.values()].sort((p, q) => q.at - p.at || `${p.course}/${p.lesson}`.localeCompare(`${q.course}/${q.lesson}`)).slice(0, MAX_RECENT);
  const practice = new Map();
  for (const p of [...a.practice, ...b.practice]) practice.set(p.id, practice.has(p.id) ? tieBreak(practice.get(p.id), p) : p);
  out.practice = [...practice.values()].sort((p, q) => q.at - p.at || String(p.id).localeCompare(String(q.id))).slice(0, MAX_PRACTICE);
  // Keep the first-issued certificate record (its ID/fingerprint must stay stable).
  out.certificates = mergeKeyed(a.certificates, b.certificates, (p, q) => {
    const x = num(p.issuedAt) || Infinity;
    const y = num(q.issuedAt) || Infinity;
    return x < y ? p : y < x ? q : tieBreak(p, q);
  });
  out.labs = mergeKeyed(a.labs, b.labs, mergeLab);
  out.prefs = newer(a.prefs, b.prefs, "updatedAt");
  out.migratedFrom = a.migratedFrom && b.migratedFrom ? tieBreak(a.migratedFrom, b.migratedFrom) : a.migratedFrom || b.migratedFrom;
  out.updatedAt = Math.max(a.updatedAt, b.updatedAt);
  return out;
}

/* --------------------------------------------------------- comparison */

/** Key-order-independent serialisation (Firestore does not preserve map key order). */
export function canonicalJSON(v) {
  if (Array.isArray(v)) return `[${v.map(canonicalJSON).join(",")}]`;
  if (v && typeof v === "object") return `{${Object.keys(v).sort().filter((k) => v[k] !== undefined).map((k) => `${JSON.stringify(k)}:${canonicalJSON(v[k])}`).join(",")}}`;
  return JSON.stringify(v ?? null);
}
export const sameState = (a, b) => canonicalJSON(normalizeState(a)) === canonicalJSON(normalizeState(b));

/**
 * Short fingerprint of what a learner has done, ignoring theme and display
 * name. Tells us whether guest progress has changed since a learner chose to
 * keep it separate.
 */
export function progressFingerprint(s) {
  const { courses, notes, bookmarks, practice, certificates, labs } = normalizeState(s);
  const text = canonicalJSON({ courses, notes, bookmarks, practice, certificates, labs });
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h * 33) ^ text.charCodeAt(i)) >>> 0;
  return `${text.length.toString(36)}-${h.toString(36)}`;
}

/** True when a state holds anything worth keeping (used for guest → account migration). */
export function hasProgress(s) {
  const st = normalizeState(s);
  return Object.keys(st.courses).length > 0 || Object.keys(st.notes).length > 0 || Object.values(st.bookmarks).some((b) => b && b.on) || st.practice.length > 0 || Object.keys(st.certificates).length > 0 || Object.keys(st.labs).length > 0;
}
