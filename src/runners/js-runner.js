/*
 * Runs learner JavaScript in a disposable Web Worker:
 *  - off the main thread, so infinite loops can't freeze the page (terminated after `timeout`)
 *  - no DOM access; network and worker-spawning APIs are removed before user code runs
 *  - console output captured by the shared harness (core/harness.js)
 */
import { buildJsProgram } from "../core/harness.js";

const PREAMBLE = `
(() => {
  const block = (name) => { try { Object.defineProperty(self, name, { value: undefined, configurable: false, writable: false }); } catch (e) {} };
  ["fetch", "XMLHttpRequest", "WebSocket", "EventSource", "importScripts", "Worker", "SharedWorker", "indexedDB", "caches", "BroadcastChannel", "navigator"].forEach(block);
})();
const __report = (r) => postMessage(r);
`;

export function runJavaScript(code, tests = [], { timeout = 3000 } = {}) {
  return new Promise((resolve) => {
    const src = PREAMBLE + buildJsProgram(code, tests);
    const url = URL.createObjectURL(new Blob([src], { type: "text/javascript" }));
    let worker;
    const done = (result) => {
      clearTimeout(timer);
      worker?.terminate();
      URL.revokeObjectURL(url);
      resolve(result);
    };
    const timer = setTimeout(() => done({ output: "", error: `Your code ran for more than ${timeout / 1000} seconds and was stopped. Check for a loop whose condition never becomes false.`, results: [], timedOut: true }), timeout);
    try {
      worker = new Worker(url);
    } catch (e) {
      return done({ output: "", error: "This browser couldn't start a sandboxed worker to run code.", results: [] });
    }
    worker.onmessage = (e) => done(e.data);
    worker.onerror = (e) => {
      e.preventDefault();
      done({ output: "", error: e.message ? e.message.replace(/^Uncaught /, "") : "Your code has a syntax error.", results: [], line: e.lineno });
    };
  });
}
