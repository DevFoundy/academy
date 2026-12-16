#!/usr/bin/env node
/*
 * Author's checker for one Frontend & Design course (works on partial courses).
 *
 *   node docs/course-production/check-frontend-course.mjs <course-id>
 *
 * Validates the draft as if it were published, runs every code exercise, and
 * reports the shape and assessment-cue metrics that tests/frontend-design.test.mjs
 * enforces. Exit code 1 when anything is out of bounds.
 */
import { pathToFileURL, fileURLToPath } from "node:url";
import path from "node:path";
import { validateCourse, countWords, courseStats } from "../../src/core/schema.js";
import { loadCourses, checkExercise } from "../../scripts/validate-content.mjs";
import { ROSTER } from "../../content/roster.js";
import { DRAFTS } from "../../content/drafts.js";

const id = process.argv[2];
if (!id) throw new Error("usage: check-frontend-course.mjs <course-id>");
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const c = (await import(pathToFileURL(path.join(root, "content/courses", `${id}.js`)).href + `?t=${Date.now()}`)).default;
const all = await loadCourses();
const known = new Set([...ROSTER, ...all.map((x) => x.course?.id), ...DRAFTS.map((d) => d.id)]);

const problems = [];
const { errors, warnings } = validateCourse({ ...c, status: "published" }, { knownCourseIds: known });
const pr = { errors: [...errors], warnings: [...warnings] };
const lessons = c.modules.flatMap((m) => m.lessons);
for (const l of lessons) if (l.exercise) await checkExercise(c, l, l.exercise, pr);
pr.errors.forEach((e) => problems.push(`error: ${e}`));
pr.warnings.forEach((w) => problems.push(`warning: ${w}`));
if (c.status !== "draft") problems.push(`status must stay "draft"`);

for (const m of c.modules) {
  const n = m.assessment?.questions?.length || 0;
  if (n < 5 || n > 8) problems.push(`${m.id}: assessment has ${n} questions (5–8)`);
  for (const l of m.lessons) {
    const w = countWords(l.body);
    if (w < 450) problems.push(`${m.id}/${l.id}: ${w} words (450+)`);
    if (w > 950) problems.push(`${m.id}/${l.id}: ${w} words (aim ≤ 900)`);
  }
}
const fq = c.final?.questions?.length || 0;
if (fq < 10 || fq > 15) problems.push(`final has ${fq} questions (10–15)`);

const isChoice = (q) => q.type === "single" || q.type === "scenario";
const len = (s) => String(s).replace(/[`*_]/g, "").trim().length;
function rankHit(q, r) {
  const L = q.options.map(len);
  const target = [...L].sort((a, b) => b - a)[r - 1];
  if (target === undefined) return 0;
  const tied = L.flatMap((x, i) => (x === target ? [i] : []));
  return tied.includes(q.answer) ? 1 / tied.length : 0;
}
const qs = [...c.modules.flatMap((m) => [...m.lessons.flatMap((l) => l.check || []), ...(m.assessment?.questions || [])]), ...(c.final?.questions || [])];
const LETTER = /\b(option|answer|choice)\s+[A-E]\b|\(\s?[a-e]\s?\)|\bthe (first|second|third|fourth|last) (option|answer|choice)\b/i;
const REASON = /\b(since|so that|because|which means|in order to|otherwise|given that|due to|to avoid|to make sure|to ensure)\b/i;
let reasonKey = 0, reasonWrong = 0, wrongN = 0, keyN = 0;
for (const q of qs) {
  if ((isChoice(q) || q.type === "multi") && q.feedback?.length !== q.options.length) problems.push(`missing per-option feedback: "${q.prompt.slice(0, 60)}"`);
  for (const t of [q.explain, ...(q.feedback || [])]) if (t && LETTER.test(t)) problems.push(`names an option by position: "${t.slice(0, 70)}"`);
  if (isChoice(q)) q.options.forEach((o, i) => { if (i === q.answer) { keyN++; reasonKey += REASON.test(o); } else { wrongN++; reasonWrong += REASON.test(o); } });
}
const choice = qs.filter(isChoice);
const shares = [1, 2, 3, 4].map((r) => choice.reduce((s, q) => s + rankHit(q, r), 0) / (choice.length || 1));
if (choice.length >= 10) shares.forEach((s, i) => { if (s < 0.1 || s > 0.4) problems.push(`key is length-rank ${i + 1} in ${Math.round(s * 100)}% of choice questions (10–40%)`); });
for (const [aid, a] of [...c.modules.map((m) => [m.id, m.assessment]), ["final", c.final]]) {
  if (!a) continue;
  const scored = a.questions.filter((q) => q.type !== "short").length;
  for (let r = 1; r <= 5; r++) {
    const hits = a.questions.filter(isChoice).reduce((s, q) => s + rankHit(q, r), 0);
    if (hits / scored >= (a.passMark ?? 0.7)) problems.push(`${aid}: always picking length-rank ${r} passes`);
  }
}
const reasonGap = (keyN ? reasonKey / keyN : 0) - (wrongN ? reasonWrong / wrongN : 0);
if (reasonGap > 0.12) problems.push(`justification cue: ${Math.round((reasonKey / keyN) * 100)}% of keys vs ${Math.round((reasonWrong / wrongN) * 100)}% of wrong options give a reason`);

const stats = courseStats(c);
const types = [...new Set(qs.map((q) => q.type))];
console.log(`${id}: ${stats.modules} modules, ${stats.lessons} lessons, ${stats.words} words, ${stats.questions} questions, ${stats.exercises} exercises (${lessons.filter((l) => l.exercise?.type === "code").length} runnable), ${stats.hours} h`);
console.log(`question types: ${types.join(", ")}; key length-rank shares: ${shares.map((s) => Math.round(s * 100) + "%").join(" / ")}; reason gap ${reasonGap.toFixed(2)}`);
if (problems.length) {
  problems.forEach((p) => console.log("  " + p));
  process.exitCode = 1;
} else console.log("  OK");
