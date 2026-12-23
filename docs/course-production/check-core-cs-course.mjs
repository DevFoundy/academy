#!/usr/bin/env node
/*
 * Track-convention checker for the Core Computer Science expansion
 * (operating-systems-fundamentals, computer-networks, compilers-interpreters,
 * advanced-algorithms-data-structures). Complements scripts/validate-content.mjs
 * (schema + exercise execution) with the stricter rules in
 * core-computer-science-brief.md.
 *
 *   node docs/course-production/check-core-cs-course.mjs content/courses/<id>.js [...]
 *
 * What it checks:
 *  - the course passes the published schema bar with zero errors
 *  - 15–25 lessons; every lesson has an exercise, a worked example and a text diagram
 *  - every ```python and ```javascript block in lesson bodies runs as a standalone
 *    program (exit 0, 30 s limit); an ```output block directly after it must equal its stdout
 *  - every predict exercise's accepted answer equals the real output of its code
 *  - choice questions carry per-option feedback that never names an option by letter or position
 *  - option LENGTH gives nothing away (Learning Science rule, applied to this track)
 */
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { fileURLToPath, pathToFileURL } from "node:url";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { validateCourse, countWords, courseStats, AUTO_SCORED } from "../../src/core/schema.js";

const SANDBOX = fileURLToPath(new URL("../../scripts/sandbox-run.sh", import.meta.url));
const TRACK = "Core Computer Science";
const FENCE = /```([a-z]*)[^\n]*\n([\s\S]*?)```/g;
const LETTER_REF = /\b(option|answer|choice)\s+[A-D]\b|\(\s?[a-d]\s?\)|\bthe (first|second|third|fourth|last) (option|answer|choice)\b/i;
const isChoice = (q) => q.type === "single" || q.type === "scenario";
const len = (s) => String(s).replace(/[`*_]/g, "").trim().length;

function rankHit(q, r) {
  const L = q.options.map(len);
  const target = [...L].sort((a, b) => b - a)[r - 1];
  if (target === undefined) return 0;
  const tied = L.flatMap((x, i) => (x === target ? [i] : []));
  return tied.includes(q.answer) ? 1 / tied.length : 0;
}

export function runProgram(language, code) {
  const dir = mkdtempSync(path.join(tmpdir(), "cs-"));
  const cmd = language === "python" ? ["python3", "-I", "-c", code] : ["node", "--input-type=module", "-e", code];
  const res = process.platform === "darwin" ? spawnSync(SANDBOX, [dir, ...cmd], { encoding: "utf8", timeout: 30_000 }) : spawnSync(cmd[0], cmd.slice(1), { encoding: "utf8", timeout: 30_000 });
  rmSync(dir, { recursive: true, force: true });
  return { ok: res.status === 0 && !res.error, stdout: res.stdout || "", stderr: (res.stderr || String(res.error || "")).trim() };
}

/** Lesson-body programs: [{ language, code, expected|null }] in document order. */
export function bodyPrograms(body) {
  const blocks = [...String(body).matchAll(FENCE)].map((m) => ({ lang: m[1], code: m[2], end: m.index + m[0].length, start: m.index }));
  const out = [];
  blocks.forEach((b, i) => {
    if (b.lang !== "python" && b.lang !== "javascript") return;
    const next = blocks[i + 1];
    const adjacent = next && next.lang === "output" && /^\s*$/.test(String(body).slice(b.end, next.start));
    out.push({ language: b.lang, code: b.code, expected: adjacent ? next.code : null });
  });
  return out;
}

const norm = (s) => s.replace(/[ \t]+$/gm, "").replace(/\s+$/, "");

export function checkCourse(c) {
  const errors = [];
  const notes = [];
  if (c.school !== "cs") errors.push(`school must be "cs"`);
  if (c.track !== TRACK) errors.push(`track must be "${TRACK}"`);
  const bar = validateCourse({ ...c, status: "published" });
  bar.errors.forEach((e) => errors.push(`publication bar: ${e}`));
  bar.warnings.forEach((w) => errors.push(`publication bar warning: ${w}`));
  const stats = courseStats(c);
  if (stats.lessons < 15 || stats.lessons > 25) errors.push(`needs 15–25 lessons (has ${stats.lessons})`);

  let programs = 0;
  let verifiedOutputs = 0;
  for (const m of c.modules) {
    for (const l of m.lessons) {
      const where = `${m.id}/${l.id}`;
      const words = countWords(l.body);
      if (words < 450 || words > 1300) errors.push(`${where}: body is ${words} words (450–1300)`);
      if (!/```text\n/.test(l.body)) errors.push(`${where}: no \`\`\`text diagram`);
      if (!/^##+ Worked example/m.test(l.body)) errors.push(`${where}: no "## Worked example" section`);
      if (!l.exercise) errors.push(`${where}: no exercise`);
      for (const p of bodyPrograms(l.body)) {
        programs++;
        const r = runProgram(p.language, p.code);
        if (!r.ok) errors.push(`${where}: ${p.language} block fails: ${r.stderr.split("\n").slice(-2).join(" ")}`);
        else if (p.expected !== null) {
          if (norm(r.stdout) !== norm(p.expected)) errors.push(`${where}: shown output differs from real output\n--- shown\n${p.expected}\n--- real\n${r.stdout}`);
          else verifiedOutputs++;
        }
      }
      const ex = l.exercise;
      if (ex && ex.type === "predict" && (ex.language === "python" || ex.language === "javascript")) {
        const r = runProgram(ex.language, ex.code);
        if (!r.ok) errors.push(`${where}: predict code fails: ${r.stderr}`);
        else if (!ex.accept.some((a) => norm(a) === norm(r.stdout))) errors.push(`${where}: predict accept ${JSON.stringify(ex.accept)} != real output ${JSON.stringify(r.stdout)}`);
        else verifiedOutputs++;
      }
    }
  }

  const sets = [...c.modules.map((m) => [m.id, m.assessment]), ["final", c.final]];
  const allQs = [...c.modules.flatMap((m) => [...m.lessons.flatMap((l) => l.check || []), ...m.assessment.questions]), ...c.final.questions];
  allQs.forEach((q, i) => {
    if (["single", "scenario", "multi"].includes(q.type) && !(Array.isArray(q.feedback) && q.feedback.length === q.options.length)) errors.push(`question "${q.prompt.slice(0, 50)}": per-option feedback missing`);
    const text = [q.explain, ...(q.feedback || [])].join(" ");
    if (LETTER_REF.test(text)) errors.push(`question "${q.prompt.slice(0, 50)}": feedback names an option by letter/position`);
  });
  for (const [id, a] of sets) {
    const scored = a.questions.filter((q) => AUTO_SCORED.has(q.type)).length;
    const passMark = a.passMark ?? 0.7;
    for (let r = 1; r <= 5; r++) {
      const hits = a.questions.filter(isChoice).reduce((s, q) => s + rankHit(q, r), 0);
      if (hits / scored >= passMark) errors.push(`${id}: always picking length-rank ${r} would pass (${hits.toFixed(1)}/${scored})`);
    }
  }
  const choice = allQs.filter(isChoice);
  for (let r = 1; r <= 4; r++) {
    const share = choice.reduce((s, q) => s + rankHit(q, r), 0) / choice.length;
    if (share > 0.4 || share < 0.1) errors.push(`key is length-rank ${r} in ${Math.round(share * 100)}% of ${choice.length} choice questions (allowed 10–40%)`);
  }
  const multis = allQs.filter((q) => q.type === "multi");
  const longestPicked = multis.filter((q) => {
    const L = q.options.map(len);
    const top = [...L.keys()].sort((a, b) => L[b] - L[a]).slice(0, q.answers.length);
    return top.every((i) => q.answers.includes(i));
  }).length;
  if (multis.length >= 5 && longestPicked / multis.length > 0.35) errors.push(`multi-select: "pick the longest k options" is right in ${longestPicked}/${multis.length}`);
  // Audit metrics (docs/academy-audit A-01, A-03): raw length, the key strictly or jointly longest.
  const keyLongest = choice.filter((q) => q.options[q.answer].length === Math.max(...q.options.map((o) => o.length))).length;
  if (keyLongest / choice.length > 0.4) errors.push(`key is the longest option (raw length) in ${keyLongest}/${choice.length} choice questions (max 40%)`);
  const oneWrong = multis.filter((q) => q.options.length - q.answers.length === 1).length;
  if (multis.length && oneWrong / multis.length > 0.4) errors.push(`${oneWrong}/${multis.length} multi-selects have exactly one wrong option (max 40%)`);
  const types = new Set(sets.flatMap(([, a]) => a.questions.map((q) => q.type)));
  notes.push(`${stats.modules} modules · ${stats.lessons} lessons · ${stats.words} words · ${stats.questions} questions · ${stats.exercises} exercises · ~${stats.hours} h · ${types.size} assessment types · ${programs} body programs run · ${verifiedOutputs} outputs verified`);
  return { errors, notes, stats, programs, verifiedOutputs };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const files = process.argv.slice(2);
  if (!files.length) {
    console.error("usage: check-core-cs-course.mjs content/courses/<id>.js [...]");
    process.exit(2);
  }
  let failed = false;
  for (const file of files) {
    const c = (await import(pathToFileURL(path.resolve(file)).href)).default;
    const { errors, notes } = checkCourse(c);
    console.log(`${errors.length ? "✗" : "✓"} ${c.id}  ${notes.join(" ")}`);
    errors.forEach((e) => console.log("   error:", e));
    failed ||= errors.length > 0;
  }
  process.exit(failed ? 1 : 0);
}
