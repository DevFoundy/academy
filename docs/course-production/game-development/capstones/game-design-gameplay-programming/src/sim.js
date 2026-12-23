// Pure, deterministic Lantern Drift simulation. No DOM, no Math.random, no wall-clock time.
// Advance it only with step(game, input) using the fixed STEP from stepper.js.
import { createRngs } from "./prng.js";
import { createMachine, WISP_TABLE } from "./fsm.js";
import { BASE_TUNING, mergeTuning, validateTuning } from "./tuning.js";
import { ARENAS, CELL, parseArena, solidChecker } from "./arenas.js";
import { circlesOverlap, broadPhasePairs, resolveCircleVsGrid } from "./collision.js";
import { STEP } from "./stepper.js";

const LANTERN_ID = 0;

function wispHooks(game) {
  const T = game.tuning.wisp;
  return {
    chase: {
      enter: (w) => {
        if (!w) return;
        w.telegraphT = T.telegraph;
        game.events.push({ type: "wisp:charge", x: w.x, y: w.y, id: w.id });
      },
    },
    flee: {
      enter: (w) => {
        if (!w) return;
        w.fleeT = T.fleeTime;
      },
    },
    wander: {
      enter: (w) => {
        if (!w) return;
        w.wanderT = 0;
      },
    },
  };
}

/** Create a game for one arena. Throws if the merged tuning is invalid (fail loudly in development). */
export function createGame({ seed = 1, arenaIndex = 0, baseTuning = BASE_TUNING, extraLayers = [] } = {}) {
  const arena = ARENAS[arenaIndex];
  if (!arena) throw new Error("No arena " + arenaIndex);
  const tuning = mergeTuning(baseTuning, arena.tuning, ...extraLayers);
  const errors = validateTuning(tuning);
  if (errors.length) throw new Error("Invalid tuning for " + arena.id + ":\n" + errors.join("\n"));
  const layout = parseArena(arena);
  const game = {
    seed,
    arenaIndex,
    arena,
    layout,
    tuning,
    solid: solidChecker(arena),
    rng: createRngs(seed),
    step: 0,
    time: 0,
    status: "playing",
    gathered: 0,
    goal: arena.goal,
    nextId: 1,
    spawnT: tuning.spark.spawnEvery,
    events: [],
    lantern: {
      id: LANTERN_ID,
      x: layout.lantern.x, y: layout.lantern.y, vx: 0, vy: 0,
      r: tuning.lantern.radius, light: tuning.lantern.startLight,
      faceX: 1, faceY: 0, dashCd: 0, dashT: 0, pulseCd: 0, pulseFx: 0,
    },
    wisps: [],
    sparks: [],
  };
  const hooks = wispHooks(game);
  for (const p of layout.wisps) {
    const w = { id: game.nextId++, x: p.x, y: p.y, vx: 0, vy: 0, r: tuning.wisp.radius, dirX: 0, dirY: 0, wanderT: 0, fleeT: 0, telegraphT: 0 };
    w.brain = createMachine(WISP_TABLE, "wander", hooks);
    game.wisps.push(w);
  }
  const initial = Math.min(tuning.spark.maxOnField, layout.sparks.length);
  for (let i = 0; i < initial; i++) spawnSparkAt(game, layout.sparks[i]);
  game.events.push({ type: "arena:start" });
  return game;
}

function spawnSparkAt(game, point) {
  const T = game.tuning.spark;
  const a = game.rng.spawn() * Math.PI * 2;
  game.sparks.push({ id: game.nextId++, x: point.x, y: point.y, vx: Math.cos(a) * T.drift, vy: Math.sin(a) * T.drift, r: T.radius, value: T.value });
}

function trySpawnSpark(game) {
  const pts = game.layout.sparks;
  const occupied = (p) => game.sparks.some((s) => Math.hypot(s.x - p.x, s.y - p.y) < CELL);
  const free = pts.filter((p) => !occupied(p) && Math.hypot(p.x - game.lantern.x, p.y - game.lantern.y) > CELL * 2);
  if (!free.length) return;
  const p = free[Math.floor(game.rng.spawn() * free.length)];
  spawnSparkAt(game, p);
}

