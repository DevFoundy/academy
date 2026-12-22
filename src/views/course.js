/* Course detail page: overview, syllabus, prerequisites, project, resources, progress. */
import { esc, formatHours, formatMinutes, plural, icon } from "../core/dom.js";
import { CATALOG_BY_ID, loadCourse } from "../data/loader.js";
import { SCHOOL_BY_ID, LEVEL_LABEL } from "../data/schools.js";
import { PATHWAYS } from "../data/pathways.js";
import { coverSvg } from "../data/covers.js";
import { courseProgress, resumeLesson, certificateStatus, guestCanOpen } from "../core/progress.js";
import { courseStats, lessonMinutes } from "../core/schema.js";
import { markdown } from "../core/markdown.js";
import { breadcrumbs, progressBar, schoolChip, levelChip, arrow, courseCard } from "../components/ui.js";

function prereqLinks(ids) {
  return ids
    .map((id) => {
      const c = CATALOG_BY_ID.get(id);
      return c ? `<li><a href="#/course/${c.id}">${esc(c.title)}</a>${c.status !== "published" ? ' <span class="muted small">(in development)</span>' : ""}</li>` : "";
    })
    .join("");
}

/** Plain words for guests: what is open now, and what sign-in adds. */
function guestNote(course) {
  const rest = course.modules.length - 1;
  const locked = [rest > 0 ? (rest === 1 ? "module 2" : `modules 2 to ${rest + 1}`) : "", "the capstone project", "the final assessment", "your certificate"].filter(Boolean);
  return `<p class="access-note"><strong>Module 1 is open: no account needed.</strong> Sign in with Google, free, for ${locked.slice(0, -1).join(", ")} and ${locked.at(-1)}.</p>`;
}
const accessTag = (open) => `<span class="access-tag${open ? " is-open" : ""}">${open ? "Open now" : "Needs sign-in"}</span>`;

