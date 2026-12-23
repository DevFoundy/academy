/*
 * Account sync: multi-device, offline, conflicts, migration, account switching.
 * Uses an in-memory Firestore stand-in shared by several simulated "devices"
 * (each with its own localStorage and store), driving core/sync-engine.js.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { createStore, STORAGE_KEY, accountKey } from "../src/core/store.js";
import { createSyncEngine, dirtyKey, syncedAtKey, hasNestedArray, byteLength } from "../src/core/sync-engine.js";
import { mergeStates, emptyState, sameState, normalizeState, canonicalJSON } from "../src/core/state.js";

const memoryStorage = () => {
  const data = {};
  return { getItem: (k) => (k in data ? data[k] : null), setItem: (k, v) => (data[k] = String(v)), removeItem: (k) => delete data[k], data };
};

/** Fake Firestore: users/{uid} docs with optimistic-concurrency transactions and listeners. */
function fakeCloud() {
  const docs = new Map();
  const subs = new Map();
  let offline = new Set();
  let writes = 0;
  const notify = (uid) => (subs.get(uid) || new Set()).forEach((s) => !offline.has(s.device) && s.onDoc(docs.has(uid) ? structuredClone(docs.get(uid)) : null, { pending: false }));
  return {
    docs,
    writes: () => writes,
    setOffline(device, on) {
      on ? offline.add(device) : offline.delete(device);
    },
    backendFor(device, { beforeCommit } = {}) {
      return {
        async transact(uid, fn) {
          if (offline.has(device)) throw Object.assign(new Error("offline"), { code: "unavailable" });
          // Firestore retries the transaction when the doc changed underneath it.
          for (let attempt = 0; attempt < 5; attempt++) {
            const before = docs.get(uid);
            const remote = before ? structuredClone(before) : null;
            const next = fn(remote);
            if (beforeCommit) await beforeCommit();
            if (docs.get(uid) !== before) continue; // conflict → retry
            if (!next) return { rev: remote?.rev || 0, state: remote?.state || {}, wrote: false };
            // Enforce real Firestore limits so the engine can't pass tests that production would reject.
            if (hasNestedArray(next.state)) throw Object.assign(new Error("Nested arrays are not supported"), { code: "invalid-argument" });
            if (byteLength(JSON.stringify(next.state)) > 1_048_000) throw Object.assign(new Error("Document too large"), { code: "invalid-argument" });
            const doc = { rev: (remote?.rev || 0) + 1, state: JSON.parse(JSON.stringify(next.state)) };
            docs.set(uid, doc);
            writes++;
            queueMicrotask(() => notify(uid));
            return { ...structuredClone(doc), wrote: true };
          }
          throw Object.assign(new Error("aborted"), { code: "aborted" });
        },
        subscribe(uid, onDoc) {
          const s = { device, onDoc };
          if (!subs.has(uid)) subs.set(uid, new Set());
          subs.get(uid).add(s);
          queueMicrotask(() => notify(uid));
          return () => subs.get(uid).delete(s);
        },
        async remove(uid) {
          if (offline.has(device)) throw Object.assign(new Error("offline"), { code: "unavailable" });
          docs.delete(uid);
          queueMicrotask(() => notify(uid));
        },
      };
    },
    reconnect(device) {
      offline.delete(device);
      for (const uid of subs.keys()) notify(uid);
    },
  };
}

/** Manual timers so debounce/backoff are deterministic. */
function clock() {
  let t = 1_000_000;
  const timers = new Map();
  let id = 0;
  return {
    now: () => ++t,
    setTimer: (fn) => (timers.set(++id, fn), id),
    clearTimer: (i) => timers.delete(i),
    async run() {
      for (let i = 0; i < 20 && timers.size; i++) {
        const fns = [...timers.values()];
        timers.clear();
        for (const fn of fns) await fn();
        await settle();
      }
    },
  };
}
const settle = async () => {
  for (let i = 0; i < 10; i++) await new Promise((r) => setImmediate(r));
};

function device(cloud, name, opts = {}) {
  const storage = memoryStorage();
  const store = createStore(storage);
  const c = clock();
  const engine = createSyncEngine({ store, backend: cloud.backendFor(name, opts), storage, setTimer: c.setTimer, clearTimer: c.clearTimer, now: c.now });
  return { name, storage, store, engine, clock: c, done: (course, lesson) => store.course(course)?.lessons?.[lesson] };
}

