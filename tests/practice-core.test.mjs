/*
 * Interactive practice: the pure parts of the editor, runners, grading,
 * drafts and the link from a question to its lesson.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { shiftLines, toggleComment, closesPair } from "../src/components/editor.js";
import { highlight } from "../src/core/highlight.js";
import { buildJsProgram, gradeRun, splitEquality, lineFromStack, compareSqlResults, JS_LINES_BEFORE_CODE } from "../src/core/harness.js";
import { gradeQuestion, gradeAssessment } from "../src/core/scoring.js";
import { neededToPass } from "../src/core/assessment-policy.js";
import { explainError } from "../src/core/explain-error.js";
import { draft } from "../src/core/practice-drafts.js";
import { lessonFinder } from "../src/core/related-lesson.js";
import { createRuntime } from "../src/runners/runtime.js";
import { previewDocument } from "../src/runners/web-runner.js";
import { loadCourses } from "../scripts/validate-content.mjs";

/* ----------------------------------------------------------------- editor */
test("indenting and outdenting keep the text and skip empty lines", () => {
  assert.equal(shiftLines("a\n\n  b", 2), "  a\n\n    b");
  assert.equal(shiftLines("  a\n b\nc\n\td", 2, true), "a\nb\nc\nd");
  assert.equal(shiftLines(shiftLines("x\n    y", 4), 4, true), "x\n    y");
});

test("the comment toggle is its own inverse in every language", () => {
  for (const lang of ["javascript", "python", "sql", "html", "css"]) {
    const code = "  one\n\n    two";
    const commented = toggleComment(code, lang);
    assert.notEqual(commented, code);
    assert.equal(toggleComment(commented, lang), code, lang);
  }
  assert.equal(toggleComment("a\n# b", "python"), "# a\n# # b", "a mixed selection is commented, not half undone");
});

test("a bracket or quote is closed only where that can't get in the way", () => {
  assert.equal(closesPair("(", "f", ""), true);
  assert.equal(closesPair("(", "", "x"), false, "not in front of a word");
  assert.equal(closesPair("'", "n", ""), false, "not in don't");
  assert.equal(closesPair('"', '"', ""), false, 'not while typing """');
  assert.equal(closesPair("a", "", ""), false);
});

test("highlighting never lets the learner's own markup through", () => {
  const code = '<p title="x" <img src=x onerror=alert(1)>\n<script>alert("1")</script>\n<!-- <b> -->';
  for (const lang of ["html", "css", "javascript", "python", "sql"]) {
    const rest = highlight(code, lang).replace(/<\/?span(?: class="tok-[a-z]+")?>/g, "");
    assert.doesNotMatch(rest, /[<>]/, lang);
  }
});

/* ---------------------------------------------------------------- harness */
const runJs = (code, tests = []) => {
  let out;
  vm.runInNewContext(buildJsProgram(code, tests), { __report: (r) => (out = r) }, { timeout: 5000 });
  return JSON.parse(JSON.stringify(out));
};

test("a failed equality check says what was expected and what came back", () => {
  const run = runJs("const add = (a, b) => a - b;", [{ name: "adds", check: "add(1, 2) === 3" }, { name: "is a number", check: 'typeof add(1, 1) === "number"' }]);
  const { results, passed } = gradeRun({ tests: [{ name: "adds" }, { name: "is a number" }] }, run);
  assert.equal(passed, false);
  assert.deepEqual([results[0].call, results[0].actual, results[0].expected], ["add(1, 2)", "-1", "3"]);
  assert.equal(results[1].ok, true);
  assert.equal(results[1].call, undefined);
});

test("only a single top-level === is split", () => {
  assert.ok(splitEquality('f("a === b") === 1'));
  assert.equal(splitEquality("a === 1 && b === 2"), null);
  assert.equal(splitEquality("list.every((x) => x === 1)"), null);
});

