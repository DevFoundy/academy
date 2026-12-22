/* Architecture Lab: trace request flows and decide where data and logic belong. */
import { $, $$, esc } from "../core/dom.js";
import { exerciseHtml, mountExercise } from "../components/exercises.js";

const NODES = [
  { id: "browser", label: "Browser", sub: "HTML · CSS · JS", x: 20 },
  { id: "cdn", label: "Static host / CDN", sub: "Files", x: 200 },
  { id: "api", label: "API server", sub: "Business logic", x: 380 },
  { id: "db", label: "Database", sub: "Persistent data", x: 560 },
];

const SCENARIOS = [
  {
    id: "static",
    title: "Loading a static page",
    steps: [
      ["browser", "cdn", "GET /index.html: the browser asks for the page."],
      ["cdn", "browser", "200 OK with HTML. The browser parses it and finds CSS and JS links."],
      ["browser", "cdn", "GET /style.css and /app.js: more requests for the linked files."],
      ["cdn", "browser", "Files arrive; the browser renders the page and runs the JavaScript. No server code ran: a static host just returns files."],
    ],
  },
  {
    id: "login",
    title: "Signing in",
    steps: [
      ["browser", "api", "POST /login with email and password over HTTPS. The password is checked on the server, never in the browser."],
      ["api", "db", "Look up the user record, which stores a slow salted hash, not the password."],
      ["db", "api", "Return the stored hash. The server verifies the password against it."],
      ["api", "browser", "Set a session cookie (HttpOnly, Secure, SameSite). Browser JavaScript can't read an HttpOnly cookie, which limits damage from XSS."],
    ],
  },
  {
    id: "tasks",
    title: "Saving a task to a shared list",
    steps: [
      ["browser", "api", "POST /tasks with JSON { title }. The cookie identifies the user."],
      ["api", "api", "Validate the input and check authorisation: may this user add to this list? Never trust the client's checks alone."],
      ["api", "db", "INSERT the task with a parameterised query (no string concatenation, so no SQL injection)."],
      ["db", "api", "Return the new row's id."],
      ["api", "browser", "201 Created with the saved task. The UI updates from the server's response, which keeps it in sync with what was actually stored."],
    ],
  },
];

const PLACEMENT = {
  type: "classify",
  title: "Where should this live?",
  prompt: "Decide where each piece of data or logic belongs in a typical web application with accounts.",
  categories: ["Browser (client)", "Server", "Database"],
  items: [
    { text: "Hover and focus styles for buttons", category: "Browser (client)" },
    { text: "Showing an inline error when an email field is empty", category: "Browser (client)" },
    { text: "Deciding whether a user may delete a shared list", category: "Server" },
    { text: "The secret API key for a paid AI service", category: "Server" },
    { text: "Verifying a password against its stored hash", category: "Server" },
    { text: "Every user's saved tasks, so they survive across devices", category: "Database" },
    { text: "A uniqueness rule: two accounts can't share an email", category: "Database" },
  ],
  explain: "The browser is great for presentation and instant feedback, but anything sent to it can be read and modified, so secrets and authorisation belong on the server. Persistent, shared data lives in the database, and integrity rules there (like UNIQUE constraints) hold even if application code has a bug. Client-side validation improves the experience, but the server must validate again.",
};

export function mount(root, { store }) {
  let scenario = SCENARIOS[0];
  let step = 0;
  root.innerHTML = `
  <div class="segmented" role="group" aria-label="Scenario">${SCENARIOS.map((s, i) => `<button type="button" data-s="${s.id}" aria-pressed="${i === 0}">${esc(s.title)}</button>`).join("")}</div>
  <figure class="arch-figure" tabindex="0" aria-labelledby="arch-cap">
    <svg viewBox="0 0 720 150" data-svg role="img" aria-labelledby="arch-cap"></svg>
    <figcaption id="arch-cap" class="algo-note" data-cap aria-live="polite"></figcaption>
  </figure>
  <div class="algo-controls"><button class="btn btn-outline" type="button" data-prev>Previous step</button><button class="btn btn-primary" type="button" data-next>Next step</button><span class="small muted" data-count></span></div>
  <section class="lab-section" data-quiz></section>`;
  const draw = () => {
    const [from, to, text] = scenario.steps[step];
    const cx = (id) => NODES.find((n) => n.id === id).x + 70;
    const nodes = NODES.map((n) => {
      const active = n.id === from || n.id === to;
      return `<g><rect x="${n.x}" y="40" width="140" height="62" rx="22" fill="${active ? "var(--blue-soft)" : "var(--surface)"}" stroke="${active ? "var(--blue)" : "var(--line-strong)"}" stroke-width="${active ? 2.5 : 1.2}"/><text x="${n.x + 70}" y="68" text-anchor="middle" font-family="var(--font-display)" font-weight="700" font-size="14" fill="var(--ink)">${esc(n.label)}</text><text x="${n.x + 70}" y="87" text-anchor="middle" font-size="11" fill="var(--muted)">${esc(n.sub)}</text></g>`;
    }).join("");
    const self = from === to;
    const arrow = self
      ? `<path d="M${cx(from) - 30} 40 C ${cx(from) - 30} 8, ${cx(from) + 30} 8, ${cx(from) + 30} 40" fill="none" stroke="var(--orange)" stroke-width="2.5" marker-end="url(#ah)"/>`
      : `<line x1="${cx(from) + (cx(to) > cx(from) ? 70 : -70)}" y1="${cx(to) > cx(from) ? 118 : 128}" x2="${cx(to) + (cx(to) > cx(from) ? -70 : 70)}" y2="${cx(to) > cx(from) ? 118 : 128}" stroke="var(--orange)" stroke-width="2.5" marker-end="url(#ah)"/>`;
    $("[data-svg]", root).innerHTML = `<defs><marker id="ah" viewBox="0 0 10 10" markerWidth="5" markerHeight="5" refX="8" refY="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--orange)"/></marker></defs>${nodes}${arrow}`;
    $("[data-cap]", root).textContent = text;
    $("[data-count]", root).textContent = `Step ${step + 1} of ${scenario.steps.length}`;
    // aria-disabled keeps the keyboard focus on a button that has just reached the end
    $("[data-prev]", root).setAttribute("aria-disabled", String(step === 0));
    $("[data-next]", root).setAttribute("aria-disabled", String(step === scenario.steps.length - 1));
  };
  root.addEventListener("click", (e) => {
    const s = e.target.closest("[data-s]");
    if (s) {
      scenario = SCENARIOS.find((x) => x.id === s.dataset.s);
      step = 0;
      $$("[data-s]", root).forEach((b) => b.setAttribute("aria-pressed", String(b === s)));
      draw();
    }
    if (e.target.closest("[data-next]")) (step = Math.min(scenario.steps.length - 1, step + 1)), draw();
    if (e.target.closest("[data-prev]")) (step = Math.max(0, step - 1)), draw();
  });
  const quiz = $("[data-quiz]", root);
  quiz.innerHTML = exerciseHtml(PLACEMENT, "arch-place");
  const stop = mountExercise(PLACEMENT, quiz.firstElementChild, { onResult: (ok) => ok && store.recordPractice({ kind: "lab", ref: "architecture", label: "Architecture Lab: where should this live?", passed: true }) });
  draw();
  return stop;
}
