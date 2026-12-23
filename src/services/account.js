/*
 * Google accounts and cross-device sync (Firebase Authentication + Cloud
 * Firestore). The sync logic itself lives in core/sync-engine.js (pure and
 * unit-tested); this module adapts it to the Firebase SDK and owns auth.
 *
 *   users/{uid}            → { schema: 2, rev, updatedAt, state }
 *   users/{uid}/awards/{courseId} → certificates issued to the account
 *   certificates/{certId}  → server-written verified records (read-only to clients)
 *
 * Learning never needs an account. Only certificates do: canClaim() and
 * claimCertificate() here, enforced by firestore.rules on the server.
 */
import { FIREBASE_CONFIG, FIREBASE_SDK_VERSION } from "../config/firebase-config.js";
import { createSyncEngine } from "../core/sync-engine.js";
import { STORAGE_KEY, HOLDING_KEY, accountKey } from "../core/store.js";
import { courseFinished } from "../core/progress.js";
import { completionEvidence } from "../core/assessment-policy.js";
import { awardDraft, certificateFromAward } from "../core/certificate.js";
import { timeAgo } from "../core/dom.js";

/** How long a returning learner waits for sign-in to be confirmed before the page opens anyway. */
export const CONFIRM_WAIT_MS = 8000;
/** How long the sign-in button waits for Google's code before saying it couldn't load. */
export const SDK_WAIT_MS = 20_000;
/** Set just before leaving for a full-page sign-in, so coming back empty-handed can be explained. */
const REDIRECT_KEY = "devfoundy-academy:signin-redirect";

const listeners = new Set();
const syncListeners = new Set();
let fb = null;
let user = null;
let store = null;
let engine = null;
let backend = null;
const transferListeners = new Set();
// unconfigured | initializing | signed-out | signed-in | error
let authStatus = isConfigured() ? "initializing" : "unconfigured";
let authError = null;
let authErrorCode = "";
let signingIn = null; // the sign-in in progress, shared by every button that asks for one
let offlineMember = false; // no connection, so sign-in can't be confirmed: trust this device's own copy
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
 * "member": everything is open (signed in, accounts are off, or a signed-in
 *   learner has no connection: their courses must not lock on a train).
 * "restoring": probably signed in; wait for ready() before using personal data.
 * "guest": not signed in, or we couldn't confirm it.
 */
export function access() {
  if (!isConfigured() || authStatus === "signed-in" || offlineMember) return "member";
  return restoring ? "restoring" : "guest";
}
/** True when showing an account's copy on this device without a confirmed sign-in (e.g. offline). */
export const isUnconfirmed = () => isConfigured() && authStatus !== "signed-in" && !!store && store.key() !== STORAGE_KEY;
export const currentUser = () => user;
export const isSigningIn = () => !!signingIn;
export const isSigningOut = () => !!signingOut;
/** Who is signed in, or what they may open, has changed. */
export const onChange = (fn) => (listeners.add(fn), () => listeners.delete(fn));
/** Fires once this browser's guest progress has been moved into the account that signed in. */
export const onTransfer = (fn) => (transferListeners.add(fn), () => transferListeners.delete(fn));
/** Sync progress has changed. Separate from onChange because it happens on every edit and must not redraw pages. */
export const onSync = (fn) => (syncListeners.add(fn), () => syncListeners.delete(fn));
/** Resolves once auth is known and (if signed in) the account data has loaded or fallen back to the local cache. */
export const ready = () => readyPromise;

export function syncStatus() {
  const e = engine?.info() || {};
  return { configured: isConfigured(), auth: authStatus, authError, authErrorCode, signingIn: !!signingIn, slow, sync: e.status || "signed-out", error: e.error || null, lastSyncedAt: e.lastSyncedAt || 0, dirty: !!e.dirty };
}
const isOnline = () => typeof navigator === "undefined" || navigator.onLine !== false;

/**
 * Sync in words, the same everywhere it is shown.
 * tone: ok | busy | offline | error | local. `retry`: offer "Retry now".
 */
