/* Module and final assessments. */
import { $, $$, esc, icon, plural } from "../../core/dom.js";
import { gradeAssessment } from "../../core/scoring.js";
import { questionHtml, wireQuestions, readResponse, showFeedback, lockQuestion } from "../../components/questions.js";
import { attemptSeed } from "../../core/assessment-policy.js";
import { breadcrumbs, arrow } from "../../components/ui.js";
import { mountCompanion } from "../../components/companion.js";
import { assessmentHelperActions } from "../../components/study-helper.js";
import { getCourse, finalUnlocked, isGuest, watchAccess, curriculum, shell, wantsSavePrompt, mountSavePrompt, maybeCompleteCourse, tipOnFirstFocus } from "./shell.js";

let assessmentCompanion = null;

export async function assessment({ main, params, store, setTitle, guest }) {
  const course = await getCourse(params.course, main);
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
      `<div class="lesson-head">${breadcrumbs([{ label: course.title, href: `#/course/${course.id}` }, { label: "Final assessment" }])}<p class="label">${icon.lock} Locked</p><h1>Final assessment</h1></div>
      <div class="notice"><p>The final assessment covers the whole course, so it unlocks after you pass every module assessment. You can retake module assessments as many times as you like.</p></div>
      <h2 style="margin-top:2rem">Still to pass</h2>
      <ul class="link-list">${remaining.map((x) => `<li><a href="#/learn/${course.id}/assessment/${x.id}">${esc(x.title)}</a>${cstate?.assessments?.[x.id] ? ` <span class="muted small">— best ${cstate.assessments[x.id].best}%</span>` : ""}</li>`).join("")}</ul>`,
      null,
    );
    return;
  }

  const seed = attemptSeed(prev);
  const policy = "Unlimited attempts, no waiting. Every question is explained as soon as you submit, and the options are reshuffled each time you retake.";

  const centre = `
    <div class="lesson-head">
      ${breadcrumbs([{ label: course.title, href: `#/course/${course.id}` }, { label: isFinal ? "Final assessment" : `Module ${mi + 1}` }])}
      <p class="label">${isFinal ? "Covers the whole course" : `Module ${mi + 1} · ${esc(m.title)}`}</p>
      <h1>${isFinal ? "Final assessment" : "Module assessment"}</h1>
      <p class="lead">${a.questions.length} questions · pass mark ${Math.round(passMark * 100)}% of ${scored} scored questions${prev ? ` · your best: ${prev.best}% (${plural(prev.attempts, "attempt")})` : ""}</p>
      <p class="small muted">${policy}</p>
      ${prev?.passed ? `<p class="badge badge-done">${icon.check} Passed</p>` : ""}
    </div>
    <form data-assessment novalidate>
      ${a.questions.map((q, i) => questionHtml(q, `a-${id}-t${seed}-${i}`, { number: i + 1, total: a.questions.length })).join("")}
      <div class="assess-submit"><button class="btn btn-primary" type="submit">Submit answers</button><span class="small muted" data-unanswered aria-live="polite"></span></div>
    </form>
    <div data-result></div>`;
  const learn = shell(main, course, cstate, `assess:${id}`, centre, null, guest);
  const cleanups = [wantsSavePrompt(store) && mountSavePrompt($(".lesson-head", learn), store)];
  const drawNav = () => ($("#learn-nav", learn).innerHTML = curriculum(course, store.course(course.id), `assess:${id}`, isGuest()));
  cleanups.push(watchAccess(drawNav));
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
    $("[data-unanswered]", form).textContent = ""; // D6: the "submit again" prompt no longer applies once graded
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
    const nextLabel = isFinal ? "View certificate status" : `${isGuest() ? "Sign in to " : ""}${nextModule ? `${isGuest() ? "start" : "Start"} module ${mi + 2}` : `${isGuest() ? "open" : "Go to"} the capstone project`}`;
    const wrong = result.results.map((r, i) => (r.scored && !r.correct ? i + 1 : null)).filter(Boolean);
    $("[data-result]", learn).innerHTML = `
      <section class="assess-result ${result.passed ? "is-pass" : "is-fail"}" role="status" tabindex="-1">
        <div class="ring" style="--p:${result.percent}" data-label="${result.percent}%"></div>
        <div>
          <h2>${result.passed ? "Passed" : "Not passed yet"} — ${result.correct} of ${result.total} correct</h2>
          <p>${result.passed ? "Well done. Review any questions you missed below; explanations are shown under each one." : `You need ${Math.round(passMark * 100)}% to pass. Read the explanations for questions ${wrong.join(", ")}, revisit the related lessons, then try again.`}</p>
          ${result.passed ? "" : `<p class="small">${isFinal ? course.modules.map((x, j) => `<a href="#/learn/${course.id}/${x.lessons[0].id}">Module ${j + 1}</a>`).join(" · ") : m.lessons.map((x) => `<a href="#/learn/${course.id}/${x.id}">${esc(x.title)}</a>`).join(" · ")}</p>`}
          <div class="actions">${result.passed ? `<a class="btn btn-primary" href="${nextHref}">${nextLabel} ${arrow}</a>` : ""}<button class="btn btn-outline" type="button" data-retry>Retake assessment</button>${wrong.length ? `<button class="btn btn-ghost" type="button" data-jump="${wrong[0]}">Review first missed question</button>` : ""}</div>
        </div>
      </section>`;
    const res = $(".assess-result", learn);
    res.scrollIntoView({ block: "center" });
    res.focus({ preventScroll: true });
    $("[data-retry]", learn).addEventListener("click", async () => cleanups.push(await assessment({ main, params, store, setTitle, guest: isGuest() })));
    $("[data-jump]", learn)?.addEventListener("click", (ev) => qels[Number(ev.currentTarget.dataset.jump) - 1].scrollIntoView({ block: "center" }));
    drawNav();
  });
  // The router keeps the first attempt's cleanup, so always destroy the newest companion.
  return () => {
    cleanups.forEach((fn) => fn && fn());
    assessmentCompanion?.destroy();
    assessmentCompanion = null;
  };
}
