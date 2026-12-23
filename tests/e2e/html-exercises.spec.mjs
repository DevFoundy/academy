/*
 * Every HTML exercise, graded by the app's own checks in a real browser: the
 * model solution passes, the starter doesn't, and the solution keeps to the
 * accessibility rules the courses teach. Target size is left out: the exercises
 * ask for markup only, so the browser's default styles decide how big a link is.
 */
import { readFileSync, readdirSync } from "node:fs";
import AxeBuilder from "@axe-core/playwright";
import { test, expect, course } from "./helpers.mjs";

const dir = new URL("../../content/courses/", import.meta.url);
const ids = readdirSync(dir).filter((f) => f.endsWith(".js") && /"?language"?:\s*"html"/.test(readFileSync(new URL(f, dir), "utf8"))).map((f) => f.slice(0, -3));

for (const id of ids) {
  test(`${id}: HTML exercises accept the solution and refuse the starter`, async ({ page }) => {
    const lessons = (await course(id)).modules.flatMap((m) => m.lessons).filter((l) => l.exercise?.type === "code" && l.exercise.language === "html");
    await page.goto("/");
    const problems = [];
    for (const { id: lesson, exercise } of lessons) {
      const grade = (code) =>
        page.evaluate(
          async ([html, checks]) => {
            const { runHtmlChecks } = await import("/src/core/harness.js");
            return runHtmlChecks(new DOMParser().parseFromString(html, "text/html"), checks).filter((r) => !r.ok).map((r) => r.error || r.name);
          },
          [code, exercise.checks],
        );
      const failed = await grade(exercise.solution);
      if (failed.length) problems.push(`${lesson}: the solution fails "${failed.join('", "')}"`);
      if (!(await grade(exercise.starter)).length) problems.push(`${lesson}: the starter already passes`);

      const view = await page.context().newPage();
      // Most exercises ask for a fragment, which has no title or language of its own.
      const whole = /<html[\s>]/i.test(exercise.solution);
      await view.setContent(whole ? exercise.solution : `<!doctype html><html lang="en"><title>Exercise</title><body>${exercise.solution}`);
      const { violations } = await new AxeBuilder({ page: view }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).disableRules("target-size").analyze();
      for (const v of violations) problems.push(`${lesson}: the solution breaks ${v.id} at ${v.nodes[0].target}`);
      await view.close();
    }
    expect(problems).toEqual([]);
  });
}
