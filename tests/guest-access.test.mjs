/*
 * Guest access: open courses, guest persistence, moving guest progress into an
 * account, claiming certificates, and who owns the data while sign-in is still being confirmed. Drives the real
 * services/account.js with a stand-in for the Firebase SDK (no network).
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { resumeLesson, certificateStatus } from "../src/core/progress.js";
import { createStore, STORAGE_KEY, HOLDING_KEY, SESSION_KEY, LEGACY_KEY, accountKey } from "../src/core/store.js";
import { linkedKey, dirtyKey } from "../src/core/sync-engine.js";
import { progressFingerprint } from "../src/core/state.js";
import { checkFingerprint } from "../src/core/certificate.js";
import { loadCourse } from "../src/data/loader.js";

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
  // Awards follow firestore.rules (tests/rules checks the rules themselves).
  const write = (id, v) => {
    const [uid, kind, courseId] = id.split("/");
    if (kind === "awards") {
      const c = docs.get(uid)?.state.courses[courseId];
      if (authApi.currentUser?.uid !== uid || !c?.completedAt || !c.assessments.final?.passed) throw Object.assign(new Error("denied"), { code: "permission-denied" });
      v = { ...v, issuedAt: 1_700_000_000_000 };
    }
    docs.set(id, structuredClone(v));
  };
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
          reauthenticateWithPopup: async () => {},
          deleteUser: async () => {},
          signOut: async () => {
            if (self.failSignOut) throw new Error("no");
            say(null);
          },
        },
        firestore: {
          doc: (_db, _col, ...path) => path.join("/"), // users/ana → "ana", users/ana/awards/c1 → "ana/awards/c1"
          collection: (_db, _col, ...path) => path.join("/"),
          serverTimestamp: () => 0,
          runTransaction: async (_db, fn) => fn({ get: async (id) => snap(id), set: (id, v) => write(id, v) }),
          getDocFromServer: async (id) => ({ ...snap(id), data: () => ({ ...docs.get(id), issuedAt: { toMillis: () => docs.get(id).issuedAt } }) }),
          getDocsFromServer: async (prefix) => ({ docs: [...docs.keys()].filter((k) => k.startsWith(`${prefix}/`)).map((ref) => ({ ref })) }),
          deleteDoc: async (id) => void docs.delete(id),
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

/** Everything a learner does to finish a course. `lessons`: only these ones. */
function study(store, course, { lessons, rest = true } = {}) {
  for (const m of course.modules) for (const l of m.lessons) if (!lessons || lessons(l)) store.setLessonComplete(course.id, l.id);
  if (!rest) return;
  for (const id of [...course.modules.map((m) => m.id), "final"]) store.recordAssessment(course.id, id, { percent: 90, passed: true }, id);
  for (const m of course.project.milestones) store.setMilestone(course.id, m.id, true);
}
const real = await loadCourse("ai-assisted-development");

/* ------------------------------------------------------------------ courses */
test("resume: guests carry on into later modules like everyone else", () => {
  const course = { modules: [{ id: "m1", lessons: [{ id: "a" }, { id: "b" }] }, { id: "m2", lessons: [{ id: "c" }] }] };
  const doneM1 = { lessons: { a: {}, b: {} }, lastLesson: "b" };
  assert.equal(resumeLesson(course, doneM1), "c");
  assert.equal(resumeLesson(course, null), "a");
});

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
test("sign-in moves guest progress into the account by itself and empties the guest bucket", async () => {
  const storage = memoryStorage({ [STORAGE_KEY]: savedState("c1", "guest-lesson") });
  const cloudState = JSON.parse(savedState("c1", "cloud-lesson"));
  const firebase = fakeFirebase({ session: null, docs: new Map([["ana", { schema: 2, rev: 4, state: cloudState }]]) });
  const { account, store } = await openPage(storage, { firebase });
  let transfers = 0;
  account.onTransfer(() => transfers++);
  await settle();
  firebase.say("ana");
  await settle();
  assert.equal(account.syncStatus().auth, "signed-in");
  assert.equal(transfers, 1, "the learner is told once");
  assert.equal(store.key(), accountKey("ana"));
  assert.ok(done(store, "c1", "guest-lesson") && done(store, "c1", "cloud-lesson"), "both sides kept");
  const cloud = firebase.docs.get("ana");
  assert.equal(cloud.rev, 5);
  assert.ok(cloud.state.courses.c1.lessons["guest-lesson"] && cloud.state.courses.c1.lessons["cloud-lesson"], "cloud merged, not overwritten");
  assert.equal(storage.getItem(STORAGE_KEY), null);
});

