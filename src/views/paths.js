/* Learning pathways: list and detail. */
import { esc, formatHours, icon } from "../core/dom.js";
import { CATALOG_BY_ID } from "../data/loader.js";
import { PATHWAYS, PATHWAY_BY_ID } from "../data/pathways.js";
import { pathwayProgress, pathwayAvailability } from "../core/progress.js";
import { breadcrumbs, progressBar, arrow, schoolChip, levelChip } from "../components/ui.js";
import { coverSvg } from "../data/covers.js";
import { AUDIENCES, audienceOfPathway } from "../core/search.js";

/** "4 courses ready" or "3 courses ready, 2 coming next". */
export function pathAvailability(prog) {
  const upcoming = prog.total - prog.available;
  return `${prog.available} course${prog.available === 1 ? "" : "s"} ready${upcoming ? `, ${upcoming} coming next` : ""}`;
}

export function pathList({ main, store }) {
  const state = store.get();
  const card = (p) => {
    const prog = pathwayProgress(p, CATALOG_BY_ID, state);
    const hours = prog.steps.reduce((s, x) => s + (x.published ? x.course?.hours || 0 : 0), 0);
    const avail = pathwayAvailability(prog);
    return `<article class="path-card card">
        <div class="path-strip">${prog.steps.filter((s) => s.published).slice(0, 6).map(({ course: c }) => `<span class="path-thumb" title="${esc(c.title)}">${coverSvg({ id: c.id, school: c.school })}</span>`).join("")}</div>
        <h3><a href="#/paths/${p.id}">${esc(p.title)}</a></h3>
        <p class="muted">${esc(p.tagline)}</p>
        <p class="small">${avail.partial ? `<span data-partial>${esc(avail.label)}</span>` : pathAvailability(prog)} · about ${Math.round(hours)} h</p>
        <div class="row small">${progressBar(prog.percent, `${p.title} progress`)}<span>${prog.percent}%</span></div>
      </article>`;
  };
  main.innerHTML = `
  <div class="wrap page-head">
    ${breadcrumbs([{ label: "Home", href: "#/" }, { label: "Pathways" }])}
    <p class="label" style="margin-top:1.2rem"><span class="star" aria-hidden="true"></span>Structured routes</p>
    <h1>Learning <em>pathways.</em></h1>
    <p class="lead">Each pathway is an ordered set of courses towards one clear goal. Courses still being written are listed separately, and your progress counts only the ones you can take.</p>
  </div>
  <div class="wrap">
    ${AUDIENCES.map((a) => `<section class="path-group" aria-labelledby="paths-${a.id}"><h2 id="paths-${a.id}">${esc(a.label)}</h2><div class="grid grid-2">${PATHWAYS.filter((p) => audienceOfPathway(p, CATALOG_BY_ID) === a.id).map(card).join("")}</div></section>`).join("")}
  </div>`;
}

export function pathDetail({ main, params, store, setTitle }) {
  const p = PATHWAY_BY_ID.get(params.id);
  if (!p) return import("./about.js").then(({ notFound }) => notFound({ main, path: `/paths/${params.id}` }));
  setTitle(p.title);
  const state = store.get();
  const prog = pathwayProgress(p, CATALOG_BY_ID, state);
  const firstOpen = prog.steps.find((s) => s.published && !s.done);
  const ready = prog.steps.filter((s) => s.published);
  const upcoming = prog.steps.filter((s) => s.course && !s.published);
  const avail = pathwayAvailability(prog);
  main.innerHTML = `
  <div class="wrap page-head">
    ${breadcrumbs([{ label: "Home", href: "#/" }, { label: "Pathways", href: "#/paths" }, { label: p.title }])}
    <p class="label" style="margin-top:1.2rem">Pathway · ${pathAvailability(prog)}</p>
    <h1>${esc(p.title)}</h1>
    <p class="lead">${esc(p.tagline)}</p>
    ${avail.partial ? `<p><span class="badge badge-draft" data-partial>${esc(avail.label)}</span></p>` : ""}
    <p><strong>${avail.outcomeLabel}:</strong> ${esc(p.outcome)}</p>
    <div class="row" style="max-width:520px">${progressBar(prog.percent, "Pathway progress")}<span class="small">${prog.done}/${prog.available} published courses complete</span></div>
    ${firstOpen ? `<div class="actions" style="margin-top:1.2rem"><a class="btn btn-primary" href="#/course/${firstOpen.id}">${firstOpen.started ? "Continue with" : "Start with"} ${esc(firstOpen.course.title)} ${arrow}</a><a class="btn btn-outline" href="#/courses?path=${p.id}">See in catalogue</a></div>` : ""}
  </div>
  <div class="wrap">
    <ol class="path-steps">
      ${ready
        .map((s, i) => {
          const c = s.course;
          const status = s.done ? `<span class="badge badge-done">${icon.check} Completed</span>` : s.started ? `<span class="badge">${s.percent}% done</span>` : "";
          return `<li class="path-step${s.done ? " is-done" : ""}">
            <span class="step-num" aria-hidden="true">${s.done ? icon.check : String(i + 1).padStart(2, "0")}</span>
            <div class="step-body card-flat">
              <div class="chips">${schoolChip(c.school)}${levelChip(c.level)}${c.hours ? `<span class="chip">${formatHours(c.hours)}</span>` : ""}${status}</div>
              <h2><a href="#/course/${c.id}">${esc(c.title)}</a></h2>
              ${c.projectTitle ? `<p class="small"><strong>Final project:</strong> ${esc(c.projectTitle)}</p>` : ""}
              <p class="muted small">${esc(c.summary)}</p>
              ${s.started && !s.done ? `<div class="row small">${progressBar(s.percent, c.title)}</div>` : ""}
            </div>
          </li>`;
        })
        .join("")}
    </ol>
    ${
      upcoming.length
        ? `<section class="path-upcoming panel" aria-labelledby="upcoming-h"><h2 id="upcoming-h">Coming next</h2><p class="muted small">These courses are still being written. You can finish the pathway without them today, and read their planned outlines.</p><ul class="plain-list">${upcoming.map((s) => `<li><a href="#/course/${s.id}">${esc(s.course.title)}</a></li>`).join("")}</ul></section>`
        : ""
    }
  </div>`;
}
