/*
 * Learner state: shape, normalisation, legacy migration and cross-device merge.
 * Pure module — persistence lives in store.js, sync in services/sync.js.
 *
 * Every user-visible fact carries a timestamp so two devices can be merged
 * field-by-field without a stale device erasing newer progress.
 */

export const STATE_VERSION = 2;
export const MAX_RECENT = 20;
export const MAX_PRACTICE = 300;

export function emptyState() {
  return {
    version: STATE_VERSION,
    profile: { displayName: "", updatedAt: 0 },
    courses: {},
    notes: {}, // "course/lesson" → { text, updatedAt }
    bookmarks: {}, // "course/lesson" → { on, at }
    recent: [], // [{ course, lesson, at }] newest first
    practice: [], // [{ id, kind, course, ref, label, passed, score, at }]
    certificates: {}, // courseId → { id, name, issuedAt, courseTitle, skills, hours, fingerprint }
    labs: {}, // labId → small saved state (e.g. prompt versions)
    migratedFrom: null,
    updatedAt: 0,
  };
}

export function emptyCourse() {
  return { enrolledAt: 0, lastLesson: null, lastAt: 0, lessons: {}, checks: {}, exercises: {}, assessments: {}, project: { milestones: {} }, completedAt: 0 };
}

const obj = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v : {});
const arr = (v) => (Array.isArray(v) ? v : []);
const num = (v) => (Number.isFinite(v) ? v : 0);

/** Coerce anything (old saves, synced docs, imports) into a valid state. */
export function normalizeState(input) {
  const base = emptyState();
  const s = obj(input);
  base.profile = { displayName: String(obj(s.profile).displayName || "").slice(0, 80), updatedAt: num(obj(s.profile).updatedAt) };
  for (const [id, c] of Object.entries(obj(s.courses))) {
    const e = emptyCourse();
    const src = obj(c);
    base.courses[id] = {
      ...e,
      enrolledAt: num(src.enrolledAt),
      lastLesson: typeof src.lastLesson === "string" ? src.lastLesson : null,
      lastAt: num(src.lastAt),
      lessons: obj(src.lessons),
      checks: obj(src.checks),
      exercises: obj(src.exercises),
      assessments: obj(src.assessments),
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

const newer = (a, b, key) => (num(obj(b)[key]) > num(obj(a)[key]) ? b : a);

function mergeKeyed(a, b, pick) {
  const out = { ...obj(a) };
  for (const [k, v] of Object.entries(obj(b))) out[k] = k in out ? pick(out[k], v) : v;
  return out;
}

function mergeCourse(a, b) {
  const x = { ...emptyCourse(), ...obj(a) };
  const y = { ...emptyCourse(), ...obj(b) };
  const earliest = (p, q) => (p && q ? Math.min(p, q) : p || q || 0);
  const lastFrom = num(y.lastAt) > num(x.lastAt) ? y : x;
  return {
    enrolledAt: earliest(x.enrolledAt, y.enrolledAt),
    lastLesson: lastFrom.lastLesson,
    lastAt: Math.max(num(x.lastAt), num(y.lastAt)),
    // A completed lesson stays completed; keep the earliest completion time.
    lessons: mergeKeyed(x.lessons, y.lessons, (p, q) => ({ completedAt: earliest(p.completedAt, q.completedAt) })),
    checks: mergeKeyed(x.checks, y.checks, (p, q) => (num(q.correct) / Math.max(1, num(q.total)) > num(p.correct) / Math.max(1, num(p.total)) ? q : p)),
    exercises: mergeKeyed(x.exercises, y.exercises, (p, q) => (q.passed && !p.passed ? q : p.passed && !q.passed ? p : newer(p, q, "at"))),
    // Best score wins; attempts add up; passed if passed anywhere.
    assessments: mergeKeyed(x.assessments, y.assessments, (p, q) => ({
      best: Math.max(num(p.best), num(q.best)),
      passed: !!(p.passed || q.passed),
      attempts: num(p.attempts) + num(q.attempts),
      at: Math.max(num(p.at), num(q.at)),
      passedAt: earliest(p.passedAt, q.passedAt),
    })),
    project: { milestones: mergeKeyed(obj(x.project).milestones, obj(y.project).milestones, (p, q) => newer(p, q, "at")) },
    completedAt: earliest(x.completedAt, y.completedAt),
  };
}

/** Merge two states (e.g. this device and the account copy). Commutative for completions. */
export function mergeStates(aIn, bIn) {
  const a = normalizeState(aIn);
  const b = normalizeState(bIn);
  const out = emptyState();
  out.profile = num(b.profile.updatedAt) > num(a.profile.updatedAt) ? b.profile : a.profile;
  const ids = new Set([...Object.keys(a.courses), ...Object.keys(b.courses)]);
  for (const id of ids) out.courses[id] = a.courses[id] && b.courses[id] ? mergeCourse(a.courses[id], b.courses[id]) : a.courses[id] || b.courses[id];
  out.notes = mergeKeyed(a.notes, b.notes, (p, q) => newer(p, q, "updatedAt"));
  out.bookmarks = mergeKeyed(a.bookmarks, b.bookmarks, (p, q) => newer(p, q, "at"));
  const recent = new Map();
  for (const r of [...a.recent, ...b.recent]) {
    const k = `${r.course}/${r.lesson}`;
    if (!recent.has(k) || recent.get(k).at < r.at) recent.set(k, r);
  }
  out.recent = [...recent.values()].sort((p, q) => q.at - p.at).slice(0, MAX_RECENT);
  const practice = new Map();
  for (const p of [...a.practice, ...b.practice]) practice.set(p.id, p);
  out.practice = [...practice.values()].sort((p, q) => q.at - p.at).slice(0, MAX_PRACTICE);
  out.certificates = mergeKeyed(a.certificates, b.certificates, (p, q) => (num(p.issuedAt) && num(p.issuedAt) <= num(q.issuedAt) ? p : q));
  out.labs = mergeKeyed(a.labs, b.labs, (p, q) => newer(p, q, "updatedAt"));
  out.migratedFrom = a.migratedFrom || b.migratedFrom;
  out.updatedAt = Math.max(a.updatedAt, b.updatedAt);
  return out;
}
