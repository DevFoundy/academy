/*
 * The order of a course, the learner's exact next step in it, and what its
 * certificate needs. Pure: takes course data and learner state, returns data.
 */
import { flatLessons, resumeLesson, guestCanOpen } from "./progress.js";

const passMark = (a) => Math.round((a?.passMark || 0.7) * 100);

/**
 * Every page of a course in learning order: each module's lessons and then its
 * assessment, the capstone, the final assessment, the certificate.
 * `key` is what learn/shell.js calls the current page.
 */
export function courseSequence(course) {
  const learn = `#/learn/${course.id}`;
  const out = [];
  let n = 0;
  course.modules.forEach((m, mi) => {
    m.lessons.forEach((l) => out.push({ key: l.id, kind: "lesson", id: l.id, moduleIndex: mi, number: ++n, title: l.title, href: `${learn}/${l.id}` }));
    out.push({ key: `assess:${m.id}`, kind: "assessment", id: m.id, moduleIndex: mi, title: `Module ${mi + 1} assessment`, href: `${learn}/assessment/${m.id}` });
  });
  out.push({ key: "project", kind: "project", moduleIndex: -1, title: "Capstone project", href: `${learn}/project` });
  out.push({ key: "assess:final", kind: "assessment", id: "final", moduleIndex: -1, title: "Final assessment", href: `${learn}/assessment/final` });
  out.push({ key: "certificate", kind: "certificate", moduleIndex: -1, title: "Certificate", href: `#/certificate/${course.id}` });
  return out;
}

/** The final assessment opens once every module assessment is passed. */
export const finalUnlocked = (course, cstate) => course.modules.every((m) => cstate?.assessments?.[m.id]?.passed);

/** The pages either side of `key`, and the page itself. */
export function sequenceAround(course, key) {
  const list = courseSequence(course);
  const i = list.findIndex((x) => x.key === key);
  return { here: list[i] || null, prev: list[i - 1] || null, next: i >= 0 ? list[i + 1] || null : null };
}

/**
 * The one thing to do next, over the whole course and not only its lessons:
 * lessons first, then any assessment, milestone or final still open.
 * `certified`: a certificate is already issued, so later changes to the course
 * don't reopen it. `guest`: when module 1 is finished, the next step is signing in.
 */
export function nextStep(course, cstate, { guest = false, certified = false } = {}) {
  const c = cstate || {};
  const seq = courseSequence(course);
  const step = (key, label) => ({ ...seq.find((x) => x.key === key), label });
  if (certified) return step("certificate", "View your certificate");

  const lessons = flatLessons(course).filter((x) => !guest || x.moduleIndex === 0);
  if (lessons.some((x) => !c.lessons?.[x.lesson.id])) {
    const id = resumeLesson(course, c, { guest });
    const started = !!(c.enrolledAt || Object.keys(c.lessons || {}).length);
    return step(id, `${started ? "Resume" : "Start"} lesson ${seq.find((x) => x.key === id).number}`);
  }
  const mi = course.modules.findIndex((m) => !c.assessments?.[m.id]?.passed && (!guest || guestCanOpen(course, { kind: "assessment", id: m.id })));
  if (mi >= 0) return step(`assess:${course.modules[mi].id}`, `Take the module ${mi + 1} assessment`);
  if (guest) {
    const first = course.modules[1]?.lessons[0];
    return first ? { ...step(first.id, "Sign in to start module 2"), needsSignIn: true } : { ...step("project", "Sign in to open the capstone"), needsSignIn: true };
  }
  if (course.project.milestones.some((m) => !c.project?.milestones?.[m.id]?.done)) return step("project", "Work on the capstone");
  if (!c.assessments?.final?.passed) return step("assess:final", "Take the final assessment");
  return step("certificate", "View your certificate");
}

/**
 * The certificate's four requirements, the same ones certificateStatus()
 * enforces, with where this learner stands on each.
 */
export function certificateCriteria(course, cstate) {
  const c = cstate || {};
  const lessons = flatLessons(course);
  const lessonsDone = lessons.filter((x) => c.lessons?.[x.lesson.id]).length;
  const open = course.modules.filter((m) => !c.assessments?.[m.id]?.passed);
  const marks = [...new Set(course.modules.map((m) => passMark(m.assessment)))].sort((a, b) => a - b);
  const milestones = course.project.milestones;
  const checked = milestones.filter((m) => c.project?.milestones?.[m.id]?.done).length;
  const final = c.assessments?.final;
  const row = (id, title, detail, done, total, todo = []) => ({ id, title, detail, done, total, met: done >= total, todo });
  return [
    row("lessons", `Complete all ${lessons.length} lessons`, "You can complete a lesson once you have tried its exercise or answered its knowledge checks.", lessonsDone, lessons.length),
    row(
      "assessments",
      `Pass all ${course.modules.length} module assessments`,
      `${marks.length > 1 ? `The pass mark is ${marks[0]}% to ${marks.at(-1)}%, shown on each one` : `The pass mark is ${marks[0]}%`}. Retake them as often as you like; your best score counts.`,
      course.modules.length - open.length,
      course.modules.length,
      open.map((m) => ({ title: m.title, href: `#/learn/${course.id}/assessment/${m.id}`, best: c.assessments?.[m.id]?.best ?? null })),
    ),
    row("project", `Check off all ${milestones.length} capstone milestones`, "You check your own project against each milestone. The Academy can't inspect it.", checked, milestones.length),
    row("final", "Pass the final assessment", `The pass mark is ${passMark(course.final)}%. It opens when every module assessment is passed.${final && !final.passed ? ` Your best so far is ${final.best}%.` : ""}`, final?.passed ? 1 : 0, 1),
  ];
}
