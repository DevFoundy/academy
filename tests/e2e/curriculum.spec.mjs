/*
 * Every lesson of every published course, on a phone. Slow, so it runs only when asked:
 *   CURRICULUM_SWEEP=1 npx playwright test curriculum.spec
 *   CURRICULUM_SWEEP=python-for-beginners,git-and-github npx playwright test curriculum.spec
 */
import AxeBuilder from "@axe-core/playwright";
import { readFileSync } from "node:fs";
import { test, expect, course } from "./helpers.mjs";

const asked = process.env.CURRICULUM_SWEEP || "";
const published = Object.keys(JSON.parse(readFileSync(new URL("../../docs/curriculum-audit/published-ids.json", import.meta.url), "utf8")));
const ids = !asked ? [] : asked === "1" ? published : asked.split(",");

test.use({ viewport: { width: 360, height: 780 }, reducedMotion: "reduce" });

async function open(page, route, title) {
  await page.goto(`/#${route}`);
  await expect(page.locator("main h1").first()).toHaveText(title);
  await expect(page.locator("main .loading-state")).toHaveCount(0);
}

const overflow = (page) => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);

const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

async function seriousProblems(page) {
  const { violations } = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  const found = [];
  for (const v of violations.filter((x) => ["serious", "critical"].includes(x.impact))) {
    const targets = [];
    for (const n of v.nodes) {
      const target = n.target.join(" ");
      // A control that starts out under the fixed bottom bar is measured as cut off. Scroll to it and measure again.
      if (v.id === "target-size") {
        await page.locator(target).first().evaluate((el) => el.scrollIntoView({ block: "center" }));
        const again = await new AxeBuilder({ page }).include(target).withRules(["target-size"]).analyze();
        if (!again.violations.length) continue;
      }
      targets.push(target);
    }
    if (targets.length) found.push(`${v.id}: ${targets.slice(0, 3).join(" | ")}`);
  }
  return found;
}

for (const id of ids) {
  test(`${id}: every page fits a phone, and has no serious accessibility problem`, async ({ page }) => {
    test.setTimeout(300_000);
    const c = await course(id);
    const faults = [];
    const look = async (name) => {
      const px = await overflow(page);
      if (px > 0) faults.push(`${name}: ${px}px wider than the screen`);
      for (const p of await seriousProblems(page)) faults.push(`${name}: ${p}`);
    };
    await open(page, `/course/${id}`, c.title);
    await page.evaluate(() => document.fonts.ready);
    await look("course page");
    for (const m of c.modules) {
      for (const l of m.lessons) {
        await open(page, `/learn/${id}/${l.id}`, l.title);
        await look(l.id);
      }
    }
    expect(faults).toEqual([]);
  });
}
