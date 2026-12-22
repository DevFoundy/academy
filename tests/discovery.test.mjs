/* Finding a course: recommended order, catalogue views, the start guide and the homepage exercise. */
import { test } from "node:test";
import assert from "node:assert/strict";
import { CATALOG } from "../src/data/catalog.generated.js";
import { PATHWAYS } from "../src/data/pathways.js";
import { buildJsProgram } from "../src/core/harness.js";
import { RECOMMENDED_ORDER, sortResults, filterCatalog, catalogView, changeFilter, filtersFromQuery, queryFromFilters, audienceOf, audienceOfPathway } from "../src/core/search.js";
import { QUESTIONS, EQUAL_FIT, recommendStart } from "../src/data/start-guide.js";
import { TRY_STARTER, TRY_SOLUTION, TRY_TESTS, judgeTry, runTry } from "../src/components/try-exercise.js";

const BY_ID = new Map(CATALOG.map((c) => [c.id, c]));
const ids = (results) => results.map((r) => r.c.id);

/* ---------------------------------------------------------------- recommended order */
test("Recommended starts with the hand-picked courses, all published", () => {
  for (const id of RECOMMENDED_ORDER) assert.equal(BY_ID.get(id)?.status, "published", id);
  const list = sortResults(catalogView(CATALOG).results);
  assert.deepEqual(list.slice(0, 6).map((c) => c.id), RECOMMENDED_ORDER);
  assert.equal(new Set(list.map((c) => c.id)).size, list.length, "nothing lost or repeated");
});

test("the rest of Recommended mixes schools instead of filling up with one", () => {
  const next = sortResults(catalogView(CATALOG).results).slice(6, 24);
  const perSchool = Object.values(Object.groupBy(next, (c) => c.school)).map((l) => l.length);
  assert.ok(perSchool.length >= 5, "at least five schools");
  assert.ok(Math.max(...perSchool) <= 6, "no school takes more than a third");
});

test("a search still ranks by relevance, not by the hand-picked order", () => {
  const list = sortResults(catalogView(CATALOG, { q: "typescript" }).results, "relevance", true);
  assert.equal(list[0].id, "typescript-professional-development");
});

/* ---------------------------------------------------------------- catalogue views */
test("courses in development are shown only when asked for", () => {
  const normal = catalogView(CATALOG);
  assert.ok(normal.results.every((r) => r.c.status === "published"));
  const dev = catalogView(CATALOG, { status: "development" });
  assert.ok(dev.development && dev.results.length > 0);
  assert.ok(dev.results.every((r) => r.c.status !== "published"));
  assert.equal(normal.alsoInDevelopment, dev.results.length);
  assert.equal(normal.results.length + dev.results.length, CATALOG.length);
  assert.deepEqual(ids(filterCatalog(CATALOG, { status: "draft" })), ids(filterCatalog(CATALOG, { status: "development" })), "old spelling still works");
});

test("a search that only matches an unwritten course says so", () => {
  const upcoming = CATALOG.find((c) => c.status !== "published");
  const view = catalogView(CATALOG, { q: upcoming.title });
  assert.ok(view.alsoInDevelopment >= 1);
});

test("every existing query parameter still filters and round-trips", () => {
  const cases = { q: "python", school: "education", track: "Learning Science", level: "advanced", duration: "short", status: "published", path: "learning-science", prereq: "none" };
  for (const [k, v] of Object.entries(cases)) {
    const f = filtersFromQuery({ [k]: v });
    assert.deepEqual(f, { [k]: v });
    const n = catalogView(CATALOG, f, PATHWAYS).results.length;
    assert.ok(n > 0, `${k}=${v} finds courses`);
    assert.equal(queryFromFilters(f), `?${new URLSearchParams({ [k]: v })}`);
  }
  assert.deepEqual(filtersFromQuery({ audience: "teaching", sort: "title" }), { audience: "teaching", sort: "title" });
});

test("the audience switch splits the catalogue and gives way to a clashing filter", () => {
  const tech = filterCatalog(CATALOG, { audience: "technology" });
  const teach = filterCatalog(CATALOG, { audience: "teaching" });
  assert.equal(tech.length + teach.length, CATALOG.length);
  assert.ok(teach.every((r) => r.c.school === "education"));

  assert.equal(changeFilter({ audience: "technology" }, "school", "education", CATALOG).audience, "");
  assert.equal(changeFilter({ audience: "technology" }, "school", "ai", CATALOG).audience, "technology");
  assert.equal(changeFilter({ school: "ai", level: "beginner" }, "audience", "teaching", CATALOG).school, "");
  assert.equal(changeFilter({ school: "ai", level: "beginner" }, "audience", "teaching", CATALOG).level, "beginner");
  assert.equal(changeFilter({ path: "learning-science" }, "audience", "technology", CATALOG, PATHWAYS).path, "");
});

test("pathways are grouped by the audience most of their courses serve", () => {
  const group = (id) => audienceOfPathway(PATHWAYS.find((p) => p.id === id), BY_ID);
  assert.equal(group("first-app"), "technology");
  assert.equal(group("instructional-designer"), "teaching");
});

/* ---------------------------------------------------------------- start guide */
const choices = (q) => [undefined, ...q.options.map((o) => o.id)];
const everyAnswer = () => {
  const [goal, experience, time] = QUESTIONS;
  return choices(goal).flatMap((g) => choices(experience).flatMap((e) => choices(time).map((t) => ({ goal: g, experience: e, time: t }))));
};

