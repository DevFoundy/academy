/* Home page. */
import { esc, formatHours } from "../core/dom.js";
import { CATALOG, PUBLISHED, CATALOG_BY_ID } from "../data/loader.js";
import { SCHOOLS } from "../data/schools.js";
import { PATHWAYS } from "../data/pathways.js";
import { courseCard, progressBar, arrow, courseCode } from "../components/ui.js";
import { coverSvg } from "../data/covers.js";
import { mountWelcomeCompanion } from "../components/study-helper.js";
import { courseProgress, resumeLesson, pathwayProgress } from "../core/progress.js";

const FEATURED_ORDER = ["ai-assisted-development", "python-for-beginners", "intro-to-ai", "html-css-foundations", "databases-sql", "prompt-engineering-fundamentals", "javascript-fundamentals", "git-and-github"];

export default function home({ main, store, setTitle }) {
  setTitle(null);
  const state = store.get();
  const featured = [...FEATURED_ORDER.map((id) => CATALOG_BY_ID.get(id)).filter((c) => c && c.status === "published"), ...PUBLISHED.filter((c) => !FEATURED_ORDER.includes(c.id))].slice(0, 6);
  const active = Object.entries(state.courses)
    .map(([id, c]) => ({ entry: CATALOG_BY_ID.get(id), c }))
    .filter((x) => x.entry && x.entry.status === "published" && !x.c.completedAt)
    .sort((a, b) => (b.c.lastAt || 0) - (a.c.lastAt || 0))
    .slice(0, 3);
  const totalHours = Math.round(PUBLISHED.reduce((s, c) => s + (c.hours || 0), 0));
  const lessonCount = PUBLISHED.reduce((s, c) => s + c.lessons, 0);
  const byId = CATALOG_BY_ID;
  const hero = featured[0];

  main.innerHTML = `
  <section class="hero wrap">
    <div class="hero-copy">
      <p class="label"><span class="star" aria-hidden="true"></span>DevFoundy Academy · Free and open to everyone</p>
      <h1>Learn the technology. <em>Build the future.</em></h1>
      <p class="lead">Explore free, practical courses in artificial intelligence, software development, computer science, and creative technology. Learn concepts, practise skills, and build real projects.</p>
      <div class="actions">
        <a class="btn" href="#/courses"><span class="grid-symbol" aria-hidden="true"></span>Explore Courses</a>
        <a class="btn btn-outline" href="${active.length ? `#/learn/${active[0].entry.id}` : hero ? `#/course/${hero.id}` : "#/courses"}">${active.length ? "Continue learning" : "Start Learning"} ${arrow}</a>
      </div>
      <dl class="hero-facts">
        <div><dt>${PUBLISHED.length}</dt><dd>published courses</dd></div>
        <div><dt>${lessonCount}</dt><dd>lessons with exercises</dd></div>
        <div><dt>${totalHours} h</dt><dd>of learning, estimated from content</dd></div>
      </dl>
    </div>
    ${
      hero
        ? `<figure class="hero-print">
      <a href="#/course/${hero.id}" class="hero-print-link" aria-label="${esc(hero.title)}">${coverSvg({ id: hero.id, school: hero.school, title: hero.title, label: courseCode(hero) })}</a>
      <figcaption><span>Featured course</span><span>${esc(hero.title)}</span></figcaption>
    </figure>`
        : ""
    }
  </section>

  <div class="studio-band" aria-label="Schools">
    <div class="band-inner">${SCHOOLS.map((s, i) => `${i ? "<i aria-hidden=\"true\">✳</i>" : ""}<a href="#/courses?school=${s.id}">${esc(s.short)}</a>`).join("")}</div>
  </div>

  ${
    active.length
      ? `<section class="section wrap" aria-labelledby="continue-h">
    <div class="section-head"><div><p class="label">Your learning</p><h2 id="continue-h">Continue learning<span class="dot">.</span></h2></div><a class="text-link" href="#/dashboard">Open dashboard</a></div>
    <div class="grid grid-3">${active
      .map(({ entry, c }) => {
        const p = courseProgress(entry, c);
        const next = resumeLesson(entry, c);
        const lessonTitle = entry.modules.flatMap((m) => m.lessons).find((l) => l.id === next)?.title || "";
        return `<article class="card continue-card"><p class="label">${esc(courseCode(entry))}</p><h3>${esc(entry.title)}</h3><p class="muted small">Next: ${esc(lessonTitle)}</p><div class="row">${progressBar(p.lessonPercent, entry.title)}<span class="small">${p.lessonPercent}%</span></div><a class="btn btn-sm" href="#/learn/${entry.id}/${next}">Resume ${arrow}</a></article>`;
      })
      .join("")}</div>
  </section>`
      : ""
  }

  <section class="section wrap" aria-labelledby="featured-h">
    <div class="section-head"><div><p class="label"><span class="star" aria-hidden="true"></span>Published and complete</p><h2 id="featured-h">Featured courses<span class="dot">.</span></h2></div><p>Every published course has a full syllabus, exercises, assessments and a capstone project.</p></div>
    <div class="grid grid-3">${featured.map((c) => courseCard(c, state)).join("")}</div>
    <p style="margin-top:1.5rem"><a class="text-link" href="#/courses">See all ${CATALOG.length} courses, including ${CATALOG.length - PUBLISHED.length} in development</a></p>
  </section>

  <section class="section wrap" aria-labelledby="schools-h">
    <div class="section-head"><div><p class="label">${SCHOOLS.length} schools</p><h2 id="schools-h">Explore by subject<span class="dot">.</span></h2></div><p>The catalogue is organised into ${SCHOOLS.length} schools, from AI fundamentals to learning design.</p></div>
    <div class="school-grid">${SCHOOLS.map((s) => {
      const list = CATALOG.filter((c) => c.school === s.id);
      const pub = list.filter((c) => c.status === "published").length;
      return `<a class="school-card" href="#/courses?school=${s.id}">
        <div class="school-art">${coverSvg({ id: `school-${s.id}`, school: s.id })}</div>
        <div class="school-body"><p class="label">School ${s.letter}</p><h3>${esc(s.name)}</h3><p class="muted small">${esc(s.blurb)}</p><p class="small"><strong>${pub}</strong> published · ${list.length - pub} in development</p></div>
      </a>`;
    }).join("")}</div>
  </section>

  <section class="section wrap" aria-labelledby="paths-h">
    <div class="section-head"><div><p class="label">Structured routes</p><h2 id="paths-h">Learning pathways<span class="dot">.</span></h2></div><p>Follow a sequence of courses towards a concrete goal. Steps still in development are marked.</p></div>
    <div class="path-list">${PATHWAYS.map((p, i) => {
      const prog = pathwayProgress(p, byId, state);
      return `<a class="path-row" href="#/paths/${p.id}"><span class="path-num">${String(i + 1).padStart(2, "0")}</span><span class="path-main"><strong>${esc(p.title)}</strong><span class="muted small">${esc(p.tagline)}</span></span><span class="path-meta small">${prog.total} courses · ${prog.available} available${prog.done ? ` · ${prog.done} done` : ""}</span><span aria-hidden="true">→</span></a>`;
    }).join("")}</div>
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
        <p class="muted">The Academy is not an accredited institution. Courses are free, progress is private to you, and certificates are completion records. <a class="text-link" href="#/about">Read about our approach</a></p>
        <div class="actions"><a class="btn btn-outline" href="https://devfoundy.github.io/DevFoundy/">Visit DevFoundy ↗</a></div>
      </div>
    </div>
  </section>`;
  return mountWelcomeCompanion(store);
}
