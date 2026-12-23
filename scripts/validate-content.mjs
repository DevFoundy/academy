#!/usr/bin/env node
/*
 * Validate course content and execute every code exercise.
 *
 *   node scripts/validate-content.mjs              # all courses
 *   node scripts/validate-content.mjs content/courses/python-for-beginners.js
 *
 * Checks: schema (src/core/schema.js), that each solution passes its own tests,
 * that each starter does NOT already pass (warning), SQL solutions run against
 * the shared datasets, and internal course references resolve.
 */
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { readdir } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { pathToFileURL, fileURLToPath } from "node:url";
import path from "node:path";
import vm from "node:vm";
import { validateCourse, validateDraft } from "../src/core/schema.js";
import { buildJsProgram, PYTHON_HARNESS, gradeRun } from "../src/core/harness.js";
import { SQL_DATASETS } from "../src/data/sql-datasets.js";
import { DRAFTS } from "../content/drafts.js";
import { ROSTER } from "../content/roster.js";
import { GUIDED, BUGS } from "../src/labs/guided-exercises.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const coursesDir = path.join(root, "content/courses");

export async function loadCourses(files) {
  const list = files && files.length ? files.map((f) => path.resolve(f)) : (await readdir(coursesDir)).filter((f) => f.endsWith(".js")).map((f) => path.join(coursesDir, f));
  const out = [];
  for (const file of list.sort()) {
    try {
      const mod = await import(pathToFileURL(file).href);
      out.push({ file: path.relative(root, file), course: mod.default });
    } catch (e) {
      out.push({ file: path.relative(root, file), course: null, loadError: `${e.name}: ${e.message}` });
    }
  }
  return out;
}

/** A solution gets 2 s of processor time. Wall-clock time also counts whatever else a busy machine is doing. */
const CPU_LIMIT_MS = 2000;
const WALL_LIMIT_MS = 30_000;

function runJs(code, tests) {
  let result = null;
  const context = vm.createContext({ __report: (r) => (result = r) });
  const before = process.cpuUsage();
  try {
    new vm.Script(buildJsProgram(code, tests), { filename: "exercise.js" }).runInContext(context, { timeout: WALL_LIMIT_MS });
  } catch (e) {
    return { output: "", error: `${e.name}: ${e.message}`, results: [] };
  }
  const used = process.cpuUsage(before);
  const cpuMs = (used.user + used.system) / 1000;
  if (cpuMs > CPU_LIMIT_MS) return { output: "", error: `Used ${Math.round(cpuMs)} ms of processor time (limit ${CPU_LIMIT_MS} ms)`, results: [] };
  return result || { output: "", error: "No result reported", results: [] };
}

let pythonAvailable = null;
function runPython(code, tests) {
  if (pythonAvailable === false) return null;
  const script = `${PYTHON_HARNESS}\nimport sys, json\n_payload = json.loads(sys.stdin.read())\nprint(__df_run(_payload["code"], json.dumps(_payload["tests"])))\n`;
  // macOS: run inside the sandbox, so that course code cannot touch the machine. CI runs in a disposable container.
  const boxed = process.platform === "darwin";
  const box = boxed ? mkdtempSync(path.join(tmpdir(), "validate-")) : null;
  const [cmd, pre] = boxed ? [path.join(root, "scripts/sandbox-run.sh"), [box, "python3"]] : ["python3", []];
  const res = spawnSync(cmd, [...pre, "-I", "-c", script], { input: JSON.stringify({ code, tests: tests.map((t) => t.check) }), encoding: "utf8", timeout: WALL_LIMIT_MS });
  if (box) rmSync(box, { recursive: true, force: true });
  if (res.error?.code === "ENOENT") {
    pythonAvailable = false;
    return null;
  }
  // Slow isn't the same as missing: say which exercise it was, and keep checking the others.
  if (res.error) return { output: "", error: `Python didn't finish: ${res.error.message}`, results: [] };
  pythonAvailable = true;
  try {
    return JSON.parse(res.stdout.trim().split("\n").pop());
  } catch {
    return { output: res.stdout, error: res.stderr || "Python harness failed", results: [] };
  }
}

let sqlite = null;
async function runSql(datasetId, query, verify) {
  if (!sqlite) sqlite = await import("node:sqlite");
  const ds = SQL_DATASETS[datasetId];
  if (!ds) throw new Error(`unknown dataset "${datasetId}"`);
  const db = new sqlite.DatabaseSync(":memory:");
  db.exec(ds.sql);
  const statements = query.split(";").map((s) => s.trim()).filter(Boolean);
  let last = null;
  for (const st of statements) {
    const prepared = db.prepare(st);
    if (/^\s*(select|with|pragma)\b/i.test(st)) last = prepared.all();
    else prepared.run();
  }
  if (verify) last = db.prepare(verify).all();
  db.close();
  return last;
}

