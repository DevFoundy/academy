/*
 * Exercise harnesses shared by the in-browser runners and the Node content
 * validator, so "the solution passes its tests" means the same thing in both.
 * Pure module.
 */

/**
 * Split a test such as `add(1, 2) === 3` into its two sides, so a failing test
 * can show what the code returned next to what was expected. Returns null for
 * anything else (`&&`, a regular expression, two comparisons…), and the check
 * is then evaluated as it was written.
 */
export function splitEquality(check) {
  const src = String(check);
  let depth = 0;
  let at = -1;
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (ch === '"' || ch === "'" || ch === "`") {
      if (ch === "`" && src.includes("${")) return null;
      for (i++; i < src.length && src[i] !== ch; i++) if (src[i] === "\\") i++;
    } else if ("([{".includes(ch)) depth++;
    else if (")]}".includes(ch)) depth--;
    else if (depth === 0) {
      if (src.startsWith("===", i)) {
        if (at !== -1) return null;
        at = i;
        i += 2;
      } else if (/[&|^?:,;=]/.test(ch) || src.startsWith("!=", i)) return null;
    }
  }
  if (at === -1) return null;
  const sides = [src.slice(0, at).trim(), src.slice(at + 3).trim()];
  try {
    sides.forEach((side) => new Function(`return (${side}\n);`)); // parsed, never called
  } catch {
    return null;
  }
  return sides;
}

/** Wrap a JavaScript test expression so one failing test can't stop the rest. Each side runs once. */
const wrapTest = (check) => {
  const sides = splitEquality(check);
  const body = sides
    ? `const __a = (${sides[0]}); const __b = (${sides[1]}); return __a === __b ? { ok: true } : { ok: false, call: ${JSON.stringify(sides[0])}, actual: __clip(__a), expected: __clip(__b) };`
    : `return { ok: !!(${check}) };`;
  return `(() => { try { ${body} } catch (e) { return { ok: false, error: String((e && e.message) || e) }; } })()`;
};

/**
 * Build a self-contained JavaScript program. The environment must define
 * `__report(result)`, and may define `__emit(line)` to receive output as it is
 * printed. User code runs at function scope so tests can see its top-level
 * declarations; console output is captured.
 */
export function buildJsProgram(userCode, tests = []) {
  return `
const __out = [];
const __show = (v, seen = []) => {
  if (typeof v === "string") return JSON.stringify(v);
  if (typeof v === "function") return "[Function " + (v.name || "anonymous") + "]";
  if (typeof v === "bigint") return v + "n";
  if (v === null || typeof v !== "object") return String(v);
  if (seen.includes(v)) return "[Circular]";
  const next = [...seen, v];
  try {
    const kind = Object.prototype.toString.call(v).slice(8, -1);
    if (kind === "Error") return String(v);
    if (Array.isArray(v)) return "[" + Array.from(v, (x) => __show(x, next)).join(",") + "]";
    if (kind === "Map") return "Map {" + Array.from(v, (e) => __show(e[0], next) + " => " + __show(e[1], next)).join(", ") + "}";
    if (kind === "Set") return "Set {" + Array.from(v, (x) => __show(x, next)).join(", ") + "}";
    if (typeof v.toJSON === "function" || kind === "Promise" || kind === "RegExp") return kind === "Promise" ? "Promise {}" : kind === "RegExp" ? String(v) : JSON.stringify(v);
    return "{" + Object.keys(v).map((k) => JSON.stringify(k) + ":" + __show(v[k], next)).join(",") + "}";
  } catch (e) { return Object.prototype.toString.call(v); }
};
const __clip = (v) => { const s = __show(v); return s.length > 300 ? s.slice(0, 300) + "…" : s; };
const __fmt = (v) => (typeof v === "string" ? v : __show(v));
const __log = (...a) => {
  if (__out.length >= 500) return;
  const line = a.map(__fmt).join(" ");
  __out.push(line);
  if (typeof __emit === "function") __emit(line);
};
const __console = { log: __log, info: __log, warn: __log, error: __log, debug: __log, table: __log };
try {
  const __results = (function (console) {
${userCode}
;return [${tests.map((t) => wrapTest(t.check)).join(",\n")}];
  })(__console);
  __report({ output: __out.join("\\n"), error: null, results: __results });
} catch (e) {
  __report({ output: __out.join("\\n"), error: (e && e.name ? e.name + ": " + e.message : String(e)), results: [], stack: String((e && e.stack) || "") });
}
`;
}

