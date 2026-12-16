import { initializeApp } from "firebase/app";
import { getAuth, connectAuthEmulator, createUserWithEmailAndPassword, signInWithEmailAndPassword,
  onAuthStateChanged, signOut } from "firebase/auth";
import { getFirestore, connectFirestoreEmulator, doc, setDoc, getDoc, updateDoc, collection, query, where,
  orderBy, limit, getDocs, onSnapshot, serverTimestamp, addDoc, writeBatch, runTransaction, increment } from "firebase/firestore";
import { getStorage, connectStorageEmulator, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { getFunctions, connectFunctionsEmulator, httpsCallable } from "firebase/functions";
import { createRequire } from "node:module";
const require = createRequire(new URL("./functions/package.json", import.meta.url));
const { initializeApp: adminInit } = require("firebase-admin/app");
const { getAuth: adminAuth } = require("firebase-admin/auth");
const { getFirestore: adminDb } = require("firebase-admin/firestore");

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const assert = (c, m) => { if (!c) throw new Error(m || "assertion failed"); };

export async function runClient(t) {
  // Lesson 3: placeholder config + emulators
  const firebaseConfig = { apiKey: "demo-api-key", authDomain: "demo-dfa-course.firebaseapp.com", projectId: "demo-dfa-course" };
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);
  const functions = getFunctions(app);
  connectAuthEmulator(auth, "http://127.0.0.1:9199", { disableWarnings: true });
  connectFirestoreEmulator(db, "127.0.0.1", 8180);
  connectFunctionsEmulator(functions, "127.0.0.1", 5101);

  adminInit({ projectId: "demo-dfa-course" });
  const aauth = adminAuth(); const adb = adminDb();

  // Lesson 4: auth state listener + sign up/in
  const states = [];
  const unsub = onAuthStateChanged(auth, (user) => states.push(user ? user.email : null));
  await t("auth: create user with email/password", async () => {
    const cred = await createUserWithEmailAndPassword(auth, "ada@example.com", "correct-horse-battery");
    assert(cred.user.uid);
  });
  await t("auth: sign out then sign in", async () => {
    await signOut(auth);
    const cred = await signInWithEmailAndPassword(auth, "ada@example.com", "correct-horse-battery");
    assert(cred.user.email === "ada@example.com");
  });
  await t("auth: wrong password rejected", async () => {
    let code = null;
    try { await signInWithEmailAndPassword(auth, "ada@example.com", "nope-nope-nope"); } catch (e) { code = e.code; }
    console.log("    wrong-password code:", code);
    assert(code && code.startsWith("auth/"));
  });
  await sleep(200);
  await t("auth: listener saw null then user", () => { console.log("    states:", JSON.stringify(states)); assert(states.includes("ada@example.com")); });
  // re-sign in after failed attempt (failed attempt does not sign out)
  const uid = auth.currentUser.uid;

  // Lesson 5: verify ID token on server with Admin SDK
  await t("admin: verifyIdToken returns uid", async () => {
    const token = await auth.currentUser.getIdToken();
    const decoded = await aauth.verifyIdToken(token);
    assert(decoded.uid === uid && decoded.aud === "demo-dfa-course", JSON.stringify({ aud: decoded.aud, iss: decoded.iss }));
    console.log("    iss:", decoded.iss);
  });

  // Lesson 6 + 16: custom claims via callable; non-admin denied
  await t("callable: non-admin gets permission-denied", async () => {
    let code = null;
    try { await httpsCallable(functions, "setRole")({ uid, role: "admin" }); } catch (e) { code = e.code; }
    console.log("    code:", code);
    assert(code === "functions/permission-denied");
  });
  await t("claims: bootstrap admin with Admin SDK, force refresh", async () => {
    await aauth.setCustomUserClaims(uid, { role: "admin" });
    const before = await auth.currentUser.getIdTokenResult();
    const after = await auth.currentUser.getIdTokenResult(true);
    console.log("    before:", before.claims.role, "after:", after.claims.role);
    assert(after.claims.role === "admin");
  });
  await t("callable: admin sets role for another user", async () => {
    const other = await aauth.createUser({ email: "bo@example.com", password: "another-long-pass" });
    const res = await httpsCallable(functions, "setRole")({ uid: other.uid, role: "member" });
    assert(res.data.role === "member");
    const u = await aauth.getUser(other.uid);
    assert(u.customClaims.role === "member");
  });
  await t("claims: setCustomUserClaims replaces the whole object", async () => {
    const u = await aauth.createUser({ email: "cy@example.com", password: "yet-another-pass" });
    await aauth.setCustomUserClaims(u.uid, { role: "admin" });
    await aauth.setCustomUserClaims(u.uid, { team: "x" });
    const claims = (await aauth.getUser(u.uid)).customClaims;
    console.log("    claims after second call:", JSON.stringify(claims));
    assert(claims.team === "x" && !("role" in claims));
  });
  await t("callable: invalid role -> invalid-argument", async () => {
    let code = null;
    try { await httpsCallable(functions, "setRole")({ uid, role: "superuser" }); } catch (e) { code = e.code; }
    assert(code === "functions/invalid-argument", code);
  });

  // Lessons 8-11 and capstone: board, members, tasks
  await t("firestore: batch create board + owner membership", async () => {
    const batch = writeBatch(db);
    batch.set(doc(db, "boards/launch"), { name: "Launch", ownerId: uid, taskCount: 0 });
    batch.set(doc(db, "boards/launch/members", uid), { role: "owner" });
    await batch.commit();
  });
  let seen = [];
  const stop = onSnapshot(query(collection(db, "boards/launch/tasks"), where("status", "==", "todo")), (snap) => {
    seen.push(snap.docChanges().map((c) => c.type + ":" + c.doc.id).join(","));
  });
  await t("firestore: create tasks with serverTimestamp", async () => {
    for (const [id, title, status] of [["t1", "Write brief", "todo"], ["t2", "Design logo", "doing"], ["t3", "Book venue", "todo"]]) {
      await setDoc(doc(db, "boards/launch/tasks", id), { title, status, createdBy: uid, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
    }
  });
  await sleep(500);
  await t("firestore: onSnapshot delivered changes", () => { console.log("    snapshots:", JSON.stringify(seen)); assert(seen.join(",").includes("added:t3")); });
  await t("firestore: update moves doc out of listener's result", async () => {
    await updateDoc(doc(db, "boards/launch/tasks/t1"), { status: "done", updatedAt: serverTimestamp() });
    await sleep(400);
    console.log("    snapshots:", JSON.stringify(seen));
    assert(seen.join(",").includes("removed:t1"));
  });
  stop();
  await t("firestore: query with where + orderBy + limit", async () => {
    const q = query(collection(db, "boards/launch/tasks"), where("status", "in", ["todo", "doing"]), orderBy("title"), limit(10));
    const snap = await getDocs(q);
    console.log("    titles:", snap.docs.map((d) => d.data().title));
    assert(snap.size === 2);
  });
  await t("functions trigger: taskCount incremented once per task", async () => {
    let count = 0;
    for (let i = 0; i < 30; i++) { await sleep(500); count = (await getDoc(doc(db, "boards/launch"))).data().taskCount; if (count === 3) break; }
    console.log("    taskCount:", count);
    assert(count === 3, "count " + count);
  });
  await t("firestore: transaction reassigns task (reads before writes)", async () => {
    await runTransaction(db, async (tx) => {
      const ref = doc(db, "boards/launch/tasks/t3");
      const snap = await tx.get(ref);
      if (!snap.exists()) throw new Error("Task was deleted");
      if (snap.data().status === "done") throw new Error("Task already finished");
      tx.update(ref, { assigneeId: uid, updatedAt: serverTimestamp() });
    });
    assert((await getDoc(doc(db, "boards/launch/tasks/t3"))).data().assigneeId === uid);
  });
  await t("firestore: rules reject extra field from real client SDK", async () => {
    let code = null;
    try { await setDoc(doc(db, "boards/launch/tasks/t9"), { title: "x", status: "todo", createdBy: uid, createdAt: serverTimestamp(), updatedAt: serverTimestamp(), priority: 1 }); } catch (e) { code = e.code; }
    assert(code === "permission-denied", code);
  });
  await t("firestore: denormalised fan-out batch (display name)", async () => {
    await setDoc(doc(db, "users", uid), { displayName: "Ada" });
    const batch = writeBatch(db);
    batch.update(doc(db, "users", uid), { displayName: "Ada L." });
    batch.update(doc(db, "boards/launch"), { ownerName: "Ada L." });
    await batch.commit();
    assert((await getDoc(doc(db, "boards/launch"))).data().ownerName === "Ada L.");
  });

  // Lesson 17: HTTP function with secret from .secret.local
  await t("http function: secret checked", async () => {
    const url = "http://127.0.0.1:5101/demo-dfa-course/us-central1/webhook";
    const bad = await fetch(url, { headers: { "x-webhook-token": "wrong" } });
    const good = await fetch(url, { headers: { "x-webhook-token": "dev-only-change-me" } });
    const body = await good.json();
    console.log("    statuses:", bad.status, good.status, JSON.stringify(body));
    assert(bad.status === 401 && good.status === 200 && body.maxTitleLength === 200);
  });

  // Lesson 5: callable whoAmI + HTTP requireUser
  await t("callable whoAmI returns uid", async () => {
    const r = await httpsCallable(functions, "whoAmI")({});
    assert(r.data.uid === uid);
  });
  await t("http requireUser: bearer token -> uid, none -> 401", async () => {
    const url = "http://127.0.0.1:5101/demo-dfa-course/us-central1/api";
    const idToken = await auth.currentUser.getIdToken();
    const ok = await fetch(url, { headers: { Authorization: `Bearer ${idToken}` } });
    const none = await fetch(url);
    const forged = await fetch(url, { headers: { Authorization: "Bearer not.a.token" } });
    console.log("    statuses:", ok.status, none.status, forged.status);
    assert(ok.status === 200 && (await ok.json()).uid === uid && none.status === 401 && forged.status === 401);
  });
  await t("callable non-HttpsError -> internal", async () => {
    let code = null, msg = null;
    try { await httpsCallable(functions, "boom")({}); } catch (e) { code = e.code; msg = e.message; }
    console.log("    code/message:", code, msg);
    assert(code === "functions/internal" && !String(msg).includes("secret"));
  });
  // Lesson 18: client upload with real SDK against storage emulator + rules
  await t("storage client: uploadBytes + getDownloadURL", async () => {
    const storage = getStorage(app, "gs://demo-dfa-course.appspot.com");
    connectStorageEmulator(storage, "127.0.0.1", 9299);
    const fileRef = ref(storage, `users/${uid}/avatar/me.png`);
    await uploadBytes(fileRef, new Uint8Array([137, 80, 78, 71]), { contentType: "image/png" });
    const url = await getDownloadURL(fileRef);
    console.log("    url host:", new URL(url).host);
    let denied = false;
    try { await uploadBytes(ref(storage, `users/${uid}/avatar/x.html`), new Uint8Array([60]), { contentType: "text/html" }); } catch (e) { denied = e.code === "storage/unauthorized"; }
    assert(url && denied);
  });
  // Lesson 8/11: addDoc + pending writes metadata
  await t("addDoc + hasPendingWrites on local snapshot", async () => {
    const flags = [];
    const stop2 = onSnapshot(collection(db, "boards/launch/tasks"), (s) => flags.push(s.metadata.hasPendingWrites));
    await sleep(300);
    const r = await addDoc(collection(db, "boards/launch/tasks"), { title: "Order badges", status: "todo", createdBy: uid, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
    await sleep(400); stop2();
    console.log("    id length:", r.id.length, "pending flags:", JSON.stringify(flags));
    assert(flags.includes(true) && flags[flags.length - 1] === false);
  });

  // Account deletion routine (lesson 19)
  await t("deletion: admin deletes user data then account", async () => {
    await adb.recursiveDelete(adb.doc(`users/${uid}`));
    await aauth.deleteUser(uid);
    let gone = false; try { await aauth.getUser(uid); } catch (e) { gone = e.code === "auth/user-not-found"; }
    assert(gone);
  });
  unsub();
}