/* --------------------------------------------------------------- merge laws */
test("mergeStates is idempotent, commutative and associative on realistic states", () => {
  const a = createStore(memoryStorage());
  a.setLessonComplete("c1", "l1");
  a.recordAssessment("c1", "m1", { percent: 70, passed: true });
  a.setNote("c1", "l1", "from A");
  a.toggleBookmark("c1", "l2");
  const b = createStore(memoryStorage());
  b.setLessonComplete("c1", "l2");
  b.recordAssessment("c1", "m1", { percent: 90, passed: true });
  b.recordAssessment("c1", "m1", { percent: 40, passed: false });
  b.setNote("c1", "l1", "from B, later");
  const c = createStore(memoryStorage());
  c.setLessonComplete("c2", "x");
  const [A, B, C] = [a.get(), b.get(), c.get()];
  assert.ok(sameState(mergeStates(A, A), A), "merge(a,a) = a");
  assert.ok(sameState(mergeStates(A, B), mergeStates(B, A)), "commutative");
  assert.ok(sameState(mergeStates(mergeStates(A, B), B), mergeStates(A, B)), "re-merging is a no-op (no sync loop)");
  assert.ok(sameState(mergeStates(mergeStates(A, B), C), mergeStates(A, mergeStates(B, C))), "associative");
  assert.equal(mergeStates(A, B).courses.c1.assessments.m1.attempts, 2);
});

test("sameState ignores key order (Firestore reorders map keys)", () => {
  const s = createStore(memoryStorage());
  s.setLessonComplete("c1", "b");
  s.setLessonComplete("c1", "a");
  const reordered = JSON.parse(JSON.stringify(s.get(), Object.keys(s.get()).sort()));
  const shuffled = normalizeState({ ...s.get(), courses: { c1: { ...s.get().courses.c1, lessons: { a: s.get().courses.c1.lessons.a, b: s.get().courses.c1.lessons.b } } } });
  assert.ok(sameState(shuffled, s.get()));
  assert.ok(reordered);
});

test("un-marking a lesson syncs as a tombstone, and re-marking later wins again", () => {
  const a = createStore(memoryStorage());
  a.setLessonComplete("c1", "l1");
  const before = structuredClone(a.get());
  a.setLessonComplete("c1", "l1", false);
  assert.equal(mergeStates(before, a.get()).courses.c1.lessons.l1, undefined, "undo propagates");
  a.setLessonComplete("c1", "l1", true);
  const merged = mergeStates(before, a.get());
  assert.ok(merged.courses.c1.lessons.l1, "re-completion after undo is kept");
});

/* --------------------------------------------------------- cross-device */
test("Definition of done: complete lessons on a Mac, sign in on an iPhone, progress appears", async () => {
  const cloud = fakeCloud();
  const mac = device(cloud, "mac");
  await mac.engine.start("alice");
  for (const l of ["l1", "l2", "l3", "l4", "l5"]) mac.store.setLessonComplete("c1", l);
  mac.store.setNote("c1", "l1", "my note");
  await mac.clock.run();
  assert.equal(mac.engine.info().status, "synced");
  assert.equal(mac.engine.isDirty(), false);

  const iphone = device(cloud, "iphone");
  await iphone.engine.start("alice");
  await settle();
  for (const l of ["l1", "l2", "l3", "l4", "l5"]) assert.ok(iphone.done("c1", l), `lesson ${l} on iPhone`);
  assert.equal(iphone.store.getNote("c1", "l1"), "my note");
});

test("live updates: a change on one signed-in device appears on the other", async () => {
  const cloud = fakeCloud();
  const a = device(cloud, "a");
  const b = device(cloud, "b");
  await a.engine.start("u");
  await b.engine.start("u");
  a.store.setLessonComplete("c1", "x");
  await a.clock.run();
  await settle();
  assert.ok(b.done("c1", "x"));
  assert.equal(b.engine.isDirty(), false, "receiving a change does not trigger a write-back");
});

test("no infinite sync loop: devices go quiet after converging", async () => {
  const cloud = fakeCloud();
  const a = device(cloud, "a");
  const b = device(cloud, "b");
  await a.engine.start("u");
  await b.engine.start("u");
  a.store.recordAssessment("c1", "m1", { percent: 50, passed: false });
  b.store.recordAssessment("c1", "m1", { percent: 80, passed: true });
  for (let i = 0; i < 4; i++) {
    await a.clock.run();
    await b.clock.run();
    await settle();
  }
  const writes = cloud.writes();
  for (let i = 0; i < 4; i++) {
    await a.clock.run();
    await b.clock.run();
    await settle();
  }
  assert.equal(cloud.writes(), writes, "no further writes once converged");
  assert.ok(sameState(a.store.get(), b.store.get()));
  assert.equal(a.store.course("c1").assessments.m1.best, 80);
});

