/* Sign-in failures and recovery: the real services/account.js with a stand-in for the Firebase SDK. */
import { test } from "node:test";
import assert from "node:assert/strict";
import { createStore, SESSION_KEY, STORAGE_KEY, accountKey } from "../src/core/store.js";

const memoryStorage = (seed = {}) => {
  const map = new Map(Object.entries(seed));
  return { getItem: (k) => map.get(k) ?? null, setItem: (k, v) => void map.set(k, String(v)), removeItem: (k) => void map.delete(k), key: (i) => [...map.keys()][i] ?? null, get length() { return map.size; } };
};
const settle = async () => { for (let i = 0; i < 15; i++) await new Promise((r) => setImmediate(r)); };
const realTimeout = globalThis.setTimeout;
globalThis.setTimeout = (...a) => { const t = realTimeout(...a); t.unref?.(); return t; };

let online = true;
Object.defineProperty(globalThis, "navigator", { configurable: true, value: { get onLine() { return online; }, userAgent: "test" } });
const listeners = {};
globalThis.addEventListener = (type, fn) => (listeners[type] ||= []).push(fn);
globalThis.document = { addEventListener() {}, visibilityState: "visible" };

function sdk() {
  const docs = new Map();
  let onAuth;
  const authApi = { currentUser: null };
  const calls = { popup: 0, redirect: 0 };
  const say = (uid) => onAuth((authApi.currentUser = uid ? { uid, displayName: uid, email: "" } : null));
  const self = { calls, say, popup: async () => say("ana"), session: null };
  const snap = (id) => ({ exists: () => docs.has(id), data: () => structuredClone(docs.get(id)), metadata: { hasPendingWrites: false } });
  self.load = async () => ({
    authApi,
    db: {},
    auth: {
      GoogleAuthProvider: class { setCustomParameters() {} },
      getRedirectResult: async () => null,
      onAuthStateChanged: (_a, fn) => ((onAuth = fn), queueMicrotask(() => say(self.session))),
      signInWithPopup: () => (calls.popup++, self.popup()),
      signInWithRedirect: async () => void calls.redirect++,
      signOut: async () => say(null),
    },
    firestore: { doc: (_d, _c, id) => id, serverTimestamp: () => 0, runTransaction: async (_d, fn) => fn({ get: async (id) => snap(id), set: (id, v) => docs.set(id, v) }), onSnapshot: () => () => {} },
  });
  return self;
}
let instance = 0;
async function open(loader, storage = memoryStorage()) {
  globalThis.localStorage = storage;
  globalThis.sessionStorage ??= memoryStorage();
  for (const k of Object.keys(listeners)) delete listeners[k];
  const account = await import(`../src/services/account.js?signin=${++instance}`);
  const store = createStore(storage);
  account.restoreSession(store, { waitMs: 60_000 });
  account.init(store, { loader });
  await settle();
  return { account, store };
}
const fail = (code) => async () => { throw Object.assign(new Error(code), { code }); };

test("pressing sign-in twice opens one Google window", async () => {
  const google = sdk();
  const { account } = await open(google.load);
  let finish;
  google.popup = () => new Promise((r) => (finish = r)).then(() => google.say("ana"));
  const both = [account.signIn(), account.signIn()];
  await settle();
  assert.equal(google.calls.popup, 1);
  finish();
  await Promise.all(both);
  await settle();
  assert.equal(account.syncStatus().auth, "signed-in");
});

test("a blocked pop-up is explained and doesn't send the page away; the redirect is the learner's choice", async () => {
  const google = sdk();
  google.popup = fail("auth/popup-blocked");
  const { account } = await open(google.load);
  await assert.rejects(account.signIn());
  assert.equal(google.calls.redirect, 0);
  assert.match(account.syncStatus().authError, /blocked the Google window/);
  assert.equal(account.syncStatus().authErrorCode, "auth/popup-blocked");
  await account.signIn({ redirect: true });
  assert.equal(google.calls.redirect, 1);

  // Back from Google, but the browser withheld the session.
  const back = await open(sdk().load);
  assert.equal(back.account.syncStatus().authErrorCode, "academy/redirect-lost");
  back.account.clearAuthError();
  assert.equal(back.account.syncStatus().authError, null);
  assert.equal((await open(sdk().load)).account.syncStatus().authError, null, "said once");
});

test("if Google's code didn't load, coming back online loads it without a page reload", async () => {
  const google = sdk();
  let up = false;
  const { account } = await open(() => (up ? google.load() : Promise.reject(new Error("blocked"))));
  assert.equal(account.access(), "guest");
  await assert.rejects(account.signIn(), { code: "academy/sdk-unavailable" });
  up = true;
  listeners.online.forEach((fn) => fn());
  await settle();
  await account.signIn();
  await settle();
  assert.equal(account.syncStatus().auth, "signed-in");
});

test("offline sign-in says so at once, without opening a window", async () => {
  const google = sdk();
  const { account } = await open(google.load);
  online = false;
  await assert.rejects(account.signIn(), { code: "academy/offline" });
  online = true;
  assert.equal(google.calls.popup, 0);
});

test("a signed-in learner who opens the app with no connection keeps member access to their own copy", async () => {
  const saved = memoryStorage();
  createStore(saved).setLessonComplete("c1", "mine");
  const storage = memoryStorage({ [accountKey("ana")]: saved.getItem(STORAGE_KEY), [SESSION_KEY]: "ana" });
  const google = sdk();
  google.session = "ana";
  online = false;
  const { account, store } = await open(() => (online ? google.load() : Promise.reject(new Error("offline"))), storage);
  assert.equal(account.access(), "member");
  assert.ok(store.course("c1").lessons.mine);
  store.setLessonComplete("c1", "on-the-train");
  online = true;
  listeners.online.forEach((fn) => fn());
  await settle();
  assert.equal(account.syncStatus().auth, "signed-in");
  assert.ok(store.course("c1").lessons["on-the-train"]);
  assert.equal(storage.getItem(STORAGE_KEY), null, "nothing went to the guest bucket");
});
