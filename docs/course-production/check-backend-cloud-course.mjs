#!/usr/bin/env node
/*
 * Release checks for the Backend & Cloud courses (branch courses/backend-cloud-expansion).
 *
 *   node docs/course-production/check-backend-cloud-course.mjs content/courses/<id>.js [...]
 *
 * The courses ship as status "draft" until reviewed, and schema.js skips several
 * checks for drafts. This script validates each course as if it were published,
 * executes every exercise solution through the normal validator, and adds the
 * answer-cue checks from the December 2026 audit:
 *   - the correct option must not be predictably the longest (or any single length rank)
 *   - "always pick length rank k" must not pass any assessment
 *   - feedback/explain must never name an option by letter or position (options are shuffled)
 *   - lesson bodies must not contain secret-shaped strings
 */
import path from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { validateCourse, courseStats } from "../../src/core/schema.js";
import { ROSTER } from "../../content/roster.js";
import { DRAFTS } from "../../content/drafts.js";
import { readdirSync } from "node:fs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const files = process.argv.slice(2);
if (!files.length) {
  console.error("usage: check-backend-cloud-course.mjs content/courses/<id>.js ...");
  process.exit(2);
}
const known = new Set([
  ...ROSTER,
  ...DRAFTS.map((d) => d.id),
  ...readdirSync(path.join(root, "content/courses")).map((f) => f.replace(/\.js$/, "")),
]);

const CHOICE = new Set(["single", "scenario"]);
const LETTER = /\b(?:option|answer|choice)\s*\(?[A-F]\)?(?![a-z])|\(\s*[A-F]\s*\)|\b(?:first|second|third|fourth|last|top|bottom)\s+(?:option|answer|choice)\b|\boptions?\s+(?:above|below)\b/;
const SECRET = /(sk_live_|sk_test_[A-Za-z0-9]{8}|AIza[0-9A-Za-z_-]{20,}|ghp_[A-Za-z0-9]{20,}|xox[bp]-|AKIA[0-9A-Z]{16}|-----BEGIN (?:RSA |EC )?PRIVATE KEY-----)/;

function allAssessments(c) {
  const out = [];
  c.modules.forEach((m) => out.push({ name: `module ${m.id}`, a: m.assessment }));
  out.push({ name: "final", a: c.final });
  return out;
}
function rankOfKey(q) {
  const lens = q.options.map((o) => String(o).length);
  const sorted = [...lens].map((l, i) => ({ l, i })).sort((x, y) => y.l - x.l || x.i - y.i);
  return sorted.findIndex((s) => s.i === q.answer); // 0 = longest
}
function pickRank(q, k) {
  const sorted = q.options.map((o, i) => ({ l: String(o).length, i })).sort((x, y) => y.l - x.l || x.i - y.i);
  return sorted[Math.min(k, sorted.length - 1)].i;
}

let failed = false;
for (const f of files) {
  const abs = path.resolve(f);
  const errors = [];
  const warnings = [];
  let c;
  try {
    c = (await import(pathToFileURL(abs).href)).default;
  } catch (e) {
    console.log(`✗ ${f}: failed to import (${e.message}) — check for unescaped \` or \${ in template literals`);
    failed = true;
    continue;
  }
  if (c.status !== "draft") warnings.push(`status is "${c.status}"; these courses stay "draft" until reviewed`);
  const asPublished = { ...c, status: "published" };
  const v = validateCourse(asPublished, { knownCourseIds: known });
  errors.push(...v.errors);
  warnings.push(...v.warnings);
  const stats = courseStats(c);
  if (stats.lessons < 15 || stats.lessons > 25) errors.push(`needs 15–25 lessons (has ${stats.lessons})`);
  if (stats.hours >= 40) errors.push(`estimated ${stats.hours} h; tests require < 40`);

  // Every lesson should be 450–900 words of prose per the authoring guide (350 is the hard floor).
  c.modules.forEach((m) => m.lessons.forEach((l) => {
    const w = String(l.body).split(/\s+/).filter(Boolean).length;
    if (w < 450) warnings.push(`lesson ${l.id}: ${w} words (guide asks 450–900)`);
    if (SECRET.test(l.body)) errors.push(`lesson ${l.id}: secret-shaped string in body`);
    if (!l.exercise) warnings.push(`lesson ${l.id}: no exercise`);
  }));
  if (SECRET.test(JSON.stringify(c))) errors.push("secret-shaped string somewhere in the course");

  // Letter/position references.
  const allQs = [
    ...c.modules.flatMap((m) => [...m.lessons.flatMap((l) => l.check || []), ...(m.assessment?.questions || [])]),
    ...(c.final?.questions || []),
  ];
  allQs.forEach((q, i) => {
    for (const t of [q.explain, ...(q.feedback || [])]) if (t && LETTER.test(t)) errors.push(`question "${q.prompt.slice(0, 50)}…": text names an option by letter/position: "${t.match(LETTER)[0]}"`);
  });

  // Length-rank distribution across all single/scenario questions.
  const choiceQs = allQs.filter((q) => CHOICE.has(q.type));
  const ranks = new Map();
  choiceQs.forEach((q) => ranks.set(rankOfKey(q), (ranks.get(rankOfKey(q)) || 0) + 1));
  const n = choiceQs.length;
  const longestShare = (ranks.get(0) || 0) / n;
  for (const [r, k] of ranks) if (k / n > 0.4) errors.push(`length cue: key is length-rank ${r + 1} in ${Math.round((k / n) * 100)}% of ${n} choice questions (max 40%)`);
  // Simulate "always pick length rank k" on each assessment (non-choice questions count as wrong).
  for (const { name, a } of allAssessments(c)) {
    const qs = a.questions;
    const pass = a.passMark ?? 0.7;
    for (let k = 0; k < 4; k++) {
      const score = qs.filter((q) => CHOICE.has(q.type) && pickRank(q, k) === q.answer).length / qs.length;
      if (score >= pass) errors.push(`${name}: always picking length-rank ${k + 1} scores ${Math.round(score * 100)}% (pass ${pass * 100}%)`);
    }
  }

  // Execute exercises through the standard validator (schema checks there skip draft-only rules; exercises always run).
  const r = spawnSync(process.execPath, [path.join(root, "scripts/validate-content.mjs"), abs], { encoding: "utf8" });
  if (r.status !== 0) errors.push(`validate-content failed:\n${(r.stdout + r.stderr).trim()}`);

  const ok = errors.length === 0;
  failed ||= !ok;
  console.log(`${ok ? "✓" : "✗"} ${f}  ${stats.modules} modules · ${stats.lessons} lessons · ${stats.words} words · ${stats.questions} questions · ${stats.exercises} exercises · ~${stats.hours} h · key-longest ${Math.round(longestShare * 100)}%`);
  errors.forEach((e) => console.log(`   error: ${e}`));
  warnings.forEach((w) => console.log(`   warn:  ${w}`));
}
process.exit(failed ? 1 : 0);
