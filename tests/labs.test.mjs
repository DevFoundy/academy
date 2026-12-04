import { test } from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { buildJsProgram, gradeRun, compareSqlResults, runHtmlChecks, normalizeOutput } from "../src/core/harness.js";
import { trainBpe, encodeBpe, softmax, topP, sample, packContext, buildIndex, retrieve, createNet, trainEpoch, loss, accuracy, makeDataset } from "../src/labs/ai-concepts.js";
import { recordSort, recordSearch } from "../src/labs/algorithms.js";
import { analyzePrompt, assemblePrompt, diffWords, checkResponse } from "../src/labs/prompt-analysis.js";

const runJs = (code, tests) => {
  let out;
  vm.runInNewContext(buildJsProgram(code, tests), { __report: (r) => (out = r) }, { timeout: 1000 });
  return JSON.parse(JSON.stringify(out)); // normalise cross-realm arrays
};

/* ---------------------------------------------------------------- harness */
test("JS harness captures output, runs every test and isolates failures", () => {
  const r = runJs("function add(a,b){return a+b}\nconsole.log('hi', {a:1});", [
    { name: "ok", check: "add(1,2) === 3" },
    { name: "throws", check: "missing()" },
    { name: "false", check: "add(1,1) === 3" },
  ]);
  assert.equal(r.output, 'hi {"a":1}');
  assert.deepEqual(r.results.map((x) => x.ok), [true, false, false]);
  assert.match(r.results[1].error, /missing/);
});

test("JS harness reports runtime errors and keeps prior output", () => {
  const r = runJs("console.log('before'); null.x;", []);
  assert.equal(r.output, "before");
  assert.match(r.error, /TypeError/);
});

test("gradeRun combines tests and expected output", () => {
  assert.equal(gradeRun({ tests: [], expectedOutput: "a\nb" }, { output: "a  \nb\n", results: [] }).passed, true);
  assert.equal(gradeRun({ tests: [], expectedOutput: "a" }, { output: "b", results: [] }).passed, false);
  assert.equal(gradeRun({ tests: [{ name: "t" }] }, { output: "", error: "Boom", results: [] }).passed, false);
  assert.equal(normalizeOutput("x \r\ny  \n"), "x\ny");
});

test("SQL comparison ignores column names and (optionally) order", () => {
  const exp = { columns: ["name"], values: [["Ada"], ["Ben"]] };
  assert.equal(compareSqlResults({ columns: ["n"], values: [["Ben"], ["Ada"]] }, exp).ok, true);
  assert.equal(compareSqlResults({ columns: ["n"], values: [["Ben"], ["Ada"]] }, exp, true).ok, false);
  assert.match(compareSqlResults({ columns: ["n"], values: [["Ada"]] }, exp).reason, /2 row/);
  assert.match(compareSqlResults({ columns: ["a", "b"], values: [] }, exp).reason, /column/);
  assert.equal(compareSqlResults({ columns: ["x"], values: [[81.8]] }, { columns: ["x"], values: [[81.80000001]] }).ok, true);
  assert.equal(compareSqlResults(null, exp).ok, false);
});

test("HTML checks evaluate selectors, counts, text and attributes", () => {
  const nodes = [{ textContent: "Home", hasAttribute: (n) => n === "href", getAttribute: () => "/" }];
  const doc = { querySelectorAll: (sel) => (sel === "nav a" ? nodes : sel === "bad[" ? (() => { throw new Error(); })() : []) };
  const r = runHtmlChecks(doc, [
    { description: "link", selector: "nav a" },
    { description: "two links", selector: "nav a", min: 2 },
    { description: "text", selector: "nav a", text: "home" },
    { description: "href", selector: "nav a", attr: { name: "href", nonEmpty: true } },
    { description: "invalid", selector: "bad[" },
  ]);
  assert.deepEqual(r.map((x) => x.ok), [true, false, true, true, false]);
});

/* ---------------------------------------------------------------- AI concepts */
test("BPE learns frequent merges and reduces token count", () => {
  const corpus = "testing tester tests testing test test";
  const none = encodeBpe("testing", []);
  const merges = trainBpe(corpus, 10);
  const some = encodeBpe("testing", merges);
  assert.ok(merges.length > 0);
  assert.ok(some.length < none.length);
  assert.equal(some.join("").replace(/·/g, ""), "testing", "tokens reassemble the text");
});

