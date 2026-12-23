import { test as base, expect } from "@playwright/test";
import { createStore, STORAGE_KEY } from "../../src/core/store.js";

export { expect, STORAGE_KEY };

const STUB = (config) => `export const FIREBASE_CONFIG = ${JSON.stringify(config)}; export const FIREBASE_SDK_VERSION = "12.0.0";`;

/**
 * Accounts are off by default, so nothing here can reach the live project and
 * every course is open. `accounts: true` shows what a signed-out visitor sees.
 * Requests to other sites are refused in both cases. An uncaught error on any
 * page fails the test that opened it.
 */
export const test = base.extend({
  accounts: [false, { option: true }],
  page: async ({ page, context, accounts }, use) => {
    const errors = [];
    await context.route(/^https:/, (route) => route.abort());
    await context.route("**/src/config/firebase-config.js", (route) =>
      route.fulfill({ contentType: "text/javascript", body: STUB(accounts ? { apiKey: "x", authDomain: "x.test", projectId: "x", appId: "x" } : {}) }),
    );
    page.on("pageerror", (e) => errors.push(e.message));
    await use(page);
    expect(errors, "uncaught errors on the page").toEqual([]);
  },
});

/** Build a save with the real store, so the tests can't drift from the real shape. */
export function save(fill) {
  const data = {};
  const store = createStore({ getItem: (k) => data[k] ?? null, setItem: (k, v) => (data[k] = v), removeItem: (k) => delete data[k] });
  fill(store);
  return store.get();
}

export async function seed(page, state) {
  await page.addInitScript(([k, v]) => localStorage.getItem(k) || localStorage.setItem(k, v), [STORAGE_KEY, JSON.stringify(state)]);
}

export const saved = (page) => page.evaluate((k) => JSON.parse(localStorage.getItem(k) || "{}"), STORAGE_KEY);

export const course = async (id) => (await import(`../../content/courses/${id}.js`)).default;

/** Answer one question on the page the way a learner would. */
export async function answer(box, q, right = true) {
  if (q.type === "single" || q.type === "scenario") {
    await box.locator(`.opt[data-opt="${right ? q.answer : (q.answer + 1) % q.options.length}"]`).click();
  } else if (q.type === "multi") {
    for (const a of right ? q.answers : [q.options.findIndex((_, i) => !q.answers.includes(i))]) await box.locator(`.opt[data-opt="${a}"]`).click();
  } else if (q.type === "fill" || q.type === "code") {
    await box.locator("input").first().fill(right ? q.accept[0] : "not this");
  } else if (q.type === "debug") {
    await box.locator(`[data-line="${right ? q.answerLine : q.answerLine === 1 ? 2 : 1}"]`).click();
  } else if (q.type === "order") {
    await sort(box, right ? q.items : [...q.items].reverse());
  } else if (q.type === "short") {
    await box.locator("textarea").fill("A written answer. It is saved but not scored.");
  } else throw new Error(`No answer written for question type ${q.type}`);
}

async function sort(box, wanted) {
  const rows = box.locator(".order-item");
  // An untouched list counts as unanswered, even when it happens to be right.
  await rows.first().locator(".order-down").click();
  for (let i = 0; i < wanted.length; i++) {
    for (;;) {
      const now = (await rows.evaluateAll((els) => els.map((e) => e.dataset.value))).indexOf(wanted[i]);
      if (now <= i) break;
      await rows.nth(now).locator(".order-up").click();
    }
  }
}
