/* SQL Lab: query sample SQLite databases; challenges checked against reference results. */
import { $, esc, icon } from "../core/dom.js";
import { SQL_DATASETS } from "../data/sql-datasets.js";
import { editorHtml, mountEditor, runKeys } from "../components/editor.js";
import { sqlTable } from "../components/exercises.js";
import { explainError } from "../core/explain-error.js";
import { compareSqlResults } from "../core/harness.js";

export const SQL_CHALLENGES = [
  { id: "q1", dataset: "school", title: "Second-year students", prompt: "List the names of all students in year 2, alphabetically.", solution: "SELECT name FROM students WHERE year = 2 ORDER BY name;", orderMatters: true },
  { id: "q2", dataset: "school", title: "Course sizes", prompt: "For every course code, count how many enrollments it has (all terms). Courses with no enrollments should not appear.", solution: "SELECT c.code, COUNT(*) AS enrolled FROM courses c JOIN enrollments e ON e.course_id = c.id GROUP BY c.code;" },
  { id: "q3", dataset: "school", title: "Missing grades", prompt: "Find the names of students who have at least one enrollment without a grade yet (grade is NULL). Each name once.", solution: "SELECT DISTINCT s.name FROM students s JOIN enrollments e ON e.student_id = s.id WHERE e.grade IS NULL;" },
  { id: "q4", dataset: "shop", title: "Out of stock", prompt: "Which products have no stock left? Return name and price.", solution: "SELECT name, price FROM products WHERE stock = 0;" },
  { id: "q5", dataset: "shop", title: "Revenue by order", prompt: "For each delivered order, return the order id and its total value (quantity × price), highest first.", solution: "SELECT o.id, SUM(oi.quantity * p.price) AS total FROM orders o JOIN order_items oi ON oi.order_id = o.id JOIN products p ON p.id = oi.product_id WHERE o.status = 'delivered' GROUP BY o.id ORDER BY total DESC;", orderMatters: true },
  { id: "q6", dataset: "shop", title: "Customers without orders", prompt: "List the names of customers who have never placed an order.", solution: "SELECT c.name FROM customers c LEFT JOIN orders o ON o.customer_id = c.id WHERE o.id IS NULL;" },
];

function schemaHtml(ds) {
  const tables = [...ds.sql.matchAll(/CREATE TABLE (\w+) \(([\s\S]*?)\n\);/g)].map(([, name, body]) => ({
    name,
    cols: body
      .split("\n")
      .map((l) => l.trim().replace(/,$/, ""))
      .filter((l) => l && !/^(PRIMARY KEY|FOREIGN KEY|UNIQUE|CHECK)/i.test(l))
      .map((l) => {
        const [col, type, ...rest] = l.split(/\s+/);
        return { col, type, extra: rest.join(" ").replace(/CHECK.*$/i, "").trim() };
      }),
  }));
  return tables.map((t) => `<details open><summary><code>${esc(t.name)}</code></summary><ul class="schema-cols">${t.cols.map((c) => `<li><code>${esc(c.col)}</code> <span class="muted">${esc(c.type)}</span>${/PRIMARY KEY/i.test(c.extra) ? ' <span class="badge">PK</span>' : ""}${/REFERENCES/i.test(c.extra) ? ` <span class="badge">FK → ${esc(c.extra.match(/REFERENCES (\w+)/i)?.[1] || "")}</span>` : ""}</li>`).join("")}</ul></details>`).join("");
}

const table = (res) => sqlTable(res, { empty: "The statement ran but returned no rows. Use SELECT to see data.", limit: 200 });

