/* About page and the shared not-found view. */
import { esc, icon } from "../core/dom.js";
import { CATALOG, PUBLISHED } from "../data/loader.js";
import { filterCatalog, sortResults } from "../core/search.js";
import { DEFAULT_GOAL, MAX_REST } from "../core/activity.js";
import { ABOUT_ANCHOR } from "../data/professional-notice.js";
import { INTERVALS } from "../core/review.js";
import { breadcrumbs, arrow } from "../components/ui.js";
import { bloom } from "../components/bloom.js";
import * as account from "../services/account.js";

const NUMBER = ["no", "one", "two", "three", "four", "five"];

export default function about({ main }) {
  const drafts = CATALOG.length - PUBLISHED.length;
  const accounts = account.isConfigured();
  const sections = [
    ["courses", "How courses are built", `
      <p>Every published course has the same parts: a syllabus with prerequisites and objectives, lessons that explain the reasoning behind each idea, exercises, knowledge checks, module assessments, a capstone project with a rubric, and a final assessment.</p>
      <p>Hours are worked out from each course's actual content: words to read, code to study, questions, exercises and the project.</p>
      <p>Courses are written with AI and checked by automated tests and AI review, not by human experts in each subject. If something looks wrong, trust the primary sources a lesson links to.</p>
      <p>There are <strong>${PUBLISHED.length} published courses</strong>.${drafts ? ` Another ${drafts} are listed as “in development” with their outlines only; we don't publish placeholder lessons.` : ""}</p>`],
    [ABOUT_ANCHOR, "Professional Development courses", `
      <p>DevFoundy Academy is an independent educational initiative created by a student developer who is still learning software engineering. Its founder is <strong>not currently a professional software engineer or an accredited career advisor</strong>.</p>
      <p>These courses share researched concepts, practical learning experiences and general guidance. They don't replace professional qualifications, industry experience or individual career advice.</p>`],
    ...(accounts
      ? [["access", "What's open without an account", `
      <p>Everything you need to learn: every lab, and every published course from the first lesson to the capstone and final assessment. Progress is saved in this browser and shown in <a href="#/dashboard">My learning</a>.</p>
      <p>Certificates need a free Google sign-in, because each one is recorded in an account. Signing in also lets your progress follow you between devices. Progress you've already made as a guest moves into your account, so you never repeat a course to get its certificate.</p>`]]
      : []),
    ["days", "Learning days", `
      <p>A day counts when you do something real: finish a lesson, answer a check or a review, or submit an assessment. Opening a page doesn't count.</p>
      <p>You choose a weekly goal, starting at ${NUMBER[DEFAULT_GOAL] || DEFAULT_GOAL} days. A run of days survives up to ${NUMBER[MAX_REST] || MAX_REST} rest days in a row, because rest is part of learning. Your total never goes down, and we don't send reminders.</p>`],
    ["review", "Review", `
      <p>Questions from lessons you've done come back after ${INTERVALS.slice(0, -1).join(", ")} and then ${INTERVALS.at(-1)} days, because recalling something just as it starts to fade is what makes it stick. A wrong answer brings a question back tomorrow and moves it back one step, not to the start.</p>
      <p>Review is optional. You can switch it off on the <a href="#/review">review page</a>, and it has no effect on certificates.</p>`],
    ["certificates", "Certificates", `
      <p>You can sign in and claim a certificate when a course is finished: every lesson marked complete, every module assessment and the final assessment passed, and every capstone milestone checked off. It shows your chosen name, the date, the topics and what you completed.</p>
      <p>It is a <strong>completion record, not a qualification</strong>. It is kept in your account and relies on answers marked in your browser. You check off the capstone milestones yourself, and nobody reviews them. DevFoundy Academy isn't an accredited institution and isn't affiliated with any university or professional body. <a href="#/verify">What checking a certificate can prove</a></p>`],
    ["runs", "What runs where", `
      <p>Everything runs in your browser. Python runs through Pyodide and SQL through SQLite, both compiled to WebAssembly, and JavaScript runs in a sandboxed worker. None of your code is sent to a server. The Prompt Lab's analysis is a local checklist you can read, not an AI model.</p>`],
    ["privacy", "Privacy", `
      <p>There are no advertising or analytics trackers. Guest progress stays in your browser. ${accounts ? "Signing in syncs it to a private record that only you can read. " : ""}The Python and SQL engines are downloaded from the jsDelivr CDN the first time you use them.</p>
      <p>You can export or delete everything at any time from <a href="#/account">Account and data</a>.</p>`],
  ];
  main.innerHTML = `
  <div class="wrap about-head">
    <div>
      ${breadcrumbs([{ label: "Home", href: "#/" }, { label: "About" }])}
      <h1>Technical knowledge should be free and honest</h1>
      <p class="lead">DevFoundy Academy is the free education project of DevFoundy, an independent developer studio. It teaches technology in a way that's practical, careful and open to anyone, whatever they've done before.</p>
      <div class="actions"><a class="btn btn-primary" href="#/courses">Browse the courses ${arrow}</a><a class="btn btn-ghost" href="https://devfoundy.devfoundy.workers.dev/">Visit the studio ${icon.external}</a></div>
    </div>
    ${bloom({ percent: 100, size: 260, className: "about-bloom" })}
  </div>
  <div class="wrap about-body">${sections.map(([id, title, body]) => `<section aria-labelledby="${id}"><h2 id="${id}">${title}</h2><div class="prose">${body}</div></section>`).join("")}</div>`;
}

/** Courses whose names look like the address that failed: "/course/pyton-basics" → Python courses. A word that matches nothing is tried again by its first letters. */
export function suggestFor(path, limit = 4) {
  const words = String(path).toLowerCase().split(/[^a-z0-9+#]+/).filter((w) => w.length > 1 && !["course", "courses", "learn", "lesson", "paths", "labs", "assessment", "project", "certificate", "the", "and", "for"].includes(w));
  const found = new Map();
  const search = (q) => sortResults(filterCatalog(PUBLISHED, { q }), "relevance", true).slice(0, 6);
  for (const w of words) {
    const hits = search(w);
    for (const c of hits.length || w.length < 4 ? hits : search(w.slice(0, 3))) found.set(c, (found.get(c) || 0) + 1);
  }
  return [...found].sort((a, b) => b[1] - a[1]).slice(0, limit).map(([c]) => c);
}

export function notFound({ main, path = "", message }) {
  const near = suggestFor(path);
  main.innerHTML = `<div class="wrap nf">
    ${bloom({ petals: [1, 1, 1, 0, 1, 1, 1, 1], size: 168 })}
    <div>
      <h1>${message ? "That isn't available" : "We couldn't find that page"}</h1>
      <p class="lead">${esc(message || "The link may be old, or the address may have a typing mistake. Nothing of yours is lost.")}</p>
      ${path ? `<p class="small muted nf-path">Address: ${esc(path)}</p>` : ""}
      <div class="actions"><button class="btn btn-primary" type="button" data-open-search>${icon.search} Search the Academy</button><a class="btn btn-outline" href="#/courses">Browse courses</a></div>
      ${near.length ? `<h2>Were you looking for one of these?</h2><ul class="link-list">${near.map((c) => `<li><a href="#/course/${esc(c.id)}">${esc(c.title)}</a></li>`).join("")}</ul>` : ""}
      <p class="small nf-more"><a href="#/dashboard">My learning</a><a href="#/paths">Pathways</a><a href="#/labs">Labs</a><a href="#/about">About</a></p>
    </div>
  </div>`;
}
