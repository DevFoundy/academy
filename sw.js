/*
 * DevFoundy Academy service worker: what makes opened pages work offline.
 * Registered by src/services/offline.js, which shares the cache names below
 * (tests/account-offline.test.mjs checks that the two files agree).
 *
 * Rules, in order of importance
 *  1. Online learners get the network, always. Code is revalidated with the
 *     server on every load, so a deploy can't leave old and new modules mixed.
 *  2. A saved copy is used only when the network fails.
 *  3. The saved code stays one version. When a file turns out to have changed,
 *     every saved code file is fetched again and they are replaced together.
 *  4. Nothing cross-origin, nothing under /__/ (Firebase's sign-in handler) and
 *     no request with a query string is ever touched.
 *
 * TO SWITCH IT OFF: set ENABLED to false and deploy. Every browser that has this
 * worker then deletes the saved files and removes the worker on its next visit.
 * Don't just delete this file: browsers would keep running the copy they have.
 */
"use strict";

const ENABLED = true;

const PREFIX = "devfoundy-academy-";
const APP = `${PREFIX}app-v1`; // code, styles, fonts, icons, the app page
const PAGES = `${PREFIX}pages-v1`; // course content and course pages that were opened
const SAVED = `${PREFIX}saved-v1`; // courses the learner chose to keep
const MAX_APP = 400;
const MAX_PAGES = 40;
const REFRESH_GAP_MS = 10_000;

const ROOT = self.registration.scope;
const isCode = (url) => url === ROOT || /\.(js|css)$/.test(url);

/** Where a request belongs, or null to leave it to the browser. */
function place(href, navigating = false) {
  const url = new URL(href);
  url.hash = "";
  if (!url.href.startsWith(ROOT)) return null;
  const path = url.href.slice(ROOT.length).split("?")[0];
  // The app is one page: "/", "/index.html" and "/?anything" are all the same document.
  if (path === "" || path === "index.html") return navigating || !url.search ? { cache: APP, key: ROOT } : null;
  if (url.search) return null;
  if (path.startsWith("src/") || path.startsWith("assets/")) return { cache: APP, key: url.href };
  if (path.startsWith("content/") || path.startsWith("course/")) return { cache: PAGES, key: url.href };
  return null;
}

const storable = (res) => !!res && res.status === 200 && res.type === "basic" && !res.redirected && !/no-store/.test(res.headers.get("cache-control") || "");
const version = (res) => (res.headers.get("etag") || res.headers.get("last-modified") || "").replace(/^W\//, "");
const find = async (name, key) => (await caches.open(name)).match(key, { ignoreVary: true });

self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const current = ENABLED ? [APP, PAGES, SAVED] : [];
      const names = await caches.keys();
      await Promise.all(names.filter((n) => n.startsWith(PREFIX) && !current.includes(n)).map((n) => caches.delete(n)));
      if (ENABLED) await self.clients.claim();
      else await self.registration.unregister();
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (!ENABLED || request.method !== "GET" || request.headers.has("range") || request.cache === "only-if-cached") return;
  const navigating = request.mode === "navigate";
  const where = place(request.url, navigating);
  if (where) event.respondWith(networkFirst(event, where, navigating));
});

/** The page sends the files it had already loaded before this worker took over. */
self.addEventListener("message", (event) => {
  if (!ENABLED || event.data?.type !== "warm" || !Array.isArray(event.data.urls)) return;
  event.waitUntil(warm(event.data.urls.slice(0, MAX_APP)));
});

async function networkFirst(event, where, navigating) {
  const { request } = event;
  let response = null;
  let failure = null;
  try {
    // "reload" is stale-module recovery asking for a clean copy: pass it through as it is.
    const revalidate = request.cache === "default" && (isCode(where.key) || where.cache === PAGES);
    response = await fetch(request, revalidate ? { cache: "no-cache" } : undefined);
  } catch (e) {
    failure = e;
  }
  if (response && response.status < 500) {
    if (storable(response)) event.waitUntil(keep(where, response.clone()).catch(() => {}));
    return response;
  }
  const saved = (await find(where.cache, where.key)) || (await find(SAVED, where.key));
  if (saved) return saved;
  if (response) return response;
  if (navigating) return offlinePage();
  throw failure;
}

