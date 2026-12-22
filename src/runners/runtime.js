/*
 * A language runtime that lives in one Web Worker and is reused between runs.
 *
 * The worker starts loading at once and posts { ready: true }, or { failed:
 * message }. After that it answers { id, job } with { id, result }.
 * Runs are queued, because a worker can only do one thing at a time. The clock
 * for a run starts when the runtime is ready and the run is the one in
 * progress, so a slow download is never blamed on the learner's code. A failed
 * download is forgotten, so the next run tries again.
 */
export function createRuntime({ source, loadTimeout, createWorker = (url) => new Worker(url) }) {
  let worker = null;
  let url = null;
  let ready = false;
  let loaded = false; // has worked at least once on this page
  let active = null;
  let queue = [];
  let loadTimer = null;
  let waiters = [];

  const stopWorker = () => {
    clearTimeout(loadTimer);
    worker?.terminate();
    if (url) URL.revokeObjectURL(url);
    worker = url = null;
    ready = false;
  };
  const settleWaiters = (ok) => {
    waiters.forEach((fn) => fn(ok));
    waiters = [];
  };
  const finish = (entry, outcome) => {
    clearTimeout(entry.timer);
    entry.signal?.removeEventListener("abort", entry.onAbort);
    if (active === entry) active = null;
    queue = queue.filter((x) => x !== entry);
    entry.resolve(outcome);
  };
  const failLoading = (reason) => {
    stopWorker();
    settleWaiters(false);
    [active, ...queue].filter(Boolean).forEach((entry) => finish(entry, { unavailable: true, reason }));
  };

  function start() {
    if (worker) return;
    try {
      url = URL.createObjectURL(new Blob([source], { type: "text/javascript" }));
      worker = createWorker(url);
    } catch (e) {
      return failLoading(String(e?.message || e));
    }
    loadTimer = setTimeout(() => failLoading("timeout"), loadTimeout);
    worker.onmessage = ({ data }) => {
      if (data.ready) {
        clearTimeout(loadTimer);
        ready = loaded = true;
        settleWaiters(true);
        pump();
      } else if (data.failed) failLoading(data.failed);
      else if (active?.id === data.id) {
        finish(active, { result: data.result });
        pump();
      }
    };
    worker.onerror = (e) => {
      e.preventDefault?.();
      failLoading(e.message || "error");
    };
  }

  function pump() {
    if (active || !queue.length) return;
    start();
    if (!ready || !queue.length) return;
    active = queue.shift();
    const entry = active;
    entry.onStart?.();
    entry.timer = setTimeout(() => {
      stopWorker(); // the only way to interrupt a busy worker
      finish(entry, { timedOut: true });
      pump();
    }, entry.timeout);
    worker.postMessage({ id: entry.id, job: entry.job });
  }

  let nextId = 1;
  return {
    isReady: () => ready,
    hasLoaded: () => loaded,
    /** Start downloading. Resolves true when ready, false when it couldn't load. */
    warm: () =>
      ready
        ? Promise.resolve(true)
        : new Promise((resolve) => {
            waiters.push(resolve);
            start();
          }),
    /** Resolves with one of { result }, { timedOut }, { cancelled }, { unavailable, reason }. */
    run: (job, { timeout, signal, onStart } = {}) =>
      new Promise((resolve) => {
        const entry = { id: nextId++, job, timeout, signal, onStart, resolve };
        entry.onAbort = () => {
          const wasRunning = active === entry;
          if (wasRunning) stopWorker();
          finish(entry, { cancelled: true });
          if (wasRunning) pump();
        };
        if (signal?.aborted) return resolve({ cancelled: true });
        signal?.addEventListener("abort", entry.onAbort);
        queue.push(entry);
        pump();
      }),
  };
}
