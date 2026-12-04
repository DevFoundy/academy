#!/usr/bin/env node
/*
 * Track-convention checker for Learning Community Leadership courses (DFA-0791–0800).
 * Complements scripts/validate-content.mjs (schema + exercises) with the track's
 * stricter conventions from learning-community-leadership-brief.md.
 *
 *   node docs/course-production/check-lcl-course.mjs content/courses/<id>.js
 */
import { pathToFileURL, fileURLToPath } from "node:url";
import { readFileSync } from "node:fs";
import path from "node:path";
import { countWords, courseStats } from "../../src/core/schema.js";

const BANDS = { beginner: [4, 8], intermediate: [8, 16], advanced: [16, 30] };
const PROJECT_MIN = { beginner: [120, 200], intermediate: [300, 480], advanced: [600, 1200] };
const TRACK_IDS = [
  "welcoming-new-learners", "study-group-agreements", "peer-mentor-program-basics", "community-challenge-design",
  "learner-showcase-organization", "study-group-conflict-resolution", "community-knowledge-sharing",
  "healthy-participation-metrics", "scaling-mentor-communities", "launch-supportive-learning-club",
];
const APP_IDS = new Set([...TRACK_IDS, "technical-documentation", "git-and-github", "uiux-fundamentals"]);

const here = path.dirname(fileURLToPath(import.meta.url));
const brief = readFileSync(path.join(here, "learning-community-leadership-brief.md"), "utf8");
const VERIFIED = new Set([...brief.matchAll(/^- (https:\/\/\S+)$/gm)].map((m) => m[1]));

const file = process.argv[2];
if (!file) {
  console.error("usage: check-lcl-course.mjs content/courses/<id>.js");
  process.exit(2);
}
const c = (await import(pathToFileURL(path.resolve(file)).href)).default;
const errors = [];
const notes = [];
const MC = new Set(["single", "scenario", "multi"]);

if (!/^DFA-0(79[1-9]|800)$/.test(c.code || "")) errors.push(`code "${c.code}" not in DFA-0791–0800`);
if (c.track !== "Learning Community Leadership") errors.push(`track must be "Learning Community Leadership"`);
if (c.school !== "education") errors.push(`school must be "education"`);
if (!(c.tags || []).includes((c.code || "").toLowerCase())) errors.push(`tags must include "${(c.code || "").toLowerCase()}"`);
if ((c.glossary || []).length < 10) errors.push(`glossary needs ≥ 10 terms (has ${(c.glossary || []).length})`);
if ((c.resources || []).length < 4) errors.push("resources needs ≥ 4");
for (const id of c.prerequisites?.courses || []) if (!TRACK_IDS.includes(id) || TRACK_IDS.indexOf(id) >= TRACK_IDS.indexOf(c.id)) errors.push(`prerequisite ${id} must be an earlier track course`);

