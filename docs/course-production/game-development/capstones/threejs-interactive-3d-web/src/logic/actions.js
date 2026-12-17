// Input-action mapping and stick processing. Pure: callers feed it DOM/gamepad data.

export const DEFAULT_BINDINGS = {
  tiltUp: ["ArrowUp", "KeyW"],
  tiltDown: ["ArrowDown", "KeyS"],
  tiltLeft: ["ArrowLeft", "KeyA"],
  tiltRight: ["ArrowRight", "KeyD"],
  pause: ["Escape", "KeyP"],
  confirm: ["Enter"],
};

export function createActionMap(bindings = DEFAULT_BINDINGS) {
  const held = new Set();
  const pressed = new Set();
  const actionOf = (code) => Object.keys(bindings).find((a) => bindings[a].includes(code));
  return {
    bindings,
    /** @returns {string|undefined} the bound action, so callers know whether to preventDefault */
    keyDown(code, repeat) {
      const a = actionOf(code);
      if (!a) return undefined;
      held.add(code);
      if (!repeat) pressed.add(a);
      return a;
    },
    keyUp(code) { held.delete(code); },
    isHeld(action) { return (bindings[action] || []).some((c) => held.has(c)); },
    press(action) { pressed.add(action); },
    consumePressed(action) { return pressed.delete(action); },
    clear() { held.clear(); },
    /** Keyboard tilt vector: x right positive, y up (away from camera) positive. */
    keyboardVector() {
      const x = (this.isHeld("tiltRight") ? 1 : 0) - (this.isHeld("tiltLeft") ? 1 : 0);
      const y = (this.isHeld("tiltUp") ? 1 : 0) - (this.isHeld("tiltDown") ? 1 : 0);
      return clampLength(x, y);
    },
  };
}

export function radialDeadzone(x, y, inner, outer) {
  const len = Math.hypot(x, y);
  if (len < inner) return { x: 0, y: 0 };
  const scaled = Math.min((len - inner) / (outer - inner), 1);
  return { x: (x / len) * scaled, y: (y / len) * scaled };
}

export function clampLength(x, y, max = 1) {
  const len = Math.hypot(x, y);
  if (len <= max || len === 0) return { x, y };
  return { x: (x / len) * max, y: (y / len) * max };
}

/** Combine sources: the first non-zero source in priority order wins. */
export function combineTilt(...sources) {
  for (const s of sources) if (s && (s.x !== 0 || s.y !== 0)) return clampLength(s.x, s.y);
  return { x: 0, y: 0 };
}
