/*
 * The learning interface: three-pane layout (curriculum · lesson · tools),
 * module/final assessments and the capstone project page.
 */
import { $, $$, esc, icon, toast, debounce, formatMinutes, plural, timeAgo } from "../core/dom.js";
import { CATALOG_BY_ID, loadCourse, CourseNotFound } from "../data/loader.js";
import { flatLessons, findLesson, lessonNeighbours, courseProgress, resumeLesson, certificateStatus } from "../core/progress.js";
import { lessonMinutes } from "../core/schema.js";
import { markdown, inline } from "../core/markdown.js";
import { gradeAssessment } from "../core/scoring.js";
import { questionHtml, wireQuestions, readResponse, showFeedback, lockQuestion } from "../components/questions.js";
import { exerciseHtml, mountExercise } from "../components/exercises.js";
import { breadcrumbs, progressBar, arrow } from "../components/ui.js";
import { mountCompanion } from "../components/companion.js";
import { lessonHelperActions, assessmentHelperActions, projectHelperActions } from "../components/study-helper.js";

async function getCourse(id, main) {
  try {
    return await loadCourse(id);
  } catch (e) {
    if (e instanceof CourseNotFound) {
      const entry = CATALOG_BY_ID.get(id);
      const { notFound } = await import("./about.js");
      notFound({ main, path: `/learn/${id}`, message: entry ? `“${entry.title}” is still in development, so its lessons aren't available yet.` : "We couldn't find that course." });
      return null;
    }
    throw e;
  }
}

/* ---------------------------------------------------------------- shell */

function finalUnlocked(course, cstate) {
  return course.modules.every((m) => cstate?.assessments?.[m.id]?.passed);
}

