import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PUBLISHED } from "../src/data/loader.js";
import { analyseAll, evaluate } from "../scripts/assessment-lint.mjs";

// Academy-wide assessment integrity (audit items A-01, A-02, A-03; see
// docs/academy-remediation/ASSESSMENT_OVERHAUL_REPORT.md).
//
// Each check comes from scripts/assessment-lint.mjs. The allow-list names the
// course/check pairs that failed when this test was introduced. It may only
// shrink: a listed pair that now passes fails the test, so the list cannot go
// stale. Never add to it to make a new failure pass, and never loosen a
// threshold in assessment-lint.mjs to make a course pass.
const ALLOW = JSON.parse(readFileSync(new URL("./assessment-cues.allowlist.json", import.meta.url), "utf8"));
// These checks have no allow-list: they must pass for every course.
const HARD = new Set(["structure", "explain", "duplicates", "multiLength"]);

const metrics = await analyseAll();

test("every published course is analysed", () => {
  assert.equal(metrics.length, PUBLISHED.length);
});

test("no course fails an assessment-integrity check unless it is on the allow-list", () => {
  const failures = [];
  for (const m of metrics) {
    const allowed = new Set(ALLOW.courses[m.id] || []);
    for (const [check, problem] of Object.entries(evaluate(m))) {
      if (problem && (HARD.has(check) || !allowed.has(check))) failures.push(`${m.id} [${check}]: ${problem}`);
    }
  }
  assert.deepEqual(failures, []);
});

test("the allow-list has no stale entries (remove a course/check once it passes)", () => {
  const stale = [];
  const byId = Object.fromEntries(metrics.map((m) => [m.id, evaluate(m)]));
  for (const [id, checks] of Object.entries(ALLOW.courses)) {
    assert.ok(byId[id], `allow-list names unknown course ${id}`);
    for (const c of checks) {
      assert.ok(!HARD.has(c), `${c} cannot be allow-listed`);
      if (!byId[id][c]) stale.push(`${id} [${c}]`);
    }
  }
  assert.deepEqual(stale, []);
});

test("the allow-list only shrinks: its size never exceeds the recorded baseline", () => {
  const size = Object.values(ALLOW.courses).reduce((s, l) => s + l.length, 0);
  assert.ok(size <= ALLOW.baselineSize, `allow-list has ${size} entries, baseline ${ALLOW.baselineSize}`);
});

test("the justification probe flags a reason carried only by distractors, and the reverse", async () => {
  const { analyseCourse, evaluate } = await import("../scripts/assessment-lint.mjs");
  const item = (keyReason) => ({
    type: "single",
    prompt: "Which plan should the team follow?",
    options: [
      keyReason ? "Run the pilot first, so that problems show up early" : "Run the pilot with a small group first",
      "Launch to everyone at once because it saves time",
      "Wait a term since the data may change",
      "Skip the pilot",
    ],
    answer: 0,
    explain: "A small pilot shows problems before they reach everyone.",
    feedback: ["Feedback one.", "Feedback two.", "Feedback three", "Feedback four"],
  });
  const course = (keyReason) => ({ id: "probe", modules: [{ id: "m", lessons: [{ id: "l", check: Array.from({ length: 10 }, () => item(keyReason)) }] }] });
  const cued = analyseCourse(course(false));
  assert.equal(cued.justification.dropStrategy, 1);
  assert.ok(evaluate(cued).justification);
  // Moving every reason onto the key just flips the cue: "pick the option that gives a reason" now wins.
  const flipped = analyseCourse(course(true));
  assert.equal(flipped.justification.dropStrategy, 0);
  assert.equal(flipped.justification.pickStrategy, 1);
  assert.ok(evaluate(flipped).justification);
});

test("the reason-gap, reason test-wise and multi-select exclusion checks react to the patterns they target", async () => {
  const { analyseCourse, evaluate } = await import("../scripts/assessment-lint.mjs");
  const fb = ["Feedback one.", "Feedback two.", "Feedback three", "Feedback four", "Feedback five."];
  // Only distractors give reasons: dropping them leaves the key alone, so the guess always hits (excess 0.75 over 0.25).
  const single = { type: "single", prompt: "Which?", options: ["Pilot it", "Launch it because it is quick", "Wait since data changes", "Skip it so the team saves effort"], answer: 0, explain: "A pilot shows problems early.", feedback: fb.slice(0, 4) };
  const cued = analyseCourse({ id: "gap", modules: [{ id: "m", lessons: [{ id: "l", check: Array.from({ length: 6 }, () => single) }] }] });
  assert.equal(cued.justification.reasonGuessExcess, 0.75);
  assert.ok(evaluate(cued).reasonGap);
  // Wrong options are always the two longest.
  const multi = { type: "multi", prompt: "Which apply?", options: ["Short one", "Short two", "Short three", "A much longer wrong option here", "Another much longer wrong option"], answers: [0, 1, 2], explain: "The short ones are right here.", feedback: fb };
  const ex = analyseCourse({ id: "ex", modules: [{ id: "m", lessons: [{ id: "l", check: Array.from({ length: 5 }, (_, i) => ({ ...multi, prompt: `Which apply ${i}?` })) }] }] });
  assert.equal(ex.multi.exclusionLongestShare, 1);
  assert.ok(evaluate(ex).multiExclusion);
  // reasonTestWise: an assessment of such items is passed by dropping reasoned options (score 1 against a 0.7 pass mark),
  // and fails once the key also gives a reason (guess among none dropped: 1/4).
  const withAssessment = (q) => ({ id: "tw", modules: [{ id: "m1", lessons: [{ id: "l", check: [] }], assessment: { passMark: 0.7, questions: Array.from({ length: 5 }, (_, i) => ({ ...q, prompt: `Which ${i}?` })) } }] });
  const tw = analyseCourse(withAssessment(single));
  assert.deepEqual(tw.justification.reasonTestWisePasses, ["m1:1"]);
  assert.ok(evaluate(tw).reasonTestWise);
  const balanced = { ...single, options: ["Pilot it because it shows problems early", ...single.options.slice(1)] };
  assert.equal(evaluate(analyseCourse(withAssessment(balanced))).reasonTestWise, null);
});
