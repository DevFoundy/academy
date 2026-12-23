/*
 * Reading an exported file back in. Pure: no DOM, no storage.
 *
 * Importing merges, so a bad file can't be undone by importing a good one.
 * Everything is therefore checked, and shown to the learner, before it touches
 * their data. Entries with the wrong shape are left out and counted.
 */
import { normalizeState, mergeStates, sameState, canonicalJSON } from "./state.js";
import { byteLength, hasNestedArray, MAX_DOC_BYTES } from "./sync-engine.js";

export const MAX_FILE_BYTES = 5_000_000;

const isMap = (v) => !!v && typeof v === "object" && !Array.isArray(v);
const fail = (message) => {
  throw Object.assign(new Error(message), { code: "bad-import" });
};

export function exportPayload(state, now = new Date()) {
  return { exportedAt: now.toISOString(), app: "DevFoundy Academy", schema: 2, state };
}

/** Keep entries that `ok` accepts; report how many were dropped. */
function only(map, ok, dropped) {
  const out = {};
  for (const [k, v] of Object.entries(isMap(map) ? map : {})) {
    if (k !== "__proto__" && ok(v)) out[k] = v;
    else dropped.n++;
  }
  return out;
}

/**
 * Text of a file → { state, exportedAt, dropped }. Throws an Error whose
 * message can be shown to the learner.
 */
export function readBackup(text) {
  if (byteLength(text) > MAX_FILE_BYTES) fail("That file is too big to be an Academy export.");
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    fail("That isn't a file the Academy can read. Choose the .json file you got from “Export my data”.");
  }
  const raw = isMap(data?.state) ? data.state : data;
  if (!isMap(raw) || !isMap(raw.courses)) fail("That file isn't an Academy export. Choose the .json file you got from “Export my data”.");
  if (Number(data.schema || raw.version) > 2) fail("That file comes from a newer version of the Academy. Reload this page, then try again.");

  const dropped = { n: 0 };
  const state = normalizeState({ ...raw, courses: only(raw.courses, isMap, dropped) });
  for (const c of Object.values(state.courses)) {
    for (const part of ["lessons", "checks", "exercises", "assessments"]) c[part] = only(c[part], isMap, dropped);
    c.undone = only(c.undone, Number.isFinite, dropped);
    c.project.milestones = only(c.project.milestones, isMap, dropped);
  }
  state.notes = only(state.notes, (n) => isMap(n) && typeof n.text === "string", dropped);
  state.bookmarks = only(state.bookmarks, isMap, dropped);
  state.labs = only(state.labs, isMap, dropped);
  state.certificates = only(state.certificates, (c) => isMap(c) && ["id", "name", "courseTitle"].every((k) => typeof c[k] === "string") && Number.isFinite(c.issuedAt), dropped);
  // An account can't store lists inside lists, so one here would stop sync for good.
  if (hasNestedArray(state)) fail("That file has been changed in a way the Academy can't store. Nothing was imported.");
  const when = Date.parse(data.exportedAt);
  return { state, exportedAt: Number.isFinite(when) ? when : 0, dropped: dropped.n };
}

/** Everything countable in a state, for "what's in this file" and "what's on this device". */
export function countState(state) {
  const courses = Object.values(state.courses);
  const sum = (fn) => courses.reduce((n, c) => n + fn(c), 0);
  return {
    courses: courses.length,
    lessons: sum((c) => Object.keys(c.lessons).length),
    assessments: sum((c) => Object.values(c.assessments).filter((a) => a.passed).length),
    notes: Object.values(state.notes).filter((n) => n?.text?.trim()).length,
    bookmarks: Object.values(state.bookmarks).filter((b) => b?.on).length,
    certificates: Object.keys(state.certificates).length,
    reviews: Object.keys(state.labs.review?.cards || {}).length,
    days: Object.keys(state.labs.activity?.days || {}).length,
  };
}

/** What importing would do: counts in the file, how much each grows, and whether anything changes at all. */
export function previewImport(current, incoming) {
  const merged = mergeStates(current, incoming);
  const [before, after, file] = [countState(current), countState(merged), countState(incoming)];
  const added = Object.fromEntries(Object.keys(after).map((k) => [k, after[k] - before[k]]));
  return { merged, file, added, changes: !sameState(merged, current), tooLarge: byteLength(canonicalJSON(merged)) > MAX_DOC_BYTES };
}

/** The longest notes, for a learner whose data no longer fits in an account. */
export function longestNotes(state, limit = 3) {
  return Object.entries(state.notes)
    .map(([key, n]) => ({ key, bytes: byteLength(n?.text || "") }))
    .sort((a, b) => b.bytes - a.bytes)
    .slice(0, limit);
}
