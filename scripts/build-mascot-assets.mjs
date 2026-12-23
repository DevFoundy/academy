/*
 * Generate the static mascot files the app loads without JavaScript rig code:
 *   assets/mascot/outfit-<id>.svg  still, happy pose per outfit (avatars, pickers)
 *   assets/mascot/loading.svg      DF-11 loading bounce, self-animating, honours reduced motion
 * Usage: node scripts/build-mascot-assets.mjs [--check]
 */
import { readFile, writeFile } from "node:fs/promises";
import { MOTION_BY_ID } from "../src/mascot/motions.js";
import { stillSVG, animatedSVG } from "../src/mascot/engine.js";
import { OUTFIT_IDS } from "../src/core/profile.js";

const out = new Map();
for (const id of OUTFIT_IDS) out.set(`assets/mascot/outfit-${id}.svg`, stillSVG(id, MOTION_BY_ID["DF-01"], 0, { expression: "happy", size: 128, label: "DevFoundy mascot" }));
out.set("assets/mascot/loading.svg", animatedSVG("core", MOTION_BY_ID["DF-11"], { size: 96, fps: 20 }));

const check = process.argv.includes("--check");
let stale = 0;
for (const [file, svg] of out) {
  const body = svg + "\n";
  if (check) {
    const cur = await readFile(new URL(`../${file}`, import.meta.url), "utf8").catch(() => "");
    if (cur !== body) (stale++, console.error(`stale: ${file}`));
  } else await writeFile(new URL(`../${file}`, import.meta.url), body);
}
if (check && stale) (console.error("Run: node scripts/build-mascot-assets.mjs"), process.exit(1));
console.log(check ? "mascot assets up to date" : `wrote ${out.size} mascot assets`);
