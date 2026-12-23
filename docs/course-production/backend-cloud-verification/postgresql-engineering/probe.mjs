import { PGlite } from "../node_modules/@electric-sql/pglite/dist/index.js";
const db = new PGlite();
console.log((await db.query("select version()")).rows);
console.log((await db.query("select name from pg_available_extensions order by 1")).rows.map(r=>r.name).join(","));
