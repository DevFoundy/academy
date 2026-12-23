// Tilt Labyrinth game model. Pure: no three.js, no DOM. Rendering and input layers read and feed it.
import { parseLevel, worldToCell, tileAt, TILE } from "./level-parser.js";
import { resolveSphereBox, boxForCell } from "./collision.js";
import { createFixedStepper } from "./fixed-step.js";
import { createScreenMachine, SCREEN_TRANSITIONS } from "./state-machine.js";
import { loadSave, writeSave, recordBest, DEFAULT_SETTINGS } from "./storage.js";

export const TUNING = {
  step: 1 / 120,
  maxSteps: 8,
  maxTilt: 0.24, // radians at full input and sensitivity 1
  tiltLambda: 9, // how quickly the board follows input
  gravity: 9.8,
  rollingFriction: 0.45,
  maxSpeed: 5,
  radius: 0.3,
  restitution: 0.35,
  wallHeight: 0.6,
  gemReach: 0.55, // centre distance that collects a gem
  goalReach: 0.4,
  holeMargin: 0.14, // how far past a hole's edge the centre must be before falling
  fallTime: 0.7,
};

const damp = (x, y, lambda, dt) => x + (y - x) * (1 - Math.exp(-lambda * dt));

export function createEmitter() {
  const map = new Map();
  return {
    on(name, fn) { if (!map.has(name)) map.set(name, new Set()); map.get(name).add(fn); return () => map.get(name).delete(fn); },
    emit(name, data) { (map.get(name) || []).forEach((fn) => fn(data)); },
  };
}

/**
 * @param {{ levels: Array<{id:string,name:string,grid:string}>, storage?: Storage, prefersReducedMotion?: boolean, tuning?: object }} options
 */
