/*
 * Unfinished practice: answers in an open assessment and code in an exercise.
 * Kept in sessionStorage, so it survives a reload or a wrong turn, stays in
 * this tab, is never synced, and is gone when the tab is closed. It isn't
 * progress: nothing here counts until the learner submits or runs it.
 */
const PREFIX = "devfoundy-academy:practice:";

function defaultStorage() {
  try {
    return globalThis.sessionStorage ?? null;
  } catch {
    return null; // storage is blocked; practice still works, without drafts
  }
}

/**
 * One draft. `owner` keeps two people on a shared computer apart. Work begun
 * before signing in is still found afterwards.
 */
export function draft(name, { owner = null, storage = defaultStorage() } = {}) {
  const guestKey = `${PREFIX}${name}`;
  const key = owner ? `${PREFIX}${owner}:${name}` : guestKey;
  const attempt = (fn) => {
    try {
      return fn();
    } catch {
      return null;
    }
  };
  return {
    read: () => attempt(() => JSON.parse(storage.getItem(key) ?? storage.getItem(guestKey))),
    write: (value) => attempt(() => storage.setItem(key, JSON.stringify(value))),
    clear: () => attempt(() => [key, guestKey].forEach((k) => storage.removeItem(k))),
  };
}
