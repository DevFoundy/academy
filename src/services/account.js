/*
 * Optional accounts and cross-device sync (Firebase Authentication with Google
 * sign-in + Cloud Firestore). Guest learning never requires this.
 *
 * Data model (one document per learner, enforced by firestore.rules):
 *   users/{uid}            → { state: <learner state JSON>, updatedAt, schema }
 *   certificates/{certId}  → server-written verified records (read-only to clients)
 *
 * Sync strategy: on sign-in, the account copy and the local copy are merged
 * field-by-field (core/state.js mergeStates), so guest progress migrates into
 * the account and nothing newer is lost. Later local changes are pushed with a
 * short debounce; remote changes from other devices arrive via a snapshot
 * listener and are merged in.
 */
import { FIREBASE_CONFIG, FIREBASE_SDK_VERSION } from "../config/firebase-config.js";
import { mergeStates, normalizeState } from "../core/state.js";

const listeners = new Set();
let fb = null; // loaded SDK handles
let user = null;
let status = "guest"; // guest | unavailable | signed-in | error
let lastError = null;
let unsubSnapshot = null;
let pushTimer = null;
let store = null;
let lastSyncedAt = 0;

export const isConfigured = () => !!(FIREBASE_CONFIG.apiKey && FIREBASE_CONFIG.projectId && FIREBASE_CONFIG.authDomain);
export const currentUser = () => user;
export const syncStatus = () => ({ status, error: lastError, lastSyncedAt, configured: isConfigured() });
export const onChange = (fn) => (listeners.add(fn), () => listeners.delete(fn));
const emit = () => listeners.forEach((fn) => fn(syncStatus()));

async function loadSdk() {
  if (fb) return fb;
  const base = `https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}`;
  const [app, auth, firestore] = await Promise.all([import(`${base}/firebase-app.js`), import(`${base}/firebase-auth.js`), import(`${base}/firebase-firestore.js`)]);
  const instance = app.initializeApp(FIREBASE_CONFIG);
  fb = { app, auth, firestore, instance, authApi: auth.getAuth(instance), db: firestore.getFirestore(instance) };
  return fb;
}

/** Start account services if configured. Safe to call when not configured. */
export async function init(appStore) {
  store = appStore;
  if (!isConfigured()) {
    status = "unavailable";
    emit();
    return;
  }
  try {
    const { auth, authApi } = await loadSdk();
    auth.onAuthStateChanged(authApi, async (u) => {
      user = u ? { uid: u.uid, displayName: u.displayName || "", email: u.email || "", photoURL: u.photoURL || "" } : null;
      status = u ? "signed-in" : "guest";
      if (unsubSnapshot) unsubSnapshot();
      unsubSnapshot = null;
      if (u) await startSync();
      emit();
    });
    // onPersist fires for every write, including "silent" ones such as notes.
    store.onPersist(() => {
      if (!store.isSyncWrite()) schedulePush();
    });
  } catch (e) {
    status = "error";
    lastError = "Could not load account services. Check your connection; guest learning still works.";
    console.warn(e);
    emit();
  }
}

export async function signIn() {
  if (!isConfigured()) throw new Error("Accounts are not enabled on this deployment.");
  const { auth, authApi } = await loadSdk();
  const provider = new auth.GoogleAuthProvider();
  try {
    await auth.signInWithPopup(authApi, provider);
  } catch (e) {
    if (e && (e.code === "auth/popup-blocked" || e.code === "auth/operation-not-supported-in-this-environment")) await auth.signInWithRedirect(authApi, provider);
    else throw e;
  }
}

export async function signOut() {
  if (!fb) return;
  await pushNow();
  await fb.auth.signOut(fb.authApi);
}

function userDoc() {
  return fb.firestore.doc(fb.db, "users", user.uid);
}

async function startSync() {
  const { firestore } = fb;
  try {
    const snap = await firestore.getDoc(userDoc());
    const remote = snap.exists() ? normalizeState(snap.data().state) : null;
    const merged = remote ? mergeStates(store.get(), remote) : store.get();
    if (!merged.profile.displayName && user.displayName) merged.profile = { displayName: user.displayName, updatedAt: Date.now() };
    store.replace(merged, { fromSync: true });
    await pushNow();
    unsubSnapshot = firestore.onSnapshot(userDoc(), (s) => {
      if (!s.exists() || s.metadata.hasPendingWrites) return;
      const incoming = normalizeState(s.data().state);
      // Always merge (mergeStates is idempotent, and device clocks may differ).
      const merged = mergeStates(store.get(), incoming);
      store.replace(merged, { fromSync: true });
      lastSyncedAt = Date.now();
      // If this device held changes the account didn't have, send them back once.
      if (JSON.stringify(mergeStates(incoming, incoming)) !== JSON.stringify(merged)) schedulePush();
      emit();
    });
  } catch (e) {
    lastError = "Sync failed. Your progress is still saved on this device and will sync when possible.";
    console.warn(e);
    emit();
  }
}

function schedulePush() {
  if (!user || !fb) return;
  clearTimeout(pushTimer);
  pushTimer = setTimeout(pushNow, 1500);
}

async function pushNow() {
  clearTimeout(pushTimer);
  if (!user || !fb) return;
  try {
    // Self-issued certificates are synced as part of the learner's own state;
    // they never become "verified" by being written here.
    await fb.firestore.setDoc(userDoc(), { schema: 2, updatedAt: fb.firestore.serverTimestamp(), state: JSON.parse(JSON.stringify(store.get())) });
    lastSyncedAt = Date.now();
    lastError = null;
  } catch (e) {
    lastError = "Couldn't save to your account just now. Progress is kept on this device.";
    console.warn(e);
  }
  emit();
}

export async function syncNow() {
  if (!user) return;
  await startSync();
}

/** Delete the account's stored data (Firestore doc) and the Auth user. */
export async function deleteAccountData() {
  if (!user || !fb) return;
  if (unsubSnapshot) unsubSnapshot();
  unsubSnapshot = null;
  await fb.firestore.deleteDoc(userDoc());
  try {
    await fb.auth.deleteUser(fb.authApi.currentUser);
  } catch (e) {
    if (e && e.code === "auth/requires-recent-login") {
      await fb.auth.reauthenticateWithPopup(fb.authApi.currentUser, new fb.auth.GoogleAuthProvider());
      await fb.auth.deleteUser(fb.authApi.currentUser);
    } else throw e;
  }
}

/** Look up a server-verified certificate. Returns null when not found or accounts are off. */
export async function lookupVerifiedCertificate(id) {
  if (!isConfigured()) return { available: false };
  const { firestore, db } = await loadSdk();
  const snap = await firestore.getDoc(firestore.doc(db, "certificates", id));
  return { available: true, record: snap.exists() ? snap.data() : null };
}
