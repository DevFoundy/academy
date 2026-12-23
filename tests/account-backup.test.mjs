/* Import checks, certificate checklist, sign-in messages and the sync wording. */
import { test } from "node:test";
import assert from "node:assert/strict";
import { createStore } from "../src/core/store.js";
import { exportPayload, readBackup, previewImport, longestNotes } from "../src/core/backup.js";
import { certificateChecklist, tidyCertificateId, awardDraft, certificateFromAward, checkFingerprint, CERT_ID_PATTERN } from "../src/core/certificate.js";
import { certificateStatus } from "../src/core/progress.js";
import { describeSync, describeAuthError, inAppBrowser } from "../src/services/account.js";
import { loadCourse } from "../src/data/loader.js";
import { suggestFor } from "../src/views/about.js";

/** A certificate as claimCertificate() makes it, with a chosen date. */
const createCertificate = ({ issuedAt = Date.now(), evidence, ...draft }) => certificateFromAward({ ...awardDraft(draft), issuedAt }, { evidence });

const memoryStorage = () => {
  const data = {};
  return { getItem: (k) => data[k] ?? null, setItem: (k, v) => (data[k] = String(v)), removeItem: (k) => delete data[k] };
};
const learner = (fn) => {
  const s = createStore(memoryStorage());
  fn(s);
  return s.get();
};

test("an export reads back as exactly what was exported", () => {
  const state = learner((s) => {
    s.setLessonComplete("c1", "l1");
    s.setNote("c1", "l1", "hello");
    s.recordReview("c1/l1/abc", true, { fresh: true });
    s.toggleBookmark("c1", "l1");
  });
  const back = readBackup(JSON.stringify(exportPayload(state)));
  assert.deepEqual(back.state, state);
  assert.equal(back.dropped, 0);
  assert.ok(back.exportedAt > 0);
  assert.equal(previewImport(state, back.state).changes, false, "importing your own export changes nothing");
});

