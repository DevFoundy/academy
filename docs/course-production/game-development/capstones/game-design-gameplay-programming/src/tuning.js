// Tuning table as data, with a schema, cross-value invariants and override layers.
export const BASE_TUNING = {
  lantern: {
    radius: 12, accel: 1400, maxSpeed: 220, drag: 4.5,
    startLight: 80, maxLight: 100, lightDrain: 1.2,
    dashSpeed: 420, dashTime: 0.15, dashCooldown: 0.6,
    pulseCost: 8, pulseRadius: 110, pulseCooldown: 1.0,
  },
  wisp: {
    radius: 11, wanderSpeed: 50, chaseSpeed: 150, fleeSpeed: 170,
    senseRadius: 150, loseRadius: 220, telegraph: 0.6, fleeTime: 1.5,
    touchDrain: 18, wanderTurn: 1.6,
  },
  spark: { radius: 7, value: 6, spawnEvery: 1.8, maxOnField: 6, drift: 18 },
  input: { dashBuffer: 0.12, pulseBuffer: 0.12 },
  juice: { touchTrauma: 0.45, pulseTrauma: 0.15, maxOffset: 10, traumaDecay: 1.6, flashCooldown: 0.4 },
};

export const SCHEMA = {
  "lantern.radius": { min: 4, max: 30 },
  "lantern.accel": { min: 100, max: 5000 },
  "lantern.maxSpeed": { min: 60, max: 600 },
  "lantern.drag": { min: 0.5, max: 12 },
  "lantern.startLight": { min: 1, max: 100 },
  "lantern.maxLight": { min: 10, max: 200 },
  "lantern.lightDrain": { min: 0, max: 10 },
  "lantern.dashSpeed": { min: 100, max: 1200 },
  "lantern.dashTime": { min: 0.02, max: 0.5 },
  "lantern.dashCooldown": { min: 0.1, max: 5 },
  "lantern.pulseCost": { min: 0, max: 50 },
  "lantern.pulseRadius": { min: 20, max: 300 },
  "lantern.pulseCooldown": { min: 0.1, max: 10 },
  "wisp.radius": { min: 4, max: 30 },
  "wisp.wanderSpeed": { min: 0, max: 300 },
  "wisp.chaseSpeed": { min: 20, max: 400 },
  "wisp.fleeSpeed": { min: 20, max: 400 },
  "wisp.senseRadius": { min: 20, max: 500 },
  "wisp.loseRadius": { min: 20, max: 800 },
  "wisp.telegraph": { min: 0.2, max: 2 },
  "wisp.fleeTime": { min: 0.2, max: 10 },
  "wisp.touchDrain": { min: 1, max: 100 },
  "wisp.wanderTurn": { min: 0.2, max: 10 },
  "spark.radius": { min: 3, max: 20 },
  "spark.value": { min: 1, max: 50 },
  "spark.spawnEvery": { min: 0.2, max: 10 },
  "spark.maxOnField": { min: 1, max: 30 },
  "spark.drift": { min: 0, max: 100 },
  "input.dashBuffer": { min: 0, max: 0.4 },
  "input.pulseBuffer": { min: 0, max: 0.4 },
  "juice.touchTrauma": { min: 0, max: 1 },
  "juice.pulseTrauma": { min: 0, max: 1 },
  "juice.maxOffset": { min: 0, max: 40 },
  "juice.traumaDecay": { min: 0.1, max: 10 },
  "juice.flashCooldown": { min: 0.34, max: 5 },
};

/** Cross-value rules that encode design intent. */
export const INVARIANTS = [
  { name: "wisp.chaseSpeed must be less than lantern.maxSpeed (the player can always escape)", ok: (f) => f["wisp.chaseSpeed"] < f["lantern.maxSpeed"] },
  { name: "input.dashBuffer must be less than lantern.dashCooldown (one press, one dash)", ok: (f) => f["input.dashBuffer"] < f["lantern.dashCooldown"] },
  { name: "wisp.loseRadius must be greater than wisp.senseRadius (no chase flicker)", ok: (f) => f["wisp.loseRadius"] > f["wisp.senseRadius"] },
  { name: "lantern.startLight must not exceed lantern.maxLight", ok: (f) => f["lantern.startLight"] <= f["lantern.maxLight"] },
  { name: "spark.value * spark.maxOnField must exceed wisp.touchDrain (a touch is recoverable)", ok: (f) => f["spark.value"] * f["spark.maxOnField"] > f["wisp.touchDrain"] },
];

export function flatten(obj, prefix = "", out = {}) {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? prefix + "." + k : k;
    if (v && typeof v === "object" && !Array.isArray(v)) flatten(v, key, out);
    else out[key] = v;
  }
  return out;
}

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

/** Apply override layers in order: base, then arena, then difficulty or assist layers. */
export function mergeTuning(base, ...layers) {
  const out = deepClone(base);
  for (const layer of layers) {
    if (!layer) continue;
    for (const [group, values] of Object.entries(layer)) {
      if (!out[group] || typeof values !== "object") {
        out[group] = deepClone(values);
        continue;
      }
      Object.assign(out[group], values);
    }
  }
  return out;
}

/** Returns a list of error strings; empty means valid. Validate the MERGED table. */
export function validateTuning(table, schema = SCHEMA, invariants = INVARIANTS) {
  const errors = [];
  const flat = flatten(table);
  for (const key of Object.keys(schema)) {
    if (!(key in flat)) {
      errors.push("missing: " + key);
      continue;
    }
    const v = flat[key];
    if (!Number.isFinite(v)) errors.push("not a number: " + key);
    else if (v < schema[key].min || v > schema[key].max) errors.push("out of range: " + key);
  }
  for (const key of Object.keys(flat)) if (!(key in schema)) errors.push("unknown: " + key);
  if (errors.length === 0) {
    for (const inv of invariants) if (!inv.ok(flat)) errors.push("invariant failed: " + inv.name);
  }
  return errors;
}
