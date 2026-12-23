/* Learning pathways: the list, and each pathway as a route of course stops. */
import { esc, formatHours, icon, plural } from "../core/dom.js";
import { CATALOG_BY_ID } from "../data/loader.js";
import { PATHWAYS, PATHWAY_BY_ID } from "../data/pathways.js";
import { SCHOOL_BY_ID, LEVEL_LABEL } from "../data/schools.js";
import { courseProgress, pathwayProgress, pathwayAvailability } from "../core/progress.js";
import { breadcrumbs, arrow } from "../components/ui.js";
import { bloom } from "../components/bloom.js";
import { coverSvg } from "../data/covers.js";
import { AUDIENCES, audienceOfPathway } from "../core/search.js";

/** "4 courses ready" or "3 courses ready, 2 coming next". */
export function pathAvailability(prog) {
  const upcoming = prog.total - prog.available;
  return `${prog.available} course${prog.available === 1 ? "" : "s"} ready${upcoming ? `, ${upcoming} coming next` : ""}`;
}

/**
 * Give every step of pathwayProgress() one state, in route order. Pure.
 * done | current (the course to carry on with) | next (the one after it, or
 * the first to start) | started (begun, but not the one to carry on with) |
 * later | upcoming (not published). `here` marks the one stop to act on.
 */
export function routeStops(prog) {
  const open = prog.steps.filter((s) => s.published && !s.done);
  const current = open.find((s) => s.started);
  const next = open.find((s) => s !== current && !s.started);
  const here = current || next;
  return prog.steps
    .filter((s) => s.course)
    .map((s, i) => ({
      ...s,
      number: i + 1,
      here: s === here,
      state: !s.published ? "upcoming" : s.done ? "done" : s === current ? "current" : s === next ? "next" : s.started ? "started" : "later",
    }));
}

const thumb = (c) => coverSvg({ id: c.id, school: c.school });
const pathHours = (prog) => Math.round(prog.steps.reduce((sum, s) => sum + (s.published ? s.course.hours || 0 : 0), 0));

/** The route in miniature. The same facts are in the text beside it. */
export const routeLine = (stops) => `<span class="route-line" aria-hidden="true">${stops.map((s) => `<span class="route-dot is-${s.state}">${thumb(s.course)}</span>`).join("")}</span>`;

export function pathList({ main, store }) {
  const state = store.get();
  const row = (p) => {
    const prog = pathwayProgress(p, CATALOG_BY_ID, state);
    const avail = pathwayAvailability(prog);
    const stops = routeStops(prog);
    const here = stops.find((s) => s.here);
    const begun = prog.steps.some((s) => s.started || s.done);
    return `<li class="route-row">
        <div>
          <h3><a href="#/paths/${p.id}">${esc(p.title)}</a></h3>
          <p>${esc(p.tagline)}</p>
        </div>
        <div>
          ${routeLine(stops)}
          <p class="small muted">${avail.partial ? `<span data-partial>${esc(avail.label)}</span>` : plural(prog.total, "course")}, about ${pathHours(prog)} hours${begun ? `. <strong>${prog.done} of ${prog.available} finished</strong>${here ? `, ${here.started ? "now on" : "next"} ${esc(here.course.title)}` : ""}` : ""}</p>
        </div>
      </li>`;
  };
  main.innerHTML = `
  <div class="wrap page-head">
    ${breadcrumbs([{ label: "Home", href: "#/" }, { label: "Pathways" }])}
    <h1>Pick a destination</h1>
    <p class="lead">A pathway is a set of courses in the order that makes them easiest, so nothing asks for something you have not met yet. Finished courses count on every pathway they belong to.</p>
  </div>
  <div class="wrap">
    ${AUDIENCES.map((a) => `<section class="path-group" aria-labelledby="paths-${a.id}"><h2 id="paths-${a.id}">${esc(a.label)}</h2><ul class="route-list">${PATHWAYS.filter((p) => audienceOfPathway(p, CATALOG_BY_ID) === a.id).map(row).join("")}</ul></section>`).join("")}
  </div>`;
}

const STATE_TEXT = { done: "Finished", current: "You are here", next: "Next", started: "Started", later: "", upcoming: "Not published yet" };

/** What a stop builds on. Prerequisites on the same route are named by their stop number. */
function buildsOn(stop, stops) {
  const needs = (stop.course.prerequisites || []).map((id) => {
    const at = stops.find((s) => s.id === id);
    const course = CATALOG_BY_ID.get(id);
    if (!course) return "";
    const done = at?.done;
    return `<li${done ? ' class="is-met"' : ""}>${done ? icon.check : ""}<a href="#/course/${id}">${at ? `<span class="need-stop">Stop ${at.number}</span> ` : ""}${esc(course.title)}</a>${done ? '<span class="sr-only"> (finished)</span>' : ""}</li>`;
  }).filter(Boolean);
  return needs.length ? `<div class="stop-needs"><span>Builds on</span><ul>${needs.join("")}</ul></div>` : `<p class="stop-needs"><span>No earlier course needed</span></p>`;
}