export function describeSync(s = syncStatus(), { online = isOnline(), writable = store?.isWritable() !== false, unconfirmed = isUnconfirmed() } = {}) {
  const last = s.lastSyncedAt ? timeAgo(s.lastSyncedAt) : "";
  const lastLine = last ? `Last synced ${last}.` : "Not synced from this device yet.";
  if (!writable) return { tone: "error", title: "Not being saved on this device", detail: "This browser is blocking storage or has run out of space. Free some space or leave private browsing, then reload.", retry: false };
  if (s.auth !== "signed-in") {
    if (unconfirmed) return { tone: "offline", title: "Saved on this device", detail: "It will sync once we can confirm your sign-in.", retry: false };
    return { tone: "local", title: "Saved in this browser only", detail: s.configured ? "Sign in to keep it in an account and use it on your other devices." : "Export your data to move it to another browser.", retry: false };
  }
  if (s.sync === "loading") return { tone: "busy", title: "Loading your progress…", detail: "Fetching the latest copy from your account.", retry: false };
  if (!online) return { tone: "offline", title: "Offline, will sync later", detail: `${s.dirty ? "New work is saved on this device and will sync when you reconnect." : "Nothing is waiting to sync."} ${lastLine}`, retry: false };
  if (s.sync === "error") return { tone: "error", title: "Sync failed", detail: s.error || "Your progress is saved on this device.", retry: true };
  if (s.sync === "offline") return { tone: "offline", title: "Can't reach your account", detail: `Your progress is saved on this device, and we'll keep trying. ${lastLine}`, retry: true };
  if (s.sync === "saving") return { tone: "busy", title: "Saved on this device, syncing…", detail: lastLine, retry: false };
  return { tone: "ok", title: last ? `Synced ${last}` : "Synced", detail: "Everything on this device is in your account.", retry: false };
}
const emit = () => {
  if (!switching) listeners.forEach((fn) => fn(syncStatus()));
};
const emitSync = () => {
  if (!switching) syncListeners.forEach((fn) => fn(syncStatus()));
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
let sdkLoading = null;
/** Load Google's code once; callers that overlap share one download, and a failure can be tried again. */
function loadSdk() {
  if (fb) return Promise.resolve(fb);
  return (sdkLoading ||= Promise.resolve()
    .then(() => sdkLoader())
    .then((sdk) => (fb = sdk))
    .catch((e) => {
      console.warn(e);
      throw Object.assign(new Error("Sign-in couldn't be loaded"), { code: isOnline() ? "academy/sdk-unavailable" : "academy/offline" });
    })
    .finally(() => (sdkLoading = null)));
}
const within = (promise, ms) => {
  let timer;
  return Promise.race([promise, new Promise((_, reject) => (timer = setTimeout(() => reject(Object.assign(new Error("Sign-in took too long to load"), { code: "academy/sdk-unavailable" })), ms)))]).finally(() => clearTimeout(timer));
};
const setAuthError = (e) => {
  authErrorCode = e?.code || "unknown";
  authError = describeAuthError(e);
};
/** Forget a sign-in message once the learner has moved on from the page that showed it. */
export function clearAuthError() {
  if (authStatus === "error" || signingIn) return; // still true
  authError = null;
  authErrorCode = "";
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
    async remove(uid) {
      try {
        const awards = await firestore.getDocsFromServer(firestore.collection(db, "users", uid, "awards"));
        await Promise.all(awards.docs.map((d) => firestore.deleteDoc(d.ref)));
      } catch (e) {
        // Rules from before awards existed refuse this; there is nothing to delete then.
        if (e?.code !== "permission-denied") throw e;
      }
      await firestore.deleteDoc(ref(uid));
    },
    /** Record a certificate, or return the one already recorded for this course. */
    async award(uid, draft) {
      const at = firestore.doc(db, "users", uid, "awards", draft.courseId);
      await firestore.runTransaction(db, async (tx) => {
        if (!(await tx.get(at)).exists()) tx.set(at, { ...draft, issuedAt: firestore.serverTimestamp() });
      });
      const data = (await firestore.getDocFromServer(at)).data(); // read back for the server's date
      return { ...data, issuedAt: data.issuedAt.toMillis() };
    },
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
    if (authStatus !== "initializing" || slow) return;
    slow = true;
    stopWaiting();
  }, waitMs);
}

/** Sign-in is slow or unavailable: open the pages that don't need it. */
function stopWaiting() {
  restoring = false;
  offlineMember = !isOnline() && isUnconfirmed() && store.key() !== HOLDING_KEY;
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
  addEventListener("online", () => {
    emitSync();
    if (user) engine.retry();
    else if (authStatus === "error") connect(); // sign-in couldn't load before; it may now
  });
  addEventListener("offline", emitSync);
  document.addEventListener("visibilitychange", () => document.visibilityState === "visible" && user && engine?.needsRetry() && engine.retry());
  // Best effort: flush when the tab is hidden/closed.
  addEventListener("pagehide", () => user && engine.isDirty() && engine.flush());
  await connect();
}