test("simultaneous updates: concurrent transactions never overwrite each other", async () => {
  const cloud = fakeCloud();
  const seed = device(cloud, "seed");
  await seed.engine.start("u");
  // Device A's transaction is interleaved with B's commit (A reads, B writes, A must retry).
  let bDevice;
  const a = device(cloud, "a", {
    beforeCommit: async () => {
      if (bDevice && !bDevice.fired) {
        bDevice.fired = true;
        await bDevice.engine.flush();
      }
    },
  });
  bDevice = device(cloud, "b");
  await bDevice.engine.start("u");
  await a.engine.start("u");
  bDevice.store.setLessonComplete("c1", "fromB");
  bDevice.fired = false;
  a.store.setLessonComplete("c1", "fromA");
  await a.engine.flush();
  await settle();
  const cloudState = cloud.docs.get("u").state;
  assert.ok(cloudState.courses.c1.lessons.fromA, "A's lesson in cloud");
  assert.ok(cloudState.courses.c1.lessons.fromB, "B's lesson in cloud");
});

test("a stale device cannot reset completed lessons", async () => {
  const cloud = fakeCloud();
  const fresh = device(cloud, "fresh");
  await fresh.engine.start("u");
  fresh.store.setLessonComplete("c1", "l1");
  fresh.store.recordAssessment("c1", "m1", { percent: 95, passed: true });
  await fresh.clock.run();

  // A stale device with an old, emptier copy that was offline the whole time.
  const stale = device(cloud, "stale");
  cloud.setOffline("stale", true);
  await stale.engine.start("u");
  stale.store.setLessonComplete("c1", "l9");
  stale.store.recordAssessment("c1", "m1", { percent: 10, passed: false });
  await stale.clock.run();
  assert.equal(stale.engine.info().status, "offline");
  cloud.reconnect("stale");
  await stale.engine.retry();
  await settle();
  const st = cloud.docs.get("u").state.courses.c1;
  assert.ok(st.lessons.l1 && st.lessons.l9, "both completions kept");
  assert.equal(st.assessments.m1.best, 95);
  assert.equal(st.assessments.m1.passed, true);
});

/* -------------------------------------------------------- offline / retry */
test("offline changes are kept locally, flagged, and uploaded on reconnect", async () => {
  const cloud = fakeCloud();
  const d = device(cloud, "d");
  await d.engine.start("u");
  cloud.setOffline("d", true);
  d.store.setLessonComplete("c1", "offline-lesson");
  await d.clock.run();
  assert.equal(d.engine.info().status, "offline");
  assert.ok(d.storage.getItem(dirtyKey("u")), "dirty flag persisted");
  assert.ok(!cloud.docs.get("u").state.courses.c1, "not in cloud yet");

  // Survives a reload: new store + engine on the same storage.
  const store2 = createStore(d.storage, accountKey("u"));
  assert.ok(store2.course("c1").lessons["offline-lesson"], "kept on device after reload");

  cloud.reconnect("d");
  await d.engine.retry();
  assert.equal(d.engine.info().status, "synced");
  assert.ok(cloud.docs.get("u").state.courses.c1.lessons["offline-lesson"]);
  assert.equal(d.storage.getItem(dirtyKey("u")), null);
});

test("failed sync retries automatically with backoff", async () => {
  const cloud = fakeCloud();
  const d = device(cloud, "d");
  await d.engine.start("u");
  cloud.setOffline("d", true);
  d.store.setNote("c1", "l1", "retry me");
  await d.clock.run(); // debounce fires, fails, schedules a retry; retries keep failing
  cloud.setOffline("d", false);
  await d.clock.run(); // the scheduled retry succeeds
  assert.equal(cloud.docs.get("u").state.notes["c1/l1"].text, "retry me");
  assert.equal(d.engine.info().status, "synced");
});

