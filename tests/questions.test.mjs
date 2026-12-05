/*
 * Choice options (single / scenario / multi) are displayed in a seeded,
 * shuffled order. These tests prove that the display order changes but that
 * grading, saved responses and per-option feedback still use ORIGINAL indexes.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { questionHtml, showFeedback } from "../src/components/questions.js";
import { gradeQuestion, optionOrder } from "../src/core/scoring.js";
import { loadCourses } from "../scripts/validate-content.mjs";

const SINGLE = {
  type: "single",
  prompt: "Which planet is closest to the Sun?",
  options: ["Mercury", "Venus", "Earth", "Mars"],
  answer: 0,
  feedback: ["fb-mercury", "fb-venus", "fb-earth", "fb-mars"],
  explain: "Mercury orbits closest.",
};
const MULTI = {
  type: "multi",
  prompt: "Which are prime?",
  options: ["two", "three", "four", "five", "six"],
  answers: [0, 1, 3],
  feedback: ["fb-two", "fb-three", "fb-four", "fb-five", "fb-six"],
  explain: "2, 3 and 5 are prime.",
};

/** Rendered options in display order: { orig (data-opt), value (input value), mark, text }. */
function renderedOptions(html) {
  const re = /<label class="opt" data-opt="(\d+)"><input type="(?:radio|checkbox)" name="[^"]+" value="(\d+)"><span class="opt-mark[^"]*" aria-hidden="true">([A-Z]?)<\/span><span class="opt-text">(.*?)<\/span><\/label>/g;
  return [...html.matchAll(re)].map((m) => ({ orig: Number(m[1]), value: Number(m[2]), mark: m[3], text: m[4] }));
}

/** Just enough DOM for showFeedback: a question element with .opt labels and a .q-feedback box. */
function fakeQuestion(html) {
  const classes = () => {
    const s = new Set();
    return { add: (c) => s.add(c), remove: (...cs) => cs.forEach((c) => s.delete(c)), contains: (c) => s.has(c), toggle: (c, on) => (on ? s.add(c) : s.delete(c)) };
  };
  const opts = renderedOptions(html).map((o) => ({ ...o, dataset: { opt: String(o.orig) }, classList: classes() }));
  const fb = { hidden: true, className: "", innerHTML: "" };
  const el = { classList: classes(), querySelector: (sel) => (sel === ".q-feedback" ? fb : null), querySelectorAll: (sel) => (sel === ".opt" ? opts : []) };
  return { el, opts, fb };
}

const feedbackLetters = (fb) => [...fb.innerHTML.matchAll(/<strong>([A-Z])\.<\/strong> (fb-[a-z]+)/g)].map((m) => [m[1], m[2]]);

test("optionOrder is a deterministic permutation that differs by question key", () => {
  const a = optionOrder(SINGLE, "kc-lesson-0");
  assert.deepEqual([...a].sort(), [0, 1, 2, 3]);
  assert.deepEqual(optionOrder(SINGLE, "kc-lesson-0"), a, "same key, same order (stable across reloads)");
  assert.notDeepEqual(a, [0, 1, 2, 3], "never left in authored order");
  const orders = new Set(Array.from({ length: 12 }, (_, i) => optionOrder(SINGLE, `kc-lesson-${i}`).join()));
  assert.ok(orders.size > 3, "different questions get different orders");
});

test("single-choice options render shuffled with original indexes as values", () => {
  const key = "kc-lesson-0";
  const opts = renderedOptions(questionHtml(SINGLE, key));
  assert.equal(opts.length, 4);
  assert.deepEqual(opts.map((o) => o.orig), optionOrder(SINGLE, key), "display order follows optionOrder");
  assert.notDeepEqual(opts.map((o) => o.orig), [0, 1, 2, 3], "display order is shuffled");
  assert.deepEqual(opts.map((o) => o.mark), ["A", "B", "C", "D"], "letters follow display position");
  for (const o of opts) {
    assert.equal(o.value, o.orig, "input value is the original option index");
    assert.equal(o.text, SINGLE.options[o.value], "each value sits next to its own option text");
  }
});

