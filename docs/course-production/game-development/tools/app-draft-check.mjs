import http from "node:http"; import { readFile } from "node:fs/promises"; import path from "node:path"; import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH || "playwright");
const root = process.argv[2]; const types = { ".js": "text/javascript", ".html": "text/html", ".css": "text/css", ".svg": "image/svg+xml", ".json": "application/json" };
const srv = http.createServer(async (q, r) => { const p = path.join(root, decodeURIComponent(q.url.split("?")[0]) === "/" ? "index.html" : decodeURIComponent(q.url.split("?")[0])); try { const b = await readFile(p); r.writeHead(200, { "content-type": types[path.extname(p)] || "application/octet-stream" }); r.end(b); } catch { r.writeHead(404); r.end(); } });
await new Promise((res) => srv.listen(0, "127.0.0.1", res)); const base = `http://127.0.0.1:${srv.address().port}`;
const b = await chromium.launch({ headless: true }); const pg = await b.newPage({ viewport: { width: 1280, height: 900 } });
const errs = []; pg.on("pageerror", (e) => errs.push(e.message)); pg.on("console", (m) => m.type() === "error" && errs.push(m.text()));
await pg.route("**/src/config/firebase-config.js", (r) => r.fulfill({ contentType: "text/javascript", body: "export const FIREBASE_CONFIG = {};\nexport const FIREBASE_SDK_VERSION = \"12.0.0\";" }));
let fails = 0; const ok = (c, m) => { console.log((c ? "PASS " : "FAIL ") + m); if (!c) fails++; };
await pg.goto(base + "/#/courses?track=Game%20Development"); await pg.waitForTimeout(1500);
const txt = await pg.locator("main").innerText();
for (const t of ["Godot Game Development", "Unity Game Development with C#", "Three.js and Interactive 3D Web Development", "Game Design and Gameplay Programming"]) ok(txt.includes(t), `catalogue lists "${t}"`);
for (const id of ["godot-game-development", "unity-game-development-csharp", "threejs-interactive-3d-web", "game-design-gameplay-programming"]) {
  await pg.goto(base + "/#/course/" + id); await pg.waitForTimeout(800);
  const t = await pg.locator("main").innerText();
  ok(/In development/i.test(t), `${id}: course page shows "In development"`);
  await pg.goto(base + `/#/learn/${id}`); await pg.waitForTimeout(600);
  const t2 = await pg.locator("main").innerText().catch(() => "");
  ok(!/Common mistakes/.test(t2), `${id}: lessons not exposed via direct learn URL`);
}
await pg.setViewportSize({ width: 375, height: 812 }); await pg.goto(base + "/#/course/godot-game-development"); await pg.waitForTimeout(800);
ok(await pg.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), "mobile 375px: no horizontal overflow on draft page");
await pg.screenshot({ path: process.argv[3] });
ok(errs.length === 0, "no console/page errors" + (errs.length ? ": " + errs.slice(0, 3).join(" | ") : ""));
await b.close(); srv.close(); console.log(fails ? `${fails} FAILED` : "ALL PASS"); process.exit(fails ? 1 : 0);
