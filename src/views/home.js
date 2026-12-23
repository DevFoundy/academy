/* Home page. New visitors get the exercise first; learners get their next lesson first. */
import { $, esc, formatHours, plural } from "../core/dom.js";
import { PUBLISHED, CATALOG, CATALOG_BY_ID } from "../data/loader.js";
import { SCHOOLS } from "../data/schools.js";
import { PATHWAYS, PATHWAY_BY_ID } from "../data/pathways.js";
import { QUESTIONS, recommendStart } from "../data/start-guide.js";
import { coverSvg } from "../data/covers.js";
import { RECOMMENDED_ORDER } from "../core/search.js";
import { arrow } from "../components/ui.js";
import { bloom } from "../components/bloom.js";
import { tryExerciseHtml, mountTryExercise } from "../components/try-exercise.js";
import { mountWelcomeCompanion } from "../components/study-helper.js";
import { courseProgress, findLesson, lessonNeighbours, pathwayProgress, recommendCourses, resumeLesson } from "../core/progress.js";
import { pathAvailability, routeLine, routeStops } from "./paths.js";

/** Three pathways with different goals; the rest are one click away. */
const HOME_PATHWAYS = ["first-app", "ai-engineer", "instructional-designer"];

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
      <p class="guide-label">${label}</p>
      <h3>${esc(r.course.title)}</h3>
      ${r.course.projectTitle ? `<p class="small"><strong>Final project:</strong> ${esc(r.course.projectTitle)}</p>` : ""}
      <ul class="plain-list">${r.reasons.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      ${r.missing.length ? `<p class="small">Begin with: ${r.missing.map((m) => `<a class="text-link" href="#/course/${m.id}">${esc(m.title)}</a>`).join(", ")}</p>` : ""}
      <a class="btn${primary ? "" : " btn-outline"}" href="#/course/${r.course.id}">See the course ${arrow}<span class="sr-only">: ${esc(r.course.title)}</span></a>
    </article>`;
  return `<h3 class="sr-only" tabindex="-1" data-guide-heading>Our suggestion</h3>${pick(main, "Start here", true)}${backup ? pick(backup, "Or try this", false) : ""}`;
}

const cover = (c) => coverSvg({ id: c.id, school: c.school });

const newVisitorHero = () => `
  <section class="hero">
    <div class="hero-copy">
      <h1>Learn by doing. Start with line 4.</h1>
      <p class="lead">${PUBLISHED.length} free courses in AI, software, security, design and teaching. In each one you read an idea, try it in the page, and finish by building something of your own.</p>
      <div class="actions"><a class="btn" href="#/courses">Browse the courses</a><a class="text-link" href="#/#start">Help me choose</a></div>
      <p class="hero-note">The first module of every course is open without an account.</p>
    </div>
    ${tryExerciseHtml()}
  </section>`;

/**
 * What a learner should open next, as { title, detail, href, action, percent, entry }.
 * With every lesson done, that is the course page, where assessments and the project are.
 */
export function nextStep(entry, cstate, { guest = false } = {}) {
  const p = courseProgress(entry, cstate);
  const base = { entry, percent: p.lessonPercent, progress: p };
  if (p.lessonsDone === p.lessonsTotal)
    return { ...base, title: `Finish ${entry.title}`, detail: "Every lesson is done. What is left is on the course page: assessments, then your project.", href: `#/course/${entry.id}`, action: "See what is left" };
  const id = resumeLesson(entry, cstate, { guest });
  const { position } = lessonNeighbours(entry, id);
  const revisiting = !!cstate.lessons?.[id]; // a guest who has done the whole open module
  return {
    ...base,
    title: findLesson(entry, id).lesson.title,
    detail: `Lesson ${position} of ${p.lessonsTotal} in ${entry.title}.${revisiting ? " Sign in to go on to the next module." : ""}`,
    href: `#/learn/${entry.id}/${id}`,
    action: `${revisiting ? "Reread" : p.lessonsDone ? "Resume" : "Start"} lesson ${position}`,
  };
}

