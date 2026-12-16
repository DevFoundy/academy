/*
 * Frontend & Design expansion (branch courses/frontend-design-expansion).
 *
 * The four courses ship with status "draft", and validateCourse skips its
 * publish-only checks for drafts (350-word lessons, 6+ lessons, 4 question
 * types, exercise ratio). These tests hold the drafts to the published bar now,
 * so flipping status later is a one-line change. Examples outside the app's
 * runners (TypeScript, React) are verified in tests/frontend-examples/.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { validateCourse, countWords } from "../src/core/schema.js";
import { loadCourses, checkExercise } from "../scripts/validate-content.mjs";
import { ROSTER } from "../content/roster.js";
import { DRAFTS } from "../content/drafts.js";
import { FRONTEND_COURSES } from "./frontend-examples/courses.mjs";

const all = await loadCourses();
const known = new Set([...ROSTER, ...all.map((c) => c.course?.id), ...DRAFTS.map((d) => d.id)]);
const courses = FRONTEND_COURSES.map((id) => all.find((c) => c.course?.id === id)?.course).filter(Boolean);
const isChoice = (q) => q.type === "single" || q.type === "scenario";
const len = (s) => String(s).replace(/[`*_]/g, "").trim().length;
const lessonsOf = (c) => c.modules.flatMap((m) => m.lessons);
const allQuestions = (c) => [...c.modules.flatMap((m) => [...m.lessons.flatMap((l) => l.check || []), ...m.assessment.questions]), ...c.final.questions];

/** Chance that always picking the option of length-rank r (1 = longest) picks the key; ties split evenly. */
function rankHit(q, r) {
  const L = q.options.map(len);
  const target = [...L].sort((a, b) => b - a)[r - 1];
  if (target === undefined) return 0;
  const tied = L.flatMap((x, i) => (x === target ? [i] : []));
  return tied.includes(q.answer) ? 1 / tied.length : 0;
}

test("all four frontend courses exist and stay in draft", () => {
  assert.deepEqual(courses.map((c) => c.id), FRONTEND_COURSES);
  for (const c of courses) assert.equal(c.status, "draft", `${c.id} must stay draft until it is reviewed`);
});

test("each course passes the full published-course validation with no errors or warnings", async () => {
  for (const c of courses) {
    const { errors, warnings } = validateCourse({ ...c, status: "published" }, { knownCourseIds: known });
    const problems = { errors: [...errors], warnings: [...warnings] };
    for (const l of lessonsOf(c)) if (l.exercise) await checkExercise(c, l, l.exercise, problems);
    assert.deepEqual(problems.errors, [], `${c.id} errors`);
    assert.deepEqual(problems.warnings, [], `${c.id} warnings`);
  }
});

test("each course has 15–25 lessons of 450+ words, an exercise in most lessons, and 3–6 modules", () => {
  for (const c of courses) {
    const lessons = lessonsOf(c);
    assert.ok(lessons.length >= 15 && lessons.length <= 25, `${c.id}: ${lessons.length} lessons`);
    assert.ok(c.modules.length >= 3 && c.modules.length <= 6, `${c.id}: ${c.modules.length} modules`);
    for (const l of lessons) assert.ok(countWords(l.body) >= 450, `${c.id}/${l.id}: ${countWords(l.body)} words`);
    const withEx = lessons.filter((l) => l.exercise).length;
    assert.ok(withEx / lessons.length >= 0.75, `${c.id}: only ${withEx}/${lessons.length} lessons have an exercise`);
    const runnable = lessons.filter((l) => l.exercise?.type === "code").length;
    assert.ok(runnable >= 5, `${c.id}: only ${runnable} runnable code exercises`);
  }
});

test("module assessments have 5–8 questions, finals 10–15, and each course uses 5+ question types", () => {
  for (const c of courses) {
    for (const m of c.modules) assert.ok(m.assessment.questions.length >= 5 && m.assessment.questions.length <= 8, `${c.id}/${m.id}`);
    assert.ok(c.final.questions.length >= 10 && c.final.questions.length <= 15, `${c.id} final`);
    const types = new Set(allQuestions(c).map((q) => q.type));
    assert.ok(types.size >= 5, `${c.id} uses ${[...types]}`);
  }
});

