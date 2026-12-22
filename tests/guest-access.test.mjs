/*
 * Guest access: the policy, guest persistence, the migration question, and who
 * owns the data while sign-in is still being confirmed. Drives the real
 * services/account.js with a stand-in for the Firebase SDK (no network).
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { guestCanOpen, resumeLesson } from "../src/core/progress.js";
import { createStore, STORAGE_KEY, HOLDING_KEY, SESSION_KEY, LEGACY_KEY, accountKey } from "../src/core/store.js";
import { linkedKey, dirtyKey } from "../src/core/sync-engine.js";
import { progressFingerprint } from "../src/core/state.js";
import { PUBLISHED, CATALOG, loadCourse } from "../src/data/loader.js";

/* ----------------------------------------------------------------- helpers */
function memoryStorage(seed = {}) {
  const map = new Map(Object.entries(seed));
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => void map.set(k, String(v)),
    removeItem: (k) => void map.delete(k),
    key: (i) => [...map.keys()][i] ?? null,
    get length() {
      return map.size;
    },
  };
}
const settle = async (n = 12) => {
  for (let i = 0; i < n; i++) await new Promise((r) => setImmediate(r));
};
/** A saved bucket holding one completed lesson. */
function savedState(course, lesson) {
  const s = memoryStorage();
  createStore(s).setLessonComplete(course, lesson);
  return s.getItem(STORAGE_KEY);
}

/** Just enough of the Firebase SDK for services/account.js. `docs` is the cloud. */
function fakeFirebase({ docs = new Map(), session = undefined } = {}) {
  let onAuth = () => {};
  const authApi = { currentUser: null };
  const say = (uid) => {
    authApi.currentUser = uid ? { uid, displayName: uid.toUpperCase(), email: `${uid}@example.test` } : null;
    onAuth(authApi.currentUser);
  };
  const snap = (id) => ({ exists: () => docs.has(id), data: () => structuredClone(docs.get(id)), metadata: { hasPendingWrites: false } });
  return {
    docs,
    say,
    failSignOut: false,
    async load() {
      const self = this;
      return {
        authApi,
        db: {},
        auth: {
          GoogleAuthProvider: class { setCustomParameters() {} },
          getRedirectResult: async () => null,
          onAuthStateChanged(_api, fn) {
            onAuth = fn;
            if (session !== undefined) queueMicrotask(() => say(session));
          },
          signOut: async () => {
            if (self.failSignOut) throw new Error("no");
            say(null);
          },
        },
        firestore: {
          doc: (_db, _col, id) => id,
          serverTimestamp: () => 0,
          runTransaction: async (_db, fn) => fn({ get: async (id) => snap(id), set: (id, v) => docs.set(id, structuredClone(v)) }),
          onSnapshot: (id, cb) => (queueMicrotask(() => cb(snap(id))), () => {}),
        },
      };
    },
  };
}

// Don't let the "sign-in is slow" timer or sync debounces hold the test process open.
const realTimeout = globalThis.setTimeout;
globalThis.setTimeout = (fn, ms, ...args) => {
  const t = realTimeout(fn, ms, ...args);
  t.unref?.();
  return t;
};

let instance = 0;
/** One page load: a fresh account service and store over `storage`. */
async function openPage(storage, { firebase, waitMs = 60_000, loader } = {}) {
  globalThis.localStorage = storage;
  globalThis.addEventListener ??= () => {};
  globalThis.document ??= { addEventListener() {}, visibilityState: "visible" };
  const account = await import(`../src/services/account.js?page=${++instance}`);
  const store = createStore(storage);
  account.restoreSession(store, { waitMs });
  account.init(store, { loader: loader || (() => firebase.load()) });
  return { account, store };
}
const done = (store, course, lesson) => !!store.course(course)?.lessons?.[lesson];