test("oversized data fails loudly instead of silently trimming", async () => {
  const cloud = fakeCloud();
  const d = device(cloud, "d");
  await d.engine.start("u");
  for (let i = 0; i < 50; i++) d.store.setNote("c1", `l${i}`, "x".repeat(19_999));
  await d.engine.flush();
  assert.equal(d.engine.info().status, "error");
  assert.match(d.engine.info().error, /too large/);
  assert.equal(Object.keys(d.store.get().notes).length, 50, "nothing discarded locally");
});

/* ----------------------------------------------- migration and accounts */
test("first sign-in: guest progress is merged into the account only when the learner agrees", async () => {
  const cloud = fakeCloud();
  const d = device(cloud, "d");
  d.store.setLessonComplete("c1", "guest-lesson");
  assert.equal(d.engine.guestNeedsDecision("u"), true);
  await d.engine.start("u", { importGuest: true });
  await settle();
  assert.ok(cloud.docs.get("u").state.courses.c1.lessons["guest-lesson"], "uploaded");
  assert.equal(d.store.key(), accountKey("u"));
  assert.equal(d.storage.getItem(STORAGE_KEY), null, "guest bucket cleared so it can't migrate twice");
  assert.equal(d.engine.guestNeedsDecision("other"), false);
});

test("first sign-in merges with existing cloud progress without losing either side", async () => {
  const cloud = fakeCloud();
  const other = device(cloud, "other");
  await other.engine.start("u");
  other.store.setLessonComplete("c1", "cloud-lesson");
  await other.clock.run();
  const d = device(cloud, "d");
  d.store.setLessonComplete("c1", "guest-lesson");
  await d.engine.start("u", { importGuest: true });
  await settle();
  assert.ok(d.done("c1", "cloud-lesson") && d.done("c1", "guest-lesson"));
  const st = cloud.docs.get("u").state.courses.c1.lessons;
  assert.ok(st["cloud-lesson"] && st["guest-lesson"]);
});

test("declining migration keeps guest data local and out of the account", async () => {
  const cloud = fakeCloud();
  const d = device(cloud, "d");
  d.store.setLessonComplete("c1", "someone-elses");
  await d.engine.start("u", { importGuest: false });
  await settle();
  assert.ok(!cloud.docs.get("u").state.courses.c1, "not uploaded");
  assert.ok(!d.done("c1", "someone-elses"), "not shown in the account");
  assert.equal(d.engine.guestNeedsDecision("u"), false, "not asked again");
  await d.engine.stop();
  assert.ok(d.done("c1", "someone-elses"), "still there as guest data");
});

test("account switching and logout: one learner's data never appears in another account", async () => {
  const cloud = fakeCloud();
  const d = device(cloud, "shared-pc");
  await d.engine.start("alice");
  d.store.setLessonComplete("c1", "alice-lesson");
  d.store.setNote("c1", "l1", "alice private");
  await d.clock.run();
  const { unsynced } = await d.engine.stop({ clearCache: true });
  assert.equal(unsynced, false);
  assert.equal(d.store.key(), STORAGE_KEY);
  assert.ok(!d.done("c1", "alice-lesson"), "signed-out view has no account data");
  assert.equal(d.storage.getItem(accountKey("alice")), null, "local account cache removed on sign-out");

  await d.engine.start("bob");
  await settle();
  assert.ok(!d.done("c1", "alice-lesson"));
  assert.equal(d.store.getNote("c1", "l1"), "");
  assert.ok(!cloud.docs.get("bob").state.courses.c1, "nothing of Alice's uploaded to Bob");

  // Direct switch without explicit stop.
  await d.engine.start("alice");
  await settle();
  assert.ok(d.done("c1", "alice-lesson"), "Alice's progress comes back from the cloud");
});

test("logout with unsynced changes keeps them on the device instead of discarding", async () => {
  const cloud = fakeCloud();
  const d = device(cloud, "d");
  await d.engine.start("u");
  cloud.setOffline("d", true);
  d.store.setLessonComplete("c1", "precious");
  const { unsynced } = await d.engine.stop({ clearCache: true });
  assert.equal(unsynced, true);
  assert.ok(d.storage.getItem(accountKey("u")), "cache kept");
  cloud.setOffline("d", false);
  await d.engine.start("u");
  await settle();
  assert.ok(cloud.docs.get("u").state.courses.c1.lessons.precious, "uploaded on next sign-in");
});

