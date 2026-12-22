/* The capstone project: brief, milestones, tests and rubric. */
import { $, esc, formatMinutes } from "../../core/dom.js";
import { certificateStatus } from "../../core/progress.js";
import { markdown, inline } from "../../core/markdown.js";
import { breadcrumbs, progressBar, arrow } from "../../components/ui.js";
import { mountCompanion } from "../../components/companion.js";
import { projectHelperActions } from "../../components/study-helper.js";
import { getCourse, shell, maybeCompleteCourse } from "./shell.js";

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
