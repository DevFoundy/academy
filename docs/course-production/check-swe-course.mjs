#!/usr/bin/env node
/*
 * Track checker for the Software Engineering expansion courses.
 * Complements scripts/validate-content.mjs (schema + code exercises) with:
 *
 *  1. the PUBLISHED bar, even while a course is still `status: "draft"`
 *     (draft status makes the validator skip word counts, lesson minimums and
 *     question-type checks, so we validate a copy with status "published");
 *  2. track conventions (15–25 lessons, 450–950 prose words per lesson, an
 *     exercise in every lesson, per-option feedback, diagrams, capstone depth);
 *  3. EXECUTION of everything a learner is told will run:
 *       - every ```javascript and ```python fence in lesson bodies,
 *       - `predict` exercises (actual output must equal an accepted answer),
 *       - `code` questions (each accepted answer substituted into the blank),
 *       - `debug` questions (the fixed program must run);
 *  4. the answer-cue lint from the remediation branch, when ASSESSMENT_LINT
 *     points at a copy of scripts/assessment-lint.mjs (that file is not on main).
 *
 *   node docs/course-production/check-swe-course.mjs content/courses/<id>.js
 *   ASSESSMENT_LINT=/abs/path/assessment-lint.mjs node docs/course-production/check-swe-course.mjs <file>
 *
 * Snippet conventions (see software-engineering.md):
 *  - Every JS/Python fence must run on its own in a fresh scope (browser-safe JS:
 *    no require/import, no timers, no async I/O; Python stdlib only).
 *  - A fence may end with an expected-output comment block, which is compared
 *    exactly with what the code prints:
 *        // Output:            # Output:
 *        // 42                 # 42
 *  - Exceptions live in docs/course-production/swe-snippets/<course-id>.json:
 *        { "<lesson-id>#<n>": "reason it cannot run (e.g. deliberately incomplete)",
 *          "<lesson-id>#<n>": { "prepend": [0] },        // run after fence 0 of the same lesson
 *          "q:<where>": "reason" }                        // a code/debug question
 *    <n> counts JS/Python fences within the lesson from 0.
 */
import { pathToFileURL, fileURLToPath } from "node:url";
import { readFileSync, existsSync } from "node:fs";
import { sandboxedSpawn } from "../../scripts/sandboxed-spawn.mjs";
import path from "node:path";
import vm from "node:vm";
import { validateCourse, countWords, courseStats } from "../../src/core/schema.js";
import { ROSTER } from "../../content/roster.js";
import { DRAFTS } from "../../content/drafts.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
const TRACK = "Software Engineering";
const file = process.argv[2];
if (!file) {
  console.error("usage: check-swe-course.mjs content/courses/<id>.js");
  process.exit(2);
}
const c = (await import(pathToFileURL(path.resolve(file)).href)).default;
const errors = [];
const notes = [];
const allowPath = path.join(here, "swe-snippets", `${c.id}.json`);
const allow = existsSync(allowPath) ? JSON.parse(readFileSync(allowPath, "utf8")) : {};
const usedAllow = new Set();

/* ------------------------------------------------------------ runners */

function runJs(code) {
  const out = [];
  const fmt = (v) => (typeof v === "string" ? v : v === undefined ? "undefined" : typeof v === "function" ? `[Function ${v.name}]` : (() => { try { return JSON.stringify(v); } catch { return String(v); } })());
  const log = (...a) => out.push(a.map(fmt).join(" "));
  const ctx = vm.createContext({ console: { log, info: log, warn: log, error: log } });
  try {
    new vm.Script(code, { filename: "snippet.js" }).runInContext(ctx, { timeout: 3000 });
    return { ok: true, output: out.join("\n") };
  } catch (e) {
    return { ok: false, output: out.join("\n"), error: `${e && e.name}: ${e && e.message}` };
  }
}

function runPy(code) {
  const res = sandboxedSpawn("python3", ["-I", "-c", code], { encoding: "utf8", timeout: 10000 });
  if (res.error) return { ok: false, output: "", error: String(res.error) };
  return res.status === 0 ? { ok: true, output: res.stdout.replace(/\n$/, "") } : { ok: false, output: res.stdout, error: (res.stderr || "").trim().split("\n").slice(-1)[0] };
}