function curriculum(course, cstate, current) {
  const prog = courseProgress(course, cstate);
  const item = (href, label, done, isCurrent, extra = "", locked = false) =>
    `<li><a href="${href}"${isCurrent ? ' aria-current="page"' : ""} class="${locked ? "is-locked" : ""}"><span class="tick${done ? " is-done" : ""}" aria-hidden="true">${done ? icon.check : locked ? icon.lock : ""}</span><span class="cur-label">${label}${done ? '<span class="sr-only"> (completed)</span>' : ""}${locked ? '<span class="sr-only"> (locked)</span>' : ""}</span>${extra}</a></li>`;
  return `
  <div class="cur-head">
    <a class="cur-course" href="#/course/${course.id}">${esc(course.title)}</a>
    <div class="row small">${progressBar(prog.percent, "Course progress")}<span>${prog.percent}%</span></div>
  </div>
  <nav aria-label="Course contents"><ol class="cur-modules">
  ${course.modules
    .map((m, mi) => {
      const containsCurrent = m.lessons.some((l) => l.id === current) || current === `assess:${m.id}`;
      const done = m.lessons.filter((l) => cstate?.lessons?.[l.id]).length;
      return `<li class="cur-module"><details${containsCurrent ? " open" : ""}><summary><span class="cur-num">${String(mi + 1).padStart(2, "0")}</span><span>${esc(m.title)}</span><span class="muted small">${done}/${m.lessons.length}</span></summary><ol>
        ${m.lessons.map((l) => item(`#/learn/${course.id}/${l.id}`, esc(l.title), !!cstate?.lessons?.[l.id], l.id === current)).join("")}
        ${item(`#/learn/${course.id}/assessment/${m.id}`, "Module assessment", !!cstate?.assessments?.[m.id]?.passed, current === `assess:${m.id}`, "")}
      </ol></details></li>`;
    })
    .join("")}
  </ol>
  <ol class="cur-end">
    ${item(`#/learn/${course.id}/project`, `Capstone: ${esc(course.project.title)}`, prog.milestonesDone === prog.milestonesTotal, current === "project")}
    ${item(`#/learn/${course.id}/assessment/final`, "Final assessment", !!cstate?.assessments?.final?.passed, current === "assess:final", "", !finalUnlocked(course, cstate))}
    ${item(`#/certificate/${course.id}`, "Certificate", !!cstate?.completedAt, false, "", !certificateStatus(course, cstate).eligible && !cstate?.completedAt)}
  </ol></nav>`;
}

function shell(main, course, cstate, current, centre, side) {
  main.innerHTML = `
  <div class="learn" data-learn>
    <div class="learn-bar">
      <button class="btn btn-ghost btn-sm" type="button" data-toggle="nav" aria-controls="learn-nav" aria-expanded="false">${icon.list} Contents</button>
      <span class="learn-bar-title">${esc(course.title)}</span>
      ${side ? `<button class="btn btn-ghost btn-sm" type="button" data-toggle="side" aria-controls="learn-side" aria-expanded="false">${icon.note} Notes &amp; tools</button>` : ""}
    </div>
    <aside class="learn-nav" id="learn-nav" aria-label="Course curriculum">${curriculum(course, cstate, current)}</aside>
    <article class="learn-main">${centre}</article>
    ${side ? `<aside class="learn-side" id="learn-side" aria-label="Lesson tools">${side}</aside>` : ""}
    <div class="learn-scrim" data-scrim hidden></div>
  </div>`;
  const learn = $("[data-learn]", main);
  const close = () => {
    learn.dataset.open = "";
    $$("[data-toggle]", learn).forEach((b) => b.setAttribute("aria-expanded", "false"));
    $("[data-scrim]", learn).hidden = true;
  };
  learn.addEventListener("click", (e) => {
    const t = e.target.closest("[data-toggle]");
    // Guard against a duplicated tap (some touch stacks deliver two clicks).
    if (t && Date.now() - (learn._lastToggle || 0) < 350) return;
    if (t) {
      learn._lastToggle = Date.now();
      const which = t.dataset.toggle;
      const open = learn.dataset.open !== which;
      close();
      if (open) {
        learn.dataset.open = which;
        t.setAttribute("aria-expanded", "true");
        $("[data-scrim]", learn).hidden = false;
        $(which === "nav" ? "#learn-nav" : "#learn-side", learn)?.querySelector("a, button, textarea, summary")?.focus();
      }
    }
    if (e.target.closest("[data-scrim]") || e.target.closest(".learn-nav a")) close();
  });
  learn.addEventListener("keydown", (e) => e.key === "Escape" && learn.dataset.open && close());
  return learn;
}

/* ---------------------------------------------------------------- views */

export async function resume({ main, params, store, navigate }) {
  const course = await getCourse(params.course, main);
  if (!course) return;
  navigate(`#/learn/${course.id}/${resumeLesson(course, store.course(course.id))}`, { replace: true });
}

