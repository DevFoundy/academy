/* Cover art, search help, pathway routes and the homepage's next step. */
import { test } from "node:test";
import assert from "node:assert/strict";
import { CATALOG, CATALOG_BY_ID } from "../src/data/loader.js";
import { SCHOOLS } from "../src/data/schools.js";
import { PATHWAYS, PATHWAY_BY_ID } from "../src/data/pathways.js";
import { coverSvg, pictureFor } from "../src/data/covers.js";
import { catalogView, facetCounts, nearestCourses, relaxations, suggestQuery } from "../src/core/search.js";
import { emptyState } from "../src/core/state.js";
import { flatLessons, pathwayProgress } from "../src/core/progress.js";
import { pathDetail, routeStops } from "../src/views/paths.js";
import { nextStep } from "../src/views/home.js";

const started = (id, count, extra = {}) => ({ enrolledAt: 1, lessons: Object.fromEntries(flatLessons(CATALOG_BY_ID.get(id)).slice(0, count).map((x) => [x.lesson.id, { at: 1 }])), assessments: {}, ...extra });

test("every course has its own cover picture, drawn the same way each time", () => {
  assert.equal(new Set(CATALOG.map((c) => pictureFor(c.id, c.school))).size, CATALOG.length);
  for (const c of CATALOG) {
    const svg = coverSvg(c);
    assert.equal(svg, coverSvg(c), c.id);
    assert.ok(!/NaN|undefined/.test(svg), c.id);
  }
  for (const s of SCHOOLS) assert.ok(!/NaN|undefined/.test(coverSvg({ id: "a-new-course", school: s.id })), `${s.id} fallback`);
  assert.ok(coverSvg({ id: "constructor", school: "nowhere" }).startsWith("<svg"));
});

test("subject counts say what choosing that subject would show", () => {
  const ids = SCHOOLS.map((s) => s.id);
  for (const filters of [{}, { level: "advanced" }, { school: "ai", q: "python" }, { status: "development" }]) {
    const counts = facetCounts(CATALOG, filters, "school", ids, PATHWAYS);
    for (const id of ["", ...ids]) assert.equal(counts.get(id), catalogView(CATALOG, { ...filters, school: id }, PATHWAYS).results.length, `${JSON.stringify(filters)} ${id}`);
  }
});

test("a dead end names the filters worth removing, best first", () => {
  const filters = { school: "professional", level: "advanced", duration: "short" };
  assert.equal(catalogView(CATALOG, filters).results.length, 0);
  const out = relaxations(CATALOG, { ...filters, duration: "" });
  assert.deepEqual(out.map((x) => x.key), ["school", "level"]);
  assert.ok(out[0].count >= out[1].count);
  assert.deepEqual(relaxations(CATALOG, { q: "zzzz", school: "ai", level: "advanced" }).map((x) => x.key), ["q"]);
});

test("misspelt searches get a correction that finds something", () => {
  assert.equal(suggestQuery(CATALOG, "pyhton"), "python");
  assert.equal(suggestQuery(CATALOG, "machin lerning"), "machin learning");
  assert.equal(suggestQuery(CATALOG, "python"), "", "a search that works is left alone");
  assert.equal(suggestQuery(CATALOG, "qqqqxxxx"), "");
  assert.equal(suggestQuery(CATALOG, ""), "");
});

test("a search that half matches offers the closest published courses", () => {
  const near = nearestCourses(CATALOG, "python zebra");
  assert.ok(near.length && near.every((c) => c.status === "published"));
  assert.deepEqual(nearestCourses(CATALOG, "zebra qqqq"), []);
});

test("a route has one stop to act on, whatever has been done", () => {
  const p = PATHWAY_BY_ID.get("understand-ai");
  const route = (courses) => routeStops(pathwayProgress(p, CATALOG_BY_ID, { ...emptyState(), courses }));
  const fresh = route({});
  assert.equal(fresh.length, p.courses.length, "unpublished stops keep their place");
  assert.equal(fresh[0].state, "next");
  assert.equal(fresh.filter((s) => s.here).length, 1);

  const going = route({ "python-for-beginners": started("python-for-beginners", 15, { completedAt: 5 }), "llms-explained": started("llms-explained", 2) });
  assert.deepEqual(going.map((s) => s.state).slice(0, 4), ["done", "next", "later", "current"]);
  assert.deepEqual(going.filter((s) => s.here).map((s) => s.id), ["llms-explained"]);

  const all = route(Object.fromEntries(p.courses.map((id) => [id, started(id, 99, { completedAt: 5 })])));
  assert.equal(all.filter((s) => s.here).length, 0);
  assert.ok(all.every((s) => s.state === "done" || s.state === "upcoming"));
});

test("each route marks its current step and names prerequisites by stop", () => {
  for (const p of PATHWAYS) {
    const main = { innerHTML: "" };
    pathDetail({ main, params: { id: p.id }, store: { get: () => emptyState() }, setTitle: () => {} });
    assert.equal((main.innerHTML.match(/aria-current="step"/g) || []).length, 1, p.id);
    assert.ok(!/undefined|NaN/.test(main.innerHTML), p.id);
  }
  const main = { innerHTML: "" };
  pathDetail({ main, params: { id: "first-app" }, store: { get: () => emptyState() }, setTitle: () => {} });
  assert.match(main.innerHTML, /Stop 2<\/span> Programming Fundamentals/);
});

test("the homepage offers the right next step", () => {
  const python = CATALOG_BY_ID.get("python-for-beginners");
  const lessons = flatLessons(python);
  const mid = nextStep(python, started(python.id, 7));
  assert.equal(mid.href, `#/learn/${python.id}/${lessons[7].lesson.id}`);
  assert.equal(mid.action, "Resume lesson 8");
  assert.equal(nextStep(python, started(python.id, 0)).action, "Start lesson 1");
  const done = nextStep(python, started(python.id, lessons.length));
  assert.equal(done.href, `#/course/${python.id}`, "not the last lesson again");
  const open = python.modules[0].lessons.length;
  assert.equal(nextStep(python, started(python.id, open)).href, `#/learn/${python.id}/${python.modules[1].lessons[0].id}`, "module 2 follows module 1 for everyone");
});
