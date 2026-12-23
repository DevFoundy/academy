/*
 * Behavioural Firestore rules tests against the local emulator.
 * Run:  npm run test:rules   (needs Java; downloads firebase-tools and
 * @firebase/rules-unit-testing via npx on first run). Not part of `npm run check`.
 */
import { test, after, before } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { initializeTestEnvironment, assertFails, assertSucceeds } from "@firebase/rules-unit-testing";
import { collection, doc, getDoc, getDocs, setDoc, updateDoc, deleteDoc, serverTimestamp } from "firebase/firestore";

let env;
const state = { version: 2, courses: { c1: { lessons: { a: { completedAt: 1 } } } }, notes: {}, bookmarks: {}, recent: [], practice: [], certificates: {}, labs: {}, prefs: { theme: "", updatedAt: 0 }, profile: { displayName: "", updatedAt: 0 }, migratedFrom: null, updatedAt: 1 };
const docData = (rev, extra = {}) => ({ schema: 2, rev, updatedAt: serverTimestamp(), state, ...extra });

before(async () => {
  env = await initializeTestEnvironment({ projectId: "demo-academy", firestore: { rules: readFileSync(new URL("../../firestore.rules", import.meta.url), "utf8") } });
});
after(() => env?.cleanup());

test("owner can create, read, update (rev+1) and delete their own doc", async () => {
  const db = env.authenticatedContext("alice").firestore();
  await assertSucceeds(setDoc(doc(db, "users/alice"), docData(1)));
  await assertSucceeds(getDoc(doc(db, "users/alice")));
  await assertSucceeds(setDoc(doc(db, "users/alice"), docData(2)));
  await assertSucceeds(deleteDoc(doc(db, "users/alice")));
});

test("another learner cannot read or write someone else's progress", async () => {
  await env.withSecurityRulesDisabled((ctx) => setDoc(doc(ctx.firestore(), "users/alice"), { schema: 2, rev: 1, updatedAt: new Date(), state }));
  const bob = env.authenticatedContext("bob").firestore();
  await assertFails(getDoc(doc(bob, "users/alice")));
  await assertFails(setDoc(doc(bob, "users/alice"), docData(2)));
  await assertFails(deleteDoc(doc(bob, "users/alice")));
  const anon = env.unauthenticatedContext().firestore();
  await assertFails(getDoc(doc(anon, "users/alice")));
});

test("stale revisions, bad shapes and client timestamps are rejected", async () => {
  await env.withSecurityRulesDisabled((ctx) => setDoc(doc(ctx.firestore(), "users/carol"), { schema: 2, rev: 5, updatedAt: new Date(), state }));
  const db = env.authenticatedContext("carol").firestore();
  await assertFails(setDoc(doc(db, "users/carol"), docData(5)));
  await assertFails(setDoc(doc(db, "users/carol"), docData(3)));
  await assertFails(setDoc(doc(db, "users/carol"), docData(6, { extra: true })));
  await assertFails(setDoc(doc(db, "users/carol"), { ...docData(6), updatedAt: new Date(0) }));
  await assertFails(setDoc(doc(db, "users/carol"), docData(6, { state: { ...state, isAdmin: true } })));
  await assertSucceeds(setDoc(doc(db, "users/carol"), docData(6)));
});

test("clients can't write verified certificates", async () => {
  const db = env.authenticatedContext("alice").firestore();
  await assertFails(setDoc(doc(db, "certificates/DFA-1"), { kind: "verified" }));
  await assertSucceeds(getDoc(doc(db, "certificates/DFA-1")));
});

/* ------------------------------------------------------------ certificates */
const finished = { completedAt: 5, lessons: { a: { completedAt: 1 } }, assessments: { final: { passed: true, best: 90 } } };
const award = (extra = {}) => ({ id: "DFA-01234-56789-ABCDE", courseId: "c1", courseTitle: "Course", name: "Ana", skills: ["x"], hours: 5, issuedAt: serverTimestamp(), ...extra });
const seed = (uid, courses) => env.withSecurityRulesDisabled((ctx) => setDoc(doc(ctx.firestore(), `users/${uid}`), { schema: 2, rev: 1, updatedAt: new Date(), state: { ...state, courses } }));

test("a learner can claim one certificate for a course their account shows as finished, and never change it", async () => {
  await seed("dina", { c1: finished });
  const db = env.authenticatedContext("dina").firestore();
  const at = doc(db, "users/dina/awards/c1");
  await assertSucceeds(setDoc(at, award()));
  await assertSucceeds(getDoc(at));
  await assertFails(setDoc(at, award({ name: "Someone else" })));
  await assertFails(updateDoc(at, { name: "Someone else" }));
  await assertSucceeds(getDocs(collection(db, "users/dina/awards")));
  await assertSucceeds(deleteDoc(at)); // account deletion
});

test("guests and other learners can't claim, read or delete a learner's certificates", async () => {
  await seed("erik", { c1: finished });
  for (const ctx of [env.unauthenticatedContext(), env.authenticatedContext("mallory")]) {
    const at = doc(ctx.firestore(), "users/erik/awards/c1");
    await assertFails(setDoc(at, award()));
    await assertFails(getDoc(at));
    await assertFails(deleteDoc(at));
  }
});

test("no certificate without a finished course in the account", async () => {
  const at = (uid) => doc(env.authenticatedContext(uid).firestore(), `users/${uid}/awards/c1`);
  await assertFails(setDoc(at("no-doc"), award()));
  const cases = {
    "not-started": {},
    "other-course": { c2: finished },
    "no-completion": { c1: { ...finished, completedAt: 0 } },
    "no-final": { c1: { ...finished, assessments: {} } },
    "failed-final": { c1: { ...finished, assessments: { final: { passed: false } } } },
  };
  for (const [uid, courses] of Object.entries(cases)) {
    await seed(uid, courses);
    await assertFails(setDoc(at(uid), award()));
  }
});

test("a certificate record must have the exact shape and the server's date", async () => {
  await seed("fay", { c1: finished });
  const at = doc(env.authenticatedContext("fay").firestore(), "users/fay/awards/c1");
  for (const bad of [{ courseId: "c2" }, { id: "nope" }, { name: "" }, { name: "x".repeat(81) }, { issuedAt: new Date(0) }, { kind: "verified" }, { skills: "x" }, { hours: "5" }]) await assertFails(setDoc(at, award(bad)));
  await assertSucceeds(setDoc(at, award({ hours: null })));
});
