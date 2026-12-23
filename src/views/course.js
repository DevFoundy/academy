/* Course page: what you'll make, then the course as a path you can walk, and what its certificate needs. */
import { $, $$, esc, formatHours, formatMinutes, plural, icon } from "../core/dom.js";
import { CATALOG_BY_ID, loadCourse } from "../data/loader.js";
import { SCHOOL_BY_ID, LEVEL_LABEL } from "../data/schools.js";
import { PATHWAYS } from "../data/pathways.js";
import { coverSvg } from "../data/covers.js";
import { courseProgress, guestCanOpen, noteCompletion } from "../core/progress.js";
import { nextStep, certificateCriteria, finalUnlocked } from "../core/roadmap.js";
import { courseStats, lessonMinutes, assessmentMinutes } from "../core/schema.js";
import { markdown } from "../core/markdown.js";
import { professionalNotice } from "../data/professional-notice.js";
import { bloom } from "../components/bloom.js";
import { breadcrumbs, schoolChip, levelChip, arrow, courseCard } from "../components/ui.js";

function prereqLinks(ids) {
  return ids
    .map((id) => {
      const c = CATALOG_BY_ID.get(id);
      return c ? `<li><a href="#/course/${c.id}">${esc(c.title)}</a>${c.status !== "published" ? ' <span class="muted small">(in development)</span>' : ""}</li>` : "";
    })
    .join("");
}

const noticeRow = (school) => {
  const notice = professionalNotice(school);
  return notice && `<div class="wrap">${notice}</div>`;
};

/** Plain words for guests: what is open now, and what sign-in adds. */
function guestNote(course) {
  const rest = course.modules.length - 1;
  const locked = [rest > 0 ? (rest === 1 ? "module 2" : `modules 2 to ${rest + 1}`) : "", "the capstone project", "the final assessment", "your certificate"].filter(Boolean);
  return `<p class="access-note"><strong>Module 1 is open: no account needed.</strong> Sign in with Google, free, for ${locked.slice(0, -1).join(", ")} and ${locked.at(-1)}.</p>`;
}

/* ------------------------------------------------------------- the path */

const STATE = {
  done: { word: "Done" },
  current: { word: "Next up" },
  open: { word: "" },
  signin: { word: "Needs sign-in", mark: icon.lock },
  locked: { word: "Locked", mark: icon.lock },
};

/** One page on the path: a lesson, an assessment, the capstone. The state is in words for screen readers and in the node's shape for everyone. */
function pathStep({ href, title, state, meta, word = STATE[state].word }) {
  const s = STATE[state];
  return `<li class="road-step is-${state}"><a href="${href}"${state === "current" ? ' aria-current="step"' : ""}>
    <span class="node" aria-hidden="true">${state === "done" ? icon.check : s.mark || ""}</span>
    <span class="road-step-title">${esc(title)}${word ? `<span class="${state === "done" ? "sr-only" : "road-word"}"> ${word}</span>` : ""}</span>
    <span class="road-step-meta">${meta}</span></a></li>`;
}