test("guest progress someone chose to keep separate in an earlier version stays separate until they add to it", async () => {
  const guest = savedState("c1", "guest-lesson");
  const answer = `kept-separate:${progressFingerprint(JSON.parse(guest))}`;
  const storage = memoryStorage({ [STORAGE_KEY]: guest, [linkedKey("ana")]: answer });
  const firebase = fakeFirebase({ session: null });
  const { account, store } = await openPage(storage, { firebase });
  await settle();
  firebase.say("ana");
  await settle();
  assert.ok(!done(store, "c1", "guest-lesson"));
  assert.ok(!firebase.docs.get("ana").state.courses.c1);
  assert.equal(storage.getItem(STORAGE_KEY), guest, "guest bucket untouched");
  store.setLessonComplete("c1", "mine");

  const { unsynced } = await account.signOut();
  await settle();
  assert.equal(unsynced, false);
  assert.equal(account.access(), "guest");
  assert.equal(store.key(), STORAGE_KEY);
  assert.ok(done(store, "c1", "guest-lesson") && !done(store, "c1", "mine"));
  assert.ok(firebase.docs.get("ana").state.courses.c1.lessons.mine, "uploaded before leaving");
  assert.equal(storage.getItem(accountKey("ana")), null, "the account's copy is gone from this device");

  store.setLessonComplete("c1", "newer-guest-lesson");
  firebase.say("ana");
  await settle();
  assert.ok(done(store, "c1", "newer-guest-lesson") && done(store, "c1", "mine"), "progress made since then isn't stranded");
});

test("guest progress made after signing out moves over at the next sign-in", async () => {
  const storage = memoryStorage({ [STORAGE_KEY]: savedState("c1", "first") });
  const firebase = fakeFirebase({ session: null });
  const { account, store } = await openPage(storage, { firebase });
  await settle();
  firebase.say("ana");
  await settle();
  await account.signOut();
  store.setLessonComplete("c1", "second");
  firebase.say("ana");
  await settle();
  assert.ok(done(store, "c1", "first") && done(store, "c1", "second"));
});

