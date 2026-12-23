/* Reusable view fragments (HTML strings; every dynamic value is escaped). */
import { esc, formatHours, icon } from "../core/dom.js";
import { SCHOOL_BY_ID, LEVEL_LABEL } from "../data/schools.js";
import { coverSvg } from "../data/covers.js";
import { courseProgress } from "../core/progress.js";
import { bloom } from "./bloom.js";

export const schoolChip = (id) => {
  const s = SCHOOL_BY_ID.get(id);
  return s ? `<span class="chip"><span class="chip-swatch" style="background:${s.color}" aria-hidden="true"></span>${esc(s.short)}</span>` : "";
};
export const levelChip = (level) => `<span class="chip">${esc(LEVEL_LABEL[level] || level)}</span>`;

export function progressBar(percent, label) {
  const p = Math.max(0, Math.min(100, Math.round(percent || 0)));
  return `<div class="progress${p === 100 ? " is-complete" : ""}" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p}" aria-label="${esc(label || "Progress")}" style="--value:${p}%"><span></span></div>`;
}

export function courseCard(entry, state, { headingLevel = 3 } = {}) {
  const cstate = state?.courses?.[entry.id];
  const published = entry.status === "published";
  const prog = published && cstate ? courseProgress(entry, cstate) : null;
  const h = `h${headingLevel}`;
  const facts = [SCHOOL_BY_ID.get(entry.school)?.short, LEVEL_LABEL[entry.level]?.toLowerCase()].filter(Boolean).join(", ");
  const amount = !published ? "Outline only" : prog?.started ? (cstate.completedAt ? "Completed" : `${prog.lessonsDone} of ${prog.lessonsTotal} lessons`) : entry.hours ? formatHours(entry.hours) : `${entry.lessons} lessons`;
  const make = entry.projectTitle ? `<span>${published ? "You make:" : "Planned project:"}</span> ${esc(entry.projectTitle)}` : esc(entry.summary);
  return `<article class="course-card${published ? "" : " is-draft"}">
    <div class="cover" aria-hidden="true">${coverSvg({ id: entry.id, school: entry.school })}${prog?.started ? `<span class="card-bloom">${bloom({ percent: cstate.completedAt ? 100 : prog.lessonPercent, size: 40 })}</span>` : ""}</div>
    <div class="body">
      <${h}><a href="#/course/${entry.id}">${esc(entry.title)}</a></${h}>
      <p class="card-make">${make}</p>
      <div class="foot"><span>${esc(facts)}</span><span class="card-amount">${amount}</span></div>
    </div>
  </article>`;
}

export function breadcrumbs(items) {
  return `<nav class="breadcrumbs" aria-label="Breadcrumb"><ol>${items
    .map((it, i) => (i === items.length - 1 ? `<li><span aria-current="page">${esc(it.label)}</span></li>` : `<li><a href="${esc(it.href)}">${esc(it.label)}</a></li>`))
    .join("")}</ol></nav>`;
}

export const emptyState = (title, body, actions = "") => `<div class="empty"><h3>${esc(title)}</h3><p class="muted">${esc(body)}</p>${actions ? `<div class="actions" style="justify-content:center">${actions}</div>` : ""}</div>`;

export const arrow = `<span class="arrow" aria-hidden="true">→</span>`;
export { icon };
