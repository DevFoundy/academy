/*
 * SQLite in the browser via sql.js (WebAssembly) in a Web Worker.
 * Each query runs against a fresh copy of the chosen sample database, so
 * learners can experiment (even DROP TABLE) without breaking anything.
 */
import { SQL_DATASETS } from "../data/sql-datasets.js";

export const SQLJS_VERSION = "1.13.0";
const BASE = `https://cdn.jsdelivr.net/npm/sql.js@${SQLJS_VERSION}/dist/`;

const WORKER_SRC = `
let SQL = null;
async function boot() {
  importScripts(${JSON.stringify(BASE + "sql-wasm.js")});
  SQL = await initSqlJs({ locateFile: (f) => ${JSON.stringify(BASE)} + f });
}
let ready = null;
function run(schema, script, verify) {
  const db = new SQL.Database();
  try {
    db.exec(schema);
    db.exec("PRAGMA foreign_keys = ON;");
    const res = script.trim() ? db.exec(script) : [];
    let last = res.length ? res[res.length - 1] : null;
    if (verify) { const v = db.exec(verify); last = v.length ? v[v.length - 1] : { columns: [], values: [] }; }
    return { result: last, statements: res.length, changes: db.getRowsModified() };
  } finally { db.close(); }
}
self.onmessage = async (e) => {
  const { id, schema, script, reference, verify } = e.data;
  try {
    if (!ready) ready = boot();
    await ready;
    const mine = (() => { try { return run(schema, script, verify); } catch (err) { return { error: String(err.message || err) }; } })();
    const ref = reference ? run(schema, reference, verify) : null;
    postMessage({ id, mine, ref });
  } catch (err) {
    postMessage({ id, mine: { error: "The SQL engine couldn't be downloaded. Check your internet connection and try again." }, ref: null });
  }
};
`;

let worker = null;
let seq = 1;
const pending = new Map();

function getWorker() {
  if (worker) return worker;
  worker = new Worker(URL.createObjectURL(new Blob([WORKER_SRC], { type: "text/javascript" })));
  worker.onmessage = (e) => {
    const p = pending.get(e.data.id);
    if (p) {
      pending.delete(e.data.id);
      p(e.data);
    }
  };
  return worker;
}

/** Run `script` against dataset; optionally also run `reference` (the solution) for comparison. */
export function runSql({ dataset, script, reference = null, verify = null, timeout = 30000 }) {
  const ds = SQL_DATASETS[dataset];
  if (!ds) return Promise.resolve({ mine: { error: `Unknown dataset "${dataset}"` }, ref: null });
  return new Promise((resolve) => {
    const id = seq++;
    const timer = setTimeout(() => {
      pending.delete(id);
      worker?.terminate();
      worker = null;
      resolve({ mine: { error: "The query took too long and was stopped." }, ref: null });
    }, timeout);
    pending.set(id, (r) => {
      clearTimeout(timer);
      resolve(r);
    });
    getWorker().postMessage({ id, schema: ds.sql, script, reference, verify });
  });
}