/* ------------------------------------------------------------------ policy */
const course = {
  id: "c",
  status: "published",
  modules: [
    { id: "m1", lessons: [{ id: "a" }, { id: "b" }] },
    { id: "m2", lessons: [{ id: "c" }] },
  ],
};

test("policy: guests can open the whole first module and nothing after it", () => {
  const open = (kind, id) => guestCanOpen(course, { kind, id });
  assert.ok(open("lesson", "a") && open("lesson", "b") && open("assessment", "m1") && open("resume"));
  for (const [kind, id] of [["lesson", "c"], ["assessment", "m2"], ["assessment", "final"], ["project"], ["certificate"]]) assert.equal(open(kind, id), false, `${kind} ${id || ""}`);
});

test("policy: pages that don't exist are left to the page's own 'not found'", () => {
  assert.equal(guestCanOpen(undefined, { kind: "project" }), true);
  assert.equal(guestCanOpen({ ...course, status: "draft" }, { kind: "project" }), true);
  assert.equal(guestCanOpen(course, { kind: "lesson", id: "nope" }), true);
  assert.equal(guestCanOpen(course, { kind: "assessment", id: "nope" }), true);
});

test("policy: every published course has an open first module, and the catalogue agrees with the full course", async () => {
  assert.ok(PUBLISHED.length > 0);
  for (const entry of PUBLISHED) {
    const full = await loadCourse(entry.id);
    for (const c of [entry, full]) {
      c.modules.forEach((m, i) => {
        for (const l of m.lessons) assert.equal(guestCanOpen(c, { kind: "lesson", id: l.id }), i === 0, `${c.id}/${l.id}`);
        assert.equal(guestCanOpen(c, { kind: "assessment", id: m.id }), i === 0, `${c.id} assessment ${m.id}`);
      });
    }
  }
  assert.ok(CATALOG.filter((c) => c.status !== "published").every((c) => guestCanOpen(c, { kind: "lesson", id: "x" })));
});

test("resume: guests always land on a lesson they can open; members are unaffected", () => {
  const at = (lastLesson, ...lessons) => ({ lastLesson, lessons: Object.fromEntries(lessons.map((l) => [l, {}])) });
  for (const c of [null, at("a"), at("a", "a"), at("b", "a", "b"), at("c", "a"), at("c", "a", "b", "c"), at("gone")]) {
    assert.ok(guestCanOpen(course, { kind: "lesson", id: resumeLesson(course, c, { guest: true }) }));
  }
  assert.equal(resumeLesson(course, at("a", "a"), { guest: true }), "b");
  assert.equal(resumeLesson(course, at("b", "a", "b")), "c");
});

/* ------------------------------------------------------------------ guests */
test("guest: progress is saved in this browser and is there after a reload", async () => {
  const storage = memoryStorage();
  const one = await openPage(storage, { firebase: fakeFirebase({ session: null }) });
  assert.equal(one.account.access(), "guest", "never waits for the sign-in service");
  one.store.setLessonComplete("c1", "early"); // before sign-in has answered
  await settle();
  one.store.setNote("c1", "early", "hello");
  assert.equal(one.account.syncStatus().auth, "signed-out");
  const two = await openPage(storage, { firebase: fakeFirebase({ session: null }) });
  await settle();
  assert.ok(done(two.store, "c1", "early"));
  assert.equal(two.store.getNote("c1", "early"), "hello");
});

test("guest: sign-in blocked or never answering doesn't stop learning", async () => {
  const blocked = await openPage(memoryStorage(), { loader: () => Promise.reject(new Error("blocked")) });
  await settle();
  assert.equal(blocked.account.syncStatus().auth, "error");
  assert.equal(blocked.account.access(), "guest");
  blocked.store.setLessonComplete("c1", "l1");
  assert.ok(done(blocked.store, "c1", "l1"));

  const hanging = await openPage(memoryStorage(), { loader: () => new Promise(() => {}), waitMs: 5 });
  assert.equal(hanging.account.access(), "guest");
  await new Promise((r) => realTimeout(r, 20));
  assert.equal(hanging.account.syncStatus().slow, true);
  assert.equal(hanging.account.isReady(), true);
});

