// rate-limit.mjs: a token bucket per client, with 429 and Retry-After.
import { HttpError } from "./http-helpers.mjs";

export function createLimiter({ capacity, refillPerSec, now = () => Date.now() / 1000 }) {
  const buckets = new Map(); // real code: a shared store such as Redis, with expiry

  return function take(clientId, cost = 1) {
    const t = now();
    const b = buckets.get(clientId) ?? { tokens: capacity, at: t };
    b.tokens = Math.min(capacity, b.tokens + (t - b.at) * refillPerSec);
    b.at = t;
    buckets.set(clientId, b);
    if (b.tokens >= cost) {
      b.tokens -= cost;
      return { remaining: Math.floor(b.tokens) };
    }
    const wait = Math.ceil((cost - b.tokens) / refillPerSec);
    throw new HttpError(429, { title: "Too Many Requests", detail: `Retry in ${wait} s.` }, {
      "Retry-After": String(wait),
    });
  };
}
