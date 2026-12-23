/*
 * Progress calculations. Pure: take course data + learner state, return numbers.
 * Works with either a full course module or a catalogue entry (which only has
 * module/lesson ids and titles).
 */

export function flatLessons(course) {
  const out = [];
  (course.modules || []).forEach((m, mi) =>
    (m.lessons || []).forEach((l, li) => out.push({ module: m, moduleIndex: mi, lessonIndex: li, lesson: l, index: out.length })),
  );
  return out;
}

export function findLesson(course, lessonId) {
  return flatLessons(course).find((x) => x.lesson.id === lessonId) || null;
}

export function lessonNeighbours(course, lessonId) {
  const list = flatLessons(course);
  const i = list.findIndex((x) => x.lesson.id === lessonId);
  return { prev: i > 0 ? list[i - 1] : null, next: i >= 0 && i < list.length - 1 ? list[i + 1] : null, position: i + 1, total: list.length };
}

/**
 * Summary for a course. `full` = whether `course` includes assessments/project
 * (full content) or is only a catalogue entry.
 */
export function courseProgress(course, cstate) {
  const c = cstate || {};
  const lessons = flatLessons(course);
  const done = lessons.filter((x) => c.lessons && c.lessons[x.lesson.id]).length;
  const hasAssessments = (course.modules || []).some((m) => m.assessment);
  const assessmentIds = hasAssessments ? [...(course.modules || []).filter((m) => m.assessment).map((m) => m.id), ...(course.final ? ["final"] : [])] : [];
  const passed = assessmentIds.filter((id) => c.assessments && c.assessments[id] && c.assessments[id].passed).length;
  const milestones = (course.project && course.project.milestones) || [];
  const msDone = milestones.filter((m) => c.project && c.project.milestones && c.project.milestones[m.id] && c.project.milestones[m.id].done).length;
  const units = lessons.length + assessmentIds.length + milestones.length;
  const unitsDone = done + passed + msDone;
  return {
    lessonsDone: done,
    lessonsTotal: lessons.length,
    assessmentsPassed: passed,
    assessmentsTotal: assessmentIds.length,
    milestonesDone: msDone,
    milestonesTotal: milestones.length,
    percent: units ? Math.round((unitsDone / units) * 100) : 0,
    lessonPercent: lessons.length ? Math.round((done / lessons.length) * 100) : 0,
    started: !!(c.enrolledAt || done),
    complete: units > 0 && unitsDone === units,
  };
}

/**
 * The guest access policy: may someone who isn't signed in open this page?
 * Open: the whole first module (its lessons and its assessment) of every
 * course. Everything else about a course needs sign-in. Pages that don't exist
 * are "open" so the page itself can say so. Labs and the dashboard are open to
 * everyone and don't ask.
 *
 * `course`: a full course or a catalogue entry. `page`: { kind, id } with kind
 * "resume" | "lesson" | "assessment" | "project" | "certificate".
 */
export function guestCanOpen(course, { kind, id } = {}) {
  if (!course || course.status !== "published") return true;
  if (kind === "resume") return true;
  if (kind === "lesson") return (findLesson(course, id)?.moduleIndex ?? 0) === 0;
  if (kind === "assessment") return id !== "final" && course.modules.findIndex((m) => m.id === id) <= 0;
  return false;
}

/** The lesson to open when the learner presses "Continue". `guest`: stay within the lessons guests can open. */
export function resumeLesson(course, cstate, { guest = false } = {}) {
  const list = flatLessons(course).filter((x) => !guest || x.moduleIndex === 0);
  if (!list.length) return null;
  const c = cstate || {};
  const doneSet = new Set(Object.keys(c.lessons || {}));
  if (c.lastLesson) {
    const i = list.findIndex((x) => x.lesson.id === c.lastLesson);
    if (i >= 0 && !doneSet.has(c.lastLesson)) return list[i].lesson.id;
    if (i >= 0) {
      const after = list.slice(i + 1).find((x) => !doneSet.has(x.lesson.id));
      if (after) return after.lesson.id;
    }
  }
  const first = list.find((x) => !doneSet.has(x.lesson.id));
  return (first || list[list.length - 1]).lesson.id;
}

/** What remains before a certificate can be issued. */
export function certificateStatus(course, cstate) {
  const p = courseProgress(course, cstate);
  const missing = [];
  if (p.lessonsDone < p.lessonsTotal) missing.push(`Complete ${p.lessonsTotal - p.lessonsDone} more lesson${p.lessonsTotal - p.lessonsDone === 1 ? "" : "s"}`);
  const c = cstate || {};
  (course.modules || []).forEach((m) => {
    if (m.assessment && !(c.assessments && c.assessments[m.id] && c.assessments[m.id].passed)) missing.push(`Pass the "${m.title}" assessment`);
  });
  if (course.final && !(c.assessments && c.assessments.final && c.assessments.final.passed)) missing.push("Pass the final assessment");
  if (p.milestonesDone < p.milestonesTotal) missing.push(`Check off ${p.milestonesTotal - p.milestonesDone} more project milestone${p.milestonesTotal - p.milestonesDone === 1 ? "" : "s"}`);
  return { eligible: course.status === "published" && missing.length === 0, missing, progress: p };
}

/** Recommended next courses: unstarted published courses whose prerequisites are met or started. */
export function recommendCourses(catalog, state, limit = 3) {
  const started = new Set(Object.keys(state.courses || {}));
  const completed = new Set(Object.entries(state.courses || {}).filter(([, c]) => c.completedAt).map(([id]) => id));
  const order = { beginner: 0, intermediate: 1, advanced: 2 };
  return catalog
    .filter((c) => c.status === "published" && !started.has(c.id))
    .map((c) => {
      const prereqs = c.prerequisites || [];
      const met = prereqs.filter((p) => completed.has(p) || started.has(p)).length;
      const score = (prereqs.length ? met / prereqs.length : 0.6) * 10 - order[c.level] + (prereqs.some((p) => completed.has(p)) ? 3 : 0);
      return { course: c, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.course);
}

/** Pathway progress using catalogue entries. */
/** Audit item A-09: say plainly when a pathway's promise depends on unpublished courses. */
export function pathwayAvailability(prog) {
  const partial = prog.available < prog.total;
  return { partial, label: partial ? `Partial: ${prog.available} of ${prog.total} courses published` : `All ${prog.total} courses published`, outcomeLabel: partial ? "When complete, this pathway aims for this outcome" : "Outcome" };
}

export function pathwayProgress(path, catalogById, state) {
  const steps = path.courses.map((id) => {
    const course = catalogById.get(id);
    const cstate = state.courses?.[id];
    const prog = course ? courseProgress(course, cstate) : null;
    return { id, course, published: course?.status === "published", done: !!cstate?.completedAt, started: !!cstate, percent: prog ? prog.lessonPercent : 0 };
  });
  const available = steps.filter((s) => s.published);
  return { steps, done: steps.filter((s) => s.done).length, total: steps.length, available: available.length, percent: available.length ? Math.round(available.reduce((s, x) => s + (x.done ? 100 : x.percent), 0) / available.length) : 0 };
}

/**
 * Record a course as complete once every requirement is met. Finishing on one
 * device what was started on another, or importing a backup, can meet the last
 * requirement away from any page that checks, so course pages check too.
 */
export function noteCompletion(course, store) {
  const c = store.get().courses[course.id];
  if (c?.completedAt || !certificateStatus(course, c).eligible) return false;
  store.markCourseComplete(course.id);
  return true;
}
