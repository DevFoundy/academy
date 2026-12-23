/*
 * SQLite in the browser via sql.js (WebAssembly) in a Web Worker.
 * Each query runs against a fresh copy of the chosen sample database, so
 * learners can experiment (even DROP TABLE) without breaking anything.
 */
import { SQL_DATASETS } from "../data/sql-datasets.js";
import { createRuntime } from "./runtime.js";

export const SQLJS_VERSION = "1.13.0";
const BASE = `https://cdn.jsdelivr.net/npm/sql.js@${SQLJS_VERSION}/dist/`;

const WORKER_SRC = `
let SQL = null;
function run(schema, script, verify) {
  const db = new SQL.Database();
  try {
    db.exec(schema);
    db.exec("PRAGMA foreign_keys = ON;");
    const res = script.trim() ? db.exec(script) : [];
    let last = res.length ? res[res.length - 1] : null;
    if (verify) { const v = db.exec(verify); last = v.length ? v[v.length - 1] : { columns: [], values: [] }; }
    return { result: last };
  } catch (err) {
    return { error: String((err && err.message) || err) };
  } finally { db.close(); }
}
self.onmessage = ({ data: { id, job } }) => {
  const mine = run(job.schema, job.script, job.verify);
  const ref = job.reference ? run(job.schema, job.reference, job.verify) : null;
  postMessage({ id, result: { mine, ref } });
};
(async () => {
  importScripts(${JSON.stringify(`${BASE}sql-wasm.js`)});
  SQL = await initSqlJs({ locateFile: (f) => ${JSON.stringify(BASE)} + f });
  postMessage({ ready: true });
})().catch((err) => postMessage({ failed: String((err && err.message) || err) || "error" }));
`;

const runtime = createRuntime({ source: WORKER_SRC, loadTimeout: 60000 });
export const sqlIsReady = runtime.isReady;

/**
 * Run `script` against dataset; optionally also run `reference` (the solution)
 * for comparison. Resolves with { mine: { result } | { error }, ref } plus
 * timedOut, cancelled or unavailable when the query never finished.
 */
export async function runSql({ dataset, script, reference = null, verify = null, timeout = 10000, signal, onStart }) {
  const ds = SQL_DATASETS[dataset];
  if (!ds) return { mine: { error: `Unknown dataset "${dataset}"` }, ref: null };
  const r = await runtime.run({ schema: ds.sql, script, reference, verify }, { timeout, signal, onStart });
  if (r.result) return r.result;
  if (r.cancelled) return { mine: { error: "Stopped." }, ref: null, cancelled: true };
  if (r.timedOut) return { mine: { error: `The query ran for more than ${timeout / 1000} seconds and was stopped. Check for a recursive query or a join that never narrows down.` }, ref: null, timedOut: true };
  return { mine: { error: "The SQL engine couldn't be downloaded. Check your internet connection and try again." }, ref: null, unavailable: true };
}
