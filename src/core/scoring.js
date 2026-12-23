/*
 * Question grading. Pure.
 *
 * Responses:
 *   single | scenario  → option index
 *   debug              → clicked line number (1-based)
 *   multi              → array of option indexes
 *   fill               → string
 *   code               → string (the text that fills the ____ blank)
 *   order              → array of item strings in the learner's order
 *   short              → { text, points: boolean[] }  (self-assessed, unscored)
 */
import { AUTO_SCORED } from "./schema.js";

export const normalizeText = (s) =>
  String(s ?? "")
    .trim()
    .toLowerCase()
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/\s+/g, " ")
    .replace(/^["'`]+|["'`.!]+$/g, "")
    .trim();

export const normalizeCode = (s) =>
  String(s ?? "")
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/\s+/g, "")
    .replace(/;+$/, "");

/** Equal after normalising; answers made only of punctuation are compared as typed. */
const sameText = (accepted, given) => {
  const want = normalizeText(accepted);
  return want ? want === normalizeText(given) : String(accepted).trim() === String(given).trim();
};

export function isAnswered(q, r) {
  switch (q.type) {
    case "multi":
      return Array.isArray(r) && r.length > 0;
    case "order":
      return Array.isArray(r) && r.length === q.items.length;
    case "fill":
    case "code":
      return typeof r === "string" && r.trim().length > 0;
    case "short":
      return !!(r && typeof r.text === "string" && r.text.trim().length >= 10);
    default:
      return Number.isInteger(r);
  }
}

/** Returns { correct: true|false|null, scored: boolean } — null when not auto-scored. */
export function gradeQuestion(q, r) {
  if (!AUTO_SCORED.has(q.type)) return { correct: null, scored: false };
  // A blank is never right, even when an accepted answer (such as "") normalises to nothing.
  if (!isAnswered(q, r)) return { correct: false, scored: true };
  let correct = false;
  switch (q.type) {
    case "single":
    case "scenario":
      correct = r === q.answer;
      break;
    case "debug":
      correct = r === q.answerLine;
      break;
    case "multi": {
      const want = [...q.answers].sort().join(",");
      const got = [...new Set(Array.isArray(r) ? r : [])].sort().join(",");
      correct = want === got;
      break;
    }
    case "fill":
      correct = q.accept.some((a) => (q.caseSensitive ? String(a).trim() === String(r).trim() : sameText(a, r)));
      break;
    case "code": {
      const n = normalizeCode(r);
      correct = q.accept.some((a) => normalizeCode(a) === n);
      break;
    }
    case "order":
      correct = Array.isArray(r) && r.length === q.items.length && r.every((x, i) => x === q.items[i]);
      break;
  }
  return { correct, scored: true };
}

/** Grade a whole assessment. Unscored (short) questions don't count toward the total. */
export function gradeAssessment(questions, responses, passMark = 0.7) {
  const results = questions.map((q, i) => ({ ...gradeQuestion(q, responses[i]), answered: isAnswered(q, responses[i]) }));
  const scored = results.filter((r) => r.scored);
  const correct = scored.filter((r) => r.correct).length;
  const total = scored.length;
  const percent = total ? Math.round((correct / total) * 100) : 100;
  return { results, correct, total, percent, passed: total === 0 || correct / total >= passMark - 1e-9 };
}

/** Deterministic shuffle (so an order question doesn't start solved). */
export function shuffleSeeded(items, seed = 1) {
  const a = [...items];
  let s = seed >>> 0 || 1;
  const rand = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  if (a.length > 1 && a.every((x, i) => x === items[i])) [a[0], a[1]] = [a[1], a[0]];
  return a;
}

/**
 * Display order of a choice question's options, as original option indexes.
 * Seeded by the question key, so the order is stable across reloads; assessment
 * keys include the attempt number, so a retake shows a new order. The position
 * an option is shown in carries no meaning: inputs keep the original index as
 * their value, so grading, feedback and `answer`/`answers` are unchanged.
 */
export function optionOrder(q, key) {
  return shuffleSeeded(q.options.map((_, i) => i), hashString(`${key}|${q.prompt}`));
}

export function hashString(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
