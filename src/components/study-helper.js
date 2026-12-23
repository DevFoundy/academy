/*
 * Study-helper panel content. Every action is assembled from the course's own
 * validated data (module summaries, key terms, takeaways, exercise hints,
 * knowledge-check questions). Nothing is generated, and the panel says so.
 */
import { esc } from "../core/dom.js";
import { markdown, inline } from "../core/markdown.js";
import { questionHtml, wireQuestions, readResponse, showFeedback } from "./questions.js";
import { certificateStatus, courseFinished, resumeLesson } from "../core/progress.js";
import { CATALOG_BY_ID } from "../data/loader.js";
import { shouldGreet, isReturning } from "../mascot/events.js";
import { mountCompanion } from "./companion.js";
import { arrow } from "./ui.js";

const source = (text) => `<p class="helper-source small muted">${esc(text)}</p>`;

/**
 * @param {object} o
 * @param {(result, q) => void} o.onCheck  called with the graded quick-check result
 */
export function lessonHelperActions({ course, module: m, lesson: l, glossary = [], prevLesson, nextHref, nextLabel, exEl, onCheck }) {
  const actions = [];

  actions.push({
    id: "explain",
    label: "Explain simply",
    run: () => `
      <p class="label">The big idea</p>
      <div class="prose small">${markdown(m.summary)}</div>
      <p class="label">By the end you can</p>
      <ul class="helper-list small">${l.objectives.map((o) => `<li>${inline(o)}</li>`).join("")}</ul>
      ${glossary.length ? `<p class="label">Words to know</p><dl class="glossary small">${glossary.slice(0, 5).map((g) => `<div><dt>${esc(g.term)}</dt><dd>${esc(g.definition)}</dd></div>`).join("")}</dl>` : ""}
      ${source("From this module's summary, the lesson objectives and its key terms.")}`,
  });

  actions.push({
    id: "takeaway",
    label: "Key takeaway",
    run: () => `<ul class="helper-list">${l.takeaways.map((t) => `<li>${inline(t)}</li>`).join("")}</ul>${source("The lesson's own key takeaways.")}`,
  });

  if (l.exercise?.hints?.length && exEl) {
    actions.push({
      id: "hint",
      label: "Give me a hint",
      run: () => {
        const btn = exEl.querySelector("[data-hint]");
        const before = exEl.querySelectorAll("[data-hints] .notice").length;
        if (btn && before < l.exercise.hints.length) btn.click();
        const shown = [...exEl.querySelectorAll("[data-hints] .notice")];
        if (!shown.length) return `<p class="small">Hints appear under the exercise.</p>`;
        const left = l.exercise.hints.length - shown.length;
        return `<div class="helper-hint">${shown[shown.length - 1].innerHTML}</div>
          <p class="small muted">${left > 0 ? `${left} more hint${left === 1 ? "" : "s"} available.` : "That's the last hint for this exercise."} Hints are also added under the exercise.</p>
          <button type="button" class="btn btn-ghost btn-sm" data-c-go data-scroll-ex>Go to the exercise</button>
          ${source(`From the exercise “${l.exercise.title}”.`)}`;
      },
      after: (content, { close }) => {
        content.querySelector("[data-scroll-ex]")?.addEventListener("click", () => {
          close({ focus: false });
          exEl.scrollIntoView({ block: "start" });
          exEl.querySelector("textarea, input, button")?.focus({ preventScroll: true });
        });
      },
    });
  }

  // Quick check: a knowledge-check question from the previous lesson (spaced review), else this one.
  const reviewFrom = prevLesson?.check?.length ? prevLesson : l;
  if (reviewFrom.check?.length) {
    actions.push({
      id: "quick",
      label: "Quick check",
      run: () => {
        const i = Math.floor(Math.random() * reviewFrom.check.length);
        const q = reviewFrom.check[i];
        return `${questionHtml(q, `qc-${reviewFrom.id}-${i}`, { mode: "check" })}${source(reviewFrom === l ? "A knowledge-check question from this lesson." : `Review: a knowledge-check question from “${reviewFrom.title}”.`)}`;
      },
      after: (content) => {
        if (content.dataset.qcWired) return;
        content.dataset.qcWired = "1";
        wireQuestions(content);
        content.addEventListener("click", (e) => {
          const btn = e.target.closest("[data-check]");
          if (!btn) return;
          const qel = btn.closest(".question");
          if (!qel?.dataset.qkey.startsWith("qc-")) return;
          const q = reviewFrom.check[Number(qel.dataset.qkey.split("-").pop())];
          const r = showFeedback(q, qel, readResponse(q, qel));
          if (r.answered) {
            btn.textContent = "Try again";
            onCheck?.(r, q);
          }
        });
      },
    });
  }

  actions.push({
    id: "next",
    label: "Next step",
    run: () => `<p>Up next: <strong>${esc(nextLabel)}</strong></p>
      <a class="btn btn-sm" href="${nextHref}" data-c-go>Go to it ${arrow}</a>
      <p class="small muted">Use “Complete lesson” at the end of the lesson to record your progress.</p>`,
  });
  return actions;
}

