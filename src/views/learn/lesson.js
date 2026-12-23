/* One lesson: reading, exercise, knowledge checks, notes and bookmarks. */
import { $, $$, esc, icon, toast, debounce, plural, timeAgo } from "../../core/dom.js";
import { findLesson, lessonNeighbours, resumeLesson, courseProgress } from "../../core/progress.js";
import { sequenceAround } from "../../core/roadmap.js";
import { cardId, reviewable, reviewOn } from "../../core/review.js";
import { lessonMinutes } from "../../core/schema.js";
import { markdown, inline } from "../../core/markdown.js";
import { questionHtml, wireQuestions, readResponse, showFeedback } from "../../components/questions.js";
import { lessonCompletable } from "../../core/assessment-policy.js";
import { exerciseHtml, mountExercise } from "../../components/exercises.js";
import { breadcrumbs, arrow } from "../../components/ui.js";
import { bloom } from "../../components/bloom.js";
import { openNote } from "../../core/open-edits.js";
import { mountCompanion } from "../../components/companion.js";
import { lessonHelperActions } from "../../components/study-helper.js";
import { GRADED_EXERCISES } from "../../core/assessment-policy.js";
import { mountOutline } from "./reader.js";
import { getCourse, isGuest, watchAccess, curriculum, shell, wantsSavePrompt, mountSavePrompt, maybeCompleteCourse, tipOnFirstFocus } from "./shell.js";

/** The "new lesson" line is spoken once per browser session, then the mascot just reacts. */
function firstLessonThisSession() {
  try {
    if (sessionStorage.getItem("devfoundy-academy:lesson-intro")) return false;
    sessionStorage.setItem("devfoundy-academy:lesson-intro", "1");
  } catch {}
  return true;
}

export async function resume({ main, params, store, navigate, isCurrent }) {
  const course = await getCourse(params.course, main, isCurrent);
  if (!course) return;
  navigate(`#/learn/${course.id}/${resumeLesson(course, store.course(course.id))}`, { replace: true });
}

