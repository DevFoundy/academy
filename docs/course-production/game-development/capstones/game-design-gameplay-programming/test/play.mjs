// Headless browser check for Lantern Drift. Run: node test/play.mjs [screenshotDir]
// Starts an in-process static server on a free port, drives the page with headless Chromium,
// asserts state changes through window.__game, and saves screenshots. Never opens a visible window.
import http from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";
import os from "node:os";

const PLAYWRIGHT = process.env.PLAYWRIGHT_PATH || "playwright";
const { chromium } = (await import("node:module")).createRequire(import.meta.url)(PLAYWRIGHT);

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = process.argv[2] || path.join(os.tmpdir(), "lantern-drift-shots");
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json" };

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://localhost");
    const rel = decodeURIComponent(url.pathname === "/" ? "/index.html" : url.pathname);
    const file = path.normalize(path.join(root, rel));
    if (!file.startsWith(root)) throw new Error("outside root");
    const body = await readFile(file);
    res.writeHead(200, { "content-type": MIME[path.extname(file)] || "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404);
    res.end("not found");
  }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}/`;

const results = [];
const check = (name, fn) => {
  try {
    fn();
    results.push(["PASS", name]);
  } catch (e) {
    results.push(["FAIL", name + " :: " + e.message]);
  }
};

const browser = await chromium.launch({ headless: true });
const errors = [];
try {
  const { mkdir } = await import("node:fs/promises");
  await mkdir(outDir, { recursive: true });
  const page = await browser.newPage({ viewport: { width: 1000, height: 700 } });
  page.on("console", (m) => { if (m.type() === "error") errors.push("console: " + m.text()); });
  page.on("pageerror", (e) => errors.push("pageerror: " + e.message));
  page.on("requestfailed", (r) => errors.push("requestfailed: " + r.url()));

  await page.goto(base + "?test=1", { waitUntil: "load" });
  await page.waitForFunction(() => window.__game !== undefined);
  let s = await page.evaluate(() => window.__game.snapshot());
  check("starts on the title screen with auto-run off in test mode", () => { assert.equal(s.screen, "title"); assert.equal(s.autoRun, false); });

  // Keyboard: the first focused button is Play; Enter starts arena 1.
  await page.keyboard.press("Enter");
  s = await page.evaluate(() => window.__game.snapshot());
  check("Enter on the focused Play button starts arena 1", () => { assert.equal(s.screen, "playing"); assert.equal(s.game.arena, "quiet-hollow"); assert.equal(s.game.step, 0); });

  const x0 = s.game.lantern.x;
  await page.keyboard.down("ArrowRight");
  s = await page.evaluate(() => window.__game.step(0.5));
  await page.keyboard.up("ArrowRight");
  check("holding ArrowRight moves the lantern right in fixed steps", () => { assert.ok(s.game.lantern.x > x0 + 20, `x ${x0} -> ${s.game.lantern.x}`); assert.equal(s.game.step, 30); });

  await page.keyboard.press("Space");
  s = await page.evaluate(() => window.__game.step(1 / 60));
  check("Space dashes (buffered input consumed, cooldown starts)", () => assert.ok(s.game.lantern.dashCd > 0.5, "dashCd " + s.game.lantern.dashCd));

  const light0 = s.game.lantern.light;
  s = await page.evaluate(() => window.__game.step(3));
  check("light drains over time and wisps run their state machine", () => {
    assert.ok(s.game.lantern.light < light0);
    for (const w of s.game.wisps) assert.ok(["wander", "chase", "flee"].includes(w.state));
  });

  await page.keyboard.press("Escape");
  const pausedStep = (await page.evaluate(() => window.__game.snapshot())).game.step;
  s = await page.evaluate(() => window.__game.step(1));
  check("Escape pauses: the stack is [title, playing, paused] and the simulation stops", () => { assert.deepEqual(s.stack, ["title", "playing", "paused"]); assert.equal(s.game.step, pausedStep); });

  // Pause menu: Down x2 reaches Settings; Enter opens it; toggle high contrast via keyboard.
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  s = await page.evaluate(() => window.__game.snapshot());
  check("arrow keys and Enter open Settings from pause (pushed on the stack)", () => assert.equal(s.screen, "settings"));
  for (let i = 0; i < 3; i++) await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  s = await page.evaluate(() => window.__game.snapshot());
  const hc = await page.evaluate(() => document.body.classList.contains("high-contrast"));
  check("high contrast toggles on and is applied to the page", () => { assert.equal(s.settings.highContrast, true); assert.equal(hc, true); });
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("lantern-drift-settings-v1")).highContrast);
  check("settings are saved locally", () => assert.equal(saved, true));

  await page.keyboard.press("Escape");
  await page.keyboard.press("Escape");
  s = await page.evaluate(() => window.__game.snapshot());
  check("Back pops settings then pause, returning to play", () => assert.deepEqual(s.stack, ["title", "playing"]));

  // Remap pulse to Space via Settings > Controls and check the swap.
  await page.evaluate(() => { window.__game.setAutoRun(false); });
  await page.keyboard.press("Escape");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter"); // Settings
  await page.keyboard.press("ArrowUp");
  await page.keyboard.press("ArrowUp");
  await page.keyboard.press("Enter"); // ArrowUp from the first item wraps to Back, then up again to Controls
  s = await page.evaluate(() => window.__game.snapshot());
  check("Controls screen opens from Settings", () => assert.equal(s.screen, "controls"));
  await page.evaluate(() => document.getElementById("bind-pulse").focus());
  await page.keyboard.press("Enter");
  await page.keyboard.press("Space");
  s = await page.evaluate(() => window.__game.snapshot());
  check("rebinding pulse to Space swaps dash onto the old pulse key (no conflicts)", () => { assert.equal(s.settings.bindings.pulse[0], "Space"); assert.deepEqual(s.settings.bindings.dash, ["KeyE"]); });
  const announced = await page.waitForFunction(() => document.getElementById("announce").textContent, null, { timeout: 2000 }).then((h) => h.jsonValue()).catch(() => "");
  check("the rebind result is announced in the live region", () => assert.match(announced, /Light pulse set to Space/));

  // Back to play and screenshot.
  await page.keyboard.press("Escape");
  await page.keyboard.press("Escape");
  await page.keyboard.press("Escape");
  s = await page.evaluate(() => window.__game.step(0.2));
  check("returns to playing after three Backs", () => assert.equal(s.screen, "playing"));
  await page.screenshot({ path: path.join(outDir, "lantern-drift-playing.png") });

  // Telemetry: open from the title screen, check entries and clear with confirmation.
  s = await page.evaluate(() => window.__game.snapshot());
  check("telemetry recorded local entries during play", () => assert.ok(s.telemetryCount > 0));
  await page.keyboard.press("Escape");
  await page.evaluate(() => [...document.querySelectorAll("#menu button")].find((b) => b.textContent === "Quit to title").focus());
  await page.keyboard.press("Enter");
  s = await page.evaluate(() => window.__game.snapshot());
  const focusedCancel = await page.evaluate(() => document.activeElement && document.activeElement.textContent);
  check("quitting asks for confirmation with Cancel focused", () => { assert.equal(s.screen, "confirm"); assert.equal(focusedCancel, "Cancel"); });
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  s = await page.evaluate(() => window.__game.snapshot());
  check("confirming quits to the title", () => { assert.equal(s.screen, "title"); assert.equal(s.game, null); });
  await page.evaluate(() => [...document.querySelectorAll("#menu button")].find((b) => b.textContent === "Telemetry log").focus());
  await page.keyboard.press("Enter");
  const items = await page.locator("#telemetry-list li").count();
  check("telemetry log screen lists entries", () => assert.ok(items > 0));
  await page.screenshot({ path: path.join(outDir, "lantern-drift-telemetry.png") });
  await page.evaluate(() => [...document.querySelectorAll("#menu button")].find((b) => b.textContent === "Clear log").focus());
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  s = await page.evaluate(() => window.__game.snapshot());
  check("clearing the log (after confirmation) empties it", () => assert.equal(s.telemetryCount, 0));

  // Determinism through the page: same seed and inputs give the same state.
  const runA = await page.evaluate(() => { window.__game.start(2, 777); return window.__game.step(4).game; });
  const runB = await page.evaluate(() => { window.__game.start(2, 777); return window.__game.step(4).game; });
  check("same seed in the page gives an identical run", () => assert.deepEqual(runA, runB));

  // A short auto-run with requestAnimationFrame to make sure the live loop works.
  await page.evaluate(() => { window.__game.start(0, 99); window.__game.setAutoRun(true); });
  await page.waitForTimeout(600);
  s = await page.evaluate(() => window.__game.snapshot());
  check("the live requestAnimationFrame loop advances the simulation", () => assert.ok(s.game.step > 5, "step " + s.game.step));
  await page.screenshot({ path: path.join(outDir, "lantern-drift-high-contrast.png") });

  check("no console errors, page errors or failed requests", () => assert.deepEqual(errors, []));
} finally {
  await browser.close();
  server.close();
}

for (const [status, name] of results) console.log(status, name);
const failed = results.filter(([st]) => st === "FAIL").length;
console.log(`\n${results.length - failed} passed, ${failed} failed. Screenshots in ${outDir}`);
process.exit(failed ? 1 : 0);