/* --------------------------------------------------------------- migration */
test("sign-in with guest progress: yes adds it to the account and empties the guest bucket", async () => {
  const storage = memoryStorage({ [STORAGE_KEY]: savedState("c1", "guest-lesson") });
  const cloudState = JSON.parse(savedState("c1", "cloud-lesson"));
  const firebase = fakeFirebase({ session: null, docs: new Map([["ana", { schema: 2, rev: 4, state: cloudState }]]) });
  const { account, store } = await openPage(storage, { firebase });
  await settle();
  firebase.say("ana");
  await settle();
  assert.equal(account.syncStatus().auth, "needs-migration");
  assert.equal(firebase.docs.get("ana").rev, 4, "nothing is uploaded before the learner answers");
  await account.resolveMigration(true);
  await settle();
  assert.equal(store.key(), accountKey("ana"));
  assert.ok(done(store, "c1", "guest-lesson") && done(store, "c1", "cloud-lesson"), "both sides kept");
  const cloud = firebase.docs.get("ana");
  assert.equal(cloud.rev, 5);
  assert.ok(cloud.state.courses.c1.lessons["guest-lesson"] && cloud.state.courses.c1.lessons["cloud-lesson"], "cloud merged, not overwritten");
  assert.equal(storage.getItem(STORAGE_KEY), null);
});

test("sign-in with guest progress: no keeps it as guest data, out of the account, and comes back on sign-out", async () => {
  const guest = savedState("c1", "guest-lesson");
  const storage = memoryStorage({ [STORAGE_KEY]: guest });
  const firebase = fakeFirebase({ session: null });
  const { account, store } = await openPage(storage, { firebase });
  await settle();
  firebase.say("ana");
  await settle();
  await account.resolveMigration(false);
  await settle();
  assert.ok(!done(store, "c1", "guest-lesson"));
  assert.ok(!firebase.docs.get("ana").state.courses.c1);
  store.setLessonComplete("c1", "mine");
  assert.equal(storage.getItem(STORAGE_KEY), guest, "guest bucket untouched");

  const { unsynced } = await account.signOut();
  await settle();
  assert.equal(unsynced, false);
  assert.equal(account.access(), "guest");
  assert.equal(store.key(), STORAGE_KEY);
  assert.ok(done(store, "c1", "guest-lesson") && !done(store, "c1", "mine"));
  assert.ok(firebase.docs.get("ana").state.courses.c1.lessons.mine, "uploaded before leaving");
  assert.equal(storage.getItem(accountKey("ana")), null, "the account's copy is gone from this device");

  // Signing in again with the same guest progress doesn't ask again…
  firebase.say("ana");
  await settle();
  assert.equal(account.syncStatus().auth, "signed-in");
  await account.signOut();
  // …but progress made since then is offered, not stranded.
  store.setLessonComplete("c1", "newer-guest-lesson");
  firebase.say("ana");
  await settle();
  assert.equal(account.syncStatus().auth, "needs-migration");
});

test("guest progress made after an earlier 'yes' is offered again", async () => {
  const storage = memoryStorage({ [STORAGE_KEY]: savedState("c1", "first") });
  const firebase = fakeFirebase({ session: null });
  const { account, store } = await openPage(storage, { firebase });
  await settle();
  firebase.say("ana");
  await settle();
  await account.resolveMigration(true);
  await account.signOut();
  store.setLessonComplete("c1", "second");
  firebase.say("ana");
  await settle();
  assert.equal(account.syncStatus().auth, "needs-migration");
  await account.resolveMigration(true);
  assert.ok(done(store, "c1", "first") && done(store, "c1", "second"));
});

