import { readFileSync, writeFileSync } from "node:fs";
const bodies = {};
for (const f of ["m1.md", "m2.md", "m3.md", "m4.md", "m5.md"]) {
  const parts = readFileSync(new URL(f, import.meta.url), "utf8").split(/^<!-- lesson: ([\w-]+) -->\n/m);
  for (let i = 1; i < parts.length; i += 2) bodies[parts[i]] = parts[i + 1].trim();
}
globalThis.B = (id) => { if (!(id in bodies)) throw new Error("missing body " + id); return { __body: bodies[id] }; };
const a = await import("./course-a.mjs");
const b = await import("./course-b.mjs");
const c = await import("./course-c.mjs");
const course = { ...a.meta, modules: [a.module1, a.module2, b.module3, b.module4, c.module5], project: c.project, final: c.final };
const TL = new Set(["description", "brief"]);
const esc = (s) => s.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
const ident = /^[A-Za-z_$][\w$]*$/;
function ser(v, ind, key) {
  const pad = "  ".repeat(ind), pad1 = "  ".repeat(ind + 1);
  if (v && typeof v === "object" && "__body" in v) return "`" + esc(v.__body) + "`";
  if (typeof v === "string") return TL.has(key) ? "`" + esc(v) + "`" : JSON.stringify(v);
  if (typeof v === "number" || typeof v === "boolean" || v === null) return JSON.stringify(v);
  if (Array.isArray(v)) {
    if (v.every((x) => typeof x !== "object" || x === null) && JSON.stringify(v).length < 90) return "[" + v.map((x) => ser(x, 0)).join(", ") + "]";
    return "[\n" + v.map((x) => pad1 + ser(x, ind + 1)).join(",\n") + ",\n" + pad + "]";
  }
  const entries = Object.entries(v);
  return "{\n" + entries.map(([k, x]) => pad1 + (ident.test(k) ? k : JSON.stringify(k)) + ": " + ser(x, ind + 1, k)).join(",\n") + ",\n" + pad + "}";
}
const out = "export default " + ser(course, 0) + ";\n";
writeFileSync(process.argv[2], out);
console.log("wrote", process.argv[2], out.length);