const run = (lang, code) => (lang === "python" ? runPy(code) : runJs(code));
const normOut = (s) => String(s).split("\n").map((l) => l.trimEnd()).join("\n").trim();

/** Expected output from a trailing "// Output:" or "# Output:" comment block. */
function expectedOutput(lang, code) {
  const mark = lang === "python" ? "#" : "//";
  const lines = code.replace(/\s+$/, "").split("\n");
  const idx = lines.map((l) => l.trim()).lastIndexOf(`${mark} Output:`);
  if (idx < 0) return null;
  const tail = lines.slice(idx + 1);
  if (!tail.every((l) => l.trim().startsWith(mark))) return null;
  return tail.map((l) => l.trim().slice(mark.length).replace(/^ /, "")).join("\n");
}

const RUNNABLE = new Set(["javascript", "js", "python"]);
const fences = (body) => [...String(body).matchAll(/```([a-z]*)[^\n]*\n([\s\S]*?)```/g)].map((m) => ({ lang: m[1] === "js" ? "javascript" : m[1], code: m[2] }));

/* ------------------------------------------------------------ 1. published bar */

const known = new Set([...ROSTER, ...DRAFTS.map((d) => d.id)]);
const pub = validateCourse({ ...c, status: "published" }, { knownCourseIds: known });
pub.errors.forEach((e) => errors.push(`published bar: ${e}`));
pub.warnings.forEach((w) => errors.push(`published bar (warning treated as error): ${w}`));
if (!["draft", "published"].includes(c.status)) errors.push(`status must be "draft" or "published" (is "${c.status}")`);
if (c.track !== TRACK) errors.push(`track must be "${TRACK}"`);
if (!ROSTER.includes(c.id)) errors.push(`${c.id} is not in content/roster.js`);
for (const id of c.prerequisites?.courses || []) if (!ROSTER.includes(id)) errors.push(`prerequisite ${id} is not a roster id`);

/* ------------------------------------------------------------ 2. conventions */

