import { test } from "node:test";
import assert from "node:assert/strict";

// Regression checks for the December 2026 AI review (docs/content-review-2026-12/software-web.md).
const load = async (id) => (await import(`../content/courses/${id}.js`)).default;
const lessonOf = (course, id) => course.modules.flatMap((m) => m.lessons).find((l) => l.id === id);

test("DTCG exercise follows the specification's type order: own, alias target, then group", async () => {
  const { exercise } = lessonOf(await load("uiux-design-systems"), "dtcg-format-to-css");
  const build = (code) => new Function(`${code}\nreturn resolveDtcg;`)();
  const solution = build(exercise.solution);
  const tree = {
    color: { $type: "color", blue: { $value: "#1a5fb4" } },
    border: { $type: "dimension", tint: { $value: "{color.blue}" }, own: { $type: "number", $value: "{color.blue}" }, width: { $value: 2 } },
  };
  assert.equal(solution(tree, "border.tint").type, "color");
  assert.equal(solution(tree, "border.own").type, "number");
  assert.equal(solution(tree, "border.width").type, "dimension");

  // The rule taught before the review (group type before alias target) must be rejected.
  const passes = (resolve) => exercise.tests.every((t) => {
    try { return new Function("resolveDtcg", `return (${t.check});`)(resolve); } catch { return false; }
  });
  const previous = build(exercise.solution
    .replace("node.$type : undefined", "node.$type : inherited")
    .replace("ownType || inherited", "ownType"));
  assert.equal(passes(solution), true);
  assert.equal(passes(previous), false);
  assert.equal(passes(build(exercise.starter)), false);
});

test("seat-hold model lets the same buyer renew, as the lesson text now says", async () => {
  const course = await load("software-architecture-system-design");
  const body = course.modules.flatMap((m) => m.lessons).find((l) => l.body.includes("function makeSeats(")).body;
  assert.match(body, /A buyer who repeats a request renews their own hold/);
  const source = body.slice(body.indexOf("function makeSeats("), body.indexOf("let t = 0;"));
  const seats = new Function(`${source}\nreturn makeSeats;`)()({ now: () => 0 }, 10);
  assert.deepEqual([seats.hold("B7", "ana"), seats.hold("B7", "ana"), seats.hold("B7", "ben")], [true, true, false]);
});

