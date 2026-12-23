/*
 * Learning days and the weekly rhythm. Pure: no DOM, no storage.
 *
 * Kept in `labs.activity` because the deployed Firestore rules accept a fixed
 * set of top-level state keys; a new one would make every signed-in save fail.
 *
 *   labs.activity = { days: { "2026-12-22": { lesson: 2, practice: 3 } }, goal: 3, goalAt, updatedAt }
 *
 * The streak is deliberately forgiving: it counts learning days, and up to
 * MAX_REST rest days in a row don't end it. Nothing is ever taken away; the
 * total and the best run stay for good. There are no reminders, freezes or losses.
 */

export const MAX_REST = 2;
export const MAX_DAYS = 1100; // about three years; keeps the synced document small
export const DEFAULT_GOAL = 3;
export const KINDS = ["lesson", "practice", "assessment", "review"];

const DAY = /^\d{4}-\d{2}-\d{2}$/;
const obj = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v : {});

/** The learner's own calendar day, not UTC. */
export function dayKey(at = Date.now()) {
  const d = new Date(at);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** Whole days between two day keys (DST-safe: compares calendar dates). */
export function daysBetween(a, b) {
  const utc = (k) => Date.UTC(...k.split("-").map((n, i) => Number(n) - (i === 1 ? 1 : 0)));
  return Math.round((utc(b) - utc(a)) / 86_400_000);
}

export function shiftDay(key, by) {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + by)).toISOString().slice(0, 10);
}

/** Record one piece of real learning. Returns the new activity record. */
export function addActivity(activity, kind, at = Date.now()) {
  const a = obj(activity);
  const key = dayKey(at);
  const day = obj(obj(a.days)[key]);
  return { ...a, days: trimDays({ ...obj(a.days), [key]: { ...day, [kind]: (Number(day[kind]) || 0) + 1 } }) };
}

export function trimDays(days) {
  const keys = Object.keys(obj(days)).filter((k) => DAY.test(k)).sort();
  return Object.fromEntries(keys.slice(-MAX_DAYS).map((k) => [k, days[k]]));
}

/** Same day on two devices: keep the larger count of each kind, so syncing twice never inflates it. */
export function mergeDay(p, q) {
  const [a, b] = [obj(p), obj(q)];
  return Object.fromEntries([...new Set([...Object.keys(a), ...Object.keys(b)])].sort().map((k) => [k, Math.max(Number(a[k]) || 0, Number(b[k]) || 0)]));
}

export function goalOf(activity) {
  const g = Number(obj(activity).goal);
  return g >= 1 && g <= 7 ? Math.round(g) : DEFAULT_GOAL;
}

/**
 * Everything the interface shows.
 * week: Monday to Sunday of the current week, [{ key, active, today, future }].
 */
export function rhythm(activity, now = Date.now()) {
  const today = dayKey(now);
  const days = Object.keys(obj(obj(activity).days)).filter((k) => DAY.test(k) && k <= today).sort();
  let best = 0;
  let run = 0;
  days.forEach((k, i) => {
    run = i && daysBetween(days[i - 1], k) <= MAX_REST + 1 ? run + 1 : 1;
    best = Math.max(best, run);
  });
  const last = days.at(-1) || null;
  const since = last ? daysBetween(last, today) : Infinity;
  const [y, m, d] = today.split("-").map(Number);
  const monday = shiftDay(today, -((new Date(Date.UTC(y, m - 1, d)).getUTCDay() + 6) % 7));
  const has = new Set(days);
  const week = Array.from({ length: 7 }, (_, i) => {
    const key = shiftDay(monday, i);
    return { key, active: has.has(key), today: key === today, future: key > today };
  });
  const goal = goalOf(activity);
  const thisWeek = week.filter((x) => x.active).length;
  return { current: since <= MAX_REST + 1 ? run : 0, best, total: days.length, last, activeToday: since === 0, week, thisWeek, goal, goalMet: thisWeek >= goal };
}
