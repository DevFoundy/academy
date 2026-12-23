import { test } from "node:test";
import assert from "node:assert/strict";
import { emptyState, normalizeState, migrateLegacy, mergeStates } from "../src/core/state.js";
import { createStore, STORAGE_KEY, LEGACY_KEY, accountKey } from "../src/core/store.js";
import { awardDraft, certificateFromAward, checkFingerprint } from "../src/core/certificate.js";
import { courseProgress, resumeLesson, certificateStatus, lessonNeighbours, recommendCourses, pathwayProgress } from "../src/core/progress.js";

/** A certificate as claimCertificate() makes it, with a chosen date. */
const createCertificate = ({ issuedAt = Date.now(), evidence, ...draft }) => certificateFromAward({ ...awardDraft(draft), issuedAt }, { evidence });

const memoryStorage = (init = {}) => {
  const data = { ...init };
  return { getItem: (k) => (k in data ? data[k] : null), setItem: (k, v) => (data[k] = String(v)), removeItem: (k) => delete data[k], data };
};

const COURSE = {
  id: "c1",
  status: "published",
  modules: [
    { id: "m1", lessons: [{ id: "a" }, { id: "b" }], assessment: { questions: [] } },
    { id: "m2", lessons: [{ id: "c" }], assessment: { questions: [] } },
  ],
  project: { milestones: [{ id: "p1" }, { id: "p2" }] },
  final: { questions: [] },
};

/* ---------------------------------------------------------------- persistence */
test("store persists, reloads and survives corrupted storage", () => {
  const storage = memoryStorage();
  const s = createStore(storage);
  s.setLessonComplete("c1", "a");
  s.toggleBookmark("c1", "b");
  s.setNote("c1", "a", "remember this");
  const again = createStore(storage);
  assert.ok(again.course("c1").lessons.a.completedAt > 0);
  assert.equal(again.isBookmarked("c1", "b"), true);
  assert.equal(again.getNote("c1", "a"), "remember this");
  const broken = createStore(memoryStorage({ [STORAGE_KEY]: "{not json" }));
  assert.deepEqual(Object.keys(broken.get().courses), []);
});

test("store keeps working when storage throws (e.g. private mode quota)", () => {
  const storage = { getItem: () => null, setItem: () => { throw new Error("QuotaExceeded"); } };
  const s = createStore(storage);
  s.setLessonComplete("c1", "a");
  assert.equal(s.isWritable(), false);
  assert.ok(s.course("c1").lessons.a);
});

test("assessment attempts keep the best score and stay passed", () => {
  const s = createStore(memoryStorage());
  s.recordAssessment("c1", "m1", { percent: 80, passed: true });
  s.recordAssessment("c1", "m1", { percent: 40, passed: false });
  const a = s.course("c1").assessments.m1;
  assert.equal(a.best, 80);
  assert.equal(a.passed, true);
  assert.equal(a.attempts, 2);
  assert.equal(s.get().practice.length, 2);
});

test("normalizeState repairs bad shapes", () => {
  const s = normalizeState({ courses: { x: { lessons: "nope" } }, recent: "bad", profile: { displayName: 42 } });
  assert.deepEqual(s.courses.x.lessons, {});
  assert.deepEqual(s.recent, []);
  assert.equal(s.profile.displayName, "42");
});

/* ---------------------------------------------------------------- migration */
test("v1 progress migrates via legacy ids; quizzes are reported, not copied", () => {
  const v1 = { completed: ["1-1", "2-1", "9-9"], quizzes: { 1: true, 2: true }, bookmarks: ["1-2"], notes: { reflection: "habit tracker" }, last: "2-1" };
  const map = { "1-1": "intro", "1-2": "limits", "2-1": "prompts", "6-3": "independent" };
  const s = migrateLegacy(v1, map, "flagship", 123);
  assert.deepEqual(Object.keys(s.courses.flagship.lessons).sort(), ["intro", "prompts"]);
  assert.equal(s.courses.flagship.lastLesson, "prompts");
  assert.equal(s.bookmarks["flagship/limits"].on, true);
  assert.equal(s.notes["flagship/independent"].text, "habit tracker");
  assert.equal(s.migratedFrom.quizzesNotMigrated, 2);
  assert.equal(s.migratedFrom.lessons, 2);
});

test("store migration runs once, merges and never deletes the v1 key", () => {
  const storage = memoryStorage({ [LEGACY_KEY]: JSON.stringify({ completed: ["1-1"] }) });
  const s = createStore(storage);
  s.setLessonComplete("other-course", "x");
  assert.equal(s.hasLegacy(), true);
  s.migrateFromLegacy({ "1-1": "intro" });
  assert.equal(s.hasLegacy(), false);
  assert.ok(s.course("ai-assisted-development").lessons.intro);
  assert.ok(s.course("other-course").lessons.x, "existing v2 progress kept");
  assert.ok(storage.getItem(LEGACY_KEY), "v1 data preserved");
});

