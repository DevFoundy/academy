/* One lesson: reading, exercise, knowledge checks, notes and bookmarks. */
import { $, $$, esc, icon, toast, debounce, plural, timeAgo } from "../../core/dom.js";
import { findLesson, lessonNeighbours, resumeLesson } from "../../core/progress.js";
import { lessonMinutes } from "../../core/schema.js";
import { markdown, inline } from "../../core/markdown.js";
import { questionHtml, wireQuestions, readResponse, showFeedback } from "../../components/questions.js";
import { lessonCompletable } from "../../core/assessment-policy.js";
import { exerciseHtml, mountExercise } from "../../components/exercises.js";
import { breadcrumbs, arrow } from "../../components/ui.js";
import { openNote } from "../../core/open-edits.js";
import { mountCompanion } from "../../components/companion.js";
import { lessonHelperActions } from "../../components/study-helper.js";
import { getCourse, isGuest, watchAccess, curriculum, shell, wantsSavePrompt, mountSavePrompt, maybeCompleteCourse, tipOnFirstFocus } from "./shell.js";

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

export async function resume({ main, params, store, navigate, guest }) {
  const course = await getCourse(params.course, main);
  if (!course) return;
  navigate(`#/learn/${course.id}/${resumeLesson(course, store.course(course.id), { guest })}`, { replace: true });
}