export function assessmentHelperActions({ course, module: m, isFinal, passMark, scored, total }) {
  const lessons = isFinal ? course.modules.flatMap((x) => x.lessons.map((l) => ({ l, m: x }))) : m.lessons.map((l) => ({ l, m }));
  return [
    {
      id: "how",
      label: "How this works",
      run: () => `<ul class="helper-list small">
        <li>${total} questions; ${scored} are scored automatically. You need ${Math.round(passMark * 100)}% of the scored ones to pass.</li>
        <li>Answers aren't checked until you submit, then every question shows its explanation.</li>
        <li>You can retake it as many times as you like. Your best score is kept.</li></ul>
        <p class="small muted">The helper can't give hints during an assessment.</p>`,
    },
    {
      id: "review",
      label: "Review lessons",
      run: () => `<p class="small">${isFinal ? "The final covers every module:" : "This assessment covers:"}</p>
        <ul class="link-list small helper-links">${lessons.slice(0, 24).map(({ l }) => `<li><a href="#/learn/${course.id}/${l.id}" data-c-go>${esc(l.title)}</a></li>`).join("")}</ul>`,
    },
  ];
}

export function projectHelperActions({ course, store }) {
  return [
    {
      id: "cert",
      label: "Certificate status",
      run: () => {
        const cstate = store.course(course.id);
        const cert = certificateStatus(course, cstate);
        return courseFinished(course, cstate) || store.get().certificates[course.id]
          ? `<p>You've met every requirement.</p><a class="btn btn-sm" href="#/certificate/${course.id}" data-c-go>Get your certificate ${arrow}</a>`
          : `<p class="small">Still to do:</p><ul class="helper-list small">${cert.missing.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
      },
    },
  ];
}

/**
 * Home / dashboard companion: greets once per session (wave for returning
 * learners, a peek-in hello for new ones) and offers a real "next step".
 */
export function mountWelcomeCompanion(store) {
  const state = store.get();
  const current = Object.entries(state.courses)
    .map(([id, c]) => ({ entry: CATALOG_BY_ID.get(id), c }))
    .filter((x) => x.entry?.status === "published" && !x.c.completedAt)
    .sort((a, b) => (b.c.lastAt || 0) - (a.c.lastAt || 0))[0];
  let resume = null;
  if (current) {
    const lid = resumeLesson(current.entry, current.c);
    const lesson = current.entry.modules?.flatMap((m) => m.lessons).find((l) => l.id === lid);
    resume = { href: `#/learn/${current.entry.id}/${lid}`, course: current.entry.title, lesson: lesson?.title || "" };
  }
  const companion = mountCompanion({
    store,
    title: "Study helper",
    actions: [
      {
        id: "next",
        label: "Next step",
        run: () =>
          resume
            ? `<p>Continue <strong>${esc(resume.course)}</strong>${resume.lesson ? `: ${esc(resume.lesson)}` : ""}.</p><a class="btn btn-sm" href="${resume.href}" data-c-go>Resume ${arrow}</a>`
            : `<p>You haven't started a course yet. Browse the catalogue or follow a pathway.</p><div class="actions"><a class="btn btn-sm" href="#/courses" data-c-go>Browse courses</a><a class="btn btn-ghost btn-sm" href="#/paths" data-c-go>Pathways</a></div>`,
      },
      { id: "profile", label: "My profile", run: () => `<p class="small">See your achievements, or change your photo, outfit and mascot settings.</p><a class="btn btn-sm" href="#/profile" data-c-go>Open profile ${arrow}</a>` },
    ],
  });
  if (shouldGreet(sessionStorageSafe())) companion.react("welcome", { returning: isReturning(state), name: state.profile.displayName.split(/\s+/)[0], resumeTitle: resume?.course });
  return () => companion.destroy();
}

function sessionStorageSafe() {
  try {
    return sessionStorage;
  } catch {
    return { getItem: () => "1", setItem() {} };
  }
}
