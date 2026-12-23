// Runs every ```sql block of every lesson in the course on a fresh PGlite per lesson.
// Blocks containing "-- not executed" are skipped. A statement whose text contains "-- ERROR"
// (a comment naming the expected error) is expected to fail.
import { PGlite } from "../node_modules/@electric-sql/pglite/dist/index.js";
import { btree_gist } from "../node_modules/@electric-sql/pglite/dist/contrib/btree_gist.js";
import { pgcrypto } from "../node_modules/@electric-sql/pglite/dist/contrib/pgcrypto.js";
import { pg_stat_statements } from "../node_modules/@electric-sql/pglite/dist/contrib/pg_stat_statements.js";
import { pathToFileURL } from "node:url";
const file = process.argv[2];
const only = process.argv[3];
const course = (await import(pathToFileURL(file).href + "?t=" + Date.now())).default;

function split(sql) {
  const out = []; let cur = ""; let i = 0; let inS = false, dollar = null;
  while (i < sql.length) {
    const c = sql[i];
    if (!inS && !dollar && c === "-" && sql[i + 1] === "-") { const j = sql.indexOf("\n", i); const end = j < 0 ? sql.length : j; cur += sql.slice(i, end); i = end; continue; }
    if (!dollar && c === "'") { inS = !inS; cur += c; i++; continue; }
    if (!inS && c === "$") { const m = sql.slice(i).match(/^\$[A-Za-z_]*\$/); if (m) { if (dollar === m[0]) dollar = null; else if (!dollar) dollar = m[0]; cur += m[0]; i += m[0].length; continue; } }
    if (!inS && !dollar && c === ";") { i++; const rest = sql.slice(i).match(/^[ \t]*--[^\n]*/); if (rest) { cur += " " + rest[0].trim(); i += rest[0].length; } if (cur.trim()) out.push(cur.trim()); cur = ""; continue; }
    cur += c; i++;
  }
  if (cur.replace(/--.*$/gm, "").trim()) out.push(cur.trim());
  return out.filter((s) => s.replace(/--.*$/gm, "").trim());
}
let stmts = 0, unexpected = 0, expectedErr = 0, skipped = 0;
for (const m of course.modules) for (const l of m.lessons) {
  if (only && l.id !== only) continue;
  const blocks = [...l.body.matchAll(/```sql\n([\s\S]*?)```/g)].map((x) => x[1].replace(/\\`/g, "`").replace(/\\\$\{/g, "${"));
  if (!blocks.length) continue;
  const db = new PGlite({ extensions: { btree_gist, pgcrypto, pg_stat_statements } });
  console.log(`\n=== ${l.id} (${blocks.length} blocks)`);
  for (const [bi, b] of blocks.entries()) {
    if (/--\s*not executed/i.test(b)) { skipped++; console.log(`  [block ${bi + 1}] SKIPPED (not executed)`); continue; }
    for (const s of split(b)) {
      stmts++;
      const expectErr = /--\s*ERROR/.test(s);
      try {
        const r = await db.exec(s);
        const rows = r.at(-1)?.rows;
        const short = s.replace(/--.*$/gm, "").replace(/\s+/g, " ").trim().slice(0, 70);
        if (expectErr) { unexpected++; console.log(`  !! expected error but OK: ${short}`); }
        else console.log(`  ok  ${short}${rows && rows.length ? "  => " + JSON.stringify(rows.slice(0, 8)).slice(0, 400) : ""}`);
      } catch (e) {
        const short = s.replace(/--.*$/gm, "").replace(/\s+/g, " ").trim().slice(0, 70);
        if (expectErr) { expectedErr++; console.log(`  err(expected) ${short} :: ${e.message}`); }
        else { unexpected++; console.log(`  !! ERROR ${short} :: ${e.message}`); }
      }
    }
  }
  await db.close();
}
console.log(`\nstatements ${stmts}, expected errors ${expectedErr}, unexpected ${unexpected}, skipped blocks ${skipped}`);
