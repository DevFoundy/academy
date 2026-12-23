/* The service worker, run in a sandbox with a fake network and fake caches, and the page side of it. */
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import { wantsWorker, referencedFiles, APP_CACHE, SAVED_CACHE, PREFIX } from "../src/services/offline.js";

const SOURCE = fs.readFileSync(new URL("../sw.js", import.meta.url), "utf8");
const ROOT = "https://academy.test/site/";
const PAGES = `${PREFIX}pages-v1`;

function worker({ source = SOURCE } = {}) {
  const stores = new Map();
  const cache = (map) => ({
    match: async (k) => map.get(k.url || k)?.clone(),
    put: async (k, res) => void map.set(k.url || k, res),
    delete: async (k) => map.delete(k.url || k),
    keys: async () => [...map.keys()].map((url) => ({ url })),
  });
  const caches = {
    open: async (n) => cache(stores.get(n) || stores.set(n, new Map()).get(n)),
    keys: async () => [...stores.keys()],
    delete: async (n) => stores.delete(n),
  };
  const files = {};
  const requests = [];
  let online = true;
  const fetch = async (req, init) => {
    const url = req.url || req;
    requests.push({ url, cache: init?.cache });
    if (!online) throw new TypeError("Failed to fetch");
    const f = files[url];
    const res = f?.status ? new Response("oops", { status: f.status }) : f ? new Response(f.body, { headers: { etag: f.etag || `"${f.body}"` } }) : new Response("no", { status: 404 });
    Object.defineProperty(res, "type", { value: "basic" });
    const { clone } = res;
    res.clone = () => Object.defineProperty(clone.call(res), "type", { value: "basic" });
    return res;
  };
  const handlers = {};
  const removed = [];
  const self = { registration: { scope: ROOT, unregister: async () => removed.push(1) }, clients: { claim: async () => {} }, skipWaiting() {}, addEventListener: (type, fn) => (handlers[type] = fn) };
  vm.runInNewContext(source, { self, caches, fetch, Response, URL, Date, Promise, console });
  const send = async (type, data) => {
    const waits = [];
    let answer;
    handlers[type]({ ...data, respondWith: (p) => (answer = Promise.resolve(p)), waitUntil: (p) => waits.push(p) });
    const res = answer && (await answer);
    for (let i = 0; i < waits.length; i++) await waits[i];
    return res;
  };
  return {
    files,
    requests,
    removed,
    names: () => [...stores.keys()],
    urls: (n) => [...(stores.get(n)?.keys() || [])],
    text: async (n, u) => (await cache(stores.get(n)).match(u))?.text(),
    seed: async (n, u, body) => (await caches.open(n)).put(u, new Response(body)),
    setOnline: (v) => (online = v),
    activate: () => send("activate", {}),
    warm: (urls) => send("message", { data: { type: "warm", urls } }),
    /** undefined means the worker left the request to the browser. */
    get: (path, extra = {}) => send("fetch", { request: { url: new URL(path, ROOT).href, method: "GET", mode: "cors", cache: "default", headers: new Headers(), ...extra } }),
  };
}

test("the worker and the page agree on the cache names", () => {
  for (const [name, value] of [["APP", APP_CACHE], ["SAVED", SAVED_CACHE], ["PAGES", PAGES]]) {
    const suffix = SOURCE.match(new RegExp(`const ${name} = \`\\$\\{PREFIX\\}([\\w-]+)\``))[1];
    assert.equal(PREFIX + suffix, value);
  }
  assert.match(SOURCE, new RegExp(`const PREFIX = "${PREFIX}"`));
});

test("online, the network always wins and code is revalidated", async () => {
  const sw = worker();
  sw.files[`${ROOT}src/a.js`] = { body: "one" };
  assert.equal(await (await sw.get("src/a.js")).text(), "one");
  sw.files[`${ROOT}src/a.js`] = { body: "two" };
  assert.equal(await (await sw.get("src/a.js")).text(), "two");
  assert.ok(sw.requests.every((r) => r.cache === "no-cache"));
  sw.setOnline(false);
  assert.equal(await (await sw.get("src/a.js")).text(), "two");
});

test("after a deploy every saved code file is replaced, not only the one that was opened", async () => {
  const sw = worker();
  for (const f of ["a", "b"]) sw.files[`${ROOT}src/${f}.js`] = { body: `${f}1` };
  await sw.get("src/a.js");
  await sw.get("src/b.js");
  for (const f of ["a", "b"]) sw.files[`${ROOT}src/${f}.js`] = { body: `${f}2` };
  await sw.get("src/a.js");
  sw.setOnline(false);
  assert.equal(await (await sw.get("src/b.js")).text(), "b2", "no mix of old and new");
});

test("if a new version can't be fetched whole, the old set stays whole", async () => {
  const sw = worker();
  for (const f of ["a", "b"]) sw.files[`${ROOT}src/${f}.js`] = { body: `${f}1` };
  await sw.get("src/a.js");
  await sw.get("src/b.js");
  sw.files[`${ROOT}src/a.js`] = { body: "a2" };
  sw.files[`${ROOT}src/b.js`] = { status: 503 };
  await sw.get("src/a.js");
  assert.deepEqual([await sw.text(APP_CACHE, `${ROOT}src/a.js`), await sw.text(APP_CACHE, `${ROOT}src/b.js`)], ["a1", "b1"]);
});

test("stale-module recovery's clean reload is passed through untouched", async () => {
  const sw = worker();
  sw.files[`${ROOT}src/a.js`] = { body: "one" };
  await sw.get("src/a.js", { cache: "reload" });
  assert.equal(sw.requests[0].cache, undefined);
});

