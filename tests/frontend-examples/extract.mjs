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
 * An exercise that gives learners a test file (// file: Name.test.tsx) has its
 * model answer extracted beside it as Name.tsx, so the answer is tested too.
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
function write(course, lesson, name, text) {
  const dest = path.join(out, course, lesson, name);
  if (seen.has(dest)) throw new Error(`${course}/${lesson}: duplicate file name ${name}`);
  seen.add(dest);
  mkdirSync(path.dirname(dest), { recursive: true });
  writeFileSync(dest, text);
  blocks++;
}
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
        write(id, l.id, name, rest.join("\n"));
      }
      const ex = l.exercise;
      const learnerTest = String(ex?.prompt).match(/```[a-z]*\n\/\/ file: (\S+)\.test\.tsx\n([\s\S]*?)```/);
      if (learnerTest) {
        const answer = String(ex.modelAnswer).match(/```[a-z]*\n([\s\S]*?)```/);
        if (!answer) throw new Error(`${id}/${l.id}: the exercise has a test file but no code in its model answer`);
        write(id, l.id, `${learnerTest[1]}.test.tsx`, learnerTest[2]);
        write(id, l.id, `${learnerTest[1]}.tsx`, answer[1]);
      }
      if (ex && ex.type === "code" && ex.language === "html") html.push({ course: id, lesson: l.id, starter: ex.starter, solution: ex.solution, checks: ex.checks });
    }
  }
}
mkdirSync(out, { recursive: true });
writeFileSync(path.join(out, "html-exercises.json"), JSON.stringify(html, null, 2));
console.log(`extracted ${blocks} code blocks and ${html.length} HTML exercises`);
