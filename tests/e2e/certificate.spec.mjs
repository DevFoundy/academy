/*
 * A guest finishes a course, signs in, and claims the certificate. Google and
 * Firestore are played by a small stand-in kept in localStorage, so nothing
 * reaches the live project. The stand-in applies the award rule from
 * firestore.rules; the rules themselves are tested in tests/rules.
 */
import AxeBuilder from "@axe-core/playwright";
import { test as base, expect, STORAGE_KEY, seed, save, saved, course, answer } from "./helpers.mjs";

const PY = "python-for-beginners";
const py = await course(PY);
const CONGRATS = "Congratulations! You've completed this course.";
const ACCOUNT_KEY = `${STORAGE_KEY}:u:ana`;

const AUTH = `
let cb; const api = { currentUser: null };
const say = (u) => { api.currentUser = u; u ? localStorage.setItem("stub:user", "1") : localStorage.removeItem("stub:user"); cb?.(u); };
const ana = { uid: "ana", displayName: "Ana Diaz", email: "ana@example.com", photoURL: "" };
export const indexedDBLocalPersistence = {}, browserLocalPersistence = {}, browserPopupRedirectResolver = {};
export const initializeAuth = () => api;
export class GoogleAuthProvider { setCustomParameters() {} }
export const getRedirectResult = async () => null;
export const onAuthStateChanged = (_a, fn) => { cb = fn; setTimeout(() => say(localStorage.getItem("stub:user") ? ana : null), 20); };
export const signInWithPopup = async () => {
  const fail = localStorage.getItem("stub:popup");
  if (fail) throw Object.assign(new Error(fail), { code: fail });
  say(ana);
};
export const signOut = async () => say(null);
`;
const FIRESTORE = `
const load = () => JSON.parse(localStorage.getItem("stub:cloud") || "{}");
const refuse = () => { throw Object.assign(new Error("refused"), { code: "permission-denied" }); };
const put = (id, value) => {
  const cloud = load(), [, uid, kind, courseId] = id.split("/");
  if (kind === "awards") {
    const c = cloud["users/" + uid]?.state.courses[courseId];
    if (cloud[id] || localStorage.getItem("stub:refuse") || !(c?.completedAt > 0 && c.assessments?.final?.passed === true)) refuse();
  }
  cloud[id] = JSON.parse(JSON.stringify(value, (_k, v) => (v === "NOW" ? Date.now() : v)));
  localStorage.setItem("stub:cloud", JSON.stringify(cloud));
};
const snap = (id) => { const d = load()[id]; return { exists: () => !!d, data: () => d && { ...d, issuedAt: { toMillis: () => d.issuedAt } }, metadata: { hasPendingWrites: false } }; };
export const getFirestore = () => ({});
export const doc = (_db, ...path) => path.join("/");
export const collection = doc;
export const serverTimestamp = () => "NOW";
export const runTransaction = async (_db, fn) => fn({ get: async (id) => snap(id), set: put });
export const onSnapshot = (id, fn) => { setTimeout(() => fn(snap(id)), 20); return () => {}; };
export const getDocFromServer = async (id) => snap(id);
export const getDoc = getDocFromServer;
`;

const test = base.extend({
  accounts: true,
  page: async ({ page, context }, use) => {
    const js = (body) => (route) => route.fulfill({ contentType: "text/javascript", headers: { "access-control-allow-origin": "*" }, body });
    await context.route(/gstatic\.com\/firebasejs\/.*firebase-app\.js/, js("export const initializeApp = () => ({});"));
    await context.route(/gstatic\.com\/firebasejs\/.*firebase-auth\.js/, js(AUTH));
    await context.route(/gstatic\.com\/firebasejs\/.*firebase-firestore\.js/, js(FIRESTORE));
    await use(page);
  },
});

/** Everything done except what `leave` names. */
const nearly = (leave) =>
  save((s) => {
    const lessons = py.modules.flatMap((m) => m.lessons);
    for (const l of lessons) {
      s.visitLesson(PY, l.id);
      s.recordCheck(PY, l.id, 1, 1);
      s.recordExercise(PY, l.id, true, l.title);
      if (leave !== "lesson" || l !== lessons.at(-1)) s.setLessonComplete(PY, l.id, true);
    }
    for (const m of py.modules) s.recordAssessment(PY, m.id, { percent: 90, passed: true }, m.title);
    if (leave !== "final") s.recordAssessment(PY, "final", { percent: 90, passed: true }, "Final");
    py.project.milestones.forEach((m, i) => (leave !== "milestone" || i) && s.setMilestone(PY, m.id, true));
  });

const signIn = (page) => page.getByRole("button", { name: "Sign In / Create Account" });
const cloud = (page) => page.evaluate(() => JSON.parse(localStorage.getItem("stub:cloud") || "{}"));
async function claim(page, name) {
  const field = page.getByLabel("Name on the certificate");
  await expect(field).toHaveValue("Ana Diaz");
  if (name) await field.fill(name);
  await page.getByRole("button", { name: "Claim my certificate" }).click();
}