test("an answer saved by an earlier version isn't asked again on reload, but is at the next sign-in", async () => {
  const seed = { [STORAGE_KEY]: savedState("c1", "guest"), [accountKey("ana")]: savedState("c1", "mine"), [linkedKey("ana")]: "kept-separate", [SESSION_KEY]: "ana" };
  const reload = await openPage(memoryStorage(seed), { firebase: fakeFirebase({ session: "ana" }) });
  await settle();
  assert.equal(reload.account.syncStatus().auth, "signed-in");
  const fresh = await openPage(memoryStorage({ ...seed, [SESSION_KEY]: "none" }), { firebase: fakeFirebase({ session: "ana" }) });
  await settle();
  assert.equal(fresh.account.syncStatus().auth, "needs-migration");
});

test("a theme change alone doesn't count as new guest progress", () => {
  const s = createStore(memoryStorage());
  s.setLessonComplete("c1", "l1");
  const before = progressFingerprint(s.get());
  s.setTheme("dark");
  s.setDisplayName("Sam");
  assert.equal(progressFingerprint(s.get()), before);
  s.setNote("c1", "l1", "x");
  assert.notEqual(progressFingerprint(s.get()), before);
});

test("full browser storage: guest progress is not deleted when the merged copy couldn't be saved", async () => {
  const guest = savedState("c1", "guest");
  const storage = memoryStorage({ [STORAGE_KEY]: guest });
  const set = storage.setItem;
  storage.setItem = (k, v) => {
    if (k === accountKey("ana")) throw new Error("QuotaExceededError");
    set(k, v);
  };
  const firebase = fakeFirebase({ session: "ana" });
  const { account } = await openPage(storage, { firebase });
  await settle();
  await account.resolveMigration(true);
  await settle();
  assert.equal(storage.getItem(STORAGE_KEY), guest);
});

/* ---------------------------------------------------- initialising account */
test("returning learner: their own data from the start, and the guest bucket is never written", async () => {
  const guest = savedState("c1", "someone-else");
  const storage = memoryStorage({ [STORAGE_KEY]: guest, [accountKey("ana")]: savedState("c1", "mine"), [linkedKey("ana")]: "kept-separate", [SESSION_KEY]: "ana" });
  const firebase = fakeFirebase();
  const { account, store } = await openPage(storage, { firebase });
  await settle();
  assert.equal(account.syncStatus().auth, "initializing");
  assert.equal(account.access(), "restoring");
  assert.equal(account.isReady(), false, "personal pages wait");
  assert.ok(done(store, "c1", "mine") && !done(store, "c1", "someone-else"), "no guest content shown as theirs");
  store.setTheme("dark");
  store.setLessonComplete("c1", "while-waiting");
  firebase.say("ana");
  await account.ready();
  await settle();
  assert.equal(account.access(), "member");
  assert.equal(storage.getItem(STORAGE_KEY), guest, "guest bucket is byte-identical");
  assert.ok(firebase.docs.get("ana").state.courses.c1.lessons["while-waiting"], "work done while waiting reaches the account");
});

test("returning learner whose session has ended becomes a guest; the account copy stays on the device", async () => {
  const mine = savedState("c1", "mine");
  const storage = memoryStorage({ [accountKey("ana")]: mine, [SESSION_KEY]: "ana" });
  const { account, store } = await openPage(storage, { firebase: fakeFirebase({ session: null }) });
  await settle();
  assert.equal(account.access(), "guest");
  assert.equal(store.key(), STORAGE_KEY);
  assert.ok(!done(store, "c1", "mine"));
  assert.equal(storage.getItem(accountKey("ana")), mine);
  assert.equal(storage.getItem(SESSION_KEY), "none");
});

