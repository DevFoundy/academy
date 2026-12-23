/*
 * Run the code that lessons and questions show learners, and say honestly what
 * was and wasn't checked. Each example gets exactly one status:
 *
 *   output-matched  ran, and every printed value the lesson states was right
 *   executed        ran without error; the lesson states no output to compare
 *   syntax-only     parsed but not run (needs a browser, network, package or file)
 *   not-run         no checker for this language, or a listed exception
 *   failed          threw, or printed something other than the lesson says
 *
 * Only the first two count as "tested". JavaScript runs under Node's permission
 * model (no file writes or child processes); Python runs isolated (-I) in an
 * empty temporary folder.
 */
import { spawn } from "node:child_process";
import vm from "node:vm";
import { createHash } from "node:crypto";
import { mkdtempSync, mkdirSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import { availableParallelism, tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { SQL_DATASETS } from "../../src/data/sql-datasets.js";
import { fencesOf, lessonsOf, questionsOf } from "./static-checks.mjs";

export const TESTED = new Set(["output-matched", "executed"]);
const TIMEOUT_MS = 25_000;
const PYTHON = process.env.CURRICULUM_PYTHON || "python3";

/** Allow-list keys carry the code's hash, so an exception lapses when the code changes. */
export const codeHash = (code) => createHash("sha256").update(code).digest("hex").slice(0, 10);

/* ------------------------------------------------------------------ runners */

const mkdirp = (d) => (mkdirSync(d, { recursive: true }), d);

/**
 * Python has no permission model of its own. On macOS, where these checks run on
 * someone's own computer, the system sandbox stops an example from writing outside
 * its temporary folder or reaching the network. CI runs on a throwaway machine.
 */
function confined(cmd, args, dir) {
  if (process.platform !== "darwin") return [cmd, args];
  const rules = `(version 1)(allow default)(deny network*)(deny file-write*)(allow file-write* (subpath ${JSON.stringify(realpathSync(path.dirname(dir)))}) (literal "/dev/null"))`;
  return ["/usr/bin/sandbox-exec", ["-p", rules, cmd, ...args]];
}

function exec(cmd, args, { cwd, input, timeout = TIMEOUT_MS }) {
  return new Promise((resolve) => {
    if (cmd === PYTHON) [cmd, args] = confined(cmd, args, cwd);
    const child = spawn(cmd, args, { cwd, env: { PATH: process.env.PATH, HOME: cwd, MPLBACKEND: "Agg", MPLCONFIGDIR: path.join(path.dirname(cwd), "mpl"), TZ: "UTC", NO_COLOR: "1", OMP_NUM_THREADS: "1" } });
    let out = "";
    let err = "";
    const timer = setTimeout(() => { err += "\nTimeoutError: did not finish"; child.kill("SIGKILL"); }, timeout);
    child.stdout.on("data", (d) => { if (out.length < 200_000) out += d; });
    child.stderr.on("data", (d) => { if (err.length < 200_000) err += d; });
    child.on("error", (e) => { clearTimeout(timer); resolve({ ok: false, out, err: String(e), missing: e.code === "ENOENT" }); });
    child.on("close", (status) => { clearTimeout(timer); resolve({ ok: status === 0, out, err }); });
    child.stdin.on("error", () => {});
    child.stdin.end(input || "");
  });
}

/** Records which source line printed what, so trailing "// 42" comments can be compared. */
const JS_PRELUDE = `(() => { const util = require("node:util"); const real = process.stdout.write.bind(process.stdout);
const log = (...a) => { const line = Number((new Error().stack.split("\\n").find((l) => /snippet\\.(c|m)js:/.test(l)) || "").match(/snippet\\.[cm]js:(\\d+)/)?.[1] || 0);
real(JSON.stringify({ line, text: util.format(...a) }) + "\\n"); };
console.log = console.info = log; console.warn = console.error = log; console.table = (x) => log(x); })();`;
const PY_PRELUDE = `import builtins as _b, sys as _s, json as _j, io as _io
_real = _s.stdout
def _p(*a, sep=" ", end="\\n", file=None, flush=False):
    if file not in (None, _s.stdout): return _orig(*a, sep=sep, end=end, file=file)
    f = _s._getframe(1)
    while f and f.f_code.co_filename != "snippet.py": f = f.f_back
    _real.write(_j.dumps({"line": f.f_lineno if f else 0, "text": (" " if sep is None else sep).join(map(str, a)) + ("" if end == "\\n" else end), "open": end != "\\n"}) + "\\n")
_orig = _b.print
_b.print = _p
_src = open("snippet.py", encoding="utf8").read()
_g = {"__name__": "__main__", "__file__": "snippet.py"}
exec(compile(_src, "snippet.py", "exec"), _g)
`;

function events(stdout) {
  const out = [];
  for (const l of stdout.split("\n").filter(Boolean)) {
    try {
      const e = JSON.parse(l);
      const prev = out.at(-1);
      if (prev?.open) { prev.text += e.text; prev.open = e.open; } else out.push(e);
    } catch { out.push({ line: 0, text: l }); }
  }
  return out;
}

const lastError = (err) => err.split("\n").map((l) => l.replace(/^[\s|+-]+/, "").trim()).filter((l) => /^(\w*(Error|Exception|Warning|Exit)\b|[\w.]+(Error|Exception)\b)/.test(l)).at(-1) || err.trim().split("\n").at(-1) || "failed";

async function runJs(code, dir) {
  const module = /^\s*(import\b(?!\()|export\b)/m.test(code) || (/^\s*(const|let|var)?.*\bawait\b/m.test(code) && !/\basync\b/.test(code));
  const file = module ? "snippet.mjs" : "snippet.cjs";
  writeFileSync(path.join(dir, file), code);
  writeFileSync(path.join(dir, "prelude.cjs"), JS_PRELUDE);
  const r = await exec(process.execPath, ["--permission", `--allow-fs-read=${dir}`, "--no-warnings", "--require", path.join(dir, "prelude.cjs"), path.join(dir, file)], { cwd: dir });
  return { ok: r.ok, events: events(r.out), error: r.ok ? null : lastError(r.err) };
}

async function runPython(code, dir) {
  writeFileSync(path.join(dir, "snippet.py"), code);
  const r = await exec(PYTHON, ["-I", "-W", "ignore", "-c", PY_PRELUDE], { cwd: dir });
  if (r.missing) return { ok: false, unavailable: true, events: [], error: "python not installed" };
  return { ok: r.ok, events: events(r.out), error: r.ok ? null : lastError(r.err) };
}

let sqlite;
async function runSql(code) {
  sqlite ||= await import("node:sqlite");
  let firstError = null;
  for (const [name, ds] of [...Object.entries(SQL_DATASETS), ["empty", { sql: "" }]]) {
    const db = new sqlite.DatabaseSync(":memory:");
    try {
      if (ds.sql) db.exec(ds.sql);
      db.exec(code);
      return { ok: true, events: [], dataset: name };
    } catch (e) {
      if (!firstError || /syntax/.test(e.message)) firstError = e.message;
    } finally { db.close(); }
  }
  return { ok: false, events: [], error: firstError };
}

/** PostgreSQL in WebAssembly, when CURRICULUM_PGLITE names the installed @electric-sql/pglite folder. */
let pglite;
async function runPostgres(ex) {
  if (!process.env.CURRICULUM_PGLITE) return null;
  pglite ||= await import(pathToFileURL(path.join(process.env.CURRICULUM_PGLITE, "dist/index.js")).href);
  const attempt = async (setup) => {
    const db = new pglite.PGlite();
    try {
      // An earlier block may be meant to fail, or belong to another session: carry on without it.
      for (const block of setup) await db.exec(block).catch(() => db.exec("ROLLBACK").catch(() => {}));
      await db.exec(ex.code);
      return null;
    } catch (e) { return e; } finally { await db.close(); }
  };
  let error = await attempt([]);
  if (error && ex.before.length) error = await attempt(ex.before);
  return { ok: !error, error: error?.message, code: error?.code };
}

/* ------------------------------------------------------------- stated output */

const squash = (s) => String(s).replace(/\s+/g, " ").replace(/(["'`])/g, "'").replace(/([[{(]) | ([\]})])/g, "$1$2").trim();

/** Output the lesson states for this code, as comparable claims. */
export function statedOutput(lang, code) {
  const mark = lang === "python" ? "#" : "//";
  const lines = code.replace(/\s+$/, "").split("\n");
  const idx = lines.map((l) => l.trim()).lastIndexOf(`${mark} Output:`);
  if (idx >= 0 && idx < lines.length - 1 && lines.slice(idx + 1).every((l) => l.trim().startsWith(mark))) {
    return { block: lines.slice(idx + 1).map((l) => l.trim().slice(mark.length).replace(/^ /, "")).join("\n"), inline: [] };
  }
  const inline = [];
  const re = lang === "python" ? /^\s*print\((.*)\)\s*#\s*(.+)$/ : /^\s*console\.log\((.*)\);?\s*\/\/\s*(.+)$/;
  lines.forEach((l, i) => { const m = l.match(re); if (m) inline.push({ line: i + 1, text: m[2].trim() }); });
  return { block: null, inline };
}

/** "same", "different", or "prose" when a trailing comment is a remark, not a value. */
export function compareInline(stated, printed) {
  if (stated.trim().replace(/^(["'`])(.*)\1$/, "$2") === printed) return "same"; // quotes shown to make spaces visible
  const s = squash(stated.replace(/^(→|=>|->|prints:?|logs:?|output:?)\s*/i, ""));
  const p = squash(printed);
  if (s === p || s.replace(/^'(.*)'$/, "$1") === p) return "same";
  // "42 (because…)", "42 - the total", "true, since…"
  if (p && s.startsWith(p) && /^\s*([(,;:–—-]|\.{1,3}$|←|<-|because|since)/.test(s.slice(p.length))) return "same";
  const about = s.match(/^(?:about|roughly|approximately|approx\.?|~|≈)\s*(-?[\d.]+)/i);
  if (about && Math.abs(Number(about[1]) - Number(p)) <= 0.1 * Math.max(1, Math.abs(Number(p)))) return "same";
  // Only a comment that itself looks like a value can be called wrong.
  return /^(-?[\d.,]+%?|true|false|null|none|undefined|nan|'[^']*'|\[.*\]|\{.*\})$/i.test(s) ? "different" : "prose";
}

/* ------------------------------------------------------------- one example */

const NEEDS = [
  [/\b(document|window|localStorage|sessionStorage|navigator|customElements|HTMLElement|indexedDB|location|history|requestAnimationFrame|matchMedia|Worker|self|alert|FormData|IntersectionObserver|PerformanceObserver|EventSource|WebSocket)\b/, "a browser"],
  [/\bfetch\s*\(|https?\.(get|request)|urllib|requests\.|client\.(messages|embed|get|post)|Anthropic\(|https?:\/\/localhost/, "the network"],
];

const moduleMissing = (error) => /ERR_UNSUPPORTED_ESM_URL_SCHEME|Cannot find (module|package)|ModuleNotFoundError|ERR_MODULE_NOT_FOUND|ERR_ACCESS_DENIED/.test(error || "");
const nameMissing = (error) => /is not defined|NameError/.test(error || "");
/** Text errors from deliberately incomplete code ("..." placeholders). */
const elided = (code) => /(^|[\s({[,])(\.\.\.|…)\s*([)}\]]|$|\/\/|\/\*|;)/m.test(code);

async function syntaxOk(lang, code, dir) {
  if (lang === "python") {
    writeFileSync(path.join(dir, "syntax.py"), code);
    const r = await exec(PYTHON, ["-I", "-c", "import ast; ast.parse(open('syntax.py', encoding='utf8').read())"], { cwd: dir });
    return r.ok ? null : lastError(r.err);
  }
  try {
    new vm.Script(`async () => {\n${code}\n}`);
    return null;
  } catch (e) {
    if (!/^\s*(import|export)\b/m.test(code)) return `${e.name}: ${e.message}`;
  }
  writeFileSync(path.join(dir, "syntax.mjs"), code);
  const r = await exec(process.execPath, ["--check", "syntax.mjs"], { cwd: dir });
  return r.ok ? null : lastError(r.err);
}

async function checkRunnable(ex, dir) {
  const run = ex.lang === "python" ? runPython : runJs;
  let r = await run(ex.code, dir);
  let how = null;
  let offset = 0;
  // Later blocks in a lesson often build on earlier ones; try them together before judging.
  if (!r.ok && nameMissing(r.error) && ex.before.length) {
    for (let n = 1; n <= ex.before.length; n++) {
      const pre = ex.before.slice(-n).join("\n") + "\n";
      const again = await run(pre + ex.code, dir);
      if (again.ok) { r = again; offset = pre.split("\n").length - 1; how = `run after the ${n} block(s) before it`; break; }
    }
  }
  if (r.unavailable) return { status: "not-run", reason: "Python is not installed" };
  if (!r.ok) {
    const thrown = r.error?.match(/\b([A-Z]\w*(?:Error|Exception))\b/)?.[1];
    // Lessons about errors show code that throws on purpose, and name the error.
    if (thrown && (ex.context.includes(thrown) || /\/\/.*\bthrows\b|#.*\braises\b/.test(ex.code))) return { status: "executed", how: `throws ${thrown}, as the lesson says` };
    if (/\breturn\b/.test(ex.code) && /outside function|Illegal return/.test(r.error)) return { status: "syntax-only", reason: "fragment of a function body" };
    if (/<([A-Za-z][\w.]*[\s/>]|>)/.test(ex.code) && /Unexpected token/.test(r.error) && ex.lang === "javascript") return { status: "not-run", reason: "JSX: no compiler here" };
    let bad = await syntaxOk(ex.lang, ex.code, dir);
    if (bad && ex.lang === "python" && /^(elif|else|except|finally)\b/.test(ex.code)) {
      const opening = /^(elif|else)/.test(ex.code) ? "if x:" : "try:";
      if (!await syntaxOk("python", `${opening}\n    pass\n${ex.code}`, dir)) return { status: "syntax-only", reason: "one branch of a longer statement" };
    }
    if (bad && ex.lang === "javascript" && !await syntaxOk("javascript", `({\n${ex.code}\n})`, dir)) return { status: "syntax-only", reason: "methods of an object" };
    if (!bad && /await is only valid/.test(r.error)) return { status: "syntax-only", reason: "fragment of an async function" };
    if (bad && elided(ex.code)) return { status: "not-run", reason: `deliberately shortened with ...; ${bad.slice(0, 80)}` };
    if (bad) return { status: "failed", reason: `does not parse: ${bad}` };
    if (/PermissionError.*Operation not permitted/.test(r.error) && /\bsocket\b/.test(ex.code)) return { status: "syntax-only", reason: "needs the network" };
    const need = NEEDS.find(([re]) => re.test(ex.code));
    if (moduleMissing(r.error)) return { status: "syntax-only", reason: `needs a package or file: ${r.error.slice(0, 110)}` };
    if (need && (nameMissing(r.error) || /fetch|network|connect|api_key|authentication|connection/i.test(r.error))) return { status: "syntax-only", reason: `needs ${need[1]}` };
    if (/FileNotFoundError|ENOENT|KeyError: '[A-Z_]+'|missing required (secret|env)/.test(r.error)) return { status: "syntax-only", reason: `needs a file or environment setting: ${r.error.slice(0, 90)}` };
    if (elided(ex.code)) return { status: "syntax-only", reason: "deliberately shortened with ..." };
    if (nameMissing(r.error)) return { status: "syntax-only", reason: `fragment: ${r.error.slice(0, 110)}` };
    return { status: "failed", reason: r.error, printed: r.events.map((e) => e.text).join("\n").slice(0, 400) };
  }
  const want = statedOutput(ex.lang, ex.code);
  const mine = r.events.filter((e) => e.line > offset);
  if (want.block !== null) {
    const got = mine.map((e) => e.text).join("\n");
    const tidy = (s) => s.split("\n").map((l) => l.trimEnd()).join("\n").trim();
    return tidy(got) === tidy(want.block) ? { status: "output-matched", how } : { status: "failed", reason: "prints something other than its Output comment", printed: got.slice(0, 600), stated: want.block };
  }
  let same = 0;
  for (const c of want.inline) {
    const ev = mine.filter((e) => e.line === c.line + offset);
    if (ev.length !== 1) continue; // printed in a loop or not reached: no single value to compare
    const verdict = compareInline(c.text, ev[0].text);
    if (verdict === "same") same++;
    if (verdict === "different") return { status: "failed", reason: `line ${c.line} prints ${JSON.stringify(ev[0].text)}, comment says ${JSON.stringify(c.text)}` };
  }
  return { status: same ? "output-matched" : "executed", how, printed: mine.map((e) => e.text).join("\n").slice(0, 600) };
}

async function checkExample(ex, dir) {
  switch (ex.lang) {
    case "javascript":
    case "python":
      return checkRunnable(ex, dir);
    case "typescript": {
      let js;
      try { js = stripTypeScriptTypes(ex.code); } catch (e) {
        if (/<\/?(\w+|>)/.test(ex.code)) return { status: "not-run", reason: "TSX: type-checked by tests/frontend-examples when it names a file" };
        if (/not supported in strip-only mode/.test(e.message)) return { status: "syntax-only", reason: "parsed; uses TypeScript syntax Node can't erase (enum, namespace or parameter property)" };
        return { status: "failed", reason: `does not parse: ${e.message.split("\n")[0]}` };
      }
      const r = await checkRunnable({ ...ex, lang: "javascript", code: js }, dir);
      return r;
    }
    case "sql": {
      if (/postgres/.test(ex.course)) {
        const pg = await runPostgres(ex);
        if (pg?.ok) return { status: "executed", how: "PostgreSQL (PGlite)" };
        // 42P01 table, 42703 column, 42883 function, 42704 object: the statement parsed, but its data is not in the lesson.
        if (["42P01", "42703", "42883", "42704", "3F000"].includes(pg?.code)) return { status: "syntax-only", reason: `parsed by PostgreSQL; ${pg.error}` };
        if (/extension ".*" is not available/.test(pg?.error)) return { status: "syntax-only", reason: `parsed by PostgreSQL; ${pg.error}` };
        if (/role ".*" does not exist/.test(pg?.error)) return { status: "syntax-only", reason: `parsed by PostgreSQL; ${pg.error}` };
        if (/at or near "\$"/.test(pg?.error) && /\$[a-z_]+/.test(ex.code)) return { status: "not-run", reason: "holds a $name placeholder" };
        if (/cannot run inside a transaction block/.test(pg?.error)) return { status: "syntax-only", reason: "a maintenance command that must run on its own" };
        // Class 23 is a broken constraint, 42501 a refused row, 428C9 a generated column: lessons show these on purpose, and say so.
        if (/^23|^42501$|^428C9$/.test(pg?.code) && /--.*\b(error|fails?|refused|rejected|violat\w+|not allowed|denied|blocked)\b/i.test(ex.code)) return { status: "executed", how: `PostgreSQL raises "${pg.error.slice(0, 80)}", as the lesson says` };
        if (pg) return { status: "failed", reason: `PostgreSQL: ${pg.error}` };
      }
      const r = await runSql(ex.code);
      if (r.ok) return { status: "executed", how: `SQLite, ${r.dataset} dataset` };
      if (/^\s*(--[^\n]*\n\s*)*(FROM|WHERE|JOIN|LEFT|INNER|GROUP|HAVING|ORDER|ON|AND|FOREIGN|PRIMARY|[a-z_]+\s+(INTEGER|TEXT|REAL))\b/.test(ex.code)) return { status: "syntax-only", reason: "a clause on its own, not a whole statement" };
      if (/\b(ROLE|GRANT|REVOKE|INTERVAL|TIMESTAMPTZ|JSONB|BIGSERIAL|GENERATED ALWAYS AS IDENTITY|FILTER \(|DATE_TRUNC)\b/i.test(ex.code)) return { status: "not-run", reason: "server SQL (PostgreSQL style) that SQLite can't run" };
      if (/no such (table|column)/.test(r.error)) return { status: "syntax-only", reason: `parsed by SQLite; ${r.error}` };
      if (/postgres/.test(ex.course)) return { status: "not-run", reason: "PostgreSQL that SQLite can't run; set CURRICULUM_PGLITE to run it" };
      return { status: "failed", reason: `SQLite: ${r.error}` };
    }
    case "json":
      try { JSON.parse(ex.code); return { status: "syntax-only", reason: "valid JSON" }; } catch (e) {
        if (elided(ex.code) || /\/\/|\/\*/.test(ex.code)) return { status: "not-run", reason: "JSON shown with comments or shortened" };
        try { ex.code.trim().split("\n").forEach((l) => JSON.parse(l)); return { status: "syntax-only", reason: "valid JSON Lines" }; } catch { /* not JSON Lines either */ }
        return { status: "failed", reason: `invalid JSON: ${e.message.slice(0, 110)}` };
      }
    case "bash": {
      // In a transcript, only the lines after a "$ " prompt are commands.
      const commands = ex.code.split("\n").filter((l) => /^\$ /.test(l)).map((l) => l.slice(2));
      const r = await exec("bash", ["-n"], { cwd: dir, input: commands.length ? commands.join("\n") : ex.code });
      return r.ok ? { status: "syntax-only", reason: "bash -n" } : { status: "failed", reason: `bash -n: ${r.err.trim().split("\n")[0]}` };
    }
    default:
      return { status: "not-run", reason: `no runner for ${ex.lang}` };
  }
}

/* --------------------------------------------------------------- everything */

const RUNS = new Set(["javascript", "python"]);

/** Everything with code in it that a learner is shown, apart from graded exercises (validate-content.mjs runs those). */
export function collectExamples(course) {
  const out = [];
  for (const { l } of lessonsOf(course)) {
    const all = fencesOf(l.body);
    for (const f of all) {
      if (f.lang === "text" || f.lang === "mermaid") continue;
      const family = (x) => (x === "typescript" ? "javascript" : x);
      const before = all.filter((b) => b.index < f.index && family(b.lang) === family(f.lang)).map((b) => (b.lang === "typescript" ? tsToJs(b.code) : b.code));
      out.push({ kind: "body", course: course.id, where: `${l.id}#${f.index}`, lang: f.lang, code: f.code, before, context: `${l.title}\n${l.body}` });
    }
    const ex = l.exercise;
    if (ex?.type === "predict") out.push({ kind: "predict", course: course.id, where: `${l.id}:exercise`, lang: ex.language === "js" ? "javascript" : ex.language, code: ex.code, before: [], context: `${ex.prompt} ${ex.explain}`, accept: ex.accept });
  }
  for (const { q, where } of questionsOf(course)) {
    const lang = q.language === "js" ? "javascript" : q.language;
    if (q.type === "code") q.accept.forEach((a, i) => out.push({ kind: "code-question", course: course.id, where: `${where}${i ? `:accept${i}` : ""}`, lang, code: q.code.replace("____", a), before: [], context: `${q.prompt} ${q.explain}` }));
    if (q.type === "debug" && q.fix && !/^(Delete|Remove|Move|Add|Swap|Replace|Split|Use|Put|Insert) (this|the|a|an|it|line|both)\b/.test(q.fix)) { // some fixes are instructions, not code
      const lines = q.code.split("\n");
      const indent = lines[q.answerLine - 1]?.match(/^\s*/)[0] || "";
      lines[q.answerLine - 1] = indent + q.fix.trim();
      out.push({ kind: "debug-question", course: course.id, where, lang, code: lines.join("\n"), before: [], context: `${q.prompt} ${q.explain}` });
    }
  }
  return out;
}

function tsToJs(code) {
  try { return stripTypeScriptTypes(code); } catch { return ""; }
}

export async function runExamples(examples, { exceptions = {}, onlyLanguages = null } = {}) {
  // The permission model compares real paths, and macOS temp folders are symlinks.
  const base = realpathSync(mkdtempSync(path.join(tmpdir(), "curriculum-")));
  // matplotlib builds a font cache on first import (about a minute); build it once and share it.
  if (examples.some((e) => e.lang === "python" && /matplotlib/.test(e.code))) await exec(PYTHON, ["-I", "-c", "import matplotlib.font_manager"], { cwd: mkdirp(path.join(base, "warm")), timeout: 180_000 });
  const queue = examples.map((ex, i) => ({ ex, i }));
  const results = new Array(examples.length);
  const usedExceptions = new Set();
  const worker = async () => {
    for (let job = queue.shift(); job; job = queue.shift()) {
      const { ex, i } = job;
      const dir = path.join(base, String(i));
      mkdirSync(dir);
      const key = `${ex.course}/${ex.where}@${codeHash(ex.code)}`;
      const began = Date.now();
      let r;
      if (onlyLanguages && !onlyLanguages.has(ex.lang)) r = { status: "not-run", reason: "language not selected" };
      else r = await checkExample(ex, dir);
      if (r.status !== "failed" && ex.kind === "predict" && RUNS.has(ex.lang) && TESTED.has(r.status)) {
        const tidy = (s) => String(s).split("\n").map((x) => x.trimEnd()).join("\n").trim();
        r = ex.accept.some((a) => tidy(a) === tidy(r.printed)) ? { ...r, status: "output-matched" } : { status: "failed", reason: `prints ${JSON.stringify(r.printed)}, accepted answers are ${JSON.stringify(ex.accept)}` };
      }
      if (r.status === "failed" && exceptions[key]) {
        usedExceptions.add(key);
        r = { status: "not-run", reason: `exception: ${exceptions[key]}` };
      }
      results[i] = { kind: ex.kind, course: ex.course, where: ex.where, lang: ex.lang, key, ms: Date.now() - began, ...r };
      rmSync(dir, { recursive: true, force: true });
    }
  };
  await Promise.all(Array.from({ length: Math.max(2, availableParallelism() - 2) }, worker));
  rmSync(base, { recursive: true, force: true });
  return { results, staleExceptions: Object.keys(exceptions).filter((k) => !usedExceptions.has(k) && examples.some((e) => k.startsWith(`${e.course}/`))) };
}
