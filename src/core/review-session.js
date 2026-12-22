/*
 * Putting a review session together. Pure: no DOM; course loading is passed in.
 * The schedule itself is in review.js.
 */
import { SESSION_SIZE, INTERVALS, dueCards, parseId, unpack, pack, findQuestion } from "./review.js";

const DAY = 86_400_000;
const startOfDay = (at, plus = 0) => {
  const d = new Date(at);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + plus).getTime();
};

/** Take turns between courses, keeping each course's own order, so neighbouring questions come from different places. */
export function mixCourses(cards) {
  const piles = new Map();
  for (const c of cards) piles.set(c.course, [...(piles.get(c.course) || []), c]);
  const out = [];
  while (out.length < cards.length) for (const pile of piles.values()) if (pile.length) out.push(pile.shift());
  return out;
}

/** Cards for optional practice before anything is due: the least settled first, then the soonest due. */
export function earlyCards(review, now = Date.now()) {
  return Object.entries(review?.cards || {})
    .map(([id, s]) => ({ ...parseId(id), ...unpack(s) }))
    .filter((c) => c.due > now)
    .sort((a, b) => a.step - b.step || a.due - b.due || (a.id < b.id ? -1 : 1));
}

export const sessionOrder = (review, { early = false, now = Date.now() } = {}) => mixCourses(early ? earlyCards(review, now) : dueCards(review, now));

/**
 * Turn cards into playable questions, loading only the courses they need.
 * `isGone(error)`: the course itself no longer exists, as opposed to not loading.
 * @returns {{cards: object[], stale: string[], failed: string[]}} stale: ids whose question was rewritten or removed; failed: course ids that didn't load
 */
export async function resolveCards(ordered, load, { size = SESSION_SIZE, isGone = () => false } = {}) {
  const courses = new Map(); // id → course | "failed" | "gone"
  const cards = [];
  const stale = [];
  for (let i = 0; cards.length < size && i < ordered.length; ) {
    const batch = ordered.slice(i, i + size - cards.length);
    i += batch.length;
    const wanted = [...new Set(batch.map((c) => c.course))].filter((id) => !courses.has(id));
    await Promise.all(wanted.map((id) => load(id).then((c) => courses.set(id, c), (e) => courses.set(id, isGone(e) ? "gone" : "failed"))));
    for (const card of batch) {
      const course = courses.get(card.course);
      if (course === "failed") continue;
      const found = course === "gone" ? null : findQuestion(course, card);
      if (found) cards.push({ ...card, ...found, courseTitle: course.title });
      else stale.push(card.id);
    }
  }
  return { cards, stale, failed: [...courses].filter(([, c]) => c === "failed").map(([id]) => id) };
}

/** Put cards that can't be asked aside for a month, so they don't count as due when there is nothing to answer. */
export function setAside(review, ids, now = Date.now()) {
  const cards = { ...review?.cards };
  for (const id of ids) if (cards[id]) cards[id] = pack({ ...unpack(cards[id]), due: startOfDay(now, 30), at: now });
  return { ...review, cards, updatedAt: Math.max(now, (review?.updatedAt || 0) + 1) };
}

/** "today", "tomorrow", "in 3 days", "in 5 weeks" for a due time. */
export function dueLabel(due, now = Date.now()) {
  const days = Math.round((startOfDay(due) - startOfDay(now)) / DAY);
  if (days <= 0) return "today";
  if (days === 1) return "tomorrow";
  if (days < 21) return `in ${days} days`;
  return days < 70 ? `in ${Math.round(days / 7)} weeks` : `in ${Math.round(days / 30)} months`;
}

/** When a set of cards comes back, soonest first: [{ label, count }]. */
export function upcoming(review, ids, now = Date.now()) {
  const groups = new Map();
  ids
    .filter((id) => review?.cards?.[id])
    .map((id) => unpack(review.cards[id]).due)
    .sort((a, b) => a - b)
    .forEach((due) => groups.set(dueLabel(due, now), (groups.get(dueLabel(due, now)) || 0) + 1));
  return [...groups].map(([label, count]) => ({ label, count }));
}

/** How many cards sit at each interval: [{ days, count }], shortest first. */
export function spread(review) {
  const out = INTERVALS.map((days) => ({ days, count: 0 }));
  for (const s of Object.values(review?.cards || {})) out[Math.min(out.length - 1, unpack(s).step)].count += 1;
  return out;
}