export async function checkExercise(course, lesson, ex, problems) {
  const where = `${course.id}/${lesson.id}`;
  if (ex.type !== "code") return;
  if (ex.language === "javascript") {
    const sol = gradeRun(ex, runJs(ex.solution, ex.tests || []));
    if (!sol.passed) problems.errors.push(`${where}: JS solution fails its own tests — ${sol.error || JSON.stringify(sol.results.filter((r) => !r.ok))}${sol.outputOk === false ? ` output was ${JSON.stringify(sol.output)}` : ""}`);
    const start = gradeRun(ex, runJs(ex.starter, ex.tests || []));
    if (start.passed) problems.warnings.push(`${where}: starter code already passes every test`);
  } else if (ex.language === "python") {
    const run = runPython(ex.solution, ex.tests || []);
    if (!run) return problems.warnings.push(`${where}: python3 not available; Python exercise not executed`);
    const sol = gradeRun(ex, run);
    if (!sol.passed) problems.errors.push(`${where}: Python solution fails — ${sol.error || JSON.stringify(sol.results.filter((r) => !r.ok))}${sol.outputOk === false ? ` output was ${JSON.stringify(sol.output)}` : ""}`);
    const startRun = runPython(ex.starter, ex.tests || []);
    if (startRun && gradeRun(ex, startRun).passed) problems.warnings.push(`${where}: starter code already passes every test`);
  } else if (ex.language === "sql") {
    try {
      const rows = await runSql(ex.dataset, ex.solution, ex.verify);
      if (!rows || !rows.length) problems.warnings.push(`${where}: SQL solution returns no rows (is that intended?)`);
    } catch (e) {
      problems.errors.push(`${where}: SQL solution failed — ${e.message}`);
    }
  }
}

async function main() {
  const args = process.argv.slice(2);
  const all = await loadCourses();
  const selected = args.length ? await loadCourses(args) : all;
  const known = new Set([...ROSTER, ...all.filter((c) => c.course).map((c) => c.course.id), ...DRAFTS.map((d) => d.id)]);
  all.forEach(({ course }) => { if (course && !ROSTER.includes(course.id)) console.log(`warn: ${course.id} is not listed in content/roster.js`); });
  let failed = false;

  const draftErrors = DRAFTS.flatMap(validateDraft);
  const publishedIds = new Set(all.map((c) => c.course.id));
  DRAFTS.forEach((d) => { if (publishedIds.has(d.id)) draftErrors.push(`${d.id} exists as both a course file and a draft outline`); });
  if (draftErrors.length) {
    failed = true;
    console.log("✗ content/drafts.js");
    draftErrors.forEach((e) => console.log("   error:", e));
  }

  for (const { file, course, loadError } of selected) {
    if (loadError) {
      failed = true;
      console.log(`✗ ${file}  could not be loaded`);
      console.log("   error:", loadError);
      continue;
    }
    const { errors, warnings, stats } = validateCourse(course, { knownCourseIds: known });
    const problems = { errors: [...errors], warnings: [...warnings] };
    if (path.basename(file, ".js") !== course.id) problems.errors.push(`file name must match course id (${course.id}.js)`);
    for (const m of course.modules || []) for (const l of m.lessons || []) if (l.exercise) await checkExercise(course, l, l.exercise, problems);
    const ok = problems.errors.length === 0;
    if (!ok) failed = true;
    console.log(`${ok ? "✓" : "✗"} ${file}  [${course.status}] ${stats.modules} modules · ${stats.lessons} lessons · ${stats.words} words · ${stats.questions} questions · ${stats.exercises} exercises · ~${stats.hours} h`);
    problems.errors.forEach((e) => console.log("   error:", e));
    problems.warnings.forEach((w) => console.log("   warn: ", w));
  }
  // Lab exercises use the same harness.
  const labProblems = { errors: [], warnings: [] };
  for (const ex of [...GUIDED, ...BUGS]) await checkExercise({ id: "lab" }, { id: ex.id }, ex, labProblems);
  console.log(`${labProblems.errors.length ? "✗" : "✓"} src/labs/guided-exercises.js  ${GUIDED.length + BUGS.length} lab exercises`);
  labProblems.errors.forEach((e) => console.log("   error:", e));
  labProblems.warnings.forEach((w) => console.log("   warn: ", w));
  if (labProblems.errors.length) failed = true;

  if (failed) {
    console.log("\nContent validation failed.");
    process.exit(1);
  }
  console.log(`\nAll ${selected.length} course file(s) valid.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
