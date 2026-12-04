/*
 * Exercise harnesses shared by the in-browser runners and the Node content
 * validator, so "the solution passes its tests" means the same thing in both.
 * Pure module.
 */

/** Wrap a JavaScript test expression so one failing test can't stop the rest. */
const wrapTest = (check) =>
  `(() => { try { return { ok: !!(${check}) }; } catch (e) { return { ok: false, error: String((e && e.message) || e) }; } })()`;

/**
 * Build a self-contained JavaScript program. The environment must define
 * `__report(result)`. User code runs at function scope so tests can see its
 * top-level declarations; console output is captured.
 */
export function buildJsProgram(userCode, tests = []) {
  return `
const __out = [];
const __fmt = (v) => {
  if (typeof v === "string") return v;
  if (v === undefined) return "undefined";
  if (typeof v === "function") return "[Function " + (v.name || "anonymous") + "]";
  try { const s = JSON.stringify(v); return s === undefined ? String(v) : s; } catch (e) { return String(v); }
};
const __log = (...a) => { if (__out.length < 500) __out.push(a.map(__fmt).join(" ")); };
const __console = { log: __log, info: __log, warn: __log, error: __log, debug: __log, table: __log };
try {
  const __results = (function (console) {
${userCode}
;return [${tests.map((t) => wrapTest(t.check)).join(",\n")}];
  })(__console);
  __report({ output: __out.join("\\n"), error: null, results: __results });
} catch (e) {
  __report({ output: __out.join("\\n"), error: (e && e.name ? e.name + ": " + e.message : String(e)), results: [] });
}
`;
}

/** Python harness source; call __df_run(code, tests_json) → JSON string. */
export const PYTHON_HARNESS = `
import sys, io, json, traceback, contextlib

def __df_input(*args):
    raise RuntimeError("input() is not available in exercises; assign a value to a variable instead")

def __df_run(code, tests_json):
    tests = json.loads(tests_json)
    ns = {"__name__": "__main__", "input": __df_input}
    buf = io.StringIO()
    err = None
    with contextlib.redirect_stdout(buf):
        try:
            exec(compile(code, "<exercise>", "exec"), ns)
        except SyntaxError as e:
            err = "SyntaxError: %s (line %s)" % (e.msg, e.lineno)
        except Exception as e:
            frames = traceback.extract_tb(e.__traceback__)
            line = None
            for f in frames:
                if f.filename == "<exercise>":
                    line = f.lineno
            err = "%s: %s%s" % (type(e).__name__, e, (" (line %s)" % line) if line else "")
    results = []
    if err is None:
        sink = io.StringIO()
        for t in tests:
            try:
                with contextlib.redirect_stdout(sink):
                    results.append({"ok": bool(eval(t, ns))})
            except Exception as e:
                results.append({"ok": False, "error": "%s: %s" % (type(e).__name__, e)})
    return json.dumps({"output": buf.getvalue()[:20000], "error": err, "results": results})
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
  const results = tests.map((t, i) => ({ name: t.name, ok: !!(run.results && run.results[i] && run.results[i].ok), error: run.results?.[i]?.error || null }));
  let outputOk = null;
  if (typeof exercise.expectedOutput === "string") outputOk = normalizeOutput(run.output) === normalizeOutput(exercise.expectedOutput);
  const passed = !run.error && results.every((r) => r.ok) && outputOk !== false;
  return { passed, error: run.error || null, output: run.output || "", results, outputOk };
}

/* ------------------------------------------------------------------ SQL */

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
  if (!actual) return { ok: false, reason: "Your query did not return a result set. Use SELECT to return rows." };
  if (actual.columns.length !== expected.columns.length)
    return { ok: false, reason: `Expected ${expected.columns.length} column(s) (${expected.columns.join(", ")}), got ${actual.columns.length}.` };
  if (actual.values.length !== expected.values.length)
    return { ok: false, reason: `Expected ${expected.values.length} row(s), got ${actual.values.length}.` };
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
