/*
 * What should this learner do next? Pure: no DOM, no storage.
 *
 * Returns one recommendation with the reason for it, so the page never offers
 * advice it can't explain. Works from catalogue entries: every published
 * course has an assessment per module, a final assessment and a project.
 */
import { flatLessons, resumeLesson, recommendCourses } from "./progress.js";
import { reviewSummary } from "./review.js";
import { plural } from "./dom.js";

const DAY = 86_400_000;
/** After this long away, a short review comes before new material. */
export const AWAY_DAYS = 7;

/**
 * The next step inside one course the learner has started.
 * { kind: "retake" | "resume" | "assessment" | "final" | "project" | "locked", … }
 * "locked": a guest has finished everything that is open without signing in.
 */
export function courseStep(entry, cstate, { guest = false } = {}) {
  const c = cstate || {};
  const lessons = flatLessons(entry);
  const done = (l) => !!c.lessons?.[l.id];
  const passed = (id) => !!c.assessments?.[id]?.passed;
  const modules = guest ? entry.modules.slice(0, 1) : entry.modules;
  const complete = modules.filter((m) => m.lessons.every(done));
  const lastDone = Math.max(0, ...Object.values(c.lessons || {}).map((l) => l.completedAt || 0));
  const href = (path) => `#/learn/${entry.id}/${path}`;
  const lessonStep = (id, kind = "resume") => {
    const at = lessons.find((x) => x.lesson.id === id);
    return { kind, id, href: href(id), title: at.lesson.title, module: at.module.title, number: at.index + 1, fresh: !Object.keys(c.lessons || {}).length };
  };
  const tried = (id) => (c.assessments?.[id]?.attempts || 0) > 0;
  const assess = (m) => ({ kind: tried(m.id) ? "retake" : "assessment", id: m.id, href: href(`assessment/${m.id}`), title: m.title, best: c.assessments?.[m.id]?.best || 0 });

  const open = lessons.filter((x) => (!guest || x.moduleIndex === 0) && !done(x.lesson));
  const lesson = open.length ? lessonStep(resumeLesson(entry, c, { guest })) : null;
  // A failed assessment leads only until the learner moves on to more lessons; it comes back once those are done.
  const failed = complete.find((m) => tried(m.id) && !passed(m.id) && (!lesson || (c.assessments[m.id].at || 0) >= lastDone));
  if (failed) return { ...assess(failed), alt: lesson };
  if (lesson) return lesson;
  const untaken = complete.find((m) => !passed(m.id));
  if (untaken) return assess(untaken);
  if (guest) {
    const next = lessons.find((x) => x.moduleIndex > 0 && !done(x.lesson));
    return next ? lessonStep(next.lesson.id, "locked") : lessonStep(lessons.at(-1).lesson.id);
  }
  if (!passed("final")) return { kind: "final", id: "final", href: href("assessment/final"), title: "Final assessment", tried: tried("final"), best: c.assessments?.final?.best || 0 };
  return { kind: "project", id: "project", href: href("project"), title: entry.projectTitle || "Final project" };
}

/** What a step is called, and what its button says. */
export const stepTitle = (step) => (step.kind === "retake" || step.kind === "assessment" ? `Assessment: ${step.title}` : step.kind === "project" ? `Project: ${step.title}` : step.title);
export function stepCta(step) {
  switch (step.kind) {
    case "retake":
      return "Try the assessment again";
    case "assessment":
      return "Take the assessment";
    case "final":
      return step.tried ? "Try the final again" : "Take the final assessment";
    case "project":
      return "Open the project";
    case "locked":
      return "Sign in to continue";
    default:
      return `${step.fresh ? "Start" : "Resume"} lesson ${step.number}`;
  }
}

/** Published courses the learner has started and not finished, most recently studied first. */
export function inProgress(state, catalogById) {
  return Object.entries(state.courses)
    .map(([id, c]) => ({ entry: catalogById.get(id), c }))
    .filter((x) => x.entry?.status === "published" && !x.c.completedAt)
    .sort((a, b) => (b.c.lastAt || 0) - (a.c.lastAt || 0));
}

const reviewAction = (due, reason) => ({ kind: "review", href: "#/review", title: `Revisit ${plural(due, "question")} you've already met`, cta: "Start review", reason, course: null });

