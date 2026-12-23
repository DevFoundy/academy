// Unit tests for the DOM-free logic modules. Run: node --test test/logic.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { mulberry32 } from "../src/prng.js";
import { WISP_TABLE, createMachine, checkTable } from "../src/fsm.js";
import { createInputBuffer } from "../src/input-buffer.js";
import { createStepper } from "../src/stepper.js";
import { broadPhasePairs, circlesOverlap, resolveCircleVsGrid } from "../src/collision.js";
import { BASE_TUNING, mergeTuning, validateTuning } from "../src/tuning.js";
import { ARENAS, parseArena, unreachableCells } from "../src/arenas.js";
import { createTelemetry, memoryStorage } from "../src/telemetry.js";
import { DEFAULT_BINDINGS, findConflicts, rebind, loadSettings, saveSettings, defaultSettings } from "../src/settings.js";
import { addTrauma, decayTrauma, shakeOffset, createFlashLimiter, exceedsFlashLimit } from "../src/juice.js";
import { createEventBus } from "../src/events.js";
import { createScreenStack } from "../src/stack.js";
import { createGame, step, snapshot, drainEvents, replay } from "../src/sim.js";

test("prng: same seed gives the same sequence, different seeds differ", () => {
  const a = mulberry32(42), b = mulberry32(42), c = mulberry32(43);
  const sa = [a(), a(), a()], sb = [b(), b(), b()], sc = [c(), c(), c()];
  assert.deepEqual(sa, sb);
  assert.notDeepEqual(sa, sc);
  for (const v of sa) assert.ok(v >= 0 && v < 1);
});

test("fsm: wisp table follows listed transitions and ignores others", () => {
  const log = [];
  const hooks = { flee: { enter: () => log.push("enter:flee"), exit: () => log.push("exit:flee") } };
  const m = createMachine(WISP_TABLE, "wander", hooks);
  assert.equal(m.send("seeLantern"), "chase");
  assert.equal(m.send("pulsed"), "flee");
  assert.equal(m.send("seeLantern"), "flee", "fleeing wisps ignore the lantern");
  assert.equal(m.send("calmed"), "wander");
  assert.deepEqual(log, ["enter:flee", "exit:flee"]);
  assert.deepEqual(checkTable(WISP_TABLE, "wander"), []);
});

test("input buffer: early press fires once, expired press does not", () => {
  const b = createInputBuffer();
  b.press("dash", 1.0);
  assert.equal(b.consume("dash", 1.1, 0.12), true);
  assert.equal(b.consume("dash", 1.11, 0.12), false);
  b.press("dash", 2.0);
  assert.equal(b.consume("dash", 2.2, 0.12), false);
  b.press("pulse", 3.0);
  assert.equal(b.consume("dash", 3.05, 0.12), false);
  assert.equal(b.consume("pulse", 3.05, 0.12), true);
});

test("stepper: fixed steps, clamp and frame-rate independence", () => {
  const s = createStepper(0.125, 1);
  const seen = [];
  const r = s.advance(0.3, (dt) => seen.push(dt));
  assert.deepEqual(seen, [0.125, 0.125]);
  assert.ok(Math.abs(r.alpha - 0.4) < 1e-9);
  assert.equal(createStepper(0.125, 0.25).advance(10, () => {}).steps, 2);
  let a = 0, b = 0;
  const fast = createStepper(0.125, 1), slow = createStepper(0.125, 1);
  for (let i = 0; i < 16; i++) fast.advance(0.0625, () => a++);
  for (let i = 0; i < 4; i++) slow.advance(0.25, () => b++);
  assert.equal(a, 8);
  assert.equal(b, 8);
});

test("collision: broad phase finds only nearby pairs; grid resolve pushes out of walls", () => {
  assert.deepEqual(broadPhasePairs([{ id: 1, x: 10, y: 10, r: 5 }, { id: 2, x: 300, y: 300, r: 5 }], 50), []);
  assert.deepEqual(broadPhasePairs([{ id: 2, x: 10, y: 10, r: 5 }, { id: 1, x: 30, y: 20, r: 5 }], 50), [[1, 2]]);
  assert.ok(circlesOverlap({ x: 0, y: 0, r: 5 }, { x: 8, y: 0, r: 4 }));
  const solid = (cx) => cx >= 1; // wall from x = 40 onwards
  const body = { x: 35, y: 20, r: 10, vx: 50, vy: 0 };
  assert.equal(resolveCircleVsGrid(body, solid, 40), true);
  assert.ok(body.x <= 30 + 1e-9, "pushed left of the wall");
  assert.ok(body.vx <= 0 + 1e-9, "velocity into the wall removed");
});