test("files that aren't Academy exports are refused with a reason, not imported as empty data", () => {
  for (const text of ["", "not json", "[]", "null", "{}", '{"state":{}}', '{"courses":[]}', '"x"']) assert.throws(() => readBackup(text), { code: "bad-import" }, text);
  assert.throws(() => readBackup(JSON.stringify({ schema: 3, state: { courses: {} } })), /newer version/);
  assert.throws(() => readBackup(JSON.stringify({ state: { courses: {}, labs: { x: { a: [[1]] } } } })), /can't store/);
});

test("malformed entries are left out and counted; the rest is kept", () => {
  const { state, dropped } = readBackup(JSON.stringify({ state: { courses: { good: { lessons: { a: { completedAt: 1 }, b: 7 } }, bad: "x" }, notes: { "g/a": { text: "ok", updatedAt: 1 }, "g/b": { text: { evil: 1 } } }, certificates: { good: { id: 5 } } } }));
  assert.deepEqual(Object.keys(state.courses), ["good"]);
  assert.deepEqual(Object.keys(state.courses.good.lessons), ["a"]);
  assert.deepEqual(Object.keys(state.notes), ["g/a"]);
  assert.deepEqual(state.certificates, {});
  assert.equal(dropped, 4);
});

test("import preview counts what is added, and merging keeps the newer note", () => {
  const here = learner((s) => (s.setLessonComplete("c1", "l1"), s.setNote("c1", "l1", "newer")));
  const file = structuredClone(here);
  file.notes["c1/l1"] = { text: "older", updatedAt: 1 };
  file.courses.c1.lessons.l2 = { completedAt: 5, at: 5 };
  const p = previewImport(here, file);
  assert.equal(p.added.lessons, 1);
  assert.equal(p.added.notes, 0);
  assert.equal(p.merged.notes["c1/l1"].text, "newer");
  assert.equal(longestNotes(p.merged)[0].key, "c1/l1");
});

test("the certificate checklist agrees with the rule that decides, and links to everything left", async () => {
  const course = await loadCourse("python-for-beginners");
  const fresh = certificateChecklist(course, null);
  assert.deepEqual(fresh.map((i) => i.key), ["lessons", "assessments", "final", "capstone"]);
  assert.ok(fresh.every((i) => i.done === 0 && i.left.every((x) => x.title && x.href.startsWith("#/learn/python-for-beginners/"))));
  const all = {
    lessons: Object.fromEntries(course.modules.flatMap((m) => m.lessons).map((l) => [l.id, { completedAt: 1 }])),
    assessments: Object.fromEntries([...course.modules.map((m) => m.id), "final"].map((id) => [id, { passed: true, best: 90, attempts: 1 }])),
    project: { milestones: Object.fromEntries(course.project.milestones.map((m) => [m.id, { done: true }])) },
  };
  assert.ok(certificateStatus(course, all).eligible && certificateChecklist(course, all).every((i) => !i.left.length));
  for (const spoil of [(c) => delete c.lessons[course.modules[0].lessons[0].id], (c) => delete c.assessments.final, (c) => delete c.assessments[course.modules[1].id], (c) => delete c.project.milestones[course.project.milestones[0].id]]) {
    const c = structuredClone(all);
    spoil(c);
    assert.equal(certificateStatus(course, c).eligible, false);
    assert.equal(certificateChecklist(course, c).reduce((n, i) => n + i.left.length, 0), 1);
  }
});

test("certificates issued before evidence was recorded still verify", async () => {
  // Made by the 2.0.0 code: no `v`, no evidence.
  const old = await createCertificate({ course: { id: "c", title: "C", skills: ["a"] }, name: "Sam", hours: 3, issuedAt: 1_700_000_000_000, randomBytes: new Uint8Array(10).fill(7) });
  assert.equal(old.v, undefined);
  assert.equal(old.fingerprint, "261e21aa2b75fa0f15515269d4134deb23837442094742c54162ee4aeef56c43");
  assert.ok(await checkFingerprint(old));
  assert.equal(await checkFingerprint({ ...old, name: "Someone else" }), false);
});

test("certificate IDs typed by hand are tidied", () => {
  assert.equal(tidyCertificateId(" dfa-7k2qd-m4x9t-ohb3w "), "DFA-7K2QD-M4X9T-0HB3W");
  assert.equal(tidyCertificateId("7K2QD M4X9T 0HBIW"), "DFA-7K2QD-M4X9T-0HB1W");
  assert.ok(CERT_ID_PATTERN.test(tidyCertificateId("dfa7k2qdm4x9tlhb3w")));
  assert.equal(CERT_ID_PATTERN.test(tidyCertificateId("DFA-123")), false);
  assert.equal(tidyCertificateId(undefined), "");
});

test("sync is described in plain words for every state", () => {
  const s = (sync, extra) => ({ configured: true, auth: "signed-in", sync, error: null, lastSyncedAt: Date.now() - 5 * 60_000, dirty: false, ...extra });
  const say = (state, env) => describeSync(state, { online: true, writable: true, unconfirmed: false, ...env });
  assert.deepEqual([say(s("synced")).title, say(s("synced")).tone], ["Synced 5 min ago", "ok"]);
  assert.equal(say(s("saving")).tone, "busy");
  assert.equal(say(s("synced"), { online: false }).tone, "offline");
  assert.match(say(s("synced", { dirty: true }), { online: false }).detail, /will sync when you reconnect/);
  assert.equal(say(s("offline")).retry, true);
  assert.deepEqual([say(s("error", { error: "Because" })).detail, say(s("error")).retry], ["Because", true]);
  assert.equal(say({ configured: true, auth: "signed-out" }).tone, "local");
  assert.match(say(s("synced"), { writable: false }).title, /Not being saved/);
});

test("every sign-in failure says what to do next, and in-app browsers are recognised", () => {
  const codes = ["auth/popup-blocked", "auth/popup-closed-by-user", "auth/cancelled-popup-request", "auth/network-request-failed", "auth/unauthorized-domain", "auth/web-storage-unsupported", "auth/operation-not-supported-in-this-environment", "academy/redirect-lost", "academy/sdk-unavailable", "academy/offline"];
  const fallback = describeAuthError({ code: "auth/never-heard-of-it" });
  for (const code of codes) assert.notEqual(describeAuthError({ code }), fallback, code);
  assert.match(fallback, /try again/);
  assert.equal(inAppBrowser("Mozilla/5.0 (iPhone) AppleWebKit Mobile Instagram 300.0"), "Instagram");
  assert.equal(inAppBrowser("Mozilla/5.0 (Linux; Android 14; Pixel 8 Build/x; wv) AppleWebKit Chrome/120"), "this app");
  assert.equal(inAppBrowser("Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1"), null);
  assert.equal(inAppBrowser("Mozilla/5.0 (Macintosh) AppleWebKit/537.36 Chrome/143.0 Safari/537.36"), null);
});

test("page not found suggests courses that resemble the address", () => {
  assert.ok(suggestFor("/course/pyton-basics").some((c) => /python/i.test(c.title)));
  assert.deepEqual(suggestFor("/"), []);
});
