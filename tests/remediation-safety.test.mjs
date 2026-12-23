import { test } from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { DatabaseSync } from "node:sqlite";
import { loadCourses } from "../scripts/validate-content.mjs";
import { SQL_DATASETS } from "../src/data/sql-datasets.js";

// Regression tests for the P0 safety and answer-key corrections made after the
// 2026-12-09 audit (docs/academy-remediation/P0_RESOLUTION_REPORT.md).

const courses = Object.fromEntries((await loadCourses()).filter((c) => c.course).map((c) => [c.course.id, c.course]));
const lessons = (id) => courses[id].modules.flatMap((m) => m.lessons);
const allQuestions = (c) => [
  ...c.modules.flatMap((m) => [...m.lessons.flatMap((l) => l.check || []), ...(m.assessment?.questions || [])]),
  ...(c.final?.questions || []),
];
const exerciseByTitle = (id, title) => lessons(id).map((l) => l.exercise).find((e) => e && e.title === title);

/** Runs exercise code in a fresh context and returns the named function. */
function load(code, name) {
  const ctx = vm.createContext({ console: { log() {} } });
  new vm.Script(`${code}\nthis.__fn = ${name};`).runInContext(ctx);
  return ctx.__fn;
}

/** Small deterministic PRNG for property tests. */
function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

test("privacy-aware-learning-analytics-04: suppressCells never leaves a hidden value derivable from the total", () => {
  const ex = exerciseByTitle("privacy-aware-learning-analytics", "Suppress small cells, including complementary suppression");
  const suppressCells = load(ex.solution, "suppressCells");
  // Auditor counter-examples.
  assert.deepEqual(suppressCells([{ label: "pass", count: 0 }, { label: "fail", count: 3 }], 5).map((c) => c.status), ["secondary", "primary"]);
  assert.deepEqual(suppressCells([{ label: "A", count: 20 }, { label: "B", count: 1 }, { label: "C", count: 2 }], 5).map((c) => c.status), ["secondary", "primary", "primary"]);
  // Property: whenever anything is hidden, either every cell is hidden, or ≥ 2 cells are hidden and they cover ≥ k people.
  const rand = rng(7);
  for (let n = 0; n < 2000; n++) {
    const k = 3 + Math.floor(rand() * 8);
    const cells = Array.from({ length: 1 + Math.floor(rand() * 6) }, (_, i) => ({ label: `c${i}`, count: Math.floor(rand() * 3) === 0 ? 0 : Math.floor(rand() * 25) }));
    const out = suppressCells(cells, k);
    const hidden = cells.filter((_, i) => out[i].status !== "shown");
    assert.ok(out.every((c) => (c.status === "shown") === (c.count !== null)), "suppressed cells must have count null");
    if (hidden.length === 0) {
      assert.ok(cells.every((c) => c.count === 0 || c.count >= k), JSON.stringify({ cells, k }));
      continue;
    }
    const ok = hidden.length === cells.length || (hidden.length >= 2 && hidden.reduce((s, c) => s + c.count, 0) >= k);
    assert.ok(ok, `derivable: ${JSON.stringify({ cells, k, out })}`);
  }
});

test("healthy-participation-metrics-05: suppressSmallGroups closes the multi-cell subtraction leak", () => {
  const ex = exerciseByTitle("healthy-participation-metrics", "Suppress small groups safely");
  const suppress = load(ex.solution, "suppressSmallGroups");
  const g = [{ label: "A", count: 20 }, { label: "B", count: 1 }, { label: "C", count: 2 }, { label: "D", count: 9 }];
  assert.deepEqual(suppress(g, 5).map((x) => x.count), [20, null, null, null]);
  const rand = rng(11);
  for (let n = 0; n < 2000; n++) {
    const t = 3 + Math.floor(rand() * 8);
    const groups = Array.from({ length: 1 + Math.floor(rand() * 6) }, (_, i) => ({ label: `g${i}`, count: 1 + Math.floor(rand() * 25) }));
    const out = suppress(groups, t);
    const hidden = groups.filter((_, i) => out[i].count === null);
    if (hidden.length === 0) continue;
    const ok = hidden.length === groups.length || (hidden.length >= 2 && hidden.reduce((s, x) => s + x.count, 0) >= t);
    assert.ok(ok, `derivable: ${JSON.stringify({ groups, t, out })}`);
  }
});

