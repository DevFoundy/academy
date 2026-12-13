/*
 * Mascot reactions: which motion, expression and line answer each REAL app event.
 * Pure module (no DOM) so it can be unit-tested. Scoring never depends on it:
 * callers grade first (core/scoring.js), then report the verified outcome here.
 *
 * Honesty rules:
 *  - lines never explain an answer themselves; they point to the course's own
 *    feedback/explanation, which the question component already shows;
 *  - lines never name an option by letter or position (options are shuffled);
 *  - assessments react to the submitted result only, never to selections;
 *  - big celebrations are rationed so they keep meaning something.
 */

export const MOTIONS = {
  idle: "DF-01",
  wave: "DF-03",
  peek: "DF-04",
  celebrate: "DF-05",
  confetti: "DF-06",
  thinking: "DF-07",
  typing: "DF-08",
  reading: "DF-09",
  encourage: "DF-10",
  loading: "DF-11",
  point: "DF-13",
  nod: "DF-14",
  bugFix: "DF-18",
  trophy: "DF-19",
};

const LINES = {
  checkCorrect: ["Exactly! You've got it.", "Great reasoning!", "That's the right approach."],
  checkWrong: ["Good attempt! The explanation under the question shows why.", "Not quite. Read the feedback below, then try again.", "Nearly there. Check the explanation and have another go."],
};

export const CELEBRATE_GAP_MS = 45_000;

/** How to answer each of the eight question types. Never mentions the content itself. */
export const QUESTION_TIPS = {
  single: "Choose the one best answer.",
  scenario: "Read the scenario first, then choose the one best answer.",
  multi: "Select every option that applies. There may be more than one.",
  fill: "Type your answer in the box.",
  code: "Type the missing code into the blank.",
  debug: "Click the line that contains the bug. Arrow keys move between lines.",
  order: "Use the up and down buttons to put the items in order.",
  short: "Write a few sentences in your own words. This one isn't auto-graded.",
};

/**
 * Create a per-view reaction policy. `react(event, data)` returns
 * { motion, expression, line, loop, then } or null when the mascot should stay quiet.
 */
export function createReactionPolicy({ now = () => Date.now(), celebrateGapMs = CELEBRATE_GAP_MS } = {}) {
  let lastCelebration = -Infinity;
  const rotation = {};
  const nextLine = (key) => {
    const list = LINES[key];
    const i = (rotation[key] = ((rotation[key] ?? -1) + 1) % list.length);
    return list[i];
  };
  const canCelebrate = () => now() - lastCelebration >= celebrateGapMs;
  const celebrated = () => (lastCelebration = now());

  function react(event, data = {}) {
    switch (event) {
      case "welcome":
        return data.returning
          ? { motion: MOTIONS.wave, expression: null, line: `Welcome back${data.name ? `, ${data.name}` : ""}! ${data.resumeTitle ? `Ready to continue “${data.resumeTitle}”?` : "Pick up where you left off."}`, then: MOTIONS.idle }
          : { motion: MOTIONS.peek, expression: null, line: "Hi! Welcome to DevFoundy Academy. Pick a course and I'll keep you company while you learn.", then: MOTIONS.idle };
      case "lesson-start":
        return { motion: MOTIONS.reading, expression: null, line: data.hasExercise ? "New lesson. Read it through, try the exercise, then check your understanding." : "New lesson. Read it through, then check your understanding at the end.", loop: false, then: MOTIONS.idle };
      case "exercise-start":
        return data.coding
          ? { motion: MOTIONS.typing, expression: null, line: "Hands-on time. Run your code as often as you like.", loop: false, then: MOTIONS.idle }
          : { motion: MOTIONS.thinking, expression: null, line: "Interactive exercise. Take it one step at a time.", loop: false, then: MOTIONS.idle };
      case "hint":
        return { motion: MOTIONS.point, expression: null, line: data.remaining > 0 ? "Here's a hint from the exercise. Another one is available if you need it." : "Here's a hint from the exercise.", then: MOTIONS.idle };
      case "exercise-result":
        if (data.passed) {
          const big = canCelebrate();
          if (big) celebrated();
          return { motion: big ? MOTIONS.bugFix : MOTIONS.nod, expression: big ? null : "happy", line: "It works! Nice job.", then: MOTIONS.idle, thenExpression: "happy" };
        }
        return { motion: MOTIONS.encourage, expression: null, line: "Not passing yet. The results show what to look at next.", then: MOTIONS.idle };
      case "check-result":
        if (data.answered === false) return null;
        if (data.type === "short") return { motion: MOTIONS.nod, expression: "thoughtful", line: "Compare your answer with the model answer and key points below.", then: MOTIONS.idle };
        if (data.correct) {
          const big = canCelebrate();
          if (big) celebrated();
          return { motion: big ? MOTIONS.celebrate : MOTIONS.nod, expression: big ? null : "happy", line: nextLine("checkCorrect"), then: MOTIONS.idle, thenExpression: "happy" };
        }
        return { motion: MOTIONS.encourage, expression: null, line: nextLine("checkWrong"), then: MOTIONS.idle, thenExpression: "sad-supportive" };
      case "question-focus":
        return QUESTION_TIPS[data.type] ? { motion: MOTIONS.nod, expression: "thoughtful", line: QUESTION_TIPS[data.type], then: MOTIONS.idle, thenExpression: "focused" } : null;
      case "quiz-start":
        return { motion: MOTIONS.thinking, expression: null, line: `${data.total} questions, pass mark ${data.passPercent}%. Take your time: explanations appear after you submit.`, loop: false, then: MOTIONS.idle, thenExpression: "focused" };
      case "assessment-result":
        if (data.passed) {
          celebrated();
          return { motion: data.final ? MOTIONS.trophy : MOTIONS.confetti, expression: null, line: `Passed with ${data.percent}%. ${data.final ? "That was the final assessment!" : "On to the next part."}`, then: MOTIONS.idle, thenExpression: "proud" };
        }
        return { motion: MOTIONS.encourage, expression: null, line: `${data.percent}% this time. Read the explanations for the questions you missed, then retake it when you're ready.`, then: MOTIONS.idle, thenExpression: "sad-supportive" };
      case "lesson-complete":
        if (data.done === false) return null;
        celebrated();
        return { motion: MOTIONS.celebrate, expression: null, line: "Lesson complete. Nice work!", then: MOTIONS.idle, thenExpression: "happy" };
      case "course-complete":
        celebrated();
        return { motion: MOTIONS.trophy, expression: null, line: `You finished “${data.title || "the course"}”! Your certificate is ready.`, then: MOTIONS.idle, thenExpression: "proud" };
      case "loading":
        return { motion: MOTIONS.loading, expression: null, line: "", loop: true };
      default:
        return null;
    }
  }
  return { react };
}

/** Per-session "have we greeted?" flag, so the hello wave plays once, not on every page. */
export function shouldGreet(storage, key = "devfoundy-academy:greeted") {
  try {
    if (storage.getItem(key)) return false;
    storage.setItem(key, "1");
  } catch {}
  return true;
}

/** A learner is "returning" only if they have real progress on this device/account. */
export function isReturning(state) {
  return Object.keys(state?.courses || {}).length > 0 || (state?.recent || []).length > 0;
}
