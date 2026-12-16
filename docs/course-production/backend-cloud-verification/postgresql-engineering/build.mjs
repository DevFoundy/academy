import { writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
const course = (await import(pathToFileURL(process.cwd() + "/parts/course.mjs").href)).default;
const ID = /^[A-Za-z_$][A-Za-z0-9_$]*$/;
function str(s) {
  if (s.includes("\n")) return "`" + s.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${") + "`";
  return JSON.stringify(s);
}
function ser(v, ind = "") {
  const n = ind + "  ";
  if (typeof v === "string") return str(v);
  if (typeof v === "number" || typeof v === "boolean") return String(v);
  if (Array.isArray(v)) {
    if (!v.length) return "[]";
    if (v.every((x) => typeof x !== "object") && v.map((x) => ser(x)).join(", ").length < 90 && !v.some((x) => typeof x === "string" && x.includes("\n"))) return "[" + v.map((x) => ser(x)).join(", ") + "]";
    return "[\n" + v.map((x) => n + ser(x, n)).join(",\n") + ",\n" + ind + "]";
  }
  const ks = Object.keys(v).filter((k) => v[k] !== undefined);
  return "{\n" + ks.map((k) => n + (ID.test(k) ? k : JSON.stringify(k)) + ": " + ser(v[k], n)).join(",\n") + ",\n" + ind + "}";
}
const out = "/*\n * PostgreSQL and Relational Database Engineering (draft).\n * SQL in lesson bodies verified on PGlite (PostgreSQL 19.0 in WASM); see\n * docs/course-production/postgresql-engineering-references.md.\n */\nexport default " + ser(course) + ";\n";
writeFileSync(process.argv[2], out);
console.log("wrote", process.argv[2], out.length, "chars");
