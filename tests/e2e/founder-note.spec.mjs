/* The founder's note on entering Professional Development. */
import AxeBuilder from "@axe-core/playwright";
import { test, expect, seed, save, saved, course } from "./helpers.mjs";

const ID = "technical-documentation";
const doc = await course(ID);
const lesson = `/learn/${ID}/${doc.modules[0].lessons[0].id}`;
const KEY = "devfoundy-academy:founder-note";

const note = (page) => page.getByRole("dialog", { name: "A note from the founder" });
const go = (page) => page.getByRole("button", { name: "I understand, continue learning" });
const back = (page) => page.getByRole("button", { name: "Back to courses" });
const ready = async (page) => {
  await expect(page.locator("main h1").first()).toBeVisible();
  await expect(page.locator("main .loading-state")).toHaveCount(0);
};
const focusIn = (page, selector) => expect.poll(() => page.evaluate((s) => !!document.activeElement?.closest(s), selector)).toBe(true);

const ENTRIES = { "the category": "/courses?school=professional", "a course": `/course/${ID}`, "a planned course": "/course/career-foundations", "a lesson": lesson, "the capstone": `/learn/${ID}/project`, "an assessment": `/learn/${ID}/assessment/${doc.modules[0].id}`, "the resume link": `/learn/${ID}` };
for (const [name, route] of Object.entries(ENTRIES)) {
  test(`opening ${name} directly shows the note, once per session`, async ({ page }) => {
    await page.goto(`/#${route}`);
    await expect(note(page)).toBeVisible();
    await expect(note(page).locator("h2")).toBeFocused();
    await go(page).click();
    await expect(note(page)).toBeHidden();
    await focusIn(page, "#main h1");
    await page.reload();
    await ready(page);
    await expect(note(page)).toHaveCount(0);
  });
}

test("choosing the subject in the catalogue shows it and gives the keyboard back", async ({ page }) => {
  await page.goto("/#/courses");
  await ready(page);
  await expect(note(page)).toHaveCount(0);
  await page.locator('[data-school="professional"]').click();
  await expect(note(page)).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(note(page)).toBeHidden();
  await expect(page.locator('[data-school="professional"]')).toBeFocused();
  await page.locator('[data-school="ai"]').click();
  await page.locator('[data-school="professional"]').click();
  await expect(page.locator('[data-school="professional"]')).toHaveAttribute("aria-pressed", "true");
  await expect(note(page)).toBeHidden();
});