test("every combination of answers gives two different published courses with reasons", () => {
  for (const answers of everyAnswer()) {
    const { main, backup } = recommendStart(answers, CATALOG);
    const label = JSON.stringify(answers);
    assert.ok(main && backup, label);
    assert.notEqual(main.course.id, backup.course.id, label);
    for (const r of [main, backup]) {
      assert.equal(BY_ID.get(r.course.id)?.status, "published", label);
      assert.ok(r.reasons.length >= 2, label);
      assert.ok(r.reasons.every((x) => x && !/undefined|null|NaN/.test(x)), label);
    }
  }
});

test("the guide respects prerequisites", () => {
  for (const answers of everyAnswer()) {
    const { main, backup } = recommendStart(answers, CATALOG);
    for (const { course, missing, reasons } of [main, backup]) {
      if (!answers.experience || answers.experience === "new") assert.deepEqual(course.prerequisites || [], [], `${course.id} for a beginner`);
      if (answers.experience === "some") assert.ok(missing.every((m) => m.level === "beginner"), course.id);
      for (const m of missing) assert.ok(reasons.some((x) => x.includes(m.title)), `${course.id} names ${m.id}`);
    }
  }
});

test("the guide uses the right goal, time and finished courses", () => {
  assert.equal(recommendStart({ goal: "teach" }, CATALOG).main.course.school, "education");
  assert.ok(everyAnswer().filter((a) => a.goal && a.goal !== "teach").every((a) => audienceOf(recommendStart(a, CATALOG).main.course) === "technology"));
  const security = recommendStart({ goal: "security", experience: "new", time: "light" }, CATALOG);
  assert.equal(security.main.course.id, "cybersecurity-fundamentals", "little time never overrides the goal");
  assert.ok(security.main.reasons.at(-1).includes("2 hours a week"));
  assert.match(security.backup.reasons.at(-1), /shorter of the two/);
  for (const a of everyAnswer().filter((x) => x.goal && x.experience && x.time)) {
    const key = `${a.goal}/${a.experience}`;
    const main = recommendStart(a, CATALOG).main.course;
    if (!EQUAL_FIT.has(key)) assert.equal(main.id, recommendStart({ ...a, time: undefined }, CATALOG).main.course.id, key);
    else if (a.time === "light") assert.ok(main.hours <= recommendStart(a, CATALOG).backup.course.hours, key);
  }
  const after = recommendStart({ goal: "code", experience: "new" }, CATALOG, { completed: ["python-for-beginners"] });
  assert.ok(![after.main.course.id, after.backup.course.id].includes("python-for-beginners"));
});

test("the guide copes with unpublished picks, unknown answers and an empty catalogue", () => {
  const withoutPython = CATALOG.map((c) => (c.id === "python-for-beginners" ? { ...c, status: "draft" } : c));
  const r = recommendStart({ goal: "code", experience: "new" }, withoutPython);
  assert.ok(r.main && r.backup && r.main.course.id !== "python-for-beginners" && r.backup.course.id !== "python-for-beginners");
  assert.ok(recommendStart({ goal: "constructor", experience: "x", time: "y" }, CATALOG).main);
  assert.deepEqual(recommendStart({}, []), { main: null, backup: null });
});

/* ---------------------------------------------------------------- homepage exercise */
const run = (code, tests = TRY_TESTS) => {
  let result;
  try {
    new Function("__report", buildJsProgram(code, tests))((r) => (result = r));
  } catch (e) {
    result = { output: "", error: `${e.name}: ${e.message}`, results: [] };
  }
  return result;
};

test("the starter runs but is wrong, and changing one line fixes it", () => {
  assert.equal(run(TRY_STARTER).error, null);
  assert.equal(judgeTry(run(TRY_STARTER)).state, "retry");
  const a = TRY_STARTER.split("\n");
  const b = TRY_SOLUTION.split("\n");
  assert.deepEqual(a.map((l, i) => (l === b[i] ? null : i + 1)).filter(Boolean), [4], "the copy tells people to change line 4");
  assert.equal(judgeTry(run(TRY_SOLUTION)).state, "solved");
});

test("other correct fixes count, and mistakes get a useful answer", () => {
  const line4 = (l) => judgeTry(run(TRY_STARTER.replace('"Hello, " + "place"', l)));
  assert.equal(line4("`Hello, ${place}`").state, "solved");
  assert.equal(line4('"Hello, Bangkok"').state, "solved");
  assert.match(line4('"Hello, Bangkok"').message, /any city/);
  assert.match(line4('"Hello, " + Bangkok').title, /does not know that name/);
  assert.match(line4('"Hello," + place').title, /Very close/);
  assert.match(line4('"Hello, " + ').title, /could not run/);
  assert.match(judgeTry(run("const x = 1;", [])).title, /Nothing was printed/);
  assert.match(judgeTry({ timedOut: true, error: "x", output: "" }).title, /too long/);
});

test("a runner that cannot start is not blamed on the learner", async () => {
  const broken = async () => ({ output: "", error: "Your code has a syntax error.", results: [] });
  assert.equal(await runTry(TRY_SOLUTION, broken), null);
  assert.equal(await runTry(TRY_SOLUTION, async () => { throw new Error("module failed to load"); }), null);
  const working = async (code, tests) => run(code, tests);
  assert.ok((await runTry("oops(", working)).error, "a real mistake keeps its error");
});