test("account deletion removes the cloud document and the local account copy", async () => {
  const cloud = fakeCloud();
  const d = device(cloud, "d");
  await d.engine.start("u");
  d.store.setLessonComplete("c1", "x");
  await d.clock.run();
  await d.engine.deleteRemote();
  assert.equal(cloud.docs.has("u"), false);
  assert.equal(d.storage.getItem(accountKey("u")), null);
  assert.equal(d.engine.info().status, "signed-out");
  assert.ok(!d.done("c1", "x"));
});

test("deletion failure (offline) leaves account data intact", async () => {
  const cloud = fakeCloud();
  const d = device(cloud, "d");
  await d.engine.start("u");
  d.store.setLessonComplete("c1", "x");
  await d.clock.run();
  cloud.setOffline("d", true);
  await assert.rejects(d.engine.deleteRemote());
  assert.ok(cloud.docs.has("u"));
  assert.ok(d.storage.getItem(accountKey("u")));
});

test("legacy v1 data migrates into the guest bucket once, never into each account", () => {
  const storage = memoryStorage();
  storage.setItem("devfoundy-academy-v1", JSON.stringify({ completed: ["1-1"] }));
  const s = createStore(storage);
  assert.equal(s.hasLegacy(), true);
  s.migrateFromLegacy({ "1-1": "intro" });
  s.useBucket(accountKey("someone"));
  assert.equal(s.hasLegacy(), false, "not offered inside an account bucket");
  s.useBucket(STORAGE_KEY);
  s.reset();
  assert.equal(s.hasLegacy(), false, "not re-imported after a reset");
});

test("emptyState round-trips through the sync document unchanged", () => {
  assert.ok(sameState(JSON.parse(JSON.stringify(emptyState())), emptyState()));
});

test("account deleted on another device: still-signed-in devices stop and never recreate it", async () => {
  const cloud = fakeCloud();
  const a = device(cloud, "a");
  const b = device(cloud, "b");
  await a.engine.start("u");
  await b.engine.start("u");
  a.store.setLessonComplete("c1", "x");
  await a.clock.run();
  await settle();
  let signedOutUid = null;
  b.engine.onRemoteDeleted((uid) => (signedOutUid = uid));
  await a.engine.deleteRemote();
  await settle();
  assert.equal(signedOutUid, "u", "adapter told to sign out");
  assert.equal(b.engine.info().status, "signed-out");
  assert.equal(b.storage.getItem(accountKey("u")), null, "B's copy of the deleted account is removed");
  b.store.setLessonComplete("c1", "after-delete"); // now guest data on B
  await b.clock.run();
  assert.equal(cloud.docs.has("u"), false, "deleted document stays deleted");
});

test("a device that missed the deletion event can't recreate the account on flush", async () => {
  const cloud = fakeCloud();
  const a = device(cloud, "a");
  const b = device(cloud, "b");
  await a.engine.start("u");
  await b.engine.start("u");
  cloud.setOffline("b", true); // B doesn't hear about the deletion
  await a.engine.deleteRemote();
  b.store.setLessonComplete("c1", "late");
  cloud.setOffline("b", false);
  await b.engine.flush();
  assert.equal(cloud.docs.has("u"), false);
  assert.equal(b.engine.info().status, "signed-out");
});

test("size guard counts UTF-8 bytes (Thai/Japanese notes), not characters", async () => {
  const cloud = fakeCloud();
  const d = device(cloud, "d");
  await d.engine.start("u");
  // ~360k characters but ~1.08 MB in UTF-8: must be caught by the client guard.
  for (let i = 0; i < 18; i++) d.store.setNote("c1", `l${i}`, "ภาษาไทย".repeat(2857));
  await d.engine.flush();
  assert.equal(d.engine.info().status, "error");
  assert.match(d.engine.info().error, /too large/);
});

test("data Firestore can't store (nested arrays) fails clearly without retry storms", async () => {
  const cloud = fakeCloud();
  const d = device(cloud, "d");
  await d.engine.start("u");
  d.store.saveLab("weird", { grid: [[1, 2], [3, 4]] });
  await d.clock.run();
  assert.equal(d.engine.info().status, "error");
  assert.match(d.engine.info().error, /unsupported format/);
  assert.ok(d.store.get().labs.weird, "kept on device");
});

test("initial load stays 'loading' during guest migration until the cloud copy is merged", async () => {
  const cloud = fakeCloud();
  const d = device(cloud, "d");
  d.store.setLessonComplete("c1", "g");
  const seen = [];
  d.engine.onChange((i) => seen.push(i.status));
  const p = d.engine.start("u", { importGuest: true });
  assert.ok(!seen.includes("saving"), `statuses before load finished: ${seen}`);
  await p;
  assert.equal(d.engine.info().status, "synced");
});

