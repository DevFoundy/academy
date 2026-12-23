/*
 * Browser persistence for learner state (localStorage), with subscribers.
 * The pure shape/merge/migration logic lives in state.js.
 */
import { addActivity } from "./activity.js";
import { schedule, pack, unpack } from "./review.js";
import { emptyState, normalizeState, emptyCourse, MAX_RECENT, MAX_PRACTICE, migrateLegacy, mergeStates } from "./state.js";

export const STORAGE_KEY = "devfoundy-academy:v2";
export const LEGACY_KEY = "devfoundy-academy-v1";
export const THEME_KEY = "devfoundy-theme"; // shared with devfoundy.github.io/DevFoundy
/** Set once v1 data has been imported into this browser's guest bucket. */
export const LEGACY_DONE_KEY = "devfoundy-academy:legacy-migrated";

/**
 * Storage buckets: guests use STORAGE_KEY; each signed-in account has its own
 * cache so one learner's progress can never appear in (or merge into) another's.
 */
export const accountKey = (uid) => `${STORAGE_KEY}:u:${uid}`;
/**
 * Who was signed in when this browser last heard from the sign-in service:
 * a uid, or NO_SESSION. Lets a returning learner start in their own bucket
 * instead of the guest one while sign-in is still being confirmed.
 */
export const SESSION_KEY = "devfoundy-academy:session";
export const NO_SESSION = "none";
/** An empty, never-saved bucket for when we can't yet tell whose browser this is. */
export const HOLDING_KEY = `${STORAGE_KEY}:holding`;
/** Set once a guest has answered (or passed by) the "save this" prompt. */
export const SAVE_PROMPT_KEY = "devfoundy-academy:save-prompt";

/** Longest note kept. Room for two full notes, because a conflict keeps both. */
export const MAX_NOTE = 50_000;

/** Store methods that change learner data. A view's handle drops these once the bucket has changed. */
const WRITES = [
  "update", "replace", "reset", "setTheme", "visitLesson", "setLessonComplete", "recordCheck", "recordPractice", "recordExercise",
  "recordAssessment", "setMilestone", "markCourseComplete", "setNote", "toggleBookmark", "setDisplayName", "fillDisplayName", "setProfile", "setMascotMode", "saveCertificate", "saveLab",
  "recordReview", "setReviewOn", "setWeeklyGoal",
];

