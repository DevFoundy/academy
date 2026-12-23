/*
 * Python via Pyodide (CPython compiled to WebAssembly) in a Web Worker.
 * The runtime (~6 MB compressed) is downloaded once from a pinned CDN version and cached
 * by the browser. A run that exceeds the timeout terminates the worker; the
 * next run starts a fresh one. Once Python has loaded, the worker loses its
 * network and storage APIs, which learner code could otherwise reach through
 * Python's `js` module.
 */
import { PYTHON_HARNESS } from "../core/harness.js";
import { LOCKDOWN } from "./js-runner.js";
import { createRuntime } from "./runtime.js";

export const PYODIDE_VERSION = "0.27.7";
const INDEX_URL = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;

const WORKER_SRC = `
let py = null;
self.onmessage = ({ data: { id, job } }) => {
  let result;
  try {
    py.globals.set("__df_code", job.code);
    py.globals.set("__df_tests", JSON.stringify(job.tests));
    result = JSON.parse(py.runPython("__df_run(__df_code, __df_tests)"));
  } catch (err) {
    result = { output: "", error: String((err && err.message) || err).trim().split("\\n").slice(-3).join("\\n"), results: [] };
  }
  postMessage({ id, result });
};
(async () => {
  importScripts(${JSON.stringify(`${INDEX_URL}pyodide.js`)});
  py = await loadPyodide({ indexURL: ${JSON.stringify(INDEX_URL)} });
  py.runPython(${JSON.stringify(PYTHON_HARNESS)});
  ${LOCKDOWN}
  postMessage({ ready: true });
})().catch((err) => postMessage({ failed: String((err && err.message) || err) || "error" }));
`;

/**
 * Audit item D4: a cold load was measured at 83 s, so the first-load limit is 180 s.
 * Kept as a named export so the test suite can pin it.
 */
export const FIRST_LOAD_TIMEOUT_MS = 180000;

const runtime = createRuntime({ source: WORKER_SRC, loadTimeout: FIRST_LOAD_TIMEOUT_MS });

export const pythonIsWarm = runtime.isReady;
/** True once Python has worked on this page: a restart then comes from the browser's cache. */
export const pythonHasLoaded = runtime.hasLoaded;

/**
 * Start downloading the runtime before the learner presses Run (called when a
 * lesson with a Python exercise opens). Skipped when the browser asks to save data.
 */
export function warmPython() {
  if (typeof navigator !== "undefined" && (navigator.connection?.saveData || navigator.onLine === false)) return null;
  return runtime.warm();
}

/** Resolves (never rejects) with { output, error, results, line?, timedOut?, cancelled?, unavailable? }. */
export async function runPython(code, tests = [], { timeout = 8000, signal, onStart } = {}) {
  const job = { code, tests: tests.map((t) => (typeof t === "string" ? t : t.check)) };
  const r = await runtime.run(job, { timeout, signal, onStart });
  if (r.result) return r.result;
  const none = { output: "", results: [] };
  if (r.cancelled) return { ...none, error: "Stopped.", cancelled: true };
  if (r.timedOut) return { ...none, error: `Your code ran for more than ${timeout / 1000} seconds and was stopped. Check for a loop that never ends.`, timedOut: true };
  return { ...none, error: "Python couldn't be downloaded. Check your internet connection and try again.", unavailable: true };
}
