// Local-only telemetry: minimal entries, stored on this device, viewable and clearable by the player.
// `storage` is any object with getItem/setItem/removeItem (localStorage in the browser, a Map wrapper in tests).
export const TELEMETRY_KEY = "lantern-drift-telemetry-v1";
export const MAX_ENTRIES = 500;
const ALLOWED_TYPES = new Set(["arena:start", "arena:won", "arena:lost", "wisp:touched", "spark:gathered", "lantern:pulse", "lantern:dash", "settings:changed"]);

export function createTelemetry(storage, { enabled = true } = {}) {
  let entries = load();
  let on = enabled;
  function load() {
    try {
      const raw = storage.getItem(TELEMETRY_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.filter((e) => e && ALLOWED_TYPES.has(e.type)) : [];
    } catch {
      return [];
    }
  }
  function save() {
    try {
      storage.setItem(TELEMETRY_KEY, JSON.stringify(entries));
    } catch {
      /* storage full or blocked: telemetry is optional, gameplay continues */
    }
  }
  return {
    get enabled() { return on; },
    setEnabled(v) { on = !!v; },
    record(type, data = {}) {
      if (!on || !ALLOWED_TYPES.has(type)) return false;
      // Only numbers and short ids are kept: no names, no free text.
      const entry = { type, step: data.step | 0, arena: String(data.arena || "").slice(0, 32) };
      if (Number.isFinite(data.light)) entry.light = Math.round(data.light);
      if (typeof data.detail === "string") entry.detail = data.detail.slice(0, 40);
      entries.push(entry);
      if (entries.length > MAX_ENTRIES) entries = entries.slice(-MAX_ENTRIES);
      save();
      return true;
    },
    list() { return entries.slice(); },
    clear() {
      entries = [];
      try { storage.removeItem(TELEMETRY_KEY); } catch { /* ignore */ }
    },
    summary() {
      const counts = {};
      for (const e of entries) counts[e.type] = (counts[e.type] || 0) + 1;
      return counts;
    },
  };
}

export function memoryStorage() {
  const m = new Map();
  return {
    getItem: (k) => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => m.set(k, String(v)),
    removeItem: (k) => m.delete(k),
  };
}
