#!/usr/bin/env node
/*
 * Tools for an educational review that supplements the automated checks.
 *
 *   node scripts/curriculum/review-kit.mjs export <out-dir> [course-id ...]
 *       <id>.blind.md    every question without key, explanation or feedback
 *       <id>.lessons.md  the whole course with keys, one readable file
 *   node scripts/curriculum/review-kit.mjs grade <out-dir> <course-id>
 *       compares <id>.answers.json (written from the blind file) with the keys
 *
 * Answer the blind file BEFORE opening the lessons file. Reading a question next
 * to its key is not an independent check.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { loadCourses } from "../validate-content.mjs";
import { gradeQuestion } from "../../src/core/scoring.js";
import { contentHash, questionsOf } from "./static-checks.mjs";

/**
 * Fixed shuffle. An "order" question would otherwise show its own answer, and
 * some courses always write the correct option first (the app shuffles on screen).
 */
function shuffled(items, seed) {
  const idx = items.map((_, i) => i);
  let s = [...seed].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) >>> 0, 7);
  for (let i = idx.length - 1; i > 0; i--) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    const j = Math.floor((s / 2 ** 32) * (i + 1)); // the high bits; the low ones barely vary
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return idx;
}

const fence = (lang, code) => `\`\`\`${lang || ""}\n${code}\n\`\`\``;

function blindQuestion({ q, where }) {
  const out = [`### ${where}  (${q.type})`];
  if (q.scenario) out.push(q.scenario);
  out.push(q.prompt);
  if (q.code) out.push(fence(q.language, q.type === "debug" ? q.code.split("\n").map((l, i) => `${String(i + 1).padStart(2)}| ${l}`).join("\n") : q.code));
  if (q.options) out.push(shuffled(q.options, where).map((i, n) => `[${n}] ${q.options[i]}`).join("\n"));
  if (q.type === "order") out.push(shuffled(q.items, where).map((i, n) => `[${n}] ${q.items[i]}`).join("\n"));
  return out.join("\n");
}

function keyedQuestion({ q, where }) {
  const out = [`#### ${where} (${q.type})`];
  if (q.scenario) out.push(q.scenario);
  out.push(q.prompt);
  if (q.code) out.push(fence(q.language, q.code));
  const right = new Set(q.type === "multi" ? q.answers : [q.answer]);
  if (q.options) out.push(q.options.map((o, i) => `${right.has(i) ? "[KEY]" : "[   ]"} ${o}${q.feedback?.[i] ? `\n      feedback: ${q.feedback[i]}` : ""}`).join("\n"));
  if (q.items) out.push(q.items.map((x, i) => `${i + 1}. ${x}`).join("\n"));
  if (q.accept) out.push(`accept: ${JSON.stringify(q.accept)}`);
  if (q.answerLine) out.push(`faulty line: ${q.answerLine}; fix: ${q.fix}`);
  if (q.modelAnswer) out.push(`model answer: ${q.modelAnswer}\nkey points: ${JSON.stringify(q.keyPoints)}`);
  if (q.explain) out.push(`explain: ${q.explain}`);
  return out.join("\n");
}

