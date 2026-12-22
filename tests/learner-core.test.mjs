import { test } from "node:test";
import assert from "node:assert/strict";
import { emptyState, emptyCourse, normalizeState } from "../src/core/state.js";
import { nextAction, courseStep, stepCta, stepTitle, recommendReason, suggestCourses, AWAY_DAYS } from "../src/core/next-action.js";
import { mixCourses, earlyCards, sessionOrder, resolveCards, setAside, dueLabel, upcoming, spread } from "../src/core/review-session.js";
import { cardId, reviewSummary, unpack, schedule } from "../src/core/review.js";
import { listNotes, filterNotes, notesMarkdown } from "../src/core/notes-export.js";
import { achievements, learningStats, learningWeeks } from "../src/core/achievements.js";
import { mergeStates } from "../src/core/state.js";

const DAY = 86_400_000;
const NOW = new Date(2026, 11, 22, 15).getTime();
const lesson = (id) => ({ id, title: `Lesson ${id}` });
const entry = (id, extra = {}) => ({ id, status: "published", title: `Course ${id}`, level: "beginner", school: "ai", prerequisites: [], projectTitle: "A thing", modules: [{ id: "m1", title: "One", lessons: [lesson("a"), lesson("b")] }, { id: "m2", title: "Two", lessons: [lesson("c")] }], ...extra });
const X = entry("x");
const Y = entry("y", { prerequisites: ["x"], level: "intermediate" });
const catalog = [X, Y];
const catalogById = new Map(catalog.map((c) => [c.id, c]));
const opts = { catalog, catalogById, now: NOW };
const done = (...ids) => Object.fromEntries(ids.map((id, i) => [id, { completedAt: NOW - DAY + i, at: NOW - DAY + i }]));
const withCourse = (c, labs = {}) => ({ ...emptyState(), courses: { x: { ...emptyCourse(), enrolledAt: 1, lastAt: NOW - 1000, ...c } }, labs });
const dueReview = (n, at = NOW - DAY) => ({ review: { cards: Object.fromEntries(Array.from({ length: n }, (_, i) => [`x/a/${i}`, `1|${at}|1|1`])) } });
const pass = { best: 90, passed: true, attempts: 1, at: NOW };