/** The line from one stop to the next. It bends, because stops sit alternately left and right. */
function connector(stop, percent) {
  const [from, to] = stop.number % 2 ? [32, 68] : [68, 32];
  const line = (cls, style = "") => `<svg class="${cls}" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"${style}><path d="M${from} 0C${from} 55 ${to} 45 ${to} 100" vector-effect="non-scaling-stroke"/></svg>`;
  return `${line(`stop-track${stop.published ? "" : " is-dashed"}`)}${percent ? line("stop-fill", ` style="clip-path:inset(0 -20% ${100 - percent}% -20%)"`) : ""}`;
}

function stopHtml(stop, stops, state) {
  const c = stop.course;
  const prog = courseProgress(c, state.courses?.[c.id]);
  const progress = stop.published && !stop.done && prog.started ? `${prog.lessonsDone} of ${prog.lessonsTotal} lessons` : "";
  const status = [STATE_TEXT[stop.state], progress].filter(Boolean).join(", ");
  const inside = c.modules?.length ? c.modules.map((m) => m.title) : c.outline || [];
  const facts = [SCHOOL_BY_ID.get(c.school)?.short, LEVEL_LABEL[c.level]?.toLowerCase(), c.lessons && stop.published ? plural(c.lessons, "lesson") : "", c.hours ? formatHours(c.hours) : ""].filter(Boolean);
  return `<li class="stop is-${stop.state}${stop.here ? " is-here" : ""}"${stop.here ? ' aria-current="step"' : ""}>
      <div class="stop-rail" aria-hidden="true">${connector(stop, stop.done ? 100 : prog.lessonPercent)}<span class="stop-node">${thumb(c)}</span><span class="stop-num">${stop.done ? icon.check : stop.number}</span></div>
      <div class="stop-body">
        ${status ? `<p class="stop-state">${esc(status)}</p>` : ""}
        <h2><span class="sr-only">Stop ${stop.number}: </span><a href="#/course/${c.id}">${esc(c.title)}</a></h2>
        ${c.projectTitle ? `<p class="stop-make"><span class="muted">${stop.published ? "You make:" : "Planned project:"}</span> ${esc(c.projectTitle)}</p>` : ""}
        ${buildsOn(stop, stops)}
        <details class="stop-more">
          <summary>${stop.published ? "What is inside" : "What is planned"}<span class="sr-only">: ${esc(c.title)}</span></summary>
          <p>${esc(c.summary)}</p>
          ${inside.length ? `<ol>${inside.map((t) => `<li>${esc(t)}</li>`).join("")}</ol>` : ""}
          <p class="small muted">${esc(facts.join(", "))}</p>
        </details>
      </div>
    </li>`;
}

export function pathDetail({ main, params, store, setTitle }) {
  const p = PATHWAY_BY_ID.get(params.id);
  if (!p) return import("./about.js").then(({ notFound }) => notFound({ main, path: `/paths/${params.id}` }));
  setTitle(p.title);
  const state = store.get();
  const prog = pathwayProgress(p, CATALOG_BY_ID, state);
  const avail = pathwayAvailability(prog);
  const stops = routeStops(prog);
  const here = stops.find((s) => s.here);
  const ready = stops.filter((s) => s.published);
  main.innerHTML = `
  <div class="wrap page-head path-head">
    <div>
      ${breadcrumbs([{ label: "Home", href: "#/" }, { label: "Pathways", href: "#/paths" }, { label: p.title }])}
      <h1>${esc(p.title)}</h1>
      <p class="lead">${esc(p.tagline)}</p>
      <p class="path-outcome"><strong>${avail.outcomeLabel}:</strong> ${esc(p.outcome)}</p>
      <div class="actions">${
        here
          ? `<a class="btn btn-primary" href="${here.started ? `#/learn/${here.id}` : `#/course/${here.id}`}">${here.started ? "Continue" : "Start with"} ${esc(here.course.title)} ${arrow}</a>`
          : `<a class="btn btn-primary" href="#/paths">Choose another pathway ${arrow}</a>`
      }<a class="text-link" href="#/courses?path=${p.id}">See these in the catalogue</a></div>
    </div>
    <div class="path-total">
      ${bloom({ percent: prog.percent, size: 168 })}
      <p><strong>${prog.done} of ${plural(prog.available, "course")} finished</strong><br />Petals fill with every lesson on the route. About ${pathHours(prog)} hours altogether.</p>
      ${avail.partial ? `<p><span class="badge badge-draft" data-partial>${esc(avail.label)}</span></p>` : ""}
    </div>
  </div>
  <div class="wrap">
    <ol class="route">${stops.map((s) => stopHtml(s, stops, state)).join("")}</ol>
    <div class="route-end${stops.length % 2 ? " is-right" : ""}">
      <span class="route-flag" aria-hidden="true">${bloom({ percent: here ? 0 : 100, size: 44 })}</span>
      <p><strong>${here ? "The end of the route." : "You have finished every course that is open on this route."}</strong> ${here ? "By here you have" : "You have"} built ${plural(ready.length, "project")} of your own.</p>
    </div>
  </div>`;
}
