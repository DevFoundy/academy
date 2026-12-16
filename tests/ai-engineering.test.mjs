import { test } from "node:test";
import assert from "node:assert/strict";
import { loadCourses } from "../scripts/validate-content.mjs";
import { ROSTER } from "../content/roster.js";
import { DRAFTS } from "../content/drafts.js";
import { validateCourse, courseStats } from "../src/core/schema.js";

// AI Engineering track (School A expansion). These courses ship as status "draft" pending review,
// which makes the schema skip its published-only checks, so this file applies them explicitly.
const IDS = ["ai-agents-automation", "retrieval-augmented-generation", "model-context-protocol", "llm-evaluation-observability"];
const all = (await loadCourses()).map((c) => c.course);
const courses = IDS.map((id) => all.find((c) => c?.id === id));
const known = new Set([...ROSTER, ...DRAFTS.map((d) => d.id), ...all.map((c) => c.id)]);
const isChoice = (q) => q.type === "single" || q.type === "scenario";
const len = (s) => String(s).replace(/[`*_]/g, "").trim().length;

/** Chance that always picking the option of length-rank r (1 = longest) picks the key; ties split evenly. */
function rankHit(q, r) {
  const L = q.options.map(len);
  const target = [...L].sort((a, b) => b - a)[r - 1];
  if (target === undefined) return 0;
  const tied = L.flatMap((x, i) => (x === target ? [i] : []));
  return tied.includes(q.answer) ? 1 / tied.length : 0;
}

test("the AI Engineering track has all four courses, in the AI school, kept in draft", () => {
  for (const [i, c] of courses.entries()) {
    assert.ok(c, `${IDS[i]} is missing`);
    assert.equal(c.school, "ai", c.id);
    assert.equal(c.track, "AI Engineering", c.id);
    assert.equal(c.status, "draft", `${c.id} must stay in draft until reviewed`);
  }
});

test("each course meets the published bar with zero errors and zero warnings", () => {
  for (const c of courses) {
    const { errors, warnings } = validateCourse({ ...c, status: "published" }, { knownCourseIds: known });
    assert.deepEqual([...errors, ...warnings], [], c.id);
  }
});

test("each course has 15–25 lessons and a plausible time estimate", () => {
  for (const c of courses) {
    const s = courseStats(c);
    assert.ok(s.lessons >= 15 && s.lessons <= 25, `${c.id}: ${s.lessons} lessons`);
    assert.ok(s.hours > 1 && s.hours < 40, `${c.id}: ${s.hours} h`);
  }
});

test("no AI Engineering assessment can be passed by always picking options of one length rank", () => {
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

test("in each AI Engineering course, every length rank holds 10–40% of choice keys", () => {
  for (const c of courses) {
    const qs = [...c.modules.flatMap((m) => [...m.lessons.flatMap((l) => l.check || []), ...m.assessment.questions]), ...c.final.questions].filter(isChoice);
    for (let r = 1; r <= 4; r++) {
      const share = qs.reduce((s, q) => s + rankHit(q, r), 0) / qs.length;
      assert.ok(share <= 0.4 && share >= 0.1, `${c.id}: the key is length-rank ${r} in ${Math.round(share * 100)}% of ${qs.length} choice questions (allowed 10–40%)`);
    }
  }
});

test("choice questions carry per-option feedback that never names an option by letter or position", () => {
  const LETTER = /\b(option|answer|choice)\s+[A-D]\b|\bthe (first|second|third|fourth|last) (option|answer|choice)\b/i;
  for (const c of courses) {
    const qs = [...c.modules.flatMap((m) => [...m.lessons.flatMap((l) => l.check || []), ...m.assessment.questions]), ...c.final.questions];
    for (const q of qs) {
      if (["single", "scenario", "multi"].includes(q.type)) assert.equal(q.feedback?.length, q.options.length, `${c.id}: ${q.prompt}`);
      assert.ok(!LETTER.test([...(q.feedback || []), q.explain || ""].join(" ")), `${c.id}: ${q.prompt}`);
    }
  }
});
