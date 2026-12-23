/*
 * Runs learner JavaScript in a disposable Web Worker:
 *  - off the main thread, so infinite loops can't freeze the page (terminated after `timeout`)
 *  - no DOM access; network, storage and worker-spawning APIs are removed before user code runs
 *  - console output captured by the shared harness (core/harness.js)
 */
import { buildJsProgram, lineFromStack, JS_LINES_BEFORE_CODE } from "../core/harness.js";

/** Remove network and storage from a worker, including the inherited copies. Also used by the Python runner. */
export const LOCKDOWN = `
(() => {
  const names = ["fetch", "XMLHttpRequest", "WebSocket", "WebSocketStream", "WebTransport", "EventSource", "importScripts", "Worker", "SharedWorker", "indexedDB", "caches", "cookieStore", "BroadcastChannel", "navigator"];
  for (const name of names) {
    for (let o = Object.getPrototypeOf(self); o; o = Object.getPrototypeOf(o)) { try { delete o[name]; } catch (e) {} }
    try { Object.defineProperty(self, name, { value: undefined, configurable: false, writable: false }); } catch (e) {}
  }
})();
`;

const PREAMBLE = `${LOCKDOWN}
const { __report, __emit } = (() => {
  const post = self.postMessage.bind(self);
  post({ df: "start" });
  return { __report: (result) => post({ df: "result", result }), __emit: (line) => post({ df: "line", line }) };
})();
`;
const LINES_BEFORE = PREAMBLE.split("\n").length - 1 + JS_LINES_BEFORE_CODE;
/** Starting the worker isn't the learner's time, so it has its own, longer limit. */
const START_TIMEOUT_MS = 20000;

/** Resolves (never rejects) with { output, error, results, line?, timedOut?, cancelled?, unavailable? }. */
export function runJavaScript(code, tests = [], { timeout = 3000, signal } = {}) {
  return new Promise((resolve) => {
    const codeLines = code.split("\n").length;
    const url = URL.createObjectURL(new Blob([PREAMBLE + buildJsProgram(code, tests)], { type: "text/javascript" }));
    const printed = [];
    let worker;
    let timer;
    const done = (result) => {
      clearTimeout(timer);
      signal?.removeEventListener("abort", onAbort);
      worker?.terminate();
      URL.revokeObjectURL(url);
      resolve({ output: printed.join("\n"), error: null, results: [], ...result });
    };
    const onAbort = () => done({ error: "Stopped.", cancelled: true });
    const cannotStart = () => done({ error: "This browser couldn't start a sandboxed worker to run code.", unavailable: true });
    if (signal?.aborted) return onAbort();
    signal?.addEventListener("abort", onAbort);
    timer = setTimeout(cannotStart, START_TIMEOUT_MS);
    try {
      worker = new Worker(url);
    } catch {
      return cannotStart();
    }
    worker.onmessage = ({ data }) => {
      if (data?.df === "start") {
        clearTimeout(timer);
        timer = setTimeout(() => done({ error: `Your code ran for more than ${timeout / 1000} seconds and was stopped. Check for a loop whose condition never becomes false.`, timedOut: true }), timeout);
      } else if (data?.df === "line") printed.push(data.line);
      else if (data?.df === "result") done({ ...data.result, line: lineFromStack(data.result.stack, LINES_BEFORE, codeLines) });
    };
    worker.onerror = (e) => {
      e.preventDefault();
      const line = e.lineno ? e.lineno - LINES_BEFORE : 0;
      // The learner's code sits inside a function: a missing bracket is only noticed after their last line.
      if (line > codeLines) return done({ error: "SyntaxError: the code ends before everything is closed. Look for a missing }, ) or ].", line: codeLines });
      done({ error: e.message ? e.message.replace(/^Uncaught /, "") : "Your code has a syntax error.", line: line >= 1 ? line : null });
    };
  });
}
