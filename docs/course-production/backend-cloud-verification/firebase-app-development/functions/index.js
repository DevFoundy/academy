import { onDocumentCreated } from "firebase-functions/v2/firestore";
import { onCall, onRequest, HttpsError } from "firebase-functions/v2/https";
import { defineSecret, defineInt } from "firebase-functions/params";
import { initializeApp } from "firebase-admin/app";
import { getFirestore, FieldValue } from "firebase-admin/firestore";
import { getAuth } from "firebase-admin/auth";

initializeApp();
const db = getFirestore();

const webhookToken = defineSecret("WEBHOOK_TOKEN");
const maxTitleLength = defineInt("MAX_TITLE_LENGTH", { default: 200 });

// Trigger: keep a denormalised task counter on the board, idempotently.
export const onTaskCreated = onDocumentCreated("boards/{boardId}/tasks/{taskId}", async (event) => {
  const { boardId } = event.params;
  const marker = db.doc(`processedEvents/${event.id}`);
  const board = db.doc(`boards/${boardId}`);
  await db.runTransaction(async (tx) => {
    const seen = await tx.get(marker);
    if (seen.exists) return; // retried delivery: already counted
    tx.set(marker, { at: FieldValue.serverTimestamp() });
    tx.update(board, { taskCount: FieldValue.increment(1) });
  });
});

// Callable: only admins may grant roles.
export const setRole = onCall(async (request) => {
  if (!request.auth) {
    throw new HttpsError("unauthenticated", "Sign in first.");
  }
  if (request.auth.token.role !== "admin") {
    throw new HttpsError("permission-denied", "Admins only.");
  }
  const { uid, role } = request.data;
  if (!["admin", "member"].includes(role)) {
    throw new HttpsError("invalid-argument", "Unknown role.");
  }
  await getAuth().setCustomUserClaims(uid, { role });
  return { uid, role };
});

// HTTP: a webhook guarded by a shared secret from Secret Manager.
export const webhook = onRequest({ secrets: [webhookToken] }, (req, res) => {
  if (req.get("x-webhook-token") !== webhookToken.value()) {
    res.status(401).send("unauthorised");
    return;
  }
  res.json({ ok: true, maxTitleLength: maxTitleLength.value() });
});

// Lesson 5: callable that returns the verified identity
export const whoAmI = onCall((request) => {
  if (!request.auth) throw new HttpsError("unauthenticated", "Sign in first.");
  return { uid: request.auth.uid };
});

// Lesson 5: HTTP endpoint deriving the uid from a verified ID token
async function requireUser(req) {
  const header = req.get("Authorization") || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) throw new Error("unauthenticated");
  const decoded = await getAuth().verifyIdToken(token);
  return decoded.uid;
}
export const api = onRequest(async (req, res) => {
  try {
    const uid = await requireUser(req);
    res.json({ uid });
  } catch (e) {
    res.status(401).json({ error: "unauthenticated" });
  }
});

// Lesson 16: non-HttpsError surfaces as internal
export const boom = onCall(() => { throw new Error("secret stack detail"); });