test("softmax, temperature and top-p behave as documented", () => {
  const p = softmax([2, 1, 0]);
  assert.ok(Math.abs(p.reduce((a, b) => a + b, 0) - 1) < 1e-9);
  assert.deepEqual(softmax([2, 1, 0], 0), [1, 0, 0], "T=0 is greedy");
  assert.ok(softmax([2, 1, 0], 0.5)[0] > p[0], "low T sharpens");
  assert.ok(softmax([2, 1, 0], 2)[0] < p[0], "high T flattens");
  const tp = topP([0.6, 0.3, 0.1], 0.8);
  assert.equal(tp[2], 0);
  assert.ok(Math.abs(tp[0] + tp[1] - 1) < 1e-9);
  assert.equal(sample([0, 1, 0], () => 0.5), 1);
});

test("context packing keeps the system prompt and newest turns", () => {
  const msgs = [{ role: "system", text: "aaaa" }, { role: "user", text: "bbbb" }, { role: "assistant", text: "cccc" }, { role: "user", text: "dddd" }];
  const r = packContext(msgs, 3, () => 1);
  assert.deepEqual([...r.kept].sort(), [0, 2, 3]);
  assert.equal(packContext(msgs, 0, () => 1).overflow, true);
});

test("TF-IDF retrieval ranks the relevant document first", () => {
  const idx = buildIndex([
    { id: 1, title: "Opening hours", text: "open monday to friday" },
    { id: 2, title: "Late returns", text: "late fees per day for overdue items" },
  ]);
  assert.equal(retrieve(idx, "what are the late fees?", 1)[0].doc.id, 2);
});

test("the neural network's loss falls with training", () => {
  const data = makeDataset("linear", 80);
  const net = createNet(6, 3);
  const before = loss(net, data);
  for (let i = 0; i < 300; i++) trainEpoch(net, data, 0.5);
  assert.ok(loss(net, data) < before * 0.6);
  assert.ok(accuracy(net, data) > 0.85);
});

/* ---------------------------------------------------------------- algorithms */
test("sort recorders produce sorted output and count work", () => {
  const input = [5, 1, 4, 2, 8, 3];
  for (const name of ["bubble", "insertion", "merge", "quick"]) {
    const r = recordSort(name, input);
    assert.deepEqual(r.result, [...input].sort((a, b) => a - b), name);
    assert.ok(r.comparisons > 0 && r.frames.length > 1);
  }
  assert.equal(recordSort("insertion", [1, 2, 3, 4]).comparisons, 3, "insertion sort is linear on sorted input");
});

test("binary search makes logarithmically many checks", () => {
  const arr = Array.from({ length: 1024 }, (_, i) => i * 2);
  assert.ok(recordSearch("binary", arr, 2046).checks <= 11);
  assert.equal(recordSearch("linear", arr, 2046).checks, 1024);
  assert.equal(recordSearch("binary", arr, 7).index, -1);
});

/* ---------------------------------------------------------------- prompt lab */
test("prompt analysis rewards structure and flags secrets and vagueness", () => {
  const weak = analyzePrompt({ objective: "make something good" });
  const strong = analyzePrompt({
    role: "You are an experienced technical editor.",
    context: "Our volunteer team writes a monthly newsletter for library members. The draft below is too long and uses jargon that readers have complained about.",
    objective: "Rewrite the draft so that members can read it in two minutes.",
    constraints: "Keep it under 200 words. Do not invent events. If something is unclear, say so instead of guessing.",
    format: "Return a bulleted list of the main items, then one closing sentence.",
  });
  assert.ok(strong.score > weak.score);
  assert.ok(strong.score >= 7);
  assert.ok(weak.vague.includes("good"));
  assert.ok(analyzePrompt({ context: "api_key = sk-abcdefghijklmnopqrstuvwxyz" }).warnings.length > 0);
  assert.match(assemblePrompt({ role: "R", objective: "O" }), /^R\n\nTask:\nO$/);
});

test("word diff marks insertions and deletions", () => {
  const d = diffWords("keep it short", "keep it very short");
  assert.ok(d.some((p) => p.type === "add" && p.text.includes("very")));
  assert.ok(!d.some((p) => p.type === "del"));
});

test("response checks verify word limits and JSON", () => {
  const parts = { constraints: "under 5 words", format: "JSON" };
  const r = checkResponse(parts, '{"a": 1}');
  assert.ok(r.every((x) => x.ok));
  assert.ok(checkResponse(parts, "this is not json at all ok").some((x) => !x.ok));
});