/** Load Google's code and start listening for who is signed in. Runs again on reconnect if it failed. */
async function connect() {
  if (authStatus === "error") {
    authStatus = "initializing";
    authError = null;
    authErrorCode = "";
    slow = true; // pages are already open; don't make anyone wait again
    emit();
  }
  try {
    const { auth, authApi } = await loadSdk();
    backend = firestoreBackend();
    engine = createSyncEngine({ store, backend });
    engine.onChange(emitSync);
    engine.onRemoteDeleted(() => {
      authError = "Your Academy account was deleted on another device, so you've been signed out here.";
      authErrorCode = "academy/deleted-elsewhere";
      user = null;
      becomeGuest();
      auth.signOut(authApi).catch(() => {});
    });
    // Complete a redirect sign-in (the popup fallback) if one is in progress.
    const returning = takeRedirectFlag();
    auth.getRedirectResult(authApi).then(
      (result) => {
        // Browsers that block third-party storage drop the result without an error.
        if (!returning || result || authApi.currentUser) return;
        setAuthError({ code: "academy/redirect-lost" });
        emit();
      },
      (e) => {
        setAuthError(e);
        emit();
      },
    );
    auth.onAuthStateChanged(authApi, (u) => {
      authQueue = authQueue.then(() => handleAuth(u)).catch((e) => console.warn(e));
    });
  } catch (e) {
    authStatus = "error";
    setAuthError(e);
    stopWaiting();
  }
}

function setRedirectFlag(on) {
  try {
    on ? sessionStorage.setItem(REDIRECT_KEY, "1") : sessionStorage.removeItem(REDIRECT_KEY);
  } catch {}
}
function takeRedirectFlag() {
  try {
    const was = !!sessionStorage.getItem(REDIRECT_KEY);
    sessionStorage.removeItem(REDIRECT_KEY);
    return was;
  } catch {
    return false;
  }
}

/** Nobody is signed in: use the guest bucket. Account copies on this device are left as they are. */
function becomeGuest() {
  user = null;
  restoring = false;
  offlineMember = false;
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
  authErrorCode = "";
  store.rememberSession(u.uid);
  // Guest progress moves into the account by itself. (Someone who chose to keep
  // it separate in an earlier version isn't overruled until they add to it.)
  await begin(u.uid, engine.hasNewGuestProgress(u.uid, { returning }));
}

async function begin(uid, importGuest) {
  // A fresh "ready" so gated pages wait for this account's data; engine.start
  // switches to the account bucket and sets "loading" synchronously, before the
  // router re-renders on the emit below.
  resetReady();
  authStatus = "signed-in";
  restoring = false;
  offlineMember = false;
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
  if (importGuest && user?.uid === uid) transferListeners.forEach((fn) => fn());
}

const AUTH_MESSAGES = {
  "auth/popup-closed-by-user": "The Google window closed before sign-in finished. Nothing has changed. Press the button to try again.",
  "auth/popup-blocked": "Your browser blocked the Google window. Allow pop-ups for this site and press the button again.",
  "auth/network-request-failed": "We couldn't reach Google. Check your connection, then try again.",
  "academy/offline": "You're offline. Everything you do is saved on this device; you can sign in when you're back online.",
  "academy/sdk-unavailable": "Google sign-in didn't load. A content blocker or a slow network can cause this. You can keep learning as a guest, or reload to try again.",
  "academy/redirect-lost": "Google sent you back, but this browser blocked the last step. Allow pop-ups for this site and press the button again, or open the Academy in another browser.",
  "auth/unauthorized-domain": "Sign-in isn't switched on for this web address. You can keep learning as a guest. (Site maintainers: add the address under Firebase Authentication, Authorized domains.)",
  "auth/operation-not-allowed": "Google sign-in is switched off for the Academy at the moment. You can keep learning as a guest.",
  "auth/too-many-requests": "Too many attempts in a short time. Wait a minute, then try again.",
  "auth/user-disabled": "This account has been disabled, so it can't sign in. You can keep learning as a guest.",
  "auth/web-storage-unsupported": "This browser is blocking the storage that sign-in needs. Allow cookies and site data for this site, or leave private browsing, then try again.",
  "auth/account-exists-with-different-credential": "This email already uses a different sign-in method.",
};
AUTH_MESSAGES["auth/cancelled-popup-request"] = AUTH_MESSAGES["auth/user-cancelled"] = AUTH_MESSAGES["auth/popup-closed-by-user"];
AUTH_MESSAGES["auth/operation-not-supported-in-this-environment"] = AUTH_MESSAGES["auth/web-storage-unsupported"];

/** What happened and what to do next, for every way sign-in can fail. */
export function describeAuthError(e) {
  return AUTH_MESSAGES[e?.code] || "Sign-in didn't finish. Nothing has changed. Please try again.";
}

/**
 * Apps such as Instagram and Facebook open links in their own built-in browser,
 * where Google refuses to sign anyone in. Returns the app's name, or null.
 */
