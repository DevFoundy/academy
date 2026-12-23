import { test } from "node:test";
import assert from "node:assert/strict";
import { loadCourses } from "../scripts/validate-content.mjs";
import { CATALOG } from "../src/data/catalog.generated.js";
import { DRAFTS } from "../content/drafts.js";
import { PATHWAYS } from "../src/data/pathways.js";
import { checkCourse } from "../docs/course-production/check-core-cs-course.mjs";

// Core Computer Science expansion: four complete courses, published after AI review (no human review yet).
const IDS = ["operating-systems-fundamentals", "computer-networks", "compilers-interpreters", "advanced-algorithms-data-structures"];
const courses = (await loadCourses()).map((c) => c.course).filter((c) => c?.track === "Core Computer Science");

test("the Core Computer Science track has its four courses", () => {
  assert.deepEqual(courses.map((c) => c.id).sort(), [...IDS].sort());
});

test("every Core Computer Science course is published", () => {
  for (const id of IDS) {
    const entry = CATALOG.find((c) => c.id === id);
    assert.ok(entry, `${id} missing from catalogue`);
    assert.equal(entry.status, "published", id);
  }
});

test("duplicate subjects are replaced, not repeated", () => {
  // computer-networks is now a full course file, so its outline is gone.
  assert.ok(!DRAFTS.some((d) => d.id === "computer-networks"));
  const cs = PATHWAYS.find((p) => p.id === "cs-foundations");
  for (const id of IDS) assert.ok(cs.courses.includes(id), `${id} not on the cs-foundations pathway`);
});

test("the advanced course builds on, and does not repeat, the intermediate course", async () => {
  const ads = courses.find((c) => c.id === "advanced-algorithms-data-structures");
  assert.deepEqual(ads.prerequisites.courses, ["algorithms-data-structures"]);
  const [{ course: base }] = await loadCourses(["content/courses/algorithms-data-structures.js"]);
  const baseTitles = new Set(base.modules.flatMap((m) => m.lessons.map((l) => l.title.toLowerCase())));
  for (const l of ads.modules.flatMap((m) => m.lessons)) assert.ok(!baseTitles.has(l.title.toLowerCase()), `lesson "${l.title}" repeats the intermediate course`);
});

for (const id of IDS) {
  test(`${id} meets the track brief: publication bar, lesson shape, executed programs, honest keys`, () => {
    const c = courses.find((x) => x.id === id);
    const { errors, stats } = checkCourse(c);
    assert.deepEqual(errors, []);
    assert.ok(stats.lessons >= 15 && stats.lessons <= 25);
  });
}