async function keep({ cache: name, key }, response) {
  if (name === PAGES) {
    const saved = await caches.open(SAVED);
    if (await saved.match(key)) return saved.put(key, response);
    const pages = await caches.open(PAGES);
    await pages.delete(key); // so the most recently opened are last, and the oldest are dropped first
    await pages.put(key, response);
    return trim(pages, MAX_PAGES, () => true);
  }
  const app = await caches.open(APP);
  const old = await app.match(key, { ignoreVary: true });
  if (old && isCode(key) && version(old) !== version(response)) return refresh();
  await app.put(key, response);
  return trim(app, MAX_APP, (url) => !isCode(url));
}

async function trim(cache, max, removable) {
  const keys = await cache.keys();
  const extra = keys.length - max;
  if (extra > 0) await Promise.all(keys.filter((r) => removable(r.url)).slice(0, extra).map((r) => cache.delete(r)));
}

let refreshing = null;
let refreshedAt = 0;
/** A deploy happened: fetch all the saved code again, then swap it in together. */
function refresh() {
  if (!refreshing && Date.now() - refreshedAt < REFRESH_GAP_MS) return Promise.resolve(); // the old set stays whole until next time
  return (refreshing ||= refreshNow().finally(() => {
    refreshing = null;
    refreshedAt = Date.now();
  }));
}
async function refreshNow() {
  const app = await caches.open(APP);
  const fresh = [];
  const gone = [];
  await each((await app.keys()).map((r) => r.url).filter(isCode), async (url) => {
    const res = await fetch(url, { cache: "no-cache" });
    if (res.status === 404) gone.push(url);
    else if (storable(res)) fresh.push([url, res]);
    else throw new Error(`Couldn't refresh ${url}`); // leave the old set as it is
  });
  await Promise.all(fresh.map(([url, res]) => app.put(url, res)));
  await Promise.all(gone.map((url) => app.delete(url)));
  const saved = await caches.open(SAVED);
  await each((await saved.keys()).map((r) => r.url), async (url) => {
    const res = await fetch(url, { cache: "no-cache" }).catch(() => null);
    if (storable(res)) await saved.put(url, res);
  });
}

async function warm(urls) {
  await each(urls, async (href) => {
    const where = place(href);
    if (!where || (await find(where.cache, where.key))) return;
    // Loaded moments ago, so this normally comes from the browser's own cache.
    const res = await fetch(where.key, { cache: "force-cache" }).catch(() => null);
    if (storable(res)) await (await caches.open(where.cache)).put(where.key, res).catch(() => {});
  });
}

/** Run `fn` over a list, six at a time. */
async function each(list, fn) {
  const queue = [...list];
  await Promise.all(Array.from({ length: 6 }, async () => {
    while (queue.length) await fn(queue.shift());
  }));
}

function offlinePage() {
  const html = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>You're offline — DevFoundy Academy</title>
<style>:root{color-scheme:light dark}body{margin:0;min-height:100vh;display:grid;place-items:center;font:17px/1.6 system-ui,sans-serif;background:light-dark(#f7f6f4,#161419);color:light-dark(#1d1a1f,#f7f2e4)}main{max-width:34rem;padding:2rem}h1{font-size:2rem;line-height:1.1}a{display:inline-block;padding:.7rem 1.2rem;border-radius:99px;background:#fb633e;color:#1d1a1f;font-weight:650;text-decoration:none}</style>
<main><h1>You're offline</h1><p>This page hasn't been opened on this device before, so there's no saved copy. Lessons you've already opened still work in the Academy.</p><p><a href="${ROOT}">Open the Academy</a></p></main></html>`;
  return new Response(html, { status: 503, headers: { "content-type": "text/html; charset=utf-8" } });
}