test("tuning: base and every arena layer validate; invariants catch a too-fast chase", () => {
  assert.deepEqual(validateTuning(BASE_TUNING), []);
  for (const a of ARENAS) assert.deepEqual(validateTuning(mergeTuning(BASE_TUNING, a.tuning)), [], a.id);
  const bad = mergeTuning(BASE_TUNING, { wisp: { chaseSpeed: 240 } });
  assert.ok(validateTuning(bad).some((e) => e.startsWith("invariant failed: wisp.chaseSpeed")));
  const typo = mergeTuning(BASE_TUNING, { wisp: { chaseSpeeed: 100 } });
  assert.ok(validateTuning(typo).includes("unknown: wisp.chaseSpeeed"));
  const str = mergeTuning(BASE_TUNING, { lantern: { drag: "4" } });
  assert.ok(validateTuning(str).includes("not a number: lantern.drag"));
});

test("arenas: three arenas, rectangular, every spawn reachable from the start", () => {
  assert.equal(ARENAS.length, 3);
  for (const a of ARENAS) {
    const p = parseArena(a);
    assert.ok(p.wisps.length >= 1 && p.sparks.length >= 4, a.id);
    assert.deepEqual(unreachableCells(a), [], a.id);
  }
  assert.ok(parseArena(ARENAS[2]).wisps.length > parseArena(ARENAS[0]).wisps.length, "difficulty rises across arenas");
});

test("telemetry: local, minimal, viewable and clearable", () => {
  const storage = memoryStorage();
  const t = createTelemetry(storage);
  assert.equal(t.record("spark:gathered", { step: 10, arena: "quiet-hollow", light: 54.4, name: "Ada" }), true);
  assert.equal(t.record("keystroke", { key: "a" }), false, "unknown types are refused");
  const [e] = t.list();
  assert.deepEqual(e, { type: "spark:gathered", step: 10, arena: "quiet-hollow", light: 54 });
  assert.equal(createTelemetry(storage).list().length, 1, "persisted locally");
  t.setEnabled(false);
  assert.equal(t.record("arena:won", {}), false);
  t.clear();
  assert.equal(t.list().length, 0);
  assert.equal(createTelemetry(storage).list().length, 0);
  storage.setItem("lantern-drift-telemetry-v1", "{not json");
  assert.deepEqual(createTelemetry(storage).list(), [], "corrupt data falls back to empty");
});

test("settings: conflicts detected, rebind swaps, bad saved data falls back", () => {
  assert.deepEqual(findConflicts(DEFAULT_BINDINGS), []);
  const { bindings, swappedWith } = rebind(DEFAULT_BINDINGS, "pulse", "Space");
  assert.equal(swappedWith, "dash");
  assert.equal(bindings.pulse[0], "Space");
  assert.deepEqual(bindings.dash, ["KeyE"]);
  assert.deepEqual(findConflicts(bindings), []);
  assert.deepEqual(DEFAULT_BINDINGS.pulse, ["KeyE"], "input not mutated");
  const storage = memoryStorage();
  const s = defaultSettings(true);
  assert.equal(s.reducedMotion, true, "defaults follow prefers-reduced-motion");
  s.highContrast = true;
  s.gameSpeed = 0.7;
  saveSettings(storage, s);
  const loaded = loadSettings(storage);
  assert.equal(loaded.highContrast, true);
  assert.equal(loaded.gameSpeed, 0.7);
  storage.setItem("lantern-drift-settings-v1", JSON.stringify({ gameSpeed: 7, bindings: { dash: ["Space"], pulse: ["Space"] } }));
  const fallback = loadSettings(storage);
  assert.equal(fallback.gameSpeed, 1);
  assert.deepEqual(fallback.bindings, DEFAULT_BINDINGS);
});

test("juice: trauma clamps and decays; reduced motion removes shake; flashes stay under 3 per second", () => {
  assert.equal(addTrauma(0.8, 0.5), 1);
  assert.equal(decayTrauma(0.1, 1.6, 0.5), 0);
  assert.deepEqual(shakeOffset(0.5, { maxOffset: 16, shakeScale: 1, reducedMotion: false }, 1, -1), { x: 4, y: -4 });
  assert.deepEqual(shakeOffset(1, { maxOffset: 16, shakeScale: 1, reducedMotion: true }, 1, 1), { x: 0, y: 0 });
  const lim = createFlashLimiter(BASE_TUNING.juice.flashCooldown);
  const flashes = [];
  for (let t = 0; t < 3; t += 0.05) if (lim.tryFlash(t)) flashes.push(t);
  assert.equal(exceedsFlashLimit(flashes, 3), false);
  assert.equal(exceedsFlashLimit([2.0, 2.2, 2.35, 2.5, 2.9], 3), true);
});