export async function lesson({ main, params, store, setTitle, navigate }) {
  const course = await getCourse(params.course, main);
  if (!course) return;
  const found = findLesson(course, params.lesson);
  if (!found) {
    const { notFound } = await import("./about.js");
    return notFound({ main, path: `/learn/${course.id}/${params.lesson}`, message: "That lesson doesn't exist in this course. Lesson links may change when a course is revised." });
  }
  const { lesson: l, module: m, moduleIndex } = found;
  setTitle(`${l.title} · ${course.title}`);
  store.visitLesson(course.id, l.id);
  const cstate = store.course(course.id);
  const nb = lessonNeighbours(course, l.id);
  const done = !!cstate?.lessons?.[l.id];
  const isLastInModule = m.lessons[m.lessons.length - 1].id === l.id;
  const nextHref = isLastInModule ? `#/learn/${course.id}/assessment/${m.id}` : `#/learn/${course.id}/${nb.next.lesson.id}`;
  const nextLabel = isLastInModule ? "Module assessment" : nb.next.lesson.title;
  const bookmarked = store.isBookmarked(course.id, l.id);
  const exKey = `ex-${l.id}`;
  const exPassed = cstate?.exercises?.[l.id]?.passed;
  const glossary = (l.keyTerms || []).concat((course.glossary || []).filter((g) => new RegExp(`\\b${g.term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(l.body) && !(l.keyTerms || []).some((k) => k.term.toLowerCase() === g.term.toLowerCase())).slice(0, 6));

  const objectives = `<ul class="obj-list">${l.objectives.map((o) => `<li>${icon.target}<span>${inline(o)}</span></li>`).join("")}</ul>`;
  const centre = `
    <div class="lesson-head">
      ${breadcrumbs([{ label: "Courses", href: "#/courses" }, { label: course.title, href: `#/course/${course.id}` }, { label: `Module ${moduleIndex + 1}` }])}
      <p class="label">Module ${moduleIndex + 1} · ${esc(m.title)} · Lesson ${nb.position} of ${nb.total}</p>
      <h1>${esc(l.title)}</h1>
      <div class="lesson-meta row small">
        <span>${lessonMinutes(l)} min</span>
        ${l.exercise ? `<span aria-hidden="true">·</span><span>${l.exercise.type === "code" ? "Hands-on code" : "Interactive exercise"}</span>` : ""}
        <span aria-hidden="true">·</span><span>${plural(l.check.length, "knowledge check")}</span>
        <span class="spacer"></span>
        <button class="btn btn-ghost btn-sm" type="button" data-bookmark aria-pressed="${bookmarked}">${bookmarked ? icon.bookmarkFill : icon.bookmark}<span>${bookmarked ? "Bookmarked" : "Bookmark"}</span></button>
        ${done ? `<span class="badge badge-done">${icon.check} Completed</span>` : ""}
      </div>
    </div>
    <div class="obj-inline card-flat"><p class="label">In this lesson</p>${objectives}</div>
    <div class="prose lesson-body">${markdown(l.body)}</div>
    ${l.exercise ? exerciseHtml(l.exercise, exKey) : ""}
    <section class="knowledge-check" aria-labelledby="kc-h">
      <h2 id="kc-h">Check your understanding</h2>
      <div data-checks>${l.check.map((q, i) => questionHtml(q, `kc-${l.id}-${i}`, { number: l.check.length > 1 ? i + 1 : 0, total: l.check.length, mode: "check" })).join("")}</div>
    </section>
    <section class="takeaways" aria-labelledby="tk-h">
      <h2 id="tk-h" class="label">Key takeaways</h2>
      <ul>${l.takeaways.map((t) => `<li>${inline(t)}</li>`).join("")}</ul>
    </section>
    <nav class="lesson-nav" aria-label="Lesson navigation">
      ${nb.prev ? `<a class="btn btn-ghost" href="#/learn/${course.id}/${nb.prev.lesson.id}">${icon.arrowLeft}<span><small>Previous</small>${esc(nb.prev.lesson.title)}</span></a>` : `<span></span>`}
      <div class="lesson-nav-right">
        <button class="btn btn-outline" type="button" data-complete aria-pressed="${done}">${done ? `${icon.check} Completed` : "Mark as complete"}</button>
        <a class="btn ${done ? "btn-primary" : ""}" href="${nextHref}" data-next>${done ? "" : "Complete & "}continue<span class="sr-only">: ${esc(nextLabel)}</span> ${arrow}</a>
      </div>
    </nav>
    <p class="small muted lesson-next-hint">Up next: ${esc(nextLabel)}. You can move between lessons freely — completing a lesson only records your progress.</p>`;

  const resources = [...(l.resources || []), ...course.resources.slice(0, 4)];
  const side = `
    <div class="side-tabs" role="tablist" aria-label="Lesson tools">
      <button role="tab" id="tab-ov" aria-controls="panel-ov" aria-selected="true">Overview</button>
      <button role="tab" id="tab-notes" aria-controls="panel-notes" aria-selected="false" tabindex="-1">Notes</button>
      <button role="tab" id="tab-res" aria-controls="panel-res" aria-selected="false" tabindex="-1">Resources</button>
    </div>
    <div role="tabpanel" id="panel-ov" aria-labelledby="tab-ov" class="side-panel">
      <h2 class="aside-h">Objectives</h2>${objectives}
      ${glossary.length ? `<h2 class="aside-h">Key terms</h2><dl class="glossary small">${glossary.map((g) => `<div><dt>${esc(g.term)}</dt><dd>${esc(g.definition)}</dd></div>`).join("")}</dl>` : ""}
    </div>
    <div role="tabpanel" id="panel-notes" aria-labelledby="tab-notes" class="side-panel" hidden>
      <label class="field"><span>Your notes for this lesson</span><textarea data-note rows="12" placeholder="Write what you want to remember, questions to follow up, or how you'd explain this to someone else.">${esc(store.getNote(course.id, l.id))}</textarea></label>
      <p class="small muted" data-note-status aria-live="polite">Notes are saved automatically${store.get().notes[`${course.id}/${l.id}`] ? ` · last edited ${timeAgo(store.get().notes[`${course.id}/${l.id}`].updatedAt)}` : ""}.</p>
      <a class="small text-link" href="#/dashboard?tab=notes">All my notes</a>
    </div>
    <div role="tabpanel" id="panel-res" aria-labelledby="tab-res" class="side-panel" hidden>
      <h2 class="aside-h">Further reading</h2>
      <ul class="resource-list small">${resources.map((r) => `<li><a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.title)} ↗</a>${r.note ? `<span class="muted">${esc(r.note)}</span>` : ""}</li>`).join("")}</ul>
    </div>`;

  const learn = shell(main, course, cstate, l.id, centre, side);
  const cleanups = [];
  const exEl = l.exercise ? $(`[data-exercise="${exKey}"]`, learn) : null;

  // Learning companion (cosmetic mascot + study helper built only from this course's content).
  const prevLesson = nb.prev?.lesson;
  const companion = mountCompanion({
    store,
    title: "Study helper",
    actions: lessonHelperActions({ course, module: m, lesson: l, glossary, prevLesson, nextHref, nextLabel, exEl, onCheck: (r, q) => companion.react("check-result", { correct: r.correct, type: q.type, answered: r.answered }, { announce: false }) }),
  });
  cleanups.push(() => companion.destroy());
  companion.react("lesson-start", { hasExercise: !!l.exercise }, { silent: !firstLessonThisSession() });

  // Exercise
  if (l.exercise) {
    if (exPassed) exEl.insertAdjacentHTML("afterbegin", `<p class="badge badge-done ex-done">${icon.check} Completed before</p>`);
    cleanups.push(
      mountExercise(l.exercise, exEl, {
        onResult: (passed) => {
          store.recordExercise(course.id, l.id, passed, `${course.title}: ${l.exercise.title}`);
          if (GRADED_EXERCISES.has(l.exercise.type)) companion.react("exercise-result", { passed }, { announce: false });
        },
        notes: { get: () => store.getNote(course.id, `${l.id}:reflection`), set: (t) => store.setNote(course.id, `${l.id}:reflection`, t) },
      }),
    );
    // Mascot reacts when the learner reaches the exercise and when they open a hint.
    let hintsShown = 0;
    exEl.addEventListener("click", (e) => {
      if (!e.target.closest("[data-hint]") || hintsShown >= (l.exercise.hints?.length || 0)) return;
      hintsShown++;
      companion.react("hint", { remaining: l.exercise.hints.length - hintsShown }, { silent: !!e.target.closest(".companion") });
    });
    if (typeof IntersectionObserver === "function") {
      const io = new IntersectionObserver(([en]) => {
        if (!en.isIntersecting) return;
        io.disconnect();
        companion.react("exercise-start", { coding: l.exercise.type === "code" });
      }, { threshold: 0.35 });
      io.observe(exEl);
      cleanups.push(() => io.disconnect());
    }
  }

  // Knowledge checks
  const checks = $("[data-checks]", learn);
  wireQuestions(checks);
  tipOnFirstFocus(checks, companion);
  const checkResults = new Map();
  checks.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-check]");
    if (!btn) return;
    const qel = btn.closest(".question");
    const i = Number(qel.dataset.qkey.split("-").pop());
    const q = l.check[i];
    const r = showFeedback(q, qel, readResponse(q, qel));
    if (!r.answered) return;
    checkResults.set(i, r.correct !== false);
    companion.react("check-result", { correct: r.correct, type: q.type, answered: r.answered }, { announce: false });
    btn.textContent = "Try again";
    btn.dataset.retry = "1";
    if (checkResults.size === l.check.length) store.recordCheck(course.id, l.id, [...checkResults.values()].filter(Boolean).length, l.check.length);
  });

  // Bookmark
  $("[data-bookmark]", learn).addEventListener("click", (e) => {
    const on = store.toggleBookmark(course.id, l.id);
    const b = e.currentTarget;
    b.setAttribute("aria-pressed", String(on));
    b.innerHTML = `${on ? icon.bookmarkFill : icon.bookmark}<span>${on ? "Bookmarked" : "Bookmark"}</span>`;
    toast(on ? "Lesson bookmarked" : "Bookmark removed");
  });

  // Complete
  const markDone = (val) => {
    store.setLessonComplete(course.id, l.id, val);
    return maybeCompleteCourse(course, store);
  };
  $("[data-complete]", learn).addEventListener("click", (e) => {
    const now = e.currentTarget.getAttribute("aria-pressed") !== "true";
    const finishedCourse = markDone(now);
    if (finishedCourse) companion.react("course-complete", { title: course.title });
    else companion.react("lesson-complete", { done: now });
    e.currentTarget.setAttribute("aria-pressed", String(now));
    e.currentTarget.innerHTML = now ? `${icon.check} Completed` : "Mark as complete";
    $("#learn-nav", learn).innerHTML = curriculum(course, store.course(course.id), l.id);
    toast(now ? "Lesson marked complete" : "Marked as not complete");
  });
  $("[data-next]", learn).addEventListener("click", () => {
    if (!store.course(course.id)?.lessons?.[l.id]) markDone(true);
  });

  // Side tabs
  const tabs = $$('[role="tab"]', learn);
  const select = (tab) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      $(`#${t.getAttribute("aria-controls")}`, learn).hidden = !on;
    });
    tab.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(t));
    t.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") select(tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length]);
    });
  });

  // Notes autosave
  const note = $("[data-note]", learn);
  const status = $("[data-note-status]", learn);
  const saveNote = debounce(() => {
    store.setNote(course.id, l.id, note.value);
    status.textContent = "Saved";
  }, 500);
  note.addEventListener("input", () => {
    status.textContent = "Saving…";
    saveNote();
  });

  // Keyboard: Alt+→ / Alt+← for next/previous lesson
  const keys = (e) => {
    if (!e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName)) return;
    if (e.key === "ArrowRight") navigate(nextHref);
    if (e.key === "ArrowLeft" && nb.prev) navigate(`#/learn/${course.id}/${nb.prev.lesson.id}`);
  };
  document.addEventListener("keydown", keys);
  cleanups.push(() => document.removeEventListener("keydown", keys));
  cleanups.push(() => {
    if (note.value !== store.getNote(course.id, l.id)) store.setNote(course.id, l.id, note.value);
  });
  return () => cleanups.forEach((fn) => fn && fn());
}

