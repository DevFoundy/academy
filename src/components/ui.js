/* Reusable view fragments (HTML strings; every dynamic value is escaped). */
import { esc, formatHours, icon } from "../core/dom.js";
import { SCHOOL_BY_ID, LEVEL_LABEL, SCHOOLS } from "../data/schools.js";
import { coverSvg } from "../data/covers.js";
import { courseProgress } from "../core/progress.js";
import { CATALOG } from "../data/loader.js";

/** Course code: the authored catalogue code (e.g. "DFA-0751") when present, else a stable short code like "B·05" — school letter + position within the school. */
export function courseCode(entry) {
  if (entry.code) return entry.code; // catalogue code from the course map, e.g. "DFA-0751"
  const s = SCHOOL_BY_ID.get(entry.school);
  const inSchool = CATALOG.filter((c) => c.school === entry.school);
  const i = inSchool.findIndex((c) => c.id === entry.id);
  return `${s ? s.letter : "?"}·${String(i + 1).padStart(2, "0")}`;
}

export const schoolChip = (id) => {
  const s = SCHOOL_BY_ID.get(id);
  return s ? `<span class="chip"><span class="chip-swatch" style="background:${s.color}" aria-hidden="true"></span>${esc(s.short)}</span>` : "";
};
export const levelChip = (level) => `<span class="chip">${esc(LEVEL_LABEL[level] || level)}</span>`;
export const statusBadge = (status) =>
  status === "published" ? "" : `<span class="badge badge-draft" title="This course is being written. Its syllabus is shown, but lessons are not available yet.">In development</span>`;

export function progressBar(percent, label) {
  const p = Math.max(0, Math.min(100, Math.round(percent || 0)));
  return `<div class="progress${p === 100 ? " is-complete" : ""}" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p}" aria-label="${esc(label || "Progress")}" style="--value:${p}%"><span></span></div>`;
}

export function courseCard(entry, state, { headingLevel = 3 } = {}) {
  const cstate = state?.courses?.[entry.id];
  const prog = entry.status === "published" && cstate ? courseProgress(entry, cstate) : null;
  const h = `h${headingLevel}`;
  const href = `#/course/${entry.id}`;
  const foot =
    entry.status !== "published"
      ? `<span>Read the planned outline</span>`
      : prog && prog.started
        ? `${progressBar(prog.lessonPercent, `${entry.title} progress`)}<span>${cstate.completedAt ? "Completed" : `${prog.lessonPercent}%`}</span>`
        : `<span>${entry.lessons} lessons</span><span aria-hidden="true">·</span><span>${formatHours(entry.hours)}</span>`;
  // Lead with what the learner makes. Drafts lead with their title, because nothing can be made yet.
  const project = entry.projectTitle;
  const heading =
    project && entry.status === "published"
      ? `<span class="card-project"><span class="card-kicker">Final project<span class="sr-only">: </span></span>${esc(project)}</span><span class="sr-only">. Course: </span><span class="card-course">${esc(entry.title)}</span>`
      : `<span class="card-project">${esc(entry.title)}</span>`;
  const coverLabel = entry.status === "published" && entry.hours ? formatHours(entry.hours) : LEVEL_LABEL[entry.level] || "";
  return `<article class="course-card${entry.status !== "published" ? " is-draft" : ""}">
    <div class="cover">${coverSvg({ id: entry.id, school: entry.school, title: entry.title, label: coverLabel })}</div>
    <div class="body">
      <div class="meta"><span>${esc(SCHOOL_BY_ID.get(entry.school)?.short || "")}</span><span aria-hidden="true">·</span><span>${esc(LEVEL_LABEL[entry.level] || "")}</span>${statusBadge(entry.status)}</div>
      <${h}><a href="${href}">${heading}</a></${h}>
      <p class="card-summary">${esc(entry.summary)}</p>
      ${project && entry.status !== "published" ? `<p class="card-planned"><strong>Planned project:</strong> ${esc(project)}</p>` : ""}
      <div class="foot">${foot}</div>
    </div>
  </article>`;
}

export function breadcrumbs(items) {
  return `<nav class="breadcrumbs" aria-label="Breadcrumb"><ol>${items
    .map((it, i) => (i === items.length - 1 ? `<li><span aria-current="page">${esc(it.label)}</span></li>` : `<li><a href="${esc(it.href)}">${esc(it.label)}</a></li>`))
    .join("")}</ol></nav>`;
}

export function schoolOptions(selected) {
  return SCHOOLS.map((s) => `<option value="${s.id}"${selected === s.id ? " selected" : ""}>${esc(s.name)}</option>`).join("");
}

export const emptyState = (title, body, actions = "") => `<div class="empty"><h3>${esc(title)}</h3><p class="muted">${esc(body)}</p>${actions ? `<div class="actions" style="justify-content:center">${actions}</div>` : ""}</div>`;

export const arrow = `<span class="arrow" aria-hidden="true">→</span>`;
export { icon };