test("profile edits on one device survive a fresh sign-in elsewhere, even when that device starts offline", async () => {
  const cloud = fakeCloud();
  const mac = device(cloud, "mac");
  await mac.engine.start("kai");
  mac.store.setProfile({ displayName: "", bio: "Learning SQL", outfit: "scientist", accent: "blue", subjects: ["cs"], avatar: "mascot:scientist" });
  await mac.clock.run();

  // New phone: offline at first, so it can't see the account copy yet. Sign-in fills the
  // empty name from the Google account (as services/account.js does).
  const phone = device(cloud, "phone");
  cloud.setOffline("phone", true);
  await phone.engine.start("kai");
  phone.store.fillDisplayName("Kai Tanaka");
  cloud.reconnect("phone");
  await phone.clock.run();
  await settle();
  await mac.clock.run();

  for (const d of [phone, mac]) {
    const p = d.store.get().profile;
    assert.equal(p.bio, "Learning SQL", `${d.name} keeps the bio`);
    assert.equal(p.outfit, "scientist", `${d.name} keeps the outfit`);
    assert.equal(p.avatar, "mascot:scientist", `${d.name} keeps the avatar`);
  }
  assert.equal(cloud.docs.get("kai").state.profile.bio, "Learning SQL", "the cloud copy keeps the edit");
});

test("fillDisplayName never overwrites a name and never claims to be newer", () => {
  const s = createStore(memoryStorage());
  s.fillDisplayName("Auto");
  assert.equal(s.get().profile.displayName, "Auto");
  assert.equal(s.get().profile.updatedAt, 0);
  s.setDisplayName("Chosen");
  s.fillDisplayName("Auto again");
  assert.equal(s.get().profile.displayName, "Chosen");
});

/* ------------------------------------------- learning days and review cards */
const cardsOf = (d) => d.store.get().labs.review?.cards || {};
const cloudLabs = (cloud) => cloud.docs.get("u").state.labs;

test("learning days, goal and review cards survive full round trips between two devices", async () => {
  const cloud = fakeCloud();
  const [mac, phone] = [device(cloud, "mac"), device(cloud, "phone")];
  await mac.engine.start("u");
  await phone.engine.start("u");
  await settle();
  // Both work offline on the same day, on different and on shared cards.
  cloud.setOffline("mac", true);
  cloud.setOffline("phone", true);
  mac.store.recordReview("c1/l1/aaa", true, { fresh: true });
  mac.store.recordReview("c1/l1/shared", true, { fresh: true });
  mac.store.setLessonComplete("c1", "l1");
  mac.store.setWeeklyGoal(5);
  phone.store.recordReview("c1/l2/bbb", true, { fresh: true });
  await new Promise((r) => setTimeout(r, 3)); // the phone answers the shared card later
  phone.store.recordReview("c1/l1/shared", true, { fresh: true });
  phone.store.recordReview("c1/l1/shared", false);
  phone.store.setLessonComplete("c1", "l2");
  await mac.clock.run();
  await phone.clock.run();
  cloud.reconnect("mac");
  await mac.engine.retry();
  cloud.reconnect("phone");
  await phone.engine.retry();
  await settle();
  await mac.clock.run();
  await phone.clock.run();

  assert.ok(sameState(mac.store.get(), phone.store.get()), "both devices end up identical");
  assert.ok(sameState(cloud.docs.get("u").state, mac.store.get()), "and so does the account");
  assert.deepEqual(Object.keys(cardsOf(mac)).sort(), ["c1/l1/aaa", "c1/l1/shared", "c1/l2/bbb"]);
  assert.equal(cardsOf(mac)["c1/l1/shared"].split("|")[3], "2", "the later answer to a shared card wins");
  const { activity } = mac.store.get().labs;
  assert.equal(activity.goal, 5);
  assert.equal(Object.keys(activity.days).length, 1);
  const writes = cloud.writes();
  await mac.clock.run();
  await phone.clock.run();
  assert.equal(cloud.writes(), writes, "and nobody keeps writing");
});

/**
 * A tab still running the version before per-card merging: labs are merged
 * whole, newest `updatedAt` wins, ties broken by content.
 */
