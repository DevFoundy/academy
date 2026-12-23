#!/usr/bin/env node
/*
 * One publication gate for expansion courses. Treats the file as published, whatever its status says.
 *
 *   node scripts/course-gate.mjs content/courses/<id>.js [...] [--legacy] [--items]
 *
 *  - schema bar with zero errors and zero warnings; every code exercise is executed
 *  - every assessment-integrity check in scripts/assessment-lint.mjs
 *  - 15–25 lessons, each with a worked example, an exercise and a check (skipped with --legacy)
 *  - every lesson-body program directly followed by an ```output fence is run and must print exactly that
 *  - predict exercises print one of their accepted answers
 *
 * Code and debug QUESTIONS are not executed. The reviewer runs those.
 *
 * --legacy  for courses written before this gate: reports the lesson-shape rules as notes, not errors
 * --items   list every choice question with option lengths, for fixing length cues
 *
 * It cannot judge whether the teaching is right. That is the reviewer's job.
 */
import { execFile } from "node:child_process";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { validateCourse, countWords, courseStats } from "../src/core/schema.js";
import { loadCourses, checkExercise } from "./validate-content.mjs";
import { analyseCourse, evaluate, questionsOf } from "./assessment-lint.mjs";
import { ROSTER } from "../content/roster.js";
import { DRAFTS } from "../content/drafts.js";

const FENCE = /```([a-z0-9+#-]*)[^\n]*\n([\s\S]*?)```/g;
const norm = (s) => String(s).replace(/[ \t]+$/gm, "").replace(/\s+$/, "");
const LIMIT = { encoding: "utf8", timeout: 30_000, maxBuffer: 1e7 };
const PARALLEL = 4;
// Every program runs through the sandbox: lesson code includes deliberately dangerous examples.
const SANDBOX = fileURLToPath(new URL("./sandbox-run.sh", import.meta.url));
const exec = (cmd, args, cwd) => new Promise((done) => execFile(SANDBOX, [cwd, cmd, ...args], { ...LIMIT, cwd }, (error, stdout, stderr) => done({ error, stdout, stderr })));

/** language → (file name, commands). Later commands run only if earlier ones succeed. */
const RUNNERS = {
  python: ["main.py", [["python3", "-I", "main.py"]]],
  javascript: ["main.mjs", [["node", "main.mjs"]]],
  typescript: ["main.ts", [["node", "--no-warnings", "main.ts"]]],
  bash: ["main.sh", [["bash", "main.sh"]]],
  sql: ["main.sql", [["sqlite3", "-batch", ":memory:", ".read main.sql"]]],
  c: ["main.c", [["cc", "-std=c17", "-Wall", "-Wextra", "-Werror", "-o", "main", "main.c", "-lm"], ["./main"]]],
  cpp: ["main.cpp", [["c++", "-std=c++20", "-Wall", "-Wextra", "-Werror", "-o", "main", "main.cpp"], ["./main"]]],
  swift: ["main.swift", [["swiftc", "-o", "main", "main.swift"], ["./main"]]],
  java: ["Main.java", [["java", "Main.java"]]],
  go: ["main.go", [["go", "run", "main.go"]]],
  rust: ["main.rs", [["rustc", "--edition", "2024", "-o", "main", "main.rs"], ["./main"]]],
  ruby: ["main.rb", [["ruby", "main.rb"]]],
  php: ["main.php", [["php", "main.php"]]],
  lua: ["main.lua", [["lua", "main.lua"]]],
  luau: ["main.luau", [["luau", "main.luau"]]],
  dart: ["main.dart", [["dart", "run", "main.dart"]]],
  r: ["main.R", [["Rscript", "--vanilla", "main.R"]]],
  csharp: ["main.cs", [["dotnet", "run", "main.cs"]]],
  kotlin: ["main.kt", [["kotlinc", "main.kt", "-include-runtime", "-d", "main.jar"], ["java", "-jar", "main.jar"]]],
};