export function createStore(storage = globalThis.localStorage, key = STORAGE_KEY) {
  let state = emptyState();
  let writable = true;
  let replacingFromSync = false;
  const listeners = new Set();
  const persistHooks = new Set();
  const switchHooks = new Set();
  const incomingHooks = new Set();

  function read() {
    try {
      const raw = storage.getItem(key);
      state = raw ? normalizeState(JSON.parse(raw)) : emptyState();
    } catch {
      state = emptyState();
    }
    return state;
  }

  function persist() {
    if (key === HOLDING_KEY) return;
    try {
      storage.setItem(key, JSON.stringify(state));
      writable = true;
    } catch {
      writable = false;
    }
    persistHooks.forEach((fn) => fn(state));
  }

  /** Mutate a copy of the state, persist, notify. `fn` receives the draft. */
  function update(fn, { silent = false, touch = true } = {}) {
    const draft = structuredClone(state);
    fn(draft);
    if (touch) draft.updatedAt = Date.now();
    state = normalizeState(draft);
    persist();
    if (!silent) listeners.forEach((l) => l(state));
    return state;
  }

  function replace(next, { notify = true, fromSync = false } = {}) {
    state = normalizeState(next);
    replacingFromSync = fromSync;
    persist();
    replacingFromSync = false;
    if (notify) listeners.forEach((l) => l(state));
  }

  /** Real learning happened today (never called for just opening a page). See core/activity.js. */
  const markDay = (d, kind) => (d.labs.activity = { ...addActivity(d.labs.activity, kind), updatedAt: Math.max(Date.now(), (d.labs.activity?.updatedAt || 0) + 1) });

  read();

  const api = {
    get: () => state,
    isWritable: () => writable,
    subscribe: (fn) => (listeners.add(fn), () => listeners.delete(fn)),
    /** Fires after every write, including silent ones (notes, practice, position). Used by sync. */
    onPersist: (fn) => (persistHooks.add(fn), () => persistHooks.delete(fn)),
    isSyncWrite: () => replacingFromSync,
    update,
    replace,
    reload: read,
    /** The localStorage key currently backing the store. */
    key: () => key,
    /** Switch to another bucket (guest ↔ account) and load it. Notifies subscribers. */
    useBucket(next) {
      if (next === key) return state;
      api.prepareSwitch(); // while the old bucket is still current
      key = next;
      read();
      listeners.forEach((l) => l(state));
      return state;
    },
    /** Runs before the bucket changes, so an open page can save half-finished work where it belongs. */
    onBeforeSwitch: (fn) => (switchHooks.add(fn), () => switchHooks.delete(fn)),
    prepareSwitch: () => switchHooks.forEach((fn) => fn()),
    /**
     * Data from another device or tab is about to be (or, with `shared`, has
     * just been) merged in. Open pages use this to keep unsaved or unseen work;
     * see core/open-edits.js. fn(state, { shared }).
     */
    onIncoming: (fn) => (incomingHooks.add(fn), () => incomingHooks.delete(fn)),
    announceIncoming(raw, { shared = false } = {}) {
      if (!incomingHooks.size) return;
      const incoming = normalizeState(raw);
      for (const fn of [...incomingHooks]) {
        try {
          fn(incoming, { shared });
        } catch (e) {
          console.warn(e); // a page must never be able to stop sync
        }
      }
    },
    /**
     * A handle for one page view. It reads like the store, but its writes stop
     * once the bucket has changed, so a late save from a page opened as one
     * learner can never land in another learner's (or the guest's) data.
     */
    forView() {
      const bound = key;
      const view = Object.create(api);
      for (const name of WRITES) view[name] = (...args) => (key === bound ? api[name](...args) : undefined);
      view.onIncoming = (fn) => api.onIncoming((...args) => key === bound && fn(...args));
      return view;
    },

    /** Record the sign-in service's answer: a uid, or null for nobody. */
    rememberSession(uid) {
      try {
        storage.setItem(SESSION_KEY, uid || NO_SESSION);
      } catch {}
    },
    /**
     * The bucket to use before sign-in is confirmed: the last account's, the
     * guest's, or HOLDING_KEY when this browser holds account copies from
     * before sessions were recorded and we can't tell which one applies.
     */
    expectedBucket() {
      try {
        const session = storage.getItem(SESSION_KEY);
        if (session) return session === NO_SESSION ? STORAGE_KEY : accountKey(session);
        const prefix = accountKey("");
        const keys = Array.from({ length: storage.length || 0 }, (_, i) => storage.key(i));
        const copies = keys.filter((k) => k?.startsWith(prefix) && !k.slice(prefix.length).includes(":"));
        if (!copies.length) return STORAGE_KEY;
        // Signing out removes a fully synced copy, so a single synced copy means "still signed in".
        return copies.length === 1 && !storage.getItem(`${copies[0]}:dirty`) ? copies[0] : HOLDING_KEY;
      } catch {
        return STORAGE_KEY;
      }
    },
    savePromptAnswered() {
      try {
        return !!storage.getItem(SAVE_PROMPT_KEY);
      } catch {
        return true; // can't remember an answer, so don't keep asking
      }
    },
    answerSavePrompt() {
      try {
        storage.setItem(SAVE_PROMPT_KEY, "1");
      } catch {}
    },
    /** Read another bucket without switching to it. */
    peekBucket(other) {
      try {
        const raw = storage.getItem(other);
        return raw ? normalizeState(JSON.parse(raw)) : null;
      } catch {
        return null;
      }
    },
    removeBucket(other) {
      try {
        storage.removeItem?.(other);
      } catch {}
    },
    setTheme(theme) {
      update((d) => {
        d.prefs = { ...d.prefs, theme, updatedAt: Date.now() };
      }, { silent: true });
    },
    reset() {
      state = emptyState();
      try {
        storage.removeItem?.(LEGACY_KEY);
      } catch {}
      persist();
      listeners.forEach((l) => l(state));
    },

    course(id) {
      return state.courses[id] || null;
    },
    ensureCourse(draft, id) {
      if (!draft.courses[id]) draft.courses[id] = { ...emptyCourse(), enrolledAt: Date.now() };
      return draft.courses[id];
    },
    visitLesson(courseId, lessonId) {
      update(
        (d) => {
          const c = api.ensureCourse(d, courseId);
          c.lastLesson = lessonId;
          c.lastAt = Date.now();
          d.recent = [{ course: courseId, lesson: lessonId, at: Date.now() }, ...d.recent.filter((r) => !(r.course === courseId && r.lesson === lessonId))].slice(0, MAX_RECENT);
        },
        { silent: true },
      );
    },
    setLessonComplete(courseId, lessonId, done = true) {
      update((d) => {
        const c = api.ensureCourse(d, courseId);
        const prev = c.lessons[lessonId];
        if (done && !prev) markDay(d, "lesson");
        // Strictly ordered times so "done → undone → done" resolves even within one millisecond.
        if (done) c.lessons[lessonId] = { completedAt: prev?.completedAt || Date.now(), at: Math.max(Date.now(), (c.undone[lessonId] || 0) + 1) };
        else if (prev) {
          delete c.lessons[lessonId];
          c.undone[lessonId] = Math.max(Date.now(), (prev.at || prev.completedAt || 0) + 1); // tombstone, so the un-mark syncs
        }
      });
    },
    recordCheck(courseId, lessonId, correct, total) {
      update((d) => {
        const c = api.ensureCourse(d, courseId);
        const prev = c.checks[lessonId];
        markDay(d, "practice");
        if (!prev || correct / total >= prev.correct / prev.total) c.checks[lessonId] = { correct, total, at: Date.now() };
      }, { silent: true });
    },
    recordPractice(entry) {
      update((d) => {
        d.practice = [{ id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`, at: Date.now(), ...entry }, ...d.practice].slice(0, MAX_PRACTICE);
        markDay(d, entry.kind === "assessment" ? "assessment" : "practice");
      }, { silent: true });
    },
    recordExercise(courseId, lessonId, passed, label) {
      update((d) => {
        const c = api.ensureCourse(d, courseId);
        const prev = c.exercises[lessonId];
        if (!prev || passed || !prev.passed) c.exercises[lessonId] = { passed: !!(passed || prev?.passed), at: Date.now() };
      }, { silent: true });
      api.recordPractice({ kind: "exercise", course: courseId, ref: lessonId, label, passed: !!passed });
    },
    recordAssessment(courseId, assessmentId, { percent, passed }, label) {
      update((d) => {
        const c = api.ensureCourse(d, courseId);
        const prev = c.assessments[assessmentId] || { best: 0, passed: false, attempts: 0, at: 0, passedAt: 0 };
        c.assessments[assessmentId] = {
          best: Math.max(prev.best, percent),
          passed: prev.passed || passed,
          attempts: prev.attempts + 1,
          at: Date.now(),
          passedAt: prev.passedAt || (passed ? Date.now() : 0),
        };
      });
      api.recordPractice({ kind: "assessment", course: courseId, ref: assessmentId, label, passed, score: percent });
    },
    setMilestone(courseId, milestoneId, done) {
      update((d) => {
        const c = api.ensureCourse(d, courseId);
        c.project.milestones[milestoneId] = { done: !!done, at: Date.now() };
      });
    },
    markCourseComplete(courseId) {
      update((d) => {
        const c = api.ensureCourse(d, courseId);
        if (!c.completedAt) c.completedAt = Date.now();
      });
    },
    /** `after`: save with a later time than this, so it replaces a copy from a device whose clock is ahead. */
    setNote(courseId, lessonId, text, after = 0) {
      update((d) => {
        const k = `${courseId}/${lessonId}`;
        d.notes[k] = { text: String(text).slice(0, MAX_NOTE), updatedAt: Math.max(Date.now(), (d.notes[k]?.updatedAt || 0) + 1, after + 1) };
      }, { silent: true });
    },
    getNote(courseId, lessonId) {
      return state.notes[`${courseId}/${lessonId}`]?.text || "";
    },
    isBookmarked(courseId, lessonId) {
      return !!state.bookmarks[`${courseId}/${lessonId}`]?.on;
    },
    toggleBookmark(courseId, lessonId) {
      const on = !api.isBookmarked(courseId, lessonId);
      update((d) => {
        d.bookmarks[`${courseId}/${lessonId}`] = { on, at: Date.now() };
      });
      return on;
    },
    setDisplayName(name) {
      update((d) => {
        d.profile = { ...d.profile, displayName: String(name).trim().slice(0, 80), updatedAt: Date.now() };
      });
    },
    /**
     * Fill an empty display name from the sign-in account WITHOUT bumping
     * profile.updatedAt, so this automatic default can never win a merge over a
     * real profile edit made on another device.
     */
    fillDisplayName(name) {
      if (state.profile.displayName || !name) return;
      update((d) => {
        d.profile = { ...d.profile, displayName: String(name).trim().slice(0, 80) };
      });
    },
    /** Save profile fields (merged over the current profile; normalised by state.js). */
    setProfile(patch) {
      update((d) => {
        d.profile = { ...d.profile, ...patch, updatedAt: Date.now() };
      });
    },
    /** Mascot display mode: "full" | "still" | "off" (synced preference). */
    setMascotMode(mode) {
      update((d) => {
        d.prefs = { ...d.prefs, mascot: mode, updatedAt: Date.now() };
      });
    },
    /** Certificates belong to accounts: never written to a guest's data. */
    saveCertificate(cert) {
      if (!key.startsWith(accountKey(""))) return;
      update((d) => {
        d.certificates[cert.courseId] = cert;
      });
    },
    saveLab(labId, data) {
      update((d) => {
        d.labs[labId] = { ...data, updatedAt: Math.max(Date.now(), (d.labs[labId]?.updatedAt || 0) + 1) };
      }, { silent: true });
    },

    /** An answer to a review question: moves its card along (see core/review.js). `fresh` adds a card from a lesson without counting a review. */
    recordReview(id, correct, { fresh = false } = {}) {
      update((d) => {
        const r = d.labs.review || {};
        const prev = r.cards?.[id];
        if (fresh && (prev || r.on === false)) return;
        d.labs.review = { ...r, cards: { ...r.cards, [id]: pack(schedule(prev ? unpack(prev) : null, correct)) }, updatedAt: Math.max(Date.now(), (r.updatedAt || 0) + 1) };
        if (!fresh) markDay(d, "review");
      }, { silent: true });
    },
    setReviewOn(on) {
      update((d) => {
        d.labs.review = { ...d.labs.review, on: !!on, onAt: Date.now(), updatedAt: Date.now() };
      });
    },
    setWeeklyGoal(days) {
      update((d) => {
        d.labs.activity = { ...d.labs.activity, goal: Math.max(1, Math.min(7, Math.round(days))), goalAt: Date.now(), updatedAt: Date.now() };
      });
    },

    /* legacy v1 → v2, run once; the v1 key is never deleted */
    hasLegacy() {
      try {
        // Only into the guest bucket, once per browser: never into each new account.
        return key === STORAGE_KEY && !!storage.getItem(LEGACY_KEY) && !storage.getItem(LEGACY_DONE_KEY) && !state.migratedFrom;
      } catch {
        return false;
      }
    },
    migrateFromLegacy(legacyMap) {
      if (key !== STORAGE_KEY) return null; // an account may have become current since hasLegacy()
      try {
        const v1 = JSON.parse(storage.getItem(LEGACY_KEY));
        if (!v1) return null;
        const migrated = migrateLegacy(v1, legacyMap);
        update((d) => Object.assign(d, mergeStates(d, migrated)));
        try {
          storage.setItem(LEGACY_DONE_KEY, String(Date.now()));
        } catch {}
        return migrated.migratedFrom;
      } catch {
        return null;
      }
    },
  };
  return api;
}