function moveBody(game, body, dt) {
  body.x += body.vx * dt;
  body.y += body.vy * dt;
  return resolveCircleVsGrid(body, game.solid, CELL);
}

/**
 * Advance one fixed step.
 * input: { x, y } movement axes in -1..1 and `buffer` (createInputBuffer) holding dash/pulse presses.
 */
export function step(game, input, dt = STEP) {
  if (game.status !== "playing") return game;
  const L = game.lantern;
  const TL = game.tuning.lantern;
  const TW = game.tuning.wisp;
  const TI = game.tuning.input;

  // Lantern movement: acceleration, drag, speed cap (ignored during a dash).
  let ix = input.x || 0, iy = input.y || 0;
  const len = Math.hypot(ix, iy);
  if (len > 1) { ix /= len; iy /= len; }
  if (len > 0) { L.faceX = ix / Math.max(len, 1e-9); L.faceY = iy / Math.max(len, 1e-9); }
  L.dashCd = Math.max(0, L.dashCd - dt);
  L.pulseCd = Math.max(0, L.pulseCd - dt);
  L.pulseFx = Math.max(0, L.pulseFx - dt);

  if (L.dashCd === 0 && input.buffer && input.buffer.consume("dash", game.time, TI.dashBuffer)) {
    const fx = len > 0 ? ix / Math.min(1, len || 1) : L.faceX;
    const fy = len > 0 ? iy / Math.min(1, len || 1) : L.faceY;
    const fl = Math.hypot(fx, fy) || 1;
    L.vx = (fx / fl) * TL.dashSpeed;
    L.vy = (fy / fl) * TL.dashSpeed;
    L.dashT = TL.dashTime;
    L.dashCd = TL.dashCooldown;
    game.events.push({ type: "lantern:dash", x: L.x, y: L.y });
  }
  if (L.pulseCd === 0 && L.light > TL.pulseCost && input.buffer && input.buffer.consume("pulse", game.time, TI.pulseBuffer)) {
    L.light -= TL.pulseCost;
    L.pulseCd = TL.pulseCooldown;
    L.pulseFx = 0.35;
    for (const w of game.wisps) {
      if (Math.hypot(w.x - L.x, w.y - L.y) <= TL.pulseRadius + w.r) w.brain.send("pulsed", w);
    }
    game.events.push({ type: "lantern:pulse", x: L.x, y: L.y });
  }

  if (L.dashT > 0) {
    L.dashT = Math.max(0, L.dashT - dt);
  } else {
    L.vx += ix * TL.accel * dt;
    L.vy += iy * TL.accel * dt;
    const damp = Math.max(0, 1 - TL.drag * dt);
    L.vx *= damp;
    L.vy *= damp;
    const sp = Math.hypot(L.vx, L.vy);
    if (sp > TL.maxSpeed) { L.vx *= TL.maxSpeed / sp; L.vy *= TL.maxSpeed / sp; }
  }
  moveBody(game, L, dt);

  // Wisps: behaviour per FSM state.
  for (const w of game.wisps) {
    const dx = L.x - w.x, dy = L.y - w.y;
    const d = Math.hypot(dx, dy) || 1e-9;
    const state = w.brain.state;
    if (state === "wander") {
      w.wanderT -= dt;
      if (w.wanderT <= 0) {
        const a = game.rng.wisps() * Math.PI * 2;
        w.dirX = Math.cos(a); w.dirY = Math.sin(a);
        w.wanderT = TW.wanderTurn;
      }
      w.vx = w.dirX * TW.wanderSpeed;
      w.vy = w.dirY * TW.wanderSpeed;
      if (d < TW.senseRadius) w.brain.send("seeLantern", w);
    } else if (state === "chase") {
      if (w.telegraphT > 0) {
        w.telegraphT = Math.max(0, w.telegraphT - dt);
        w.vx = w.vy = 0;
      } else {
        w.vx = (dx / d) * TW.chaseSpeed;
        w.vy = (dy / d) * TW.chaseSpeed;
      }
      if (d > TW.loseRadius) w.brain.send("loseLantern", w);
    } else if (state === "flee") {
      w.fleeT -= dt;
      w.vx = (-dx / d) * TW.fleeSpeed;
      w.vy = (-dy / d) * TW.fleeSpeed;
      if (w.fleeT <= 0) w.brain.send("calmed", w);
    }
    const bumped = moveBody(game, w, dt);
    if (bumped && w.brain.state === "wander") w.wanderT = 0;
  }

  // Sparks drift and slow down.
  for (const s of game.sparks) {
    s.vx *= Math.max(0, 1 - 0.5 * dt);
    s.vy *= Math.max(0, 1 - 0.5 * dt);
    moveBody(game, s, dt);
  }

  // Collisions: spatial-hash broad phase, then circle narrow phase. Only lantern pairs matter.
  const byId = new Map();
  byId.set(L.id, L);
  for (const w of game.wisps) byId.set(w.id, w);
  for (const s of game.sparks) byId.set(s.id, s);
  const pairs = broadPhasePairs([L, ...game.wisps, ...game.sparks], CELL * 2);
  const gathered = new Set();
  for (const [a, b] of pairs) {
    if (a !== L.id) continue;
    const other = byId.get(b);
    if (!circlesOverlap(L, other)) continue;
    if ("value" in other) {
      gathered.add(other.id);
      L.light = Math.min(TL.maxLight, L.light + other.value);
      game.gathered += 1;
      game.events.push({ type: "spark:gathered", x: other.x, y: other.y });
    } else if (other.brain.state !== "flee") {
      L.light -= TW.touchDrain;
      other.brain.send("touched", other);
      game.events.push({ type: "wisp:touched", x: other.x, y: other.y });
    }
  }
  if (gathered.size) game.sparks = game.sparks.filter((s) => !gathered.has(s.id));

  // Spawning on a timer, from the seeded spawn generator.
  game.spawnT -= dt;
  if (game.spawnT <= 0) {
    game.spawnT = game.tuning.spark.spawnEvery;
    if (game.sparks.length < game.tuning.spark.maxOnField) trySpawnSpark(game);
  }

  L.light -= TL.lightDrain * dt;
  game.step += 1;
  game.time = game.step * STEP;

  if (game.gathered >= game.goal) {
    game.status = "won";
    game.events.push({ type: "arena:won" });
  } else if (L.light <= 0) {
    L.light = 0;
    game.status = "lost";
    game.events.push({ type: "arena:lost" });
  }
  return game;
}