function oldClient(cloud) {
  const newerLab = (a, b) => (!a || !b ? a || b : b.updatedAt > a.updatedAt ? b : a.updatedAt > b.updatedAt ? a : canonicalJSON(b) > canonicalJSON(a) ? b : a);
  const merge = (a, b) => {
    const out = mergeStates(a, b);
    for (const id of Object.keys(out.labs)) out.labs[id] = newerLab(a.labs[id], b.labs[id]);
    return out;
  };
  const backend = cloud.backendFor("old");
  let state = emptyState();
  return {
    get: () => state,
    edit: (fn) => fn(state),
    async sync() {
      const { state: next } = await backend.transact("u", (remote) => {
        const merged = merge(remote.state, state);
        return sameState(merged, remote.state) ? null : { state: merged };
      });
      state = merge(state, normalizeState(next));
    },
  };
}

test("an open tab on the previous version can't make an up-to-date device lose review cards or days", async () => {
  const cloud = fakeCloud();
  const mac = device(cloud, "mac");
  await mac.engine.start("u");
  mac.store.recordReview("c1/l1/aaa", true, { fresh: true });
  await mac.clock.run();
  const old = oldClient(cloud);
  await old.sync(); // holds a snapshot with one card
  mac.store.recordReview("c1/l1/bbb", true, { fresh: true });
  mac.store.setLessonComplete("c1", "l1");
  await mac.clock.run();
  old.edit((s) => (s.notes["c1/l1"] = { text: "from the old tab", updatedAt: Date.now() }));
  await old.sync();
  await settle();
  await mac.clock.run();
  assert.deepEqual(Object.keys(cloudLabs(cloud).review.cards).sort(), ["c1/l1/aaa", "c1/l1/bbb"], "its older copy loses to the newer one");
  assert.equal(mac.store.getNote("c1", "l1"), "from the old tab", "and its own work still arrives");

  // The one bad case: two devices' cards were combined, so the old tab's copy has the same time as the union.
  const at = mac.store.get().labs.review.updatedAt;
  old.edit((s) => (s.labs.review = { cards: { "c1/l9/zzz": "0|1|1|1" }, updatedAt: at }));
  await old.sync();
  await settle();
  await mac.clock.run();
  assert.ok(cardsOf(mac)["c1/l1/aaa"] && cardsOf(mac)["c1/l1/bbb"], "the up-to-date device keeps every card");
  assert.ok(cloudLabs(cloud).review.cards["c1/l1/aaa"], "and puts back anything the old tab dropped from the account");
});

/* ------------------------------------------------------------- reliability */
test("3,000 review cards and plenty of notes fit; going over names what is taking the space", async () => {
  const cloud = fakeCloud();
  const d = device(cloud, "d");
  await d.engine.start("u");
  const cards = Object.fromEntries(Array.from({ length: 3000 }, (_, i) => [`algorithms-data-structures/a-typical-lesson-name-${i % 120}/${(i * 7919).toString(36)}`, "3|1799999999999|1799999999999|12"]));
  d.store.update((s) => {
    s.labs.review = { cards, updatedAt: 1 };
    for (let i = 0; i < 200; i++) s.notes[`c1/l${i}`] = { text: "A useful note. ".repeat(100), updatedAt: 1 };
  });
  await d.engine.flush();
  assert.equal(d.engine.info().status, "synced", d.engine.info().error);
  assert.equal(Object.keys(cloudLabs(cloud).review.cards).length, 3000);
  const cardBytes = byteLength(JSON.stringify(cards));
  assert.ok(cardBytes < 350_000, `3,000 cards take ${cardBytes} bytes`);

  for (let i = 0; i < 12; i++) d.store.setNote("c2", `l${i}`, "x".repeat(49_000));
  await d.engine.flush();
  const { status, error } = d.engine.info();
  assert.equal(status, "error");
  assert.match(error, /too large to sync: 1,\d{3} KB, and an account holds 900 KB/);
  assert.match(error, /notes \d{3} KB, review questions 2\d\d KB/);
  assert.match(error, /saved on this device.*Export a copy, then shorten your longest notes/);
  // Following the advice works.
  for (let i = 0; i < 12; i++) d.store.setNote("c2", `l${i}`, "short");
  await d.engine.flush();
  assert.equal(d.engine.info().status, "synced");
});