const stats = courseStats(c);
if (stats.lessons < 15 || stats.lessons > 25) errors.push(`${stats.lessons} lessons (want 15–25)`);
if (stats.hours >= 40) errors.push(`computed ${stats.hours} h (tests require < 40)`);
if ((c.glossary || []).length < 12) errors.push(`glossary needs ≥ 12 terms (has ${(c.glossary || []).length})`);
if ((c.resources || []).length < 4) errors.push("resources needs ≥ 4");
const MC = new Set(["single", "scenario", "multi"]);
const urls = new Set((c.resources || []).map((r) => r.url));
const appLinks = new Set();
const collect = (s) => {
  for (const m of String(s).matchAll(/\]\((https:\/\/[^)\s]+)\)/g)) urls.add(m[1]);
  for (const m of String(s).matchAll(/\]\(#\/course\/([a-z0-9-]+)\)/g)) appLinks.add(m[1]);
};
const qTypes = {};
const checkQ = (q, where) => {
  qTypes[q.type] = (qTypes[q.type] || 0) + 1;
  if (MC.has(q.type) && (!Array.isArray(q.feedback) || q.feedback.length !== q.options.length)) errors.push(`${where}: needs per-option feedback`);
  if (q.type === "short" && (q.keyPoints || []).length < 3) errors.push(`${where}: short needs ≥ 3 keyPoints`);
  if (q.type === "fill" && (q.accept || []).length < 2) errors.push(`${where}: fill should accept ≥ 2 variants`);
  if (q.type === "multi" && q.options.length < 4) errors.push(`${where}: multi needs ≥ 4 options`);
  if ((q.type === "single" || q.type === "scenario") && q.options.length < 3) errors.push(`${where}: needs ≥ 3 options`);
  collect(q.prompt);
  collect(q.scenario || "");
  // code questions: every accepted answer must make a runnable program
  if (q.type === "code" && RUNNABLE.has(q.language)) {
    const key = `q:${where}`;
    if (allow[key] !== undefined) usedAllow.add(key);
    else for (const a of q.accept) {
      const r = run(q.language === "js" ? "javascript" : q.language, q.code.replace("____", a));
      if (!r.ok) errors.push(`${where}: accepted answer ${JSON.stringify(a)} does not run — ${r.error}`);
    }
  }
  if (q.type === "debug" && RUNNABLE.has(q.language)) {
    const key = `q:${where}`;
    const lines = q.code.split("\n");
    if (!(typeof q.fix === "string" && q.fix.trim())) errors.push(`${where}: debug needs a fix line`);
    else if (lines[q.answerLine - 1].trim() === q.fix.trim()) errors.push(`${where}: fix is identical to the faulty line`);
    else if (allow[key] !== undefined) usedAllow.add(key);
    else {
      const indent = lines[q.answerLine - 1].match(/^\s*/)[0];
      lines[q.answerLine - 1] = indent + q.fix.trim();
      const r = run(q.language, lines.join("\n"));
      if (!r.ok) errors.push(`${where}: fixed program does not run — ${r.error}`);
    }
  }
};

let diagrams = 0;
let snippetsRun = 0;
let snippetsChecked = 0;
const exTypes = {};
(c.modules || []).forEach((m, mi) => {
  if ((m.lessons || []).length < 2 || m.lessons.length > 5) errors.push(`module ${m.id}: ${m.lessons.length} lessons (want 2–5)`);
  (m.lessons || []).forEach((l, li) => {
    const w = `M${mi + 1}L${li + 1} ${l.id}`;
    const words = countWords(l.body);
    if (words < 450 || words > 950) errors.push(`${w}: ${words} prose words (want 450–950)`);
    if (/\bIn this lesson,? (we|you) will\b/i.test(l.body)) errors.push(`${w}: filler opening`);
    if (/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(l.body)) errors.push(`${w}: emoji in body`);
    for (const k of ["objectives", "takeaways"]) {
      const n = (l[k] || []).length;
      if (n < 2 || n > 4) errors.push(`${w}: ${k} has ${n} (want 2–4)`);
    }
    if ((l.keyTerms || []).length < 2) errors.push(`${w}: keyTerms needs ≥ 2`);
    const nCheck = (l.check || []).length;
    if (nCheck < 2 || nCheck > 3) errors.push(`${w}: ${nCheck} checks (want 2–3)`);
    (l.check || []).forEach((q, qi) => checkQ(q, `${l.id}:check:${qi}`));
    if (!l.exercise) errors.push(`${w}: no exercise`);
    else {
      exTypes[l.exercise.type] = (exTypes[l.exercise.type] || 0) + 1;
      const ex = l.exercise;
      if (ex.type === "predict") {
        const lang = ex.language === "js" ? "javascript" : ex.language;
        const r = run(lang, ex.code);
        if (!r.ok) errors.push(`${w}: predict code fails — ${r.error}`);
        else if (!ex.accept.some((a) => normOut(a) === normOut(r.output))) errors.push(`${w}: predict output ${JSON.stringify(r.output)} matches no accepted answer ${JSON.stringify(ex.accept)}`);
      }
      collect(ex.prompt);
    }
    collect(l.body);
    (l.resources || []).forEach((r) => urls.add(r.url));
    // execute fenced code
    const all = fences(l.body);
    diagrams += all.filter((f) => f.lang === "text").length;
    all.filter((f) => f.lang === "text").forEach((f, n) => {
      const wide = Math.max(...f.code.split("\n").map((s) => [...s].length));
      if (wide > 64) errors.push(`${w}: text diagram #${n} is ${wide} chars wide (max 64, for mobile)`);
    });
    const runnable = all.filter((f) => RUNNABLE.has(f.lang));
    runnable.forEach((f, n) => {
      const key = `${l.id}#${n}`;
      const rule = allow[key];
      if (typeof rule === "string") return usedAllow.add(key);
      let code = f.code;
      if (rule && Array.isArray(rule.prepend)) {
        usedAllow.add(key);
        code = rule.prepend.map((i) => runnable[i].code).join("\n") + "\n" + code;
      }
      const r = run(f.lang, code);
      snippetsRun++;
      if (!r.ok) return errors.push(`${w}: ${f.lang} fence #${n} throws — ${r.error}`);
      const want = expectedOutput(f.lang, f.code);
      if (want !== null) {
        snippetsChecked++;
        // With prepended fences, only compare the tail printed by this fence.
        const got = normOut(r.output);
        if (!(rule && rule.prepend ? got.endsWith(normOut(want)) : got === normOut(want))) errors.push(`${w}: ${f.lang} fence #${n} prints ${JSON.stringify(got)}, its Output comment says ${JSON.stringify(normOut(want))}`);
      }
    });
  });
  const qs = m.assessment?.questions || [];
  if (qs.length < 5 || qs.length > 8) errors.push(`module ${m.id}: assessment has ${qs.length} questions (want 5–8)`);
  if (new Set(qs.map((q) => q.type)).size < 3) errors.push(`module ${m.id}: assessment uses < 3 question types`);
  qs.forEach((q, qi) => checkQ(q, `${m.id}:assessment:${qi}`));
});
const fq = c.final?.questions || [];
if (fq.length < 12 || fq.length > 15) errors.push(`final has ${fq.length} questions (want 12–15)`);
fq.forEach((q, qi) => checkQ(q, `final:${qi}`));
if (diagrams < 5) errors.push(`only ${diagrams} \`\`\`text diagrams (want ≥ 5 across the course)`);

const p = c.project || {};
if ((p.requirements || []).length < 6) errors.push("project.requirements ≥ 6");
if ((p.milestones || []).length < 4) errors.push("project.milestones ≥ 4");
if ((p.testCases || []).length < 4) errors.push("project.testCases ≥ 4");
if ((p.rubric || []).length < 5) errors.push("project.rubric ≥ 5");
if (!(p.estimatedMinutes >= 600 && p.estimatedMinutes <= 1200)) errors.push(`project.estimatedMinutes ${p.estimatedMinutes} (want 600–1200 for a portfolio capstone)`);
const sn = (p.stretch || []).length;
if (sn < 2 || sn > 4) errors.push(`project.stretch has ${sn} (want 2–4)`);
collect(p.brief || "");

for (const id of appLinks) if (!known.has(id) && !ROSTER.includes(id)) errors.push(`in-app link to unknown course: ${id}`);
for (const k of Object.keys(allow)) if (!usedAllow.has(k)) errors.push(`allow-list entry ${k} matched nothing (stale)`);
const exCounts = Object.values(exTypes);
if (exCounts.length && Math.max(...exCounts) > Math.ceil(stats.lessons * 0.5)) notes.push(`exercise types unbalanced: ${JSON.stringify(exTypes)}`);
if ((exTypes.code || 0) < 4) errors.push(`only ${exTypes.code || 0} runnable code exercises (want ≥ 4)`);

/* ------------------------------------------------------------ 4. answer-cue lint */

if (process.env.ASSESSMENT_LINT) {
  const lint = await import(pathToFileURL(process.env.ASSESSMENT_LINT).href);
  const res = lint.evaluate(lint.analyseCourse(c));
  for (const [k, v] of Object.entries(res)) if (v) errors.push(`lint ${k}: ${v}`);
} else notes.push("ASSESSMENT_LINT not set: answer-cue lint skipped");

/* ------------------------------------------------------------ report */

console.log(`${c.id}: ${stats.modules} modules, ${stats.lessons} lessons, ${stats.words} words, ${stats.questions} questions, ${stats.exercises} exercises, ${stats.hours} h`);
console.log(`exercise types: ${JSON.stringify(exTypes)}  question types: ${JSON.stringify(qTypes)}`);
console.log(`snippets executed: ${snippetsRun} (${snippetsChecked} with checked output), allow-listed: ${usedAllow.size}, diagrams: ${diagrams}, external URLs: ${urls.size}`);
if (process.argv.includes("--urls")) [...urls].sort().forEach((u) => console.log(`  url ${u}`));
notes.forEach((n) => console.log(`  note: ${n}`));
errors.forEach((e) => console.log(`  ✗ ${e}`));
console.log(errors.length ? `✗ ${errors.length} error(s)` : "✓ track checks passed");
process.exit(errors.length ? 1 : 0);
