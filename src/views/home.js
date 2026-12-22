/* Home page. */
import { $, esc } from "../core/dom.js";
import { PUBLISHED, CATALOG, CATALOG_BY_ID } from "../data/loader.js";
import { SCHOOLS } from "../data/schools.js";
import { PATHWAYS, PATHWAY_BY_ID } from "../data/pathways.js";
import { QUESTIONS, recommendStart } from "../data/start-guide.js";
import { RECOMMENDED_ORDER } from "../core/search.js";
import { courseCard, progressBar, arrow } from "../components/ui.js";
import { tryExerciseHtml, mountTryExercise } from "../components/try-exercise.js";
import { mountWelcomeCompanion } from "../components/study-helper.js";
import { courseProgress, resumeLesson, pathwayProgress } from "../core/progress.js";
import { pathAvailability } from "./paths.js";

/** Three pathways with different goals; the rest are one click away. */
const HOME_PATHWAYS = ["first-app", "software-developer", "understand-ai"];

/** Where the hero exercise leads: it uses JavaScript, and so does this course, from zero. */
const NEXT_COURSE = "programming-fundamentals";

/** Guide answers survive a re-render (for example when sign-in status settles). */
let guide = { answers: {}, asked: false };

function nextLesson() {
  const course = CATALOG_BY_ID.get(NEXT_COURSE);
  const lesson = course?.status === "published" ? course.modules[0]?.lessons[0] : null;
  return lesson
    ? { href: `#/learn/${course.id}/${lesson.id}`, title: lesson.title, course: course.title }
    : { href: "#/courses", title: "Choose a course", course: "the Academy" };
}

const guideForm = () => `
  <form class="guide" data-guide>
    ${QUESTIONS.map((q) => `<fieldset><legend>${esc(q.legend)}</legend><div class="guide-options">${q.options
      .map((o) => `<label class="guide-option"><input type="radio" name="${q.id}" value="${o.id}"${guide.answers[q.id] === o.id ? " checked" : ""} /><span>${esc(o.label)}</span></label>`)
      .join("")}</div></fieldset>`).join("")}
    <div class="actions"><button class="btn" type="submit">Suggest a course</button><a class="text-link" href="#/courses">Skip this and browse</a></div>
  </form>`;

function guideResult(state) {
  const completed = Object.entries(state.courses).filter(([, c]) => c.completedAt).map(([id]) => id);
  const { main, backup } = recommendStart(guide.answers, CATALOG, { completed });
  if (!main) return `<p>You have finished everything we would suggest here. <a class="text-link" href="#/courses">Browse all courses</a></p>`;
  const pick = (r, label, primary) => `
    <article class="guide-pick${primary ? " is-main" : ""}">
      <p class="label">${label}</p>
      <h3>${esc(r.course.title)}</h3>
      ${r.course.projectTitle ? `<p class="small"><strong>Final project:</strong> ${esc(r.course.projectTitle)}</p>` : ""}
      <ul class="plain-list">${r.reasons.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      ${r.missing.length ? `<p class="small">Begin with: ${r.missing.map((m) => `<a class="text-link" href="#/course/${m.id}">${esc(m.title)}</a>`).join(", ")}</p>` : ""}
      <a class="btn${primary ? "" : " btn-outline"}" href="#/course/${r.course.id}">See the course ${arrow}<span class="sr-only">: ${esc(r.course.title)}</span></a>
    </article>`;
  return `<h3 class="sr-only" tabindex="-1" data-guide-heading>Our suggestion</h3>${pick(main, "Start here", true)}${backup ? pick(backup, "Or try this", false) : ""}`;
}

