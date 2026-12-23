/* The reading experience's pure logic: heading ids, reader settings, the course path and certificate criteria. */
import { test } from "node:test";
import assert from "node:assert/strict";
import { markdown } from "../src/core/markdown.js";
import { cleanReader } from "../src/views/learn/reader.js";
import { courseSequence, sequenceAround, nextStep, certificateCriteria } from "../src/core/roadmap.js";
import { certificateStatus } from "../src/core/progress.js";
import { CATALOG } from "../src/data/catalog.generated.js";
import { loadCourse } from "../src/data/loader.js";

const course = {
  id: "c", status: "published",
  modules: [
    { id: "m1", title: "One", lessons: [{ id: "a", title: "A" }, { id: "b", title: "B" }], assessment: { questions: [], passMark: 0.7 } },
    { id: "m2", title: "Two", lessons: [{ id: "d", title: "D" }], assessment: { questions: [], passMark: 0.8 } },
  ],
  project: { milestones: [{ id: "p1" }, { id: "p2" }] },
  final: { questions: [], passMark: 0.75 },
};
const passed = { best: 90, passed: true, attempts: 1 };

test("heading ids are opt-in, stable, unique and safe", () => {
  const src = "## Read `x`\n\n## Read x\n\n## Read x 2\n\n```\n## not a heading\n```\n\n:::note\n### Read x\n:::\n\n## 日本";
  assert.ok(!markdown(src).includes(" id="));
  const ids = [...markdown(src, { headingIds: "s-" }).matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(ids, ["s-read-x", "s-read-x-2", "s-read-x-2-2", "s-read-x-3", "s-part"]);
  assert.ok(!/id="[^"]*[<>&]/.test(markdown('## <img onerror="1">', { headingIds: "s-" })));
});

test("every published lesson gets unique heading ids", async () => {
  for (const c of CATALOG.filter((x) => x.status === "published")) {
    for (const m of (await loadCourse(c.id)).modules)
      for (const l of m.lessons) {
        const ids = [...markdown(l.body, { headingIds: "s-" }).matchAll(/<h\d id="([^"]+)"/g)].map((x) => x[1]);
        assert.equal(new Set(ids).size, ids.length, `${c.id}/${l.id}`);
      }
  }
});

test("reader settings survive missing, damaged and unknown values", () => {
  const def = cleanReader(null);
  assert.deepEqual(def, { size: "m", width: "standard", focus: false, nav: true, side: false });
  for (const raw of ["", "{", "null", "[]", "3", '{"size":"huge","width":9,"focus":"yes"}']) assert.deepEqual(cleanReader(raw), def);
  assert.deepEqual(cleanReader('{"size":"xl","width":"wide","focus":true,"nav":false,"side":true}'), { size: "xl", width: "wide", focus: true, nav: false, side: true });
});

test("the course sequence runs through assessments, capstone, final and certificate", () => {
  assert.deepEqual(courseSequence(course).map((x) => x.key), ["a", "b", "assess:m1", "d", "assess:m2", "project", "assess:final", "certificate"]);
  assert.equal(sequenceAround(course, "a").prev, null);
  assert.equal(sequenceAround(course, "b").next.href, "#/learn/c/assessment/m1");
  assert.equal(sequenceAround(course, "d").prev.key, "assess:m1");
  assert.equal(courseSequence(course)[3].number, 3);
});

test("the next step is exact, all the way to the certificate", () => {
  const at = (cstate, o) => { const s = nextStep(course, cstate, o); return [s.key, s.label]; };
  assert.deepEqual(at(null), ["a", "Start lesson 1"]);
  assert.deepEqual(at({ enrolledAt: 1, lastLesson: "b", lessons: { a: 1 } }), ["b", "Resume lesson 2"]);
  const all = { enrolledAt: 1, lessons: { a: 1, b: 1, d: 1 } };
  assert.deepEqual(at(all), ["assess:m1", "Take the module 1 assessment"]);
  assert.deepEqual(at({ ...all, assessments: { m1: passed } }), ["assess:m2", "Take the module 2 assessment"]);
  const both = { ...all, assessments: { m1: passed, m2: passed } };
  assert.equal(at(both)[0], "project");
  const built = { ...both, project: { milestones: { p1: { done: true }, p2: { done: true } } } };
  assert.equal(at(built)[0], "assess:final");
  assert.equal(at({ ...built, assessments: { ...both.assessments, final: passed } })[0], "certificate");
  assert.equal(at({ completedAt: 5 }, { certified: true })[0], "certificate", "an issued certificate stands");
  assert.notEqual(at({ completedAt: 5 })[0], "certificate", "work reopened before a certificate was issued is still to do");
});

test("guests go through the whole course, and claim the certificate at the end", () => {
  const g = { guest: true };
  const states = [null, { lessons: { a: 1 }, enrolledAt: 1 }, { lessons: { a: 1, b: 1 }, assessments: { m1: passed } }, { lessons: { a: 1, b: 1, d: 1 }, assessments: { m1: passed, m2: passed } }];
  for (const st of states) assert.deepEqual(nextStep(course, st, g), nextStep(course, st));
  const done = { lessons: { a: 1, b: 1, d: 1 }, assessments: { m1: passed, m2: passed, final: passed }, project: { milestones: { p1: { done: true }, p2: { done: true } } } };
  const end = nextStep(course, done, g);
  assert.deepEqual([end.key, end.label], ["certificate", "Claim your certificate"]);
});

test("certificate criteria agree with certificateStatus", () => {
  const states = [null, { lessons: { a: 1 } }, { lessons: { a: 1, b: 1, d: 1 }, assessments: { m1: passed, m2: { best: 60, passed: false } } }, { lessons: { a: 1, b: 1, d: 1 }, assessments: { m1: passed, m2: passed, final: passed }, project: { milestones: { p1: { done: true }, p2: { done: true } } } }];
  for (const st of states) assert.equal(certificateCriteria(course, st).every((r) => r.met), certificateStatus(course, st).eligible);
  const rows = certificateCriteria(course, states[2]);
  assert.deepEqual(rows.map((r) => [r.id, r.done, r.total]), [["lessons", 3, 3], ["assessments", 1, 2], ["project", 0, 2], ["final", 0, 1]]);
  assert.deepEqual(rows[1].todo, [{ title: "Two", href: "#/learn/c/assessment/m2", best: 60 }]);
  assert.match(rows[1].detail, /70% to 80%/);
});

test("a course finished by merging two devices is recorded as complete, once", async () => {
  const { noteCompletion } = await import("../src/core/progress.js");
  const { createStore } = await import("../src/core/store.js");
  const mini = { id: "c", status: "published", final: {}, modules: [{ id: "m", assessment: {}, lessons: [{ id: "a" }] }], project: { milestones: [{ id: "p" }] } };
  const open = (courses) => createStore({ getItem: () => JSON.stringify({ version: 2, courses }), setItem() {}, removeItem() {} });
  const passed = { best: 90, attempts: 1, passed: true };
  const work = { lessons: { a: { completedAt: 1 } }, project: { milestones: { p: { done: true, at: 1 } } } };
  assert.equal(noteCompletion(mini, open({ c: { ...work, assessments: { m: passed } } })), false);
  const store = open({ c: { ...work, assessments: { m: passed, final: passed } } });
  assert.equal(noteCompletion(mini, store), true);
  assert.ok(store.get().courses.c.completedAt > 0);
  assert.equal(noteCompletion(mini, store), false);
});