export async function lesson({ main, params, store, setTitle, navigate, guest, background, isCurrent }) {
  const course = await getCourse(params.course, main, isCurrent);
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
  const isDone = () => !!store.course(course.id)?.lessons?.[l.id];
  const gateReason = l.exercise ? "Try the exercise or answer the knowledge checks first." : "Answer the knowledge checks first.";
  const { prev, next } = sequenceAround(course, l.id);
  const exKey = `ex-${l.id}`;
  const exPassed = cstate?.exercises?.[l.id]?.passed;
  const glossary = (l.keyTerms || []).concat((course.glossary || []).filter((g) => new RegExp(`\\b${g.term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(l.body) && !(l.keyTerms || []).some((k) => k.term.toLowerCase() === g.term.toLowerCase())).slice(0, 6));

  const done = isDone();
  const centre = `
    <div class="lesson-head">
      ${breadcrumbs([{ label: course.title, href: `#/course/${course.id}` }, { label: `Module ${moduleIndex + 1}: ${m.title}` }])}
      <h1>${esc(l.title)}</h1>
      <p class="lesson-meta">Lesson ${nb.position} of ${nb.total} · ${lessonMinutes(l)} min${l.exercise ? ` · ${l.exercise.type === "code" ? "hands-on code" : "interactive exercise"}` : ""} · ${plural(l.check.length, "knowledge check")}${done ? ` <span class="badge badge-done" data-done-badge>${icon.check} Completed</span>` : ""}</p>
    </div>
    <section class="lesson-goals" aria-labelledby="goals-h"><h2 id="goals-h">By the end you can</h2><ul>${l.objectives.map((o) => `<li>${inline(o)}</li>`).join("")}</ul></section>
    <div data-outline-inline></div>
    <div class="prose lesson-body">${markdown(l.body, { headingIds: "s-" })}</div>
    ${l.exercise ? exerciseHtml(l.exercise, exKey) : ""}
    <section class="knowledge-check" aria-labelledby="kc-h">
      <h2 id="kc-h">Check your understanding</h2>
      <div data-checks>${l.check.map((q, i) => questionHtml(q, `kc-${l.id}-${i}`, { number: l.check.length > 1 ? i + 1 : 0, total: l.check.length, mode: "check" })).join("")}</div>
    </section>
    <section class="lesson-key" aria-labelledby="tk-h">
      <h2 id="tk-h">Key takeaways</h2>
      <ul>${l.takeaways.map((t) => `<li><span>${inline(t)}</span></li>`).join("")}</ul>
    </section>
    <section class="finish" data-finish aria-labelledby="finish-h"></section>
    <p class="sr-only" role="status" data-finish-status></p>`;

  const resources = [...(l.resources || []), ...course.resources.slice(0, 4)];
  const saved = store.get().notes[`${course.id}/${l.id}`];
  const side = `
    <div class="side-tabs" role="tablist" aria-label="Lesson tools">
      <button role="tab" id="tab-notes" aria-controls="panel-notes" aria-selected="true">Notes</button>
      ${glossary.length ? `<button role="tab" id="tab-terms" aria-controls="panel-terms" aria-selected="false" tabindex="-1">Key terms</button>` : ""}
      <button role="tab" id="tab-res" aria-controls="panel-res" aria-selected="false" tabindex="-1">Reading</button>
    </div>
    <div role="tabpanel" id="panel-notes" aria-labelledby="tab-notes" class="side-panel">
      <label class="field"><span>Your notes for this lesson</span><textarea data-note rows="12" placeholder="What do you want to remember? How would you explain this to someone else?">${esc(store.getNote(course.id, l.id))}</textarea></label>
      <p class="small muted" data-note-status aria-live="polite">Notes are saved automatically${saved ? ` · last edited ${timeAgo(saved.updatedAt)}` : ""}.</p>
      <a class="small text-link" href="#/dashboard?tab=notes">All my notes</a>
    </div>
    ${glossary.length ? `<div role="tabpanel" id="panel-terms" aria-labelledby="tab-terms" class="side-panel" hidden><dl class="glossary small">${glossary.map((g) => `<div><dt>${esc(g.term)}</dt><dd>${esc(g.definition)}</dd></div>`).join("")}</dl></div>` : ""}
    <div role="tabpanel" id="panel-res" aria-labelledby="tab-res" class="side-panel" hidden>
      <h2 class="aside-h">Further reading</h2>
      <ul class="resource-list small">${resources.map((r) => `<li><a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.title)} ↗</a>${r.note ? `<span class="muted">${esc(r.note)}</span>` : ""}</li>`).join("")}</ul>
    </div>`;

  const learn = shell(main, course, cstate, l.id, centre, side);
  const cleanups = [mountOutline(learn)];
  $("[data-bar-tools]", learn).insertAdjacentHTML("afterbegin", `<button class="btn btn-ghost btn-sm" type="button" data-bookmark></button>`);
  if (wantsSavePrompt(store)) cleanups.push(mountSavePrompt($(".lesson-head", learn), store));
  const exEl = l.exercise ? $(`[data-exercise="${exKey}"]`, learn) : null;

  // Learning companion (cosmetic mascot + study helper built only from this course's content).
  const prevLesson = nb.prev?.lesson;
  const companion = mountCompanion({
    store,
    title: "Study helper",
    actions: lessonHelperActions({ course, module: m, lesson: l, glossary, prevLesson, nextHref: next.href, nextLabel: next.title, exEl, onCheck: (r, q) => companion.react("check-result", { correct: r.correct, type: q.type, answered: r.answered }, { announce: false }) }),
  });
  cleanups.push(() => companion.destroy());
  companion.react("lesson-start", { hasExercise: !!l.exercise }, { silent: !firstLessonThisSession() });
  /* The end of the lesson: record it, see the petal fill, go on. */
  const finish = $("[data-finish]", learn);
  let reviewAdded = 0;
  let ahead = next;
  function paintFinish({ from = null } = {}) {
    const state = store.course(course.id);
    const now = isDone();
    const ready = lessonCompletable(l, state); // D7: completion needs an attempt at the lesson's work
    const { percent, lessonsDone, lessonsTotal } = courseProgress(course, state);
    const kept = finish.contains(document.activeElement) ? ["data-next", "data-complete"].find((a) => document.activeElement.hasAttribute(a)) : null;
    finish.dataset.state = now ? "done" : "open";
    finish.innerHTML = `
      ${bloom({ percent, size: 104, className: from === null ? "" : "is-new" })}
      <div class="finish-body">
        <h2 id="finish-h">${now ? "Lesson complete" : "Finish this lesson"}</h2>
        <p>${now ? `${lessonsDone} of ${lessonsTotal} lessons done, ${percent}% of the course.` : ready ? "Mark it complete to add it to your progress." : `<span id="complete-why">${gateReason}</span>`}</p>
        <div class="actions">
          ${now ? "" : `<button class="btn" type="button" data-complete${ready ? "" : ` aria-disabled="true" aria-describedby="complete-why"`}>Complete lesson</button>`}
          <a class="btn ${now ? "btn-primary" : "btn-ghost"}" href="${ahead.href}" data-next>${now ? `Next: ${esc(ahead.title)}` : `Skip to ${ahead.kind === "lesson" ? "the next lesson" : "the module assessment"}`} ${arrow}</a>
        </div>
        ${reviewAdded ? `<p class="small finish-review">${reviewAdded === 1 ? "The question" : `The ${reviewAdded} questions`} you answered here will come back in <a class="text-link" href="#/review">Review</a>, so you remember ${reviewAdded === 1 ? "it" : "them"}.</p>` : ""}
        ${now ? `<button class="link-btn small" type="button" data-complete>Mark as not complete</button>` : ""}
      </div>`;
    // Only the petals this lesson added to move; the rest were already there.
    if (from !== null) {
      const first = Math.floor((from / 100) * 8);
      $$(".bl-fill", finish).forEach((p, i) => (i < first ? (p.style.animation = "none") : p.style.setProperty("--i", i - first)));
    }
    if (kept) ($(`[${kept}]`, finish) || $("[data-next]", finish)).focus({ preventScroll: true });
  }
  paintFinish();

  // Exercise
  if (l.exercise) {
    if (exPassed) exEl.insertAdjacentHTML("afterbegin", `<p class="badge badge-done ex-done">${icon.check} Completed before</p>`);
    cleanups.push(
      mountExercise(l.exercise, exEl, {
        onResult: (passed) => {
          store.recordExercise(course.id, l.id, passed, `${course.title}: ${l.exercise.title}`);
          if (GRADED_EXERCISES.has(l.exercise.type)) companion.react("exercise-result", { passed }, { announce: false });
          paintFinish();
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
    if (!checkResults.has(i) && reviewable(q)) addToReview(q, r.correct);
    checkResults.set(i, r.correct !== false);
    companion.react("check-result", { correct: r.correct, type: q.type, answered: r.answered }, { announce: false });
    btn.textContent = "Try again";
    btn.dataset.retry = "1";
    if (checkResults.size === l.check.length) {
      store.recordCheck(course.id, l.id, [...checkResults.values()].filter(Boolean).length, l.check.length);
      paintFinish();
    } else if (reviewAdded) paintFinish();
  });
  /** The first answer to a question starts its review card; later tries don't touch it. */
  function addToReview(q, correct) {
    const id = cardId(course.id, l.id, q);
    const known = store.get().labs.review?.cards?.[id];
    store.recordReview(id, correct, { fresh: true });
    if (!known && reviewOn(store.get().labs.review)) reviewAdded++;
  }

  // Bookmark
  const paintBookmark = (on) => {
    const b = $("[data-bookmark]", learn);
    b.setAttribute("aria-pressed", String(on));
    b.innerHTML = `${on ? icon.bookmarkFill : icon.bookmark}<span class="bar-text">Bookmark</span>`;
  };
  paintBookmark(store.isBookmarked(course.id, l.id));
  $("[data-bookmark]", learn).addEventListener("click", () => {
    const on = store.toggleBookmark(course.id, l.id);
    paintBookmark(on);
    toast(on ? "Lesson bookmarked" : "Bookmark removed");
  });

  // Complete
  const paintProgress = () => {
    $("#learn-nav", learn).innerHTML = curriculum(course, store.course(course.id), l.id);
    if (!isDone()) $("[data-done-badge]", learn)?.remove();
  };
  cleanups.push(
    watchAccess(() => {
      paintProgress();
      paintFinish();
      paintBookmark(store.isBookmarked(course.id, l.id));
    }),
  );
  finish.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-complete]");
    if (!btn) return;
    if (btn.getAttribute("aria-disabled") === "true") {
      toast(gateReason);
      return;
    }
    const now = !isDone();
    const from = courseProgress(course, store.course(course.id)).percent;
    store.setLessonComplete(course.id, l.id, now);
    const finishedCourse = maybeCompleteCourse(course, store);
    if (finishedCourse && isGuest()) return navigate(`#/certificate/${course.id}`); // the congratulations screen
    ahead = next;
    if (finishedCourse) ahead = { kind: "certificate", title: "your certificate", href: `#/certificate/${course.id}` };
    if (finishedCourse) companion.react("course-complete", { title: course.title });
    else companion.react("lesson-complete", { done: now });
    paintProgress();
    paintFinish({ from: now ? from : null });
    if (now && wantsSavePrompt(store)) cleanups.push(mountSavePrompt(finish, store));
    $("[data-finish-status]", learn).textContent = now ? `Lesson complete. ${courseProgress(course, store.course(course.id)).percent}% of the course done.` : "Marked as not complete.";
    $(now ? "[data-next]" : "[data-complete]", finish).focus({ preventScroll: true });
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
  const markNotes = () => $$(".bar-notes", learn).forEach((b) => b.toggleAttribute("data-has-note", !!note.value.trim()));
  markNotes();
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
    markNotes();
  }, 500);
  note.addEventListener("input", () => {
    status.textContent = "Saving…";
    saveNote();
  });

  // Keyboard: Alt+→ / Alt+← for next/previous lesson
  const keys = (e) => {
    if (!e.altKey || e.shiftKey || /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName)) return;
    if (e.key === "ArrowRight") navigate(next.href);
    if (e.key === "ArrowLeft" && prev) navigate(prev.href);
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
