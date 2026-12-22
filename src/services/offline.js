/*
 * Offline copies. Registers sw.js and lets a learner keep a course on this
 * device. What the worker does, and how to switch it off, is explained in sw.js.
 *
 *   ?sw=1  turn it on at localhost (it is off there, so development and tests
 *          always see the files on disk)
 *   ?sw=0  remove the worker and every saved file from this browser
 */
import { isSlug } from "../core/schema.js";

/** Shared with sw.js. */
export const PREFIX = "devfoundy-academy-";
export const APP_CACHE = `${PREFIX}app-v1`;
export const SAVED_CACHE = `${PREFIX}saved-v1`;

const BASE = new URL("../../", import.meta.url).href;
const WORKER = new URL("sw.js", BASE).href;
const courseUrl = (id) => new URL(`content/courses/${id}.js`, BASE).href;

const listeners = new Set();
let status = "unavailable"; // unavailable | starting | ready
const setStatus = (next) => {
  if (next === status) return;
  status = next;
  listeners.forEach((fn) => fn(status));
};
export const offlineStatus = () => status;
/** Called when offline copies become available, or a saved course is added or removed. */
export const onOfflineChange = (fn) => (listeners.add(fn), () => listeners.delete(fn));
const announce = () => listeners.forEach((fn) => fn(status));

/** Should this page run the worker? Pure, for tests. */
export function wantsWorker({ protocol, hostname, search }) {
  const flag = new URLSearchParams(search).get("sw");
  if (flag === "0") return false;
  if (/^(localhost|127\.0\.0\.1|\[::1\])$|\.localhost$/.test(hostname)) return flag === "1";
  return protocol === "https:";
}

const supported = () => typeof navigator !== "undefined" && "serviceWorker" in navigator && "caches" in globalThis;

/** Call once at start-up. Does its work after the page has loaded, and never throws. */
export function startOffline() {
  if (!supported()) return;
  if (!wantsWorker(location)) return void stopOffline().catch(() => {});
  setStatus("starting");
  const begin = async () => {
    try {
      const registration = await navigator.serviceWorker.register(WORKER, { scope: BASE, updateViaCache: "none" });
      const { active } = await navigator.serviceWorker.ready;
      // "ready" can come before the worker sees this page's requests.
      if (!navigator.serviceWorker.controller) await new Promise((resolve) => (navigator.serviceWorker.addEventListener("controllerchange", resolve, { once: true }), setTimeout(resolve, 5000)));
      // Everything loaded before the worker took over. From here it sees requests itself.
      const warm = () => {
        const loaded = performance.getEntriesByType("resource").map((e) => e.name);
        (active || registration.active)?.postMessage({ type: "warm", urls: [BASE, ...new Set(loaded.filter((u) => u.startsWith(BASE)))] });
      };
      warm();
      setTimeout(warm, 10_000); // files that were still on their way then aren't listed until they arrive
      setStatus("ready");
    } catch (e) {
      console.warn("Offline copies aren't available:", e);
      setStatus("unavailable");
    }
  };
  if (document.readyState === "complete") begin();
  else addEventListener("load", begin, { once: true });
}

/** Remove our worker (and nobody else's) from this browser, with its files. */
export async function stopOffline() {
  const registration = await navigator.serviceWorker.getRegistration(BASE);
  const script = (registration?.active || registration?.waiting || registration?.installing)?.scriptURL;
  if (script === WORKER) await registration.unregister();
  await clearOffline();
}

export async function clearOffline() {
  if (!supported()) return;
  const names = await caches.keys();
  await Promise.all(names.filter((n) => n.startsWith(PREFIX)).map((n) => caches.delete(n)));
  announce();
}

/* ---------------------------------------------------------- saved courses */

export async function savedCourses() {
  if (!supported() || !(await caches.has(SAVED_CACHE))) return [];
  const keys = await (await caches.open(SAVED_CACHE)).keys();
  return keys.map((r) => r.url.match(/content\/courses\/([a-z0-9-]+)\.js$/)?.[1]).filter(Boolean);
}
export const isCourseSaved = async (id) => (await savedCourses()).includes(id);

/**
 * Keep a course on this device, with all the code its lessons need. The course
 * file goes in last, so a course that shows as saved is complete.
 */
export async function saveCourse(id) {
  if (!isSlug(id)) throw new Error("Unknown course");
  if (status !== "ready") throw new Error("This browser can't keep courses offline.");
  if (navigator.onLine === false) throw new Error("You're offline. Reconnect to save this course.");
  const course = await fetch(courseUrl(id), { cache: "no-cache" }).catch(() => null);
  if (!course?.ok) throw new Error("The course didn't download. Check your connection and try again.");
  try {
    await saveApp();
    await (await caches.open(SAVED_CACHE)).put(courseUrl(id), course);
  } catch (e) {
    throw new Error(e?.name === "QuotaExceededError" ? "This device is out of space for saved courses. Remove one and try again." : "The course didn't finish saving. Check your connection and try again.");
  }
  announce();
}

export async function removeCourse(id) {
  if (!supported()) return;
  await (await caches.open(SAVED_CACHE)).delete(courseUrl(id));
  announce();
}

/**
 * Files of ours that a source file mentions: paths relative to it, and "src/…"
 * or "assets/…" from the site root. Following these from the app page finds the
 * whole app, so there is no list of files to keep up to date. Pure, for tests.
 */
export function referencedFiles(text, url, base) {
  const found = new Set();
  const add = (path, from) => {
    const target = new URL(path, from).href;
    if (target.startsWith(`${base}src/`) || target.startsWith(`${base}assets/`)) found.add(target);
  };
  const ext = "(?:js|css|svg|png|webp|woff2)";
  for (const [, path] of text.matchAll(new RegExp(`["'(](\\.{1,2}/[\\w./-]+\\.${ext})["')]`, "g"))) add(path, url);
  for (const [, path] of text.matchAll(new RegExp(`["'(]((?:src|assets)/[\\w./-]+\\.${ext})["')]`, "g"))) add(path, base);
  return [...found];
}

async function saveApp() {
  const app = await caches.open(APP_CACHE);
  const seen = new Set([BASE]);
  const queue = [BASE];
  const visit = async (url) => {
    let res = await app.match(url, { ignoreVary: true });
    if (!res) {
      res = await fetch(url);
      if (res.status === 404) return; // a path in some example text, not a real file
      if (!res.ok) throw new Error(`${res.status} for ${url}`);
      await app.put(url, res.clone());
    }
    if (url !== BASE && !/\.(js|css)$/.test(url)) return;
    for (const next of referencedFiles(await res.text(), url, BASE)) {
      if (!seen.has(next)) {
        seen.add(next);
        queue.push(next);
      }
    }
  };
  // Breadth first, eight at a time.
  while (queue.length) await Promise.all(queue.splice(0, 8).map(visit));
}
