// idempotency.mjs: make POST /bookings safe to retry.
import { createHash } from "node:crypto";
import { HttpError } from "./http-helpers.mjs";

export const IDEMPOTENCY_SQL = `
  CREATE TABLE IF NOT EXISTS idempotency_keys (
    user_id TEXT NOT NULL,
    key TEXT NOT NULL,
    fingerprint TEXT NOT NULL,
    state TEXT NOT NULL CHECK (state IN ('processing', 'done')),
    response TEXT,
    created_at INTEGER NOT NULL,
    PRIMARY KEY (user_id, key)
  )`;

export function fingerprint(method, path, body) {
  return createHash("sha256").update(`${method} ${path} ${JSON.stringify(body)}`).digest("hex");
}

export async function withIdempotency(db, { userId, key, print }, operation) {
  if (!key || key.length > 64) {
    throw new HttpError(400, { title: "Bad Request", detail: "Send an Idempotency-Key header (max 64 chars)." });
  }
  // Claim the key atomically. Only one request can insert this row.
  const claimed = db.prepare(`
    INSERT INTO idempotency_keys (user_id, key, fingerprint, state, created_at)
    VALUES (?, ?, ?, 'processing', ?) ON CONFLICT DO NOTHING`)
    .run(userId, key, print, Date.now()).changes === 1;

  if (!claimed) {
    const row = db.prepare("SELECT fingerprint, state, response FROM idempotency_keys WHERE user_id = ? AND key = ?")
      .get(userId, key);
    if (row.fingerprint !== print) {
      throw new HttpError(422, { title: "Unprocessable Content", detail: "Idempotency-Key reused with a different request." });
    }
    if (row.state === "processing") {
      throw new HttpError(409, { title: "Conflict", detail: "The original request is still being processed." });
    }
    return JSON.parse(row.response); // replay the stored result, do not run again
  }

  try {
    const result = await operation(); // { status, body, headers }
    db.prepare("UPDATE idempotency_keys SET state = 'done', response = ? WHERE user_id = ? AND key = ?")
      .run(JSON.stringify(result), userId, key);
    return result;
  } catch (err) {
    // Failed before completing: release the key so the client can retry.
    db.prepare("DELETE FROM idempotency_keys WHERE user_id = ? AND key = ?").run(userId, key);
    throw err;
  }
}
