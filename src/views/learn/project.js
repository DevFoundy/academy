/* The capstone project: brief, milestones, tests and rubric. */
import { $, esc, icon, plural, formatMinutes } from "../../core/dom.js";
import { certificateStatus, courseFinished } from "../../core/progress.js";
import { markdown, inline } from "../../core/markdown.js";
import { breadcrumbs, arrow } from "../../components/ui.js";
import { mountCompanion } from "../../components/companion.js";
import { projectHelperActions } from "../../components/study-helper.js";
import { getCourse, shell, curriculum, isGuest, watchAccess, maybeCompleteCourse } from "./shell.js";

export async function project({ main, params, store, setTitle, navigate, isCurrent }) {
  const course = await getCourse(params.course, main, isCurrent);
  if (!course) return;
  const p = course.project;
  setTitle(`Capstone: ${p.title} · ${course.title}`);
  const total = p.milestones.length;
  const cstate = store.course(course.id);
  const isDone = (state, x) => !!state?.project?.milestones?.[x.id]?.done;
  const countDone = (state) => p.milestones.filter((x) => isDone(state, x)).length;
  const certHtml = (state) => {
    const cert = certificateStatus(course, state);
    return `<h2>Certificate</h2>${courseFinished(course, state) || store.get().certificates[course.id] ? `<p>You've met every completion requirement.</p><a class="btn btn-primary" href="#/certificate/${course.id}">${isGuest() ? "Sign in to claim your certificate" : "Get your certificate"} ${arrow}</a>` : `<p>What is still needed:</p><ul>${cert.missing.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`}`;
  };
  const centre = `
    <div class="lesson-head">
      ${breadcrumbs([{ label: course.title, href: `#/course/${course.id}` }, { label: "Capstone project" }])}
      <h1>${esc(p.title)}</h1>
      <p class="lead">The course's capstone project, about ${formatMinutes(p.estimatedMinutes)} of work in ${plural(total, "milestone")}.</p>
    </div>
    <div class="prose">${markdown(p.brief)}</div>
    <section><h2>What it must do</h2><ol class="req-list">${p.requirements.map((r) => `<li>${inline(r)}</li>`).join("")}</ol></section>
    <section aria-labelledby="ms-h">
      <div class="ms-top"><h2 id="ms-h">Milestones</h2><p class="muted" role="status" data-ms-count></p></div>
      <p class="small muted">The Academy can't see work you build elsewhere, so you are the judge: tick a milestone when your project meets every check under it.</p>
      <ol class="milestones">${p.milestones
        .map(
          (x, i) => `<li class="milestone" data-ms-row="${esc(x.id)}">
          <label class="ms-head"><input type="checkbox" data-ms="${esc(x.id)}" aria-describedby="ms-${i}-checks"${isDone(cstate, x) ? " checked" : ""}><span class="ms-tick" aria-hidden="true">${icon.check}</span><strong>${i + 1}. ${esc(x.title)}</strong></label>
          <div class="ms-body">${x.description ? `<div class="prose small">${markdown(x.description)}</div>` : ""}
          <ul class="ms-checks" id="ms-${i}-checks">${x.checks.map((c) => `<li>${inline(c)}</li>`).join("")}</ul></div>
        </li>`,
        )
        .join("")}</ol>
    </section>
    <section><h2>Test cases</h2><p class="small muted">Run each test against your finished project and write down what happened.</p>
      <div class="table-wrap" tabindex="0" role="region" aria-label="Test cases"><table><thead><tr><th scope="col" class="col-n">#</th><th scope="col">Test</th><th scope="col">Steps</th><th scope="col">Expected result</th></tr></thead><tbody>${p.testCases.map((t, i) => `<tr><td class="col-n">${i + 1}</td><td><strong>${inline(t.name)}</strong></td><td>${inline(t.steps)}</td><td>${inline(t.expected)}</td></tr>`).join("")}</tbody></table></div>
    </section>
    <section><h2>Judge your own work</h2>
      <div class="table-wrap" tabindex="0" role="region" aria-label="Rubric"><table class="rubric"><thead><tr><th scope="col">Criterion</th><th scope="col">Excellent</th><th scope="col">Proficient</th><th scope="col">Developing</th></tr></thead><tbody>${p.rubric.map((r) => `<tr><th scope="row">${inline(r.criterion)}</th><td>${inline(r.levels.excellent)}</td><td>${inline(r.levels.proficient)}</td><td>${inline(r.levels.developing)}</td></tr>`).join("")}</tbody></table></div>
    </section>
    ${p.stretch?.length ? `<section><h2>If you want to go further</h2><ul>${p.stretch.map((s) => `<li>${inline(s)}</li>`).join("")}</ul></section>` : ""}
    <section class="cert-status" data-cert>${certHtml(cstate)}</section>`;
  const learn = shell(main, course, cstate, "project", centre, null);
  const companion = mountCompanion({ store, title: "Project helper", actions: projectHelperActions({ course, store }) });

  /** Bring everything that depends on progress up to date, in place. */
  const paint = () => {
    const state = store.course(course.id);
    const done = countDone(state);
    p.milestones.forEach((x) => {
      const box = $(`[data-ms="${CSS.escape(x.id)}"]`, learn);
      box.checked = isDone(state, x);
      box.closest(".milestone").classList.toggle("is-done", box.checked);
    });
    $("[data-ms-count]", learn).textContent = done === total ? `All ${total} done` : `${done} of ${total} done`;
    $("[data-cert]", learn).innerHTML = certHtml(state);
    $("#learn-nav", learn).innerHTML = curriculum(course, state, "project");
  };
  learn.addEventListener("change", (e) => {
    const box = e.target.closest("[data-ms]");
    if (!box) return;
    store.setMilestone(course.id, box.dataset.ms, box.checked);
    const finished = maybeCompleteCourse(course, store);
    if (finished && isGuest()) return navigate(`#/certificate/${course.id}`); // the congratulations screen
    if (finished) companion.react("course-complete", { title: course.title });
    paint();
  });
  const stop = watchAccess(paint);
  paint();
  return () => {
    stop();
    companion.destroy();
  };
}
