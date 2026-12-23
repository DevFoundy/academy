import { readFileSync } from "node:fs";
import { initializeTestEnvironment, assertSucceeds, assertFails } from "@firebase/rules-unit-testing";
import { doc, getDoc, setDoc, updateDoc, deleteDoc, collection, getDocs, query, where, orderBy, limit,
  serverTimestamp, writeBatch, runTransaction, onSnapshot, addDoc, Timestamp } from "firebase/firestore";
import { ref, uploadString, getBytes, deleteObject } from "firebase/storage";

const results = [];
async function t(name, fn) {
  try { await fn(); results.push(["PASS", name]); }
  catch (e) { results.push(["FAIL", name + " :: " + (e && e.message)]); }
}

// ---------- Security rules tests (lesson 15 + capstone) ----------
const testEnv = await initializeTestEnvironment({
  projectId: "demo-dfa-rules",
  firestore: { rules: readFileSync("firestore.rules", "utf8"), host: "127.0.0.1", port: 8180 },
  storage: { rules: readFileSync("storage.rules", "utf8"), host: "127.0.0.1", port: 9299 },
});
await testEnv.clearFirestore();

await testEnv.withSecurityRulesDisabled(async (ctx) => {
  const db = ctx.firestore();
  await setDoc(doc(db, "boards/b1"), { name: "Launch", ownerId: "olivia" });
  await setDoc(doc(db, "boards/b1/members/olivia"), { role: "owner" });
  await setDoc(doc(db, "boards/b1/members/ed"), { role: "editor" });
  await setDoc(doc(db, "boards/b1/members/vic"), { role: "viewer" });
  await setDoc(doc(db, "boards/b1/tasks/t1"), { title: "Write brief", status: "todo", createdBy: "ed",
    createdAt: Timestamp.now(), updatedAt: Timestamp.now() });
  await setDoc(doc(db, "notes/n1"), { ownerId: "alice", text: "mine" });
  await setDoc(doc(db, "notes/n2"), { ownerId: "bob", text: "his" });
});

const as = (uid, claims = {}) => testEnv.authenticatedContext(uid, claims).firestore();
const anon = () => testEnv.unauthenticatedContext().firestore();
const task = (uid, extra = {}) => ({ title: "Ship it", status: "todo", createdBy: uid,
  createdAt: serverTimestamp(), updatedAt: serverTimestamp(), ...extra });

