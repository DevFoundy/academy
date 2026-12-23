// request-log.mjs: one structured line per request, with no personal data in it.
import { createHmac } from "node:crypto";

const PSEUDONYM_KEY = process.env.LOG_PSEUDONYM_KEY || "dev-only-change-me";

export function logLine({ method, route, status, ms, userId }) {
  return JSON.stringify({
    at: new Date().toISOString(),
    method,
    route, // the template "/bookings/:id", not the raw URL with its query string
    status,
    ms: Math.round(ms),
    // A keyed hash lets you correlate one user's requests without storing who they are.
    user: userId ? createHmac("sha256", PSEUDONYM_KEY).update(String(userId)).digest("hex").slice(0, 16) : null,
  });
}