test("every choice question explains every option, and no text names an option by letter or position", () => {
  const LETTER = /\b(option|answer|choice)\s+[A-E]\b|\(\s?[a-e]\s?\)|\bthe (first|second|third|fourth|last) (option|answer|choice)\b/i;
  for (const c of courses) {
    for (const q of allQuestions(c)) {
      if (isChoice(q) || q.type === "multi") assert.equal(q.feedback?.length, q.options.length, `${c.id}: "${q.prompt.slice(0, 60)}" needs feedback for every option`);
      for (const t of [q.explain, ...(q.feedback || [])]) if (t) assert.ok(!LETTER.test(t), `${c.id}: "${t.slice(0, 80)}" names an option by position`);
    }
  }
});

test("plain-text fields (escaped, not Markdown) contain no Markdown syntax, and no double-backtick code spans", () => {
  // src/views/course.js and learn.js render these with esc(): backticks or links would show literally.
  const md = /[`*]|\]\(/;
  for (const c of courses) {
    const plain = [
      ["title", c.title], ["subtitle", c.subtitle], ["summary", c.summary], ["audience", c.audience], ["project.title", c.project.title],
      ...c.resources.flatMap((r) => [["resource", r.title], ["resource note", r.note]]),
      ...(c.glossary || []).flatMap((g) => [["glossary", g.term], ["glossary", g.definition]]),
      ...c.project.milestones.map((m) => ["milestone", m.title]),
      ...c.modules.flatMap((m) => [["module", m.title], ["module", m.summary], ...m.lessons.flatMap((l) => [
        ["lesson", l.title], ["exercise", l.exercise?.title],
        ...(l.keyTerms || []).flatMap((k) => [[`keyTerm ${l.id}`, k.term], [`keyTerm ${l.id}`, k.definition]]),
        ...(l.resources || []).flatMap((r) => [["lesson resource", r.title], ["lesson resource", r.note]]),
      ])]),
    ];
    for (const [where, v] of plain) if (typeof v === "string") assert.ok(!md.test(v), `${c.id} ${where}: "${v.slice(0, 70)}" uses Markdown in a plain-text field`);
    // The inline renderer (src/core/markdown.js) has no double-backtick code spans.
    for (const l of lessonsOf(c)) assert.ok(!/``\s/.test(l.body.replace(/```[\s\S]*?```/g, "")), `${c.id}/${l.id}: double-backtick code span`);
  }
});

test("no assessment can be passed by always picking options of one length rank", () => {
  for (const c of courses) {
    for (const [id, a] of [...c.modules.map((m) => [m.id, m.assessment]), ["final", c.final]]) {
      const scored = a.questions.filter((q) => q.type !== "short").length;
      const passMark = a.passMark ?? 0.7;
      for (let r = 1; r <= 5; r++) {
        const hits = a.questions.filter(isChoice).reduce((s, q) => s + rankHit(q, r), 0);
        assert.ok(hits / scored < passMark, `${c.id} ${id}: always picking length-rank ${r} would pass (${hits.toFixed(1)}/${scored})`);
      }
    }
  }
});

test("in each course, every length rank holds 10–40% of choice keys", () => {
  for (const c of courses) {
    const qs = allQuestions(c).filter(isChoice);
    for (let r = 1; r <= 4; r++) {
      const share = qs.reduce((s, q) => s + rankHit(q, r), 0) / qs.length;
      assert.ok(share <= 0.4 && share >= 0.1, `${c.id}: the key is length-rank ${r} in ${Math.round(share * 100)}% of ${qs.length} choice questions (allowed 10–40%)`);
    }
  }
});

test("the replaced draft outlines are gone and the new courses are on the roster", () => {
  for (const id of ["modern-frontend", "typescript-app-development"]) {
    assert.ok(!DRAFTS.some((d) => d.id === id), `${id} outline should be replaced`);
    assert.ok(!ROSTER.includes(id), `${id} should be off the roster`);
  }
  for (const id of FRONTEND_COURSES) assert.ok(ROSTER.includes(id), `${id} missing from roster`);
});