await t("users: owner can read own profile", () => assertSucceeds(getDoc(doc(as("alice"), "users/alice"))));
await t("users: other user denied", () => assertFails(getDoc(doc(as("bob"), "users/alice"))));
await t("users: signed-out denied", () => assertFails(getDoc(doc(anon(), "users/alice"))));
await t("notes: unfiltered query denied (rules are not filters)", () => assertFails(getDocs(collection(as("alice"), "notes"))));
await t("notes: filtered query allowed", () => assertSucceeds(getDocs(query(collection(as("alice"), "notes"), where("ownerId", "==", "alice")))));
await t("boards: member can read", () => assertSucceeds(getDoc(doc(as("vic"), "boards/b1"))));
await t("boards: non-member denied", () => assertFails(getDoc(doc(as("mallory"), "boards/b1"))));
await t("boards: admin claim can read", () => assertSucceeds(getDoc(doc(as("ada", { role: "admin" }), "boards/b1"))));
await t("boards: create with self as owner", () => assertSucceeds(setDoc(doc(as("zoe"), "boards/b2"), { name: "Z", ownerId: "zoe" })));
await t("boards: create for someone else denied", () => assertFails(setDoc(doc(as("zoe"), "boards/b3"), { name: "Z", ownerId: "olivia" })));
await t("boards+members: batch create board and owner member (getAfter)", async () => {
  const db = as("kim"); const b = writeBatch(db);
  b.set(doc(db, "boards/bk"), { name: "K", ownerId: "kim" });
  b.set(doc(db, "boards/bk/members/kim"), { role: "owner" });
  await assertSucceeds(b.commit());
});
await t("members: editor cannot promote self", () => assertFails(setDoc(doc(as("ed"), "boards/b1/members/ed"), { role: "owner" })));
await t("members: owner can add member", () => assertSucceeds(setDoc(doc(as("olivia"), "boards/b1/members/newbie"), { role: "viewer" })));
await t("tasks: member can list tasks", () => assertSucceeds(getDocs(collection(as("vic"), "boards/b1/tasks"))));
await t("tasks: editor create valid", () => assertSucceeds(setDoc(doc(as("ed"), "boards/b1/tasks/t2"), task("ed"))));
await t("tasks: viewer create denied", () => assertFails(setDoc(doc(as("vic"), "boards/b1/tasks/t3"), task("vic"))));
await t("tasks: non-member create denied (get on missing doc)", () => assertFails(setDoc(doc(as("mallory"), "boards/b1/tasks/t4"), task("mallory"))));
await t("tasks: extra key denied (hasOnly)", () => assertFails(setDoc(doc(as("ed"), "boards/b1/tasks/t5"), task("ed", { isAdmin: true }))));
await t("tasks: bad status denied", () => assertFails(setDoc(doc(as("ed"), "boards/b1/tasks/t6"), task("ed", { status: "blocked" }))));
await t("tasks: empty title denied", () => assertFails(setDoc(doc(as("ed"), "boards/b1/tasks/t7"), task("ed", { title: "" }))));
await t("tasks: long title denied", () => assertFails(setDoc(doc(as("ed"), "boards/b1/tasks/t8"), task("ed", { title: "x".repeat(201) }))));
await t("tasks: title number denied", () => assertFails(setDoc(doc(as("ed"), "boards/b1/tasks/t9"), task("ed", { title: 42 }))));
await t("tasks: client timestamp denied", () => assertFails(setDoc(doc(as("ed"), "boards/b1/tasks/t10"), task("ed", { updatedAt: Timestamp.fromMillis(0) }))));
await t("tasks: spoofed createdBy denied", () => assertFails(setDoc(doc(as("ed"), "boards/b1/tasks/t11"), task("olivia"))));
await t("tasks: missing required key denied (hasAll)", async () => {
  const d = task("ed"); delete d.status;
  await assertFails(setDoc(doc(as("ed"), "boards/b1/tasks/t12"), d));
});
await t("tasks: update status ok", () => assertSucceeds(updateDoc(doc(as("ed"), "boards/b1/tasks/t1"), { status: "doing", updatedAt: serverTimestamp() })));
await t("tasks: update changing createdBy denied", () => assertFails(updateDoc(doc(as("olivia"), "boards/b1/tasks/t1"), { createdBy: "olivia", updatedAt: serverTimestamp() })));
await t("tasks: update without updatedAt denied", () => assertFails(updateDoc(doc(as("ed"), "boards/b1/tasks/t1"), { status: "done" })));
await t("tasks: editor deletes others' task denied", () => assertFails(deleteDoc(doc(as("olivia"), "boards/b1/tasks/t1"))));
await t("tasks: admin delete ok", () => assertSucceeds(deleteDoc(doc(as("ada", { role: "admin" }), "boards/b1/tasks/t2"))));

// Storage rules
const st = (uid) => testEnv.authenticatedContext(uid).storage();
await t("storage: owner uploads image", () => assertSucceeds(uploadString(ref(st("alice"), "users/alice/avatar/me.png"), "fakepng", "raw", { contentType: "image/png" })));
await t("storage: other user upload denied", () => assertFails(uploadString(ref(st("bob"), "users/alice/avatar/x.png"), "x", "raw", { contentType: "image/png" })));
await t("storage: non-image denied", () => assertFails(uploadString(ref(st("alice"), "users/alice/avatar/a.html"), "<p>", "raw", { contentType: "text/html" })));
await t("storage: >2MiB denied", () => assertFails(uploadString(ref(st("alice"), "users/alice/avatar/big.png"), "x".repeat(2 * 1024 * 1024 + 1), "raw", { contentType: "image/png" })));
await t("storage: signed-in read ok", () => assertSucceeds(getBytes(ref(st("bob"), "users/alice/avatar/me.png"))));
await t("storage: owner delete ok", () => assertSucceeds(deleteObject(ref(st("alice"), "users/alice/avatar/me.png"))));

await testEnv.cleanup();

for (const r of results) console.log(r.join("  "));
const fails = results.filter((r) => r[0] === "FAIL").length;
console.log(`rules: ${results.length - fails}/${results.length} passed`);
results.length = 0;
const { runClient } = await import("./client.mjs");
const c = await runClient(t, results);
for (const r of results) console.log(r.join("  "));
const f2 = results.filter((r) => r[0] === "FAIL").length;
console.log(`client: ${results.length - f2}/${results.length} passed`);
process.exit(fails + f2 ? 1 : 0);