export function createGame({ levels, storage = null, prefersReducedMotion = false, tuning = {} }) {
  const T = { ...TUNING, ...tuning };
  const parsed = levels.map((l) => ({ ...l, data: parseLevel(l.grid, l.name) }));
  const saved = loadSave(storage);
  const events = createEmitter();
  const stepper = createFixedStepper(T.step, T.maxSteps);

  const state = {
    screen: "title",
    levelIndex: 0,
    levelCount: parsed.length,
    levelId: parsed[0].id,
    levelName: parsed[0].name,
    elapsed: 0,
    falls: 0,
    gemsCollected: 0,
    gemsTotal: 0,
    goalOpen: false,
    gems: [],
    marble: { x: 0, y: T.radius, z: 0, vx: 0, vz: 0, px: 0, py: T.radius, pz: 0, falling: 0 },
    tilt: { x: 0, z: 0 },
    input: { x: 0, y: 0 },
    lastTime: null,
    lastImproved: false,
    steps: 0,
    settings: { ...DEFAULT_SETTINGS, ...saved.settings },
    best: saved.best,
  };
  if (!saved.hasSavedMotion) state.settings.reducedMotion = Boolean(prefersReducedMotion);

  const machine = createScreenMachine(SCREEN_TRANSITIONS, "title", {
    enter: {
      playing: (event) => {
        if (event === "start") loadLevel(0);
        else if (event === "next") loadLevel(state.levelIndex + 1);
        else if (event === "restartLevel") loadLevel(state.levelIndex);
        stepper.reset();
      },
    },
  });

  loadLevel(0); // show level 1 (and its start position) behind the title screen

  function level() {
    return parsed[state.levelIndex].data;
  }

  function loadLevel(index) {
    state.levelIndex = Math.max(0, Math.min(index, parsed.length - 1));
    const L = parsed[state.levelIndex];
    state.levelId = L.id;
    state.levelName = L.name;
    state.elapsed = 0;
    state.falls = 0;
    state.gems = L.data.gems.map((g) => ({ x: g.x, z: g.z, collected: false }));
    state.gemsTotal = state.gems.length;
    state.gemsCollected = 0;
    state.goalOpen = state.gemsTotal === 0;
    state.tilt.x = 0;
    state.tilt.z = 0;
    state.lastTime = null;
    state.lastImproved = false;
    placeAtStart();
    events.emit("level", { index: state.levelIndex, id: L.id, name: L.name });
  }

  function placeAtStart() {
    const s = level().start;
    const m = state.marble;
    m.x = m.px = s.x;
    m.z = m.pz = s.z;
    m.y = m.py = T.radius;
    m.vx = m.vz = 0;
    m.falling = 0;
  }

  function send(event) {
    const from = state.screen;
    const ok = machine.send(event);
    if (ok) {
      state.screen = machine.state();
      events.emit("screen", { from, to: state.screen, event });
    }
    return ok;
  }

  function setInput(x, y) {
    const len = Math.hypot(x, y);
    const k = len > 1 ? 1 / len : 1;
    state.input.x = x * k;
    state.input.y = y * k;
  }

  /** One fixed simulation step. */
  function simulate(dt) {
    if (state.screen !== "playing") return;
    const m = state.marble;
    m.px = m.x; m.py = m.y; m.pz = m.z;
    state.elapsed += dt;
    state.steps++;

    const s = state.settings;
    const invert = s.invertY ? -1 : 1;
    const targetX = state.input.x * T.maxTilt * s.sensitivity;
    const targetZ = -state.input.y * invert * T.maxTilt * s.sensitivity;
    state.tilt.x = damp(state.tilt.x, targetX, T.tiltLambda, dt);
    state.tilt.z = damp(state.tilt.z, targetZ, T.tiltLambda, dt);

    if (m.falling > 0) {
      m.falling -= dt;
      m.y -= 4 * dt;
      if (m.falling <= 0) {
        placeAtStart();
        events.emit("respawn", { falls: state.falls });
      }
      return;
    }

    // Tilting the board down on +x accelerates the marble towards +x (same for z).
    m.vx += T.gravity * Math.sin(state.tilt.x) * dt;
    m.vz += T.gravity * Math.sin(state.tilt.z) * dt;
    const drag = Math.exp(-T.rollingFriction * dt);
    m.vx *= drag;
    m.vz *= drag;
    const speed = Math.hypot(m.vx, m.vz);
    if (speed > T.maxSpeed) { m.vx *= T.maxSpeed / speed; m.vz *= T.maxSpeed / speed; }
    m.x += m.vx * dt;
    m.z += m.vz * dt;

    collideWalls();
    checkHole();
    if (m.falling > 0) return;
    collectGems();
    checkGoal();
  }

  const body = { position: { x: 0, y: 0, z: 0 }, velocity: { x: 0, y: 0, z: 0 }, radius: T.radius };

  function collideWalls() {
    const L = level();
    const m = state.marble;
    body.position.x = m.x; body.position.y = T.radius; body.position.z = m.z;
    body.velocity.x = m.vx; body.velocity.y = 0; body.velocity.z = m.vz;
    for (let pass = 0; pass < 2; pass++) {
      // Broad phase: only the 3 x 3 cells around the marble.
      const c = worldToCell(body.position.x, body.position.z, L.cols, L.rows);
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          const col = c.col + dc, row = c.row + dr;
          if (tileAt(L, col, row) !== "#") continue;
          const x = (col - (L.cols - 1) / 2) * TILE, z = (row - (L.rows - 1) / 2) * TILE;
          resolveSphereBox(body, boxForCell({ x, z }, TILE, T.wallHeight), T.restitution);
        }
      }
    }
    m.x = body.position.x; m.z = body.position.z;
    m.vx = body.velocity.x; m.vz = body.velocity.z;
  }

  function checkHole() {
    const L = level();
    const m = state.marble;
    const c = worldToCell(m.x, m.z, L.cols, L.rows);
    const t = tileAt(L, c.col, c.row);
    const outside = c.col < 0 || c.row < 0 || c.col >= L.cols || c.row >= L.rows;
    if (t === "o" || outside) {
      const cx = (c.col - (L.cols - 1) / 2) * TILE, cz = (c.row - (L.rows - 1) / 2) * TILE;
      const limit = TILE / 2 - T.holeMargin;
      if (outside || (Math.abs(m.x - cx) < limit && Math.abs(m.z - cz) < limit)) {
        m.falling = T.fallTime;
        m.vx = m.vz = 0;
        state.falls++;
        events.emit("fall", { falls: state.falls });
      }
    }
  }

  function collectGems() {
    const m = state.marble;
    for (const g of state.gems) {
      if (g.collected) continue;
      if (Math.hypot(m.x - g.x, m.z - g.z) < T.gemReach) {
        g.collected = true;
        state.gemsCollected++;
        events.emit("gem", { collected: state.gemsCollected, total: state.gemsTotal });
        if (state.gemsCollected === state.gemsTotal) {
          state.goalOpen = true;
          events.emit("goalOpen", {});
        }
      }
    }
  }

  function checkGoal() {
    if (!state.goalOpen) return;
    const g = level().goal;
    const m = state.marble;
    if (Math.hypot(m.x - g.x, m.z - g.z) < T.goalReach) {
      const time = Math.round(state.elapsed * 10) / 10;
      const result = recordBest(state.best, state.levelId, time);
      state.best = result.best;
      state.lastTime = time;
      state.lastImproved = result.improved;
      save();
      send("complete");
      events.emit("complete", { time, improved: result.improved, last: state.levelIndex === parsed.length - 1 });
    }
  }

  function save() {
    writeSave(storage, { settings: state.settings, best: state.best });
  }

  function updateSettings(change) {
    Object.assign(state.settings, change);
    save();
    events.emit("settings", { ...state.settings });
  }

  function snapshot() {
    return JSON.parse(JSON.stringify(state));
  }

  return {
    state,
    tuning: T,
    events,
    send,
    setInput,
    simulate,
    updateSettings,
    snapshot,
    level,
    isLastLevel: () => state.levelIndex === parsed.length - 1,
    /** Advance by real frame time through the fixed stepper; returns interpolation alpha. */
    advance: (frameDt) => stepper.advance(frameDt, simulate),
    /** Deterministic helper for tests: advance exactly `seconds` of simulation. */
    stepFor(seconds) {
      const n = Math.round(seconds / T.step);
      for (let i = 0; i < n; i++) simulate(T.step);
      return snapshot();
    },
  };
}
