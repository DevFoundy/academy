// Settings and best times, persisted through an injectable Storage-like object.
export const SAVE_KEY = "tilt-labyrinth:v1";

export const DEFAULT_SETTINGS = { reducedMotion: false, sensitivity: 1, invertY: false, shadows: true };

export function loadSave(storage) {
  let data = null;
  try {
    data = JSON.parse(storage?.getItem(SAVE_KEY) ?? "null");
  } catch {
    data = null; // corrupted: start fresh
  }
  if (!data || typeof data !== "object") data = {};
  const settings = { ...DEFAULT_SETTINGS };
  const s = data.settings && typeof data.settings === "object" ? data.settings : {};
  if (typeof s.reducedMotion === "boolean") settings.reducedMotion = s.reducedMotion;
  if (typeof s.invertY === "boolean") settings.invertY = s.invertY;
  if (typeof s.shadows === "boolean") settings.shadows = s.shadows;
  if (typeof s.sensitivity === "number" && s.sensitivity >= 0.4 && s.sensitivity <= 1.6) settings.sensitivity = s.sensitivity;
  const best = {};
  if (data.best && typeof data.best === "object") {
    for (const [id, t] of Object.entries(data.best)) if (typeof t === "number" && t > 0 && Number.isFinite(t)) best[id] = t;
  }
  return { settings, best, hasSavedMotion: typeof s.reducedMotion === "boolean" };
}

export function writeSave(storage, { settings, best }) {
  try {
    storage?.setItem(SAVE_KEY, JSON.stringify({ settings, best }));
    return true;
  } catch {
    return false; // private mode or quota: the game still works without saving
  }
}

/** Returns the new best and whether the time beat it. */
export function recordBest(best, levelId, seconds) {
  const prev = best[levelId];
  if (prev === undefined || seconds < prev) return { best: { ...best, [levelId]: seconds }, improved: true };
  return { best, improved: false };
}

export function formatTime(seconds) {
  const tenths = Math.floor(seconds * 10 + 1e-6);
  const m = Math.floor(tenths / 600);
  const s = Math.floor((tenths % 600) / 10);
  const t = tenths % 10;
  return `${m}:${String(s).padStart(2, "0")}.${t}`;
}
