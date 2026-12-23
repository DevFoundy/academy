import { SQL_DATASETS } from "/Users/epikkenta/Claude code/academy-wt-backend-cloud/src/data/sql-datasets.js";
import { DatabaseSync } from "node:sqlite";
const c = (await import("/Users/epikkenta/Claude code/academy-wt-backend-cloud/content/courses/postgresql-engineering.js")).default;
function run(ds, q, verify) { const db = new DatabaseSync(":memory:"); db.exec(SQL_DATASETS[ds].sql); let last = null;
  for (const st of q.split(";").map((s) => s.trim()).filter(Boolean)) { const p = db.prepare(st); if (/^\s*(select|with|pragma)\b/i.test(st)) last = p.all(); else p.run(); }
  if (verify) last = db.prepare(verify).all(); return JSON.stringify(last); }
for (const m of c.modules) for (const l of m.lessons) { const e = l.exercise; if (e.type !== "code" || e.language !== "sql") continue;
  const sol = run(e.dataset, e.solution, e.verify); let st; try { st = run(e.dataset, e.starter, e.verify); } catch (err) { st = "ERROR: " + err.message; }
  console.log(l.id, "\n  solution:", sol.slice(0, 300), "\n  starter: ", st.slice(0, 300)); }