test("live updates that stop are restarted, so other devices' work keeps arriving", async () => {
  const cloud = fakeCloud();
  const inner = cloud.backendFor("d");
  let subscriptions = 0;
  let breakIt;
  const storage = memoryStorage();
  const store = createStore(storage);
  const c = clock();
  const backend = { ...inner, subscribe: (uid, onDoc, onError) => (subscriptions++, (breakIt = onError), inner.subscribe(uid, onDoc)) };
  const engine = createSyncEngine({ store, backend, storage, setTimer: c.setTimer, clearTimer: c.clearTimer, now: c.now });
  await engine.start("u");
  await settle();
  breakIt(Object.assign(new Error("stream closed"), { code: "internal" }));
  assert.equal(engine.info().status, "error");
  assert.equal(engine.needsRetry(), true);
  await c.run(); // the scheduled retry
  assert.equal(subscriptions, 2);
  assert.equal(engine.info().status, "synced");
  const other = device(cloud, "other");
  await other.engine.start("u");
  other.store.setLessonComplete("c1", "elsewhere");
  await other.clock.run();
  assert.ok(store.course("c1").lessons.elsewhere);
});

test("a request that never answers times out instead of hanging sync and sign-out", async () => {
  const storage = memoryStorage();
  const store = createStore(storage);
  const c = clock();
  let hang = false;
  const cloud = fakeCloud();
  const inner = cloud.backendFor("d");
  const engine = createSyncEngine({ store, storage, backend: { ...inner, transact: (...a) => (hang ? new Promise(() => {}) : inner.transact(...a)) }, setTimer: c.setTimer, clearTimer: c.clearTimer, now: c.now });
  await engine.start("u");
  hang = true;
  store.setLessonComplete("c1", "l1");
  const stopping = engine.stop({ clearCache: true });
  await settle();
  c.run();
  assert.deepEqual(await stopping, { unsynced: true });
  assert.ok(JSON.parse(storage.getItem(accountKey("u"))).courses.c1.lessons.l1, "kept on this device");
});

test("switching account while the first account is still syncing loads the second one", async () => {
  const cloud = fakeCloud();
  cloud.docs.set("ben", { rev: 1, state: (() => { const s = createStore(memoryStorage()); s.setLessonComplete("c1", "bens"); return s.get(); })() });
  let release;
  let slow = false;
  const d = device(cloud, "d", { beforeCommit: () => (slow ? new Promise((r) => (release = r)) : null) });
  await d.engine.start("ana");
  slow = true;
  const checking = d.engine.retry(); // nothing to send, but still in the air
  await d.engine.stop({ clearCache: true });
  slow = false;
  const started = d.engine.start("ben");
  release();
  await Promise.all([checking, started]);
  assert.equal(d.engine.info().status, "synced");
  assert.ok(d.done("c1", "bens"));
});

test("a deletion that fails leaves live updates running", async () => {
  const cloud = fakeCloud();
  const [d, other] = [device(cloud, "d"), device(cloud, "other")];
  await d.engine.start("u");
  await other.engine.start("u");
  cloud.setOffline("d", true);
  await assert.rejects(d.engine.deleteRemote());
  cloud.setOffline("d", false);
  other.store.setLessonComplete("c1", "later");
  await other.clock.run();
  assert.ok(d.done("c1", "later"));
});

test("the last sync time survives a reload and is forgotten with the account's copy", async () => {
  const cloud = fakeCloud();
  const d = device(cloud, "d");
  await d.engine.start("u");
  const at = d.engine.info().lastSyncedAt;
  const again = createSyncEngine({ store: createStore(d.storage), backend: { transact: () => Promise.reject(Object.assign(new Error(), { code: "offline" })), subscribe: () => () => {} }, storage: d.storage, setTimer: () => 0, clearTimer() {} });
  await again.start("u");
  assert.equal(again.info().status, "offline");
  assert.ok(again.info().lastSyncedAt >= at && at > 0);
  await d.engine.stop({ clearCache: true });
  assert.equal(d.storage.getItem(syncedAtKey("u")), null);
});

test("a known sync problem stays visible while the learner keeps working", async () => {
  const cloud = fakeCloud();
  const d = device(cloud, "d");
  await d.engine.start("u");
  const seen = [];
  d.engine.onChange((i) => seen.push(i.status));
  d.store.update((s) => void (s.labs.x = { a: [[1]] })); // can't be stored
  await d.engine.flush();
  seen.length = 0;
  for (let i = 0; i < 3; i++) d.store.setNote("c1", "l1", `edit ${i}`);
  await d.engine.flush();
  assert.deepEqual([...new Set(seen)], ["error"], "no flicker between saving and failed");
});