test("grading uses the original index whatever letter the answer is shown under", () => {
  for (let k = 0; k < 8; k++) {
    const opts = renderedOptions(questionHtml(SINGLE, `a-mod-${k}`));
    const right = opts.find((o) => o.text === "Mercury");
    assert.equal(gradeQuestion(SINGLE, right.value).correct, true);
    for (const o of opts.filter((x) => x !== right)) assert.equal(gradeQuestion(SINGLE, o.value).correct, false);
  }
  const shownAs = new Set(Array.from({ length: 8 }, (_, k) => renderedOptions(questionHtml(SINGLE, `a-mod-${k}`)).find((o) => o.text === "Mercury").mark));
  assert.ok(shownAs.size > 1, "the correct option is not always shown under the same letter");
});

test("single-choice feedback highlights by original index and names the displayed letter", () => {
  const key = "kc-lesson-3";
  const { el, opts, fb } = fakeQuestion(questionHtml(SINGLE, key, { mode: "check" }));
  const wrong = opts.find((o) => o.orig === 2); // learner picks "Earth"
  const res = showFeedback(SINGLE, el, wrong.value);
  assert.equal(res.correct, false);
  for (const o of opts) {
    assert.equal(o.classList.contains("is-answer"), o.orig === 0, `is-answer on ${o.text}`);
    assert.equal(o.classList.contains("is-chosen-wrong"), o.orig === 2, `is-chosen-wrong on ${o.text}`);
  }
  assert.deepEqual(feedbackLetters(fb), [[wrong.mark, "fb-earth"]], "feedback letter is the one the learner saw");

  const right = opts.find((o) => o.orig === 0);
  assert.equal(showFeedback(SINGLE, el, right.value).correct, true);
  assert.deepEqual(feedbackLetters(fb), [[right.mark, "fb-mercury"]]);
});

test("multi-select feedback uses original indexes and lists options in display order", () => {
  const key = "a-final-4";
  const { el, opts, fb } = fakeQuestion(questionHtml(MULTI, key));
  assert.notDeepEqual(opts.map((o) => o.orig), [0, 1, 2, 3, 4]);
  const response = [0, 2]; // "two" (right) and "four" (wrong); misses three and five
  assert.equal(gradeQuestion(MULTI, response).correct, false);
  assert.equal(gradeQuestion(MULTI, [3, 1, 0]).correct, true);
  showFeedback(MULTI, el, response);
  for (const o of opts) {
    assert.equal(o.classList.contains("is-answer"), MULTI.answers.includes(o.orig), `is-answer on ${o.text}`);
    assert.equal(o.classList.contains("is-chosen-wrong"), o.orig === 2, `is-chosen-wrong on ${o.text}`);
  }
  // chosen ∪ answers = {0, 1, 2, 3}; `opts` is already in display order.
  const expected = opts.filter((o) => o.orig !== 4).map((o) => [o.mark || String.fromCharCode(65 + opts.indexOf(o)), `fb-${o.text}`]);
  assert.deepEqual(feedbackLetters(fb), expected, "relevant options listed A→Z as displayed, with their own feedback");
});

test("across every course, no assessment can be passed by always picking one letter", async () => {
  const courses = (await loadCourses()).map((c) => c.course);
  // Keys mirror src/views/learn.js: kc-<lessonId>-<i> for checks, a-<moduleId|final>-<i> for assessments.
  for (const c of courses) {
    const keyPos = [0, 0, 0, 0, 0, 0, 0, 0];
    let n = 0;
    const shownAt = (q, key) => optionOrder(q, key).indexOf(q.answer);
    const isChoice = (q) => q.type === "single" || q.type === "scenario";
    for (const m of c.modules) for (const l of m.lessons) (l.check || []).forEach((q, i) => isChoice(q) && (keyPos[shownAt(q, `kc-${l.id}-${i}`)]++, n++));
    const assessments = [...c.modules.map((m) => [m.id, m.assessment]), ["final", c.final]].filter(([, a]) => a);
    for (const [id, a] of assessments) {
      const scored = a.questions.filter((q) => q.type !== "short").length;
      const passMark = a.passMark || 0.7;
      a.questions.forEach((q, i) => isChoice(q) && (keyPos[shownAt(q, `a-${id}-${i}`)]++, n++));
      for (let letter = 0; letter < 8; letter++) {
        const hits = a.questions.filter((q, i) => isChoice(q) && shownAt(q, `a-${id}-${i}`) === letter).length;
        assert.ok(hits / scored < passMark, `${c.id} ${id}: always picking ${String.fromCharCode(65 + letter)} would pass`);
      }
    }
    if (n >= 20) assert.ok(Math.max(...keyPos) / n <= 0.5, `${c.id}: one letter holds over half of the keys (${keyPos.slice(0, 5)})`);
  }
});
