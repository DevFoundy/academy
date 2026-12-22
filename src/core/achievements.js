/*
 * Achievements and the learning totals behind them. Pure: no DOM, no storage.
 *
 * The rules: each one is worked out from data the Academy already tracks, says
 * exactly what earns it, and counts something that only goes up. Nothing here
 * expires or depends on an unbroken run continuing.
 */
import { CATALOG_BY_ID } from "../data/loader.js";
import { rhythm, shiftDay } from "./activity.js";

export function learningStats(state, catalogById = CATALOG_BY_ID) {
  const enrolled = Object.entries(state.courses)
    .map(([id, c]) => ({ entry: catalogById.get(id), c }))
    .filter((x) => x.entry && x.entry.status === "published");
  const assessments = enrolled.flatMap((x) => Object.values(x.c.assessments || {}));
  const scored = assessments.filter((a) => a.attempts > 0);
  const days = rhythm(state.labs?.activity);
  return {
    enrolled,
    inProgress: enrolled.filter((x) => !x.c.completedAt).sort((a, b) => (b.c.lastAt || 0) - (a.c.lastAt || 0)),
    completed: enrolled.filter((x) => x.c.completedAt),
    lessonsDone: enrolled.reduce((s, x) => s + Object.keys(x.c.lessons).length, 0),
    passed: assessments.filter((a) => a.passed).length,
    avgBest: scored.length ? Math.round(scored.reduce((s, a) => s + (a.best || 0), 0) / scored.length) : null,
    perfect: assessments.filter((a) => a.best === 100).length,
    exercisesPassed: enrolled.reduce((s, x) => s + Object.values(x.c.exercises || {}).filter((e) => e.passed).length, 0),
    certificates: Object.values(state.certificates).filter(Boolean),
    // Ever written or saved: tidying up later doesn't take an achievement away.
    notes: Object.keys(state.notes).length,
    bookmarked: Object.keys(state.bookmarks).length,
    schools: new Set(enrolled.map((x) => x.entry.school)).size,
    days: days.total,
    longestRun: days.best,
    reviews: Object.values(state.labs?.activity?.days || {}).reduce((s, d) => s + (Number(d?.review) || 0), 0),
  };
}

/** `have` of `need` drives the progress shown before an achievement is earned. */
export function achievements(st) {
  const a = (id, title, desc, have, need, glyph) => ({ id, title, desc, have: Math.min(have, need), need, got: have >= need, glyph });
  return [
    a("first-lesson", "First steps", "Complete your first lesson", st.lessonsDone, 1, "1"),
    a("ten-lessons", "Ten lessons in", "Complete 10 lessons", st.lessonsDone, 10, "10"),
    a("fifty-lessons", "Half a hundred", "Complete 50 lessons", st.lessonsDone, 50, "50"),
    a("hands-on", "Hands on", "Finish an interactive exercise", st.exercisesPassed, 1, "{ }"),
    a("assessed", "Assessment passed", "Pass a module or final assessment", st.passed, 1, "✓"),
    a("perfect", "Perfect score", "Score 100% on an assessment", st.perfect, 1, "100"),
    a("notes", "Note taker", "Write notes on 5 lessons", st.notes, 5, "✎"),
    a("curator", "Curator", "Bookmark 5 lessons", st.bookmarked, 5, "★"),
    a("explorer", "Explorer", "Start courses in 3 different schools", st.schools, 3, "✳"),
    a("seven-days", "A week's worth", "Learn on 7 days, in any pattern", st.days, 7, "7"),
    a("thirty-days", "Thirty days", "Learn on 30 days, in any pattern", st.days, 30, "30"),
    a("rhythm", "Found a rhythm", "Reach 10 learning days with no more than 2 rest days between them", st.longestRun, 10, "♪"),
    a("first-review", "Second look", "Answer 10 review questions", st.reviews, 10, "↺"),
    a("many-reviews", "Many happy returns", "Answer 100 review questions", st.reviews, 100, "∞"),
    a("course", "Course complete", "Finish a whole course", st.completed.length, 1, "◎"),
    a("certified", "Certified", "Earn a certificate", st.certificates.length, 1, "✦"),
  ];
}

/** The last `n` weeks, oldest first, Monday to Sunday: [[{ key, active, today, future }×7]…]. */
export function learningWeeks(activity, n = 12, now = Date.now()) {
  const { week } = rhythm(activity, now);
  const has = activity?.days || {};
  return Array.from({ length: n }, (_, w) => week.map((d) => ({ ...d, key: shiftDay(d.key, (w - n + 1) * 7) })).map((d) => ({ key: d.key, active: !!has[d.key] && !(w === n - 1 && d.future), today: w === n - 1 && d.today, future: w === n - 1 && d.future })));
}
