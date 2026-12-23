// Assemble content/courses/rest-api-design.js from lessons/*.md, snippets/* and course-src.mjs.
import { readFileSync, writeFileSync } from "node:fs";
import course from "./course-src.mjs";

const here = new URL("..", import.meta.url);
const read = (p) => readFileSync(new URL(p, here), "utf8");

function body(file) {
  return read(`lessons/${file}.md`)
    .replace(/^@@include (\S+)(?: (\S+))?@@$/gm, (_, f, lang) => {
      const code = read(`snippets/${f}`).replace(/\n+$/, "");
      const language = lang || (f.endsWith(".yaml") ? "yaml" : "javascript");
      return "```" + language + "\n" + code + "\n```";
    })
    .replace(/\n+$/, "");
}

for (const m of course.modules) for (const l of m.lessons) l.body = body(l.body);

// Authoring put most keys in the same slot. Options are shuffled on screen, but vary the
// stored order too (deterministic seeded permutation), moving feedback with its option.
let seed = 20261216;
const rand = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
function permute(q) {
  if (!["single", "scenario", "multi"].includes(q.type)) return;
  const idx = q.options.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  q.options = idx.map((i) => q.options[i]);
  if (q.feedback) q.feedback = idx.map((i) => q.feedback[i]);
  if (q.answer !== undefined) q.answer = idx.indexOf(q.answer);
  if (q.answers) q.answers = q.answers.map((a) => idx.indexOf(a)).sort((a, b) => a - b);
}
for (const m of course.modules) {
  m.lessons.forEach((l) => l.check.forEach(permute));
  m.assessment.questions.forEach(permute);
}
course.final.questions.forEach(permute);

const ident = /^[A-Za-z_$][\w$]*$/;
function lit(s) {
  if (!s.includes("\n")) return JSON.stringify(s);
  return "`" + s.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${") + "`";
}
function ser(v, ind = "") {
  const next = ind + "  ";
  if (typeof v === "string") return lit(v);
  if (typeof v === "number" || typeof v === "boolean" || v === null) return JSON.stringify(v);
  if (Array.isArray(v)) {
    if (!v.length) return "[]";
    if (v.every((x) => typeof x !== "object" || x === null) && JSON.stringify(v).length < 100 && !v.some((x) => typeof x === "string" && x.includes("\n")))
      return "[" + v.map((x) => ser(x)).join(", ") + "]";
    return "[\n" + v.map((x) => next + ser(x, next)).join(",\n") + ",\n" + ind + "]";
  }
  const entries = Object.entries(v).filter(([, x]) => x !== undefined);
  return "{\n" + entries.map(([k, x]) => next + (ident.test(k) ? k : JSON.stringify(k)) + ": " + ser(x, next)).join(",\n") + ",\n" + ind + "}";
}

const out = "export default " + ser(course) + ";\n";
const target = process.argv[2];
writeFileSync(target, out);
console.log("wrote", target, out.length, "bytes");