function draftPage(entry, main, state) {
  const s = SCHOOL_BY_ID.get(entry.school);
  const related = [...CATALOG_BY_ID.values()].filter((c) => c.school === entry.school && c.status === "published" && c.id !== entry.id).slice(0, 3);
  main.innerHTML = `
  <div class="wrap page-head">
    ${breadcrumbs([{ label: "Home", href: "#/" }, { label: "Courses", href: "#/courses" }, { label: s?.short || "", href: `#/courses?school=${entry.school}` }, { label: entry.title }])}
  </div>
  <div class="wrap course-hero">
    <div>
      <div class="chips">${schoolChip(entry.school)}${entry.track ? `<a class="chip" href="#/courses?track=${encodeURIComponent(entry.track)}">Track: ${esc(entry.track)}</a>` : ""}${levelChip(entry.level)}<span class="badge badge-draft">In development</span></div>
      <h1>${esc(entry.title)}</h1>
      <p class="lead">${esc(entry.summary)}</p>
      <div class="notice warn" role="note"><p><strong>This course is being written.</strong> Its planned syllabus is shown below so you can see where it fits. Lessons, assessments and certificates become available only once the full course is published — we don't release placeholder lessons.</p></div>
    </div>
    <div class="course-cover">${coverSvg({ id: entry.id, school: entry.school, title: entry.title, label: entry.hours ? formatHours(entry.hours) : LEVEL_LABEL[entry.level] })}</div>
  </div>
  <div class="wrap course-body">
    <section aria-labelledby="outline-h">
      <h2 id="outline-h">Planned syllabus</h2>
      <ol class="outline-list">${(entry.outline || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ol>
      ${entry.projectTitle ? `<h3>Planned project</h3><p>${esc(entry.projectTitle)}</p>` : ""}
      ${entry.prerequisites?.length ? `<h3>Recommended before this course</h3><ul class="link-list">${prereqLinks(entry.prerequisites)}</ul>` : ""}
    </section>
    ${related.length ? `<section aria-labelledby="rel-h"><h2 id="rel-h">Available now in ${esc(s?.name || "this school")}</h2><div class="grid grid-3">${related.map((c) => courseCard(c, state)).join("")}</div></section>` : ""}
  </div>`;
}

export default async function coursePage({ main, params, store, setTitle, guest }) {
  const entry = CATALOG_BY_ID.get(params.id);
  const state = store.get();
  if (!entry) {
    const { notFound } = await import("./about.js");
    return notFound({ main, path: `/course/${params.id}`, message: "We couldn't find that course. It may have been renamed." });
  }
  setTitle(entry.title);
  if (entry.status !== "published") return draftPage(entry, main, state);

  const course = await loadCourse(entry.id);
  const cstate = state.courses[entry.id];
  const prog = courseProgress(course, cstate);
  const stats = courseStats(course);
  const resume = resumeLesson(course, cstate, { guest });
  const cert = certificateStatus(course, cstate);
  const s = SCHOOL_BY_ID.get(course.school);
  const paths = PATHWAYS.filter((p) => p.courses.includes(course.id));
  const firstLesson = course.modules[0].lessons[0].id;
  const qTypes = new Set([...course.modules.flatMap((m) => m.assessment.questions.map((q) => q.type)), ...course.final.questions.map((q) => q.type)]);

  main.innerHTML = `
  <div class="wrap page-head">
    ${breadcrumbs([{ label: "Home", href: "#/" }, { label: "Courses", href: "#/courses" }, { label: s.short, href: `#/courses?school=${s.id}` }, { label: course.title }])}
  </div>
  <div class="wrap course-hero">
    <div>
      <div class="chips">${schoolChip(course.school)}${course.track ? `<a class="chip" href="#/courses?track=${encodeURIComponent(course.track)}">Track: ${esc(course.track)}</a>` : ""}${levelChip(course.level)}<span class="badge badge-published">Published</span><span class="chip">Updated ${esc(course.updated)}</span></div>
      <h1>${esc(course.title)}</h1>
      <p class="lead">${esc(course.subtitle)}</p>
      <div class="actions">
        <a class="btn btn-primary" href="#/learn/${course.id}/${prog.started ? resume : firstLesson}">${prog.complete ? "Review course" : prog.started ? "Continue learning" : "Start course"} ${arrow}</a>
        <a class="btn btn-outline" href="#syllabus" data-scroll="syllabus">View syllabus</a>
      </div>
      ${
        prog.started
          ? `<div class="course-progress card-flat"><div class="row"><strong>${prog.percent}% complete</strong><span class="spacer"></span><span class="muted small">${prog.lessonsDone}/${prog.lessonsTotal} lessons · ${prog.assessmentsPassed}/${prog.assessmentsTotal} assessments · ${prog.milestonesDone}/${prog.milestonesTotal} milestones</span></div>${progressBar(prog.percent, "Course progress")}${cert.eligible || cstate?.completedAt ? `<a class="text-link" href="#/certificate/${course.id}">View your certificate</a>` : ""}</div>`
          : ""
      }
    </div>
    <div class="course-cover">${coverSvg({ id: course.id, school: course.school, title: course.title, label: entry.hours ? formatHours(entry.hours) : LEVEL_LABEL[entry.level] })}</div>
  </div>

  <div class="wrap">
    <dl class="course-facts">
      <div><dt>Estimated time</dt><dd>${formatHours(stats.hours)}</dd></div>
      <div><dt>Structure</dt><dd>${plural(stats.modules, "module")} · ${plural(stats.lessons, "lesson")}</dd></div>
      <div><dt>Practice</dt><dd>${plural(stats.exercises, "exercise")} · ${plural(stats.questions, "question")}</dd></div>
      <div><dt>Capstone</dt><dd>${esc(course.project.title)}</dd></div>
    </dl>
  </div>

  <div class="wrap course-body">
    <div class="course-main">
      <section aria-labelledby="about-h">
        <h2 id="about-h">About this course</h2>
        <div class="prose">${markdown(course.description)}</div>
        <p class="muted small">For: ${esc(course.audience)}</p>
      </section>

      <section aria-labelledby="obj-h">
        <h2 id="obj-h">What you'll be able to do</h2>
        <ul class="check-list">${course.objectives.map((o) => `<li>${icon.check}<span>${esc(o)}</span></li>`).join("")}</ul>
      </section>

      <section id="syllabus" aria-labelledby="syl-h">
        <div class="row"><h2 id="syl-h">Syllabus</h2><span class="spacer"></span><button class="btn btn-ghost btn-sm" type="button" data-expand>Expand all</button></div>
        ${guest ? guestNote(course) : ""}
        <ol class="syllabus">
          ${course.modules
            .map((m, mi) => {
              const done = m.lessons.filter((l) => cstate?.lessons?.[l.id]).length;
              const a = cstate?.assessments?.[m.id];
              const open = guestCanOpen(course, { kind: "assessment", id: m.id });
              const mins = m.lessons.reduce((t, l) => t + lessonMinutes(l), 0);
              return `<li class="syl-module"><details${mi === 0 ? " open" : ""}>
                <summary><span class="syl-num">${String(mi + 1).padStart(2, "0")}</span><span class="syl-title"><strong>${esc(m.title)}</strong><span class="muted small">${esc(m.summary)}</span>${guest ? accessTag(open) : ""}</span><span class="syl-meta small">${done}/${m.lessons.length} · ${formatMinutes(mins)}</span></summary>
                <ol class="syl-lessons">
                  ${m.lessons
                    .map(
                      (l) => `<li><a href="#/learn/${course.id}/${l.id}"><span class="tick${cstate?.lessons?.[l.id] ? " is-done" : ""}" aria-hidden="true">${cstate?.lessons?.[l.id] ? icon.check : ""}</span><span>${esc(l.title)}${cstate?.lessons?.[l.id] ? '<span class="sr-only"> (completed)</span>' : ""}</span><span class="muted small">${lessonMinutes(l)} min${l.exercise ? " · exercise" : ""}</span></a></li>`,
                    )
                    .join("")}
                  <li><a href="#/learn/${course.id}/assessment/${m.id}"><span class="tick${a?.passed ? " is-done" : ""}" aria-hidden="true">${a?.passed ? icon.check : ""}</span><span>Module assessment${a ? ` <span class="muted small">— best ${a.best}%</span>` : ""}</span><span class="muted small">${m.assessment.questions.length} questions</span></a></li>
                </ol>
              </details></li>`;
            })
            .join("")}
          <li class="syl-module syl-end"><a href="#/learn/${course.id}/project"><span class="syl-num">P</span><span class="syl-title"><strong>Capstone: ${esc(course.project.title)}</strong><span class="muted small">${course.project.milestones.length} milestones · ${course.project.testCases.length} test cases · rubric-assessed</span>${guest ? accessTag(false) : ""}</span><span class="syl-meta small">${formatMinutes(course.project.estimatedMinutes)}</span></a></li>
          <li class="syl-module syl-end"><a href="#/learn/${course.id}/assessment/final"><span class="syl-num">F</span><span class="syl-title"><strong>Final assessment</strong><span class="muted small">${course.final.questions.length} questions · pass mark ${Math.round((course.final.passMark || 0.7) * 100)}%</span>${guest ? accessTag(false) : ""}</span><span class="syl-meta small">${cstate?.assessments?.final?.passed ? "Passed" : ""}</span></a></li>
        </ol>
      </section>

      <section aria-labelledby="proj-h">
        <h2 id="proj-h">Capstone project</h2>
        <div class="card-flat"><h3>${esc(course.project.title)}</h3><div class="prose">${markdown(course.project.brief)}</div><a class="text-link" href="#/learn/${course.id}/project">See requirements, milestones and rubric</a></div>
      </section>

      <section id="resources" aria-labelledby="res-h">
        <h2 id="res-h">Further reading</h2>
        <ul class="resource-list">${course.resources.map((r) => `<li><a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.title)} ↗</a>${r.note ? `<span class="muted small">${esc(r.note)}</span>` : ""}</li>`).join("")}</ul>
      </section>

      ${
        course.glossary?.length
          ? `<section aria-labelledby="glo-h"><h2 id="glo-h">Glossary</h2><dl class="glossary">${course.glossary.map((g) => `<div><dt>${esc(g.term)}</dt><dd>${esc(g.definition)}</dd></div>`).join("")}</dl></section>`
          : ""
      }
    </div>

    <aside class="course-aside" aria-label="Course details">
      <div class="card-flat">
        <h2 class="aside-h">Prerequisites</h2>
        ${course.prerequisites.courses.length ? `<ul class="link-list">${prereqLinks(course.prerequisites.courses)}</ul>` : `<p class="small">No earlier courses required.</p>`}
        ${course.prerequisites.knowledge.length ? `<ul class="small plain-list">${course.prerequisites.knowledge.map((k) => `<li>${esc(k)}</li>`).join("")}</ul>` : ""}
      </div>
      <div class="card-flat">
        <h2 class="aside-h">Skills you'll practise</h2>
        <div class="chips">${course.skills.map((k) => `<span class="chip">${esc(k)}</span>`).join("")}</div>
      </div>
      <div class="card-flat">
        <h2 class="aside-h">How you're assessed</h2>
        <ul class="small plain-list">
          <li>Knowledge checks in every lesson</li>
          <li>${course.modules.length} module assessments and a final, with explanations; unlimited retries</li>
          <li>${qTypes.size} question formats, including ${[...qTypes].slice(0, 3).join(", ")}</li>
          <li>A rubric-assessed capstone (self-checked)</li>
        </ul>
        <p class="small muted">Complete everything to receive a <a href="#/about#certificates">DevFoundy Academy certificate</a> — a completion record, not an accredited qualification.</p>
      </div>
      ${paths.length ? `<div class="card-flat"><h2 class="aside-h">Part of these pathways</h2><ul class="link-list">${paths.map((p) => `<li><a href="#/paths/${p.id}">${esc(p.title)}</a></li>`).join("")}</ul></div>` : ""}
    </aside>
  </div>`;

  main.querySelector("[data-expand]")?.addEventListener("click", (e) => {
    const all = [...main.querySelectorAll(".syllabus details")];
    const open = all.some((d) => !d.open);
    all.forEach((d) => (d.open = open));
    e.currentTarget.textContent = open ? "Collapse all" : "Expand all";
  });
  main.querySelector("[data-scroll]")?.addEventListener("click", (e) => {
    e.preventDefault();
    document.getElementById("syllabus").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });
}