/* ---------------------------------------------------------------- merge */
test("merge keeps completions from both devices and the earliest completion time", () => {
  const a = emptyState();
  a.courses.c1 = { lessons: { a: { completedAt: 50 } }, assessments: { m1: { best: 60, passed: false, attempts: 1, at: 10 } }, lastLesson: "a", lastAt: 100, enrolledAt: 5, checks: {}, exercises: {}, project: { milestones: {} } };
  const b = emptyState();
  b.courses.c1 = { lessons: { a: { completedAt: 20 }, b: { completedAt: 30 } }, assessments: { m1: { best: 90, passed: true, attempts: 2, at: 20, passedAt: 20 } }, lastLesson: "b", lastAt: 200, enrolledAt: 9, checks: {}, exercises: {}, project: { milestones: {} } };
  const m = mergeStates(a, b);
  assert.deepEqual(Object.keys(m.courses.c1.lessons).sort(), ["a", "b"]);
  assert.equal(m.courses.c1.lessons.a.completedAt, 20);
  assert.equal(m.courses.c1.assessments.m1.best, 90);
  assert.equal(m.courses.c1.assessments.m1.passed, true);
  assert.equal(m.courses.c1.assessments.m1.attempts, 2, "max, not sum: merge must be idempotent");
  assert.equal(m.courses.c1.lastLesson, "b", "most recent position wins");
  assert.equal(m.courses.c1.enrolledAt, 5);
});

test("merge: newest note, bookmark and milestone win; stale device can't erase them", () => {
  const a = emptyState();
  const b = emptyState();
  a.notes["c/l"] = { text: "old", updatedAt: 1 };
  b.notes["c/l"] = { text: "new", updatedAt: 2 };
  a.bookmarks["c/l"] = { on: true, at: 5 };
  b.bookmarks["c/l"] = { on: false, at: 9 };
  a.recent = [{ course: "c", lesson: "l", at: 3 }];
  b.recent = [{ course: "c", lesson: "l", at: 7 }, { course: "c", lesson: "m", at: 4 }];
  const m = mergeStates(a, b);
  assert.equal(m.notes["c/l"].text, "new");
  assert.equal(m.bookmarks["c/l"].on, false);
  assert.deepEqual(m.recent.map((r) => [r.lesson, r.at]), [["l", 7], ["m", 4]]);
  assert.deepEqual(mergeStates(b, a).notes, m.notes, "merge is symmetric for notes");
});

test("merge keeps the earliest-issued certificate", () => {
  const a = emptyState();
  const b = emptyState();
  a.certificates.c1 = { id: "A", issuedAt: 100 };
  b.certificates.c1 = { id: "B", issuedAt: 50 };
  assert.equal(mergeStates(a, b).certificates.c1.id, "B");
  assert.equal(mergeStates(b, a).certificates.c1.id, "B");
});

/* ---------------------------------------------------------------- progress */
test("course progress counts lessons, assessments and milestones", () => {
  const c = { lessons: { a: {}, b: {} }, assessments: { m1: { passed: true } }, project: { milestones: { p1: { done: true } } } };
  const p = courseProgress(COURSE, c);
  assert.equal(p.lessonsDone, 2);
  assert.equal(p.assessmentsTotal, 3);
  assert.equal(p.assessmentsPassed, 1);
  assert.equal(p.milestonesDone, 1);
  assert.equal(p.percent, Math.round((4 / 8) * 100));
  assert.equal(p.complete, false);
  assert.equal(courseProgress(COURSE, null).percent, 0);
});

test("resume picks the next unfinished lesson after the last one viewed", () => {
  assert.equal(resumeLesson(COURSE, null), "a");
  assert.equal(resumeLesson(COURSE, { lastLesson: "b", lessons: {} }), "b");
  assert.equal(resumeLesson(COURSE, { lastLesson: "a", lessons: { a: {} } }), "b");
  assert.equal(resumeLesson(COURSE, { lastLesson: "c", lessons: { a: {}, b: {}, c: {} } }), "c");
  assert.deepEqual(lessonNeighbours(COURSE, "b").next.lesson.id, "c");
  assert.equal(lessonNeighbours(COURSE, "a").prev, null);
});

test("certificates require every lesson, assessment and milestone", () => {
  const all = { lessons: { a: {}, b: {}, c: {} }, assessments: { m1: { passed: true }, m2: { passed: true }, final: { passed: true } }, project: { milestones: { p1: { done: true }, p2: { done: true } } } };
  assert.equal(certificateStatus(COURSE, all).eligible, true);
  const missing = certificateStatus(COURSE, { ...all, assessments: { m1: { passed: true } } });
  assert.equal(missing.eligible, false);
  assert.ok(missing.missing.some((m) => m.includes("final")));
  assert.equal(certificateStatus({ ...COURSE, status: "draft" }, all).eligible, false, "drafts never certify");
});

