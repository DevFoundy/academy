#!/usr/bin/env node
/*
 * Extract every code block marked with a file name from the frontend course
 * files into generated/<course>/<lesson>/<file>, so they can be type-checked
 * (tsc) and exercised by the specs (vitest). A block is extracted when its
 * first line is one of:
 *   // file: name.tsx        (typescript / javascript blocks)
 *   /* file: name.css *\/   (css blocks)
 *   <!-- file: name.html --> (html blocks)
 * Blocks in the same lesson share a folder, so they can import each other.
 * Also writes generated/html-exercises.json (every HTML exercise) for the
 * HTML checks spec.
 */
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { FRONTEND_COURSES } from "./courses.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, "generated");
const MARKER = /^(?:\/\/\s*file:\s*(\S+)|\/\*\s*file:\s*(\S+)\s*\*\/|<!--\s*file:\s*(\S+)\s*-->)\s*$/;

rmSync(out, { recursive: true, force: true });
const html = [];
let blocks = 0;
const seen = new Set();
for (const id of FRONTEND_COURSES) {
  const file = path.join(here, "../../content/courses", `${id}.js`);
  let course;
  try {
    course = (await import(pathToFileURL(file).href)).default;
  } catch (e) {
    console.warn(`skip ${id}: ${e.message}`);
    continue;
  }
  for (const m of course.modules) {
    for (const l of m.lessons) {
      for (const match of String(l.body).matchAll(/```[a-z]*\n([\s\S]*?)```/g)) {
        const [first, ...rest] = match[1].split("\n");
        const mk = first.trim().match(MARKER);
        if (!mk) continue;
        const name = mk[1] || mk[2] || mk[3];
        const dest = path.join(out, id, l.id, name);
        if (seen.has(dest)) throw new Error(`${id}/${l.id}: duplicate file name ${name}`);
        seen.add(dest);
        mkdirSync(path.dirname(dest), { recursive: true });
        writeFileSync(dest, rest.join("\n"));
        blocks++;
      }
      const ex = l.exercise;
      if (ex && ex.type === "code" && ex.language === "html") html.push({ course: id, lesson: l.id, starter: ex.starter, solution: ex.solution, checks: ex.checks });
    }
  }
}
mkdirSync(out, { recursive: true });
writeFileSync(path.join(out, "html-exercises.json"), JSON.stringify(html, null, 2));
console.log(`extracted ${blocks} code blocks and ${html.length} HTML exercises`);
