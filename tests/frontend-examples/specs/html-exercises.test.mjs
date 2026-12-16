/*
 * The app grades HTML exercises in the browser with runHtmlChecks (DOMParser),
 * and scripts/validate-content.mjs cannot run it in Node. Here every HTML
 * exercise solution must pass all of its checks, and every starter must fail at
 * least one, using the app's own grading function in jsdom.
 */
import { test, expect } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { runHtmlChecks } from "../../../src/core/harness.js";

const exercises = JSON.parse(readFileSync(path.join(process.cwd(), "generated/html-exercises.json"), "utf8"));
const parse = (src) => new DOMParser().parseFromString(src, "text/html");

test("there are HTML exercises to grade", () => {
  expect(exercises.length).toBeGreaterThan(0);
});

for (const ex of exercises) {
  test(`${ex.course}/${ex.lesson}: solution passes every check, starter does not`, () => {
    const sol = runHtmlChecks(parse(ex.solution), ex.checks);
    expect(sol.filter((r) => !r.ok).map((r) => r.name)).toEqual([]);
    const start = runHtmlChecks(parse(ex.starter), ex.checks);
    expect(start.some((r) => !r.ok)).toBe(true);
  });
}
