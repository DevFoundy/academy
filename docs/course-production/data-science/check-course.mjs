#!/usr/bin/env node
/*
 * Quality gate for the Data Science track (draft courses held to the published bar).
 *
 *   DS_PYTHON=/path/to/venv/bin/python node docs/course-production/data-science/check-course.mjs content/courses/<id>.js [--json out.json]
 *
 * 1. Schema: validateCourse on a copy with status "published" (0 errors, 4+ assessment
 *    question types, exercises on at least half of the lessons, 15-25 lessons).
 * 2. Assessment cues: the assessment-lint checks from fix/audit-remediation (copied here).
 * 3. Lesson Python: every ```python block in a lesson body must start with
 *      "# Demonstrated" -> executed with DS_PYTHON; its stdout must equal the ```text block
 *                          that follows it (trailing whitespace ignored), or
 *      "# Illustrative" -> only compiled (ast.parse), never run.
 *    Writing language "py" or leaving the marker off is an error.
 * 4. Hygiene: no option named by letter/position in feedback (covered by lint), no
 *    fetch_ or openml network downloads in demonstrated code.
 */
import { sandboxedSpawn } from "../../../scripts/sandboxed-spawn.mjs";
import { writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { validateCourse, courseStats } from "../../../src/core/schema.js";
import { ROSTER } from "../../../content/roster.js";
import { DRAFTS } from "../../../content/drafts.js";
import { analyseCourse, evaluate } from "./assessment-lint.mjs";

const args = process.argv.slice(2);
const file = args.find((a) => a.endsWith(".js"));
if (!file) {
  console.error("usage: check-course.mjs content/courses/<id>.js [--json out.json] [--no-run]");
  process.exit(2);
}
const PY = process.env.DS_PYTHON;
const noRun = args.includes("--no-run");
const course = (await import(pathToFileURL(path.resolve(file)).href + `?t=${Date.now()}`)).default;
const problems = [];
const report = { id: course.id, file, schema: {}, lint: {}, python: [] };

// 1. Schema at the published bar.
const known = new Set([...ROSTER, ...DRAFTS.map((d) => d.id), course.id]);
const asPublished = { ...course, status: "published" };
const { errors, warnings, stats } = validateCourse(asPublished, { knownCourseIds: known });
errors.forEach((e) => problems.push(`schema: ${e}`));
warnings.forEach((w) => problems.push(`schema warning (treated as error): ${w}`));
if (stats.lessons < 15 || stats.lessons > 25) problems.push(`lessons: ${stats.lessons} (need 15-25)`);
if (!(stats.hours > 1 && stats.hours < 40)) problems.push(`hours: ${stats.hours} outside 1-40`);
report.schema = { errors, warnings, lessons: stats.lessons, exercises: stats.exercises, hours: stats.hours };

// 2. Assessment-cue lint.
const metrics = analyseCourse(asPublished);
const checks = evaluate(metrics);
for (const [k, v] of Object.entries(checks)) if (v) problems.push(`lint ${k}: ${v}`);
report.lint = { checks, keyIsLongestShare: metrics.audit.keyIsLongestShare, rankShare: metrics.rank.share, reasonGap: metrics.justification.reasonGuessExcess };

// 3. Lesson Python blocks.
const work = mkdtempSync(path.join(tmpdir(), `ds-${course.id}-`));
const norm = (s) => String(s).replace(/\r\n?/g, "\n").split("\n").map((l) => l.replace(/\s+$/, "")).join("\n").replace(/\n+$/, "");
for (const m of course.modules) {
  for (const l of m.lessons) {
    const body = String(l.body || "");
    if (/```py\b(?!thon)/.test(body)) problems.push(`${l.id}: use \`\`\`python, not \`\`\`py`);
    const re = /```python\n([\s\S]*?)```(?:\s*\n```text\n([\s\S]*?)```)?/g;
    let mm, n = 0;
    while ((mm = re.exec(body))) {
      n++;
      const code = mm[1], shown = mm[2];
      const where = `${l.id} block ${n}`;
      const first = code.split("\n")[0];
      const entry = { lesson: l.id, block: n, kind: null, ok: false };
      if (first.startsWith("# Demonstrated")) {
        entry.kind = "demonstrated";
        if (shown === undefined) problems.push(`${where}: demonstrated block needs a \`\`\`text output block right after it`);
        if (/fetch_|openml|urlopen|requests\.get|read_csv\(\s*["']https?:/.test(code)) problems.push(`${where}: demonstrated code must not download data`);
        if (noRun) { entry.ok = null; report.python.push(entry); continue; }
        if (!PY) { problems.push(`${where}: set DS_PYTHON to run demonstrated code`); report.python.push(entry); continue; }
        const res = sandboxedSpawn(PY, ["-I", "-c", code], { cwd: work, encoding: "utf8", timeout: 120000, env: { ...process.env, MPLBACKEND: "Agg", PYTHONHASHSEED: "0" } });
        if (res.status !== 0) problems.push(`${where}: exited ${res.status}: ${(res.stderr || res.error?.message || "").trim().split("\n").slice(-3).join(" | ")}`);
        else if (shown !== undefined && norm(res.stdout) !== norm(shown)) {
          problems.push(`${where}: shown output differs from the real output.\n--- real ---\n${norm(res.stdout)}\n--- shown ---\n${norm(shown)}`);
        } else entry.ok = true;
        entry.stdout = norm(res.stdout);
      } else if (first.startsWith("# Illustrative")) {
        entry.kind = "illustrative";
        const res = sandboxedSpawn(PY || "python3", ["-I", "-c", "import ast,sys; ast.parse(sys.stdin.read())"], { input: code, encoding: "utf8" });
        if (res.status !== 0) problems.push(`${where}: illustrative block does not parse: ${res.stderr.trim().split("\n").pop()}`);
        else entry.ok = true;
      } else problems.push(`${where}: first line must start with "# Demonstrated" or "# Illustrative"`);
      report.python.push(entry);
    }
  }
}

report.problems = problems;
const i = args.indexOf("--json");
if (i >= 0) writeFileSync(args[i + 1], JSON.stringify(report, null, 2) + "\n");
const demo = report.python.filter((p) => p.kind === "demonstrated");
const ill = report.python.filter((p) => p.kind === "illustrative");
console.log(`${course.id}: ${stats.lessons} lessons, ${stats.exercises} exercises, ${stats.hours} h | python blocks: ${demo.filter((p) => p.ok).length}/${demo.length} demonstrated verified, ${ill.filter((p) => p.ok).length}/${ill.length} illustrative parse | key-longest ${metrics.audit.keyIsLongestShare}`);
if (problems.length) {
  console.log(`\n${problems.length} problem(s):`);
  problems.forEach((p) => console.log(" - " + p));
  process.exit(1);
}
console.log("OK");