export function maybeCompleteCourse(course, store) {
  const cstate = store.course(course.id);
  if (!cstate?.completedAt && certificateStatus(course, cstate).eligible) {
    store.markCourseComplete(course.id);
    toast(`Course complete! Your certificate for “${course.title}” is ready.`, { timeout: 7000 });
    return true;
  }
  return false;
}

/** Exercise types with a verified right/wrong result (reflections and labs aren't graded). */
const GRADED_EXERCISES = new Set(["code", "order", "match", "classify", "predict"]);

/** The "new lesson" line is spoken once per browser session, then the mascot just reacts. */
function firstLessonThisSession() {
  try {
    if (sessionStorage.getItem("devfoundy-academy:lesson-intro")) return false;
    sessionStorage.setItem("devfoundy-academy:lesson-intro", "1");
  } catch {}
  return true;
}

let assessmentCompanion = null;

/** The companion explains how to answer each question type the first time the learner reaches one. */
function tipOnFirstFocus(root, companion) {
  const seen = new Set();
  root.addEventListener("focusin", (e) => {
    const type = e.target.closest(".question")?.dataset.type;
    if (!type || seen.has(type)) return;
    seen.add(type);
    // The question's own label already names the type for screen readers.
    companion.react("question-focus", { type }, { announce: false });
  });
}

