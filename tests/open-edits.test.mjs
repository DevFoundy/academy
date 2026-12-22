/*
 * Work open on screen when newer data arrives, and merging of lab work.
 * Pure parts only; the pages themselves need a browser.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { openNote, trackEdits, OTHER_COPY } from "../src/core/open-edits.js";
import { mergeStates, mergeVersions, sameState, MAX_VERSIONS } from "../src/core/state.js";
import { createStore, accountKey, STORAGE_KEY } from "../src/core/store.js";
import { createSyncEngine } from "../src/core/sync-engine.js";

const memoryStorage = () => {
  const data = {};
  return { getItem: (k) => data[k] ?? null, setItem: (k, v) => (data[k] = String(v)), removeItem: (k) => delete data[k] };
};
const tick = async () => {
  for (let i = 0; i < 8; i++) await new Promise((r) => setImmediate(r));
};

/** A lesson page opened on an old local copy, with `cloudNote` already in the account. */
function openPage({ local, cloudNote }) {
  const storage = memoryStorage();
  const store = createStore(storage);
  store.useBucket(accountKey("ana"));
  if (local) store.update((d) => (d.notes["c/l"] = local));
  const cloud = { doc: { rev: 3, state: { version: 2, notes: { "c/l": cloudNote } } }, push: null };
  const backend = {
    async transact(_uid, fn) {
      const next = fn(structuredClone(cloud.doc));
      if (!next) return { ...structuredClone(cloud.doc), wrote: false };
      cloud.doc = { rev: cloud.doc.rev + 1, state: structuredClone(next.state) };
      queueMicrotask(() => cloud.push?.(structuredClone(cloud.doc)));
      return { ...structuredClone(cloud.doc), wrote: true };
    },
    subscribe: (_uid, onDoc) => ((cloud.push = onDoc), () => (cloud.push = null)),
    async remove() {},
  };
  const engine = createSyncEngine({ store, backend, storage, setTimer: () => 0, clearTimer() {} });
  const view = store.forView();
  const field = { value: view.getNote("c", "l") };
  const page = openNote({ read: () => view.get().notes["c/l"], write: (t, after) => view.setNote("c", "l", t, after) }, field);
  view.onIncoming((s, how) => page.incoming(s.notes["c/l"], how));
  const fromPhone = (text, at = Date.now() + 5) => {
    cloud.doc = { rev: cloud.doc.rev + 1, state: { ...structuredClone(cloud.doc.state), notes: { "c/l": { text, updatedAt: at } } } };
    cloud.push(structuredClone(cloud.doc));
  };
  return { store, engine, field, page, cloud, fromPhone, cloudText: () => cloud.doc.state.notes["c/l"].text };
}

/* ------------------------------------------------------------------- notes */
test("open page, nothing typed: shows the newer note, so typing adds to it", async () => {
  const p = openPage({ cloudNote: { text: "long note from phone", updatedAt: 1000 } });
  await p.engine.start("ana");
  assert.equal(p.field.value, "long note from phone");
  p.field.value += "!";
  p.page.save();
  await p.engine.flush();
  assert.equal(p.cloudText(), "long note from phone!");
});

test("open page, typed and saved before sign-in was confirmed: both texts are kept", async () => {
  const p = openPage({ local: { text: "old", updatedAt: 500 }, cloudNote: { text: "long note from phone", updatedAt: 1000 } });
  p.field.value = "typed here";
  p.page.save();
  await p.engine.start("ana");
  await tick();
  const both = `typed here\n\n${OTHER_COPY}\nlong note from phone`;
  assert.equal(p.field.value, both);
  assert.equal(p.cloudText(), both);
  assert.equal(p.store.getNote("c", "l"), both);
});

test("open page, typing not saved yet: both texts are kept, even if the other device's clock is ahead", async () => {
  const p = openPage({ cloudNote: { text: "phone", updatedAt: Date.now() + 3_600_000 } });
  p.field.value = "half-typed";
  await p.engine.start("ana");
  await tick();
  assert.ok(p.cloudText().includes("half-typed") && p.cloudText().includes("phone"));
});

test("open page, already synced: a later edit elsewhere is followed, not duplicated", async () => {
  const p = openPage({ cloudNote: { text: "one", updatedAt: 1000 } });
  await p.engine.start("ana");
  p.field.value = "one two";
  p.page.save();
  await p.engine.flush();
  await tick();
  p.fromPhone("rewritten on phone");
  assert.equal(p.field.value, "rewritten on phone");
  assert.equal(p.page.save(), false, "nothing left to write back");
});

test("open page: repeated edits elsewhere replace the kept copy instead of piling up", () => {
  let note = { text: "", updatedAt: 0 };
  let clock = 100;
  const field = { value: "" };
  const page = openNote({ read: () => note, write: (text) => (note = { text, updatedAt: ++clock }) }, field);
  field.value = "mine";
  page.save();
  page.incoming({ text: "abc", updatedAt: 50 });
  page.incoming({ text: "abX", updatedAt: 60 });
  assert.equal(field.value, `mine\n\n${OTHER_COPY}\nabX`);
  page.incoming(null);
  page.incoming({ text: 7, updatedAt: 70 });
  assert.equal(field.value, `mine\n\n${OTHER_COPY}\nabX`);
});

