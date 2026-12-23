import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { addActivity, rhythm, dayKey, mergeDay, daysBetween, MAX_DAYS, trimDays, shiftDay } from "../src/core/activity.js";
import { schedule, INTERVALS, pack, unpack, mergeCard, dueCards, reviewSummary, cardId, findQuestion } from "../src/core/review.js";
import { mergeStates, normalizeState, emptyState, canonicalJSON, hasProgress } from "../src/core/state.js";
import { createStore, STORAGE_KEY } from "../src/core/store.js";
import { bloom } from "../src/components/bloom.js";

const at = (y, m, d, h = 12) => new Date(y, m - 1, d, h).getTime();
const memory = () => {
  const m = new Map();
  return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k), key: (i) => [...m.keys()][i], get length() { return m.size; } };
};
const learn = (...days) => days.reduce((a, [d, k = "lesson"]) => addActivity(a, k, d), {});

test("a streak counts learning days and survives two rest days, but not three", () => {
  const a = learn([at(2026, 12, 14)], [at(2026, 12, 15)], [at(2026, 12, 18)]);
  assert.equal(rhythm(a, at(2026, 12, 18)).current, 3);
  assert.equal(rhythm(a, at(2026, 12, 21)).current, 3, "still alive after two full rest days");
  const later = rhythm(a, at(2026, 12, 22));
  assert.equal(later.current, 0);
  assert.equal(later.best, 3, "the best run is kept");
  assert.equal(later.total, 3, "learning days are never taken away");
});

test("the week runs Monday to Sunday and tracks the goal", () => {
  const r = rhythm({ ...learn([at(2026, 12, 20)], [at(2026, 12, 21)], [at(2026, 12, 22)]), goal: 2 }, at(2026, 12, 22));
  assert.equal(r.week[0].key, "2026-12-21");
  assert.deepEqual(r.week.map((d) => d.active), [true, true, false, false, false, false, false]);
  assert.equal(r.week[1].today, true);
  assert.equal(r.week[2].future, true);
  assert.ok(r.goalMet);
});

test("day arithmetic crosses months, years and clock changes", () => {
  assert.equal(daysBetween("2026-12-31", "2027-01-01"), 1);
  assert.equal(daysBetween("2026-03-28", "2026-03-30"), 2);
  assert.equal(shiftDay("2027-01-01", -1), "2026-12-31");
  assert.equal(dayKey(at(2026, 1, 5, 23)), "2026-01-05");
});

test("a future-dated day from a wrong clock doesn't break the rhythm", () => {
  const r = rhythm(learn([at(2026, 12, 22)], [at(2027, 6, 1)]), at(2026, 12, 22));
  assert.equal(r.current, 1);
  assert.equal(r.total, 1);
});

test("stored days are capped, keeping the newest", () => {
  const days = Object.fromEntries(Array.from({ length: MAX_DAYS + 10 }, (_, i) => [shiftDay("2020-01-01", i), { lesson: 1 }]));
  const kept = Object.keys(trimDays(days));
  assert.equal(kept.length, MAX_DAYS);
  assert.equal(kept[0], shiftDay("2020-01-01", 10));
});

test("review intervals grow on success, step back once on a slip", () => {
  let c = schedule(null, true, at(2026, 12, 1));
  assert.deepEqual([c.step, daysBetween("2026-12-01", dayKey(c.due))], [0, INTERVALS[0]]);
  for (let i = 1; i < INTERVALS.length; i++) {
    c = schedule(c, true, c.due);
    assert.equal(c.step, i);
  }
  assert.equal(schedule(c, true, c.due).step, INTERVALS.length - 1, "stays at the longest interval");
  const slip = schedule(c, false, c.due);
  assert.equal(slip.step, INTERVALS.length - 2);
  assert.equal(daysBetween(dayKey(c.due), dayKey(slip.due)), 1);
});

test("answering early doesn't push a card away", () => {
  const c = schedule(null, true, at(2026, 12, 1));
  assert.equal(schedule(c, true, at(2026, 12, 1, 13)).due, c.due);
  assert.equal(schedule(c, true, at(2026, 12, 1, 13)).step, 0);
});

test("cards pack and unpack, and pausing review hides what is due", () => {
  const c = { step: 2, due: 5, at: 3, reviews: 4 };
  assert.deepEqual(unpack(pack(c)), c);
  const review = { cards: { "a/b/x": pack(c), "a/b/y": pack({ ...c, due: 99 }) } };
  assert.deepEqual(dueCards(review, 10).map((d) => d.id), ["a/b/x"]);
  assert.equal(reviewSummary(review, 10).nextDue, 99);
  assert.equal(dueCards({ ...review, on: false }, 10).length, 0);
  assert.equal(reviewSummary({ ...review, on: false }, 10).total, 2, "pausing keeps the schedule");
});

test("a rewritten question no longer matches its old card", () => {
  const q = { type: "single", prompt: "What is a loop?" };
  const course = { id: "c", modules: [{ id: "m", lessons: [{ id: "l", check: [q] }] }] };
  const card = { id: cardId("c", "l", q), lesson: "l" };
  assert.equal(findQuestion(course, card).q, q);
  q.prompt = "What does a loop do?";
  assert.equal(findQuestion(course, card), null);
});

const device = (days, cards, extra = {}) => ({ ...emptyState(), labs: { activity: { days, updatedAt: 1, ...extra }, review: { cards, updatedAt: 1 } } });