export async function assessment({ main, params, store, setTitle }) {
  const course = await getCourse(params.course, main);
  if (!course) return;
  const isFinal = params.module === "final";
  const m = isFinal ? null : course.modules.find((x) => x.id === params.module);
  if (!isFinal && !m) {
    const { notFound } = await import("./about.js");
    return notFound({ main, path: location.hash.slice(1), message: "That assessment doesn't exist in this course." });
  }
  const a = isFinal ? course.final : m.assessment;
  const id = isFinal ? "final" : m.id;
  const title = isFinal ? "Final assessment" : `Module assessment: ${m.title}`;
  setTitle(`${title} · ${course.title}`);
  const cstate = store.course(course.id);
  const prev = cstate?.assessments?.[id];
  const passMark = a.passMark || 0.7;
  const scored = a.questions.filter((q) => q.type !== "short").length;
  const locked = isFinal && !finalUnlocked(course, cstate);
  const mi = isFinal ? -1 : course.modules.indexOf(m);

  if (locked) {
    const remaining = course.modules.filter((x) => !cstate?.assessments?.[x.id]?.passed);
    shell(
      main,
      course,
      cstate,
      "assess:final",
      `<div class="lesson-head">${breadcrumbs([{ label: course.title, href: `#/course/${course.id}` }, { label: "Final assessment" }])}<p class="label">${icon.lock} Locked</p><h1>Final assessment</h1></div>
      <div class="notice"><p>The final assessment covers the whole course, so it unlocks after you pass every module assessment. You can retake module assessments as many times as you like.</p></div>
      <h2 style="margin-top:2rem">Still to pass</h2>
      <ul class="link-list">${remaining.map((x) => `<li><a href="#/learn/${course.id}/assessment/${x.id}">${esc(x.title)}</a>${cstate?.assessments?.[x.id] ? ` <span class="muted small">— best ${cstate.assessments[x.id].best}%</span>` : ""}</li>`).join("")}</ul>`,
      null,
    );
    return;
  }

  const centre = `
    <div class="lesson-head">
      ${breadcrumbs([{ label: course.title, href: `#/course/${course.id}` }, { label: isFinal ? "Final assessment" : `Module ${mi + 1}` }])}
      <p class="label">${isFinal ? "Covers the whole course" : `Module ${mi + 1} · ${esc(m.title)}`}</p>
      <h1>${isFinal ? "Final assessment" : "Module assessment"}</h1>
      <p class="lead">${a.questions.length} questions · pass mark ${Math.round(passMark * 100)}% of ${scored} scored questions · unlimited attempts${prev ? ` · your best: ${prev.best}% (${plural(prev.attempts, "attempt")})` : ""}</p>
      ${prev?.passed ? `<p class="badge badge-done">${icon.check} Passed</p>` : ""}
    </div>
    <form data-assessment novalidate>
      ${a.questions.map((q, i) => questionHtml(q, `a-${id}-${i}`, { number: i + 1, total: a.questions.length })).join("")}
      <div class="assess-submit"><button class="btn btn-primary" type="submit">Submit answers</button><span class="small muted" data-unanswered aria-live="polite"></span></div>
    </form>
    <div data-result></div>`;
  const learn = shell(main, course, cstate, `assess:${id}`, centre, null);
  // A retake re-renders this view directly, so replace any companion from the last attempt.
  assessmentCompanion?.destroy();
  const companion = (assessmentCompanion = mountCompanion({ store, title: "Assessment helper", actions: assessmentHelperActions({ course, module: m, isFinal, passMark, scored, total: a.questions.length }) }));
  companion.react("quiz-start", { total: a.questions.length, passPercent: Math.round(passMark * 100) });
  const form = $("[data-assessment]", learn);
  wireQuestions(form);
  tipOnFirstFocus(form, companion);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const qels = $$(".question", form);
    const responses = a.questions.map((q, i) => readResponse(q, qels[i]));
    const unanswered = a.questions.map((q, i) => i).filter((i) => {
      const r = responses[i];
      return r === null || (Array.isArray(r) && !r.length) || (typeof r === "string" && !r.trim()) || (r && typeof r === "object" && "text" in r && r.text.trim().length < 10);
    });
    if (unanswered.length && !form.dataset.confirmed) {
      form.dataset.confirmed = "1";
      $("[data-unanswered]", form).textContent = `${plural(unanswered.length, "question")} unanswered (${unanswered.map((i) => i + 1).join(", ")}). Submit again to grade anyway.`;
      qels[unanswered[0]].scrollIntoView({ block: "center" });
      return;
    }
    const result = gradeAssessment(a.questions, responses, passMark);
    a.questions.forEach((q, i) => {
      showFeedback(q, qels[i], responses[i]);
      lockQuestion(qels[i]);
    });
    $('[type="submit"]', form).disabled = true;
    store.recordAssessment(course.id, id, result, `${course.title}: ${isFinal ? "Final assessment" : m.title}`);
    // The result panel below is announced (role=status), so the mascot stays visual-only here.
    if (maybeCompleteCourse(course, store)) companion.react("course-complete", { title: course.title }, { announce: false });
    else companion.react("assessment-result", { passed: result.passed, percent: result.percent, final: isFinal }, { announce: false });
    const nextModule = !isFinal && course.modules[mi + 1];
    const nextHref = isFinal ? `#/certificate/${course.id}` : nextModule ? `#/learn/${course.id}/${nextModule.lessons[0].id}` : `#/learn/${course.id}/project`;
    const nextLabel = isFinal ? "View certificate status" : nextModule ? `Start module ${mi + 2}` : "Go to the capstone project";
    const wrong = result.results.map((r, i) => (r.scored && !r.correct ? i + 1 : null)).filter(Boolean);
    $("[data-result]", learn).innerHTML = `
      <section class="assess-result ${result.passed ? "is-pass" : "is-fail"}" role="status" tabindex="-1">
        <div class="ring" style="--p:${result.percent}" data-label="${result.percent}%"></div>
        <div>
          <h2>${result.passed ? "Passed" : "Not passed yet"} — ${result.correct} of ${result.total} correct</h2>
          <p>${result.passed ? "Well done. Review any questions you missed below; explanations are shown under each one." : `You need ${Math.round(passMark * 100)}% to pass. Read the explanations for questions ${wrong.join(", ")}, revisit the related lessons, then try again.`}</p>
          <div class="actions">${result.passed ? `<a class="btn btn-primary" href="${nextHref}">${nextLabel} ${arrow}</a>` : ""}<button class="btn btn-outline" type="button" data-retry>Retake assessment</button>${wrong.length ? `<button class="btn btn-ghost" type="button" data-jump="${wrong[0]}">Review first missed question</button>` : ""}</div>
        </div>
      </section>`;
    const res = $(".assess-result", learn);
    res.scrollIntoView({ block: "center" });
    res.focus({ preventScroll: true });
    $("[data-retry]", learn).addEventListener("click", () => assessment({ main, params, store, setTitle }));
    $("[data-jump]", learn)?.addEventListener("click", (ev) => qels[Number(ev.currentTarget.dataset.jump) - 1].scrollIntoView({ block: "center" }));
    $("#learn-nav", learn).innerHTML = curriculum(course, store.course(course.id), `assess:${id}`);
  });
  // The router keeps the first attempt's cleanup, so always destroy the newest companion.
  return () => {
    assessmentCompanion?.destroy();
    assessmentCompanion = null;
  };
}

