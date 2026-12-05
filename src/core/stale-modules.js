/*
 * Recovery from a mixed-version module cache after a deploy.
 *
 * GitHub Pages serves every file with `cache-control: max-age=600`, and each
 * file expires on its own. Right after a deploy, a browser can load a fresh
 * module (say components/questions.js) next to a still-cached old one
 * (core/scoring.js). If the fresh module imports an export the old one lacks,
 * linking fails with a SyntaxError and the page cannot load until the stale
 * file expires. A plain reload does not help: browsers only revalidate the
 * main document, so the stale file is served from cache again.
 *
 * Recovery: re-download every same-origin script this page has loaded with
 * `cache: "reload"` (which overwrites the HTTP cache entry), then reload once.
 * A sessionStorage timestamp stops reload loops when the error is a real bug.
 *
 * This file deliberately has no imports and no top-level browser globals:
 * it is loaded by index.html's inline boot guard and by src/main.js, and it
 * must link even when every other module in the cache is stale. Keep its
 * exports backward compatible.
 */

export const GUARD_KEY = "devfoundy-academy:stale-module-reload";
export const GUARD_WINDOW_MS = 60_000;
const REFETCH_TIMEOUT_MS = 8_000;

/* Module-link failures, as worded by each engine. */
const LINK_ERROR_PATTERNS = [
  /does not provide an export named/i, // Chromium
  /doesn't provide an export named/i, // older Firefox
  /import not found/i, // Firefox
  /importing binding name .* is not found/i, // Safari
  /ambiguous indirect export/i, // Firefox (conflicting star exports)
  /conflicting star exports/i, // Chromium
];

/** True when `err` is a module-link error that a stale cached module can cause. */
export function isStaleModuleError(err) {
  return Boolean(err) && err.name === "SyntaxError" && LINK_ERROR_PATTERNS.some((p) => p.test(String(err.message)));
}

/** False when a recovery reload already happened within the guard window. */
export function shouldAttempt(lastAttempt, now, windowMs = GUARD_WINDOW_MS) {
  const elapsed = now - Number(lastAttempt);
  return !(Number(lastAttempt) > 0 && elapsed >= 0 && elapsed < windowMs);
}

/** Deduplicated same-origin `.js` URLs under `base` from Resource Timing entries. */
export function appScriptUrls(entries, base) {
  const root = new URL(base);
  const urls = new Set();
  for (const entry of entries || []) {
    let url;
    try {
      url = new URL(entry.name);
    } catch {
      continue;
    }
    if (url.origin !== root.origin || !url.pathname.startsWith(root.pathname) || !url.pathname.endsWith(".js")) continue;
    url.hash = "";
    urls.add(url.href);
  }
  return [...urls];
}

/* The app root (this file lives in src/core/). Works under a Pages project subpath. */
const APP_BASE = new URL("../../", import.meta.url).href;

/**
 * Refresh cached app scripts and reload the page once.
 * Resolves true if a reload was started, false if the guard (or blocked
 * storage) prevented it — in which case the caller should show its error UI.
 */
export async function recoverFromStaleModules({
  storage,
  entries,
  fetchFn = globalThis.fetch,
  reload = () => globalThis.location.reload(),
  now = Date.now(),
  base = APP_BASE,
  timeoutMs = REFETCH_TIMEOUT_MS,
} = {}) {
  try {
    const store = storage ?? globalThis.sessionStorage;
    if (!shouldAttempt(store.getItem(GUARD_KEY), now)) return false;
    store.setItem(GUARD_KEY, String(now));
  } catch {
    return false; // Without a working guard a reload could loop forever.
  }

  const urls = appScriptUrls(entries ?? globalThis.performance?.getEntriesByType?.("resource"), base);
  let timer;
  await Promise.race([
    Promise.allSettled(urls.map((url) => fetchFn(url, { cache: "reload" }))),
    new Promise((resolve) => (timer = setTimeout(resolve, timeoutMs))),
  ]);
  clearTimeout(timer);
  reload();
  return true;
}