function lessonsFile(c) {
  const by = new Map(questionsOf(c).map((x) => [x.where, x]));
  const out = [`# ${c.title} (${c.id})`, `level ${c.level} · school ${c.school}${c.track ? ` · track ${c.track}` : ""} · contentHash ${contentHash(c)}`, c.description, `Audience: ${c.audience}`, `Objectives:\n- ${c.objectives.join("\n- ")}`, `Skills: ${c.skills.join("; ")}`, `Prerequisites: ${JSON.stringify(c.prerequisites)}`, `Resources:\n${c.resources.map((r) => `- ${r.title} <${r.url}> ${r.note || ""}`).join("\n")}`, `Glossary:\n${(c.glossary || []).map((g) => `- ${g.term}: ${g.definition}`).join("\n")}`];
  for (const m of c.modules) {
    out.push(`\n\n# MODULE ${m.id}: ${m.title}\n${m.summary}`);
    for (const l of m.lessons) {
      out.push(`\n## LESSON ${l.id}: ${l.title}`, `Objectives: ${l.objectives.join(" | ")}`, l.body);
      if (l.keyTerms?.length) out.push(`Key terms: ${l.keyTerms.map((k) => `${k.term} = ${k.definition}`).join(" | ")}`);
      if (l.exercise) out.push(`EXERCISE ${JSON.stringify(l.exercise, null, 1)}`);
      (l.check || []).forEach((_, i) => out.push(keyedQuestion(by.get(`${l.id}:check:${i}`))));
      out.push(`Takeaways: ${l.takeaways.join(" | ")}`);
      if (l.resources?.length) out.push(`Lesson resources: ${l.resources.map((r) => `${r.title} <${r.url}>`).join(" | ")}`);
    }
    out.push(`\n## MODULE ASSESSMENT ${m.id}`);
    m.assessment.questions.forEach((_, i) => out.push(keyedQuestion(by.get(`${m.id}:assessment:${i}`))));
  }
  out.push("\n\n# FINAL ASSESSMENT");
  c.final.questions.forEach((_, i) => out.push(keyedQuestion(by.get(`final:${i}`))));
  out.push(`\n\n# CAPSTONE\n${JSON.stringify(c.project, null, 1)}`);
  return out.join("\n");
}

/** Turn an answer to the blind file into the response shape the app grades. */
function toResponse(q, where, a) {
  if (q.type === "order") {
    const idx = shuffled(q.items, where);
    return a.map((n) => q.items[idx[n]]);
  }
  if (q.options) {
    const idx = shuffled(q.options, where);
    return Array.isArray(a) ? a.map((n) => idx[n]) : idx[a];
  }
  return a;
}

const [cmd, dir, ...ids] = process.argv.slice(2);
if (!["export", "grade"].includes(cmd) || !dir) {
  console.error("usage: review-kit.mjs export <out-dir> [id ...] | grade <out-dir> <id>");
  process.exit(2);
}
const courses = (await loadCourses()).map((x) => x.course).filter((c) => !ids.length || ids.includes(c.id));
mkdirSync(dir, { recursive: true });

if (cmd === "export") {
  for (const c of courses) {
    const auto = questionsOf(c).filter(({ q }) => q.type !== "short");
    writeFileSync(path.join(dir, `${c.id}.blind.md`), `# ${c.id}: ${auto.length} questions, no keys\n\n${auto.map(blindQuestion).join("\n\n")}\n`);
    writeFileSync(path.join(dir, `${c.id}.lessons.md`), lessonsFile(c));
  }
  console.log(`exported ${courses.length} course(s) to ${dir}`);
} else {
  const c = courses[0];
  const answers = JSON.parse(readFileSync(path.join(dir, `${c.id}.answers.json`), "utf8"));
  const all = questionsOf(c).filter(({ q }) => q.type !== "short");
  const missing = all.filter(({ where }) => answers[where] === undefined).map((x) => x.where);
  const mismatches = [];
  let agreed = 0;
  for (const x of all) {
    if (answers[x.where] === undefined) continue;
    let ok = false;
    try {
      ok = gradeQuestion(x.q, toResponse(x.q, x.where, answers[x.where])).correct;
    } catch (e) {
      ok = false;
      console.log(`${x.where}: could not grade ${JSON.stringify(answers[x.where])} (${e.message})`);
    }
    if (ok) agreed++;
    else mismatches.push(x);
  }
  const inWords = ({ q, where }) => (q.options ? [answers[where]].flat().map((n) => q.options[toResponse(q, where, n)]) : answers[where]);
  writeFileSync(path.join(dir, `${c.id}.blind-result.json`), JSON.stringify({ course: c.id, contentHash: contentHash(c), questions: all.length, answered: all.length - missing.length, agreed, mismatches: mismatches.map((x) => ({ where: x.where, answered: answers[x.where] })), missing }, null, 1));
  console.log(`${c.id}: ${agreed}/${all.length} agree with the key, ${mismatches.length} differ, ${missing.length} unanswered${missing.length ? `: ${missing.join(", ")}` : ""}\n`);
  for (const x of mismatches) console.log(`YOUR ANSWER ${JSON.stringify(inWords(x))}\n${keyedQuestion(x)}\n`);
}