function learnerHero(active, state, guest) {
  if (active.length) {
    const [first, ...others] = active.map(({ entry, c }) => nextStep(entry, c, { guest }));
    return `
  <section class="resume-up">
    <div class="resume-main">
      <div>
        <h1>${esc(first.title)}</h1>
        <p class="lead">${esc(first.detail)}</p>
        <div class="actions"><a class="btn btn-primary" href="${first.href}">${esc(first.action)} ${arrow}</a><a class="text-link" href="#/dashboard">My learning</a></div>
      </div>
      <div class="resume-bloom">${bloom({ percent: first.percent, size: 300 })}<p>${first.progress.lessonsDone} of ${plural(first.progress.lessonsTotal, "lesson")} finished</p></div>
    </div>
    ${others.length ? `<h2 class="resume-also">Also open</h2><ul class="resume-others">${others.map((o) => `<li>${bloom({ percent: o.percent, size: 44 })}<span><a href="${o.href}">${esc(o.title)}</a><span class="muted">${esc(o.entry.title)}, ${o.progress.lessonsDone} of ${o.progress.lessonsTotal} lessons</span></span></li>`).join("")}</ul>` : ""}
  </section>`;
  }
  const [next] = recommendCourses(CATALOG, state, 1);
  const finished = Object.values(state.courses).filter((c) => c.completedAt).length;
  return `
  <section class="resume-up">
    <div class="resume-main">
      <div>
        <h1>${next ? `Next, ${esc(next.title)}?` : "You have finished every course."}</h1>
        <p class="lead">${next ? `You have finished ${plural(finished, "course")}. This one follows on from what you know${next.projectTitle ? `, and you make: ${esc(next.projectTitle)}` : ""}.` : "Your projects, notes and certificates are in My learning."}</p>
        <div class="actions">${next ? `<a class="btn btn-primary" href="#/course/${next.id}">See the course ${arrow}</a><a class="text-link" href="#/courses">Browse the courses</a>` : `<a class="btn btn-primary" href="#/dashboard">My learning ${arrow}</a>`}</div>
      </div>
      <div class="resume-bloom">${next ? `<div class="resume-cover">${cover(next)}</div>` : bloom({ percent: 100, size: 300 })}</div>
    </div>
  </section>`;
}

/** The method and the progress figure are one story: how a course goes from an empty flower to a full one. */
const STAGES = [
  [0, "Open any course", "No account needed for the first module. Nothing is timed, and nothing is lost if you stop."],
  [3, "Read, try, check", "Each lesson explains one idea with a worked example, gives you something to do with it, then asks you about it and says why each answer is right or wrong."],
  [6, "Prove it to yourself", "Modules end with an assessment. Retry as often as you like. Optional review brings questions back later, so the answers stick."],
  [8, "Build something", "A full flower means every lesson is done. Pass the assessments and finish the project, and you can print a certificate of completion."],
];
const howItWorks = () => `
  <section class="grow" aria-labelledby="grow-h">
    <div class="wrap">
      <div class="grow-head"><h2 id="grow-h">Every course is a flower with eight petals</h2><p>Petals fill as you finish lessons. They never empty, however long you are away.</p></div>
      <ol class="grow-stages">${STAGES.map(([n, title, text]) => `<li>${bloom({ percent: (n / 8) * 100, size: 112, label: `${n} of 8 petals filled` })}<h3>${title}</h3><p>${text}</p></li>`).join("")}</ol>
    </div>
  </section>`;