export default function home({ main, store, setTitle, guest }) {
  setTitle(null);
  const state = store.get();
  const featured = RECOMMENDED_ORDER.map((id) => CATALOG_BY_ID.get(id)).filter((c) => c?.status === "published");
  const active = Object.entries(state.courses)
    .map(([id, c]) => ({ entry: CATALOG_BY_ID.get(id), c }))
    .filter((x) => x.entry && x.entry.status === "published" && !x.c.completedAt)
    .sort((a, b) => (b.c.lastAt || 0) - (a.c.lastAt || 0))
    .slice(0, 3);
  const totalHours = Math.round(PUBLISHED.reduce((s, c) => s + (c.hours || 0), 0));
  const lessonCount = PUBLISHED.reduce((s, c) => s + c.lessons, 0);

  main.innerHTML = `
  <section class="hero wrap">
    <div class="hero-copy">
      <p class="label"><span class="star" aria-hidden="true"></span>DevFoundy Academy · Free and open to everyone</p>
      <h1>Learn the technology. <em>Build the future.</em></h1>
      <p class="lead">Free, practical courses in AI, software, computer science and creative technology. Learn an idea, practise it in your browser, then build something with it.</p>
      <div class="actions">
        ${active.length ? `<a class="btn" href="#/learn/${active[0].entry.id}">Continue learning ${arrow}</a>` : `<button class="btn" type="button" data-try-start>Try a quick exercise ${arrow}</button>`}
        <a class="text-link" href="#/courses">Browse all ${PUBLISHED.length} courses</a>
      </div>
      <dl class="hero-facts">
        <div><dt>${PUBLISHED.length}</dt><dd>courses</dd></div>
        <div><dt>${lessonCount.toLocaleString("en")}</dt><dd>lessons</dd></div>
        <div><dt>${totalHours.toLocaleString("en")}</dt><dd>hours, estimated</dd></div>
      </dl>
    </div>
    ${tryExerciseHtml()}
  </section>

  <nav class="studio-band" aria-label="Courses by subject">
    <div class="band-inner">${SCHOOLS.map((s) => {
      const n = PUBLISHED.filter((c) => c.school === s.id).length;
      return `<a href="#/courses?school=${s.id}">${esc(s.short)} <span class="band-count">${n}<span class="sr-only"> course${n === 1 ? "" : "s"}</span></span></a>`;
    }).join("")}</div>
  </nav>

  ${
    active.length
      ? `<section class="section wrap" aria-labelledby="continue-h">
    <div class="section-head"><div><p class="label">Your learning</p><h2 id="continue-h">Continue learning<span class="dot">.</span></h2></div><a class="text-link" href="#/dashboard">Open dashboard</a></div>
    <div class="grid grid-3">${active
      .map(({ entry, c }) => {
        const p = courseProgress(entry, c);
        const next = resumeLesson(entry, c, { guest });
        const lessonTitle = entry.modules.flatMap((m) => m.lessons).find((l) => l.id === next)?.title || "";
        return `<article class="card continue-card"><h3>${esc(entry.title)}</h3><p class="muted small">Next: ${esc(lessonTitle)}</p><div class="row">${progressBar(p.lessonPercent, entry.title)}<span class="small">${p.lessonPercent}%</span></div><a class="btn btn-sm" href="#/learn/${entry.id}/${next}">Resume ${arrow}</a></article>`;
      })
      .join("")}</div>
  </section>`
      : ""
  }

  <section class="section wrap" id="start" aria-labelledby="start-h">
    <div class="section-head"><div><p class="label"><span class="star" aria-hidden="true"></span>Three quick questions</p><h2 id="start-h">Where should I start<span class="dot">?</span></h2></div><p>Answer as many as you like. You get one course, one backup and the reasons for both.</p></div>
    ${guideForm()}
    <div class="guide-result" data-guide-result></div>
  </section>

  <section class="section wrap" aria-labelledby="featured-h">
    <div class="section-head"><div><p class="label">Good first courses</p><h2 id="featured-h">What will you make<span class="dot">?</span></h2></div><p>Every course ends with a project you build yourself.</p></div>
    <div class="grid grid-3">${featured.map((c) => courseCard(c, state)).join("")}</div>
    <p class="section-more"><a class="text-link" href="#/courses">See all ${PUBLISHED.length} courses</a></p>
  </section>

  <section class="section wrap" aria-labelledby="paths-h">
    <div class="section-head"><div><p class="label">Structured routes</p><h2 id="paths-h">Learning pathways<span class="dot">.</span></h2></div><p>Follow a set of courses towards one clear goal.</p></div>
    <div class="path-list">${HOME_PATHWAYS.map((id) => PATHWAY_BY_ID.get(id)).filter(Boolean).map((p, i) => {
      const prog = pathwayProgress(p, CATALOG_BY_ID, state);
      return `<a class="path-row" href="#/paths/${p.id}"><span class="path-num" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span><span class="path-main"><strong>${esc(p.title)}</strong><span class="muted small">${esc(p.tagline)}</span></span><span class="path-meta small">${pathAvailability(prog)}${prog.done ? ` · ${prog.done} done` : ""}</span><span aria-hidden="true">→</span></a>`;
    }).join("")}</div>
    <p class="section-more"><a class="text-link" href="#/paths">See all ${PATHWAYS.length} pathways, including routes for teachers and course designers</a></p>
  </section>

  <section class="section wrap how" aria-labelledby="how-h">
    <div class="section-head"><div><p class="label">The method</p><h2 id="how-h">How learning works<span class="dot">.</span></h2></div><p>Understanding comes from doing, checking and explaining, not from watching.</p></div>
    <ol class="how-grid">
      <li><span class="how-num">01</span><h3>Learn the reasoning</h3><p>Lessons explain why things work, with worked examples and the common misconceptions corrected.</p></li>
      <li><span class="how-num">02</span><h3>Practise immediately</h3><p>Runnable code exercises, ordering and classification tasks, and interactive labs, all inside your browser.</p></li>
      <li><span class="how-num">03</span><h3>Check understanding</h3><p>Knowledge checks and module assessments explain why each answer is right or wrong. Retry whenever you like.</p></li>
      <li><span class="how-num">04</span><h3>Build something real</h3><p>Every course ends with a capstone project with requirements, milestones, test cases and a rubric.</p></li>
    </ol>
  </section>

  <section class="section wrap" aria-labelledby="about-h">
    <div class="about-panel">
      <div><p class="label"><span class="star" aria-hidden="true"></span>About DevFoundy</p><h2 id="about-h">An independent studio, teaching what it builds<span class="dot">.</span></h2></div>
      <div>
        <p>DevFoundy is an independent developer studio that builds software, websites and tools. The Academy is its free education project: courses written to be accurate, practical and honest about what they are.</p>
        <p class="muted">Every lab and the first module of every course are open without an account. Later modules, projects, final assessments and certificates need a free Google sign-in. <a class="text-link" href="#/about">Read about our approach</a></p>
        <div class="actions"><a class="btn btn-outline" href="https://devfoundy.devfoundy.workers.dev/">Visit DevFoundy ↗</a></div>
      </div>
    </div>
  </section>`;
  const exercise = mountTryExercise(main, { next: nextLesson() });
  $("[data-try-start]", main)?.addEventListener("click", () => {
    $("[data-try]", main).scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    exercise?.focus();
  });

  const form = $("[data-guide]", main);
  const result = $("[data-guide-result]", main);
  const showResult = () => (result.innerHTML = guide.asked ? guideResult(state) : "");
  form.addEventListener("change", () => (guide.answers = Object.fromEntries(new FormData(form))));
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    guide.asked = true;
    showResult();
    $("[data-guide-heading]", result)?.focus({ preventScroll: true });
    result.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });
  showResult();
  return mountWelcomeCompanion(store);
}
