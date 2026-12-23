// Verifies the faulty and fixed versions of every rules snippet used in debug questions and lesson bodies.
import { initializeTestEnvironment, assertSucceeds, assertFails } from "@firebase/rules-unit-testing";
import { doc, getDoc, setDoc, deleteDoc, serverTimestamp } from "firebase/firestore";
import { ref, uploadString, deleteObject } from "firebase/storage";
const out = [];
let n = 0;
async function env(rules, kind = "firestore") {
  const cfg = { projectId: `demo-dfa-dbg${n++}` };
  cfg[kind] = { rules, host: "127.0.0.1", port: kind === "firestore" ? 8180 : 9299 };
  return initializeTestEnvironment(cfg);
}
async function t(name, fn) { try { await fn(); out.push("PASS  " + name); } catch (e) { out.push("FAIL  " + name + " :: " + e.message); } }
const fs = (body) => `rules_version = '2';\nservice cloud.firestore {\n  match /databases/{database}/documents {\n${body}\n  }\n}`;

// D1: any signed-in user may write any profile
const d1bad = fs(`    match /users/{userId} {
      allow read: if request.auth != null && request.auth.uid == userId;
      allow write: if request.auth != null;
    }`);
const d1good = d1bad.replace("allow write: if request.auth != null;", "allow write: if request.auth != null && request.auth.uid == userId;");
for (const [label, rules, expectBobWrite] of [["D1 faulty", d1bad, true], ["D1 fixed", d1good, false]]) {
  const e = await env(rules);
  await t(`${label}: bob writes alice profile -> ${expectBobWrite}`, () => (expectBobWrite ? assertSucceeds : assertFails)(setDoc(doc(e.authenticatedContext("bob").firestore(), "users/alice"), { displayName: "pwned" })));
  await e.cleanup();
}

// D2: create rule reads resource instead of request.resource
const d2bad = fs(`    match /notes/{noteId} {
      allow read: if request.auth != null && resource.data.ownerId == request.auth.uid;
      allow create: if request.auth != null && resource.data.ownerId == request.auth.uid;
    }`);
const d2good = d2bad.replace("allow create: if request.auth != null && resource.data.ownerId", "allow create: if request.auth != null && request.resource.data.ownerId");
for (const [label, rules, expectOk] of [["D2 faulty", d2bad, false], ["D2 fixed", d2good, true]]) {
  const e = await env(rules);
  await t(`${label}: alice creates own note -> ${expectOk}`, () => (expectOk ? assertSucceeds : assertFails)(setDoc(doc(e.authenticatedContext("alice").firestore(), "notes/n1"), { ownerId: "alice" })));
  await e.cleanup();
}

// D3: recursive wildcard overrides narrow rule
const d3bad = fs(`    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /{document=**} {
      allow read: if request.auth != null;
    }`);
{
  const e = await env(d3bad);
  await t("D3 faulty: bob reads alice profile -> allowed", () => assertSucceeds(getDoc(doc(e.authenticatedContext("bob").firestore(), "users/alice"))));
  await e.cleanup();
}

// D5: hasAll instead of hasOnly lets extra keys through
const d5 = (fn) => fs(`    match /tasks/{taskId} {
      allow create: if request.auth != null
        && request.resource.data.keys().${fn}(['title', 'status'])
        && request.resource.data.title is string;
    }`);
for (const [label, rules, expectOk] of [["D5 faulty hasAll", d5("hasAll"), true], ["D5 fixed hasOnly", d5("hasOnly"), false]]) {
  const e = await env(rules);
  await t(`${label}: extra isAdmin key -> ${expectOk}`, () => (expectOk ? assertSucceeds : assertFails)(setDoc(doc(e.authenticatedContext("a").firestore(), "tasks/t1"), { title: "x", status: "todo", isAdmin: true })));
  await e.cleanup();
}

// D6: request.auth.role vs request.auth.token.role
const d6 = (expr) => fs(`    match /reports/{reportId} {
      allow read: if request.auth != null && ${expr} == 'admin';
    }`);