export function mount(root, { store }) {
  let datasetId = "school";
  let challenge = null;
  const solved = () => store.get().labs.sql?.solved || {};
  root.innerHTML = `
  <div class="sql-lab">
    <aside class="sql-side">
      <h2 class="aside-h">Challenges</h2>
      <ol class="challenge-list" data-challenges></ol>
      <label class="field"><span>Database</span><select data-ds>${Object.entries(SQL_DATASETS).map(([id, d]) => `<option value="${id}">${esc(d.title)}</option>`).join("")}</select></label>
      <p class="small muted" data-desc></p>
      <div class="schema" data-schema></div>
    </aside>
    <div class="sql-main">
      <div data-task></div>
      ${editorHtml({ id: "sql-editor", language: "sql", value: "SELECT * FROM students LIMIT 5;", rows: 9, tools: true })}
      <div class="ex-toolbar"><button class="btn btn-primary" type="button" data-run>${icon.play} Run query ${runKeys()}</button><button class="btn btn-outline" type="button" data-stop hidden>Stop</button><span class="small muted">Every run uses a fresh copy of the database, so you can't break anything.</span></div>
      <p class="sr-only" role="status" data-say></p>
      <div data-out></div>
    </div>
  </div>`;
  const editor = mountEditor($(".editor", root), { onRun: () => run() });
  const runBtn = $("[data-run]", root);
  const stopBtn = $("[data-stop]", root);
  let running = null; // the AbortController of the run in progress
  const drawSide = () => {
    const ds = SQL_DATASETS[datasetId];
    $("[data-desc]", root).textContent = ds.description;
    $("[data-schema]", root).innerHTML = schemaHtml(ds);
    $("[data-challenges]", root).innerHTML = SQL_CHALLENGES.map((c) => `<li><button type="button" class="challenge"${challenge?.id === c.id ? ' aria-current="true"' : ""} data-ch="${c.id}"><span class="tick${solved()[c.id] ? " is-done" : ""}" aria-hidden="true">${solved()[c.id] ? icon.check : ""}</span><span>${esc(c.title)} <span class="muted small">· ${esc(SQL_DATASETS[c.dataset].title)}</span>${solved()[c.id] ? '<span class="sr-only"> (solved)</span>' : ""}</span></button></li>`).join("");
  };
  const drawTask = () => {
    $("[data-task]", root).innerHTML = challenge
      ? `<div class="sql-task"><h2>${esc(challenge.title)}</h2><p>${esc(challenge.prompt)}</p>${challenge.orderMatters ? '<p class="small muted">Row order matters for this one.</p>' : ""}<button class="text-link" type="button" data-free>Leave the challenge</button></div>`
      : `<p class="muted">Explore the database with any query, or pick a challenge.</p>`;
  };
  const run = async () => {
    if (running) return;
    const asked = challenge; // the learner may pick another while this runs
    const ctl = (running = new AbortController());
    const out = $("[data-out]", root);
    const show = (title, html, state) => {
      out.innerHTML = `<div class="ex-output ${state}"><p class="fb-title">${state === "is-ok" ? icon.check : ""} ${esc(title)}</p>${html}</div>`;
      $("[data-say]", root).textContent = title;
    };
    runBtn.setAttribute("aria-disabled", "true");
    let started = false;
    const status = () => (out.innerHTML = `<p class="muted small">${started ? "Running…" : "Getting the SQL engine ready. It is downloaded the first time (about 300 KB)…"}</p>`);
    const slow = setTimeout(() => {
      stopBtn.hidden = false;
      status();
    }, 350);
    const onStart = () => {
      started = true;
      if (!stopBtn.hidden) status();
    };
    let r;
    try {
      const { runSql } = await import("../runners/sql-runner.js");
      r = await runSql({ dataset: asked ? asked.dataset : datasetId, script: editor.get(), reference: asked?.solution || null, signal: ctl.signal, onStart });
    } catch {
      r = { mine: { error: "Part of the page didn't load. Check your connection and try again." }, unavailable: true };
    }
    clearTimeout(slow);
    running = null;
    if (!out.isConnected) return;
    if (document.activeElement === stopBtn) runBtn.focus({ preventScroll: true });
    stopBtn.hidden = true;
    runBtn.removeAttribute("aria-disabled");
    if (asked !== challenge) return void (out.innerHTML = "");
    if (r.cancelled) return show("Stopped", "", "");
    if (r.unavailable) return show("Couldn't run it", `<p>${esc(r.mine.error)}</p>`, "");
    if (r.mine.error) {
      const help = explainError(r.mine.error, "sql");
      return show(r.timedOut ? "Stopped: it ran for too long" : "SQLite couldn't run that", r.timedOut ? `<p>${esc(r.mine.error)}</p>` : `<pre class="console is-error">${esc(r.mine.error)}</pre>${help ? `<p>${esc(help)}</p>` : ""}`, "is-no");
    }
    if (!asked) {
      out.innerHTML = table(r.mine.result);
      $("[data-say]", root).textContent = `${r.mine.result?.values.length || 0} rows returned.`;
      return;
    }
    const cmp = compareSqlResults(r.mine.result, r.ref?.result || { columns: [], values: [] }, !!asked.orderMatters);
    if (cmp.ok) {
      store.saveLab("sql", { solved: { ...solved(), [asked.id]: true } });
      store.recordPractice({ kind: "lab", ref: `sql-${asked.id}`, label: `SQL Lab: ${asked.title}`, passed: true });
      drawSide();
    }
    show(cmp.ok ? "Correct: your result matches" : "Not matching yet", `${cmp.ok ? "" : `<p>${esc(cmp.reason)}</p>`}${table(r.mine.result)}`, cmp.ok ? "is-ok" : "is-no");
  };
  root.addEventListener("click", (e) => {
    const ch = e.target.closest("[data-ch]");
    if (ch) {
      challenge = SQL_CHALLENGES.find((c) => c.id === ch.dataset.ch);
      datasetId = challenge.dataset;
      $("[data-ds]", root).value = datasetId;
      editor.set("SELECT ");
      drawSide();
      drawTask();
      $("[data-out]", root).innerHTML = "";
      editor.focus();
    }
    if (e.target.closest("[data-free]")) {
      challenge = null;
      drawSide();
      drawTask();
    }
  });
  $("[data-ds]", root).addEventListener("change", (e) => {
    datasetId = e.target.value;
    challenge = null;
    editor.set(`SELECT * FROM ${SQL_DATASETS[datasetId].tables[0]} LIMIT 5;`);
    drawSide();
    drawTask();
  });
  runBtn.addEventListener("click", run);
  stopBtn.addEventListener("click", () => running?.abort());
  drawSide();
  drawTask();
  return () => {
    running?.abort();
    editor.destroy();
  };
}
