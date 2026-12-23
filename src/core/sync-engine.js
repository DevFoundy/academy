/*
 * Account sync engine: pure logic, no Firebase imports, so it runs (and is
 * tested) under Node with an in-memory backend. services/account.js adapts it
 * to Cloud Firestore.
 *
 * Model
 *   users/{uid} = { schema: 2, rev, updatedAt, state }
 *   - Each signed-in account has its own local cache bucket (store accountKey).
 *   - Every write is a transaction: read remote → mergeStates(remote, local) →
 *     write with rev + 1. Two devices writing at once can't overwrite each
 *     other: the loser's transaction retries against the winner's document.
 *   - mergeStates is commutative and idempotent, so "merge, then write only if
 *     different" converges and cannot loop.
 *   - Unsynced changes are flagged in localStorage (per account) so they survive
 *     reloads, and are retried with backoff, on reconnect and on tab focus.
 *   - A live listener that fails is restarted after the next successful sync.
 *
 * Backend interface (all async except subscribe):
 *   transact(uid, fn)        fn(remote|null) → { state } to write, or null to skip; resolves { rev, state, wrote }
 *   subscribe(uid, onDoc, onError) → unsubscribe; onDoc(doc|null, { pending })
 *   remove(uid)
 * Errors with code "unavailable"/"deadline-exceeded"/"offline" mean offline.
 */
import { mergeStates, normalizeState, sameState, canonicalJSON, hasProgress, progressFingerprint } from "./state.js";
import { STORAGE_KEY, accountKey } from "./store.js";

export const MAX_DOC_BYTES = 900_000; // Firestore limit is 1 MiB per document; keep headroom.
const OFFLINE_CODES = new Set(["unavailable", "deadline-exceeded", "offline", "network-request-failed", "auth/network-request-failed"]);
export const isOfflineError = (e) => !!e && (OFFLINE_CODES.has(e.code) || /offline|network/i.test(String(e.message || "")));

/** UTF-8 byte length (Firestore's limit counts bytes; Thai/Japanese notes take 3 bytes per character). */
export const byteLength = (str) => new TextEncoder().encode(str).length;
/** Firestore rejects arrays directly inside arrays. */
export function hasNestedArray(v, inArray = false) {
  if (Array.isArray(v)) return inArray || v.some((x) => hasNestedArray(x, true));
  if (v && typeof v === "object") return Object.values(v).some((x) => hasNestedArray(x, false));
  return false;
}

export const dirtyKey = (uid) => `${accountKey(uid)}:dirty`;
export const linkedKey = (uid) => `${accountKey(uid)}:guest-linked`;
/** When this device last finished a sync, so "Synced 2 h ago" survives a reload. */
export const syncedAtKey = (uid) => `${accountKey(uid)}:synced-at`;

const kb = (n) => `${Math.max(1, Math.round(n / 1000)).toLocaleString("en")} KB`;
/** Why an account copy is too big, in terms a learner can act on. Notes are the only part that can be shortened. */
export function tooLargeMessage(state) {
  const total = byteLength(canonicalJSON(state));
  const notes = byteLength(canonicalJSON(state.notes || {}));
  const cards = byteLength(canonicalJSON(state.labs?.review?.cards || {}));
  const parts = [`notes ${kb(notes)}`, cards > 20_000 ? `review questions ${kb(cards)}` : "", `everything else ${kb(total - notes - (cards > 20_000 ? cards : 0))}`].filter(Boolean).join(", ");
  return `Your learning data is too large to sync: ${kb(total)}, and an account holds ${kb(MAX_DOC_BYTES)} (${parts}). Nothing is lost: it's all saved on this device. Export a copy, then shorten your longest notes to start syncing again.`;
}

/**
 * status: signed-out | loading | saving | synced | offline | error
 */