/** Remove and return events produced since the last drain (the caller emits them on the bus). */
export function drainEvents(game) {
  const out = game.events;
  game.events = [];
  return out;
}

/** JSON-safe snapshot for tests, replays and the debug overlay. */
export function snapshot(game) {
  const r = (n) => Math.round(n * 1000) / 1000;
  return {
    arena: game.arena.id,
    seed: game.seed,
    step: game.step,
    status: game.status,
    gathered: game.gathered,
    goal: game.goal,
    lantern: { x: r(game.lantern.x), y: r(game.lantern.y), vx: r(game.lantern.vx), vy: r(game.lantern.vy), light: r(game.lantern.light), dashCd: r(game.lantern.dashCd) },
    wisps: game.wisps.map((w) => ({ id: w.id, x: r(w.x), y: r(w.y), state: w.brain.state })),
    sparks: game.sparks.map((s) => ({ id: s.id, x: r(s.x), y: r(s.y) })),
  };
}

/** Replay a recorded run: inputs is an array of { x, y, press?: ["dash"|"pulse"] } per step. */
export function replay({ seed, arenaIndex, inputs }, createBuffer) {
  const game = createGame({ seed, arenaIndex });
  const buffer = createBuffer();
  for (const inp of inputs) {
    for (const a of inp.press || []) buffer.press(a, game.time);
    step(game, { x: inp.x || 0, y: inp.y || 0, buffer });
    drainEvents(game);
    if (game.status !== "playing") break;
  }
  return snapshot(game);
}
