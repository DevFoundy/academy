/* About page and the shared not-found view. */
import { esc } from "../core/dom.js";
import { CATALOG, PUBLISHED } from "../data/loader.js";
import { breadcrumbs, arrow } from "../components/ui.js";
import * as account from "../services/account.js";

export default function about({ main }) {
  const drafts = CATALOG.length - PUBLISHED.length;
  main.innerHTML = `
  <div class="wrap page-head">
    ${breadcrumbs([{ label: "Home", href: "#/" }, { label: "About" }])}
    <p class="label" style="margin-top:1.2rem"><span class="star" aria-hidden="true"></span>About the Academy</p>
    <h1>Technical knowledge should be <em>free and honest.</em></h1>
    <p class="lead">DevFoundy Academy is the free education project of DevFoundy, an independent developer studio. Our mission is to make technical knowledge accessible, practical, accurate and enjoyable, whatever your previous experience.</p>
  </div>
  <div class="wrap about-cols">
    <section class="prose">
      <h2>How courses are built</h2>
      <p>Every published course follows the same structure: a syllabus with prerequisites and objectives, lessons that explain the reasoning behind each idea, an interactive exercise in most lessons, knowledge checks, module assessments, a capstone project with a rubric, and a final assessment.</p>
      <p>Estimated hours are calculated from each course's actual content: words to read, code to study, questions, exercises and the project. They aren't marketing numbers.</p>
      <p>Today the Academy has <strong>${PUBLISHED.length} published courses</strong>. Another <strong>${drafts}</strong> are planned and listed as "in development". We show their outlines so you can see where the library is heading, but we never publish placeholder lessons.</p>
      ${
        account.isConfigured()
          ? `<h2 id="access">What you can use without an account</h2>
      <p>Everything you need to learn: every lab, and every published course from the first lesson to the capstone project and final assessment. Your progress is saved in this browser, and <a href="#/dashboard">My learning</a> shows it.</p>
      <p>Certificates need a free account, because each one is recorded in it. Signing in also lets your progress follow you between devices. Progress you've already made as a guest moves into your account when you sign in, so you never repeat a course to get its certificate.</p>`
          : ""
      }
      <h2>What runs where</h2>
      <p>Everything runs in your browser. Code exercises execute in sandboxed Web Workers: Python via Pyodide and SQL via SQLite compiled to WebAssembly. No learner code runs on our servers. The Prompt Lab's analysis is a transparent local checklist, not an AI model.</p>
      <h2 id="certificates">Certificates</h2>
      <p>When you complete a course (every lesson, every assessment passed, all capstone milestones checked) you can sign in and claim a certificate with your chosen name, the completion date, the skills covered and a unique ID.</p>
      <p>Certificates are <strong>completion records</strong> kept in your account. They rely on answers marked in your browser and on self-reported project milestones, so they are not independently verified. DevFoundy Academy is not an accredited institution and is not affiliated with any university or professional body. <a href="#/verify">Read how verification works</a>.</p>
      <h2>Privacy</h2>
      <p>There are no advertising or analytics trackers. Guest progress stays in your browser and is not uploaded. The Python and SQL runtimes are downloaded from the jsDelivr CDN the first time you use them; your code never leaves your device. ${account.isConfigured() ? "Signing in syncs your progress to a private record that only you can read." : ""} You can export or delete your data at any time from <a href="#/account">Account and data</a>.</p>
    </section>
    <aside class="card about-aside">
      <p class="label">DevFoundy</p>
      <h2>Part of the DevFoundy studio</h2>
      <p class="muted">DevFoundy builds software, websites and tools. The Academy shares its design language and its commitment to clear, careful work.</p>
      <a class="btn btn-outline" href="https://devfoundy.devfoundy.workers.dev/">Visit DevFoundy ↗</a>
      <hr>
      <a class="btn" href="#/courses">Browse the catalogue ${arrow}</a>
    </aside>
  </div>`;
}

export function notFound({ main, path = "", message }) {
  main.innerHTML = `<div class="wrap page-head"><div class="empty">
    <p class="label">404</p>
    <h1 style="font-size:var(--step-3)">${esc(message ? "Not available" : "We couldn't find that page")}</h1>
    <p class="muted">${esc(message || `There's nothing at “${path}”. The link may be old or mistyped.`)}</p>
    <div class="actions" style="justify-content:center"><a class="btn" href="#/courses">Browse courses</a><a class="btn btn-outline" href="#/">Go home</a></div>
  </div></div>`;
}