test("recommendations skip started and unpublished courses", () => {
  const catalog = [
    { id: "x", status: "published", level: "beginner", prerequisites: [] },
    { id: "y", status: "published", level: "intermediate", prerequisites: ["x"] },
    { id: "z", status: "draft", level: "beginner", prerequisites: [] },
  ];
  const state = { courses: { x: { completedAt: 1 } } };
  assert.deepEqual(recommendCourses(catalog, state).map((c) => c.id), ["y"]);
  const byId = new Map(catalog.map((c) => [c.id, { ...c, modules: [] }]));
  const pp = pathwayProgress({ courses: ["x", "y", "z"] }, byId, state);
  assert.equal(pp.available, 2);
  assert.equal(pp.done, 1);
});

test("deleting data is final: legacy progress is not re-migrated afterwards", () => {
  const storage = memoryStorage({ [LEGACY_KEY]: JSON.stringify({ completed: ["1-1"] }) });
  const s = createStore(storage);
  s.migrateFromLegacy({ "1-1": "intro" });
  assert.ok(s.course("ai-assisted-development"));
  s.reset();
  const after = createStore(storage);
  assert.equal(after.hasLegacy(), false);
  assert.deepEqual(Object.keys(after.get().courses), []);
});

test("every write — including silent ones like notes — reaches persist hooks (sync)", () => {
  const s = createStore(memoryStorage());
  let calls = 0;
  const off = s.onPersist(() => calls++);
  let notified = 0;
  s.subscribe(() => notified++);
  s.setNote("c1", "a", "hello");
  s.visitLesson("c1", "a");
  s.recordPractice({ kind: "lab", ref: "x", passed: true });
  assert.equal(calls, 3);
  assert.equal(notified, 0, "silent writes don't re-render views");
  s.replace(s.get(), { fromSync: true });
  assert.equal(calls, 4);
  off();
  s.setNote("c1", "a", "again");
  assert.equal(calls, 4);
});

test("text can't take the place of a number, so a crafted backup carries no markup to the page", () => {
  const bad = "<img src=x onerror=alert(1)>";
  const s = normalizeState({
    practice: [{ id: "x", label: "x", at: 1, score: bad }, { id: "y", at: [bad], score: 80 }],
    courses: { c: { assessments: { final: { best: bad, attempts: [bad], passed: true }, m: { best: 90, attempts: 2 } }, lessons: { score: { completedAt: 5 } } } },
    labs: { prompt: { versions: [{ at: 1, parts: { role: "a" }, evaluation: { avg: bad } }] } },
  });
  assert.ok(!JSON.stringify(s).includes("<img"));
  assert.deepEqual(s.practice, [{ id: "x", label: "x", at: 1 }, { id: "y", score: 80 }]);
  assert.deepEqual(s.courses.c.assessments, { final: { best: 0, attempts: 0, passed: true }, m: { best: 90, attempts: 2 } });
  assert.deepEqual(s.courses.c.lessons, { score: { completedAt: 5 } }, "a lesson may be called score");
  assert.deepEqual(s.labs.prompt.versions[0].parts, { role: "a" });
});

test("a healthy save passes through unchanged, and its certificate still verifies", async () => {
  const cert = await createCertificate({ course: { id: "c", title: "C", skills: ["x"] }, name: "A B", hours: 9.5 });
  const data = {};
  const store = createStore({ getItem: (k) => data[k] ?? null, setItem: (k, v) => (data[k] = v), removeItem: (k) => delete data[k] });
  store.useBucket(accountKey("ana")); // certificates are only kept in an account
  store.visitLesson("c", "a");
  store.recordCheck("c", "a", 2, 3);
  store.recordAssessment("c", "final", { score: 88, percent: 88, passed: true });
  store.setMilestone("c", "p", true);
  store.markCourseComplete("c");
  store.setNote("c", "a", "Note");
  store.recordPractice({ label: "Q", kind: "lab", score: 75, passed: true });
  store.saveLab("prompt", { current: { role: "x", format: "y" }, versions: [{ at: 1, parts: { role: "x" }, evaluation: { avg: 4 } }] });
  store.saveLab("sql", { solved: { a: true } });
  store.saveCertificate(cert);
  const saved = JSON.parse(JSON.stringify(store.get()));
  const again = normalizeState(JSON.parse(JSON.stringify(saved)));
  assert.deepEqual(JSON.parse(JSON.stringify(again)), saved);
  assert.equal(await checkFingerprint(again.certificates.c), true);
});
