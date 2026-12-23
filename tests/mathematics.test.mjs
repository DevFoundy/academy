import { test } from "node:test";
import assert from "node:assert/strict";
import { loadCourses } from "../scripts/validate-content.mjs";
import { validateCourse } from "../src/core/schema.js";
import { ROSTER } from "../content/roster.js";
import { DRAFTS } from "../content/drafts.js";

// Mathematics track (docs/course-production/mathematics.md). Courses stay in draft until academic review,
// but must already meet the published bar. Python-dependent checks live in
// docs/course-production/mathematics/check-math-courses.mjs (they need NumPy/SymPy).
const IDS = ["discrete-mathematics", "linear-algebra-for-computing-and-ai", "probability-and-statistics-for-cs", "calculus-for-machine-learning"];
const SECTIONS = ["## Worked example", "## In code", "## Common mistakes", "## Practice problems", "## Solutions"];
const all = (await loadCourses()).map((c) => c.course);
const courses = all.filter((c) => c?.track === "Mathematics");
const known = new Set([...ROSTER, ...DRAFTS.map((d) => d.id), ...all.map((c) => c.id)]);
const isChoice = (q) => q.type === "single" || q.type === "scenario";
const len = (s) => String(s).replace(/[`*_]/g, "").trim().length;
const lessonsOf = (c) => c.modules.flatMap((m) => m.lessons);

function rankHit(q, r) {
  const L = q.options.map(len);
  const target = [...L].sort((a, b) => b - a)[r - 1];
  if (target === undefined) return 0;
  const tied = L.flatMap((x, i) => (x === target ? [i] : []));
  return tied.includes(q.answer) ? 1 / tied.length : 0;
}

test("the Mathematics track has its four courses, all draft, in School C", () => {
  assert.deepEqual(courses.map((c) => c.id).sort(), [...IDS].sort());
  for (const c of courses) {
    assert.equal(c.status, "draft", `${c.id} must stay draft pending academic review`);
    assert.equal(c.school, "cs");
  }
});

test("each Mathematics course would pass validation as published, with no warnings", () => {
  for (const c of courses) {
    const { errors, warnings } = validateCourse({ ...c, status: "published" }, { knownCourseIds: known });
    assert.deepEqual(errors, [], `${c.id} errors`);
    assert.deepEqual(warnings, [], `${c.id} warnings`);
  }
});

test("each Mathematics course has 15–25 lessons with prerequisites, worked examples, practice and solutions", () => {
  for (const c of courses) {
    const lessons = lessonsOf(c);
    assert.ok(lessons.length >= 15 && lessons.length <= 25, `${c.id}: ${lessons.length} lessons`);
    for (const l of lessons) {
      const body = String(l.body);
      assert.match(body.trim(), /^\*\*Builds on:\*\*/, `${c.id}/${l.id} must open with "Builds on"`);
      let at = -1;
      for (const h of SECTIONS) {
        const k = body.indexOf(`\n${h}\n`);
        assert.ok(k > at, `${c.id}/${l.id}: "${h}" missing or out of order`);
        at = k;
      }
      assert.ok(l.exercise, `${c.id}/${l.id} has no exercise`);
    }
  }
});

test("course prerequisites follow the track order", () => {
  const pre = Object.fromEntries(courses.map((c) => [c.id, c.prerequisites.courses]));
  assert.ok(pre["probability-and-statistics-for-cs"].includes("discrete-mathematics"));
  assert.ok(pre["calculus-for-machine-learning"].includes("linear-algebra-for-computing-and-ai"));
  assert.ok(pre["calculus-for-machine-learning"].includes("probability-and-statistics-for-cs"), "calculus uses expectation and densities");
  assert.ok(!pre["probability-and-statistics-for-cs"].includes("calculus-for-machine-learning"), "probability must not depend on calculus");
});

test("no Mathematics assessment can be passed by option length, and length ranks are balanced", () => {
  for (const c of courses) {
    for (const [id, a] of [...c.modules.map((m) => [m.id, m.assessment]), ["final", c.final]]) {
      const scored = a.questions.filter((q) => q.type !== "short").length;
      for (let r = 1; r <= 5; r++) {
        const hits = a.questions.filter(isChoice).reduce((s, q) => s + rankHit(q, r), 0);
        assert.ok(hits / scored < (a.passMark ?? 0.7), `${c.id} ${id}: always picking length-rank ${r} would pass`);
      }
    }
    const qs = [...lessonsOf(c).flatMap((l) => l.check || []), ...c.modules.flatMap((m) => m.assessment.questions), ...c.final.questions].filter(isChoice);
    for (let r = 1; r <= 4; r++) {
      const share = qs.reduce((s, q) => s + rankHit(q, r), 0) / qs.length;
      assert.ok(share >= 0.1 && share <= 0.4, `${c.id}: key is length-rank ${r} in ${Math.round(share * 100)}% of choice questions`);
    }
  }
});

test("runnable Mathematics exercises use only the Python standard library", () => {
  for (const c of courses)
    for (const l of lessonsOf(c)) {
      const ex = l.exercise;
      if (ex?.type === "code" && ex.language === "python")
        assert.doesNotMatch(`${ex.starter}\n${ex.solution}`, /\b(import|from)\s+(numpy|scipy|sympy|matplotlib|pandas)\b/, `${c.id}/${l.id}`);
    }
});