export async function project({ main, params, store, setTitle }) {
  const course = await getCourse(params.course, main);
  if (!course) return;
  const p = course.project;
  setTitle(`Capstone: ${p.title} · ${course.title}`);
  let companion = null;
  const render = () => {
    const cstate = store.course(course.id);
    const ms = cstate?.project?.milestones || {};
    const done = p.milestones.filter((x) => ms[x.id]?.done).length;
    const cert = certificateStatus(course, cstate);
    const centre = `
    <div class="lesson-head">
      ${breadcrumbs([{ label: course.title, href: `#/course/${course.id}` }, { label: "Capstone project" }])}
      <p class="label"><span class="star" aria-hidden="true"></span>Capstone project · about ${formatMinutes(p.estimatedMinutes)}</p>
      <h1>${esc(p.title)}</h1>
    </div>
    <div class="prose">${markdown(p.brief)}</div>
    <div class="notice" role="note"><p>The Academy can't inspect work you build elsewhere. Check off a milestone only when you've met all of its checks in your own project. Your rubric score and milestones are self-assessed.</p></div>
    <section><h2>Requirements</h2><ol class="req-list">${p.requirements.map((r) => `<li>${inline(r)}</li>`).join("")}</ol></section>
    <section>
      <div class="row"><h2>Milestones</h2><span class="spacer"></span><span class="small muted">${done}/${p.milestones.length} complete</span></div>
      ${progressBar((done / p.milestones.length) * 100, "Milestones complete")}
      <ol class="milestones">${p.milestones
        .map(
          (x, i) => `<li class="milestone${ms[x.id]?.done ? " is-done" : ""}">
          <label class="ms-head"><input type="checkbox" data-ms="${esc(x.id)}" ${ms[x.id]?.done ? "checked" : ""}><span><span class="label">Milestone ${i + 1}</span><strong>${esc(x.title)}</strong></span></label>
          ${x.description ? `<div class="prose small">${markdown(x.description)}</div>` : ""}
          <ul class="ms-checks">${x.checks.map((c) => `<li>${inline(c)}</li>`).join("")}</ul>
        </li>`,
        )
        .join("")}</ol>
    </section>
    <section><h2>Test cases</h2><p class="small muted">Run each test against your finished project and record the result.</p>
      <div class="table-wrap" tabindex="0"><table><thead><tr><th scope="col">#</th><th scope="col">Test</th><th scope="col">Steps</th><th scope="col">Expected result</th></tr></thead><tbody>${p.testCases.map((t, i) => `<tr><td>${i + 1}</td><td><strong>${inline(t.name)}</strong></td><td>${inline(t.steps)}</td><td>${inline(t.expected)}</td></tr>`).join("")}</tbody></table></div>
    </section>
    <section><h2>Assessment rubric</h2>
      <div class="table-wrap" tabindex="0"><table class="rubric"><thead><tr><th scope="col">Criterion</th><th scope="col">Excellent</th><th scope="col">Proficient</th><th scope="col">Developing</th></tr></thead><tbody>${p.rubric.map((r) => `<tr><th scope="row">${inline(r.criterion)}</th><td>${inline(r.levels.excellent)}</td><td>${inline(r.levels.proficient)}</td><td>${inline(r.levels.developing)}</td></tr>`).join("")}</tbody></table></div>
    </section>
    ${p.stretch?.length ? `<section><h2>Stretch goals</h2><ul>${p.stretch.map((s) => `<li>${inline(s)}</li>`).join("")}</ul></section>` : ""}
    <section class="cert-status card-flat">
      <h2>Certificate status</h2>
      ${cert.eligible || cstate?.completedAt ? `<p>You've met every completion requirement.</p><a class="btn btn-primary" href="#/certificate/${course.id}">Get your certificate ${arrow}</a>` : `<p>To receive a certificate:</p><ul>${cert.missing.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`}
    </section>`;
    const learn = shell(main, course, cstate, "project", centre, null);
    companion ||= mountCompanion({ store, title: "Project helper", actions: projectHelperActions({ course, store }) });
    learn.addEventListener("change", (e) => {
      const box = e.target.closest("[data-ms]");
      if (!box) return;
      store.setMilestone(course.id, box.dataset.ms, box.checked);
      const finished = maybeCompleteCourse(course, store);
      const y = window.scrollY;
      render();
      if (finished) companion.react("course-complete", { title: course.title });
      window.scrollTo({ top: y });
      $(`[data-ms="${box.dataset.ms}"]`, main)?.focus();
    });
  };
  render();
  return () => companion?.destroy();
}
