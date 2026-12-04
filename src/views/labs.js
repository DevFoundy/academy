/* Labs hub and lab pages (each lab module is lazy-loaded). */
import { esc } from "../core/dom.js";
import { LABS, LAB_BY_ID } from "../labs/registry.js";
import { breadcrumbs, arrow } from "../components/ui.js";

const LAB_ART = {
  code: `<svg viewBox="0 0 120 70" aria-hidden="true"><rect x="6" y="8" width="108" height="54" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M28 28l-8 7 8 7M52 28l8 7-8 7" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="68" y="26" width="34" height="4" fill="#fb633e"/><rect x="68" y="36" width="24" height="4" fill="currentColor"/></svg>`,
  prompt: `<svg viewBox="0 0 120 70" aria-hidden="true"><rect x="8" y="10" width="70" height="30" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 40l-4 10 12-10" fill="none" stroke="currentColor" stroke-width="2"/><rect x="44" y="34" width="68" height="26" rx="4" fill="#fb633e"/><rect x="16" y="20" width="44" height="4" fill="currentColor"/></svg>`,
  ai: `<svg viewBox="0 0 120 70" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20 18L60 35L100 18M20 35H100M20 52L60 35L100 52M20 18L60 52M20 52L60 18"/></g>${[18, 35, 52].map((y) => `<circle cx="20" cy="${y}" r="5" fill="var(--surface)" stroke="currentColor" stroke-width="2"/>`).join("")}<circle cx="60" cy="18" r="5" fill="var(--surface)" stroke="currentColor" stroke-width="2"/><circle cx="60" cy="35" r="6" fill="#fb633e" stroke="currentColor" stroke-width="2"/><circle cx="60" cy="52" r="5" fill="var(--surface)" stroke="currentColor" stroke-width="2"/>${[18, 35, 52].map((y) => `<circle cx="100" cy="${y}" r="5" fill="var(--surface)" stroke="currentColor" stroke-width="2"/>`).join("")}</svg>`,
  sql: `<svg viewBox="0 0 120 70" aria-hidden="true"><ellipse cx="38" cy="16" rx="24" ry="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M14 16v36c0 4 11 7 24 7s24-3 24-7V16M14 34c0 4 11 7 24 7s24-3 24-7" fill="none" stroke="currentColor" stroke-width="2"/><g fill="currentColor"><rect x="72" y="14" width="40" height="6"/><rect x="72" y="26" width="40" height="4" opacity=".5"/><rect x="72" y="36" width="40" height="4" fill="#fb633e"/><rect x="72" y="46" width="40" height="4" opacity=".5"/></g></svg>`,
  algorithms: `<svg viewBox="0 0 120 70" aria-hidden="true">${[30, 14, 44, 22, 52, 36, 10].map((h, i) => `<rect x="${12 + i * 14}" y="${62 - h}" width="10" height="${h}" fill="${i === 4 ? "#fb633e" : "currentColor"}"/>`).join("")}</svg>`,
  debug: `<svg viewBox="0 0 120 70" aria-hidden="true"><ellipse cx="60" cy="38" rx="14" ry="18" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M60 20v36M46 30l-12-6M46 40H32M46 50l-12 6M74 30l12-6M74 40h14M74 50l12 6" stroke="currentColor" stroke-width="2"/><circle cx="60" cy="16" r="6" fill="#fb633e"/></svg>`,
  architecture: `<svg viewBox="0 0 120 70" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="24" width="26" height="22" rx="3"/><rect x="47" y="24" width="26" height="22" rx="3"/><path d="M88 26c0-4 26-4 26 0v18c0 4-26 4-26 0z"/><path d="M32 35h15M73 35h15"/></g><circle cx="40" cy="35" r="3" fill="#fb633e"/></svg>`,
};

export function labIndex({ main }) {
  main.innerHTML = `
  <div class="wrap page-head">
    ${breadcrumbs([{ label: "Home", href: "#/" }, { label: "Labs" }])}
    <p class="label" style="margin-top:1.2rem"><span class="star" aria-hidden="true"></span>Practise by doing</p>
    <h1>Interactive <em>labs.</em></h1>
    <p class="lead">Hands-on environments that run entirely in your browser. Lessons link to them, and you can also use them on their own.</p>
  </div>
  <div class="wrap grid grid-3 lab-grid">
    ${LABS.map(
      (l) => `<a class="lab-card" href="#/labs/${l.id}"><div class="lab-art">${LAB_ART[l.id] || ""}</div><p class="label">${esc(l.kind)}</p><h2>${esc(l.title)}</h2><p class="muted small">${esc(l.summary)}</p><span class="text-link">Open lab ${arrow}</span></a>`,
    ).join("")}
  </div>
  <div class="wrap"><p class="small muted" style="margin-top:2rem">Python (Pyodide) and SQL (sql.js) runtimes are downloaded from a CDN the first time you use them, then cached by your browser. No code you write is sent to DevFoundy.</p></div>`;
}

const MODULES = {
  code: () => import("../labs/code-lab.js"),
  prompt: () => import("../labs/prompt-lab.js"),
  ai: () => import("../labs/ai-lab.js"),
  sql: () => import("../labs/sql-lab.js"),
  algorithms: () => import("../labs/algorithms-lab.js"),
  debug: () => import("../labs/debug-lab.js"),
  architecture: () => import("../labs/architecture-lab.js"),
};

export async function labPage(ctx) {
  const lab = LAB_BY_ID.get(ctx.params.lab);
  if (!lab || !MODULES[lab.id]) {
    const { notFound } = await import("./about.js");
    return notFound({ main: ctx.main, path: `/labs/${ctx.params.lab}` });
  }
  ctx.setTitle(lab.title);
  const mod = await MODULES[lab.id]();
  ctx.main.innerHTML = `<div class="wrap page-head lab-head">
    ${breadcrumbs([{ label: "Home", href: "#/" }, { label: "Labs", href: "#/labs" }, { label: lab.title }])}
    <p class="label" style="margin-top:1rem"><span class="star" aria-hidden="true"></span>${esc(lab.kind)} lab</p>
    <h1>${esc(lab.title)}</h1>
    <p class="lead">${esc(lab.summary)}</p>
  </div>
  <div class="wrap lab-body" data-lab-root></div>`;
  return mod.mount(ctx.main.querySelector("[data-lab-root]"), ctx);
}
