import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { loadCourses } from "../scripts/validate-content.mjs";
import { buildCatalog } from "../scripts/build-catalog.mjs";
import { validateCourse, validateDraft, courseStats, countWords, lessonMinutes } from "../src/core/schema.js";
import { DRAFTS } from "../content/drafts.js";
import { ROSTER } from "../content/roster.js";
import { PATHWAYS } from "../src/data/pathways.js";
import { flatLessons } from "../src/core/progress.js";

const courses = (await loadCourses()).map((c) => c.course);
const known = new Set([...ROSTER, ...courses.map((c) => c.id), ...DRAFTS.map((d) => d.id)]);

test("every course file passes the schema", () => {
  for (const c of courses) {
    const { errors } = validateCourse(c, { knownCourseIds: known });
    assert.deepEqual(errors, [], `${c.id} has schema errors`);
  }
});

test("draft outlines are valid and never duplicate a course file", () => {
  for (const d of DRAFTS) assert.deepEqual(validateDraft(d), [], d.id);
  const ids = new Set(courses.map((c) => c.id));
  for (const d of DRAFTS) assert.ok(!ids.has(d.id), `${d.id} is both draft and course`);
});

test("the roster covers the full library and nothing is orphaned", () => {
  const all = [...courses.map((c) => c.id), ...DRAFTS.map((d) => d.id)].sort();
  assert.deepEqual(all, [...ROSTER].sort());
  assert.ok(ROSTER.length >= 32);
});

test("lesson and module ids are stable slugs, unique within a course", () => {
  for (const c of courses) {
    const lessonIds = flatLessons(c).map((x) => x.lesson.id);
    assert.equal(new Set(lessonIds).size, lessonIds.length, c.id);
    for (const id of lessonIds) assert.match(id, /^[a-z0-9]+(-[a-z0-9]+)*$/);
  }
});

test("the flagship course maps every legacy lesson exactly once", () => {
  const flagship = courses.find((c) => c.id === "ai-assisted-development");
  const legacy = flatLessons(flagship).map((x) => x.lesson.legacyId).filter(Boolean);
  const expected = [];
  for (let m = 1; m <= 6; m++) for (let l = 1; l <= 3; l++) expected.push(`${m}-${l}`);
  assert.deepEqual([...legacy].sort(), expected.sort());
});

test("pathways reference only known courses", () => {
  for (const p of PATHWAYS) for (const id of p.courses) assert.ok(known.has(id), `${p.id} → ${id}`);
});

test("the generated catalogue is in sync with the content", async () => {
  const current = await readFile(new URL("../src/data/catalog.generated.js", import.meta.url), "utf8");
  assert.equal(current, await buildCatalog(), "run: npm run build:catalog");
});

test("time estimates come from content", () => {
  assert.equal(countWords("one two ```code here``` three"), 3);
  assert.ok(lessonMinutes({ body: "word ".repeat(400), check: [{}, {}], exercise: { type: "code" } }) >= 2 + 2 + 12);
  for (const c of courses) {
    const s = courseStats(c);
    // Upper bound catches formula errors. It was 40 h until 2026-12-09; raised to 60 h because
    // create-a-complete-mini-course has a deliberate 40-hour capstone (audit item create-a-complete-mini-course-01).
    assert.ok(s.hours > 1 && s.hours < 60, `${c.id}: ${s.hours} h is implausible`);
  }
});

test("optional course code and track are validated only when present", async () => {
  const { default: base } = await import("../content/courses/intro-to-ai.js");
  assert.equal(validateCourse({ ...base, code: "DFA-0751", track: "Learning Science" }).errors.length, 0);
  assert.ok(validateCourse({ ...base, code: "DFA-75" }).errors.some((e) => e.includes("code")));
  assert.ok(validateCourse({ ...base, track: "" }).errors.some((e) => e.includes("track")));
});
