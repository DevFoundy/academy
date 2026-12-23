// Run with: node --test test/   (from the capstone folder)
import { test } from "node:test";
import assert from "node:assert/strict";
import { parseLevel, isSolvable, worldToCell, cellToWorld } from "../src/logic/level-parser.js";
import { LEVELS } from "../src/logic/levels.js";
import { resolveSphereBox } from "../src/logic/collision.js";
import { createFixedStepper } from "../src/logic/fixed-step.js";
import { createActionMap, radialDeadzone, combineTilt } from "../src/logic/actions.js";
import { createScreenMachine, SCREEN_TRANSITIONS } from "../src/logic/state-machine.js";
import { loadSave, writeSave, recordBest, formatTime, SAVE_KEY } from "../src/logic/storage.js";
import { createGame } from "../src/logic/game.js";
import { autopilot } from "./autopilot.mjs";

const memoryStorage = (initial = {}) => {
  const data = { ...initial };
  return { getItem: (k) => (k in data ? data[k] : null), setItem: (k, v) => { data[k] = String(v); }, data };
};

test("every shipped level parses and is solvable", () => {
  for (const l of LEVELS) {
    const p = parseLevel(l.grid, l.name);
    assert.ok(isSolvable(p), `${l.name} is not solvable`);
    assert.ok(p.gems.length > 0, `${l.name} has no gems`);
  }
});

test("parser validates shape, start, goal and characters", () => {
  assert.throws(() => parseLevel("###\n#SG#\n###"), /columns/);
  assert.throws(() => parseLevel("####\n#SS#\n#G.#\n####"), /start/);
  assert.throws(() => parseLevel("####\n#S.#\n#..#\n####"), /goal/);
  assert.throws(() => parseLevel("####\n#SX#\n#G.#\n####"), /unknown tile/);
});

test("grid and world coordinates round-trip and centre on the origin", () => {
  const w = cellToWorld(4, 3, 9, 7);
  assert.deepEqual(w, { x: 0, z: 0 });
  assert.deepEqual(worldToCell(-4, -3, 9, 7), { col: 0, row: 0 });
});

test("isSolvable rejects a gem sealed behind walls", () => {
  const p = parseLevel("#######\n#S..#*#\n#..G###\n#######");
  assert.equal(isSolvable(p), false);
});

test("sphere-box resolution pushes out and bounces", () => {
  const b = { position: { x: 0.9, y: 0.25, z: 0 }, velocity: { x: 3, y: 0, z: 1 }, radius: 0.25 };
  assert.equal(resolveSphereBox(b, { min: { x: 1, y: 0, z: -1 }, max: { x: 2, y: 1, z: 1 } }, 0.4), true);
  assert.ok(Math.abs(b.position.x - 0.75) < 1e-9);
  assert.ok(Math.abs(b.velocity.x + 1.2) < 1e-9);
  assert.equal(b.velocity.z, 1);
});

test("fixed stepper caps steps and reports alpha", () => {
  const s = createFixedStepper(0.01, 3);
  let n = 0;
  const r = s.advance(1, () => n++);
  assert.equal(n, 3);
  assert.equal(r.alpha, 0);
  const r2 = s.advance(0.015, () => n++);
  assert.equal(r2.steps, 1);
  assert.ok(Math.abs(r2.alpha - 0.5) < 1e-6);
});

test("action map handles repeats, multiple bindings and blur", () => {
  const m = createActionMap();
  m.keyDown("KeyA", false);
  m.keyDown("ArrowLeft", false);
  m.keyUp("KeyA");
  assert.equal(m.isHeld("tiltLeft"), true);
  assert.deepEqual(m.keyboardVector(), { x: -1, y: 0 });
  m.keyDown("Escape", false);
  assert.equal(m.consumePressed("pause"), true);
  m.keyDown("Escape", true);
  assert.equal(m.consumePressed("pause"), false);
  m.clear();
  assert.equal(m.isHeld("tiltLeft"), false);
  assert.equal(m.keyDown("KeyQ", false), undefined);
});