test("next step: a new learner is offered a course, with a reason that is true", () => {
  const a = nextAction(emptyState(), opts);
  assert.equal(a.kind, "start");
  assert.equal(a.course.id, "x");
  assert.equal(a.href, "#/course/x");
  assert.match(a.reason, /No other course needed/);
  assert.match(recommendReason(Y, emptyState(), catalogById), /Best after Course x/);
  assert.match(recommendReason(Y, withCourse({ completedAt: 5 }), catalogById), /Builds on Course x, which you've finished/);
});

test("next step: resume the open lesson, then the next one", () => {
  const a = nextAction(withCourse({ lessons: done("a"), lastLesson: "b" }), opts);
  assert.deepEqual([a.kind, a.href, a.cta], ["resume", "#/learn/x/b", "Resume lesson 2"]);
  assert.match(a.reason, /haven't marked it complete/);
  assert.match(nextAction(withCourse({ lessons: done("a"), lastLesson: "a" }), opts).reason, /after the 1 lesson you've finished/);
  assert.equal(nextAction(withCourse({}), opts).cta, "Start lesson 1");
});

test("next step: a failed assessment leads until the learner moves on, then returns", () => {
  const failed = { m1: { best: 55, passed: false, attempts: 1, at: NOW } };
  const a = nextAction(withCourse({ lessons: done("a", "b"), assessments: failed }), opts);
  assert.deepEqual([a.kind, a.href, a.title], ["retake", "#/learn/x/assessment/m1", "Assessment: One"]);
  assert.match(a.reason, /55%/);
  assert.equal(a.alt.href, "#/learn/x/c");
  const moved = { ...X, modules: [...X.modules, { id: "m3", title: "Three", lessons: [lesson("d")] }] };
  const c = { ...emptyCourse(), lessons: { ...done("a", "b"), c: { completedAt: NOW + 5 } }, lastLesson: "c", assessments: failed };
  assert.equal(courseStep(moved, c).kind, "resume");
  assert.equal(courseStep(X, c).kind, "retake");
});

test("next step: assessments, the final and the project follow the lessons", () => {
  const all = { lessons: done("a", "b", "c") };
  assert.equal(nextAction(withCourse(all), opts).kind, "assessment");
  const a = nextAction(withCourse({ ...all, assessments: { m1: pass, m2: pass } }), opts);
  assert.deepEqual([a.kind, a.href], ["final", "#/learn/x/assessment/final"]);
  const p = nextAction(withCourse({ ...all, assessments: { m1: pass, m2: pass, final: pass } }), opts);
  assert.deepEqual([p.kind, p.title, p.href], ["project", "Project: A thing", "#/learn/x/project"]);
});

test("next step: guests stay in the first module, then are asked to sign in", () => {
  const g = { ...opts, guest: true };
  assert.equal(nextAction(withCourse({ lessons: done("a") }), g).href, "#/learn/x/b");
  assert.equal(nextAction(withCourse({ lessons: done("a", "b") }), g).href, "#/learn/x/assessment/m1");
  const a = nextAction(withCourse({ lessons: done("a", "b"), assessments: { m1: pass } }), g);
  assert.deepEqual([a.kind, a.cta, a.href], ["locked", "Sign in to continue", "#/learn/x/c"]);
});

test("next step: due reviews lead only after a break or with no course on the go", () => {
  const c = { lessons: done("a"), lastLesson: "b" };
  assert.equal(nextAction(withCourse(c, dueReview(3)), opts).kind, "resume");
  const back = nextAction(withCourse({ ...c, lastAt: NOW - (AWAY_DAYS + 1) * DAY }, dueReview(3)), opts);
  assert.equal(back.kind, "review");
  assert.equal(back.alt.href, "#/learn/x/b");
  assert.equal(nextAction(withCourse({ ...c, completedAt: 1 }, dueReview(1)), opts).title, "Revisit 1 question you've already met");
  const paused = dueReview(3);
  paused.review.on = false;
  assert.equal(nextAction(withCourse({ ...c, completedAt: 1 }, paused), opts).kind, "start");
});

test("next step: every step has a title and a button label", () => {
  for (const kind of ["resume", "retake", "assessment", "final", "project", "locked"]) assert.ok(stepCta({ kind, number: 2, title: "T" }) && stepTitle({ kind, title: "T" }));
});

test("sessions mix courses and keep each course's order", () => {
  const cards = ["a1", "a2", "a3", "b1", "c1", "c2"].map((id) => ({ id, course: id[0] }));
  assert.deepEqual(mixCourses(cards).map((c) => c.id), ["a1", "b1", "c1", "a2", "c2", "a3"]);
  assert.deepEqual(mixCourses([]), []);
});

test("early practice takes the least settled questions and never due ones", () => {
  const review = { cards: { "x/a/1": `3|${NOW + DAY}|1|1`, "x/a/2": `0|${NOW + 2 * DAY}|1|1`, "x/a/3": `0|${NOW + DAY}|1|1`, "x/a/4": `0|${NOW - DAY}|1|1` } };
  assert.deepEqual(earlyCards(review, NOW).map((c) => c.hash), ["3", "2", "1"]);
  assert.deepEqual(sessionOrder(review, { now: NOW }).map((c) => c.hash), ["4"]);
});

const q = (prompt) => ({ type: "single", prompt, options: ["1", "2"], answer: 0, explain: "" });
const full = (id, prompts) => ({ id, title: id, modules: [{ id: "m", lessons: [{ id: "a", check: prompts.map(q) }] }] });

test("a session skips rewritten questions and survives a course that won't load", async () => {
  const A = full("a", ["one", "two", "three"]);
  const card = (course, prompt) => ({ id: cardId(course, "a", q(prompt)), course, lesson: "a" });
  class Gone extends Error {}
  const loads = [];
  const load = async (id) => {
    loads.push(id);
    if (id === "a") return A;
    throw id === "gone" ? new Gone() : new Error("offline");
  };
  const order = [card("a", "one"), card("b", "x"), card("gone", "x"), card("a", "old wording"), card("a", "two"), card("a", "three")];
  const r = await resolveCards(order, load, { size: 2, isGone: (e) => e instanceof Gone });
  assert.deepEqual(r.cards.map((c) => c.q.prompt), ["one", "two"]);
  assert.deepEqual(r.stale, [order[2].id, order[3].id]);
  assert.deepEqual(r.failed, ["b"]);
  assert.deepEqual(loads, ["a", "b", "gone"], "each course is asked for once");
  assert.deepEqual((await resolveCards([card("b", "x")], load)).cards, []);
});

test("questions that can't be asked stop counting as due, and the change survives a merge", () => {
  const review = dueReview(2).review;
  const next = setAside(review, ["x/a/0", "missing"], NOW);
  assert.equal(reviewSummary(next, NOW).due, 1);
  assert.equal(Object.keys(next.cards).length, 2);
  assert.equal(unpack(next.cards["x/a/0"]).step, 1);
  const s = (r) => normalizeState({ labs: { review: r } });
  assert.equal(reviewSummary(mergeStates(s(review), s(next)).labs.review, NOW).due, 1);
});

test("due dates read naturally and are grouped soonest first", () => {
  assert.deepEqual([0, 1, 3, 16, 35, 90].map((d) => dueLabel(NOW + d * DAY, NOW)), ["today", "tomorrow", "in 3 days", "in 16 days", "in 5 weeks", "in 3 months"]);
  const review = { cards: { p: `1|${NOW + 3 * DAY}|1|1`, q: `0|${NOW + DAY}|1|1`, r: `1|${NOW + 3 * DAY}|1|1` } };
  assert.deepEqual(upcoming(review, ["p", "q", "r", "none"], NOW), [{ label: "tomorrow", count: 1 }, { label: "in 3 days", count: 2 }]);
  assert.deepEqual(spread(review).map((s) => s.count), [1, 2, 0, 0, 0, 0]);
  assert.equal(schedule(unpack(review.cards.p), true, NOW).due, NOW + 3 * DAY, "an early right answer keeps its date");
});

test("notes: search, course filter and Markdown export", () => {
  const state = { ...emptyState(), notes: { "x/a": { text: "Lists are *mutable*", updatedAt: NOW - 1 }, "x/a:reflection": { text: "Went well", updatedAt: NOW }, "old/z": { text: "Kept", updatedAt: 5 }, "x/b": { text: "  ", updatedAt: NOW } } };
  const notes = listNotes(state, catalogById);
  assert.deepEqual(notes.map((n) => [n.key, n.reflection, n.exists]), [["x/a:reflection", true, true], ["x/a", false, true], ["old/z", false, false]]);
  assert.deepEqual(filterNotes(notes, { q: "MUTABLE lists" }).map((n) => n.key), ["x/a"]);
  assert.deepEqual(filterNotes(notes, { q: "lesson a", course: "x" }).length, 2);
  assert.deepEqual(filterNotes(notes, { course: "old" }).length, 1);
  const md = notesMarkdown(notes, NOW);
  assert.match(md, /^# My DevFoundy Academy notes\n/);
  assert.match(md, /## Course x\n\n### Lesson a \(reflection\)\n\nLast edited 2026-12-22\n\nWent well\n\n### Lesson a\n/);
  assert.match(md, /Lists are \*mutable\*/);
  assert.match(md, /## old\n/);
});

test("achievements only count up: removing a bookmark, a note or taking a break keeps them", () => {
  const days = Object.fromEntries(Array.from({ length: 10 }, (_, i) => [`2026-10-${String(1 + i * 3).padStart(2, "0")}`, { review: 1 }]));
  const five = (v) => Object.fromEntries(["1", "2", "3", "4", "5"].map((k) => [`x/${k}`, v]));
  const s = { ...emptyState(), bookmarks: five({ on: false, at: 1 }), notes: five({ text: "", updatedAt: 1 }), labs: { activity: { days } } };
  const got = achievements(learningStats(s, catalogById)).filter((a) => a.got).map((a) => a.id);
  assert.deepEqual(got.sort(), ["curator", "first-review", "notes", "rhythm", "seven-days"]);
  const all = achievements(learningStats(emptyState(), catalogById));
  assert.ok(all.every((a) => !a.got && a.have === 0 && a.desc));
  assert.equal(new Set(all.map((a) => a.id)).size, all.length);
});

test("the calendar covers whole weeks and marks today and the days still to come", () => {
  const weeks = learningWeeks({ days: { "2026-12-22": { lesson: 1 }, "2026-12-13": { review: 1 }, "2026-10-05": { lesson: 1 } } }, 12, NOW);
  assert.equal(weeks.length, 12);
  assert.ok(weeks.every((w) => w.length === 7));
  assert.equal(weeks[0][0].key, "2026-10-05");
  assert.equal(weeks[11][6].key, "2026-12-27");
  assert.deepEqual(weeks.flat().filter((d) => d.active).map((d) => d.key), ["2026-10-05", "2026-12-13", "2026-12-22"]);
  assert.deepEqual(weeks.flat().filter((d) => d.today).map((d) => d.key), ["2026-12-22"]);
  assert.equal(weeks.flat().filter((d) => d.future).length, 5);
});

test("suggestions for a new learner follow their interests, then the pathways' first courses", () => {
  const list = [entry("aa"), entry("bb", { school: "cs" }), entry("cc"), entry("dd", { level: "advanced" })];
  const ids = (state) => suggestCourses(state, { catalog: list, starters: ["cc", "dd"], limit: 4 }).map((c) => c.id);
  assert.deepEqual(ids(emptyState()), ["cc", "aa", "bb"]);
  assert.deepEqual(ids({ ...emptyState(), profile: { subjects: ["cs"] } }), ["bb", "cc", "aa"]);
});
