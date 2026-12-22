import AxeBuilder from "@axe-core/playwright";
import { test, expect, seed, save, course } from "./helpers.mjs";

const PY = "python-for-beginners";
const py = await course(PY);
const [first, second] = py.modules;

const state = save((s) => {
  s.setDisplayName("Test Learner");
  for (const l of first.lessons) {
    s.visitLesson(PY, l.id);
    s.recordExercise(PY, l.id, true, l.title);
    s.setLessonComplete(PY, l.id, true);
  }
  s.recordAssessment(PY, first.id, { percent: 90, passed: true }, first.title);
  s.setNote(PY, first.lessons[0].id, "Read the last line first.");
  s.toggleBookmark(PY, first.lessons[1].id);
  first.lessons[0].check.forEach((_, i) => s.recordReview(`${PY}/${first.lessons[0].id}/${i}`, true, { fresh: true }));
});

const ROUTES = {
  home: "/",
  catalogue: "/courses",
  pathways: "/paths",
  pathway: "/paths/ai-engineer",
  course: `/course/${PY}`,
  lesson: `/learn/${PY}/${second.lessons[0].id}`,
  assessment: `/learn/${PY}/assessment/${second.id}`,
  project: `/learn/${PY}/project`,
  dashboard: "/dashboard",
  review: "/review",
  profile: "/profile",
  account: "/account",
  labs: "/labs",
  "code lab": "/labs/code",
  about: "/about",
  certificates: "/certificates",
};
const SCREENS = {
  "desktop, light": { viewport: { width: 1440, height: 900 }, colorScheme: "light" },
  "phone, dark": { viewport: { width: 360, height: 780 }, colorScheme: "dark" },
};

for (const [screen, use] of Object.entries(SCREENS)) {
  test.describe(screen, () => {
    test.use({ ...use, reducedMotion: "reduce" });
    for (const [name, route] of Object.entries(ROUTES)) {
      test(`${name} opens, fits the screen and has no serious accessibility problem`, async ({ page }) => {
        await seed(page, state);
        await page.goto(`/#${route}`);
        await expect(page.locator("main h1").first()).toBeVisible();
        await expect(page.locator("main .loading-state")).toHaveCount(0);
        await page.evaluate(() => document.fonts.ready);
        expect(await page.locator("main h1").first().innerText()).not.toMatch(/something went wrong|not found/i);
        expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), "sideways overflow").toBeLessThanOrEqual(0);
        const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
        const serious = violations.filter((v) => ["serious", "critical"].includes(v.impact));
        expect(serious.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`)).toEqual([]);
      });
    }
  });
}

test("a static course page opens the course in the app", async ({ page }) => {
  await page.goto(`/course/${PY}/`);
  await expect(page.locator("h1")).toHaveText(py.title);
  await page.getByRole("link", { name: /open this course/i }).first().click();
  await expect(page).toHaveURL(new RegExp(`#/course/${PY}`));
  await expect(page.locator("main h1")).toHaveText(py.title);
});
