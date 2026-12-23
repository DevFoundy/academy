/*
 * Optional spaced review of knowledge-check questions. Pure: no DOM, no storage.
 *
 * Kept in `labs.review` (see activity.js for why it isn't a top-level key):
 *   labs.review = { on: true, cards: { "course/lesson/hash": "step|due|at|reviews" } }
 *
 * A card is a pointer to a question plus its schedule, packed into one short
 * string because all of a learner's data shares one synced document. The hash
 * comes from the prompt, so a rewritten question starts fresh instead of
 * inheriting the schedule of the old one.
 */
import { hashString } from "./scoring.js";

const DAY = 86_400_000;
/** Days until the next review after each successful recall in a row. */
export const INTERVALS = [1, 3, 7, 16, 35, 90];
export const SESSION_SIZE = 12;

export const reviewable = (q) => q.type !== "short"; // written answers are self-assessed
export const cardId = (courseId, lessonId, q) => `${courseId}/${lessonId}/${hashString(q.prompt).toString(36)}`;

export function unpack(s) {
  const [step, due, at, reviews] = String(s).split("|").map(Number);
  return { step: step || 0, due: due || 0, at: at || 0, reviews: reviews || 0 };
}
export const pack = (c) => [c.step, c.due, c.at, c.reviews].join("|");

export function parseId(id) {
  const [course, lesson, hash] = id.split("/");
  return { id, course, lesson, hash };
}

/** Start of the learner's local day `days` from now: a card is due all day, not at a minute past an hour. */
function dueIn(days, now) {
  const d = new Date(now);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + days).getTime();
}

/**
 * Schedule after an answer. Correct: the next, longer interval. Wrong: back
 * one step and due tomorrow, so one slip doesn't erase months of recall.
 * Answering early (before a card is due) never pushes it further away.
 */
export function schedule(prev, correct, now = Date.now()) {
  if (!prev) return { step: 0, due: dueIn(INTERVALS[0], now), at: now, reviews: 1 };
  const reviews = prev.reviews + 1;
  if (!correct) return { step: Math.max(0, prev.step - 1), due: dueIn(1, now), at: now, reviews };
  if (now < prev.due) return { ...prev, at: now, reviews };
  const step = Math.min(INTERVALS.length - 1, prev.step + 1);
  return { step, due: dueIn(INTERVALS[step], now), at: now, reviews };
}

/** The more recently answered card wins; ties are broken by content so every device agrees. */
export function mergeCard(a, b) {
  const [x, y] = [unpack(a).at, unpack(b).at];
  return x > y ? a : y > x ? b : a >= b ? a : b;
}

const cardsOf = (review) => (review && typeof review.cards === "object" && review.cards) || {};
export const reviewOn = (review) => review?.on !== false;

/** Cards due now, longest overdue first. */
export function dueCards(review, now = Date.now()) {
  if (!reviewOn(review)) return [];
  return Object.entries(cardsOf(review))
    .map(([id, s]) => ({ ...parseId(id), ...unpack(s) }))
    .filter((c) => c.due <= now)
    .sort((a, b) => a.due - b.due || (a.id < b.id ? -1 : 1));
}

/** Counts for the dashboard. `secure`: recalled over an interval of 16 days or more. */
export function reviewSummary(review, now = Date.now()) {
  const all = Object.values(cardsOf(review)).map(unpack);
  const next = all.filter((c) => c.due > now).reduce((m, c) => Math.min(m, c.due), Infinity);
  return { on: reviewOn(review), total: all.length, due: reviewOn(review) ? all.filter((c) => c.due <= now).length : 0, secure: all.filter((c) => c.step >= 3).length, nextDue: next === Infinity ? null : next };
}

/** Find a card's question in a loaded course; null when it was rewritten or removed. */
export function findQuestion(course, card) {
  for (const m of course.modules)
    for (const l of m.lessons)
      if (l.id === card.lesson) {
        const q = l.check.find((x) => reviewable(x) && cardId(course.id, l.id, x) === card.id);
        return q ? { q, lesson: l, module: m } : null;
      }
  return null;
}
