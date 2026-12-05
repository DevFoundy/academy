import { test } from "node:test";
import assert from "node:assert/strict";
import { isStaleModuleError, shouldAttempt, appScriptUrls, recoverFromStaleModules, GUARD_KEY, GUARD_WINDOW_MS } from "../src/core/stale-modules.js";

const syntax = (message) => new SyntaxError(message);

test("isStaleModuleError matches module-link errors from each engine", () => {
  // Chromium (the 2026-12-05 production error after PR #7)
  assert.ok(isStaleModuleError(syntax("The requested module '../core/scoring.js' does not provide an export named 'optionOrder'")));
  // Firefox
  assert.ok(isStaleModuleError(syntax("import not found: optionOrder")));
  assert.ok(isStaleModuleError(syntax("The requested module '../core/scoring.js' doesn't provide an export named: 'optionOrder'")));
  assert.ok(isStaleModuleError(syntax("ambiguous indirect export: optionOrder")));
  // Safari
  assert.ok(isStaleModuleError(syntax("Importing binding name 'optionOrder' is not found.")));
  // Chromium star-export conflict
  assert.ok(isStaleModuleError(syntax("The requested module './a.js' contains conflicting star exports for name 'x'")));
});

test("isStaleModuleError ignores unrelated errors", () => {
  assert.equal(isStaleModuleError(syntax("Unexpected token '<', \"<!doctype \"... is not valid JSON")), false); // JSON.parse
  assert.equal(isStaleModuleError(syntax("JSON.parse: unexpected character at line 1 column 1")), false);
  assert.equal(isStaleModuleError(new TypeError("Failed to fetch dynamically imported module: https://x/src/views/learn.js")), false); // offline
  assert.equal(isStaleModuleError(new TypeError("does not provide an export named 'x'")), false); // wrong error type
  assert.equal(isStaleModuleError(new Error("boom")), false);
  assert.equal(isStaleModuleError(null), false);
  assert.equal(isStaleModuleError(undefined), false);
});

test("shouldAttempt allows one reload per guard window", () => {
  const now = 1_000_000_000;
  assert.equal(shouldAttempt(null, now), true); // never tried
  assert.equal(shouldAttempt("", now), true);
  assert.equal(shouldAttempt("garbage", now), true);
  assert.equal(shouldAttempt(String(now - 5_000), now), false); // just tried
  assert.equal(shouldAttempt(String(now - GUARD_WINDOW_MS + 1), now), false);
  assert.equal(shouldAttempt(String(now - GUARD_WINDOW_MS), now), true); // window passed
  assert.equal(shouldAttempt(String(now + 60_000), now), true); // clock moved backwards
});

test("appScriptUrls keeps deduplicated same-origin scripts under the app root", () => {
  const base = "https://devfoundy.github.io/academy/";
  const entries = [
    { name: "https://devfoundy.github.io/academy/src/main.js" },
    { name: "https://devfoundy.github.io/academy/src/core/scoring.js" },
    { name: "https://devfoundy.github.io/academy/src/core/scoring.js#x" }, // duplicate
    { name: "https://devfoundy.github.io/academy/content/courses/sql-fundamentals.js" },
    { name: "https://devfoundy.github.io/academy/assets/css/base.css" }, // not a script
    { name: "https://devfoundy.github.io/other-site/app.js" }, // outside the app root
    { name: "https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js" }, // cross-origin
    { name: "not a url" },
  ];
  assert.deepEqual(appScriptUrls(entries, base), [
    "https://devfoundy.github.io/academy/src/main.js",
    "https://devfoundy.github.io/academy/src/core/scoring.js",
    "https://devfoundy.github.io/academy/content/courses/sql-fundamentals.js",
  ]);
  assert.deepEqual(appScriptUrls(undefined, base), []);
});

function fakeStorage(initial = {}) {
  const data = { ...initial };
  return { data, getItem: (k) => (k in data ? data[k] : null), setItem: (k, v) => (data[k] = String(v)) };
}

function harness(overrides = {}) {
  const calls = { fetches: [], reloads: 0 };
  const opts = {
    storage: fakeStorage(),
    entries: [{ name: "https://x.test/app/src/main.js" }, { name: "https://x.test/app/src/core/scoring.js" }, { name: "https://x.test/app/assets/css/base.css" }, { name: "https://cdn.test/lib.js" }],
    fetchFn: async (url, init) => calls.fetches.push([url, init]),
    reload: () => calls.reloads++,
    now: 5_000_000,
    base: "https://x.test/app/",
    ...overrides,
  };
  return { calls, opts };
}

test("recoverFromStaleModules refetches app scripts with cache: reload, then reloads once", async () => {
  const { calls, opts } = harness();
  assert.equal(await recoverFromStaleModules(opts), true);
  assert.deepEqual(calls.fetches, [
    ["https://x.test/app/src/main.js", { cache: "reload" }],
    ["https://x.test/app/src/core/scoring.js", { cache: "reload" }],
  ]);
  assert.equal(calls.reloads, 1);
  assert.equal(opts.storage.data[GUARD_KEY], "5000000");
});

test("recoverFromStaleModules does not reload again inside the guard window", async () => {
  const { calls, opts } = harness({ storage: fakeStorage({ [GUARD_KEY]: "4990000" }) });
  assert.equal(await recoverFromStaleModules(opts), false);
  assert.equal(calls.reloads, 0);
  assert.equal(calls.fetches.length, 0);
});

test("recoverFromStaleModules never reloads when storage is blocked", async () => {
  const blocked = {
    getItem() {
      throw new Error("SecurityError");
    },
    setItem() {
      throw new Error("SecurityError");
    },
  };
  const readOnly = { getItem: () => null, setItem: () => { throw new Error("QuotaExceededError"); } };
  for (const storage of [blocked, readOnly]) {
    const { calls, opts } = harness({ storage });
    assert.equal(await recoverFromStaleModules(opts), false);
    assert.equal(calls.reloads, 0);
  }
});

test("recoverFromStaleModules still reloads when refetches fail or hang", async () => {
  const failing = harness({ fetchFn: async () => { throw new TypeError("network"); } });
  assert.equal(await recoverFromStaleModules(failing.opts), true);
  assert.equal(failing.calls.reloads, 1);

  const hanging = harness({ fetchFn: () => new Promise(() => {}), timeoutMs: 20 });
  assert.equal(await recoverFromStaleModules(hanging.opts), true);
  assert.equal(hanging.calls.reloads, 1);
});

test("main.js and index.html wire up stale-module recovery", async () => {
  const { readFile } = await import("node:fs/promises");
  const main = await readFile(new URL("../src/main.js", import.meta.url), "utf8");
  assert.match(main, /from "\.\/core\/stale-modules\.js"/);
  assert.match(main, /isStaleModuleError\(err\)/);
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
  assert.match(html, /import\("\.\/src\/core\/stale-modules\.js"\)/);
  assert.ok(html.indexOf("stale-modules.js") < html.indexOf('src="src/main.js"'), "boot guard must be registered before main.js loads");
});
