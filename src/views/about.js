/* About page and the shared not-found view. */
import { esc } from "../core/dom.js";
import { CATALOG, PUBLISHED } from "../data/loader.js";
import { breadcrumbs, arrow } from "../components/ui.js";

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
      <h2>What runs where</h2>
      <p>Everything runs in your browser. Code exercises execute in sandboxed Web Workers: Python via Pyodide and SQL via SQLite compiled to WebAssembly. No learner code runs on our servers. The Prompt Lab's analysis is a transparent local checklist, not an AI model.</p>
      <h2 id="certificates">Certificates</h2>
      <p>When you complete a course (every lesson, every assessment passed, all capstone milestones checked) you can issue a certificate with your chosen name, the completion date, the skills covered and a unique ID.</p>
      <p>Certificates are <strong>self-issued completion records</strong>. They are generated in your browser and include your self-reported project milestones, so they are not independently verified. DevFoundy Academy is not an accredited institution and is not affiliated with any university or professional body. <a href="#/verify">Read how verification works</a>.</p>
      <h2>Privacy</h2>
      <p>There are no advertising or analytics trackers. Guest progress stays in your browser. The Python and SQL runtimes are downloaded from the jsDelivr CDN the first time you use them; your code never leaves your device. If accounts are enabled, signing in syncs your progress to a private record that only you can read. You can export or delete your data at any time from <a href="#/account">Account and data</a>.</p>
    </section>
    <aside class="card about-aside">
      <p class="label">DevFoundy</p>
      <h2>Part of the DevFoundy studio</h2>
      <p class="muted">DevFoundy builds software, websites and tools. The Academy shares its design language and its commitment to clear, careful work.</p>
      <a class="btn btn-outline" href="https://devfoundy.github.io/DevFoundy/">Visit DevFoundy ↗</a>
      <hr>
      <a class="btn" href="#/courses">Browse the catalogue ${arrow}</a>
    </aside>
  </div>
  <section id="support" class="section wrap" aria-labelledby="support-h" style="scroll-margin-top:calc(var(--header-h) + 1rem)">
    <div class="about-panel" style="border-top:5px solid var(--orange)">
      <div>
        <h2 id="support-h">Help keep learning <em>open.</em></h2>
        <p style="margin-top:1rem">I spend much of my free time building software and creating free educational resources because I believe everyone deserves access to useful technology and knowledge.</p>
        <p>As I keep learning and developing my skills, I want to build better tools, improve the Academy's infrastructure and create more practical courses. Your feedback and contributions help me do that.</p>
        <p><strong>— Kenta, Founder of DevFoundy</strong></p>
      </div>
      <div>
        <h3>Support the community</h3>
        <p class="muted">You can help the Academy grow by sharing it with others, suggesting improvements and contributing to its source code.</p>
        <div class="actions"><a class="btn" href="https://github.com/DevFoundy/academy" target="_blank" rel="noopener noreferrer">Explore on GitHub ↗</a><a class="btn btn-outline" href="https://github.com/DevFoundy/academy/issues" target="_blank" rel="noopener noreferrer">Share feedback ↗</a></div>
        <p style="margin-top:1rem"><a class="text-link" href="#/courses">Explore our free courses ${arrow}</a></p>
      </div>
    </div>
  </section>`;
}

export function notFound({ main, path = "", message }) {
  main.innerHTML = `<div class="wrap page-head"><div class="empty">
    <p class="label">404</p>
    <h1 style="font-size:var(--step-3)">${esc(message ? "Not available" : "We couldn't find that page")}</h1>
    <p class="muted">${esc(message || `There's nothing at “${path}”. The link may be old or mistyped.`)}</p>
    <div class="actions" style="justify-content:center"><a class="btn" href="#/courses">Browse courses</a><a class="btn btn-outline" href="#/">Go home</a></div>
  </div></div>`;
}
