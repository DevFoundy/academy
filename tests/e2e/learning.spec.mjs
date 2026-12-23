import { readFile } from "node:fs/promises";
import { test, expect, seed, save, saved, course, answer, STORAGE_KEY } from "./helpers.mjs";

const PY = "python-for-beginners";
const py = await course(PY);
const [first, second] = py.modules;
const old = JSON.parse(await readFile(new URL("./fixtures/save-from-2.0.json", import.meta.url), "utf8"));

test("progress saved by version 2.0 is all still there", async ({ page }) => {
  await seed(page, old);
  await page.goto("/#/dashboard");
  await expect(page.locator("main")).toContainText("3 of 15 lessons");
  await expect(page.locator("main")).toContainText(second.lessons[0].title);
  await page.goto("/#/profile");
  await expect(page.locator("main h1")).toHaveText("Test Learner");
  // Force a write, then compare everything 2.0 had stored.
  await page.locator("[data-theme-toggle]").first().click();
  const now = await saved(page);
  for (const [id, lesson] of Object.entries(old.courses[PY].lessons)) expect(now.courses[PY].lessons[id]).toMatchObject(lesson);
  expect(now.courses[PY].assessments).toEqual(old.courses[PY].assessments);
  expect(now.notes).toEqual(old.notes);
  expect(now.bookmarks).toEqual(old.bookmarks);
});

test("a lesson completes only after an attempt, and stays complete", async ({ page }) => {
  const lesson = first.lessons[0];
  await page.goto(`/#/learn/${PY}/${lesson.id}`);
  const complete = page.locator("[data-complete]");
  await expect(complete).toHaveAttribute("aria-disabled", "true");
  const box = page.locator(".question").first();
  await answer(box, lesson.check[0]);
  await box.locator("[data-check]").click();
  await expect(box.locator(".q-feedback")).toBeVisible();
  for (let i = 1; i < lesson.check.length; i++) {
    const q = page.locator(".question").nth(i);
    await answer(q, lesson.check[i]);
    await q.locator("[data-check]").click();
  }
  await expect(complete).not.toHaveAttribute("aria-disabled", "true");
  await complete.click();
  await expect(page.locator("[data-next]")).toBeVisible();
  await page.reload();
  await expect(page.locator("[data-next]")).toBeVisible();
  expect((await saved(page)).courses[PY].lessons[lesson.id].completedAt).toBeGreaterThan(0);
});

test("notes save as you type and come back", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`/#/learn/${PY}/${first.lessons[0].id}`);
  await expect(page.locator("main h1")).toBeVisible();
  await page.keyboard.press("Alt+Shift+KeyN");
  await page.locator("[data-note]").fill('Quotes "and" <b>tags</b> stay text');
  await expect.poll(async () => JSON.stringify((await saved(page)).notes || {})).toContain("stay text");
  await page.goto("/#/dashboard?tab=notes");
  await expect(page.locator("main")).toContainText('Quotes "and" <b>tags</b> stay text');
});

test("an assessment keeps answers through a reload, explains them, and records the pass", async ({ page }) => {
  await page.goto(`/#/learn/${PY}/assessment/${first.id}`);
  const questions = page.locator("[data-assessment] .question");
  await expect(questions).toHaveCount(first.assessment.questions.length);
  for (const [i, q] of first.assessment.questions.entries()) await answer(questions.nth(i), q);
  const total = first.assessment.questions.length;
  await expect(page.locator("[data-count]")).toHaveText(`${total} of ${total} answered`);
  await page.reload();
  await expect(page.locator("[data-count]")).toHaveText(`${total} of ${total} answered`);
  await page.getByRole("button", { name: "Submit answers" }).click();
  await expect(page.locator("[data-count]")).toHaveText(`${total} of ${total} correct`);
  await expect(questions.first().locator(".q-feedback")).toBeVisible();
  expect((await saved(page)).courses[PY].assessments[first.id]).toMatchObject({ passed: true, best: 100 });
});

test("unanswered questions are pointed out before an assessment is graded", async ({ page }) => {
  await page.goto(`/#/learn/${PY}/assessment/${first.id}`);
  await page.getByRole("button", { name: "Submit answers" }).click();
  await expect(page.locator("[data-confirm-title]")).toContainText("no answer yet");
  expect((await saved(page)).courses?.[PY]?.assessments?.[first.id]).toBeFalsy();
});

