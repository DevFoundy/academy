/*
 * Google accounts and cross-device sync (Firebase Authentication + Cloud
 * Firestore). The sync logic itself lives in core/sync-engine.js (pure and
 * unit-tested); this module adapts it to the Firebase SDK and owns auth.
 *
 *   users/{uid}            → { schema: 2, rev, updatedAt, state }
 *   certificates/{certId}  → server-written verified records (read-only to clients)
 *
 * When Firebase isn't configured (FIREBASE_CONFIG empty) the Academy stays in
 * guest mode and nothing is gated. When it is, guests can still learn: what
 * they may open is decided by guestCanOpen() in core/progress.js.
 */
import { FIREBASE_CONFIG, FIREBASE_SDK_VERSION } from "../config/firebase-config.js";
import { createSyncEngine } from "../core/sync-engine.js";
import { STORAGE_KEY, HOLDING_KEY, accountKey } from "../core/store.js";

/** How long a returning learner waits for sign-in to be confirmed before the page opens anyway. */
export const CONFIRM_WAIT_MS = 8000;

const listeners = new Set();
let fb = null;
let user = null;
let store = null;
let engine = null;
// unconfigured | initializing | signed-out | needs-migration | signed-in | error
let authStatus = isConfigured() ? "initializing" : "unconfigured";
let authError = null;
let signingIn = false;
let pendingUid = null;
let restoring = false; // someone was probably signed in here; not confirmed yet
let slow = false; // still no answer after CONFIRM_WAIT_MS
let switching = false; // between two learners' data: don't announce half-finished states
let authQueue = Promise.resolve(); // sign-in and sign-out are handled one at a time, in order
let signingOut = null;
let readyResolve;
let readyPromise = new Promise((r) => (readyResolve = r));

export function isConfigured() {
  return !!(FIREBASE_CONFIG.apiKey && FIREBASE_CONFIG.projectId && FIREBASE_CONFIG.authDomain && FIREBASE_CONFIG.appId);
}
/**
 * "member": everything is open (signed in, or accounts are off).
 * "restoring": probably signed in; wait for ready() before using personal data.
 * "guest": not signed in, or we couldn't confirm it.
 */
export function access() {
  if (!isConfigured() || authStatus === "signed-in") return "member";
  return restoring ? "restoring" : "guest";
}
/** True when showing an account's copy on this device without a confirmed sign-in (e.g. offline). */
export const isUnconfirmed = () => isConfigured() && authStatus !== "signed-in" && !!store && store.key() !== STORAGE_KEY;
export const currentUser = () => user;
export const isSigningIn = () => signingIn;
export const isSigningOut = () => !!signingOut;
export const onChange = (fn) => (listeners.add(fn), () => listeners.delete(fn));
/** Resolves once auth is known and (if signed in) the account data has loaded or fallen back to the local cache. */
export const ready = () => readyPromise;

export function syncStatus() {
  const e = engine?.info() || {};
  return { configured: isConfigured(), auth: authStatus, authError, signingIn, slow, sync: e.status || "signed-out", error: e.error || null, lastSyncedAt: e.lastSyncedAt || 0, dirty: !!e.dirty };
}
const emit = () => {
  if (!switching) listeners.forEach((fn) => fn(syncStatus()));
};
let settled = false;
const settle = () => {
  settled = true;
  readyResolve?.();
};
function resetReady() {
  if (!settled) return; // pages are already waiting on the current promise
  settled = false;
  readyPromise = new Promise((r) => (readyResolve = r));
}
/** True once auth and (if signed in) the initial account load have resolved. */
export const isReady = () => settled;

let sdkLoader = importSdk;
async function loadSdk() {
  return (fb ||= await sdkLoader());
}
async function importSdk() {
  const base = `https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}`;
  const [app, auth, firestore] = await Promise.all([import(`${base}/firebase-app.js`), import(`${base}/firebase-auth.js`), import(`${base}/firebase-firestore.js`)]);
  const instance = app.initializeApp(FIREBASE_CONFIG);
  // Local persistence keeps learners signed in across reloads and browser restarts.
  const authApi = auth.initializeAuth(instance, { persistence: [auth.indexedDBLocalPersistence, auth.browserLocalPersistence], popupRedirectResolver: auth.browserPopupRedirectResolver });
  return { auth, firestore, authApi, db: firestore.getFirestore(instance) };
}

/* ------------------------------------------------------- Firestore backend */
const offlineError = (e) => Object.assign(new Error(e?.message || "offline"), { code: e?.code === "permission-denied" ? e.code : e?.code || "unavailable" });

