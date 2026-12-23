// webhooks.mjs: sign outgoing webhooks, verify incoming ones.
import { createHmac, timingSafeEqual } from "node:crypto";

const hmac = (secret, data) => createHmac("sha256", secret).update(data).digest("hex");

// Sender: sign the id, the timestamp and the exact bytes of the body together.
export function signWebhook(secret, { id, timestamp, rawBody }) {
  return `t=${timestamp},v1=${hmac(secret, `${id}.${timestamp}.${rawBody}`)}`;
}

// Receiver: returns true only for a fresh, authentic, first-time delivery.
export function verifyWebhook(secret, { id, signature, rawBody, now, seen, toleranceSec = 300 }) {
  const parts = Object.fromEntries(String(signature).split(",").map((p) => p.split("=")));
  const timestamp = Number(parts.t);
  if (!Number.isInteger(timestamp) || !parts.v1) return false;
  if (Math.abs(now - timestamp) > toleranceSec) return false; // too old (or from the future)

  const expected = Buffer.from(hmac(secret, `${id}.${timestamp}.${rawBody}`), "hex");
  const given = Buffer.from(parts.v1, "hex");
  // timingSafeEqual throws on different lengths, so check length first.
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return false;

  if (seen.has(id)) return false; // replay of a delivery we already processed
  seen.add(id); // real code: a store with expiry slightly longer than the tolerance
  return true;
}
