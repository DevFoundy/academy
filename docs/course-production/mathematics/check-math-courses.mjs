#!/usr/bin/env node
/*
 * Verification suite for the Mathematics track (see ../mathematics.md).
 *
 *   node docs/course-production/mathematics/check-math-courses.mjs [--python <bin>] [--skip-python] [course-id ...]
 *
 * For each course:
 *  1. validates it AS IF published: zero schema errors and zero warnings;
 *  2. checks track metadata, lesson count (15–25) and the lesson section structure;
 *  3. checks renderer/notation rules (bare *, ||, stray table rows, keyboard pipe in P(A|B));
 *  4. checks option-length cues (same rule as tests/learning-science.test.mjs);
 *  5. runs every ```python block and compares stdout with a directly following ```text block;
 *  6. runs verification/<id>.py, which recomputes every numeric answer in the course.
 * Exits 1 on any failure.
 */
import { sandboxedSpawn } from "../../../scripts/sandboxed-spawn.mjs";
import { existsSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { validateCourse } from "../../../src/core/schema.js";
import { markdown, inline } from "../../../src/core/markdown.js";
import { ROSTER } from "../../../content/roster.js";
import { DRAFTS } from "../../../content/drafts.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../../..");
export const MATH_COURSES = ["discrete-mathematics", "linear-algebra-for-computing-and-ai", "probability-and-statistics-for-cs", "calculus-for-machine-learning"];
export const SECTIONS = ["## Worked example", "## In code", "## Common mistakes", "## Practice problems", "## Solutions"];

const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args.splice(i, 2)[1] : null; };
const flag = (name) => { const i = args.indexOf(name); if (i >= 0) args.splice(i, 1); return i >= 0; };
const python = opt("--python") || "python3";
const skipPython = flag("--skip-python");
const ids = args.length ? args : MATH_COURSES;