/** Why a course is being suggested, using only what is true of it and of this learner. */
export function recommendReason(entry, state, catalogById) {
  const finished = (entry.prerequisites || []).filter((id) => state.courses[id]?.completedAt);
  const begun = (entry.prerequisites || []).filter((id) => state.courses[id] && !state.courses[id].completedAt);
  const name = (id) => catalogById.get(id)?.title || id;
  if (finished.length) return `Builds on ${name(finished[0])}, which you've finished.`;
  if (begun.length) return `Builds on ${name(begun[0])}, which you've started.`;
  if (entry.prerequisites?.length) return `Best after ${entry.prerequisites.map(name).join(" and ")}.`;
  return entry.level === "beginner" ? "Starts from the beginning. No other course needed first." : "No other course needed first.";
}

/**
 * Courses to suggest. Someone who hasn't started anything gives us little to go
 * on, so they see their chosen interests first, then `starters`: the opening
 * courses of the learning pathways, in order.
 */
export function suggestCourses(state, { catalog, starters = [], limit = 3 }) {
  if (Object.keys(state.courses).length) return recommendCourses(catalog, state, limit);
  const interests = state.profile?.subjects || [];
  const rank = (c) => (interests.includes(c.school) ? 0 : 1000) + (starters.includes(c.id) ? starters.indexOf(c.id) : 500);
  return recommendCourses(catalog, state, catalog.length)
    .filter((c) => c.level === "beginner")
    .sort((a, b) => rank(a) - rank(b))
    .slice(0, limit);
}

/**
 * The one thing to put at the top of the page.
 * @returns {{kind, href, title, cta, reason, course: object|null, alt?: {href, label}}}
 */
export function nextAction(state, { catalog, catalogById, starters = [], now = Date.now(), guest = false } = {}) {
  const due = reviewSummary(state.labs?.review, now).due;
  const current = inProgress(state, catalogById)[0];
  if (current) {
    const { entry, c } = current;
    const away = c.lastAt ? Math.floor((now - c.lastAt) / DAY) : 0;
    const step = courseStep(entry, c, { guest });
    const lessonsDone = flatLessons(entry).filter((x) => c.lessons?.[x.lesson.id]).length;
    const base = { kind: step.kind, href: step.href, course: entry };
    if (due && away >= AWAY_DAYS && step.kind !== "locked") {
      return { ...reviewAction(due, `It's been ${away} days since you studied. A few questions first will bring things back, then you can carry on.`), alt: { href: step.href, label: `Go straight to ${entry.title}` } };
    }
    const go = { ...base, title: stepTitle(step), cta: stepCta(step) };
    switch (step.kind) {
      case "retake":
        return { ...go, reason: `Your best so far is ${step.best}%. You can take it as often as you like, and the options come in a new order each time.`, alt: step.alt && { href: step.alt.href, label: `Or carry on to lesson ${step.alt.number}` } };
      case "assessment":
        return { ...go, reason: "You've finished the lessons in this module. Its assessment shows what stuck, and you can retake it freely." };
      case "final":
        return { ...go, reason: step.tried ? `Your best so far is ${step.best}%. Passing it leaves only the project.` : "Every lesson and module assessment is behind you. This one covers the whole course." };
      case "project":
        return { ...go, reason: "This is the last piece. Tick off its milestones to finish the course and get your certificate." };
      case "locked":
        return { ...go, reason: "You've finished everything that's open without an account. Signing in is free, and your progress comes with you." };
      default:
        return { ...go, reason: !lessonsDone ? "You've opened this course but not finished a lesson yet." : c.lastLesson === step.id ? "You opened this lesson and haven't marked it complete yet." : `Next up after the ${plural(lessonsDone, "lesson")} you've finished.` };
    }
  }
  if (due) return reviewAction(due, "You have no course on the go, so this is a good moment to check what has stayed with you.");
  const rec = suggestCourses(state, { catalog, starters, limit: 1 })[0];
  if (rec) return { kind: "start", href: `#/course/${rec.id}`, title: rec.title, cta: "See the course", reason: recommendReason(rec, state, catalogById), course: rec };
  return { kind: "browse", href: "#/courses", title: "Find something new to learn", cta: "Browse courses", reason: "You've started every published course.", course: null };
}
