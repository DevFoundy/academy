/* Module and final assessments. */
import { $, $$, esc, icon, plural } from "../../core/dom.js";
import { draft } from "../../core/practice-drafts.js";
import { lessonFinder } from "../../core/related-lesson.js";
import * as account from "../../services/account.js";
import { gradeAssessment } from "../../core/scoring.js";
import { questionHtml, wireQuestions, readResponse, writeResponse, hasAnswer, showFeedback, lockQuestion } from "../../components/questions.js";
import { attemptSeed, neededToPass } from "../../core/assessment-policy.js";
import { breadcrumbs, arrow } from "../../components/ui.js";
import { mountCompanion } from "../../components/companion.js";
import { assessmentHelperActions } from "../../components/study-helper.js";
import { courseCompleteHTML, wireCourseComplete } from "../../components/course-complete.js";
import { getCourse, finalUnlocked, isGuest, watchAccess, curriculum, shell, wantsSavePrompt, mountSavePrompt, maybeCompleteCourse, tipOnFirstFocus } from "./shell.js";

/** Give the keyboard and the screen the same place to go. */
function goTo(el, block = "start") {
  el.scrollIntoView({ block });
  el.focus({ preventScroll: true });
}

export async function assessment(ctx) {
  const { main, params, store, setTitle, isCurrent } = ctx;
  const course = await getCourse(params.course, main, isCurrent);
  if (!course) return;
  const isFinal = params.module === "final";
  const m = isFinal ? null : course.modules.find((x) => x.id === params.module);
  if (!isFinal && !m) {
    const { notFound } = await import("../about.js");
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
      `<div class="lesson-head">${breadcrumbs([{ label: course.title, href: `#/course/${course.id}` }, { label: "Final assessment" }])}<h1>Final assessment</h1>
      <p class="lead">It covers the whole course, so it opens once every module assessment is passed. You can retake those as many times as you like.</p></div>
      <section class="assess-gate"><h2>${plural(remaining.length, "module")} still to pass</h2>
      <ol class="assess-todo">${remaining.map((x) => `<li><a href="#/learn/${course.id}/assessment/${x.id}"><span><strong>${esc(x.title)}</strong>${cstate?.assessments?.[x.id] ? `<small>Your best so far: ${esc(cstate.assessments[x.id].best)}%</small>` : ""}</span>${arrow}</a></li>`).join("")}</ol></section>`,
      null,
    );
    return;
  }

  const seed = attemptSeed(prev);
  const total = a.questions.length;
  const need = neededToPass(scored, passMark);
  const key = (i) => `a-${id}-t${seed}-${i}`;
  const saved = draft(`assessment:${course.id}/${id}/${seed}`, { owner: account.currentUser()?.uid });

  const centre = `
    <div class="lesson-head">
      ${breadcrumbs([{ label: course.title, href: `#/course/${course.id}` }, { label: isFinal ? "Final assessment" : `Module ${mi + 1}` }])}
      <h1>${isFinal ? "Final assessment" : "Module assessment"}</h1>
      <p class="lead">${isFinal ? "Questions from the whole course." : `${esc(m.title)}.`} ${plural(total, "question")}. ${scored === total ? `Get ${need} right to pass.` : `Get ${need} of the ${scored} scored ones right to pass; written answers aren't scored.`}</p>
      <p class="small muted">No time limit. You can retake it straight away, and every question is explained when you submit.${prev ? `<span data-best> Your best so far is ${esc(prev.best)}% after ${plural(prev.attempts, "attempt")}.</span>` : ""}</p>
      ${prev?.passed ? `<p class="badge badge-done">${icon.check} Passed</p>` : ""}
    </div>
    <div data-result></div>
    <form data-assessment novalidate>
      <nav class="q-nav" aria-label="Questions">
        <ol>${a.questions.map((q, i) => `<li><button type="button" data-jump="${i}"></button></li>`).join("")}</ol>
        <p data-count></p>
      </nav>
      <div class="notice assess-restored" data-restored hidden><p>The answers you had already given are still here.</p><button class="text-link" type="button" data-clear>Clear them</button></div>
      ${a.questions.map((q, i) => questionHtml(q, key(i), { number: i + 1, total })).join("")}
      <div class="assess-confirm" data-confirm role="group" aria-labelledby="confirm-h" tabindex="-1" hidden>
        <h2 id="confirm-h" data-confirm-title></h2>
        <p>You can go back to them, or submit as it is. A question without an answer counts as not correct.</p>
        <div class="actions"><button class="btn" type="button" data-confirm-go></button><button class="btn btn-outline" type="button" data-confirm-submit>Submit anyway</button></div>
      </div>
      <div class="assess-submit"><button class="btn btn-primary" type="submit">Submit answers</button><span class="small muted">Your answers stay in this tab until you submit.</span></div>
    </form>`;
  const learn = shell(main, course, cstate, `assess:${id}`, centre, null);
  const cleanups = [wantsSavePrompt(store) && mountSavePrompt($(".lesson-head", learn), store)];
  const drawNav = () => ($("#learn-nav", learn).innerHTML = curriculum(course, store.course(course.id), `assess:${id}`));
  cleanups.push(watchAccess(drawNav));
  const companion = mountCompanion({ store, title: "Assessment helper", actions: assessmentHelperActions({ course, module: m, isFinal, passMark, scored, total }) });
  cleanups.push(() => companion.destroy());
  companion.react("quiz-start", { total, passPercent: Math.round(passMark * 100) });

  const form = $("[data-assessment]", learn);
  const qels = $$(".question", form);
  const jumps = $$("[data-jump]", form);
  const confirm = $("[data-confirm]", form);
  const restored = $("[data-restored]", form);
  let result = null; // set once graded
  let discarded = false; // the learner chose to start over
  wireQuestions(form);
  tipOnFirstFocus(form, companion);

  /* ---- the navigator: what is answered, then what was right */
  const unanswered = () => a.questions.map((q, i) => i).filter((i) => !hasAnswer(a.questions[i], qels[i]));
  const paintNav = () => {
    const open = new Set(unanswered());
    jumps.forEach((b, i) => {
      const r = result?.results[i];
      const state = r ? (!r.scored ? "self" : r.correct ? "right" : "wrong") : open.has(i) ? "open" : "done";
      const says = { self: "not scored", right: "correct", wrong: "not correct", open: "not answered", done: "answered" }[state];
      b.dataset.state = state;
      b.innerHTML = `<span class="sr-only">Question </span>${i + 1}<span class="sr-only">, ${says}</span>${r?.scored ? `<span class="q-nav-mark" aria-hidden="true">${r.correct ? icon.check : icon.close}</span>` : ""}`;
    });
    $("[data-count]", form).textContent = result ? `${result.correct} of ${result.total} correct` : `${total - open.size} of ${total} answered`;
    return open;
  };
  form.addEventListener("click", (e) => {
    const b = e.target.closest("[data-jump]");
    if (b) goTo(qels[Number(b.dataset.jump)]);
  });
  if (typeof IntersectionObserver === "function") {
    const io = new IntersectionObserver(
      (entries) => {
        const seen = entries.find((x) => x.isIntersecting);
        for (const x of entries) if (!x.isIntersecting) jumps[qels.indexOf(x.target)].removeAttribute("aria-current");
        if (!seen) return;
        const at = qels.indexOf(seen.target);
        jumps.forEach((b, i) => (i === at ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current")));
        const strip = jumps[at].closest("ol");
        strip.scrollLeft = jumps[at].offsetLeft - strip.offsetLeft - strip.clientWidth / 2 + 20;
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    qels.forEach((el) => io.observe(el));
    cleanups.push(() => io.disconnect());
  }

  /* ---- answers in progress */
  const kept = saved.read();
  if (Array.isArray(kept) && kept.length === total) {
    a.questions.forEach((q, i) => kept[i] !== null && writeResponse(q, qels[i], kept[i]));
    restored.hidden = unanswered().length === total;
  }
  const keep = () => {
    if (result || discarded) return;
    const answers = a.questions.map((q, i) => (hasAnswer(q, qels[i]) || q.type === "short" ? readResponse(q, qels[i]) : null));
    const any = answers.some((r) => r !== null && r?.text !== "");
    any ? saved.write(answers) : saved.clear();
  };
  const onAnswer = (e) => {
    if (result || e.target.closest(".q-feedback")) return;
    keep();
    const open = paintNav();
    if (!confirm.hidden) open.size ? askAbout([...open]) : (confirm.hidden = true);
  };
  form.addEventListener("input", onAnswer);
  form.addEventListener("change", onAnswer);
  $("[data-clear]", form).addEventListener("click", () => {
    discarded = true;
    saved.clear();
    again();
  });

  /* ---- submitting */
  function askAbout(open) {
    const names = open.map((i) => i + 1);
    $("[data-confirm-title]", form).textContent = open.length === 1 ? `Question ${names[0]} has no answer yet` : `${open.length} questions have no answer yet: ${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;
    const go = $("[data-confirm-go]", form);
    go.textContent = `Go to question ${names[0]}`;
    go.dataset.to = open[0];
    confirm.hidden = false;
  }
  $("[data-confirm-go]", form).addEventListener("click", (e) => goTo(qels[Number(e.currentTarget.dataset.to)]));
  $("[data-confirm-submit]", form).addEventListener("click", () => grade());
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const open = unanswered();
    if (!open.length) return grade();
    askAbout(open);
    goTo(confirm, "center");
  });

  /** Draw a fresh attempt in place, without going through the router. */
  async function again() {
    cleanup();
    const next = await assessment(ctx);
    current = next;
    const h1 = $("h1", main);
    h1.tabIndex = -1;
    window.scrollTo({ top: 0 });
    h1.focus({ preventScroll: true });
  }

  function grade() {
    if (result) return;
    // An order question nobody touched has no answer, whatever order it was shown in.
    const responses = a.questions.map((q, i) => (hasAnswer(q, qels[i]) ? readResponse(q, qels[i]) : null));
    result = gradeAssessment(a.questions, responses, passMark);
    saved.clear();
    confirm.hidden = restored.hidden = true;
    $(".assess-submit", form).hidden = true;
    $("[data-best]", learn)?.remove(); // out of date from here on
    const find = lessonFinder(isFinal ? course.modules.flatMap((x) => x.lessons) : m.lessons);
    const revisit = new Map();
    a.questions.forEach((q, i) => {
      showFeedback(q, qels[i], responses[i], { graded: true });
      lockQuestion(qels[i]);
      const r = result.results[i];
      if (!r.scored || r.correct) return;
      const lesson = find(q);
      if (!lesson) return;
      revisit.set(lesson, [...(revisit.get(lesson) || []), i + 1]);
      $(".q-feedback", qels[i]).insertAdjacentHTML("beforeend", `<p class="q-lesson">Covered in <a href="#/learn/${course.id}/${lesson.id}">${esc(lesson.title)}</a></p>`);
    });
    store.recordAssessment(course.id, id, result, `${course.title}: ${isFinal ? "Final assessment" : m.title}`);
    paintNav();

    // The heading below gets the focus and says the result, so the mascot stays visual-only here.
    const finished = maybeCompleteCourse(course, store);
    const congratulate = finished && isGuest();
    if (finished) companion.react("course-complete", { title: course.title }, { announce: false });
    else companion.react("assessment-result", { passed: result.passed, percent: result.percent, final: isFinal }, { announce: false });

    const nextModule = !isFinal && course.modules[mi + 1];
    const nextHref = isFinal ? `#/certificate/${course.id}` : nextModule ? `#/learn/${course.id}/${nextModule.lessons[0].id}` : `#/learn/${course.id}/project`;
    const nextLabel = isFinal ? "View certificate status" : nextModule ? `Start module ${mi + 2}` : "Go to the capstone project";
    const missed = result.results.map((r, i) => (r.scored && !r.correct ? i : -1)).filter((i) => i >= 0);
    const short = need - result.correct;
    const summary = result.passed ? (missed.length ? `You needed ${need}. The ${missed.length === 1 ? "one you missed is" : `${missed.length} you missed are`} explained below.` : "Every scored question was right.") : `You need ${need} to pass, ${short} more than this time. Read the explanations, look back at the lessons, and take it again when you like.`;
    // Without a clear match, a module's own lessons are the place to look.
    const lessons = revisit.size ? [...revisit].map(([l, qs]) => [`#/learn/${course.id}/${l.id}`, l.title, `Question${qs.length > 1 ? "s" : ""} ${qs.join(", ")}`]) : missed.length && !isFinal ? m.lessons.map((l) => [`#/learn/${course.id}/${l.id}`, l.title, ""]) : [];
    // For a guest who has just finished the course, congratulations come with the results, not instead of them.
    $("[data-result]", learn).innerHTML = `${congratulate ? courseCompleteHTML(course, { heading: "h2" }) : ""}
      <section class="assess-result ${result.passed ? "is-pass" : "is-fail"}" aria-labelledby="result-h">
        <h2 id="result-h" tabindex="-1">${result.passed ? "Passed" : "Not passed yet"}: ${result.correct} of ${result.total} correct</h2>
        <div class="score-line"><strong class="score-num">${result.percent}%</strong><div class="score-track" style="--score:${result.percent}%;--mark:${(need / Math.max(1, scored)) * 100}%" aria-hidden="true"><span></span><i></i><small>Pass: ${need} of ${scored}</small></div></div>
        <p>${summary}</p>
        <div class="actions">${result.passed && !congratulate ? `<a class="btn btn-primary" href="${nextHref}">${nextLabel} ${arrow}</a>` : ""}${missed.length ? `<button class="btn ${result.passed ? "btn-outline" : "btn-primary"}" type="button" data-review="${missed[0]}">Review question ${missed[0] + 1}</button>` : ""}<button class="btn btn-outline" type="button" data-retry>Retake now</button></div>
        ${lessons.length ? `<h3>${revisit.size ? "Lessons to look at again" : "Lessons in this module"}</h3><ul class="assess-todo">${lessons.map(([href, title, note]) => `<li><a href="${href}"><span><strong>${esc(title)}</strong>${note ? `<small>${note}</small>` : ""}</span>${arrow}</a></li>`).join("")}</ul>` : ""}
      </section>`;
    $("[data-retry]", learn).addEventListener("click", again);
    $("[data-review]", learn)?.addEventListener("click", (ev) => goTo(qels[Number(ev.currentTarget.dataset.review)]));
    $("[data-result]", learn).scrollIntoView({ block: "start" });
    $(congratulate ? "#complete-h" : "#result-h", learn).focus({ preventScroll: true });
    if (congratulate) cleanups.push(wireCourseComplete(learn, course));
    drawNav();
  }

  paintNav();
  // The router keeps the first attempt's cleanup, so a retake is reached through `current`.
  let current = null;
  let over = false;
  function cleanup() {
    if (over) return;
    over = true;
    keep();
    cleanups.forEach((fn) => fn && fn());
  }
  return () => {
    cleanup();
    current?.();
  };
}