/** How many lines of a built program come before the learner's first line. */
export const JS_LINES_BEFORE_CODE = buildJsProgram("@@").split("\n").indexOf("@@");

/**
 * The learner's own line behind an error, or null. `stack` is an Error stack
 * from a program loaded from a blob: URL; `before` is how many lines come
 * before the learner's code in that file.
 */
export function lineFromStack(stack, before, codeLines) {
  for (const m of String(stack || "").matchAll(/blob:[^\s)]*?:(\d+):\d+/g)) {
    const line = Number(m[1]) - before;
    if (line >= 1 && line <= codeLines) return line;
  }
  return null;
}

/** Python harness source; call __df_run(code, tests_json) → JSON string. */
export const PYTHON_HARNESS = `
import sys, io, json, ast, traceback, contextlib

def __df_input(*args):
    raise RuntimeError("input() is not available in exercises; assign a value to a variable instead")

def __df_repr(value):
    text = repr(value)
    return text[:300] + "…" if len(text) > 300 else text

def __df_check(check, ns):
    tree = ast.parse(check.strip(), mode="eval")
    body = tree.body
    if isinstance(body, ast.Compare) and len(body.ops) == 1 and isinstance(body.ops[0], ast.Eq):
        side = lambda node: eval(compile(ast.Expression(node), "<test>", "eval"), ns)
        actual, expected = side(body.left), side(body.comparators[0])
        if bool(actual == expected):
            return {"ok": True}
        return {"ok": False, "call": ast.unparse(body.left), "actual": __df_repr(actual), "expected": __df_repr(expected)}
    return {"ok": bool(eval(compile(tree, "<test>", "eval"), ns))}

def __df_run(code, tests_json):
    tests = json.loads(tests_json)
    ns = {"__name__": "__main__", "input": __df_input}
    buf = io.StringIO()
    err = None
    line = None
    with contextlib.redirect_stdout(buf):
        try:
            exec(compile(code, "<exercise>", "exec"), ns)
        except SyntaxError as e:
            line = e.lineno
            err = "%s: %s (line %s)" % (type(e).__name__, e.msg, e.lineno)
        except BaseException as e:
            if not (isinstance(e, SystemExit) and e.code in (None, 0)):
                for f in traceback.extract_tb(e.__traceback__):
                    if f.filename == "<exercise>":
                        line = f.lineno
                err = "%s: %s%s" % (type(e).__name__, e, (" (line %s)" % line) if line else "")
    results = []
    if err is None:
        sink = io.StringIO()
        for t in tests:
            try:
                with contextlib.redirect_stdout(sink):
                    results.append(__df_check(t, ns))
            except BaseException as e:
                results.append({"ok": False, "error": "%s: %s" % (type(e).__name__, e)})
    return json.dumps({"output": buf.getvalue()[:20000], "error": err, "line": line, "results": results})
`;

export const normalizeOutput = (s) =>
  String(s ?? "")
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((l) => l.replace(/\s+$/, ""))
    .join("\n")
    .trim();

