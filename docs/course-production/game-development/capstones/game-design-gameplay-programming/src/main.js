// Browser layer: input, menus, the fixed-step loop, juice, audio, telemetry and window.__game.
import { createGame, step as simStep, drainEvents, snapshot } from "./sim.js";
import { ARENAS } from "./arenas.js";
import { createStepper, STEP } from "./stepper.js";
import { createInputBuffer } from "./input-buffer.js";
import { createEventBus } from "./events.js";
import { createScreenStack } from "./stack.js";
import { createTelemetry } from "./telemetry.js";
import { ACTIONS, GAME_SPEEDS, DEFAULT_BINDINGS, actionForCode, keyLabel, loadSettings, saveSettings, rebind } from "./settings.js";
import { addTrauma, decayTrauma, shakeOffset, createFlashLimiter } from "./juice.js";
import { drawGame } from "./render.js";
import { unlockAudio, playSound, captionFor } from "./audio.js";

const params = new URLSearchParams(location.search);
const TEST_MODE = params.has("test");

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const menuEl = document.getElementById("menu");
const hudEl = document.getElementById("hud");
const captionsEl = document.getElementById("captions");
const announceEl = document.getElementById("announce");

const storage = (() => {
  try {
    const k = "__ld_probe";
    localStorage.setItem(k, "1");
    localStorage.removeItem(k);
    return localStorage;
  } catch {
    const m = new Map();
    return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k) };
  }
})();

const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let settings = loadSettings(storage, prefersReduced);
const telemetry = createTelemetry(storage, { enabled: settings.telemetry });
const bus = createEventBus();
const stack = createScreenStack("title");
const buffer = createInputBuffer();
const stepper = createStepper(STEP, 0.25);
const held = new Set();

let game = null;
let arenaIndex = 0;
let autoRun = !TEST_MODE;
let debug = false;
let rebinding = null;
let pendingConfirm = null;
let lastResult = null;
const fx = { trauma: 0, flash: 0, outline: 0, captionT: 0, flashLimiter: createFlashLimiter(0.4) };

function announce(text) {
  announceEl.textContent = "";
  requestAnimationFrame(() => { announceEl.textContent = text; });
}

function applySettings() {
  document.body.classList.toggle("high-contrast", settings.highContrast);
  telemetry.setEnabled(settings.telemetry);
  saveSettings(storage, settings);
}

function changeSetting(key, value) {
  settings = { ...settings, [key]: value };
  applySettings();
  telemetry.record("settings:changed", { step: game ? game.step : 0, arena: game ? game.arena.id : "", detail: key + "=" + (typeof value === "object" ? "updated" : String(value)) });
}

/* ---------------------------------------------------------------- game flow */

function startArena(index, seed) {
  arenaIndex = index;
  const s = seed ?? (TEST_MODE ? 1234 : (Date.now() % 100000) + 1);
  game = createGame({ seed: s, arenaIndex: index });
  fx.flashLimiter = createFlashLimiter(game.tuning.juice.flashCooldown);
  buffer.clear();
  held.clear();
  stepper.reset();
  fx.trauma = fx.flash = fx.outline = 0;
  stack.reset(["title", "playing"]);
  emitEvents();
  showScreen();
  announce(`${ARENAS[index].name}. Gather ${game.goal} sparks.`);
}

function inputAxes() {
  const on = (action) => settings.bindings[action].some((c) => held.has(c));
  return { x: (on("right") ? 1 : 0) - (on("left") ? 1 : 0), y: (on("down") ? 1 : 0) - (on("up") ? 1 : 0) };
}

function fixedUpdate(dt) {
  if (!game || game.status !== "playing") return;
  const axes = inputAxes();
  simStep(game, { ...axes, buffer }, dt);
  emitEvents();
  if (game.status !== "playing") {
    lastResult = { status: game.status, gathered: game.gathered, goal: game.goal, arena: game.arena.name };
    stack.push("results");
    showScreen();
  }
}

function emitEvents() {
  if (!game) return;
  for (const e of drainEvents(game)) bus.emit(e.type, e);
}

/* ------------------------------------------------------------ event wiring */

const pan = (e) => (e && Number.isFinite(e.x) ? (e.x / canvas.width) * 2 - 1 : 0);

