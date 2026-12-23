#!/usr/bin/env node
/*
 * Curriculum validation pipeline. Complements scripts/validate-content.mjs
 * (schema + graded exercises) and scripts/assessment-lint.mjs (answer cues).
 *
 *   node scripts/curriculum/audit.mjs static            identifiers, references, answer keys, duplicates, formatting
 *   node scripts/curriculum/audit.mjs examples          run the code in lessons and questions
 *   node scripts/curriculum/audit.mjs readiness         review records, scores, open critical findings
 *
 * Options
 *   --course <id>        limit to one course (repeatable; not for cross-course checks)
 *   --shard 1/3          run a third of the courses' examples (for parallel CI jobs)
 *   --report <file>      write every result as JSON
 *   --write-ids          record new course ids (never removes a published id)
 *
 * CURRICULUM_PYTHON picks the interpreter for examples that need packages
 * (scripts/curriculum/requirements.txt). Without them those examples are
 * reported as syntax-only, never as tested.
 */
import { readFileSync, readdirSync, existsSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { ROSTER } from "../../content/roster.js";
import { DRAFTS } from "../../content/drafts.js";
import { loadCourses } from "../validate-content.mjs";
import { collectExamples, runExamples, TESTED } from "./examples.mjs";
import { checkAssessments, checkDuplicates, checkFormatting, checkIdentifiers, checkReadiness, checkReferences, checkSnapshot, idSnapshot } from "./static-checks.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const data = path.join(root, "docs/curriculum-audit");
const readJson = (file, fallback) => (existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : fallback);

export const loadExceptions = () => readJson(path.join(data, "example-exceptions.json"), {});
export const loadSnapshot = () => readJson(path.join(data, "published-ids.json"), {});
export const loadLegacy = () => new Set(readJson(path.join(data, "legacy-courses.json"), { courses: [] }).courses);
export function loadReviews() {
  const dir = path.join(data, "reviews");
  if (!existsSync(dir)) return new Map();
  return new Map(readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => [f.slice(0, -5), readJson(path.join(dir, f))]));
}

export function staticFindings(courses, snapshot) {
  const knownIds = new Set([...ROSTER, ...DRAFTS.map((d) => d.id), ...courses.map((c) => c.id)]);
  return [...checkIdentifiers(courses), ...checkSnapshot(courses, snapshot), ...checkReferences(courses, { knownIds }), ...checkDuplicates(courses), ...courses.flatMap((c) => [...checkAssessments(c), ...checkFormatting(c)])];
}

function args(argv) {
  const o = { cmd: argv[0], courses: [], shard: null, report: null, writeIds: false };
  for (let i = 1; i < argv.length; i++) {
    if (argv[i] === "--course") o.courses.push(argv[++i]);
    else if (argv[i] === "--shard") o.shard = argv[++i].split("/").map(Number);
    else if (argv[i] === "--report") o.report = argv[++i];
    else if (argv[i] === "--write-ids") o.writeIds = true;
    else throw new Error(`unknown option ${argv[i]}`);
  }
  return o;
}

function print(findings) {
  for (const f of findings) console.log(`${f.level === "error" ? "✗" : "!"} ${f.course} ${f.where} [${f.code}] ${f.message}`);
  const errors = findings.filter((f) => f.level === "error").length;
  console.log(`${errors} error(s), ${findings.length - errors} warning(s)`);
  return errors;
}

async function main() {
  const o = args(process.argv.slice(2));
  const all = (await loadCourses()).map(({ course, file, loadError }) => {
    if (!course) throw new Error(`${file}: ${loadError}`);
    return course;
  });
  const published = all.filter((c) => c.status === "published");
  const unknown = o.courses.filter((id) => !published.some((c) => c.id === id));
  if (unknown.length) throw new Error(`not a published course: ${unknown.join(", ")}`);
  const selected = o.courses.length ? published.filter((c) => o.courses.includes(c.id)) : published;
  let report;
  let errors;

  if (o.cmd === "static") {
    const file = path.join(data, "published-ids.json");
    let snapshot = loadSnapshot();
    if (o.writeIds) {
      const now = idSnapshot(published);
      // Keep every id ever published, so a rewrite can't quietly forget one.
      for (const [id, s] of Object.entries(snapshot)) for (const k of Object.keys(s)) now[id] = { ...(now[id] || {}), [k]: [...new Set([...s[k], ...(now[id]?.[k] || [])])] };
      writeFileSync(file, JSON.stringify(now, null, 1) + "\n");
      snapshot = now;
    }
    report = staticFindings(published, snapshot).filter((f) => !o.courses.length || o.courses.includes(f.course));
    errors = print(report);
  } else if (o.cmd === "examples") {
    const mine = o.shard ? selected.filter((_, i) => i % o.shard[1] === o.shard[0] - 1) : selected;
    const { results, staleExceptions } = await runExamples(mine.flatMap(collectExamples), { exceptions: loadExceptions() });
    report = results;
    const count = {};
    results.forEach((r) => (count[r.status] = (count[r.status] || 0) + 1));
    for (const r of results.filter((x) => x.status === "failed")) console.log(`✗ ${r.key} [${r.lang}] ${r.reason}${r.printed ? `\n    printed: ${JSON.stringify(r.printed.slice(0, 200))}` : ""}`);
    staleExceptions.forEach((k) => console.log(`✗ exception no longer needed, remove it: ${k}`));
    console.log(`${results.length} examples in ${mine.length} course(s): ${JSON.stringify(count)}. Tested by running: ${results.filter((r) => TESTED.has(r.status)).length}`);
    errors = (count.failed || 0) + staleExceptions.length;
  } else if (o.cmd === "readiness") {
    const reviews = loadReviews();
    const legacy = loadLegacy();
    report = selected.flatMap((c) => checkReadiness(c, reviews.get(c.id), { legacy }));
    errors = print(report);
  } else throw new Error("usage: audit.mjs static | examples | readiness [--course id] [--shard i/n] [--report file] [--write-ids]");

  if (o.report) writeFileSync(o.report, JSON.stringify(report, null, 1) + "\n");
  if (errors) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
