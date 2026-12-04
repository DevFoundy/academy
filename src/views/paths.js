/* Learning pathways: list and detail. */
import { esc, formatHours, icon } from "../core/dom.js";
import { CATALOG_BY_ID } from "../data/loader.js";
import { PATHWAYS, PATHWAY_BY_ID } from "../data/pathways.js";
import { pathwayProgress, courseProgress } from "../core/progress.js";
import { breadcrumbs, progressBar, arrow, schoolChip, levelChip } from "../components/ui.js";
import { coverSvg } from "../data/covers.js";

export function pathList({ main, store }) {
  const state = store.get();
  main.innerHTML = `
  <div class="wrap page-head">
    ${breadcrumbs([{ label: "Home", href: "#/" }, { label: "Pathways" }])}
    <p class="label" style="margin-top:1.2rem"><span class="star" aria-hidden="true"></span>Structured routes</p>
    <h1>Learning <em>pathways.</em></h1>
    <p class="lead">Each pathway is an ordered sequence of courses towards a concrete goal. Courses still in development appear as upcoming steps; your pathway progress counts the published ones.</p>
  </div>
  <div class="wrap grid grid-2">
    ${PATHWAYS.map((p) => {
      const prog = pathwayProgress(p, CATALOG_BY_ID, state);
      const hours = prog.steps.reduce((s, x) => s + (x.course?.hours || 0), 0);
      return `<article class="path-card card">
        <div class="path-strip">${p.courses.slice(0, 6).map((id) => {
          const c = CATALOG_BY_ID.get(id);
          return c ? `<span class="path-thumb${c.status === "published" ? "" : " is-draft"}" title="${esc(c.title)}">${coverSvg({ id: c.id, school: c.school })}</span>` : "";
        }).join("")}</div>
        <h2><a href="#/paths/${p.id}">${esc(p.title)}</a></h2>
        <p class="muted">${esc(p.tagline)}</p>
        <p class="small">${prog.total} courses · ${prog.available} available now · about ${Math.round(hours)} h published</p>
        <div class="row small">${progressBar(prog.percent, `${p.title} progress`)}<span>${prog.percent}%</span></div>
      </article>`;
    }).join("")}
  </div>`;
}

export function pathDetail({ main, params, store, setTitle }) {
  const p = PATHWAY_BY_ID.get(params.id);
  if (!p) return import("./about.js").then(({ notFound }) => notFound({ main, path: `/paths/${params.id}` }));
  setTitle(p.title);
  const state = store.get();
  const prog = pathwayProgress(p, CATALOG_BY_ID, state);
  const firstOpen = prog.steps.find((s) => s.published && !s.done);
  main.innerHTML = `
  <div class="wrap page-head">
    ${breadcrumbs([{ label: "Home", href: "#/" }, { label: "Pathways", href: "#/paths" }, { label: p.title }])}
    <p class="label" style="margin-top:1.2rem">Pathway · ${prog.total} courses</p>
    <h1>${esc(p.title)}</h1>
    <p class="lead">${esc(p.tagline)}</p>
    <p><strong>Outcome:</strong> ${esc(p.outcome)}</p>
    <div class="row" style="max-width:520px">${progressBar(prog.percent, "Pathway progress")}<span class="small">${prog.done}/${prog.available} published courses complete</span></div>
    ${firstOpen ? `<div class="actions" style="margin-top:1.2rem"><a class="btn btn-primary" href="#/course/${firstOpen.id}">${firstOpen.started ? "Continue with" : "Start with"} ${esc(firstOpen.course.title)} ${arrow}</a><a class="btn btn-outline" href="#/courses?path=${p.id}">See in catalogue</a></div>` : ""}
  </div>
  <div class="wrap">
    <ol class="path-steps">
      ${prog.steps
        .map((s, i) => {
          const c = s.course;
          if (!c) return "";
          const status = s.done ? `<span class="badge badge-done">${icon.check} Completed</span>` : !s.published ? `<span class="badge badge-draft">In development</span>` : s.started ? `<span class="badge">${s.percent}% done</span>` : "";
          return `<li class="path-step${s.done ? " is-done" : ""}${!s.published ? " is-draft" : ""}">
            <span class="step-num" aria-hidden="true">${s.done ? icon.check : String(i + 1).padStart(2, "0")}</span>
            <div class="step-body card-flat">
              <div class="chips">${schoolChip(c.school)}${levelChip(c.level)}${c.hours ? `<span class="chip">${formatHours(c.hours)}</span>` : ""}${status}</div>
              <h2><a href="#/course/${c.id}">${esc(c.title)}</a></h2>
              <p class="muted small">${esc(c.summary)}</p>
              ${s.published && s.started && !s.done ? `<div class="row small">${progressBar(s.percent, c.title)}</div>` : ""}
            </div>
          </li>`;
        })
        .join("")}
    </ol>
  </div>`;
}