test("returning learner, sign-in blocked: open pages use the account's copy, never the guest bucket", async () => {
  const storage = memoryStorage({ [accountKey("ana")]: savedState("c1", "mine"), [SESSION_KEY]: "ana" });
  const { account, store } = await openPage(storage, { loader: () => Promise.reject(new Error("blocked")) });
  await settle();
  assert.equal(account.access(), "guest");
  assert.equal(account.isUnconfirmed(), true);
  store.setLessonComplete("c1", "offline");
  assert.equal(storage.getItem(STORAGE_KEY), null);
  assert.equal(storage.getItem(SESSION_KEY), "ana", "a failed load isn't a sign-out");
  const back = await openPage(storage, { firebase: fakeFirebase({ session: "ana" }) });
  await settle();
  assert.ok(done(back.store, "c1", "offline"));
});

test("first visit after this release: finds who is signed in, or holds back when it can't tell", async () => {
  const mine = savedState("c1", "mine");
  assert.equal(createStore(memoryStorage()).expectedBucket(), STORAGE_KEY);
  assert.equal(createStore(memoryStorage({ [linkedKey("ana")]: "merged" })).expectedBucket(), STORAGE_KEY, "leftover flags aren't a copy");
  assert.equal(createStore(memoryStorage({ [accountKey("ana")]: mine, [linkedKey("ana")]: "merged" })).expectedBucket(), accountKey("ana"));
  assert.equal(createStore(memoryStorage({ [accountKey("ana")]: mine, [accountKey("ben")]: mine })).expectedBucket(), HOLDING_KEY);

  // A copy with unsynced changes may be from someone who signed out.
  const guest = savedState("c1", "guest");
  const storage = memoryStorage({ [STORAGE_KEY]: guest, [accountKey("ana")]: mine, [dirtyKey("ana")]: "1" });
  const { account, store } = await openPage(storage, { firebase: fakeFirebase({ session: null }) });
  assert.equal(store.key(), HOLDING_KEY);
  assert.deepEqual(store.get().courses, {}, "shows nobody's data");
  store.setTheme("dark");
  assert.equal(storage.getItem(HOLDING_KEY), null, "and saves nothing");
  assert.equal(storage.getItem(STORAGE_KEY), guest);
  await settle();
  assert.equal(account.access(), "guest");
  assert.ok(done(store, "c1", "guest"));
});

/* ------------------------------------------------- pages open during a switch */
test("a page opened as one learner can't write into another's data", async () => {
  const storage = memoryStorage({ [STORAGE_KEY]: savedState("c1", "guest"), [linkedKey("ana")]: "kept-separate", [SESSION_KEY]: "ana" });
  const guest = storage.getItem(STORAGE_KEY);
  const firebase = fakeFirebase({ session: "ana" });
  const { account, store } = await openPage(storage, { firebase });
  await settle();
  const page = store.forView();
  let saved = 0;
  store.onBeforeSwitch(() => {
    if (!saved++) page.setNote("c1", "l1", "typed just before signing out");
  });
  await account.signOut();
  assert.equal(firebase.docs.get("ana").state.notes["c1/l1"].text, "typed just before signing out", "saved to the account");
  page.setNote("c1", "l1", "late autosave");
  page.saveLab("prompt", { versions: [] });
  page.setLessonComplete("c1", "l9");
  assert.equal(storage.getItem(STORAGE_KEY), guest, "late saves don't reach the guest bucket");
});

test("switching accounts never shows or stores one learner's data in the other's", async () => {
  const firebase = fakeFirebase({ session: "ana" });
  const storage = memoryStorage();
  const { store } = await openPage(storage, { firebase });
  await settle();
  store.setLessonComplete("c1", "ana-only");
  firebase.say("ben");
  await settle(30);
  assert.equal(store.key(), accountKey("ben"));
  assert.ok(!done(store, "c1", "ana-only"));
  assert.ok(firebase.docs.get("ana").state.courses.c1.lessons["ana-only"]);
  assert.ok(!firebase.docs.get("ben").state.courses.c1);
  assert.equal(storage.getItem(STORAGE_KEY), null);
});