function firestoreBackend() {
  const { firestore, db } = fb;
  const ref = (uid) => firestore.doc(db, "users", uid);
  return {
    async transact(uid, fn) {
      if (typeof navigator !== "undefined" && navigator.onLine === false) throw Object.assign(new Error("offline"), { code: "offline" });
      try {
        return await firestore.runTransaction(db, async (tx) => {
          const snap = await tx.get(ref(uid));
          const remote = snap.exists() ? { rev: snap.data().rev || 0, state: snap.data().state } : null;
          const next = fn(remote);
          if (!next) return { rev: remote?.rev || 0, state: remote?.state || {}, wrote: false };
          const rev = (remote?.rev || 0) + 1;
          const state = JSON.parse(JSON.stringify(next.state));
          tx.set(ref(uid), { schema: 2, rev, updatedAt: firestore.serverTimestamp(), state });
          return { rev, state, wrote: true };
        });
      } catch (e) {
        if (e?.code === "too-large" || e?.code === "invalid-data") throw e;
        throw offlineError(e);
      }
    },
    subscribe(uid, onDoc, onError) {
      return firestore.onSnapshot(
        ref(uid),
        (s) => onDoc(s.exists() ? { rev: s.data().rev || 0, state: s.data().state } : null, { pending: s.metadata.hasPendingWrites }),
        onError,
      );
    },
    remove: (uid) => firestore.deleteDoc(ref(uid)),
  };
}

/* ------------------------------------------------------------------- auth */
const toUser = (u) => ({ uid: u.uid, displayName: u.displayName || "", email: u.email || "", photoURL: u.photoURL || "" });

/**
 * Call before the first render. If someone was signed in here last time, use
 * their data on this device straight away, so guest progress is never shown as
 * theirs and nothing they do is written to the guest bucket.
 */
export function restoreSession(appStore, { waitMs = CONFIRM_WAIT_MS } = {}) {
  store = appStore;
  if (!isConfigured()) return;
  const bucket = store.expectedBucket();
  restoring = bucket !== STORAGE_KEY;
  store.useBucket(bucket);
  setTimeout(() => {
    if (authStatus !== "initializing") return;
    slow = true;
    stopWaiting();
  }, waitMs);
}

/** Sign-in is slow or unavailable: open the pages that don't need it. */
function stopWaiting() {
  restoring = false;
  if (store.key() === HOLDING_KEY) store.useBucket(STORAGE_KEY);
  settle();
  emit();
}

/** Start account services. Safe to call when not configured. `loader` replaces the Firebase SDK in tests. */
export async function init(appStore, { loader } = {}) {
  store = appStore;
  if (loader) sdkLoader = loader;
  if (!isConfigured()) {
    settle();
    emit();
    return;
  }
  try {
    const { auth, authApi } = await loadSdk();
    engine = createSyncEngine({ store, backend: firestoreBackend() });
    engine.onChange(emit);
    engine.onRemoteDeleted(() => {
      authError = "Your Academy account was deleted on another device, so you've been signed out.";
      user = null;
      becomeGuest();
      auth.signOut(authApi).catch(() => {});
    });
    // Complete a redirect sign-in (the popup fallback) if one is in progress.
    auth.getRedirectResult(authApi).catch((e) => {
      authError = describeAuthError(e);
      emit();
    });
    auth.onAuthStateChanged(authApi, (u) => {
      authQueue = authQueue.then(() => handleAuth(u)).catch((e) => console.warn(e));
    });
    const retry = () => user && engine.retry();
    addEventListener("online", retry);
    document.addEventListener("visibilitychange", () => document.visibilityState === "visible" && engine.isDirty() && retry());
    // Best effort: flush when the tab is hidden/closed.
    addEventListener("pagehide", () => user && engine.isDirty() && engine.flush());
  } catch (e) {
    console.warn(e);
    authStatus = "error";
    authError = "Couldn't load sign-in. Check your connection and reload the page.";
    stopWaiting();
  }
}

/** Nobody is signed in: use the guest bucket. Account copies on this device are left as they are. */
function becomeGuest() {
  user = null;
  pendingUid = null;
  restoring = false;
  switching = false;
  authStatus = "signed-out";
  store.useBucket(STORAGE_KEY);
  store.rememberSession(null);
  settle();
  emit();
}

/** Save open work, upload it, then let go of the current account's data. */
async function leaveAccount() {
  switching = true;
  store.prepareSwitch();
  return engine.stop({ clearCache: true });
}

/**
 * Apply one answer from Firebase. Runs through authQueue: "signed out" then
 * "signed in" in quick succession must not leave a half-finished switch, with a
 * signed-in learner still writing to the guest bucket.
 */
async function handleAuth(u) {
  if (!u) {
    if (user) await leaveAccount();
    becomeGuest();
    return;
  }
  if (user && user.uid === u.uid && authStatus === "signed-in") return;
  const returning = authStatus === "initializing" && store.key() === accountKey(u.uid);
  if (user && user.uid !== u.uid) {
    await leaveAccount(); // account switch
  }
  user = toUser(u);
  authError = null;
  store.rememberSession(u.uid);
  if (engine.guestNeedsDecision(u.uid, { returning })) {
    // Ask before moving this browser's guest progress into the account.
    pendingUid = u.uid;
    authStatus = "needs-migration";
    restoring = false;
    switching = false;
    if (store.key() !== accountKey(u.uid)) store.useBucket(STORAGE_KEY);
    emit();
    return;
  }
  await begin(u.uid, false);
}