export function createSyncEngine({ store, backend, storage = globalThis.localStorage, debounceMs = 1500, setTimer = setTimeout, clearTimer = clearTimeout, now = Date.now, timeoutMs = 25_000 } = {}) {
  let uid = null;
  let status = "signed-out";
  let lastError = null;
  let lastSyncedAt = 0;
  let lastRev = 0;
  let unsub = null;
  let pushTimer = null;
  let retryTimer = null;
  let retryDelay = 2000;
  let inflight = null;
  let inflightUid = null;
  let again = false;
  let wantLive = false; // the first load is done, so a listener should be running
  let live = false;
  let liveFailures = 0;
  let stopping = null; // the stop() in progress, shared by everyone who asks
  let localSeq = 0; // bumps on every local (non-sync) write
  const listeners = new Set();

  const emit = () => listeners.forEach((fn) => fn(info()));
  const info = () => ({ uid, status, error: lastError, lastSyncedAt, rev: lastRev, dirty: isDirty() });
  const set = (k, v) => {
    try {
      v == null ? storage.removeItem(k) : storage.setItem(k, String(v));
    } catch {}
  };
  const get = (k) => {
    try {
      return storage.getItem(k);
    } catch {
      return null;
    }
  };
  const isDirty = () => !!(uid && get(dirtyKey(uid)));
  const markDirty = () => uid && set(dirtyKey(uid), now());

  store.onPersist(() => {
    if (!uid || store.isSyncWrite()) return;
    localSeq++;
    markDirty();
    // A known problem stays on screen until a sync succeeds, instead of flickering on every edit.
    if (status === "synced") status = "saving";
    schedulePush();
    emit();
  });

  function schedulePush(delay = debounceMs) {
    if (!uid) return;
    clearTimer(pushTimer);
    pushTimer = setTimer(() => flush().catch(() => {}), delay);
  }

  function scheduleRetry() {
    clearTimer(retryTimer);
    retryTimer = setTimer(() => flush().catch(() => {}), retryDelay);
    retryDelay = Math.min(retryDelay * 2, 60_000);
  }

  /**
   * A network that accepts a request and never answers must not leave "Syncing…"
   * or "Signing out…" on screen for good. If the write does land later that is
   * harmless: it was a merge, and the retry finds nothing left to send.
   */
  function withTimeout(promise) {
    let timer;
    const late = new Promise((_, reject) => (timer = setTimer(() => reject(Object.assign(new Error("Sync timed out"), { code: "deadline-exceeded" })), timeoutMs)));
    return Promise.race([promise, late]).finally(() => clearTimer(timer));
  }

  function markSynced() {
    status = "synced";
    lastError = null;
    lastSyncedAt = now();
    set(syncedAtKey(uid), lastSyncedAt);
  }

  /** Follow the account's live updates. A listener that fails is dead, so it is replaced after the next good sync. */
  function listen() {
    const forUid = uid;
    unsub?.();
    live = true;
    unsub = backend.subscribe(forUid, onRemote, (e) => {
      if (uid !== forUid) return;
      live = false;
      status = isOfflineError(e) ? "offline" : "error";
      lastError = status === "error" ? "Updates from your other devices stopped arriving. Your progress is saved on this device." : null;
      retryDelay = Math.min(2000 * 2 ** liveFailures++, 60_000);
      scheduleRetry();
      emit();
    });
  }

  /** Push local changes (merged with the account copy). Safe to call any time. */
  function flush() {
    if (!uid) return Promise.resolve(info());
    // Another account's sync is still finishing: this account's comes after it.
    if (inflight && inflightUid !== uid) return inflight.then(flush, flush);
    if (inflight) {
      again = true;
      return inflight;
    }
    clearTimer(pushTimer);
    const forUid = (inflightUid = uid);
    inflight = (async () => {
      const seqAtStart = localSeq;
      const atStart = normalizeState(store.get());
      try {
        let deletedRemotely = false;
        const result = await withTimeout(backend.transact(forUid, (remote) => {
          if (!remote && lastRev > 0) {
            deletedRemotely = true;
            return null;
          }
          // Let an open page rescue what it's about to replace, then merge what it saved.
          if (remote && uid === forUid) store.announceIncoming(remote.state);
          const local = uid === forUid ? normalizeState(store.get()) : atStart;
          const merged = remote ? mergeStates(remote.state, local) : local;
          if (remote && sameState(merged, remote.state)) return null; // nothing new to write
          if (hasNestedArray(merged)) throw Object.assign(new Error("Some saved data can't be stored in your account (unsupported format). It's still saved on this device."), { code: "invalid-data" });
          if (byteLength(canonicalJSON(merged)) > MAX_DOC_BYTES) {
            throw Object.assign(new Error(tooLargeMessage(merged)), { code: "too-large" });
          }
          return { state: merged };
        }));
        if (uid !== forUid) return info(); // signed out / switched meanwhile
        if (deletedRemotely) {
          handleRemoteDeletion();
          return info();
        }
        lastRev = Math.max(lastRev, result.rev || 0);
        // Merge (not replace) so edits made during the round-trip are kept.
        const next = mergeStates(store.get(), result.state);
        if (!sameState(next, store.get())) store.replace(next, { fromSync: true });
        if (localSeq === seqAtStart) set(dirtyKey(forUid), null);
        else again = true;
        markSynced();
        retryDelay = 2000;
        clearTimer(retryTimer);
        if (wantLive && !live) listen();
      } catch (e) {
        if (uid !== forUid) return info();
        markDirty();
        if (isOfflineError(e)) {
          status = "offline";
          lastError = null;
        } else {
          status = "error";
          lastError = e.code === "too-large" || e.code === "invalid-data" ? e.message : e.code === "permission-denied" || e.code === "unauthenticated" ? "Your account didn't accept the update. Your progress is saved on this device. Sign out and in again to reconnect." : "The sync didn't finish. Your progress is saved on this device, and we'll keep trying.";
        }
        if (!["too-large", "invalid-data", "permission-denied", "unauthenticated"].includes(e.code)) scheduleRetry();
      } finally {
        inflight = null;
        emit();
      }
      if (again && uid === forUid) {
        again = false;
        return flush();
      }
      return info();
    })();
    return inflight;
  }

  let onRemoteDeleted = null;

  function onRemote(doc, meta = {}) {
    if (!uid || meta.pending) return;
    liveFailures = 0;
    if (!doc) {
      // The account document existed and is now gone: the account was deleted on
      // another device. Stop immediately and never write it back.
      if (lastRev > 0) handleRemoteDeletion();
      return;
    }
    store.announceIncoming(doc.state);
    if (doc.rev && doc.rev <= lastRev && sameState(doc.state, store.get())) return;
    lastRev = Math.max(lastRev, doc.rev || 0);
    const incoming = normalizeState(doc.state);
    const merged = mergeStates(store.get(), incoming);
    if (!sameState(merged, store.get())) store.replace(merged, { fromSync: true });
    if (!sameState(merged, incoming)) {
      // This device holds something the account doesn't (e.g. offline edits): send it.
      markDirty();
      schedulePush(300);
    } else if (!isDirty()) markSynced();
    emit();
  }

  /** Stop listening and cancel anything scheduled. */
  function quiet() {
    unsub?.();
    unsub = null;
    live = wantLive = false;
    clearTimer(pushTimer);
    clearTimer(retryTimer);
  }
  const forget = (old) => [dirtyKey, linkedKey, syncedAtKey].forEach((key) => set(key(old), null));

  function handleRemoteDeletion() {
    const old = uid;
    quiet();
    forget(old);
    uid = null;
    status = "signed-out";
    lastError = null;
    store.useBucket(STORAGE_KEY);
    store.removeBucket(accountKey(old));
    emit();
    onRemoteDeleted?.(old);
  }

  return {
    info,
    /** Called with the uid when the account was deleted elsewhere (adapter signs out). */
    onRemoteDeleted: (fn) => (onRemoteDeleted = fn),
    onChange: (fn) => (listeners.add(fn), () => listeners.delete(fn)),
    isDirty,
    /** True when returning to the tab should trigger a sync: unsent changes, a failure, or a dead listener. */
    needsRetry: () => !!uid && (isDirty() || status === "offline" || status === "error" || (wantLive && !live)),

    /**
     * Does this browser's guest bucket hold progress to move into `forUid`?
     * Not if it is what they chose to keep separate when earlier versions asked.
     * `returning`: the learner was already signed in when the page loaded.
     */
    hasNewGuestProgress(forUid, { returning = false } = {}) {
      const guest = store.peekBucket(STORAGE_KEY);
      if (!guest || !hasProgress(guest)) return false;
      const answer = get(linkedKey(forUid));
      if (!answer || answer === "merged") return true; // merging empties the guest bucket, so anything here is new
      if (answer === "kept-separate") return !returning; // saved before fingerprints; start() adds one
      return answer !== `kept-separate:${progressFingerprint(guest)}`;
    },

    /**
     * Begin syncing an account. `importGuest`: merge this browser's guest
     * progress into the account (then clear the guest bucket so it can't be
     * merged into a second account).
     */
    async start(forUid, { importGuest = false } = {}) {
      if (stopping) await stopping;
      if (uid && uid !== forUid) await this.stop();
      uid = forUid;
      lastRev = 0;
      status = "loading";
      lastError = null;
      lastSyncedAt = Number(get(syncedAtKey(forUid))) || 0;
      live = wantLive = false;
      liveFailures = 0;
      store.useBucket(accountKey(forUid));
      const guest = store.peekBucket(STORAGE_KEY);
      if (guest && hasProgress(guest)) {
        // Remember the decision either way so we don't ask again for this account.
        set(linkedKey(forUid), importGuest ? "merged" : `kept-separate:${progressFingerprint(guest)}`);
        if (importGuest) {
          store.replace(mergeStates(store.get(), guest)); // a local change → marked dirty, uploaded below
          // Can't be merged into a second account later. If this browser's storage is
          // full the merged copy wasn't saved, so keep the guest copy as well.
          if (store.isWritable()) store.removeBucket(STORAGE_KEY);
        }
      }
      emit();
      markDirty(); // initial reconcile always runs
      await flush();
      if (uid !== forUid) return info();
      wantLive = true;
      listen();
      return info();
    },

    flush,
    /** Manual "Retry now" / reconnect / tab focus. */
    retry() {
      retryDelay = 2000;
      liveFailures = 0;
      if (uid && status !== "loading" && status !== "saving") {
        status = "saving";
        emit();
      }
      return flush();
    },

    /**
     * Stop syncing (sign-out / account switch). Tries one last push. When
     * `clearCache` is set, removes this account's local copy unless it still
     * holds unsynced changes (never silently discard progress). Calls that
     * overlap share one stop, so a second can't misread a half-finished first.
     */
    stop(options) {
      return (stopping ||= this.stopNow(options).finally(() => (stopping = null)));
    },
    async stopNow({ clearCache = false } = {}) {
      if (!uid) return { unsynced: false };
      const old = uid;
      if (isDirty()) await flush();
      const unsynced = !!get(dirtyKey(old));
      quiet();
      uid = null;
      status = "signed-out";
      lastError = null;
      store.useBucket(STORAGE_KEY);
      if (clearCache && !unsynced) {
        store.removeBucket(accountKey(old));
        set(syncedAtKey(old), null);
      }
      emit();
      return { unsynced };
    },

    /** Delete the account document and this browser's copy of it. */
    async deleteRemote() {
      if (!uid) return;
      const old = uid;
      quiet();
      try {
        await backend.remove(old);
      } catch (e) {
        // Nothing was deleted, so carry on syncing as before.
        wantLive = true;
        listen();
        if (isDirty()) schedulePush();
        throw e;
      }
      forget(old);
      uid = null;
      status = "signed-out";
      store.useBucket(STORAGE_KEY);
      store.removeBucket(accountKey(old));
      emit();
    },
  };
}
