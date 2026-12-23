// Audit items D5 (reshuffled retakes), D7 (lesson completion) and Phase 7 (completion records).
import { test } from "node:test";
import assert from "node:assert/strict";
import { attemptSeed, lessonCompletable, completionEvidence } from "../src/core/assessment-policy.js";
import { awardDraft, certificateFromAward, checkFingerprint, canonicalPayload } from "../src/core/certificate.js";
import { normalizeState } from "../src/core/state.js";

/** A certificate as claimCertificate() makes it, with a chosen date. */
const createCertificate = ({ issuedAt = Date.now(), evidence, ...draft }) => certificateFromAward({ ...awardDraft(draft), issuedAt }, { evidence });

test("each attempt gets a new option-order seed", () => {
  assert.equal(attemptSeed(undefined), 1);
  assert.equal(attemptSeed({ attempts: 4 }), 5);
});

test("a lesson with work is completable only after that work is attempted", () => {
  const reading = { id: "r" };
  const withEx = { id: "e", exercise: { tests: [] } };
  const withChecks = { id: "c", check: [{ type: "single" }] };
  assert.equal(lessonCompletable(reading, {}), true);
  assert.equal(lessonCompletable(withEx, {}), false);
  assert.equal(lessonCompletable(withEx, { exercises: { e: { passed: false } } }), true, "an attempt is enough");
  assert.equal(lessonCompletable(withChecks, { checks: { c: { score: 0 } } }), true);
  assert.equal(lessonCompletable(withChecks, { lessons: { c: 123 } }), true, "previously completed lessons stay completable");
  assert.equal(lessonCompletable(withChecks, undefined), false);
});

const COURSE = {
  id: "demo",
  title: "Demo",
  skills: ["one"],
  modules: [
    { id: "m1", assessment: { questions: [] }, lessons: [{ id: "a", exercise: { type: "code" } }, { id: "b", check: [{}] }, { id: "c" }] },
    { id: "m2", lessons: [{ id: "d" }] },
  ],
  final: { questions: [] },
  project: { milestones: [{ id: "p1" }, { id: "p2" }] },
};

test("completion evidence reports what was observed and never claims competency", () => {
  const cstate = {
    lessons: { a: 1, b: 1, c: 1 },
    exercises: { a: { passed: true } },
    checks: { b: { score: 1 } },
    assessments: { m1: { best: 80, attempts: 2, passed: true }, final: { best: 75, attempts: 3, passed: true } },
    project: { milestones: { p1: { done: true } } },
  };
  const e = completionEvidence(COURSE, cstate);
  assert.deepEqual(e, {
    lessonsCompleted: 3, lessonsTotal: 4,
    exercisesAttempted: 1, exercisesGraded: 1, exercisesPassed: 1, exercisesTotal: 1,
    checksAnswered: 1, checksTotal: 1,
    assessmentsPassed: 2, assessmentsTotal: 2,
    finalBest: 75, finalAttempts: 3,
    milestonesSelfReported: 1, milestonesTotal: 2,
    competencyVerified: false,
  });
  assert.equal(completionEvidence(COURSE, undefined).lessonsCompleted, 0, "empty state is safe");
});

test("a finished reflection is counted as tried, never as passed", () => {
  const course = { modules: [{ id: "m", lessons: [{ id: "a", exercise: { type: "reflect" } }, { id: "b", exercise: { type: "order" } }] }] };
  const e = completionEvidence(course, { exercises: { a: { passed: true }, b: { passed: true } } });
  assert.deepEqual([e.exercisesAttempted, e.exercisesGraded, e.exercisesPassed, e.exercisesTotal], [2, 1, 1, 2]);
});

test("old progress state still loads and works with the policy", () => {
  // Shape written before this change: no new fields were added.
  const old = normalizeState({ version: 2, courses: { demo: { lessons: { a: 1 }, assessments: { final: { best: 40, passed: false, attempts: 1 } } } } });
  assert.equal(attemptSeed(old.courses.demo.assessments.final), 2);
  assert.equal(lessonCompletable({ id: "a", exercise: {} }, old.courses.demo), true);
});

test("completion records: v2 covers the evidence, v1 records still verify", async () => {
  const v1 = await createCertificate({ course: COURSE, name: "Sam", issuedAt: 1000 });
  assert.equal(v1.v, undefined);
  assert.equal(await checkFingerprint(v1), true, "records issued before v2 still verify");

  const evidence = completionEvidence(COURSE, { lessons: { a: 1 } });
  const v2 = await createCertificate({ course: COURSE, name: "Sam", issuedAt: 1000, evidence });
  assert.equal(v2.v, 2);
  assert.equal(await checkFingerprint(v2), true);
  assert.equal(await checkFingerprint({ ...v2, evidence: { ...evidence, competencyVerified: true } }), false, "editing evidence breaks the fingerprint");
  const { v, evidence: _e, ...downgraded } = v2;
  assert.equal(await checkFingerprint(downgraded), false, "stripping v2 fields does not pass as v1");
  assert.notEqual(canonicalPayload(v1), canonicalPayload(v2));
});
