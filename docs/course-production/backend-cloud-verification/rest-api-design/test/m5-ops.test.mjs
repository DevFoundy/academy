import { test, after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { Database } from "node:sqlite";
import { sendCacheable } from "../snippets/conditional-get.mjs";
import { createLimiter } from "../snippets/rate-limit.mjs";
import { logLine } from "../snippets/request-log.mjs";
import { loadConfig } from "../snippets/config.mjs";
import { createApp } from "../snippets/lifecycle.mjs";
import { send, withErrors } from "../snippets/http-helpers.mjs";
import { start, stop } from "./_util.mjs";

let event = { id: 1, title: "Launch", city: "osaka" };
const cs = createServer((req, res) => sendCacheable(req, res, event));
const cbase = await start(cs, 8834);
after(() => stop(cs));
test("conditional GET: 200 with validators, 304 on match (incl. weak), 200 after change", async () => {
  const r = await fetch(cbase + "/events/1");
  assert.equal(r.status, 200);
  const etag = r.headers.get("etag");
  assert.match(etag, /^"[A-Za-z0-9_-]{22}"$/);
  assert.equal(r.headers.get("cache-control"), "public, max-age=60");
  assert.equal(r.headers.get("vary"), "Accept-Encoding, Accept-Language");
  let c = await fetch(cbase + "/events/1", { headers: { "if-none-match": etag } });
  assert.equal(c.status, 304);
  assert.equal(await c.text(), "");
  assert.equal(c.headers.get("etag"), etag);
  c = await fetch(cbase + "/events/1", { headers: { "if-none-match": `"zzz", W/${etag}` } });
  assert.equal(c.status, 304);
  event = { ...event, title: "Launch (moved)" };
  c = await fetch(cbase + "/events/1", { headers: { "if-none-match": etag } });
  assert.equal(c.status, 200);
  assert.notEqual(c.headers.get("etag"), etag);
});

let clock = 1000;
const take = createLimiter({ capacity: 3, refillPerSec: 0.5, now: () => clock });
const rs = createServer(withErrors(async (req, res) => {
  const { remaining } = take(req.headers["x-api-key-id"]);
  send(res, 200, { ok: true, remaining });
}));
const rbase = await start(rs, 8835);
after(() => stop(rs));
test("token bucket: burst of 3, then 429 + Retry-After, refills over time, per client", async () => {
  const hit = (id = "k1") => fetch(rbase + "/", { headers: { "x-api-key-id": id } });
  for (let i = 0; i < 3; i++) assert.equal((await hit()).status, 200);
  const r = await hit();
  assert.equal(r.status, 429);
  assert.equal(r.headers.get("retry-after"), "2");
  assert.equal(r.headers.get("content-type"), "application/problem+json");
  assert.equal((await hit("k2")).status, 200);
  clock += 2;
  assert.equal((await hit()).status, 200);
  assert.equal((await hit()).status, 429);
  clock += 100;
  const full = await hit();
  assert.equal((await full.json()).remaining, 2);
});

test("log line has route template and pseudonymous user", () => {
  const line = JSON.parse(logLine({ method: "GET", route: "/bookings/:id", status: 200, ms: 12.4, userId: "alice@example.com" }));
  assert.equal(line.route, "/bookings/:id");
  assert.equal(line.ms, 12);
  assert.match(line.user, /^[0-9a-f]{16}$/);
  assert.ok(!JSON.stringify(line).includes("alice"));
  assert.equal(JSON.parse(logLine({ method: "GET", route: "/", status: 200, ms: 1, userId: "alice@example.com" })).user, line.user);
});

test("config fails fast", () => {
  assert.equal(loadConfig({}).port, 8830);
  assert.throws(() => loadConfig({ PORT: "abc" }), /PORT/);
  assert.throws(() => loadConfig({ NODE_ENV: "production" }), /JWT_SECRET/);
  assert.ok(Object.isFrozen(loadConfig({ PORT: "8831" })));
});

test("health, readiness and graceful shutdown finish in-flight requests", async () => {
  const db = new Database(":memory:");
  let release;
  const handler = async (req, res) => { await new Promise((r) => (release = r)); send(res, 200, { done: true }); };
  const { server, shutdown } = createApp({ db, handler, drainMs: 100 });
  const base = await start(server, 8836);
  assert.equal((await fetch(base + "/healthz")).status, 200);
  assert.equal((await fetch(base + "/readyz")).status, 200);
  const slow = fetch(base + "/slow");
  await new Promise((r) => setTimeout(r, 30));
  const closing = shutdown();
  const ready = await fetch(base + "/readyz", { headers: { connection: "close" } });
  assert.equal(ready.status, 503);
  release();
  const s = await slow;
  assert.equal(s.status, 200);
  assert.deepEqual(await s.json(), { done: true });
  await closing;
  assert.equal(server.listening, false);
  assert.throws(() => db.prepare("SELECT 1"));
});