export async function runProgram(language, code) {
  const runner = RUNNERS[language];
  if (!runner) return { ok: false, missing: true, stdout: "", stderr: `no runner for ${language}` };
  const dir = mkdtempSync(path.join(tmpdir(), "gate-"));
  try {
    writeFileSync(path.join(dir, runner[0]), code);
    let res;
    for (const [cmd, ...args] of runner[1]) {
      res = await exec(cmd, args, dir);
      if ([71, 126, 127].includes(res.error?.code) && /No such file|not found/i.test(res.stderr)) return { ok: false, missing: true, stdout: "", stderr: `${cmd} is not installed` };
      if (res.error) return { ok: false, stdout: res.stdout, stderr: (res.stderr || String(res.error)).trim() };
    }
    return { ok: true, stdout: res.stdout, stderr: res.stderr };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

/** Programs in a lesson body whose real output the lesson shows. */
export function shownPrograms(body) {
  const text = String(body);
  const blocks = [...text.matchAll(FENCE)].map((m) => ({ lang: m[1], code: m[2], start: m.index, end: m.index + m[0].length }));
  return blocks.flatMap((b, i) => {
    const next = blocks[i + 1];
    return next?.lang === "output" && b.lang !== "output" && /^\s*$/.test(text.slice(b.end, next.start)) ? [{ language: b.lang, code: b.code, expected: next.code }] : [];
  });
}

export async function gate(course, { legacy = false, known } = {}) {
  const errors = [];
  const notes = [];
  const shape = (msg) => (legacy ? notes : errors).push(msg);
  const c = { ...course, status: "published" };
  const bar = validateCourse(c, { knownCourseIds: known });
  errors.push(...bar.errors.map((e) => `schema: ${e}`), ...bar.warnings.map((w) => `schema warning: ${w}`));
  if (bar.errors.length) return { errors, notes, verified: 0 };

  const problems = { errors: [], warnings: [] };
  for (const m of c.modules) for (const l of m.lessons) if (l.exercise) await checkExercise(c, l, l.exercise, problems);
  errors.push(...problems.errors, ...problems.warnings);

  for (const [check, problem] of Object.entries(evaluate(analyseCourse(c)))) if (problem) errors.push(`assessment [${check}]: ${problem}`);

  const stats = courseStats(c);
  if (stats.lessons < 15 || stats.lessons > 25) shape(`has ${stats.lessons} lessons (15–25)`);
  let verified = 0;
  const jobs = [];
  const run = (...job) => jobs.push(job);
  const verify = async ([where, language, code, accepted]) => {
    const r = await runProgram(language, code);
    if (r.missing) return errors.push(`${where}: cannot verify — ${r.stderr}`);
    if (!r.ok) return errors.push(`${where}: ${language} program fails — ${r.stderr.split("\n").slice(-3).join(" ")}`);
    if (!accepted.some((a) => norm(a) === norm(r.stdout))) return errors.push(`${where}: real output differs from what is shown\n--- shown\n${norm(accepted[0])}\n--- real\n${norm(r.stdout)}`);
    verified++;
  };
  for (const m of c.modules)
    for (const l of m.lessons) {
      const where = `${m.id}/${l.id}`;
      const words = countWords(l.body);
      if (words < 450 || words > 1300) shape(`${where}: body is ${words} words (450–1300)`);
      if (!/^##+ .*worked example/im.test(l.body)) shape(`${where}: no "## Worked example" section`);
      if (!l.exercise) shape(`${where}: no exercise`);
      if (!l.check?.length) shape(`${where}: no knowledge check`);
      for (const p of shownPrograms(l.body)) run(where, p.language, p.code, [p.expected]);
      // Shell and SQL predictions often need a repository or PostgreSQL, so an older course gets a note instead of a run.
      if (l.exercise?.type === "predict" && legacy && !["python", "javascript"].includes(l.exercise.language)) notes.push(`${where}: predict (${l.exercise.language}) needs a manual check`);
      else if (l.exercise?.type === "predict" && RUNNERS[l.exercise.language]) run(`${where} predict`, l.exercise.language, l.exercise.code, l.exercise.accept);
    }
  await Promise.all(Array.from({ length: PARALLEL }, async () => { while (jobs.length) await verify(jobs.shift()); }));
  const misconceptions = c.modules.flatMap((m) => m.lessons).filter((l) => /common (mistake|misconception)|misconception|when not to|pitfall/i.test(l.body)).length;
  if (misconceptions < stats.lessons / 2) shape(`only ${misconceptions} of ${stats.lessons} lessons address a misconception or common mistake`);
  if ((c.project?.milestones || []).length < 4) shape("capstone has fewer than 4 milestones");
  if ((c.resources || []).length < 4) shape("fewer than 4 course resources");
  const types = new Set(questionsOf(c).map((x) => x.q.type));
  if (types.size < 4) shape(`only ${types.size} question types`);
  notes.unshift(`${stats.modules} modules · ${stats.lessons} lessons · ${stats.words} words · ${stats.questions} questions · ${stats.exercises} exercises · ~${stats.hours} h · ${verified} outputs verified`);
  return { errors, notes, verified };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  const files = args.filter((a) => !a.startsWith("--"));
  if (!files.length) {
    console.error("usage: course-gate.mjs content/courses/<id>.js [...] [--legacy] [--items]");
    process.exit(2);
  }
  const loaded = await loadCourses(files);
  const known = new Set([...ROSTER, ...DRAFTS.map((d) => d.id), ...loaded.map((x) => x.course?.id)]);
  let failed = false;
  for (const { file, course, loadError } of loaded) {
    const { errors, notes } = loadError ? { errors: [loadError], notes: [] } : await gate(course, { legacy: args.includes("--legacy"), known });
    console.log(`${errors.length ? "✗" : "✓"} ${file}  ${notes.shift() || ""}`);
    errors.forEach((e) => console.log("   error:", e));
    notes.forEach((n) => console.log("   note: ", n));
    failed ||= errors.length > 0;
    if (course && args.includes("--items"))
      for (const { label, q } of questionsOf(course)) {
        if (!Array.isArray(q.options)) continue;
        const keys = q.type === "multi" ? q.answers : [q.answer];
        console.log(`${label.padEnd(15)} ${q.type.padEnd(8)} [${q.options.map((o, i) => `${keys.includes(i) ? "*" : ""}${o.length}`).join(" ")}]  ${String(q.prompt).slice(0, 70)}`);
      }
  }
  process.exit(failed ? 1 : 0);
}