export async function lesson({ main, params, store, setTitle, navigate, guest, background }) {
  const course = await getCourse(params.course, main);
  if (!course) return;
  const found = findLesson(course, params.lesson);
  if (!found) {
    const { notFound } = await import("../about.js");
    return notFound({ main, path: `/learn/${course.id}/${params.lesson}`, message: "That lesson doesn't exist in this course. Lesson links may change when a course is revised." });
  }
  const { lesson: l, module: m, moduleIndex } = found;
  setTitle(`${l.title} · ${course.title}`);
  // Signing out redraws the page for a guest; that isn't the guest opening a lesson.
  if (!(guest && background)) store.visitLesson(course.id, l.id);
  const cstate = store.course(course.id);
  const nb = lessonNeighbours(course, l.id);
  const done = !!cstate?.lessons?.[l.id];
  const completable = lessonCompletable(l, cstate);
  const gateReason = l.exercise ? "Try the exercise or answer the knowledge checks first." : "Answer the knowledge checks first.";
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
        <button class="btn btn-outline" type="button" data-complete aria-pressed="${done}"${completable ? "" : ` aria-disabled="true" aria-describedby="complete-why"`}>${done ? `${icon.check} Completed` : "Mark as complete"}</button>
        <a class="btn ${done ? "btn-primary" : ""}" href="${nextHref}" data-next>${done || !completable ? "" : "Complete & "}${done || !completable ? "Continue" : "continue"}<span class="sr-only">: ${esc(nextLabel)}</span> ${arrow}</a>
      </div>
    </nav>
    <p class="small muted lesson-next-hint"><span id="complete-why" data-complete-why>${completable ? "" : `${gateReason} `}</span>Up next: ${esc(nextLabel)}. ${guest ? "Every lesson in this module is open, so take them in any order." : "You can move between lessons freely — completing a lesson only records your progress."}</p>`;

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

  const learn = shell(main, course, cstate, l.id, centre, side, guest);
  const cleanups = [];
  if (wantsSavePrompt(store)) cleanups.push(mountSavePrompt($(".lesson-head", learn), store));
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
  // D7: completion needs an attempt at the lesson's work.
  function unlockCompletion() {
    const btn = $("[data-complete]", learn);
    if (!btn || !btn.hasAttribute("aria-disabled")) return;
    btn.removeAttribute("aria-disabled");
    btn.removeAttribute("aria-describedby");
    $("[data-complete-why]", learn).textContent = "";
    const next = $("[data-next]", learn);
    if (next && !store.course(course.id)?.lessons?.[l.id]) next.firstChild.textContent = "Complete & continue";
  }

  // Exercise
  if (l.exercise) {
    if (exPassed) exEl.insertAdjacentHTML("afterbegin", `<p class="badge badge-done ex-done">${icon.check} Completed before</p>`);
    cleanups.push(
      mountExercise(l.exercise, exEl, {
        onResult: (passed) => {
          store.recordExercise(course.id, l.id, passed, `${course.title}: ${l.exercise.title}`);
          if (GRADED_EXERCISES.has(l.exercise.type)) companion.react("exercise-result", { passed }, { announce: false });
          unlockCompletion();
        },
        notes: noteAccess(store, course.id, `${l.id}:reflection`),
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
    if (checkResults.size === l.check.length) {
      store.recordCheck(course.id, l.id, [...checkResults.values()].filter(Boolean).length, l.check.length);
      unlockCompletion();
    }
  });

  // Bookmark
  const paintBookmark = (on) => {
    const b = $("[data-bookmark]", learn);
    b.setAttribute("aria-pressed", String(on));
    b.innerHTML = `${on ? icon.bookmarkFill : icon.bookmark}<span>${on ? "Bookmarked" : "Bookmark"}</span>`;
  };
  $("[data-bookmark]", learn).addEventListener("click", () => {
    const on = store.toggleBookmark(course.id, l.id);
    paintBookmark(on);
    toast(on ? "Lesson bookmarked" : "Bookmark removed");
  });

  // Complete
  const markDone = (val) => {
    store.setLessonComplete(course.id, l.id, val);
    return maybeCompleteCourse(course, store);
  };
  const paintProgress = (now) => {
    const b = $("[data-complete]", learn);
    b.setAttribute("aria-pressed", String(now));
    b.innerHTML = now ? `${icon.check} Completed` : "Mark as complete";
    $("#learn-nav", learn).innerHTML = curriculum(course, store.course(course.id), l.id, isGuest());
  };
  cleanups.push(
    watchAccess(() => {
      paintProgress(!!store.course(course.id)?.lessons?.[l.id]);
      paintBookmark(store.isBookmarked(course.id, l.id));
    }),
  );
  $("[data-complete]", learn).addEventListener("click", (e) => {
    if (e.currentTarget.getAttribute("aria-disabled") === "true") {
      toast(gateReason);
      return;
    }
    const now = e.currentTarget.getAttribute("aria-pressed") !== "true";
    const finishedCourse = markDone(now);
    if (finishedCourse) companion.react("course-complete", { title: course.title });
    else companion.react("lesson-complete", { done: now });
    paintProgress(now);
    if (now && wantsSavePrompt(store)) cleanups.push(mountSavePrompt($(".lesson-next-hint", learn), store));
    toast(now ? "Lesson marked complete" : "Marked as not complete");
  });
  $("[data-next]", learn).addEventListener("click", () => {
    if (!store.course(course.id)?.lessons?.[l.id] && lessonCompletable(l, store.course(course.id))) markDone(true);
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
  const access = noteAccess(store, course.id, l.id);
  const field = {
    get value() {
      return note.value;
    },
    set value(text) {
      const at = note.selectionStart;
      note.value = text;
      if (document.activeElement === note) note.setSelectionRange(at, at); // don't move the caret while typing
    },
  };
  const open = openNote(access, field, {
    onChange: (what) => (status.textContent = what === "combined" ? "This note was also changed on another device. Both versions are kept above." : "Updated from another device."),
  });
  cleanups.push(access.onIncoming(open.incoming));
  const saveNote = debounce(() => {
    open.save();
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
  cleanups.push(open.save);
  return () => cleanups.forEach((fn) => fn && fn());
}

/** One note, as core/open-edits.js needs it. */
function noteAccess(store, courseId, lessonId) {
  const key = `${courseId}/${lessonId}`;
  return {
    read: () => store.get().notes[key],
    write: (text, after) => store.setNote(courseId, lessonId, text, after),
    onIncoming: (fn) => store.onIncoming((incoming, how) => fn(incoming.notes[key], how)),
  };
}
