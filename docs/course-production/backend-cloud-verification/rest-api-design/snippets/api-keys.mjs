// api-keys.mjs: issue, store and check API keys without storing the keys.
import { randomBytes, createHash } from "node:crypto";

const sha256 = (s) => createHash("sha256").update(s).digest("hex");

export function issueApiKey(db, userId) {
  const id = randomBytes(4).toString("hex"); // public, lets you find and revoke the key
  const secret = randomBytes(32).toString("base64url"); // 256 bits of randomness
  const plaintext = `bk_${id}_${secret}`; // show once, never store
  db.prepare("INSERT INTO api_keys (id, user_id, key_hash, revoked) VALUES (?, ?, ?, 0)")
    .run(id, userId, sha256(plaintext));
  return plaintext;
}

export function lookupApiKey(db, presented) {
  const m = /^bk_([0-9a-f]{8})_[A-Za-z0-9_-]{43}$/.exec(presented || "");
  if (!m) return null;
  const row = db.prepare("SELECT user_id AS userId, key_hash AS keyHash, revoked FROM api_keys WHERE id = ?").get(m[1]);
  // Compare hashes, not secrets: a timing difference on a hash reveals nothing useful.
  if (!row || row.revoked || row.keyHash !== sha256(presented)) return null;
  return { userId: row.userId };
}

// Never let credentials reach the logs.
const SENSITIVE = new Set(["authorization", "cookie", "x-api-key"]);
export function redactHeaders(headers) {
  return Object.fromEntries(
    Object.entries(headers).map(([k, v]) => [k, SENSITIVE.has(k.toLowerCase()) ? "[REDACTED]" : v]),
  );
}
