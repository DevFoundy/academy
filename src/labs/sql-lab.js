/* SQL Lab: query sample SQLite databases; challenges checked against reference results. */
import { $, $$, esc, icon } from "../core/dom.js";
import { SQL_DATASETS } from "../data/sql-datasets.js";
import { editorHtml, mountEditor } from "../components/editor.js";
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

function table(res) {
  if (!res) return `<p class="muted small">The statement ran but returned no rows. Use SELECT to see data.</p>`;
  return `<div class="table-wrap" tabindex="0"><table class="sql-table"><thead><tr>${res.columns.map((c) => `<th scope="col">${esc(c)}</th>`).join("")}</tr></thead><tbody>${res.values.slice(0, 200).map((r) => `<tr>${r.map((v) => `<td>${v === null ? '<span class="muted">NULL</span>' : esc(v)}</td>`).join("")}</tr>`).join("")}</tbody></table></div><p class="small muted">${res.values.length} row${res.values.length === 1 ? "" : "s"}</p>`;
}

export function mount(root, { store }) {
  let datasetId = "school";
  let challenge = null;
  const solved = () => store.get().labs.sql?.solved || {};
  root.innerHTML = `
  <div class="sql-lab">
    <aside class="sql-side">
      <label class="field"><span>Database</span><select data-ds>${Object.entries(SQL_DATASETS).map(([id, d]) => `<option value="${id}">${esc(d.title)}</option>`).join("")}</select></label>
      <p class="small muted" data-desc></p>
      <div class="schema" data-schema></div>
      <h2 class="aside-h">Challenges</h2>
      <ol class="challenge-list" data-challenges></ol>
    </aside>
    <div class="sql-main">
      <div data-task></div>
      ${editorHtml({ id: "sql-editor", language: "sql", value: "SELECT * FROM students LIMIT 5;", rows: 9 })}
      <div class="ex-toolbar"><button class="btn btn-primary btn-sm" type="button" data-run>${icon.play} Run query <kbd class="kbd-hint">Ctrl ↵</kbd></button><span class="small muted">Every run uses a fresh copy of the database, so you can't break anything.</span></div>
      <div data-out aria-live="polite"></div>
    </div>
  </div>`;
  const editor = mountEditor($(".editor", root));
  const drawSide = () => {
    const ds = SQL_DATASETS[datasetId];
    $("[data-desc]", root).textContent = ds.description;
    $("[data-schema]", root).innerHTML = schemaHtml(ds);
    $("[data-challenges]", root).innerHTML = SQL_CHALLENGES.map((c) => `<li><button type="button" class="challenge${challenge?.id === c.id ? " is-active" : ""}" data-ch="${c.id}"><span class="tick${solved()[c.id] ? " is-done" : ""}" aria-hidden="true">${solved()[c.id] ? icon.check : ""}</span><span>${esc(c.title)} <span class="muted small">· ${esc(SQL_DATASETS[c.dataset].title)}</span></span></button></li>`).join("");
  };
  const drawTask = () => {
    $("[data-task]", root).innerHTML = challenge
      ? `<div class="card-flat"><p class="label">Challenge · ${esc(SQL_DATASETS[challenge.dataset].title)} database</p><h2 class="aside-h">${esc(challenge.title)}</h2><p>${esc(challenge.prompt)}</p>${challenge.orderMatters ? '<p class="small muted">Row order matters for this one.</p>' : ""}<button class="btn btn-ghost btn-sm" type="button" data-free>Back to free query mode</button></div>`
      : `<p class="muted">Free query mode: explore the database, or pick a challenge on the left.</p>`;
  };
  const run = async () => {
    const out = $("[data-out]", root);
    out.innerHTML = `<p class="muted small" role="status">Running…</p>`;
    const { runSql } = await import("../runners/sql-runner.js");
    const r = await runSql({ dataset: challenge ? challenge.dataset : datasetId, script: editor.get(), reference: challenge?.solution || null });
    if (r.mine.error) {
      out.innerHTML = `<div class="ex-output is-no"><p class="fb-title">SQLite error</p><pre class="console is-error">${esc(r.mine.error)}</pre></div>`;
      return;
    }
    if (challenge) {
      const cmp = compareSqlResults(r.mine.result, r.ref.result, !!challenge.orderMatters);
      if (cmp.ok) {
        store.saveLab("sql", { solved: { ...solved(), [challenge.id]: true } });
        store.recordPractice({ kind: "lab", ref: `sql-${challenge.id}`, label: `SQL Lab: ${challenge.title}`, passed: true });
        drawSide();
      }
      out.innerHTML = `<div class="ex-output ${cmp.ok ? "is-ok" : "is-no"}"><p class="fb-title">${cmp.ok ? `${icon.check} Correct — your result matches` : "Not matching yet"}</p>${cmp.ok ? "" : `<p class="small">${esc(cmp.reason)}</p>`}</div>${table(r.mine.result)}`;
    } else out.innerHTML = table(r.mine.result);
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
  $("[data-run]", root).addEventListener("click", run);
  root.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      run();
    }
  });
  drawSide();
  drawTask();
}
