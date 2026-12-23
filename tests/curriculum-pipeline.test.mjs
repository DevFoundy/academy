/*
 * The curriculum pipeline must catch what it says it catches: each check runs on
 * a course broken in exactly one way, and on the same course unbroken.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { checkAssessments, checkDuplicates, checkFormatting, checkIdentifiers, checkReadiness, checkReferences, checkSnapshot, contentHash, CRITERIA, idSnapshot, prerequisiteCycles, splitBody } from "../scripts/curriculum/static-checks.mjs";
import { codeHash, collectExamples, compareInline, runExamples, statedOutput } from "../scripts/curriculum/examples.mjs";

const single = (over = {}) => ({ type: "single", prompt: "Which one?", options: ["Alpha", "Beta", "Gamma"], answer: 1, feedback: ["No, that is first.", "It is second.", "That is third."], explain: "Beta is second.", ...over });
const lesson = (id, over = {}) => ({ id, title: id, objectives: [], body: `Prose about ${id}.`, check: [single({ prompt: `Which one in ${id}?` })], takeaways: [], ...over });
const course = (over = {}) => ({ id: "demo", title: "Demo", level: "beginner", status: "published", prerequisites: { courses: [] }, modules: [{ id: "m1", title: "M1", lessons: [lesson("one"), lesson("two")], assessment: { questions: [single({ prompt: "Module?" })] } }], final: { questions: [single({ prompt: "Final?" })] }, project: { milestones: [{ id: "a" }] }, ...over });
const withCheck = (q) => course({ modules: [{ id: "m1", lessons: [lesson("one", { check: [q] })], assessment: { questions: [] } }] });
const withBody = (body) => course({ modules: [{ id: "m1", lessons: [lesson("one", { body })], assessment: { questions: [] } }] });
const codes = (findings) => findings.map((f) => f.code);

test("a sound course produces no findings", () => {
  const c = course();
  assert.deepEqual([...checkIdentifiers([c]), ...checkReferences([c], { knownIds: new Set(["demo"]) }), ...checkAssessments(c), ...checkFormatting(c), ...checkDuplicates([c])], []);
});

test("duplicate identifiers are found across and inside courses", () => {
  assert.ok(codes(checkIdentifiers([course(), course()])).includes("duplicate-course-id"));
  assert.ok(codes(checkIdentifiers([course({ code: "DFA-0001" }), course({ id: "other", code: "DFA-0001" })])).includes("duplicate-catalogue-code"));
  const twice = course();
  twice.modules[0].lessons[1].id = "one";
  assert.ok(codes(checkIdentifiers([twice])).includes("duplicate-lesson-id"));
});

test("removing or renaming a published id is an error, because saved progress uses it", () => {
  const before = idSnapshot([course()]);
  assert.deepEqual(checkSnapshot([course()], before), []);
  const renamed = course();
  renamed.modules[0].lessons[0].id = "first";
  assert.deepEqual(codes(checkSnapshot([renamed], before)), ["published-id-removed"]);
  assert.deepEqual(codes(checkSnapshot([], before)), ["published-id-removed"]);
});

test("broken links, unknown prerequisites and prerequisite cycles are found", () => {
  const knownIds = new Set(["demo", "b"]);
  assert.deepEqual(codes(checkReferences([withBody("See [x](#/course/nope).")], { knownIds })), ["broken-course-link"]);
  assert.deepEqual(codes(checkReferences([withBody("See [x](#/learn/demo/missing).")], { knownIds })), ["broken-lesson-link"]);
  assert.deepEqual(codes(checkReferences([course({ prerequisites: { courses: ["ghost"] } })], { knownIds })), ["unknown-prerequisite"]);
  const a = course({ prerequisites: { courses: ["b"] } });
  const b = course({ id: "b", prerequisites: { courses: ["demo"] } });
  assert.deepEqual(codes(prerequisiteCycles([a, b])), ["prerequisite-cycle"]);
});

test("answer keys that can't be right are found", () => {
  const bad = (q) => codes(checkAssessments(withCheck(q)));
  assert.ok(bad(single({ answer: 3 })).includes("bad-answer-key"));
  assert.ok(bad({ ...single(), type: "multi", answer: undefined, answers: [0, 0] }).includes("bad-answer-key"));
  assert.ok(bad(single({ options: ["Same", "Same", "Other"] })).includes("duplicate-option"));
  assert.ok(!bad(single({ options: ["ADA", "Ada", "ada"] })).includes("duplicate-option"), "case can be the point of a question");
  assert.ok(bad(single({ options: ["A", "B", "All of the above"] })).includes("positional-option"));
  assert.ok(bad(single({ feedback: ["No.", "It is.", "Correct: this is it."] })).includes("feedback-contradicts-key"));
  assert.ok(bad({ type: "debug", language: "python", code: "a = 1\nprint(b)", answerLine: 2, fix: "print(b)", prompt: "?" }).includes("fix-changes-nothing"));
  assert.ok(bad({ type: "code", language: "python", code: "x = 1", accept: ["1"], prompt: "?" }).includes("no-blank"));
});

test("select-all questions that always have the same number of right answers are found", () => {
  const multi = (n) => ({ type: "multi", prompt: `Question ${n}`, options: ["a", "b", "c", "d"], answers: n === 8 ? [0, 1, 2] : [0, 1], explain: "x", feedback: ["", "", "", ""] });
  const withMulti = (from, to) => {
    const c = course();
    c.modules[0].assessment.questions = Array.from({ length: to - from + 1 }, (_, i) => multi(from + i));
    return checkAssessments(c).filter((f) => f.code === "same-number-right").length;
  };
  assert.equal(withMulti(0, 7), 1);
  assert.equal(withMulti(1, 8), 0);
});

test("copied lessons and repeated questions are found", () => {
  const text = Array.from({ length: 120 }, (_, i) => `word${i}`).join(" ");
  assert.ok(codes(checkDuplicates([withBody(text), { ...withBody(text), id: "copy", title: "Copy" }])).includes("duplicate-lesson"));
  const c = course();
  c.final.questions.push({ ...c.final.questions[0] });
  assert.ok(codes(checkAssessments(c)).includes("duplicate-question"));
});

test("formatting faults are found, and ~~~ blocks may contain ```", () => {
  assert.ok(codes(checkFormatting(withBody("```js\nlet a;"))).includes("unclosed-fence"));
  assert.ok(codes(checkFormatting(withBody("This is the the end."))).includes("doubled-word"));
  assert.ok(codes(checkFormatting(withBody("| a | b |\n|---|---|\n| 1 |"))).includes("ragged-table"));
  const s = splitBody("~~~markdown\n```bash\nls\n```\n# Title\n~~~\nafter");
  assert.equal(s.fences.length, 1);
  assert.equal(s.prose, "after");
});

test("a review counts only for the content it covered, and critical findings always block", () => {
  const c = course();
  const none = new Set();
  const scores = { ...CRITERIA, technicalAccuracy: 20 };
  const review = { scores, total: 95, contentHash: contentHash(c), findings: [] };
  assert.deepEqual(checkReadiness(c, review, { legacy: none }), []);
  assert.deepEqual(codes(checkReadiness(c, null, { legacy: none })), ["no-review"]);
  assert.deepEqual(codes(checkReadiness({ ...c, title: "Changed" }, review, { legacy: none })), ["stale-review"]);
  assert.deepEqual(codes(checkReadiness(c, { ...review, total: 99 }, { legacy: none })), ["bad-total"]);
  const low = { ...review, scores: { ...scores, technicalAccuracy: 10 }, total: 85 };
  assert.equal(checkReadiness(c, low, { legacy: none })[0].level, "error");
  assert.equal(checkReadiness(c, low, { legacy: new Set(["demo"]) })[0].level, "warn");
  const critical = { ...review, findings: [{ severity: "critical", where: "one", status: "open" }] };
  assert.equal(checkReadiness(c, critical, { legacy: new Set(["demo"]) })[0].level, "error", "critical blocks legacy courses too");
});

test("examples are run, and a wrong stated output fails", async () => {
  const body = ["```javascript", "console.log(2 + 2); // 4", "```", "", "```javascript", "console.log(2 + 2); // 5", "```", "", "```python", "print(1 + 1)  # 2", "```", "", "```javascript", "document.title = 'x';", "```", "", "```sql", "SELECT 1;", "```"].join("\n");
  const examples = collectExamples(withBody(body));
  const { results } = await runExamples(examples);
  assert.deepEqual(results.map((r) => r.status), ["output-matched", "failed", "output-matched", "syntax-only", "executed"]);
  const key = `demo/one#1@${codeHash("console.log(2 + 2); // 5\n")}`;
  const again = await runExamples(examples, { exceptions: { [key]: "wrong on purpose", "demo/one#0@0000000000": "stale" } });
  assert.equal(again.results[1].status, "not-run");
  assert.deepEqual(again.staleExceptions, ["demo/one#0@0000000000"]);
});

test("examples can't write files or start processes", async () => {
  const js = (code) => ({ kind: "body", course: "demo", where: "x", lang: "javascript", code, before: [], context: "" });
  const { results } = await runExamples([js('require("node:fs").writeFileSync("/tmp/curriculum-escape", "x")'), js('require("node:child_process").execSync("id")')]);
  for (const r of results) assert.notEqual(r.status, "executed");
});

test("stated output: values are compared, remarks are not", () => {
  assert.equal(statedOutput("javascript", "log(1)\n// Output:\n// 1").block, "1");
  assert.equal(compareInline("3 (a number)", "3"), "same");
  assert.equal(compareInline("'ab'", "ab"), "same");
  assert.equal(compareInline("4", "5"), "different");
  assert.equal(compareInline("still the old value", "5"), "prose");
});

test("the blind export shuffles options, and grading maps an answer back to the option it names", async () => {
  const { execFileSync } = await import("node:child_process");
  const { mkdtempSync, readFileSync, writeFileSync } = await import("node:fs");
  const { tmpdir } = await import("node:os");
  const id = "uiux-fundamentals"; // writes every correct option first
  const dir = mkdtempSync(`${tmpdir()}/review-kit-`);
  const kit = (...args) => execFileSync(process.execPath, ["scripts/curriculum/review-kit.mjs", ...args], { encoding: "utf8" });
  const { questionsOf } = await import("../scripts/curriculum/static-checks.mjs");
  const c = (await import(`../content/courses/${id}.js`)).default;
  kit("export", dir, id);
  const blind = Object.fromEntries(readFileSync(`${dir}/${id}.blind.md`, "utf8").split("\n### ").slice(1).map((s) => [s.split("  (")[0], s]));
  const singles = questionsOf(c).filter(({ q }) => q.options && Number.isInteger(q.answer));
  const answers = {};
  for (const { q, where } of singles) {
    const line = blind[where].split("\n").find((l) => l.replace(/^\[\d+\] /, "") === q.options[q.answer] && /^\[\d+\] /.test(l));
    answers[where] = Number(line.match(/^\[(\d+)\]/)[1]);
  }
  assert.ok(new Set(Object.values(answers)).size > 1, "the correct option must not always come first");
  writeFileSync(`${dir}/${id}.answers.json`, JSON.stringify(answers));
  kit("grade", dir, id);
  assert.equal(JSON.parse(readFileSync(`${dir}/${id}.blind-result.json`, "utf8")).agreed, singles.length);
});

test("an example cannot write outside its temporary folder", async () => {
  const { existsSync, rmSync } = await import("node:fs");
  const { homedir } = await import("node:os");
  const probe = `${homedir()}/.curriculum-sandbox-probe`;
  const attempts = [`require("node:fs").writeFileSync(${JSON.stringify(probe)}, "x");`, `open(${JSON.stringify(probe)}, "w").write("x")`];
  const { results: [js, py] } = await runExamples(collectExamples(withBody(`\`\`\`javascript\n${attempts[0]}\n\`\`\`\n\n\`\`\`python\n${attempts[1]}\n\`\`\``)));
  const escaped = existsSync(probe);
  rmSync(probe, { force: true });
  assert.equal(js.status, "failed");
  if (process.platform === "darwin") {
    assert.equal(py.status, "failed");
    assert.equal(escaped, false);
  }
});

test("fragments and transcripts are recognised, and broken ones still fail", async () => {
  const blocks = [
    ["python", 'elif kind == "A":\n    x = 1'], ["python", 'elif kind == "A"\n    x = 1'],
    ["javascript", "async scheduled(event, env) {\n  await env.go();\n},"], ["javascript", "async scheduled(event env) {\n  await env.go();\n},"],
    ["bash", "$ whoami\nana (uid 1)"], ["bash", "$ echo (\nana"],
  ];
  const { results } = await runExamples(collectExamples(withBody(blocks.map(([l, c]) => `\`\`\`${l}\n${c}\n\`\`\``).join("\n\n"))));
  assert.deepEqual(results.map((r) => r.status), ["syntax-only", "failed", "syntax-only", "failed", "syntax-only", "failed"]);
});
