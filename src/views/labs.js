/* Labs hub and lab pages (each lab module is lazy-loaded). */
import { esc } from "../core/dom.js";
import { LABS, LAB_BY_ID } from "../labs/registry.js";
import { GUIDED, BUGS } from "../labs/guided-exercises.js";
import { breadcrumbs, arrow } from "../components/ui.js";

/* Drawn from the capsule, like the bloom: ink shapes with one orange part. */
const art = (body) => `<svg viewBox="0 0 160 100" aria-hidden="true">${body}</svg>`;
const cap = (x, y, w, h, on = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(w, h) / 2}"${on && ` class="${on}"`}/>`;
const LAB_ART = {
  code: art([[24, 58], [40, 72], [40, 44, "on"], [56, 56], [24, 34]].map(([x, w, on], i) => cap(x, 14 + i * 16, w, 9, on)).join("")),
  prompt: art(`${cap(20, 18, 84, 26)}${cap(56, 54, 84, 26, "on")}<circle cx="30" cy="54" r="5"/><circle cx="130" cy="90" r="4" class="on"/>`),
  ai: art(`<g class="line"><path d="M34 24 80 50 126 24M34 76l46-26 46 26M34 24v52M126 24v52"/></g>${[[34, 24], [34, 76], [126, 24], [126, 76]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10"/>`).join("")}<circle cx="80" cy="50" r="14" class="on"/>`),
  sql: art([0, 1, 2, 3].map((i) => [[22, 28], [58, 50], [116, 24]].map(([x, w]) => cap(x, 16 + i * 19, w, 11, i === 2 ? "on" : i ? "soft" : "")).join("")).join("")),
  algorithms: art([20, 32, 42, 54, 66, 76].map((h, i) => cap(24 + i * 20, 88 - h, 12, h, i === 3 ? "on" : "")).join("")),
  debug: art(`${cap(24, 16, 90, 9)}${cap(40, 34, 60, 9)}${cap(40, 52, 34, 9, "on")}${cap(84, 57, 30, 9, "on")}${cap(40, 70, 72, 9)}${cap(24, 86, 40, 9)}`),
  architecture: art(`<g class="line"><path d="M34 50h92"/></g><circle cx="30" cy="50" r="15"/><circle cx="80" cy="50" r="15"/><circle cx="130" cy="50" r="15"/>${cap(48, 45, 18, 10, "on")}`),
};

/** What has been solved so far, for the labs that keep count. */
function labCount(id, labs) {
  const count = { code: [labs.codeGuided?.passed, GUIDED.length], sql: [labs.sql?.solved, 6], debug: [labs.debug?.fixed, BUGS.length] }[id];
  const done = Object.values(count?.[0] || {}).filter(Boolean).length;
  return done ? `${done} of ${count[1]} solved` : "";
}

export function labIndex({ main, store }) {
  const labs = store.get().labs || {};
  main.innerHTML = `
  <div class="wrap page-head">
    <h1>Labs</h1>
    <p class="lead">Places to try things out: write code, query a database, watch an algorithm work. Nothing here is graded, and lessons link to the lab they need.</p>
  </div>
  <div class="wrap">
    <ul class="lab-list">
      ${LABS.map((l) => {
        const count = labCount(l.id, labs);
        return `<li><a class="lab-row" href="#/labs/${l.id}"><span class="lab-art">${LAB_ART[l.id] || ""}</span><div class="lab-text"><h2>${esc(l.title)}</h2><span>${esc(l.summary)}</span>${count ? `<span class="lab-count">${count}</span>` : ""}</div>${arrow}</a></li>`;
      }).join("")}
    </ul>
    <p class="small muted lab-foot">Everything runs in your browser, and the code you write isn't sent to DevFoundy. Python and SQL are downloaded the first time you use them, so they need a connection then. The other labs don't.</p>
  </div>`;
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
  if (ctx.isCurrent && !ctx.isCurrent()) return;
  ctx.main.innerHTML = `<div class="wrap page-head lab-head">
    ${breadcrumbs([{ label: "Labs", href: "#/labs" }, { label: lab.title }])}
    <h1>${esc(lab.title)}</h1>
    <p class="lead">${esc(lab.summary)}</p>
  </div>
  <div class="wrap lab-body" data-lab-root></div>`;
  return mod.mount(ctx.main.querySelector("[data-lab-root]"), ctx);
}