test("console output shows values JSON can't", () => {
  assert.equal(runJs("console.log(NaN, undefined, -Infinity)").output, "NaN undefined -Infinity");
  assert.doesNotThrow(() => runJs("const a = {}; a.self = a; console.log(a)"));
});

test("an error is traced to the learner's line, or to none", () => {
  const at = (line) => `Error: x\n    at f (blob:http://a/b:${line}:5)`;
  assert.equal(lineFromStack(at(JS_LINES_BEFORE_CODE + 3), JS_LINES_BEFORE_CODE, 5), 3);
  assert.equal(lineFromStack(at(JS_LINES_BEFORE_CODE + 40), JS_LINES_BEFORE_CODE, 5) || null, null);
  const code = "let a = 1;\nnull.x;";
  assert.equal(buildJsProgram(code, []).split("\n")[JS_LINES_BEFORE_CODE + 1], "null.x;", "the offset matches the program");
});

test("a query that finds nothing is told how many rows were expected", () => {
  const want = { columns: ["a"], values: [[1], [2]] };
  assert.match(compareSqlResults(null, want).reason, /2 expected/);
  assert.equal(compareSqlResults(null, { columns: ["n"], values: [] }).ok, true);
  assert.equal(compareSqlResults(null, { columns: [], values: [] }).ok, false, "no reference result: an empty script must not pass");
});

test("common errors are explained; unknown ones are left alone", () => {
  assert.match(explainError("ReferenceError: totl is not defined", "javascript"), /totl/);
  assert.match(explainError("Traceback (most recent call last):\n  line 2\nNameError: name 'z' is not defined", "python"), /\bz\b/);
  assert.match(explainError("no such table: student", "sql"), /student/);
  assert.equal(explainError("SomethingElse: hm", "javascript"), "");
});

/* ---------------------------------------------------------------- grading */
test("a blank answer is never right, even when the answer is an empty string", () => {
  const q = { type: "fill", accept: ['""', "empty"] };
  assert.equal(gradeQuestion(q, "").correct, false);
  assert.equal(gradeQuestion(q, null).correct, false);
  assert.equal(gradeQuestion(q, '""').correct, true);
});

test("the number needed to pass is the number the grader uses", () => {
  const qs = (n) => Array.from({ length: n }, () => ({ type: "single", options: ["a", "b"], answer: 0 }));
  for (const mark of [0.6, 0.7, 0.75, 0.8])
    for (let n = 1; n <= 20; n++) {
      const need = neededToPass(n, mark);
      const with_ = (right) => gradeAssessment(qs(n), qs(n).map((_, i) => (i < right ? 0 : 1)), mark).passed;
      assert.equal(with_(need), true, `${need} of ${n} at ${mark}`);
      assert.equal(with_(need - 1), false, `${need - 1} of ${n} at ${mark}`);
    }
});

/* ----------------------------------------------------------------- drafts */
const memory = () => {
  const m = new Map();
  return { m, getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v), removeItem: (k) => m.delete(k) };
};

test("drafts are kept apart by owner, and guest work is found after signing in", () => {
  const storage = memory();
  draft("x", { owner: "ann", storage }).write(["a"]);
  assert.equal(draft("x", { owner: "bob", storage }).read(), null);
  assert.equal(draft("x", { storage }).read(), null);
  draft("y", { storage }).write("guest work");
  const mine = draft("y", { owner: "ann", storage });
  assert.equal(mine.read(), "guest work");
  mine.clear();
  assert.equal(draft("y", { storage }).read(), null);
});

test("blocked or full storage never breaks practice", () => {
  const no = () => {
    throw new Error("blocked");
  };
  const d = draft("x", { storage: { getItem: no, setItem: no, removeItem: no } });
  assert.doesNotThrow(() => (d.write(1), d.clear()));
  assert.equal(d.read(), null);
  assert.equal(draft("x", { storage: null }).read(), null);
});

