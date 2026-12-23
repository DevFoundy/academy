// Player settings and remappable bindings (actions -> KeyboardEvent.code values), stored locally.
export const SETTINGS_KEY = "lantern-drift-settings-v1";

export const ACTIONS = [
  { id: "up", label: "Move up" },
  { id: "down", label: "Move down" },
  { id: "left", label: "Move left" },
  { id: "right", label: "Move right" },
  { id: "dash", label: "Dash" },
  { id: "pulse", label: "Light pulse" },
  { id: "pause", label: "Pause" },
];

export const DEFAULT_BINDINGS = {
  up: ["KeyW", "ArrowUp"],
  down: ["KeyS", "ArrowDown"],
  left: ["KeyA", "ArrowLeft"],
  right: ["KeyD", "ArrowRight"],
  dash: ["Space"],
  pulse: ["KeyE"],
  pause: ["Escape", "KeyP"],
};

export const GAME_SPEEDS = [1, 0.85, 0.7, 0.5];

export function defaultSettings(prefersReducedMotion = false) {
  return {
    shakeScale: 1,
    reduceFlashing: false,
    reducedMotion: !!prefersReducedMotion,
    highContrast: false,
    captions: false,
    gameSpeed: 1,
    telemetry: true,
    bindings: JSON.parse(JSON.stringify(DEFAULT_BINDINGS)),
  };
}

/** Sorted list of key codes bound to more than one action. */
export function findConflicts(bindings) {
  const owners = {};
  for (const action of Object.keys(bindings)) {
    for (const code of bindings[action]) {
      if (!owners[code]) owners[code] = new Set();
      owners[code].add(action);
    }
  }
  return Object.keys(owners).filter((c) => owners[c].size > 1).sort();
}

/**
 * Bind `code` as the primary key of `action`. If another action already uses `code`,
 * that action receives this action's old primary key instead (a swap), so no key controls two actions.
 * Returns { bindings, swappedWith } without mutating the input.
 */
export function rebind(bindings, action, code) {
  const next = JSON.parse(JSON.stringify(bindings));
  const oldPrimary = next[action][0];
  let swappedWith = null;
  for (const other of Object.keys(next)) {
    if (other === action) continue;
    const i = next[other].indexOf(code);
    if (i !== -1) {
      swappedWith = other;
      if (oldPrimary && !next[other].includes(oldPrimary)) next[other][i] = oldPrimary;
      else next[other].splice(i, 1);
    }
  }
  next[action] = [code, ...next[action].filter((c, i) => i > 0 && c !== code)];
  return { bindings: next, swappedWith };
}

export function actionForCode(bindings, code) {
  for (const action of Object.keys(bindings)) if (bindings[action].includes(code)) return action;
  return null;
}

/** Readable label for a KeyboardEvent.code value. */
export function keyLabel(code) {
  if (code.startsWith("Key")) return code.slice(3);
  if (code.startsWith("Digit")) return code.slice(5);
  if (code.startsWith("Arrow")) return code.slice(5) + " arrow";
  return code;
}

export function loadSettings(storage, prefersReducedMotion = false) {
  const base = defaultSettings(prefersReducedMotion);
  try {
    const raw = storage.getItem(SETTINGS_KEY);
    if (!raw) return base;
    const saved = JSON.parse(raw);
    const s = { ...base };
    if ([0, 0.25, 0.5, 0.75, 1].includes(saved.shakeScale)) s.shakeScale = saved.shakeScale;
    for (const k of ["reduceFlashing", "reducedMotion", "highContrast", "captions", "telemetry"]) if (typeof saved[k] === "boolean") s[k] = saved[k];
    if (GAME_SPEEDS.includes(saved.gameSpeed)) s.gameSpeed = saved.gameSpeed;
    if (saved.bindings && ACTIONS.every((a) => Array.isArray(saved.bindings[a.id]) && saved.bindings[a.id].every((c) => typeof c === "string")) && findConflicts(saved.bindings).length === 0) {
      s.bindings = saved.bindings;
    }
    return s;
  } catch {
    return base;
  }
}

export function saveSettings(storage, settings) {
  try {
    storage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    return true;
  } catch {
    return false;
  }
}