const isChoice = (q) => q.type === "single" || q.type === "scenario";
const len = (s) => String(s).replace(/[`*_]/g, "").trim().length;
function rankHit(q, r) {
  const L = q.options.map(len);
  const target = [...L].sort((a, b) => b - a)[r - 1];
  if (target === undefined) return 0;
  const tied = L.flatMap((x, i) => (x === target ? [i] : []));
  return tied.includes(q.answer) ? 1 / tied.length : 0;
}

/** Split markdown into prose lines (with fenced code and inline code removed) for notation checks. */
function proseLines(body) {
  const out = [];
  let inFence = false;
  for (const line of String(body).split("\n")) {
    if (/^```/.test(line)) { inFence = !inFence; out.push(""); continue; }
    out.push(inFence ? "" : line.replace(/`[^`]*`/g, "`x`"));
  }
  return out;
}

export function notationProblems(text) {
  const problems = [];
  const lines = proseLines(text);
  lines.forEach((l, i) => {
    const noBold = l.replace(/\*\*[^*]+\*\*/g, "B").replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?![*\w])/g, "$1I");
    if (/\*/.test(noBold.replace(/^\s*\*\s+/, ""))) problems.push(`stray * in prose: "${l.trim().slice(0, 80)}"`);
    if (/\|\|/.test(l)) problems.push(`"||" in prose (use ‖ for norms): "${l.trim().slice(0, 80)}"`);
    if (/P\([^)]*\|[^)]*\)/.test(l)) problems.push(`keyboard pipe in conditional probability (use ∣): "${l.trim().slice(0, 80)}"`);
    const isRow = (s) => /^\s*\|.*\|\s*$/.test(s || "");
    const isSep = (s) => /^\s*\|?[\s:-]+\|[\s|:-]*$/.test(s || "");
    if (isRow(l)) {
      // walk back to the start of this run of rows; it must be a header followed by a separator
      let s = i;
      while (s > 0 && isRow(lines[s - 1])) s--;
      if (!isSep(lines[s + 1])) problems.push(`line looks like a table row but is not in a table: "${l.trim().slice(0, 80)}"`);
    }
    if (/\\[a-zA-Z]+\{/.test(l) || /\$[^$\s][^$]*\$/.test(l)) problems.push(`LaTeX-looking markup: "${l.trim().slice(0, 80)}"`);
  });
  return problems;
}

function pythonBlocks(body) {
  const blocks = [];
  const re = /```(\w*)[^\n]*\n([\s\S]*?)```/g;
  const all = [...String(body).matchAll(re)].map((m) => ({ lang: m[1], code: m[2], start: m.index, end: m.index + m[0].length }));
  all.forEach((b, i) => {
    if (b.lang !== "python") return;
    const next = all[i + 1];
    const expected = next && next.lang === "text" && /^\s*$/.test(String(body).slice(b.end, next.start)) ? next.code : null;
    blocks.push({ code: b.code, expected });
  });
  return blocks;
}

const normOut = (s) => String(s).replace(/\r/g, "").split("\n").map((l) => l.replace(/\s+$/, "")).join("\n").replace(/\n+$/, "");

async function checkCourse(id, failures) {
  const file = path.join(root, "content/courses", `${id}.js`);
  const fail = (msg) => failures.push(`${id}: ${msg}`);
  if (!existsSync(file)) { fail("course file missing"); return null; }
  const course = (await import(pathToFileURL(file).href + `?t=${Date.now()}`)).default;
  const known = new Set([...ROSTER, ...DRAFTS.map((d) => d.id), ...MATH_COURSES]);

  // 1. publish-readiness
  if (course.status !== "draft") fail(`status is "${course.status}"; the track stays draft pending academic review`);
  const asPublished = validateCourse({ ...course, status: "published" }, { knownCourseIds: known });
  asPublished.errors.forEach((e) => fail(`[as published] ${e}`));
  asPublished.warnings.forEach((w) => fail(`[as published, warning] ${w}`));
  if (!(asPublished.stats.hours > 1 && asPublished.stats.hours < 40)) fail(`${asPublished.stats.hours} h is outside the 1–40 h test bound`);

  // 2. metadata and structure
  if (course.school !== "cs" || course.track !== "Mathematics") fail('school must be "cs" and track "Mathematics"');
  const lessons = course.modules.flatMap((m) => m.lessons);
  if (lessons.length < 15 || lessons.length > 25) fail(`${lessons.length} lessons (need 15–25)`);
  for (const l of lessons) {
    const body = String(l.body);
    if (!/^\*\*Builds on:\*\*/.test(body.trim())) fail(`${l.id}: body must start with "**Builds on:**"`);
    let at = -1;
    for (const h of SECTIONS) {
      const k = body.indexOf(`\n${h}\n`);
      if (k < 0) fail(`${l.id}: missing section "${h}"`);
      else if (k < at) fail(`${l.id}: section "${h}" is out of order`);
      else at = k;
    }
    if (!l.exercise) fail(`${l.id}: no exercise`);
    if (l.exercise?.type === "code" && l.exercise.language === "python" && /\b(import|from)\s+(numpy|scipy|sympy|matplotlib|pandas)\b/.test(l.exercise.solution + l.exercise.starter))
      fail(`${l.id}: runnable exercise imports a package the in-browser runner cannot load`);
    // 3. notation
    notationProblems(body).forEach((p) => fail(`${l.id}: ${p}`));
    // 3b. rendered output: no markdown markers may survive the real renderer (e.g. bold wrapping inline code)
    const html = markdown(body).replace(/<pre>[\s\S]*?<\/pre>/g, "").replace(/<code>[\s\S]*?<\/code>/g, "");
    if (/\*\*|```|^:::/m.test(html)) fail(`${l.id}: unrendered markdown survives markdown(): "${(html.match(/.{0,40}(\*\*|```|:::).{0,40}/) || [""])[0]}"`);
  }
  const allQs = [...lessons.flatMap((l) => l.check || []), ...course.modules.flatMap((m) => m.assessment.questions), ...course.final.questions];
  for (const q of allQs) {
    const text = [q.prompt, q.scenario, q.explain, ...(q.options || []), ...(q.feedback || [])].filter(Boolean).join("\n");
    notationProblems(text).forEach((p) => fail(`question "${String(q.prompt).slice(0, 40)}…": ${p}`));
    for (const t of [q.prompt, ...(q.options || []), ...(q.feedback || [])]) if (/\*\*/.test(inline(t).replace(/<code>[\s\S]*?<\/code>/g, ""))) fail(`question "${String(q.prompt).slice(0, 40)}…": unrendered ** in "${String(t).slice(0, 60)}"`);
    if (isChoice(q) || q.type === "multi") if (!Array.isArray(q.feedback)) fail(`question "${String(q.prompt).slice(0, 50)}…" has no per-option feedback`);
    if ((q.type === "fill" || q.type === "code") && (q.accept || []).some((a) => a.includes("−")) && !(q.accept || []).some((a) => a.includes("-")))
      fail(`question "${String(q.prompt).slice(0, 50)}…": accept[] has a Unicode minus but no ASCII "-" form`);
  }

  // 4. option-length cues
  for (const [aid, a] of [...course.modules.map((m) => [m.id, m.assessment]), ["final", course.final]]) {
    const scored = a.questions.filter((q) => q.type !== "short").length;
    for (let r = 1; r <= 5; r++) {
      const hits = a.questions.filter(isChoice).reduce((s, q) => s + rankHit(q, r), 0);
      if (hits / scored >= (a.passMark ?? 0.7)) fail(`${aid}: always picking length-rank ${r} would pass`);
    }
  }
  const choice = allQs.filter(isChoice);
  for (let r = 1; r <= 4; r++) {
    const share = choice.reduce((s, q) => s + rankHit(q, r), 0) / choice.length;
    if (share > 0.4 || share < 0.1) fail(`key is length-rank ${r} in ${Math.round(share * 100)}% of ${choice.length} choice questions (allowed 10–40%)`);
  }

  // 5–6. Python
  if (skipPython) return { lessons: lessons.length, blocks: 0 };
  const cwd = mkdtempSync(path.join(tmpdir(), "mathchk-"));
  let blocks = 0;
  for (const l of lessons) {
    for (const [bi, b] of pythonBlocks(l.body).entries()) {
      if (/^\s*#\s*not-run\b/.test(b.code)) continue;
      blocks++;
      const r = sandboxedSpawn(python, ["-c", b.code], { cwd, encoding: "utf8", timeout: 120000, env: { ...process.env, MPLBACKEND: "Agg", PYTHONHASHSEED: "0" } });
      if (r.status !== 0) { fail(`${l.id} python block ${bi + 1} failed: ${(r.stderr || r.error?.message || "").trim().split("\n").slice(-2).join(" | ")}`); continue; }
      if (b.expected !== null && normOut(r.stdout) !== normOut(b.expected))
        fail(`${l.id} python block ${bi + 1}: printed output differs from the text block\n      expected: ${JSON.stringify(normOut(b.expected).slice(0, 300))}\n      actual:   ${JSON.stringify(normOut(r.stdout).slice(0, 300))}`);
    }
  }
  const verifier = path.join(here, "verification", `${id}.py`);
  if (!existsSync(verifier)) fail(`verification/${id}.py is missing`);
  else {
    const r = sandboxedSpawn(python, [verifier], { encoding: "utf8", timeout: 600000 });
    if (r.status !== 0) fail(`verification/${id}.py failed:\n${(r.stdout + r.stderr).trim().split("\n").slice(-15).join("\n")}`);
    else console.log(`  ${id}: ${r.stdout.trim().split("\n").pop()}`);
  }
  return { lessons: lessons.length, blocks };
}

async function main() {
  let failed = false;
  for (const id of ids) {
    const failures = [];
    const info = await checkCourse(id, failures);
    console.log(`${failures.length ? "✗" : "✓"} ${id}${info ? `  ${info.lessons} lessons · ${info.blocks} python blocks run` : ""}`);
    failures.forEach((f) => console.log("   ", f));
    if (failures.length) failed = true;
  }
  if (failed) process.exit(1);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