test("scaling-mentor-communities-02: a safety-related conduct concern goes to the designated contact, not the mentor", () => {
  const text = JSON.stringify(courses["scaling-mentor-communities"]);
  assert.ok(!/tells the mentor she will speak to the coordinator/.test(text));
  const body = lessons("scaling-mentor-communities").map((l) => l.body).find((b) => b.includes("Yasmin"));
  assert.match(body, /designated safeguarding contact, not to the coordinator/);
  assert.match(body, /immediate danger, call the emergency services/);
});

test("learner-showcase-organization-06: no item routes a fire alarm to a role for a decision", () => {
  for (const l of lessons("learner-showcase-organization")) {
    for (const [situation] of l.exercise?.pairs || []) assert.ok(!/fire alarm/i.test(situation), situation);
  }
  const body = lessons("learner-showcase-organization").map((l) => l.body).join("\n");
  assert.match(body, /everyone leaves at once by the nearest safe exit/);
  assert.match(body, /personal emergency evacuation plan/);
});

test("gradebook and SCORM tables use own-property lookups (constructor is not a valid key)", () => {
  const ex = exerciseByTitle("gradebook-workflow-design", "Enforce the transition table");
  if (ex) {
    const applyTransition = load(ex.solution, "applyTransition");
    assert.throws(() => applyTransition({ state: "draft", version: 1 }, "constructor", { role: "instructor" }), /Unknown action/);
  }
  for (const l of lessons("learning-content-interoperability")) {
    const sol = l.exercise?.solution || "";
    if (sol.includes("ACCESS")) assert.ok(!/ACCESS\[el\];/.test(sol.replace(/Object\.hasOwn\(ACCESS, el\) \? ACCESS\[el\]/g, "")), l.id);
  }
});

test("every accepted answer of a SQL code question runs against a course dataset", () => {
  const failures = [];
  for (const c of Object.values(courses)) {
    for (const q of allQuestions(c)) {
      if (c.id === "postgresql-engineering") continue; // PostgreSQL syntax against its own tables; the course datasets are SQLite
      if (q.type !== "code" || q.language !== "sql" || !q.code.includes("____")) continue;
      if (/^\s*(join|on|where|and|group|order)\b/i.test(q.code)) continue; // a clause on its own is not a runnable statement
      for (const a of q.accept) {
        const sql = q.code.replace("____", a);
        const runsSomewhere = Object.values(SQL_DATASETS).some((ds) => {
          const db = new DatabaseSync(":memory:");
          try {
            db.exec(ds.sql);
            for (const st of sql.split(";").map((s) => s.trim()).filter(Boolean)) db.prepare(st);
            return true;
          } catch {
            return false;
          } finally {
            db.close();
          }
        });
        if (!runsSomewhere) failures.push(`${c.id}: "${a}" in ${JSON.stringify(q.prompt)}`);
      }
    }
  }
  assert.deepEqual(failures, []);
});

test("the three wrong keys found by the audit are corrected", () => {
  const iqa = allQuestions(courses["interactive-quiz-authoring"]).find((q) => q.scenario?.includes("carbon monoxide"));
  assert.match(iqa.scenario, /lowercases both the learner's answer and the key/);
  const ita = allQuestions(courses["interactive-tutorial-authoring"]).find((q) => q.type === "multi" && /fill-in \(short answer\)/.test(q.prompt));
  assert.doesNotMatch(ita.prompt, /trade-offs/);
});