test("a sign-out that fails leaves the learner signed in with their data", async () => {
  const firebase = fakeFirebase({ session: "ana" });
  const { account, store } = await openPage(memoryStorage(), { firebase });
  await settle();
  store.setLessonComplete("c1", "mine");
  firebase.failSignOut = true;
  await assert.rejects(account.signOut());
  assert.equal(account.access(), "member");
  assert.ok(done(store, "c1", "mine"));
});

/** Make every upload take a moment, as on a slow network. */
function slowUploads(firebase) {
  const load = firebase.load.bind(firebase);
  firebase.load = async () => {
    const sdk = await load();
    const run = sdk.firestore.runTransaction;
    sdk.firestore.runTransaction = async (...args) => {
      await settle(4);
      if (firebase.offline) throw Object.assign(new Error("offline"), { code: "unavailable" });
      return run(...args);
    };
    return sdk;
  };
  return firebase;
}

test("signed out then in again while an upload is running: still in the account, not the guest bucket", async () => {
  const storage = memoryStorage();
  const firebase = slowUploads(fakeFirebase({ session: "ana" }));
  const { account, store } = await openPage(storage, { firebase });
  await settle(40);
  store.setLessonComplete("c1", "before");
  firebase.say(null);
  firebase.say("ana");
  await settle(80);
  assert.equal(account.access(), "member");
  assert.equal(store.key(), accountKey("ana"));
  let heard = 0;
  account.onChange(() => heard++);
  store.setLessonComplete("c1", "after");
  await account.syncNow();
  assert.ok(heard > 0, "the page is told about changes again");
  assert.deepEqual(Object.keys(firebase.docs.get("ana").state.courses.c1.lessons).sort(), ["after", "before"]);
  assert.equal(storage.getItem(STORAGE_KEY), null);
});

test("pressing Sign out twice shares one sign-out and keeps work that couldn't upload", async () => {
  const storage = memoryStorage();
  const firebase = slowUploads(fakeFirebase({ session: "ana" }));
  const { account, store } = await openPage(storage, { firebase });
  await settle(40);
  store.setLessonComplete("c1", "unsynced");
  firebase.offline = true;
  const both = [account.signOut(), account.signOut()];
  assert.equal(account.isSigningOut(), true);
  assert.deepEqual(await Promise.all(both), [{ unsynced: true }, { unsynced: true }]);
  assert.equal(account.isSigningOut(), false);
  assert.ok(JSON.parse(storage.getItem(accountKey("ana"))).courses.c1.lessons.unsynced);
});

test("sign-in with guest lab work: yes adds to the account's lab work, never replaces it", async () => {
  const versions = Array.from({ length: 10 }, (_, i) => ({ parts: { objective: `v${i}` }, at: i + 1 }));
  const state = { version: 2, labs: { prompt: { current: {}, versions, updatedAt: 1000 }, sql: { solved: { q1: true }, updatedAt: 1000 } } };
  const firebase = fakeFirebase({ session: null, docs: new Map([["ana", { schema: 2, rev: 4, state }]]) });
  const { account, store } = await openPage(memoryStorage(), { firebase });
  await settle();
  store.saveLab("prompt", { current: { objective: "x" }, versions: [] });
  store.saveLab("sql", { solved: { q2: true } });
  firebase.say("ana");
  await settle();
  await account.resolveMigration(true);
  const { labs } = firebase.docs.get("ana").state;
  assert.equal(labs.prompt.versions.length, 10);
  assert.deepEqual(labs.sql.solved, { q1: true, q2: true });
});

test("legacy progress is only ever imported into the guest bucket", () => {
  const storage = memoryStorage({ [LEGACY_KEY]: JSON.stringify({ completed: ["1-1"] }) });
  const store = createStore(storage);
  assert.equal(store.hasLegacy(), true);
  store.useBucket(accountKey("ana")); // signed in while the lesson map was loading
  assert.equal(store.migrateFromLegacy({ "1-1": "x" }), null);
  assert.deepEqual(store.get().courses, {});
});