/** The whole course as nested lists: stops on a stem, each with its steps. */
function pathHtml(course, cstate, step, guest) {
  const has = (l) => !!cstate?.lessons?.[l.id];
  const here = step.needsSignIn ? "" : step.key;
  const modules = course.modules.map((m, mi) => {
    const a = cstate?.assessments?.[m.id];
    const canOpen = !guest || guestCanOpen(course, { kind: "assessment", id: m.id });
    const total = m.lessons.length + 1;
    const done = m.lessons.filter(has).length + (a?.passed ? 1 : 0);
    const minutes = m.lessons.reduce((t, l) => t + lessonMinutes(l), 0) + assessmentMinutes(m.assessment);
    const isHere = m.lessons.some((l) => l.id === here) || here === `assess:${m.id}`;
    const state = (id, finished) => (finished ? "done" : id === here ? "current" : canOpen ? "open" : "signin");
    const status = done === total ? "Done" : !canOpen ? "Needs sign-in" : done ? `${done} of ${total} done` : guest ? "Open now" : "";
    return `<li class="road-stop${done === total ? " is-done" : ""}${isHere ? " is-here" : ""}"><details${isHere || (!here && mi === 0) ? " open" : ""}>
      <summary>${bloom({ percent: (done / total) * 100, size: 56 })}<span class="road-head"><strong>${mi + 1}. ${esc(m.title)}</strong><span class="road-sum">${esc(m.summary)}</span><span class="road-meta">${status ? `<b>${status}</b> · ` : ""}${plural(m.lessons.length, "lesson")} and an assessment · ${formatMinutes(minutes)}</span></span><span class="road-caret" aria-hidden="true">${icon.down}</span></summary>
      <ol class="road-steps">
        ${m.lessons.map((l) => pathStep({ href: `#/learn/${course.id}/${l.id}`, title: l.title, state: state(l.id, has(l)), word: !cstate && l.id === here ? "Start here" : undefined, meta: `${lessonMinutes(l)} min${l.exercise ? ", with practice" : ""}` })).join("")}
        ${pathStep({ href: `#/learn/${course.id}/assessment/${m.id}`, title: "Module assessment", state: state(`assess:${m.id}`, a?.passed), meta: `${m.assessment.questions.length} questions${a ? `, your best ${a.best}%` : ""}` })}
      </ol></details></li>`;
  });
  const end = (o) => `<li class="road-stop road-end is-${o.state}${o.state === "current" ? " is-here" : ""}"><a href="${o.href}"${o.state === "current" ? ' aria-current="step"' : ""}>${o.figure}<span class="road-head"><strong>${esc(o.title)}</strong><span class="road-sum">${esc(o.text)}</span><span class="road-meta">${STATE[o.state].word ? `<b>${STATE[o.state].word}</b> · ` : ""}${o.meta}</span></span></a></li>`;
  const node = (state) => `<span class="node node-lg" aria-hidden="true">${state === "done" ? icon.check : STATE[state].mark || ""}</span>`;
  const ms = course.project.milestones;
  const msDone = ms.filter((m) => cstate?.project?.milestones?.[m.id]?.done).length;
  const final = cstate?.assessments?.final;
  const earned = step.key === "certificate";
  const projectState = msDone === ms.length ? "done" : guest ? "signin" : here === "project" ? "current" : "open";
  const finalState = final?.passed ? "done" : guest ? "signin" : !finalUnlocked(course, cstate) ? "locked" : here === "assess:final" ? "current" : "open";
  const certState = earned ? "done" : guest ? "signin" : "locked";
  return `<ol class="road">
    ${modules.join("")}
    ${end({ state: projectState, href: `#/learn/${course.id}/project`, figure: bloom({ percent: (msDone / ms.length) * 100, size: 56 }), title: `Capstone: ${course.project.title}`, text: "Build it yourself, one milestone at a time, and check it against the rubric.", meta: `${msDone ? `${msDone} of ` : ""}${plural(ms.length, "milestone")} · ${formatMinutes(course.project.estimatedMinutes)}` })}
    ${end({ state: finalState, href: `#/learn/${course.id}/assessment/final`, figure: node(finalState), title: "Final assessment", text: "Questions from every module. It opens when you have passed all the module assessments.", meta: `${course.final.questions.length} questions${final ? `, your best ${esc(final.best)}%` : ""} · ${formatMinutes(assessmentMinutes(course.final))}` })}
    ${end({ state: certState, href: `#/certificate/${course.id}`, figure: node(certState), title: "Certificate", text: "Issued when every requirement is met.", meta: earned ? "Ready to view" : "See what it needs below" })}
  </ol>`;
}

/* ------------------------------------------------------ the certificate */

function certificateHtml(course, cstate, guest, certified) {
  const rows = certificateCriteria(course, cstate);
  const earned = certified || rows.every((r) => r.met);
  const left = rows.filter((r) => !r.met).length;
  return `<section class="cert-needs" id="certificate" aria-labelledby="cert-h">
    <h2 id="cert-h">What the certificate needs</h2>
    <p>${
      earned
        ? `You have earned it. <a class="text-link" href="#/certificate/${course.id}">View your certificate</a>`
        : `All four of these${guest ? ", signed in to a free account" : ""}. ${left < rows.length ? `You have met ${rows.length - left}.` : ""}`
    }</p>
    <ul class="needs">${rows
      .map(
        (r) => `<li class="need${r.met ? " is-met" : ""}"><span class="node" aria-hidden="true">${r.met ? icon.check : ""}</span><div><h3>${esc(r.title)}<span class="need-count">${r.met ? "Done" : `${r.done} of ${r.total}`}</span></h3><p>${esc(r.detail)}</p>${
          !r.met && r.done && r.todo.length ? `<p class="need-todo">Still to pass: ${r.todo.map((t) => `<a href="${t.href}">${esc(t.title)}</a>${t.best === null ? "" : ` (best ${esc(t.best)}%)`}`).join(", ")}</p>` : ""
        }</div></li>`,
      )
      .join("")}</ul>
    <p class="small muted">It is a DevFoundy Academy completion record, not an accredited qualification. <a href="#/about#certificates">More about certificates</a></p>
  </section>`;
}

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
      <div class="notice warn" role="note"><p><strong>This course is being written.</strong> The planned syllabus below shows where it fits. Lessons, assessments and the certificate open when the full course is published.</p></div>
    </div>
    <div class="course-cover">${coverSvg({ id: entry.id, school: entry.school, title: entry.title, label: entry.hours ? formatHours(entry.hours) : LEVEL_LABEL[entry.level] })}</div>
  </div>
  ${noticeRow(entry.school)}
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

export default async function coursePage({ main, params, store, setTitle, guest, isCurrent = () => true }) {
  const entry = CATALOG_BY_ID.get(params.id);
  const state = store.get();
  if (!entry) {
    const { notFound } = await import("./about.js");
    return notFound({ main, path: `/course/${params.id}`, message: "We couldn't find that course. It may have been renamed." });
  }
  setTitle(entry.title);
  if (entry.status !== "published") return draftPage(entry, main, state);

  const course = await loadCourse(entry.id);
  if (!isCurrent()) return;
  noteCompletion(course, store);
  const cstate = store.get().courses[entry.id];
  const prog = courseProgress(course, cstate);
  const stats = courseStats(course);
  const step = nextStep(course, cstate, { guest, certified: !!store.get().certificates[course.id] });
  const s = SCHOOL_BY_ID.get(course.school);
  const paths = PATHWAYS.filter((p) => p.courses.includes(course.id));
  const lessonAhead = step.kind === "lesson" && !step.needsSignIn;

  main.innerHTML = `
  <div class="wrap page-head">
    ${breadcrumbs([{ label: "Courses", href: "#/courses" }, { label: s.short, href: `#/courses?school=${s.id}` }, { label: course.title }])}
  </div>
  <div class="wrap course-hero">
    <div>
      <h1>${esc(course.title)}</h1>
      <p class="lead">${esc(course.subtitle)}</p>
      <p class="course-line">${LEVEL_LABEL[course.level]} · about ${formatHours(stats.hours)} · ${plural(stats.modules, "module")}, ${plural(stats.lessons, "lesson")} · free</p>
      <div class="course-go">
        ${prog.started ? bloom({ percent: prog.percent, size: 84, label: `${prog.percent}% of the course done` }) : ""}
        <div>
          <a class="btn btn-primary btn-lg" href="${step.href}">${esc(step.label)} ${arrow}</a>
          <p class="course-next">${prog.started ? `<strong>${prog.percent}% done.</strong> ` : ""}${lessonAhead ? `${prog.started ? "Next" : "First"}: ${esc(step.title)}` : prog.complete || cstate?.completedAt ? "You have finished this course. Every page stays open for review." : guest ? "You have finished everything that is open without an account." : `${prog.lessonsDone} of ${prog.lessonsTotal} lessons done.`}</p>
        </div>
      </div>
    </div>
    <div class="course-cover">${coverSvg({ id: course.id, school: course.school, title: course.title, label: formatHours(entry.hours) })}</div>
  </div>
  ${noticeRow(course.school)}
  <div class="course-make">
    <div class="wrap">
      <section aria-labelledby="make-h">
        <h2 id="make-h">You'll make</h2>
        <p class="make-title">${esc(course.project.title)}</p>
        <p>The capstone project, in ${plural(course.project.milestones.length, "milestone")}. You build it yourself, with what the modules teach.</p>
        <a class="text-link" href="#/learn/${course.id}/project">${guest ? "The brief opens when you sign in" : "Read the project brief"}</a>
      </section>
      <section aria-labelledby="obj-h">
        <h2 id="obj-h">You'll be able to</h2>
        <ul class="course-can">${course.objectives.map((o) => `<li>${esc(o)}</li>`).join("")}</ul>
      </section>
    </div>
  </div>

  <div class="wrap course-body">
    <div class="course-main">
      <section id="syllabus" aria-labelledby="syl-h">
        <div class="road-top"><h2 id="syl-h">The path</h2><button class="btn btn-ghost btn-sm" type="button" data-expand>Open all modules</button></div>
        ${guest ? guestNote(course) : ""}
        ${pathHtml(course, cstate, step, guest)}
      </section>
      ${certificateHtml(course, cstate, guest, !!store.get().certificates[course.id])}
    </div>

    <aside class="course-aside" aria-label="About this course">
      <section>
        <h2 class="aside-h">Before you start</h2>
        ${course.prerequisites.courses.length ? `<ul class="link-list">${prereqLinks(course.prerequisites.courses)}</ul>` : `<p>No earlier courses needed.</p>`}
        ${course.prerequisites.knowledge.length ? `<ul class="plain-list">${course.prerequisites.knowledge.map((k) => `<li>${esc(k)}</li>`).join("")}</ul>` : ""}
      </section>
      <section>
        <h2 class="aside-h">Who it's for</h2>
        <p>${esc(course.audience)}</p>
      </section>
      <section>
        <h2 class="aside-h">How you practise</h2>
        <p>${plural(stats.exercises, "exercise")} and ${plural(stats.questions, "question")}, each explained as soon as you answer.</p>
      </section>
      <section>
        <h2 class="aside-h">Skills</h2>
        <div class="chips">${course.skills.map((k) => `<span class="chip">${esc(k)}</span>`).join("")}</div>
      </section>
      ${paths.length ? `<section><h2 class="aside-h">Part of</h2><ul class="link-list">${paths.map((p) => `<li><a href="#/paths/${p.id}">${esc(p.title)}</a></li>`).join("")}</ul></section>` : ""}
      <section class="course-tags"><div class="chips">${schoolChip(course.school)}${course.track ? `<a class="chip" href="#/courses?track=${encodeURIComponent(course.track)}">Track: ${esc(course.track)}</a>` : ""}${levelChip(course.level)}</div><p class="small muted">Updated ${esc(course.updated)}</p></section>
    </aside>
  </div>

  <div class="wrap course-more">
    <section aria-labelledby="about-h">
      <h2 id="about-h">About this course</h2>
      <div class="prose">${markdown(course.description)}</div>
    </section>
    <section id="resources" aria-labelledby="res-h">
      <h2 id="res-h">Further reading</h2>
      <ul class="resource-list">${course.resources.map((r) => `<li><a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.title)} ↗</a>${r.note ? `<span class="muted small">${esc(r.note)}</span>` : ""}</li>`).join("")}</ul>
    </section>
    ${
      course.glossary?.length
        ? `<section aria-labelledby="glo-h"><h2 id="glo-h">Glossary</h2><details class="fold"><summary>${plural(course.glossary.length, "term")}</summary><dl class="glossary">${course.glossary.map((g) => `<div><dt>${esc(g.term)}</dt><dd>${esc(g.definition)}</dd></div>`).join("")}</dl></details></section>`
        : ""
    }
  </div>`;

  const folds = $$(".road details", main);
  const expand = $("[data-expand]", main);
  const paintExpand = () => (expand.textContent = folds.some((d) => !d.open) ? "Open all modules" : "Close all modules");
  expand.addEventListener("click", () => {
    const open = folds.some((d) => !d.open);
    folds.forEach((d) => (d.open = open));
    paintExpand();
  });
  folds.forEach((d) => d.addEventListener("toggle", paintExpand));
}
