// Tunable juice: trauma-based shake and a flash limiter. Presentation only.
export function addTrauma(trauma, amount) {
  return Math.min(1, trauma + amount);
}
export function decayTrauma(trauma, rate, dt) {
  return Math.max(0, trauma - rate * dt);
}
export function shakeOffset(trauma, opts, noiseX, noiseY) {
  if (opts.reducedMotion) return { x: 0, y: 0 };
  const m = opts.maxOffset * trauma * trauma * opts.shakeScale;
  return { x: noiseX * m, y: noiseY * m };
}

/** At most one full-screen flash per `cooldown` seconds (0.4 s keeps it to <= 3 per second). */
export function createFlashLimiter(cooldown) {
  let last = -Infinity;
  return {
    tryFlash(now) {
      if (now - last < cooldown) return false;
      last = now;
      return true;
    },
  };
}

/** True if any window shorter than one second holds more than maxPerSecond flashes. */
export function exceedsFlashLimit(times, maxPerSecond) {
  let i = 0;
  for (let j = 0; j < times.length; j++) {
    while (times[j] - times[i] >= 1) i++;
    if (j - i + 1 > maxPerSecond) return true;
  }
  return false;
}