function projects(state, returning) {
  const picks = RECOMMENDED_ORDER.map((id) => CATALOG_BY_ID.get(id)).filter((c) => c?.status === "published" && !state.courses[c.id]);
  const [lead, ...rest] = picks.length > 2 ? picks : RECOMMENDED_ORDER.map((id) => CATALOG_BY_ID.get(id)).filter((c) => c?.status === "published");
  if (!lead) return "";
  return `
  <section class="home-sec wrap" aria-labelledby="make-h">
    <h2 id="make-h">${returning ? "More things you could build" : "Things you could build first"}</h2>
    <div class="make">
      <a class="make-lead" href="#/course/${lead.id}"><span class="make-cover" aria-hidden="true">${cover(lead)}</span><strong>${esc(lead.projectTitle)}</strong><span>${esc(lead.title)}, ${formatHours(lead.hours)}</span></a>
      <ul class="make-list">${rest.map((c) => `<li><a href="#/course/${c.id}"><span class="make-cover" aria-hidden="true">${cover(c)}</span><span><strong>${esc(c.projectTitle)}</strong><span>${esc(c.title)}, ${formatHours(c.hours)}</span></span></a></li>`).join("")}</ul>
    </div>
    <nav class="home-subjects" aria-label="Courses by subject">${SCHOOLS.map((s) => {
      const n = PUBLISHED.filter((c) => c.school === s.id).length;
      return `<a href="#/courses?school=${s.id}"><span class="subject-swatch" style="background:${s.color}" aria-hidden="true"></span>${esc(s.short)} <span class="subject-count">${n}<span class="sr-only"> course${n === 1 ? "" : "s"}</span></span></a>`;
    }).join("")}</nav>
  </section>`;
}

const pathways = (state) => `
  <section class="home-sec wrap" aria-labelledby="paths-h">
    <div class="home-head"><h2 id="paths-h">Or follow a route</h2><p>Pathways put courses in the order that makes them easiest. <a class="text-link" href="#/paths">See all ${PATHWAYS.length}</a></p></div>
    <ul class="route-list">${HOME_PATHWAYS.map((id) => PATHWAY_BY_ID.get(id)).filter(Boolean).map((p) => {
      const prog = pathwayProgress(p, CATALOG_BY_ID, state);
      return `<li class="route-row"><div><h3><a href="#/paths/${p.id}">${esc(p.title)}</a></h3><p>${esc(p.tagline)}</p></div><div>${routeLine(routeStops(prog))}<p class="small muted">${pathAvailability(prog)}${prog.done ? `, ${prog.done} finished` : ""}</p></div></li>`;
    }).join("")}</ul>
  </section>`;

export default function home({ main, store, setTitle, guest }) {
  setTitle(null);
  const state = store.get();
  const known = Object.entries(state.courses)
    .map(([id, c]) => ({ entry: CATALOG_BY_ID.get(id), c }))
    .filter((x) => x.entry?.status === "published");
  const active = known
    .filter((x) => !x.c.completedAt)
    .sort((a, b) => (b.c.lastAt || 0) - (a.c.lastAt || 0))
    .slice(0, 3);
  const returning = known.length > 0;

  main.innerHTML = `
  <div class="wrap">${returning ? learnerHero(active, state, guest) : newVisitorHero()}</div>
  ${returning ? "" : howItWorks()}
  <section class="home-sec wrap start" id="start" aria-labelledby="start-h">
    <div class="start-head"><h2 id="start-h">${returning ? "Looking for something else?" : "Where should I start?"}</h2><p>Answer as many of these as you like. You get one course, one backup, and the reasons for both.</p></div>
    <div>
      ${guideForm()}
      <div class="guide-result" data-guide-result></div>
    </div>
  </section>
  ${projects(state, returning)}
  ${pathways(state)}
  ${returning ? howItWorks() : ""}
  <section class="home-sec wrap who" aria-labelledby="about-h">
    <img src="assets/mascot/outfit-student.svg" alt="" width="220" height="220" loading="lazy" />
    <div>
      <h2 id="about-h">Made by DevFoundy</h2>
      <p>DevFoundy is an independent developer studio that builds software, websites and tools. The Academy is its free education project. Courses are written with AI and checked by automated tests and AI review, not by a human expert in each subject, so lessons link to primary sources you can check.</p>
      <p>Every lab and the first module of every course are open to everyone. Later modules, projects, final assessments and certificates need a free Google sign-in, which also keeps your progress in step across devices.</p>
      <p><a class="text-link" href="#/about">How courses are made and checked</a></p>
    </div>
  </section>`;
  if (!returning) mountTryExercise(main, { next: nextLesson() });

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