test("radial dead zone removes drift and keeps direction", () => {
  assert.deepEqual(radialDeadzone(0.06, -0.04, 0.15, 0.95), { x: 0, y: 0 });
  const r = radialDeadzone(0.35, -0.35, 0.15, 0.95);
  assert.ok(Math.abs(r.x + r.y) < 1e-12);
  assert.deepEqual(combineTilt({ x: 0, y: 0 }, { x: 0.5, y: 0 }), { x: 0.5, y: 0 });
});

test("screen machine ignores events with no transition", () => {
  const m = createScreenMachine(SCREEN_TRANSITIONS, "title");
  assert.equal(m.send("pause"), false);
  assert.equal(m.send("start"), true);
  assert.equal(m.state(), "playing");
  assert.equal(m.send("hidden"), true);
  assert.equal(m.state(), "paused");
  assert.equal(m.send("hidden"), false);
});

test("storage survives corrupted data and keeps best times", () => {
  const bad = memoryStorage({ [SAVE_KEY]: "{oops" });
  const loaded = loadSave(bad);
  assert.equal(loaded.settings.sensitivity, 1);
  assert.deepEqual(loaded.best, {});
  const store = memoryStorage();
  const { best } = recordBest({}, "first-tilt", 31.4);
  writeSave(store, { settings: loaded.settings, best });
  assert.equal(loadSave(store).best["first-tilt"], 31.4);
  assert.equal(recordBest(best, "first-tilt", 40).improved, false);
  assert.equal(formatTime(67.45), "1:07.4");
});

test("game: tilting right rolls the marble right; paused games do not simulate", () => {
  const g = createGame({ levels: LEVELS });
  g.send("start");
  const x0 = g.state.marble.x;
  g.setInput(1, 0);
  g.stepFor(0.5);
  assert.ok(g.state.marble.x > x0 + 0.1, "marble should move right");
  g.send("pause");
  const x1 = g.state.marble.x;
  const t1 = g.state.elapsed;
  g.stepFor(1);
  assert.equal(g.state.marble.x, x1);
  assert.equal(g.state.elapsed, t1);
});

test("game: walls stop the marble", () => {
  const g = createGame({ levels: LEVELS });
  g.send("start");
  g.setInput(0, 1); // roll away from the camera, into the top wall of level 1
  g.stepFor(3);
  const top = g.level().start.z - 0.5; // edge between the start row and the wall row above
  assert.ok(g.state.marble.z >= top + g.tuning.radius - 1e-6, `marble z ${g.state.marble.z} passed the wall`);
});

test("game: holes cause a fall and a respawn", () => {
  // Place the marble over a hole in level 2 to test the rule directly.
  const g2 = createGame({ levels: [LEVELS[1]] });
  const falls = [];
  g2.events.on("fall", (e) => falls.push(e));
  g2.send("start");
  const hole = g2.level().holes[0];
  Object.assign(g2.state.marble, { x: hole.x, z: hole.z, vx: 0, vz: 0 });
  g2.stepFor(0.05);
  assert.equal(falls.length, 1);
  g2.stepFor(1);
  assert.equal(g2.state.marble.x, g2.level().start.x);
  assert.equal(g2.state.falls, 1);
});

test("game: every level can be completed by a scripted player, saving best times", () => {
  const storage = memoryStorage();
  const g = createGame({ levels: LEVELS, storage });
  g.send("start");
  for (let i = 0; i < LEVELS.length; i++) {
    const used = autopilot(g, 180);
    assert.notEqual(used, null, `autopilot could not finish ${LEVELS[i].name}`);
    assert.equal(g.state.screen, "levelComplete");
    assert.ok(g.state.best[LEVELS[i].id] > 0);
    if (i < LEVELS.length - 1) g.send("next");
  }
  assert.equal(g.send("finish"), true);
  assert.equal(g.state.screen, "gameComplete");
  assert.ok(JSON.parse(storage.data[SAVE_KEY]).best["the-spiral"] > 0);
});

test("reduced motion defaults from the system preference unless saved", () => {
  assert.equal(createGame({ levels: LEVELS, prefersReducedMotion: true }).state.settings.reducedMotion, true);
  const saved = memoryStorage({ [SAVE_KEY]: JSON.stringify({ settings: { reducedMotion: false } }) });
  assert.equal(createGame({ levels: LEVELS, storage: saved, prefersReducedMotion: true }).state.settings.reducedMotion, false);
});