/** Grade a JS/Python run against an exercise definition. */
export function gradeRun(exercise, run) {
  const tests = exercise.tests || [];
  const results = tests.map((t, i) => {
    const { ok, error, call, actual, expected } = run.results?.[i] || {};
    return { name: t.name, ok: !!ok, error: error || null, ...(call && !ok ? { call, actual, expected } : {}) };
  });
  let outputOk = null;
  if (typeof exercise.expectedOutput === "string") outputOk = normalizeOutput(run.output) === normalizeOutput(exercise.expectedOutput);
  const passed = !run.error && results.every((r) => r.ok) && outputOk !== false;
  // After an error or a stop the tests never ran, which isn't the same as failing them.
  return { passed, error: run.error || null, line: run.line || null, timedOut: !!run.timedOut, ran: !run.error, output: run.output || "", results, outputOk };
}

/* ------------------------------------------------------------------ SQL */

const count = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

const normCell = (v) => {
  if (v === null || v === undefined) return "∅";
  if (typeof v === "number" || (typeof v === "string" && /^-?\d+(\.\d+)?$/.test(v))) {
    const n = Number(v);
    return Number.isInteger(n) ? String(n) : n.toFixed(4).replace(/0+$/, "").replace(/\.$/, "");
  }
  return String(v);
};

/**
 * Compare a learner's SQL result with the reference result.
 * Results are { columns: string[], values: any[][] } (sql.js shape).
 * Column names are not compared (aliases are a style choice); count, rows and
 * — when orderMatters — row order are.
 */
export function compareSqlResults(actual, expected, orderMatters = false) {
  // Without a reference there is nothing to compare with, and an empty script must not pass.
  if (!expected.columns.length) return { ok: false, reason: "This one can't be checked: its own reference query returned nothing. Your query ran, and nothing was marked wrong." };
  // sql.js reports a query that matched nothing the same way as a statement that isn't a query.
  if (!actual) return expected.values.length ? { ok: false, reason: `No rows came back; ${expected.values.length} expected. End with a SELECT, and check that its conditions can match some rows.` } : { ok: true };
  if (actual.columns.length !== expected.columns.length)
    return { ok: false, reason: `Expected ${count(expected.columns.length, "column")} (${expected.columns.join(", ")}), got ${actual.columns.length}.` };
  if (actual.values.length !== expected.values.length)
    return { ok: false, reason: `Expected ${count(expected.values.length, "row")}, got ${actual.values.length}.` };
  const key = (row) => row.map(normCell).join("␟");
  const a = actual.values.map(key);
  const e = expected.values.map(key);
  if (orderMatters) {
    const idx = a.findIndex((r, i) => r !== e[i]);
    return idx === -1 ? { ok: true } : { ok: false, reason: `Row ${idx + 1} differs from the expected result (check ORDER BY and your filters).` };
  }
  const sa = [...a].sort();
  const se = [...e].sort();
  const same = sa.every((r, i) => r === se[i]);
  return same ? { ok: true } : { ok: false, reason: "The rows returned don't match the expected result. Check your filters, joins and selected columns." };
}

/* ------------------------------------------------------------------ HTML */

/**
 * Run structural checks against a parsed document (DOMParser output — scripts
 * never execute). Check shape: { description, selector, min?, max?, text?, attr?: { name, value? } }.
 */
export function runHtmlChecks(doc, checks = []) {
  return checks.map((c) => {
    let nodes = [];
    try {
      nodes = [...doc.querySelectorAll(c.selector)];
    } catch {
      return { name: c.description, ok: false, error: "Invalid selector in exercise definition" };
    }
    if (c.text) nodes = nodes.filter((n) => (n.textContent || "").toLowerCase().includes(c.text.toLowerCase()));
    if (c.attr) nodes = nodes.filter((n) => n.hasAttribute(c.attr.name) && (c.attr.value === undefined || n.getAttribute(c.attr.name) === c.attr.value) && (c.attr.nonEmpty ? n.getAttribute(c.attr.name).trim() !== "" : true));
    const min = c.min ?? 1;
    const ok = nodes.length >= min && (c.max === undefined || nodes.length <= c.max);
    return { name: c.description, ok };
  });
}
