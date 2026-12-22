/*
 * Python via Pyodide (CPython compiled to WebAssembly) in a Web Worker.
 * The runtime (~10 MB) is downloaded once from a pinned CDN version and cached
 * by the browser. A run that exceeds the timeout terminates the worker; the
 * next run starts a fresh one.
 */
import { PYTHON_HARNESS } from "../core/harness.js";

export const PYODIDE_VERSION = "0.27.7";
const INDEX_URL = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;

const WORKER_SRC = `
let ready = null;
async function boot() {
  importScripts(${JSON.stringify(INDEX_URL + "pyodide.js")});
  const py = await loadPyodide({ indexURL: ${JSON.stringify(INDEX_URL)} });
  py.runPython(${JSON.stringify(PYTHON_HARNESS)});
  return py;
}
self.onmessage = async (e) => {
  const { id, code, tests } = e.data;
  try {
    if (!ready) ready = boot();
    const py = await ready;
    py.globals.set("__df_code", code);
    py.globals.set("__df_tests", JSON.stringify(tests));
    const out = py.runPython("__df_run(__df_code, __df_tests)");
    postMessage({ id, result: JSON.parse(out) });
  } catch (err) {
    const msg = String(err && err.message || err);
    postMessage({ id, result: { output: "", error: /importScripts|NetworkError|Failed to fetch|load/i.test(msg) ? "Python couldn't be downloaded. Check your internet connection and try again." : msg.split("\\n").slice(-3).join("\\n"), results: [] } });
  }
};
`;

let worker = null;
let nextId = 1;
let warm = false;
const pending = new Map();

function getWorker() {
  if (worker) return worker;
  const url = URL.createObjectURL(new Blob([WORKER_SRC], { type: "text/javascript" }));
  worker = new Worker(url);
  worker.onmessage = (e) => {
    const p = pending.get(e.data.id);
    if (p) {
      pending.delete(e.data.id);
      warm = true;
      p(e.data.result);
    }
  };
  worker.onerror = () => {
    pending.forEach((p) => p({ output: "", error: "The Python runtime failed to start. Check your connection and try again.", results: [] }));
    pending.clear();
    worker?.terminate();
    worker = null;
  };
  return worker;
}

export const pythonIsWarm = () => warm;

/**
 * Audit item D4: a cold load was measured at 83 s, so the first-load limit is 180 s.
 * Kept as a named export so the test suite can pin it.
 */
export const FIRST_LOAD_TIMEOUT_MS = 180000;

let warming = null;
/**
 * Start downloading the runtime before the learner presses Run (called when a
 * lesson with a Python exercise opens). Skipped when the browser asks to save data.
 */
export function warmPython() {
  if (warm || warming) return warming;
  if (typeof navigator !== "undefined" && navigator.connection?.saveData) return null;
  warming = runPython("", []).finally(() => { warming = null; });
  return warming;
}

export function runPython(code, tests = [], { timeout = 8000, firstLoadTimeout = FIRST_LOAD_TIMEOUT_MS } = {}) {
  return new Promise((resolve) => {
    const id = nextId++;
    const w = getWorker();
    const wasWarm = warm;
    const limit = wasWarm ? timeout : firstLoadTimeout;
    const timer = setTimeout(() => {
      pending.delete(id);
      worker?.terminate();
      worker = null;
      warm = false;
      const stopped = { output: "", error: wasWarm ? `Your code ran for more than ${timeout / 1000} seconds and was stopped. Check for a loop that never ends.` : "Python took too long to start or run. Check your connection, then try again.", results: [], timedOut: true };
      // Other runs queued on the terminated worker (e.g. a warm-up) would never hear back.
      pending.forEach((p) => p({ ...stopped, error: "Python was restarted. Run your code again." }));
      pending.clear();
      resolve(stopped);
    }, limit);
    pending.set(id, (r) => {
      clearTimeout(timer);
      resolve(r);
    });
    w.postMessage({ id, code, tests: tests.map((t) => (typeof t === "string" ? t : t.check)) });
  });
}