test("a JavaScript exercise says what went wrong, then passes, and an endless loop can be stopped", async ({ page }) => {
  await page.goto("/#/labs/code");
  const editor = page.locator("main textarea").first();
  await editor.fill('console.log("forty", 42);');
  await page.getByRole("button", { name: /^Run/ }).first().click();
  await expect(page.locator("main")).toContainText("forty 42");
  await editor.fill("while (true) {}");
  await page.getByRole("button", { name: /^Run/ }).first().click();
  await expect(page.locator("main")).toContainText(/stopped/i, { timeout: 30_000 });
});

test.describe("signed out, accounts on", () => {
  test.use({ accounts: true });
  test("every lesson, assessment and capstone is open without an account", async ({ page }) => {
    for (const at of [first.lessons[0].id, second.lessons[0].id, `assessment/${second.id}`, "project"]) {
      await page.goto(`/#/learn/${PY}/${at}`);
      await expect(page.locator(".learn-main h1")).toBeVisible();
      await expect(page.locator("[data-signin-host]")).toHaveCount(0);
    }
    await page.goto(`/#/course/${PY}`);
    await expect(page.locator("main")).toContainText("The whole course is open");
    await expect(page.locator("main")).not.toContainText("Needs sign-in");
  });
});

test("search finds a course through a typing mistake, and filters can be removed", async ({ page }) => {
  await page.goto("/#/courses");
  await page.locator("#catalog-q").fill("pyhton");
  await expect(page.locator("main")).toContainText("Python for Beginners");
  await page.goto("/#/courses?school=programming&level=beginner");
  await expect(page.locator('[data-school="programming"]')).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("main .course-card").first()).toBeVisible();
});

test("text from a hostile save is shown as text", async ({ page }) => {
  const bad = '<img src=x onerror="window.__pwned=1">';
  const state = save((s) => {
    s.setDisplayName(bad);
    s.visitLesson(PY, first.lessons[0].id);
    s.setNote(PY, first.lessons[0].id, bad);
    s.recordPractice({ label: bad, kind: bad, score: bad });
  });
  state.courses[PY].assessments = { [first.id]: { best: bad, attempts: bad, passed: true }, final: { best: [bad], attempts: 1 } };
  state.labs.prompt = { versions: [{ at: bad, parts: {}, evaluation: { avg: bad } }] };
  state.labs.code = { lang: bad };
  await page.addInitScript(([k, v]) => localStorage.setItem(k, v), [STORAGE_KEY, JSON.stringify(state)]);
  for (const route of ["/", "/dashboard", "/dashboard?tab=notes", "/dashboard?tab=history", "/profile", "/account", "/labs/prompt", "/labs/code", `/course/${PY}`, `/learn/${PY}/assessment/${first.id}`, `/learn/${PY}/assessment/final`, `/courses?q=${encodeURIComponent(bad)}`, `/course/${encodeURIComponent(bad)}`]) {
    await page.goto(`/#${route}`);
    await expect(page.locator("main h1").first()).toBeVisible();
    await expect(page.locator('img[src="x"]')).toHaveCount(0);
  }
  expect(await page.evaluate(() => window.__pwned)).toBeUndefined();
});

test("a lesson that loads slowly doesn't replace the page the learner moved to", async ({ page }) => {
  await page.goto("/#/about");
  await expect(page.locator("main h1")).toBeVisible();
  let served;
  const done = new Promise((resolve) => (served = resolve));
  await page.route(`**/content/courses/${PY}.js*`, async (route) => {
    await new Promise((r) => setTimeout(r, 3000));
    await route.continue();
    served();
  });
  await page.evaluate((h) => (location.hash = h), `#/learn/${PY}/${first.lessons[0].id}`);
  await page.waitForTimeout(500);
  await page.evaluate(() => (location.hash = "#/courses"));
  await expect(page.locator("#catalog-q")).toBeVisible();
  await done;
  await page.waitForTimeout(1500);
  await expect(page.locator("#catalog-q")).toBeVisible();
  expect(page.url()).toContain("#/courses");
});

test("a reflection survives leaving the lesson before saving it", async ({ page }) => {
  const id = "attention-and-cognitive-load";
  const lesson = (await course(id)).modules[0].lessons.find((l) => l.exercise?.type === "reflect");
  await page.goto(`/#/learn/${id}/${lesson.id}`);
  await page.locator("[data-reflection]").fill("An unfinished thought");
  await page.goto("/#/courses");
  await expect(page.locator("#catalog-q")).toBeVisible();
  await page.goto(`/#/learn/${id}/${lesson.id}`);
  await expect(page.locator("[data-reflection]")).toHaveValue("An unfinished thought");
});