test("event bus and screen stack", () => {
  const bus = createEventBus();
  const seen = [];
  let off;
  off = bus.on("t", () => { seen.push("a"); off(); });
  bus.on("t", () => seen.push("b"));
  bus.emit("t");
  bus.emit("t");
  assert.deepEqual(seen, ["a", "b", "b"]);
  const st = createScreenStack("title");
  st.push("playing"); st.push("paused"); st.push("settings");
  assert.equal(st.pop(), "paused");
  assert.equal(st.pop(), "playing");
  assert.equal(st.pop(), "title");
  assert.equal(st.pop(), "title", "never pops the last screen");
});

test("sim: deterministic replay from seed and inputs", () => {
  const inputs = [];
  for (let i = 0; i < 900; i++) inputs.push({ x: Math.sin(i / 40), y: Math.cos(i / 55), press: i % 97 === 0 ? ["dash"] : i % 151 === 0 ? ["pulse"] : [] });
  const a = replay({ seed: 1234, arenaIndex: 1, inputs }, createInputBuffer);
  const b = replay({ seed: 1234, arenaIndex: 1, inputs }, createInputBuffer);
  const c = replay({ seed: 999, arenaIndex: 1, inputs }, createInputBuffer);
  assert.deepEqual(a, b);
  assert.notDeepEqual(a, c);
});

test("sim: wisps use the FSM, sparks raise light, the arena can be won and lost", () => {
  const g = createGame({ seed: 5, arenaIndex: 0 });
  const buffer = createInputBuffer();
  // Put a wisp near the lantern: it should telegraph (stand still) then chase.
  const w = g.wisps[0];
  w.x = g.lantern.x + 100; w.y = g.lantern.y;
  step(g, { x: 0, y: 0, buffer });
  assert.equal(w.brain.state, "chase");
  assert.ok(w.telegraphT > 0);
  assert.ok(drainEvents(g).some((e) => e.type === "wisp:charge"));
  // A pulse sends it into flee.
  buffer.press("pulse", g.time);
  step(g, { x: 0, y: 0, buffer });
  assert.equal(w.brain.state, "flee");
  // Gather a spark by placing it on the lantern.
  const light = g.lantern.light;
  g.sparks[0].x = g.lantern.x; g.sparks[0].y = g.lantern.y;
  step(g, { x: 0, y: 0, buffer });
  assert.equal(g.gathered, 1);
  assert.ok(g.lantern.light > light);
  // Losing: drain all light.
  g.lantern.light = 0.001;
  step(g, { x: 0, y: 0, buffer });
  assert.equal(g.status, "lost");
  const s = snapshot(g);
  assert.equal(s.status, "lost");
  // Winning: goal reached.
  const g2 = createGame({ seed: 5, arenaIndex: 0 });
  g2.gathered = g2.goal - 1;
  g2.sparks[0].x = g2.lantern.x; g2.sparks[0].y = g2.lantern.y;
  step(g2, { x: 0, y: 0, buffer: createInputBuffer() });
  assert.equal(g2.status, "won");
});

test("sim: dash is buffered across the cooldown and one press gives one dash", () => {
  const g = createGame({ seed: 2, arenaIndex: 0 });
  const buffer = createInputBuffer();
  buffer.press("dash", g.time);
  step(g, { x: 1, y: 0, buffer });
  assert.ok(g.lantern.dashCd > 0);
  const events = drainEvents(g).filter((e) => e.type === "lantern:dash");
  assert.equal(events.length, 1);
  // Press slightly before the cooldown ends: it should fire when ready.
  while (g.lantern.dashCd > 0.05) step(g, { x: 0, y: 0, buffer });
  buffer.press("dash", g.time);
  let dashed = 0;
  for (let i = 0; i < 10; i++) { step(g, { x: 0, y: 0, buffer }); dashed += drainEvents(g).filter((e) => e.type === "lantern:dash").length; }
  assert.equal(dashed, 1);
});

test("sim: invalid tuning fails loudly", () => {
  assert.throws(() => createGame({ seed: 1, arenaIndex: 0, extraLayers: [{ wisp: { chaseSpeed: 300 } }] }), /invariant failed/);
});
