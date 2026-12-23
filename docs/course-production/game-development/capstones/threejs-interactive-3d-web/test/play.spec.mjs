#!/usr/bin/env node
// Headless end-to-end check for Tilt Labyrinth.
//
//   node test/play.spec.mjs [path/to/playwright]
//
// Starts a static server on 127.0.0.1 (ephemeral port), opens the game in headless Chromium,
// fails on console errors, starts level 1 from the keyboard, holds an arrow key and asserts that
// the marble moved, then checks pause and resume. Needs network access to cdn.jsdelivr.net for three.js.
// Never opens a visible window.
import http from "node:http";
import { readFile, mkdir } from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const playwrightPath =
  process.argv[2] || process.env.PLAYWRIGHT_PATH || "playwright";
const { chromium } = createRequire(import.meta.url)(playwrightPath);

const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json" };

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  let rel = decodeURIComponent(url.pathname);
  if (rel.endsWith("/")) rel += "index.html";
  const file = path.normalize(path.join(root, rel));
  if (!file.startsWith(root + path.sep)) { res.writeHead(403); res.end(); return; }
  try {
    const body = await readFile(file);
    res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404); res.end("not found");
  }
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const base = `http://127.0.0.1:${server.address().port}/`;

const results = [];
const check = (name, ok, detail = "") => {
  results.push({ name, ok });
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? "  (" + detail + ")" : ""}`);
};

const browser = await chromium.launch({ headless: true, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const errors = [];
try {
  const page = await browser.newPage({ viewport: { width: 1024, height: 768 } });
  page.on("console", (msg) => { if (msg.type() === "error") errors.push(msg.text()); });
  page.on("pageerror", (err) => errors.push(String(err)));
  page.on("requestfailed", (req) => errors.push(`request failed: ${req.url()}`));

  await page.goto(base, { waitUntil: "load" });
  await page.waitForFunction(() => Boolean(window.__game), null, { timeout: 30000 });
  const webgl = await page.evaluate(() => window.__game.webgl);
  check("game booted and exposed window.__game", true, `webgl=${webgl}`);
  check("starts on the title screen", (await page.evaluate(() => window.__game.snapshot().screen)) === "title");

  // Start from the keyboard: the Start button has focus on the title screen.
  await page.locator('#screen-title button[data-action="start"]').focus();
  await page.keyboard.press("Enter");
  await page.waitForFunction(() => window.__game.snapshot().screen === "playing", null, { timeout: 5000 });
  check("Enter on Start begins level 1", true);

  const before = await page.evaluate(() => window.__game.snapshot());
  await page.keyboard.down("ArrowRight");
  await page.waitForTimeout(1500);
  await page.keyboard.up("ArrowRight");
  // Hold another key while stepping the simulation deterministically through the test hook.
  await page.keyboard.down("ArrowDown");
  await page.waitForTimeout(100);
  await page.evaluate(() => window.__game.step(0.5));
  await page.keyboard.up("ArrowDown");
  const after = await page.evaluate(() => window.__game.snapshot());
  check("holding ArrowRight rolls the marble right", after.marble.x > before.marble.x + 0.2, `x ${before.marble.x.toFixed(2)} -> ${after.marble.x.toFixed(2)}`);
  check("ArrowDown plus step(0.5) tilts the board towards the camera", after.tilt.z > 0.1, `tilt.z ${after.tilt.z.toFixed(3)}`);
  check("level timer advanced", after.elapsed > before.elapsed, `${after.elapsed.toFixed(2)} s`);
  const hudTime = await page.locator("#hud-time").textContent();
  check("HUD time updated", hudTime !== "0:00.0", hudTime);

  await page.keyboard.press("Escape");
  await page.waitForFunction(() => window.__game.snapshot().screen === "paused", null, { timeout: 3000 });
  check("Escape pauses", true);
  check("pause menu visible and focused", await page.evaluate(() => {
    const panel = document.querySelector("#screen-paused");
    return !panel.hidden && panel.contains(document.activeElement);
  }));
  const pausedAt = await page.evaluate(() => window.__game.snapshot().elapsed);
  await page.waitForTimeout(500);
  check("time does not advance while paused", (await page.evaluate(() => window.__game.snapshot().elapsed)) === pausedAt);

  await page.keyboard.press("Escape");
  await page.waitForFunction(() => window.__game.snapshot().screen === "playing", null, { timeout: 3000 });
  check("Escape resumes", true);

  if (webgl) {
    const info = await page.evaluate(() => window.__game.renderInfo());
    check("renderer drew with few draw calls", info && info.calls > 0 && info.calls < 40, JSON.stringify(info));
  }

  const shotDir = path.join(os.tmpdir(), "tilt-labyrinth-play");
  await mkdir(shotDir, { recursive: true });
  await page.screenshot({ path: path.join(shotDir, "play.png") });
  console.log(`screenshot: ${path.join(shotDir, "play.png")}`);
  check("no console errors", errors.length === 0, errors.join(" | "));
} catch (error) {
  check("test ran to completion", false, String(error));
} finally {
  await browser.close();
  server.close();
}

const failed = results.filter((r) => !r.ok).length;
console.log(`\n${results.length - failed}/${results.length} checks passed`);
process.exit(failed ? 1 : 0);