for (const type of ["spark:gathered", "wisp:touched", "wisp:charge", "lantern:pulse", "lantern:dash", "arena:won", "arena:lost"]) {
  bus.on(type, (e) => {
    playSound(type, pan(e));
    if (settings.captions) {
      const text = captionFor(type, pan(e));
      if (text) {
        captionsEl.textContent = text;
        captionsEl.hidden = false;
        fx.captionT = 1.6;
      }
    }
  });
}
for (const type of ["arena:start", "arena:won", "arena:lost", "wisp:touched", "spark:gathered", "lantern:pulse", "lantern:dash"]) {
  bus.on(type, () => telemetry.record(type, { step: game.step, arena: game.arena.id, light: game.lantern.light }));
}
bus.on("wisp:touched", () => {
  fx.trauma = addTrauma(fx.trauma, game.tuning.juice.touchTrauma);
  if (!settings.reduceFlashing && fx.flashLimiter.tryFlash(game.time)) fx.flash = 0.35;
  fx.outline = 1; // calm cue that is always shown, and the only cue when flashing is reduced
});
bus.on("lantern:pulse", () => { fx.trauma = addTrauma(fx.trauma, game.tuning.juice.pulseTrauma); });
bus.on("arena:won", () => announce(`Arena cleared with ${game.gathered} sparks.`));
bus.on("arena:lost", () => announce("The lantern went out."));

/* ------------------------------------------------------------------- menus */

function button(label, onClick, opts = {}) {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = label;
  if (opts.pressed !== undefined) b.setAttribute("aria-pressed", String(opts.pressed));
  if (opts.disabled) b.disabled = true;
  if (opts.id) b.id = opts.id;
  b.addEventListener("click", onClick);
  return b;
}
function heading(level, text) {
  const h = document.createElement(level);
  h.id = "menu-title";
  h.textContent = text;
  return h;
}
function para(text, cls) {
  const p = document.createElement("p");
  p.textContent = text;
  if (cls) p.className = cls;
  return p;
}
const pct = (v) => Math.round(v * 100) + "%";
const onOff = (v) => (v ? "On" : "Off");

function back() {
  const from = stack.top;
  if (from === "title") return;
  if (from === "results") return;
  stack.pop();
  if (stack.top === "playing") stepper.reset();
  showScreen();
}

function confirmThen(message, onConfirm) {
  pendingConfirm = { message, onConfirm };
  stack.push("confirm");
  showScreen();
}