for (const from of ["/courses?school=professional", `/course/${ID}`]) {
  test(`"Back to courses" from ${from} opens the whole catalogue with focus on its heading`, async ({ page }) => {
    await page.goto(`/#${from}`);
    await back(page).click();
    await expect(page).toHaveURL(/#\/courses$/);
    await expect(note(page)).toBeHidden();
    await expect(page.locator('[data-school=""]')).toHaveAttribute("aria-pressed", "true");
    await focusIn(page, "#main h1");
  });
}

test("other subjects and pages are not interrupted", async ({ page }) => {
  for (const route of ["/", "/courses", "/courses?school=ai", "/course/typescript-professional-development", "/course/python-for-beginners", "/about", "/paths"]) {
    await page.goto(`/#${route}`);
    await ready(page);
    await expect(note(page), route).toHaveCount(0);
    await expect(page.locator(".pro-notice"), route).toHaveCount(0);
  }
});

test("a click outside doesn't dismiss it, and Tab stays inside", async ({ page }) => {
  await page.goto(`/#/course/${ID}`);
  await expect(note(page)).toBeVisible();
  await page.mouse.click(5, 5);
  await expect(note(page)).toBeVisible();
  await note(page).locator("h2").focus();
  const order = [];
  for (let i = 0; i < 3; i++) {
    await page.keyboard.press("Tab");
    order.push(await page.evaluate(() => ["again", "continue", "back"].find((k) => k in document.activeElement.dataset)));
  }
  expect(order).toEqual(["again", "continue", "back"]);
  for (let i = 0; i < 4; i++) {
    await page.keyboard.press("Tab");
    expect(await page.evaluate(() => document.activeElement === document.body || !!document.activeElement.closest("dialog"))).toBe(true);
  }
});

test("leaving with the browser's Back button closes it, and that isn't an answer", async ({ page }) => {
  await page.goto("/#/about");
  await ready(page);
  await page.evaluate((r) => (location.hash = r), `#/course/${ID}`);
  await expect(note(page)).toBeVisible();
  await page.goBack();
  await expect(note(page)).toBeHidden();
  await focusIn(page, "#main h1");
  await page.goForward();
  await expect(note(page)).toBeVisible();
});

test("\"Don't show this again\" lasts into a new session and leaves the learner's save alone", async ({ page }) => {
  await seed(page, save((s) => (s.setDisplayName("Test Learner"), s.setNote(ID, doc.modules[0].lessons[0].id, "Keep me."))));
  await page.goto(`/#/courses?school=professional`);
  await expect(note(page)).toBeVisible();
  const before = await saved(page);
  await page.getByLabel("Don't show this again").check();
  await go(page).click();
  await expect(note(page)).toBeHidden();
  expect(await saved(page)).toEqual(before);
  await page.evaluate(() => sessionStorage.clear());
  await page.goto(`/#/course/${ID}`);
  await page.reload();
  await ready(page);
  await expect(note(page)).toHaveCount(0);
  expect(await page.evaluate((k) => localStorage.getItem(k), KEY)).toBe("1");
});

test("without the tick, a new session shows it again", async ({ page }) => {
  await page.goto(`/#/course/${ID}`);
  await go(page).click();
  await focusIn(page, "#main h1"); // the note has finished closing, which is when it is recorded as seen
  await page.evaluate(() => sessionStorage.clear());
  await page.reload();
  await expect(note(page)).toBeVisible();
});

test.describe("signed out, with accounts on", () => {
  test.use({ accounts: true });
  test("a guest gets the note on an open lesson, and the sign-in page isn't covered", async ({ page }) => {
    await page.goto("/#/login");
    await ready(page);
    await expect(note(page)).toHaveCount(0);
    await page.goto(`/#${lesson}`);
    await expect(note(page)).toBeVisible();
  });
});

for (const [screen, use] of Object.entries({
  "desktop, light": { viewport: { width: 1440, height: 900 }, colorScheme: "light" },
  "desktop, dark": { viewport: { width: 1440, height: 900 }, colorScheme: "dark" },
  "phone, light": { viewport: { width: 360, height: 640 }, colorScheme: "light" },
  "phone, dark": { viewport: { width: 360, height: 640 }, colorScheme: "dark" },
  "phone on its side": { viewport: { width: 640, height: 320 }, colorScheme: "light" },
})) {
  test.describe(screen, () => {
    test.use({ ...use, reducedMotion: "reduce" });
    test("the note and the permanent notices fit and have no accessibility problem", async ({ page }, info) => {
      const check = async (label) => {
        await page.evaluate(() => document.fonts.ready);
        await page.screenshot({ path: info.outputPath(`${label}.png`) });
        expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `${label}: sideways overflow`).toBeLessThanOrEqual(0);
        const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
        expect(violations.map((v) => `${label} ${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(" | ")}`)).toEqual([]);
      };
      await page.goto(`/#/course/${ID}`);
      await expect(note(page)).toBeVisible();
      await check("note");
      const box = await note(page).boundingBox();
      expect(box.y).toBeGreaterThanOrEqual(0);
      expect(box.y + box.height).toBeLessThanOrEqual(use.viewport.height);
      expect(await note(page).evaluate((d) => d.scrollWidth - d.clientWidth)).toBeLessThanOrEqual(0);
      await back(page).scrollIntoViewIfNeeded();
      await expect(back(page)).toBeInViewport();
      await go(page).click();
      await expect(page.locator(".pro-notice")).toBeVisible();
      await check("course");
      await page.goto(`/#${lesson}`);
      await page.locator(".learn-main > .pro-notice").scrollIntoViewIfNeeded();
      await check("lesson");
      await page.goto("/#/about#professional-development");
      await expect(page.getByRole("heading", { name: "Professional Development courses" })).toBeInViewport();
      await check("about");
      await page.goto(`/course/${ID}/`);
      await expect(page.locator(".pro-notice")).toBeVisible();
      await check("static");
    });
  });
}
