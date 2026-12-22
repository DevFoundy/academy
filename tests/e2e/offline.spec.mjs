import { test, expect } from "./helpers.mjs";

const files = (page) =>
  page.evaluate(async () => (await Promise.all((await caches.keys()).map(async (k) => (await (await caches.open(k)).keys()).map((r) => r.url)))).flat());

test("an opened course works offline, and an unopened one recovers on reconnecting", async ({ page, context }) => {
  test.setTimeout(240_000);
  await page.goto("/?sw=1#/");
  await page.waitForFunction(async () => !!(await navigator.serviceWorker.getRegistration())?.active);
  await page.evaluate(() => (location.hash = "#/course/python-for-beginners"));
  await expect(page.locator("main h1")).toHaveText("Python for Beginners");
  // Saving goes on after the page has opened: wait until it has everything the page used.
  await expect
    .poll(async () => {
      const kept = new Set(await files(page));
      const used = await page.evaluate(() => performance.getEntriesByType("resource").map((e) => e.name).filter((u) => u.startsWith(location.origin) && /\.(js|css)$/.test(u)));
      return used.filter((u) => !kept.has(u) && !u.includes("firebase-config") && !u.includes("/mascot/"));
    }, { timeout: 120_000 })
    .toEqual([]);

  await context.setOffline(true);
  await page.reload();
  await expect(page.locator("main h1")).toHaveText("Python for Beginners");
  await page.evaluate(() => (location.hash = "#/course/typescript-professional-development"));
  await expect(page.locator("main h1")).toContainText("Something went wrong");
  await context.setOffline(false);
  await expect(page.locator("main h1")).toHaveText("TypeScript for Professional Development");
});

test("if the app itself can't be fetched, the page says so and can try again", async ({ page }) => {
  let broken = true;
  await page.route("**/src/core/router.js", (route) => (broken ? route.abort() : route.continue()));
  await page.goto("/");
  await expect(page.locator("#main [role=alert]")).toContainText("didn't load");
  broken = false;
  await page.getByRole("button", { name: "Try again" }).click();
  await expect(page.locator("main h1").first()).toBeVisible();
});
