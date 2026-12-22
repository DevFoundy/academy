/*
 * Assessment and completion policy. Pure: no DOM, no storage.
 *
 * Knowledge checks, exercises and assessments all give explanations straight
 * away and can be retaken at once. Two rules keep results meaningful without
 * penalising a learner: option order is reshuffled for each attempt, and a
 * lesson counts as complete only after some of its work has been attempted.
 * Uses only fields that already exist in progress state ({ best, passed,
 * attempts, at, passedAt }), so stored and synced progress stays compatible.
 */

/** Attempt number used to seed option order, so each retake shows a new order. */
export function attemptSeed(prev) {
  return (prev?.attempts || 0) + 1;
}

/** How many scored questions must be right to pass. The same rule as gradeAssessment. */
export function neededToPass(scored, passMark = 0.7) {
  return Math.ceil(scored * passMark - 1e-9);
}

/**
 * Audit item D7: "Mark as complete" needs an attempt at the lesson's work, so
 * completion is not purely self-declared. A lesson with no exercise and no
 * checks can be completed straight away; a lesson already completed stays so.
 */
export function lessonCompletable(lesson, cstate) {
  const c = cstate || {};
  const hasWork = !!lesson.exercise || (lesson.check || []).length > 0;
  if (!hasWork) return true;
  return !!(c.lessons?.[lesson.id] || c.exercises?.[lesson.id] || c.checks?.[lesson.id]);
}

/** Exercise types with a verified right/wrong result (reflections and labs aren't graded). */
export const GRADED_EXERCISES = new Set(["code", "order", "match", "classify", "predict"]);

/**
 * Evidence behind a course completion record (Phase 7). Each line says what the
 * platform actually observed, so a record never implies more than happened.
 */
export function completionEvidence(course, cstate) {
  const c = cstate || {};
  const lessons = (course.modules || []).flatMap((m) => m.lessons || []);
  const withEx = lessons.filter((l) => l.exercise);
  const graded = withEx.filter((l) => GRADED_EXERCISES.has(l.exercise.type));
  const withChecks = lessons.filter((l) => (l.check || []).length);
  const assessmentIds = [...(course.modules || []).filter((m) => m.assessment).map((m) => m.id), ...(course.final ? ["final"] : [])];
  const assessments = assessmentIds.map((id) => ({ id, best: c.assessments?.[id]?.best ?? 0, attempts: c.assessments?.[id]?.attempts ?? 0, passed: !!c.assessments?.[id]?.passed }));
  const final = assessments.find((a) => a.id === "final") || null;
  const milestones = course.project?.milestones || [];
  return {
    lessonsCompleted: lessons.filter((l) => c.lessons?.[l.id]).length,
    lessonsTotal: lessons.length,
    exercisesAttempted: withEx.filter((l) => c.exercises?.[l.id]).length,
    exercisesGraded: graded.length,
    exercisesPassed: graded.filter((l) => c.exercises?.[l.id]?.passed).length,
    exercisesTotal: withEx.length,
    checksAnswered: withChecks.filter((l) => c.checks?.[l.id]).length,
    checksTotal: withChecks.length,
    assessmentsPassed: assessments.filter((a) => a.passed).length,
    assessmentsTotal: assessments.length,
    finalBest: final ? final.best : null,
    finalAttempts: final ? final.attempts : null,
    milestonesSelfReported: milestones.filter((m) => c.project?.milestones?.[m.id]?.done).length,
    milestonesTotal: milestones.length,
    competencyVerified: false,
  };
}