const urls = [];
const appLinks = [];
const collect = (s) => {
  for (const m of String(s).matchAll(/\]\((https:\/\/[^)\s]+)\)/g)) urls.push(m[1]);
  for (const m of String(s).matchAll(/\]\(#\/course\/([a-z0-9-]+)\)/g)) appLinks.push(m[1]);
};
(c.resources || []).forEach((r) => urls.push(r.url));

const checkQ = (q, where) => {
  if (MC.has(q.type) && (!Array.isArray(q.feedback) || q.feedback.length !== q.options.length)) errors.push(`${where}: missing per-option feedback`);
  if (q.type === "short" && (q.keyPoints || []).length < 3) errors.push(`${where}: short needs ≥ 3 keyPoints`);
  if (q.type === "fill" && (q.accept || []).length < 3) errors.push(`${where}: fill should accept ≥ 3 variants`);
  if ((q.type === "single" || q.type === "scenario") && !where.includes("check")) {
    const lens = q.options.map((o) => o.length);
    const max = Math.max(...lens);
    if (lens[q.answer] === max && lens.filter((n) => n === max).length === 1) notes.push(`${where}: correct option is the strict longest`);
  }
  collect(q.prompt);
  collect(q.scenario || "");
};

const exTypes = {};
const modules = c.modules || [];
modules.forEach((m, mi) => {
  (m.lessons || []).forEach((l, li) => {
    const w = `M${mi + 1}L${li + 1} ${l.id}`;
    const words = countWords(l.body);
    if (words < 550 || words > 950) errors.push(`${w}: ${words} words (want 550–900)`);
    if (!/:::example/.test(l.body)) errors.push(`${w}: no :::example callout`);
    if (!/^## Common mistakes/m.test(l.body)) errors.push(`${w}: no "## Common mistakes" section`);
    for (const k of ["keyTerms", "objectives", "takeaways"]) {
      const n = (l[k] || []).length;
      if (n < 2 || n > 4) errors.push(`${w}: ${k} has ${n} (want 2–4)`);
    }
    if ((l.check || []).length !== 2) errors.push(`${w}: wants exactly 2 checks (has ${(l.check || []).length})`);
    (l.check || []).forEach((q, qi) => checkQ(q, `${w} check[${qi}]`));
    if (!l.exercise) errors.push(`${w}: no exercise`);
    else exTypes[l.exercise.type] = (exTypes[l.exercise.type] || 0) + 1;
    collect(l.body);
    (l.resources || []).forEach((r) => urls.push(r.url));
  });
  const qs = m.assessment?.questions || [];
  if (qs.length !== 6) errors.push(`module ${mi + 1} assessment has ${qs.length} questions (want 6)`);
  if (new Set(qs.map((q) => q.type)).size < 3) errors.push(`module ${mi + 1} assessment uses < 3 types`);
  qs.forEach((q, qi) => checkQ(q, `M${mi + 1} assessment[${qi}]`));
});
const lastLesson = modules.at(-1)?.lessons.at(-1);
if (!lastLesson || !/#\/course\//.test(lastLesson.body)) errors.push("last lesson should be a review lesson with in-app 'where next' links");

const fq = c.final?.questions || [];
if (fq.length < 12 || fq.length > 15) errors.push(`final has ${fq.length} questions (want 12–15)`);
fq.forEach((q, qi) => checkQ(q, `final[${qi}]`));
const multiFirst = [...modules.flatMap((m) => m.assessment.questions), ...fq].filter((q) => q.type === "multi");
const firstCorrect = multiFirst.filter((q) => q.answers.includes(0)).length;
if (multiFirst.length >= 4 && firstCorrect / multiFirst.length > 0.6) notes.push(`${firstCorrect}/${multiFirst.length} multi-select questions have option 1 correct`);

// Options are not shuffled on screen (only order items are), so the correct
// position must vary: no single position may hold more than 45% of answers.
{
  const all = [...modules.flatMap((m) => [...(m.lessons || []).flatMap((l) => l.check || []), ...(m.assessment?.questions || [])]), ...fq];
  const pos = {};
  all.filter((q) => q.type === "single" || q.type === "scenario").forEach((q) => (pos[q.answer] = (pos[q.answer] || 0) + 1));
  const total = Object.values(pos).reduce((a, b) => a + b, 0);
  if (total >= 8 && Math.max(...Object.values(pos)) / total > 0.45) errors.push(`correct-answer positions are predictable: ${JSON.stringify(pos)}`);
}

const p = c.project || {};
if ((p.requirements || []).length < 5) errors.push("project.requirements ≥ 5");
if ((p.milestones || []).length < 4) errors.push("project.milestones ≥ 4");
if ((p.testCases || []).length < 3) errors.push("project.testCases ≥ 3");
if ((p.rubric || []).length < 4) errors.push("project.rubric ≥ 4");
const sn = (p.stretch || []).length;
if (sn < 2 || sn > 3) errors.push(`project.stretch has ${sn} (want 2–3)`);
const [pmin, pmax] = PROJECT_MIN[c.level] || [0, 1200];
if (!(p.estimatedMinutes >= pmin && p.estimatedMinutes <= pmax)) errors.push(`project.estimatedMinutes ${p.estimatedMinutes} outside ${pmin}–${pmax}`);

for (const u of urls) if (!VERIFIED.has(u)) errors.push(`unverified URL: ${u}`);
for (const id of appLinks) if (!APP_IDS.has(id)) errors.push(`in-app link to unknown course: ${id}`);

const stats = courseStats(c);
const [lo, hi] = BANDS[c.level];
if (stats.hours < lo || stats.hours > hi) errors.push(`computed ${stats.hours} h outside ${lo}–${hi} h band`);

const exCount = Object.values(exTypes);
if (exCount.length && Math.max(...exCount) > Math.ceil(stats.lessons * 0.4)) notes.push(`exercise types unbalanced: ${JSON.stringify(exTypes)}`);

console.log(`${c.code} ${c.id}: ${stats.modules} modules, ${stats.lessons} lessons, ${stats.words} words, ${stats.questions} questions, ${stats.exercises} exercises, ${stats.hours} h`);
console.log(`exercise types: ${JSON.stringify(exTypes)}`);
notes.forEach((n) => console.log(`  note: ${n}`));
errors.forEach((e) => console.log(`  ✗ ${e}`));
console.log(errors.length ? `✗ ${errors.length} track-convention error(s)` : "✓ track conventions satisfied");
process.exit(errors.length ? 1 : 0);
