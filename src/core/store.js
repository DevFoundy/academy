/*
 * Browser persistence for learner state (localStorage), with subscribers.
 * The pure shape/merge/migration logic lives in state.js.
 */
import { emptyState, normalizeState, emptyCourse, MAX_RECENT, MAX_PRACTICE, migrateLegacy, mergeStates } from "./state.js";

export const STORAGE_KEY = "devfoundy-academy:v2";
export const LEGACY_KEY = "devfoundy-academy-v1";
export const THEME_KEY = "devfoundy-theme"; // shared with devfoundy.github.io/DevFoundy

export function createStore(storage = globalThis.localStorage) {
  let state = emptyState();
  let writable = true;
  let replacingFromSync = false;
  const listeners = new Set();
  const persistHooks = new Set();

  function read() {
    try {
      const raw = storage.getItem(STORAGE_KEY);
      state = raw ? normalizeState(JSON.parse(raw)) : emptyState();
    } catch {
      state = emptyState();
    }
    return state;
  }

  function persist() {
    try {
      storage.setItem(STORAGE_KEY, JSON.stringify(state));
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
        if (done) c.lessons[lessonId] = c.lessons[lessonId] || { completedAt: Date.now() };
        else delete c.lessons[lessonId];
      });
    },
    recordCheck(courseId, lessonId, correct, total) {
      update((d) => {
        const c = api.ensureCourse(d, courseId);
        const prev = c.checks[lessonId];
        if (!prev || correct / total >= prev.correct / prev.total) c.checks[lessonId] = { correct, total, at: Date.now() };
      }, { silent: true });
    },
    recordPractice(entry) {
      update((d) => {
        d.practice = [{ id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`, at: Date.now(), ...entry }, ...d.practice].slice(0, MAX_PRACTICE);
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
    setNote(courseId, lessonId, text) {
      update((d) => {
        d.notes[`${courseId}/${lessonId}`] = { text: String(text).slice(0, 20000), updatedAt: Date.now() };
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
        d.profile = { displayName: String(name).trim().slice(0, 80), updatedAt: Date.now() };
      });
    },
    saveCertificate(cert) {
      update((d) => {
        d.certificates[cert.courseId] = cert;
      });
    },
    saveLab(labId, data) {
      update((d) => {
        d.labs[labId] = { ...data, updatedAt: Date.now() };
      }, { silent: true });
    },

    /* legacy v1 → v2, run once; the v1 key is never deleted */
    hasLegacy() {
      try {
        return !!storage.getItem(LEGACY_KEY) && !state.migratedFrom;
      } catch {
        return false;
      }
    },
    migrateFromLegacy(legacyMap) {
      try {
        const v1 = JSON.parse(storage.getItem(LEGACY_KEY));
        if (!v1) return null;
        const migrated = migrateLegacy(v1, legacyMap);
        update((d) => Object.assign(d, mergeStates(d, migrated)));
        return migrated.migratedFrom;
      } catch {
        return null;
      }
    },
  };
  return api;
}