for (const [label, rules, expectOk] of [["D6 faulty", d6("request.auth.role"), false], ["D6 fixed", d6("request.auth.token.role"), true]]) {
  const e = await env(rules);
  await t(`${label}: admin claim reads -> ${expectOk}`, () => (expectOk ? assertSucceeds : assertFails)(getDoc(doc(e.authenticatedContext("ada", { role: "admin" }).firestore(), "reports/r1"))));
  await e.cleanup();
}

// D7: membership rule with get() on a path missing $(database)-style interpolation is a compile error; instead test the
// classic bug: checking membership of the wrong board (uses a literal instead of the wildcard variable)
const d7 = (p) => fs(`    match /boards/{boardId}/tasks/{taskId} {
      allow read: if request.auth != null
        && exists(/databases/$(database)/documents/boards/${p}/members/$(request.auth.uid));
    }`);
for (const [label, rules, expectOk] of [["D7 faulty literal", d7("boardId"), false], ["D7 fixed $(boardId)", d7("$(boardId)"), true]]) {
  const e = await env(rules);
  await e.withSecurityRulesDisabled(async (c) => { await setDoc(doc(c.firestore(), "boards/b1/members/ed"), { role: "editor" }); });
  await t(`${label}: member reads task -> ${expectOk}`, () => (expectOk ? assertSucceeds : assertFails)(getDoc(doc(e.authenticatedContext("ed").firestore(), "boards/b1/tasks/t1"))));
  await e.cleanup();
}

// D8 storage: write rule using request.resource also governs delete -> owner cannot delete
const s = (rule) => `rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /users/{userId}/avatar/{fileName} {
${rule}
    }
  }
}`;
const d8bad = s(`      allow write: if request.auth != null && request.auth.uid == userId
        && request.resource.size < 2 * 1024 * 1024;`);
{
  const e = await env(d8bad, "storage");
  const st = e.authenticatedContext("alice").storage();
  await t("D8 faulty: upload ok", () => assertSucceeds(uploadString(ref(st, "users/alice/avatar/a.png"), "x", "raw", { contentType: "image/png" })));
  await t("D8 faulty: owner delete denied", () => assertFails(deleteObject(ref(st, "users/alice/avatar/a.png"))));
  await e.cleanup();
}
// D9 storage: missing contentType check lets HTML through
{
  const e = await env(d8bad, "storage");
  await t("D9: without contentType check, html upload allowed", () => assertSucceeds(uploadString(ref(e.authenticatedContext("alice").storage(), "users/alice/avatar/x.html"), "<p>", "raw", { contentType: "text/html" })));
  await e.cleanup();
}
// D10: update rule that forgets immutability of createdBy
const d10 = (extra) => fs(`    match /tasks/{taskId} {
      allow create: if request.auth != null && request.resource.data.createdBy == request.auth.uid;
      allow update: if request.auth != null${extra};
    }`);
for (const [label, rules, expectOk] of [["D10 faulty", d10(""), true], ["D10 fixed", d10("\n        && request.resource.data.createdBy == resource.data.createdBy"), false]]) {
  const e = await env(rules);
  const db = e.authenticatedContext("mallory").firestore();
  await e.withSecurityRulesDisabled(async (c) => { await setDoc(doc(c.firestore(), "tasks/t1"), { createdBy: "ed", title: "a" }); });
  await t(`${label}: mallory rewrites createdBy -> ${expectOk}`, () => (expectOk ? assertSucceeds : assertFails)(setDoc(doc(db, "tasks/t1"), { createdBy: "mallory", title: "a" })));
  await e.cleanup();
}
// L13 sample: owner-only with request.auth == null for signed-out (null access) error -> deny
{
  const e = await env(fs(`    match /users/{userId} {
      allow read: if request.auth.uid == userId;
    }`));
  await t("L12: request.auth.uid on signed-out request errors -> denied", () => assertFails(getDoc(doc(e.unauthenticatedContext().firestore(), "users/alice"))));
  await e.cleanup();
}
// Size of string validation and timestamp
console.log(out.join("\n"));
process.exit(out.some((l) => l.startsWith("FAIL")) ? 1 : 0);
