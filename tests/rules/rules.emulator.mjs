/*
 * Behavioural Firestore rules tests against the local emulator.
 * Run:  npm run test:rules   (needs Java; downloads firebase-tools and
 * @firebase/rules-unit-testing via npx on first run). Not part of `npm run check`.
 */
import { test, after, before } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { initializeTestEnvironment, assertFails, assertSucceeds } from "@firebase/rules-unit-testing";
import { doc, getDoc, setDoc, deleteDoc, serverTimestamp } from "firebase/firestore";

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