const SCREENS = {
  title() {
    return [
      heading("h1", "Lantern Drift"),
      para("Carry the lantern, gather drifting sparks to keep your light alive, and read the shadow wisps before they charge."),
      button("Play: " + ARENAS[0].name, () => startArena(0)),
      button("Arena 2: " + ARENAS[1].name, () => startArena(1)),
      button("Arena 3: " + ARENAS[2].name, () => startArena(2)),
      button("Settings", () => { stack.push("settings"); showScreen(); }),
      button("Telemetry log", () => { stack.push("telemetry"); showScreen(); }),
    ];
  },
  paused() {
    return [
      heading("h2", "Paused"),
      para(`${game.arena.name}: ${game.gathered} of ${game.goal} sparks, light ${Math.round(game.lantern.light)}.`),
      button("Resume", back),
      button("Restart arena", () => startArena(arenaIndex)),
      button("Settings", () => { stack.push("settings"); showScreen(); }),
      button("Quit to title", () => confirmThen("Quit to the title screen? This arena's progress will be lost.", () => { game = null; stack.reset(["title"]); showScreen(); })),
    ];
  },
  results() {
    const won = lastResult.status === "won";
    const hasNext = won && arenaIndex < ARENAS.length - 1;
    return [
      heading("h2", won ? "Arena cleared" : "The lantern went out"),
      para(`${lastResult.arena}: ${lastResult.gathered} of ${lastResult.goal} sparks gathered.`),
      button("Next arena", () => startArena(arenaIndex + 1), { disabled: !hasNext }),
      button("Retry arena", () => startArena(arenaIndex)),
      button("Title screen", () => { game = null; stack.reset(["title"]); showScreen(); }),
    ];
  },
  settings() {
    const shakeSteps = [1, 0.75, 0.5, 0.25, 0];
    return [
      heading("h2", "Settings"),
      button("Screen shake: " + pct(settings.shakeScale), () => { changeSetting("shakeScale", shakeSteps[(shakeSteps.indexOf(settings.shakeScale) + 1) % shakeSteps.length]); showScreen("settings-shake"); }, { id: "settings-shake" }),
      button("Reduce flashing: " + onOff(settings.reduceFlashing), () => { changeSetting("reduceFlashing", !settings.reduceFlashing); showScreen("settings-flash"); }, { pressed: settings.reduceFlashing, id: "settings-flash" }),
      button("Reduced motion: " + onOff(settings.reducedMotion), () => { changeSetting("reducedMotion", !settings.reducedMotion); showScreen("settings-motion"); }, { pressed: settings.reducedMotion, id: "settings-motion" }),
      button("High contrast: " + onOff(settings.highContrast), () => { changeSetting("highContrast", !settings.highContrast); showScreen("settings-contrast"); }, { pressed: settings.highContrast, id: "settings-contrast" }),
      button("Sound captions: " + onOff(settings.captions), () => { changeSetting("captions", !settings.captions); showScreen("settings-captions"); }, { pressed: settings.captions, id: "settings-captions" }),
      button("Assist, game speed: " + pct(settings.gameSpeed), () => { changeSetting("gameSpeed", GAME_SPEEDS[(GAME_SPEEDS.indexOf(settings.gameSpeed) + 1) % GAME_SPEEDS.length]); showScreen("settings-speed"); }, { id: "settings-speed" }),
      button("Local telemetry: " + onOff(settings.telemetry), () => { changeSetting("telemetry", !settings.telemetry); showScreen("settings-telemetry"); }, { pressed: settings.telemetry, id: "settings-telemetry" }),
      button("Controls", () => { stack.push("controls"); showScreen(); }),
      button("Back", back),
      para("Settings apply immediately and are saved on this device.", "note"),
    ];
  },
  controls() {
    const nodes = [heading("h2", "Controls")];
    for (const a of ACTIONS) {
      const keys = settings.bindings[a.id].map(keyLabel).join(" / ");
      const label = rebinding === a.id ? `${a.label}: press a key (Esc cancels)` : `${a.label}: ${keys}`;
      nodes.push(button(label, () => { rebinding = a.id; showScreen("bind-" + a.id); }, { id: "bind-" + a.id }));
    }
    nodes.push(button("Reset to defaults", () => { changeSetting("bindings", JSON.parse(JSON.stringify(DEFAULT_BINDINGS))); announce("Controls reset."); showScreen(); }));
    nodes.push(button("Back", back));
    return nodes;
  },
  telemetry() {
    const list = telemetry.list();
    const counts = telemetry.summary();
    const nodes = [
      heading("h2", "Telemetry log"),
      para(`Stored only on this device and never sent anywhere. Recording is ${settings.telemetry ? "on" : "off"}. ${list.length} entries.`),
    ];
    const summary = Object.entries(counts).map(([k, v]) => `${k} ${v}`).join(", ");
    if (summary) nodes.push(para(summary, "note"));
    const ol = document.createElement("ol");
    ol.id = "telemetry-list";
    for (const e of list.slice(-50).reverse()) {
      const li = document.createElement("li");
      li.textContent = `step ${e.step} · ${e.type}${e.arena ? " · " + e.arena : ""}${e.light !== undefined ? " · light " + e.light : ""}${e.detail ? " · " + e.detail : ""}`;
      ol.appendChild(li);
    }
    if (!list.length) nodes.push(para("The log is empty.", "note"));
    else nodes.push(ol);
    nodes.push(button("Clear log", () => confirmThen("Delete every telemetry entry stored on this device?", () => { telemetry.clear(); announce("Telemetry log cleared."); }), { disabled: !list.length }));
    nodes.push(button("Back", back));
    return nodes;
  },
  confirm() {
    return [
      heading("h2", "Are you sure?"),
      para(pendingConfirm.message),
      button("Cancel", back, { id: "confirm-cancel" }),
      button("Confirm", () => { const fn = pendingConfirm.onConfirm; stack.pop(); fn(); showScreen(); }),
    ];
  },
};

function focusables() {
  return [...menuEl.querySelectorAll("button")];
}

function showScreen(focusId) {
  const top = stack.top;
  hudEl.hidden = !game;
  if (top === "playing") {
    menuEl.hidden = true;
    menuEl.replaceChildren();
    return;
  }
  menuEl.hidden = false;
  menuEl.replaceChildren(...SCREENS[top]());
  const target = (focusId && document.getElementById(focusId)) || (top === "confirm" && document.getElementById("confirm-cancel")) || focusables().find((b) => !b.disabled);
  target?.focus();
}

function moveFocus(direction) {
  const items = focusables();
  const n = items.length;
  if (!n) return;
  const index = Math.max(0, items.indexOf(document.activeElement));
  for (let s = 1; s < n; s++) {
    const i = (((index + direction * s) % n) + n) % n;
    if (!items[i].disabled) { items[i].focus(); return; }
  }
}

/* ------------------------------------------------------------------- input */