test("an undated 'keep separate' answer still holds on reload, but not at the next sign-in", async () => {
  const seed = { [STORAGE_KEY]: savedState("c1", "guest"), [accountKey("ana")]: savedState("c1", "mine"), [linkedKey("ana")]: "kept-separate", [SESSION_KEY]: "ana" };
  const reload = await openPage(memoryStorage(seed), { firebase: fakeFirebase({ session: "ana" }) });
  await settle();
  assert.ok(!done(reload.store, "c1", "guest"));
  const fresh = await openPage(memoryStorage({ ...seed, [SESSION_KEY]: "none" }), { firebase: fakeFirebase({ session: "ana" }) });
  await settle();
  assert.ok(done(fresh.store, "c1", "guest") && done(fresh.store, "c1", "mine"));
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

test("sign-in with guest lab work adds to the account's lab work, never replaces it", async () => {
  const versions = Array.from({ length: 10 }, (_, i) => ({ parts: { objective: `v${i}` }, at: i + 1 }));
  const state = { version: 2, labs: { prompt: { current: {}, versions, updatedAt: 1000 }, sql: { solved: { q1: true }, updatedAt: 1000 } } };
  const firebase = fakeFirebase({ session: null, docs: new Map([["ana", { schema: 2, rev: 4, state }]]) });
  const { account, store } = await openPage(memoryStorage(), { firebase });
  await settle();
  store.saveLab("prompt", { current: { objective: "x" }, versions: [] });
  store.saveLab("sql", { solved: { q2: true } });
  firebase.say("ana");
  await settle();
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

/* ------------------------------------------------------------ certificates */
test("a guest finishes a course, signs in, and claims the certificate without repeating anything", async () => {
  const storage = memoryStorage();
  const firebase = fakeFirebase({ session: null });
  const { account, store } = await openPage(storage, { firebase });
  await settle();
  study(store, real);
  assert.ok(certificateStatus(real, store.course(real.id)).eligible, "the whole course can be finished as a guest");

  assert.equal(account.canClaim(), false);
  await assert.rejects(account.claimCertificate({ course: real, name: "Guest" }), { code: "academy/sign-in-required" });
  store.saveCertificate({ courseId: real.id, id: "x" });
  assert.deepEqual(store.get().certificates, {}, "a certificate is never written to guest data");
  assert.equal(firebase.docs.size, 0);

  firebase.say("ana");
  await settle();
  assert.equal(account.canClaim(), true);
  const cert = await account.claimCertificate({ course: real, name: " Ana ", hours: 5 });
  assert.equal(cert.name, "Ana");
  assert.equal(cert.kind, "account");
  assert.equal(cert.issuedAt, 1_700_000_000_000, "the server's date");
  assert.ok(await checkFingerprint(cert));
  assert.equal(store.get().certificates[real.id].id, cert.id);
  assert.equal(firebase.docs.get(`ana/awards/${real.id}`).id, cert.id);

  const again = await account.claimCertificate({ course: real, name: "Someone else" });
  assert.deepEqual(again, cert, "one certificate per course: claiming again returns the first");
});

test("progress split between the account and this browser adds up to a finished course", async () => {
  const cloud = memoryStorage();
  study(createStore(cloud), real, { lessons: (l) => l.id !== real.modules[0].lessons[0].id });
  const firebase = fakeFirebase({ session: null, docs: new Map([["ana", { schema: 2, rev: 3, state: JSON.parse(cloud.getItem(STORAGE_KEY)) }]]) });
  const { account, store } = await openPage(memoryStorage(), { firebase });
  await settle();
  store.setLessonComplete(real.id, real.modules[0].lessons[0].id);
  firebase.say("ana");
  await settle();
  assert.ok((await account.claimCertificate({ course: real, name: "Ana" })).id);
});

test("an unfinished course can't be claimed, by the page or by asking the server directly", async () => {
  const firebase = fakeFirebase({ session: "ana" });
  const { account, store } = await openPage(memoryStorage(), { firebase });
  await settle();
  study(store, real, { rest: false });
  await assert.rejects(account.claimCertificate({ course: real, name: "Ana" }), { code: "academy/not-finished" });
  assert.ok(![...firebase.docs.keys()].some((k) => k.includes("awards")));
});

test("a finished course that gained a lesson since can still be claimed", async () => {
  const firebase = fakeFirebase({ session: "ana" });
  const { account, store } = await openPage(memoryStorage(), { firebase });
  await settle();
  study(store, real, { lessons: (l) => l.id !== real.modules[0].lessons[0].id });
  store.markCourseComplete(real.id);
  assert.ok((await account.claimCertificate({ course: real, name: "Ana" })).id);
});

test("a refused claim issues nothing, keeps the completion, and works when tried again", async () => {
  const firebase = fakeFirebase({ session: "ana" });
  const { account, store } = await openPage(memoryStorage(), { firebase });
  await settle();
  study(store, real);
  const set = firebase.docs.set;
  firebase.docs.set = function (id, v) {
    if (id.includes("awards")) throw Object.assign(new Error("denied"), { code: "permission-denied" });
    return set.call(this, id, v);
  };
  await assert.rejects(account.claimCertificate({ course: real, name: "Ana" }), { code: "academy/not-issued" });
  assert.deepEqual(store.get().certificates, {});
  assert.ok(store.course(real.id).completedAt);
  firebase.docs.set = set;
  assert.ok((await account.claimCertificate({ course: real, name: "Ana" })).id);
});

test("certificates issued before are kept as they were", async () => {
  const old = { id: "DFA-AAAAA-BBBBB-CCCCC", courseId: "c1", courseTitle: "C", name: "Ana", issuedAt: 5, skills: [], kind: "self-issued", fingerprint: "f" };
  const state = JSON.parse(savedState("c1", "a"));
  state.certificates = { c1: old };
  const firebase = fakeFirebase({ session: "ana", docs: new Map([["ana", { schema: 2, rev: 1, state }]]) });
  const { store } = await openPage(memoryStorage(), { firebase });
  await settle();
  assert.deepEqual(store.get().certificates.c1, old);
});

test("deleting the account deletes its certificate records too", async () => {
  const firebase = fakeFirebase({ session: "ana" });
  const { account, store } = await openPage(memoryStorage(), { firebase });
  await settle();
  study(store, real);
  await account.claimCertificate({ course: real, name: "Ana" });
  await account.deleteAccount();
  assert.equal(firebase.docs.size, 0);
});