test("trackEdits: older and already seen copies are ignored; another tab's copy is followed", () => {
  const t = trackEdits(10);
  assert.equal(t.judge(10), "ignore");
  t.saved(20);
  assert.equal(t.judge(30, { shared: true }), "take");
  assert.equal(t.judge(30), "ignore");
  assert.equal(t.judge(25), "ignore");
  t.saved(40);
  assert.equal(t.judge(50), "conflict");
});

test("a page's handle stops hearing about data once the learner has changed", () => {
  const store = createStore(memoryStorage());
  let heard = 0;
  store.forView().onIncoming(() => heard++);
  store.announceIncoming({});
  store.useBucket(accountKey("ana"));
  store.announceIncoming({});
  assert.equal(heard, 1);
});

/* -------------------------------------------------------------------- labs */
const v = (objective, at, evaluation) => ({ parts: { objective }, at, ...(evaluation && { evaluation }) });
const labs = (l) => ({ labs: l });

test("labs: versions, finished work and drafts from both sides survive a merge", () => {
  const a = labs({
    prompt: { current: { objective: "old" }, versions: [v("a", 1), v("b", 2)], updatedAt: 10 },
    sql: { solved: { q1: true, q2: true }, updatedAt: 10 },
    debug: { fixed: { x: true }, updatedAt: 10 },
    codeGuided: { passed: { g1: true }, updatedAt: 10 },
    code: { lang: "python", drafts: { python: "py-new", javascript: "js-old" }, draftAt: { python: 9, javascript: 1 }, updatedAt: 10 },
  });
  const b = labs({
    prompt: { current: { objective: "new" }, versions: [v("b", 2, { avg: 4, at: 5 }), v("c", 3)], updatedAt: 20 },
    sql: { solved: { q3: true }, updatedAt: 20 },
    debug: { fixed: { y: true }, updatedAt: 20 },
    codeGuided: { passed: { g2: true }, updatedAt: 20 },
    code: { lang: "javascript", drafts: { python: "py-old", javascript: "js-new" }, draftAt: { python: 2, javascript: 20 }, updatedAt: 20 },
  });
  const m = mergeStates(a, b);
  assert.deepEqual(m.labs.prompt.versions, [v("a", 1), v("b", 2, { avg: 4, at: 5 }), v("c", 3)]);
  assert.equal(m.labs.prompt.current.objective, "new");
  assert.deepEqual(Object.keys(m.labs.sql.solved).sort(), ["q1", "q2", "q3"]);
  assert.deepEqual(m.labs.debug.fixed, { x: true, y: true });
  assert.deepEqual(m.labs.codeGuided.passed, { g1: true, g2: true });
  assert.deepEqual(m.labs.code.drafts, { python: "py-new", javascript: "js-new" });
  assert.ok(sameState(m, mergeStates(b, a)), "commutative");
  assert.ok(sameState(m, mergeStates(m, a)) && sameState(m, mergeStates(m, b)) && sameState(m, mergeStates(m, m)), "idempotent");
});

test("labs: the newest versions are kept, and one dropped by the limit doesn't come back", () => {
  const all = Array.from({ length: MAX_VERSIONS + 5 }, (_, i) => v(`v${i}`, i + 1));
  const kept = mergeVersions(all.slice(0, 15), all.slice(10));
  assert.equal(kept.length, MAX_VERSIONS);
  assert.equal(kept[0].parts.objective, "v5");
  assert.deepEqual(mergeVersions(kept, all.slice(0, 5)), kept);
});

test("labs: old and malformed saves merge without throwing, in either order", () => {
  const good = { versions: [v("a", 1)], solved: { q1: true }, drafts: { python: "x" }, updatedAt: 5 };
  for (const bad of [null, 7, "x", [], {}, { versions: "no", solved: [1], drafts: 3 }, { versions: [null, 1, {}, { parts: "x" }, { parts: { objective: "z" } }], updatedAt: "soon" }]) {
    const ab = mergeStates(labs({ prompt: good }), labs({ prompt: bad }));
    assert.ok(sameState(ab, mergeStates(labs({ prompt: bad }), labs({ prompt: good }))));
    assert.ok(sameState(ab, mergeStates(ab, ab)));
    assert.ok(ab.labs.prompt.versions.some((x) => x.parts.objective === "a") && ab.labs.prompt.solved.q1);
    assert.equal(ab.labs.prompt.drafts.python, "x");
  }
});

/* ---------------------------------------------------------------- sign-out */
test("overlapping stops keep unsynced work on the device", async () => {
  const storage = memoryStorage();
  const store = createStore(storage);
  let offline = false;
  const backend = {
    async transact(_uid, fn) {
      await tick();
      if (offline) throw Object.assign(new Error("offline"), { code: "unavailable" });
      return { rev: 1, state: fn(null)?.state || {}, wrote: true };
    },
    subscribe: () => () => {},
  };
  const engine = createSyncEngine({ store, backend, storage, setTimer: () => 0, clearTimer() {} });
  await engine.start("ana");
  offline = true;
  store.setLessonComplete("c", "unsynced");
  const results = await Promise.all([engine.stop({ clearCache: true }), engine.stop({ clearCache: true })]);
  assert.deepEqual(results, [{ unsynced: true }, { unsynced: true }]);
  assert.ok(JSON.parse(storage.getItem(accountKey("ana"))).courses.c.lessons.unsynced);
  assert.equal(store.key(), STORAGE_KEY);
});