export function inAppBrowser(ua = typeof navigator === "undefined" ? "" : navigator.userAgent || "") {
  const apps = [[/Instagram/i, "Instagram"], [/FBAN|FBAV|FB_IAB/i, "Facebook"], [/\bLine\//i, "LINE"], [/MicroMessenger/i, "WeChat"], [/musical_ly|BytedanceWebview|TikTok/i, "TikTok"], [/LinkedInApp/i, "LinkedIn"], [/Snapchat/i, "Snapchat"], [/Pinterest\//i, "Pinterest"], [/Twitter/i, "X"], [/; wv\)/, "this app"]];
  return apps.find(([pattern]) => pattern.test(ua))?.[1] || null;
}

/**
 * Sign in with a Google pop-up. `redirect`: use a full-page sign-in instead,
 * for browsers that can't open pop-ups. It is offered rather than automatic:
 * most current browsers separate storage per site, so on a host other than the
 * sign-in domain a redirect can come back signed out, after losing the page.
 * Pressing twice, or on two buttons, shares one sign-in.
 */
export function signIn({ redirect = false } = {}) {
  if (!isConfigured()) return Promise.reject(new Error("Accounts are not enabled on this deployment."));
  if (signingIn) return signingIn;
  authError = null;
  authErrorCode = "";
  // Called directly, not after an await: Safari blocks pop-ups that aren't opened straight from the tap.
  signingIn = signInNow(redirect)
    .catch((e) => {
      setAuthError(e);
      throw e;
    })
    .finally(() => {
      signingIn = null;
      emit();
    });
  emit();
  return signingIn;
}
async function signInNow(redirect) {
  if (!isOnline()) throw Object.assign(new Error("offline"), { code: "academy/offline" });
  const { auth, authApi } = fb || (await within(loadSdk(), SDK_WAIT_MS));
  const provider = new auth.GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  if (!redirect) return void (await auth.signInWithPopup(authApi, provider));
  setRedirectFlag(true);
  try {
    await auth.signInWithRedirect(authApi, provider);
  } catch (e) {
    setRedirectFlag(false);
    throw e;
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
  if (!isOnline()) throw Object.assign(new Error("You're offline. Nothing was deleted. Reconnect and try again."), { code: "academy/offline" });
  const { auth, authApi } = fb;
  const current = authApi.currentUser;
  try {
    await auth.reauthenticateWithPopup(current, new auth.GoogleAuthProvider());
  } catch (e) {
    if (e?.code === "auth/popup-blocked") throw Object.assign(new Error("Nothing was deleted. Your browser blocked the Google window that confirms it's you. Allow pop-ups for this site, then try again."), { code: e.code });
    if (e?.code === "auth/user-mismatch") throw Object.assign(new Error("Nothing was deleted. That was a different Google account. Choose the one you're signed in with."), { code: e.code });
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

/* ----------------------------------------------------------- certificates */
/** Only a confirmed, signed-in learner looking at their own account's data can claim a certificate. */
export const canClaim = () => isConfigured() && authStatus === "signed-in" && !!user && store?.key() === accountKey(user.uid);

const claimError = (code, message) => Object.assign(new Error(message), { code: `academy/${code}` });

/**
 * Issue the certificate for a finished course to the signed-in account, or
 * return the one already issued. The progress is uploaded first, because the
 * Firestore rules check the account's saved copy, not this browser's word.
 */
export async function claimCertificate({ course, name, hours }) {
  if (!canClaim()) throw claimError("sign-in-required", "Sign in to claim your certificate.");
  if (!courseFinished(course, store.course(course.id))) throw claimError("not-finished", "Finish the course to claim your certificate.");
  const { uid } = user;
  store.markCourseComplete(course.id); // keeps an earlier completion date
  await engine.flush();
  if (user?.uid !== uid) throw claimError("sign-in-required", "Sign in to claim your certificate.");
  if (engine.isDirty()) throw claimError("not-saved", engine.info().error || "Your progress couldn't be saved to your account, so the certificate can't be issued yet. Your completion is safe on this device. Check your connection and try again.");
  let award;
  try {
    award = await backend.award(uid, awardDraft({ course, name, hours }));
  } catch (e) {
    console.warn(e);
    throw claimError("not-issued", "Your certificate couldn't be issued just now. Your completion is saved in your account, so please try again.");
  }
  const cert = await certificateFromAward(award, { evidence: completionEvidence(course, store.course(course.id)) });
  if (user?.uid !== uid || !canClaim()) throw claimError("sign-in-required", "Sign in to claim your certificate.");
  store.saveCertificate(cert);
  return cert;
}

/** Look up a server-verified certificate. */
export async function lookupVerifiedCertificate(id) {
  if (!isConfigured()) return { available: false };
  const { firestore, db } = await within(loadSdk(), CONFIRM_WAIT_MS);
  const snap = await within(firestore.getDoc(firestore.doc(db, "certificates", id)), CONFIRM_WAIT_MS);
  return { available: true, record: snap.exists() ? snap.data() : null };
}