for (const [screen, viewport, colorScheme] of [["desktop", { width: 1280, height: 850 }, "light"], ["phone", { width: 375, height: 812 }, "dark"]]) {
  test.describe(screen, () => {
    test.use({ viewport, colorScheme, reducedMotion: "reduce" });
    test("a guest passes the final, signs in, and claims the certificate without repeating anything", async ({ page }, info) => {
      await seed(page, nearly("final"));
      await page.goto(`/#/learn/${PY}/assessment/final`);
      const boxes = page.locator("[data-assessment] .question");
      await expect(boxes).toHaveCount(py.final.questions.length);
      for (let i = 0; i < py.final.questions.length; i++) await answer(boxes.nth(i), py.final.questions[i]);
      await page.getByRole("button", { name: "Submit answers" }).click();

      const panel = page.locator("[data-course-complete]");
      await expect(panel.getByRole("heading", { name: CONGRATS })).toBeFocused();
      await expect(panel).toContainText("Create a free DevFoundy account or sign in to claim your certificate of completion and securely save your learning progress.");
      await expect(panel.getByRole("link", { name: "Continue Learning" })).toHaveAttribute("href", "#/courses");
      await expect(page.locator(".assess-result")).toContainText("Passed");
      expect((await saved(page)).certificates, "guests hold no certificate").toEqual({});
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
      const { violations } = await new AxeBuilder({ page }).include("[data-course-complete]").analyze();
      expect(violations.filter((v) => ["serious", "critical"].includes(v.impact)).map((v) => v.id)).toEqual([]);
      await page.screenshot({ path: info.outputPath("congratulations.png") });

      await signIn(page).click();
      await expect(page).toHaveURL(new RegExp(`#/certificate/${PY}$`));
      await page.screenshot({ path: info.outputPath("claim.png"), fullPage: true });
      await claim(page, "Ana D");
      await expect(page.locator(".certificate")).toContainText("Ana D");
      await expect(page.locator(".certificate")).toContainText("Account completion record");
      await expect(page.locator(".certificate")).toContainText("What was completed");
      await page.screenshot({ path: info.outputPath("certificate.png"), fullPage: true });

      const docs = await cloud(page);
      expect(docs[`users/ana/awards/${PY}`]).toMatchObject({ courseId: PY, name: "Ana D" });
      expect(Object.keys(docs["users/ana"].state.courses[PY].lessons).length).toBe(py.modules.flatMap((m) => m.lessons).length);
      expect(await page.evaluate((k) => localStorage.getItem(k), STORAGE_KEY), "the guest copy has moved").toBeNull();

      // Still there after a reload, and verifiable by its owner.
      await page.reload();
      await expect(page.locator(".certificate")).toContainText("Ana D");
      const { id } = docs[`users/ana/awards/${PY}`];
      await page.goto(`/#/verify/${id}`);
      await expect(page.locator("main")).toContainText("This certificate is in this browser, unchanged");
    });
  });
}

for (const [what, at, act] of [
  ["last lesson", `/learn/${PY}/${py.modules.at(-1).lessons.at(-1).id}`, (page) => page.locator(".finish [data-complete]").click()],
  ["last milestone", `/learn/${PY}/project`, (page) => page.locator(`[data-ms-row="${py.project.milestones[0].id}"] .ms-head`).click()],
]) {
  test(`finishing with the ${what} takes a guest to the congratulations screen`, async ({ page }) => {
    await seed(page, nearly(what.split(" ")[1]));
    await page.goto(`/#${at}`);
    await act(page);
    await expect(page).toHaveURL(new RegExp(`#/certificate/${PY}$`));
    await expect(page.getByRole("heading", { name: CONGRATS })).toBeVisible();
    await expect(signIn(page)).toBeVisible();
    await page.getByRole("link", { name: "Continue Learning" }).click();
    await expect(page.locator("main h1")).toContainText("Find your next course");
  });
}

test("cancelling sign-in keeps everything; a refused claim shows no certificate and can be retried; signing out hides it", async ({ page }) => {
  await seed(page, nearly());
  await page.goto(`/#/certificate/${PY}`);
  await page.evaluate(() => localStorage.setItem("stub:popup", "auth/popup-closed-by-user"));
  await signIn(page).click();
  await expect(page.locator("[data-course-complete]")).toContainText("window closed before sign-in finished");
  expect(Object.keys((await saved(page)).courses)).toEqual([PY]);

  await page.evaluate(() => (localStorage.removeItem("stub:popup"), localStorage.setItem("stub:refuse", "1")));
  await signIn(page).click();
  await claim(page);
  await expect(page.locator("[data-claim-error]")).toContainText("couldn't be issued just now");
  await expect(page.locator(".certificate")).toHaveCount(0);
  expect(await page.evaluate((k) => JSON.parse(localStorage.getItem(k)).certificates, ACCOUNT_KEY)).toEqual({});

  await page.evaluate(() => localStorage.removeItem("stub:refuse"));
  await page.getByRole("button", { name: "Claim my certificate" }).click();
  await expect(page.locator(".certificate")).toBeVisible();

  await page.goto("/#/account");
  await page.getByRole("button", { name: "Sign out" }).first().click();
  await expect(page.locator("main")).toContainText("You're learning as a guest");
  await page.goto(`/#/certificate/${PY}`);
  await expect(page.locator("main h1")).toBeVisible();
  await expect(page.locator(".certificate")).toHaveCount(0);
});