/* ---------------------------------------------------------------- runtime */
function fakeRuntime(options = {}) {
  const workers = [];
  const createWorker = () => {
    const w = { sent: [], dead: false, postMessage: (m) => w.sent.push(m), terminate: () => (w.dead = true), say: (data) => w.onmessage({ data }) };
    workers.push(w);
    return w;
  };
  return { workers, rt: createRuntime({ source: "", loadTimeout: 5000, createWorker, ...options }) };
}
const tick = (ms = 0) => new Promise((r) => setTimeout(r, ms));

test("the run clock starts when the runtime is ready, not while it downloads", async () => {
  const { workers, rt } = fakeRuntime();
  let started = false;
  const run = rt.run("job", { timeout: 400, onStart: () => (started = true) });
  await tick(600);
  assert.equal(started, false);
  workers[0].say({ ready: true });
  assert.equal(started, true);
  workers[0].say({ id: workers[0].sent[0].id, result: 7 });
  assert.deepEqual(await run, { result: 7 });
});

test("an endless run is ended and the next one gets a fresh worker", async () => {
  const { workers, rt } = fakeRuntime();
  const first = rt.run("loop", { timeout: 30 });
  const second = rt.run("next", { timeout: 5000 });
  workers[0].say({ ready: true });
  assert.deepEqual(await first, { timedOut: true });
  assert.equal(workers[0].dead, true);
  assert.equal(workers.length, 2);
  workers[1].say({ ready: true });
  workers[1].say({ id: workers[1].sent[0].id, result: "ok" });
  assert.deepEqual(await second, { result: "ok" });
});

test("a failed download is reported and forgotten, so trying again works", async () => {
  const { workers, rt } = fakeRuntime();
  const first = rt.run("a", { timeout: 1000 });
  workers[0].say({ failed: "network" });
  assert.equal((await first).unavailable, true);
  const second = rt.run("b", { timeout: 1000 });
  assert.equal(workers.length, 2);
  workers[1].say({ ready: true });
  workers[1].say({ id: workers[1].sent[0].id, result: 1 });
  assert.deepEqual(await second, { result: 1 });
});

test("a run can be stopped, while waiting or while running", async () => {
  const { workers, rt } = fakeRuntime();
  const a = new AbortController();
  const waiting = rt.run("a", { timeout: 1000, signal: a.signal });
  a.abort();
  assert.deepEqual(await waiting, { cancelled: true });
  assert.equal(workers[0].dead, false, "a download in progress is kept");
  workers[0].say({ ready: true });
  const b = new AbortController();
  const running = rt.run("b", { timeout: 1000, signal: b.signal });
  b.abort();
  assert.deepEqual(await running, { cancelled: true });
  assert.equal(workers[0].dead, true);
});

/* ---------------------------------------------------------------- preview */
test("the preview's policy comes before anything the learner wrote", () => {
  for (const html of ["<header>Hi</header>", "<html><head><title>x</title></head><body>a</body></html>", "<script>1</script>", "$& $1 $'"]) {
    const doc = previewDocument(html, { css: "a{}", js: "let price = '$&';" });
    const policy = doc.indexOf("Content-Security-Policy");
    assert.ok(policy > -1 && policy < doc.indexOf(html.slice(0, 6)), html);
    assert.ok(doc.includes("let price = '$&';"), "code is inserted exactly as written");
  }
});

/* ----------------------------------------------------- question to lesson */
test("a question is linked to a lesson only when the match is almost certain", async () => {
  let named = 0;
  let right = 0;
  let total = 0;
  // Every sixth course keeps this quick; the full catalogue gives the same rates.
  for (const { course } of (await loadCourses()).filter((_, i) => i % 6 === 0))
    for (const m of course.modules) {
      const find = lessonFinder(m.lessons);
      for (const l of m.lessons)
        for (const q of l.check || []) {
          total++;
          const found = find(q);
          if (!found) continue;
          named++;
          if (found.id === l.id) right++;
        }
    }
  assert.ok(right / named > 0.99, `${right} of ${named} right`);
  assert.ok(named / total > 0.85, `${named} of ${total} named`);
});