async function begin(uid, importGuest) {
  // A fresh "ready" so gated pages wait for this account's data; engine.start
  // switches to the account bucket and sets "loading" synchronously, before the
  // router re-renders on the emit below.
  resetReady();
  authStatus = "signed-in";
  pendingUid = null;
  restoring = false;
  switching = false;
  const started = engine.start(uid, { importGuest });
  emit();
  try {
    await started;
    const s = store.get();
    if (store.key() === accountKey(uid) && !s.profile.displayName && user?.displayName) store.fillDisplayName(user.displayName);
  } finally {
    settle();
    emit();
  }
}

/** Answer the guest-progress question: true merges it into the signed-in account. */
export async function resolveMigration(importGuest) {
  if (!pendingUid) return;
  await begin(pendingUid, !!importGuest);
}

/** The guest progress waiting for a migration decision (for the confirmation dialog). */
export const pendingMigration = () => (authStatus === "needs-migration" ? { email: user?.email || "", name: user?.displayName || "" } : null);

export function describeAuthError(e) {
  const code = e?.code || "";
  if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request" || code === "auth/user-cancelled") return "Sign-in was cancelled.";
  if (code === "auth/network-request-failed") return "You appear to be offline. Connect to the internet and try again.";
  if (code === "auth/unauthorized-domain") return "Sign-in isn't enabled for this web address yet. (Site maintainers: add it under Firebase Authentication → Authorized domains.)";
  if (code === "auth/too-many-requests") return "Too many attempts. Wait a minute and try again.";
  if (code === "auth/account-exists-with-different-credential") return "This email already uses a different sign-in method.";
  return "Sign-in didn't complete. Please try again.";
}

const POPUP_FALLBACK = new Set(["auth/popup-blocked", "auth/operation-not-supported-in-this-environment", "auth/web-storage-unsupported"]);

/** Popup sign-in, falling back to a full-page redirect where popups can't open. */
export async function signIn() {
  if (!isConfigured()) throw new Error("Accounts are not enabled on this deployment.");
  signingIn = true;
  authError = null;
  emit();
  try {
    // No await before the popup when the SDK is already loaded: Safari (iOS)
    // blocks pop-ups that aren't opened directly from the tap.
    const { auth, authApi } = fb || (await loadSdk());
    const provider = new auth.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    try {
      await auth.signInWithPopup(authApi, provider);
    } catch (e) {
      if (POPUP_FALLBACK.has(e?.code)) await auth.signInWithRedirect(authApi, provider);
      else throw e;
    }
  } catch (e) {
    authError = describeAuthError(e);
    throw e;
  } finally {
    signingIn = false;
    emit();
  }
}

/** Sign out. Returns { unsynced } — true when changes couldn't be uploaded (kept on this device). */
export function signOut() {
  return (signingOut ||= signOutNow().finally(() => {
    signingOut = null;
    emit();
  }));
}
async function signOutNow() {
  if (!fb || !user) return { unsynced: false };
  const leaving = user;
  const result = await leaveAccount();
  user = null;
  try {
    await fb.auth.signOut(fb.authApi);
  } catch (e) {
    user = leaving; // still signed in: carry on with the account
    await begin(leaving.uid, false);
    throw e;
  }
  becomeGuest();
  return result;
}

export async function syncNow() {
  if (!engine || !user) return syncStatus();
  await engine.retry();
  return syncStatus();
}

/**
 * Delete the learner's account: re-authenticate FIRST (Firebase requires a
 * recent login), then the Firestore document, then the Auth user, then this
 * browser's copy. Cancelling re-auth leaves everything intact.
 */
export async function deleteAccount() {
  if (!user || !fb) return;
  const { auth, authApi } = fb;
  const current = authApi.currentUser;
  try {
    await auth.reauthenticateWithPopup(current, new auth.GoogleAuthProvider());
  } catch (e) {
    if (POPUP_FALLBACK.has(e?.code)) throw Object.assign(new Error("Allow pop-ups for this site to confirm account deletion."), { code: e.code });
    throw e;
  }
  switching = true;
  try {
    await engine.deleteRemote();
  } catch (e) {
    switching = false;
    throw e;
  }
  try {
    await auth.deleteUser(current);
  } catch {
    await auth.signOut(authApi).catch(() => {});
    becomeGuest();
    throw Object.assign(new Error("Your learning data was deleted, but your sign-in couldn't be removed. Sign in and try again to finish."), { code: "academy/partial-delete" });
  }
  becomeGuest();
}

/** Look up a server-verified certificate. */
export async function lookupVerifiedCertificate(id) {
  if (!isConfigured()) return { available: false };
  const { firestore, db } = await loadSdk();
  const snap = await firestore.getDoc(firestore.doc(db, "certificates", id));
  return { available: true, record: snap.exists() ? snap.data() : null };
}
