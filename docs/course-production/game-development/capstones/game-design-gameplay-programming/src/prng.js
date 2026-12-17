// Seeded pseudo-random number generator (mulberry32). Deterministic, not for security.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Independent generators per system, so cosmetic draws never shift gameplay draws. */
export function createRngs(seed) {
  return {
    spawn: mulberry32(seed),
    wisps: mulberry32((seed ^ 0x9e3779b9) >>> 0),
  };
}
