// Tilt Labyrinth bootstrap: game model + view + UI + input + loop.
import * as THREE from "three";
import { LEVELS } from "./logic/levels.js";
import { createGame } from "./logic/game.js";
import { createView, attachDebug } from "./render.js";
import { createUI } from "./ui.js";
import { createInput } from "./input.js";

function safeStorage() {
  try {
    const s = window.localStorage;
    s.getItem("probe");
    return s;
  } catch {
    return null; // storage blocked: play without saving
  }
}

const canvas = document.querySelector("#game");
const stage = document.querySelector("#stage");
const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

const game = createGame({ levels: LEVELS, storage: safeStorage(), prefersReducedMotion: motionQuery.matches });
const ui = createUI({ game, levels: LEVELS, canvas });
const input = createInput({ canvas, game, ui });
const view = createView(canvas, stage);

if (!view) ui.showNoWebGL();
else {
  view.setShadows(game.state.settings.shadows);
  game.events.on("level", () => view.buildLevel(game.level()));
  ui.onSettings((s) => view.setShadows(s.shadows));
  view.buildLevel(game.level()); // show level 1 behind the title screen

  canvas.addEventListener("webglcontextlost", () => {
    game.send("hidden");
    ui.showNotice("Graphics were interrupted. Trying to restore them...");
  });
  canvas.addEventListener("webglcontextrestored", () => {
    ui.showNotice("");
    ui.announce("Graphics restored. Choose Resume to continue.", "gfx");
  });

  if (new URLSearchParams(location.search).has("debug")) {
    attachDebug(view, game, document.querySelector("#debug-info")).catch((e) => console.warn("Debug tools failed to load", e));
  }
}

motionQuery.addEventListener("change", (e) => {
  // Follow the system preference live until the player has saved their own choice.
  if (localStorageHasChoice()) return;
  game.updateSettings({ reducedMotion: e.matches });
});
function localStorageHasChoice() {
  try { return Boolean(JSON.parse(window.localStorage.getItem("tilt-labyrinth:v1") || "null")?.settings); } catch { return false; }
}

const timer = new THREE.Timer();
timer.connect(document); // hidden-tab time does not produce a huge delta

function frame(timestamp) {
  timer.update(timestamp);
  const dt = Math.min(timer.getDelta(), 0.1);
  input.poll();
  const { alpha } = game.advance(dt);
  ui.update(game.state);
  if (view) {
    view.sync(game.state, alpha, dt);
    view.render();
  }
}

if (view) view.renderer.setAnimationLoop(frame);
else {
  // No WebGL: keep menus, settings and the simulation clock alive without rendering.
  const tick = (t) => { frame(t); requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}

// Test hook for headless browser tests (see test/play.spec.mjs).
window.__game = {
  snapshot: () => game.snapshot(),
  step: (seconds) => game.stepFor(seconds),
  send: (event) => game.send(event),
  webgl: Boolean(view),
  renderInfo: () => (view ? { calls: view.renderer.info.render.calls, triangles: view.renderer.info.render.triangles, ...view.renderer.info.memory } : null),
};