test("merging two devices keeps every day and the newest card, in any order, any number of times", () => {
  const a = device({ "2026-12-21": { lesson: 2 }, "2026-12-20": { lesson: 1 } }, { "c/l/1": "1|50|10|2", "c/l/2": "0|9|9|1" }, { goal: 5, goalAt: 20 });
  const b = device({ "2026-12-21": { lesson: 1, review: 4 }, "2026-12-22": { practice: 1 } }, { "c/l/1": "0|40|12|3", "c/l/3": "2|9|9|3" }, { goal: 2, goalAt: 10, updatedAt: 99 });
  const ab = mergeStates(a, b);
  assert.equal(canonicalJSON(ab), canonicalJSON(mergeStates(b, a)), "commutative");
  assert.equal(canonicalJSON(mergeStates(ab, b)), canonicalJSON(ab), "idempotent");
  assert.deepEqual(ab.labs.activity.days["2026-12-21"], { lesson: 2, review: 4 });
  assert.equal(Object.keys(ab.labs.activity.days).length, 3);
  assert.equal(ab.labs.activity.goal, 5, "the most recent goal choice wins, not the most recent save");
  assert.equal(ab.labs.review.cards["c/l/1"], "0|40|12|3");
  assert.equal(Object.keys(ab.labs.review.cards).length, 3);
  assert.deepEqual(mergeDay({ a: 1 }, null), { a: 1 });
  assert.equal(mergeCard("1|2|3|4", "1|2|3|5"), mergeCard("1|2|3|5", "1|2|3|4"));
});

test("pausing review on one device reaches the other", () => {
  const a = device({}, { "c/l/1": "0|1|1|1" });
  const b = device({}, { "c/l/1": "0|1|5|2" });
  a.labs.review = { ...a.labs.review, on: false, onAt: 30 };
  b.labs.review = { ...b.labs.review, updatedAt: 90 };
  assert.equal(mergeStates(a, b).labs.review.on, false);
  assert.equal(mergeStates(b, a).labs.review.on, false);
});

test("the synced document uses only top-level keys the deployed rules accept", () => {
  const rules = readFileSync(new URL("../firestore.rules", import.meta.url), "utf8");
  const allowed = [...rules.match(/st\.keys\(\)\.hasOnly\(\[([^\]]+)\]/)[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
  const store = createStore(memory());
  store.setLessonComplete("c", "l", true);
  store.recordReview("c/l/1", true);
  store.setWeeklyGoal(4);
  store.setReviewOn(false);
  for (const k of Object.keys(store.get())) assert.ok(allowed.includes(k), `${k} would be rejected`);
});

test("only real learning marks a day; opening pages, un-marking and bookmarks don't", () => {
  const store = createStore(memory(), STORAGE_KEY);
  store.visitLesson("c", "l");
  store.toggleBookmark("c", "l");
  store.setTheme("dark");
  assert.equal(store.get().labs.activity, undefined);
  store.setLessonComplete("c", "l", true);
  store.setLessonComplete("c", "l", true);
  store.recordExercise("c", "l", true, "x");
  store.recordCheck("c", "l", 1, 1);
  store.recordAssessment("c", "m", { percent: 80, passed: true }, "x");
  store.recordReview("c/l/1", true);
  assert.deepEqual(store.get().labs.activity.days[dayKey()], { lesson: 1, practice: 2, assessment: 1, review: 1 });
  const other = createStore(memory());
  other.setLessonComplete("c", "l", false);
  assert.equal(other.get().labs.activity, undefined);
  assert.equal(hasProgress(createStore(memory()).get()), false);
});

test("saves from before this feature still load", () => {
  const s = normalizeState({ version: 2, courses: {}, labs: { sql: { solved: { a: true }, updatedAt: 3 } } });
  assert.equal(rhythm(s.labs.activity).total, 0);
  assert.equal(reviewSummary(s.labs.review).total, 0);
});

test("the bloom fills petals in turn and never under-draws a started one", () => {
  assert.equal((bloom({ percent: 0 }).match(/bl-fill/g) || []).length, 0);
  assert.equal((bloom({ percent: 50 }).match(/bl-fill/g) || []).length, 4);
  assert.equal((bloom({ percent: 1 }).match(/bl-fill/g) || []).length, 1);
  assert.match(bloom({ percent: 100 }), /is-full/);
  assert.match(bloom({ petals: [1, 0, 0, 0, 0, 0, 0], label: 'a "b"' }), /aria-label="a &quot;b&quot;"/);
});

test("a combined lab outranks both copies, and merging it again changes nothing", () => {
  const withCards = (cards, updatedAt) => normalizeState({ version: 2, courses: {}, labs: { review: { cards, updatedAt } } });
  const a = withCards({ "c/l/0": "1|5|10|1" }, 10);
  const b = withCards({ "c/l/1": "1|5|10|1" }, 10);
  const ab = mergeStates(a, b);
  assert.deepEqual(Object.keys(ab.labs.review.cards).sort(), ["c/l/0", "c/l/1"]);
  assert.equal(ab.labs.review.updatedAt, 11, "dated after both, so an old tab keeps the full copy");
  for (const other of [a, b, ab]) {
    assert.equal(canonicalJSON(mergeStates(ab, other)), canonicalJSON(ab));
    assert.equal(canonicalJSON(mergeStates(other, ab)), canonicalJSON(ab));
  }
  assert.equal(canonicalJSON(mergeStates(b, a)), canonicalJSON(ab));
  assert.equal(mergeStates(a, a).labs.review.updatedAt, 10, "nothing gained, nothing re-dated");
});