window.addEventListener("keydown", (e) => {
  unlockAudio();
  if (rebinding) {
    e.preventDefault();
    const action = rebinding;
    rebinding = null;
    if (e.code !== "Escape") {
      const { bindings, swappedWith } = rebind(settings.bindings, action, e.code);
      changeSetting("bindings", bindings);
      const who = ACTIONS.find((a) => a.id === action).label;
      announce(swappedWith ? `${who} set to ${keyLabel(e.code)}. ${ACTIONS.find((a) => a.id === swappedWith).label} moved to ${bindings[swappedWith].map(keyLabel).join(" / ") || "no key"}.` : `${who} set to ${keyLabel(e.code)}.`);
    }
    showScreen("bind-" + action);
    return;
  }
  if (stack.top === "playing") {
    if (e.code === "F3") { debug = !debug; e.preventDefault(); return; }
    const action = actionForCode(settings.bindings, e.code);
    if (!action) return;
    e.preventDefault();
    if (action === "pause") {
      if (!e.repeat) { stack.push("paused"); held.clear(); showScreen(); }
      return;
    }
    if ((action === "dash" || action === "pulse") && !e.repeat) buffer.press(action, game.time);
    held.add(e.code);
    return;
  }
  // Menus
  if (e.code === "ArrowDown") { e.preventDefault(); moveFocus(1); }
  else if (e.code === "ArrowUp") { e.preventDefault(); moveFocus(-1); }
  else if (e.code === "Escape") { e.preventDefault(); back(); }
});
window.addEventListener("keyup", (e) => held.delete(e.code));
window.addEventListener("blur", () => {
  held.clear();
  if (stack.top === "playing") { stack.push("paused"); showScreen(); }
});
window.addEventListener("pointerdown", unlockAudio);

/* -------------------------------------------------------------------- loop */

let last = performance.now();
function frame(now) {
  const frameTime = (now - last) / 1000;
  last = now;
  let alpha = 0;
  if (autoRun && stack.top === "playing") alpha = stepper.advance(frameTime * settings.gameSpeed, fixedUpdate).alpha;
  updatePresentation(Math.min(frameTime, 0.1));
  render(alpha);
  requestAnimationFrame(frame);
}

function updatePresentation(dt) {
  fx.trauma = decayTrauma(fx.trauma, game ? game.tuning.juice.traumaDecay : 1.6, dt);
  fx.flash = Math.max(0, fx.flash - dt * 2.5);
  fx.outline = Math.max(0, fx.outline - dt * 2);
  if (fx.captionT > 0) {
    fx.captionT -= dt;
    if (fx.captionT <= 0) captionsEl.hidden = true;
  }
}

function render() {
  if (!game) {
    ctx.fillStyle = settings.highContrast ? "#000" : "#0d1020";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    hudEl.replaceChildren();
    return;
  }
  const t = performance.now() / 1000;
  // Smooth noise from summed sines: presentation only, so it does not touch the seeded gameplay RNG.
  const nx = Math.sin(t * 37.1) * 0.6 + Math.sin(t * 23.3) * 0.4;
  const ny = Math.sin(t * 31.7 + 1.3) * 0.6 + Math.sin(t * 19.9) * 0.4;
  const shake = shakeOffset(fx.trauma, { maxOffset: game.tuning.juice.maxOffset, shakeScale: settings.shakeScale, reducedMotion: settings.reducedMotion }, nx, ny);
  drawGame(ctx, game, { shake, flash: fx.flash, outline: fx.outline, debug, highContrast: settings.highContrast, reducedMotion: settings.reducedMotion });
  const parts = [`Light ${Math.max(0, Math.round(game.lantern.light))}`, `Sparks ${game.gathered} / ${game.goal}`, game.arena.name, game.lantern.dashCd > 0 ? "Dash recharging" : "Dash ready"];
  const spans = parts.map((p) => { const s = document.createElement("span"); s.textContent = p; return s; });
  hudEl.replaceChildren(...spans);
}

/* ---------------------------------------------------------- test interface */

window.__game = {
  snapshot() {
    return {
      screen: stack.top,
      stack: stack.list,
      autoRun,
      settings: { ...settings, bindings: settings.bindings },
      telemetryCount: telemetry.list().length,
      game: game ? snapshot(game) : null,
    };
  },
  /** Advance the simulation by dt seconds of game time in fixed steps (only while playing). */
  step(dt) {
    if (stack.top === "playing") {
      let remaining = dt;
      while (remaining > 1e-9) {
        const chunk = Math.min(remaining, 0.25);
        stepper.advance(chunk, fixedUpdate);
        remaining -= chunk;
      }
    }
    render();
    return this.snapshot();
  },
  setAutoRun(v) { autoRun = !!v; stepper.reset(); },
  start(index = 0, seed) { startArena(index, seed); return this.snapshot(); },
};

applySettings();
showScreen();
requestAnimationFrame(frame);
