import { test } from "node:test";
import assert from "node:assert/strict";
import { loadCourses } from "../scripts/validate-content.mjs";

// Learning Science track (DFA-0751–0760): option LENGTH must not give the answer away.
// Options are shuffled on screen, so position is not a cue, but "pick the longest" can be.
const courses = (await loadCourses()).map((c) => c.course).filter((c) => c?.track === "Learning Science");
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

test("the Learning Science track has all ten courses", () => {
  assert.equal(courses.length, 10);
});

test("no Learning Science assessment can be passed by always picking options of one length rank", () => {
  for (const c of courses) {
    for (const [id, a] of [...c.modules.map((m) => [m.id, m.assessment]), ["final", c.final]]) {
      const scored = a.questions.filter((q) => q.type !== "short").length;
      const passMark = a.passMark ?? 0.7;
      for (let r = 1; r <= 5; r++) {
        const hits = a.questions.filter(isChoice).reduce((s, q) => s + rankHit(q, r), 0);
        assert.ok(hits / scored < passMark, `${c.code} ${id}: always picking length-rank ${r} would pass (${hits.toFixed(1)}/${scored})`);
      }
    }
  }
});

test("in each Learning Science course, every length rank holds 10–40% of choice keys", () => {
  for (const c of courses) {
    const qs = [...c.modules.flatMap((m) => [...m.lessons.flatMap((l) => l.check || []), ...m.assessment.questions]), ...c.final.questions].filter(isChoice);
    for (let r = 1; r <= 4; r++) {
      const share = qs.reduce((s, q) => s + rankHit(q, r), 0) / qs.length;
      assert.ok(share <= 0.4 && share >= 0.1, `${c.code}: the key is length-rank ${r} in ${Math.round(share * 100)}% of ${qs.length} choice questions (allowed 10–40%)`);
    }
  }
});