test("other sites, sign-in, queries, writes and unknown files are never touched", async () => {
  const sw = worker();
  for (const url of ["https://firestore.googleapis.com/x", "https://www.gstatic.com/firebasejs/x.js", "https://academy.test/other/", "https://academy.test/__/auth/handler", `${ROOT}__/auth/handler`, `${ROOT}src/a.js?v=1`, `${ROOT}README.md`, `${ROOT}sw.js`]) assert.equal(await sw.get(url), undefined, url);
  assert.equal(await sw.get("src/a.js", { method: "POST" }), undefined);
  assert.equal(sw.requests.length, 0);
});

test("only good responses are saved, and a server error falls back to the saved copy", async () => {
  const sw = worker();
  assert.equal((await sw.get("src/missing.js")).status, 404);
  sw.files[`${ROOT}src/a.js`] = { status: 500 };
  assert.equal((await sw.get("src/a.js")).status, 500);
  assert.deepEqual(sw.urls(APP_CACHE), []);
  sw.files[`${ROOT}src/a.js`] = { body: "ok" };
  await sw.get("src/a.js");
  sw.files[`${ROOT}src/a.js`] = { status: 502 };
  assert.equal(await (await sw.get("src/a.js")).text(), "ok");
});

test("offline: the app opens at its root; a course page that wasn't saved says so instead of showing the app", async () => {
  const sw = worker();
  sw.files[ROOT] = { body: "app" };
  await sw.get("", { mode: "navigate" });
  sw.setOnline(false);
  assert.equal(await (await sw.get("?from=home", { mode: "navigate" })).text(), "app");
  assert.equal(await (await sw.get("index.html", { mode: "navigate" })).text(), "app");
  const page = await sw.get("course/never-opened/", { mode: "navigate" });
  assert.equal(page.status, 503);
  assert.match(await page.text(), /You're offline/);
  await assert.rejects(sw.get("content/courses/never-opened.js"), /Failed to fetch/, "a module import fails normally, so the app shows its own offline state");
});

test("opened courses are limited to the most recent; courses kept by the learner are not counted", async () => {
  const sw = worker();
  await sw.seed(SAVED_CACHE, `${ROOT}content/courses/kept.js`, "kept");
  sw.files[`${ROOT}content/courses/kept.js`] = { body: "kept, updated" };
  await sw.get("content/courses/kept.js");
  for (let i = 0; i < 45; i++) {
    sw.files[`${ROOT}content/courses/c${i}.js`] = { body: `${i}` };
    await sw.get(`content/courses/c${i}.js`);
  }
  assert.equal(sw.urls(PAGES).length, 40);
  assert.ok(sw.urls(PAGES).includes(`${ROOT}content/courses/c44.js`));
  sw.setOnline(false);
  assert.equal(await (await sw.get("content/courses/kept.js")).text(), "kept, updated");
});

test("files loaded before the worker took over are saved; nothing else is accepted", async () => {
  const sw = worker();
  sw.files[`${ROOT}src/a.js`] = { body: "a" };
  await sw.warm([`${ROOT}src/a.js`, "https://evil.test/x.js", `${ROOT}private.json`]);
  assert.deepEqual(sw.urls(APP_CACHE), [`${ROOT}src/a.js`]);
});

test("activation removes our old caches only; the switch in sw.js removes everything of ours", async () => {
  const sw = worker();
  for (const n of [APP_CACHE, SAVED_CACHE, `${PREFIX}app-v0`, "another-project"]) await sw.seed(n, "x", "x");
  await sw.activate();
  assert.deepEqual(sw.names().sort(), [APP_CACHE, SAVED_CACHE, "another-project"].sort());
  assert.equal(sw.removed.length, 0);

  const off = worker({ source: SOURCE.replace("const ENABLED = true;", "const ENABLED = false;") });
  for (const n of [APP_CACHE, SAVED_CACHE, "another-project"]) await off.seed(n, "x", "x");
  await off.activate();
  assert.deepEqual(off.names(), ["another-project"]);
  assert.equal(off.removed.length, 1);
  assert.equal(await off.get("src/a.js"), undefined, "and it stops answering requests");
});

test("the worker runs on the live site, and on localhost only when asked", () => {
  const at = (href) => wantsWorker(new URL(href));
  assert.equal(at("https://devfoundy.github.io/academy/"), true);
  assert.equal(at("https://devfoundy.github.io/academy/?sw=0"), false);
  assert.equal(at("http://localhost:8391/"), false);
  assert.equal(at("http://localhost:8391/?sw=1"), true);
  assert.equal(at("http://example.com/"), false);
});

test("following references from the app page reaches every module the app imports", () => {
  const dir = new URL("../", import.meta.url);
  const seen = new Set([ROOT]);
  const queue = [ROOT];
  while (queue.length) {
    const url = queue.shift();
    const file = new URL(url === ROOT ? "index.html" : url.slice(ROOT.length), dir);
    assert.ok(fs.existsSync(file), `${url} is referenced but doesn't exist`);
    if (url !== ROOT && !/\.(js|css)$/.test(url)) continue;
    for (const next of referencedFiles(fs.readFileSync(file, "utf8"), url, ROOT)) if (!seen.has(next)) seen.add(next), queue.push(next);
  }
  for (const need of ["src/main.js", "src/views/learn/lesson.js", "src/views/certificate.js", "src/core/sync-engine.js", "assets/css/print.css", "assets/fonts/archivo.woff2"]) assert.ok(seen.has(ROOT + need), need);
  assert.ok(![...seen].some((u) => u.includes("content/courses/")), "but not the courses themselves");
});
