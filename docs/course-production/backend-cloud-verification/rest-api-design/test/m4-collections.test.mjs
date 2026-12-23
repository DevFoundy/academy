import { test, after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { Database } from "node:sqlite";
import { listEvents, linkHeader } from "../snippets/list-events.mjs";
import { IDEMPOTENCY_SQL, fingerprint, withIdempotency } from "../snippets/idempotency.mjs";
import { createEventsServer } from "../snippets/event-concurrency.mjs";
import { server as exportsServer, finishExport } from "../snippets/exports-async.mjs";
import { signWebhook, verifyWebhook } from "../snippets/webhooks.mjs";
import { send, readJson, withErrors } from "../snippets/http-helpers.mjs";
import { start, stop } from "./_util.mjs";

const db = new Database(":memory:");
db.exec(`CREATE TABLE events (id INTEGER PRIMARY KEY, title TEXT NOT NULL, city TEXT, starts_at TEXT, capacity INTEGER NOT NULL DEFAULT 100, version INTEGER NOT NULL DEFAULT 1);
CREATE TABLE bookings (id INTEGER PRIMARY KEY, event_id INTEGER, user_id TEXT, seats INTEGER);`);
const ins = db.prepare("INSERT INTO events (title, city, starts_at) VALUES (?, ?, ?)");
for (let i = 0; i < 25; i++) ins.run(`Event ${i}`, ["lisbon", "osaka", "nairobi"][i % 3], `2027-01-${String(1 + (i % 5)).padStart(2, "0")}T18:00:00Z`);

// --- pagination over real HTTP
const listServer = createServer(withErrors(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  const { items, next } = listEvents(db, url.searchParams);
  send(res, 200, { items, next }, linkHeader(url.pathname, url.searchParams, next));
}));
const lbase = await start(listServer, 8839);
after(() => stop(listServer));

test("cursor pagination walks every row once, in order, following Link", async () => {
  let url = lbase + "/events?limit=7";
  const seen = [];
  let pages = 0;
  while (url) {
    const r = await fetch(url);
    assert.equal(r.status, 200);
    const body = await r.json();
    seen.push(...body.items);
    pages++;
    const link = r.headers.get("link");
    url = link ? lbase + link.match(/^<([^>]+)>; rel="next"$/)[1] : null;
    // insert a row "before" the cursor mid-walk: keyset pagination must not duplicate or skip
    if (pages === 1) ins.run("Late early", "osaka", "2027-01-01T00:00:00Z");
  }
  assert.equal(pages, 4);
  assert.equal(seen.length, 25);
  assert.equal(new Set(seen.map((e) => e.id)).size, 25);
  const keys = seen.map((e) => `${e.startsAt}|${String(e.id).padStart(4, "0")}`);
  assert.deepEqual(keys, [...keys].sort());
});
test("filter allow-list and bad cursor / limit clamping", async () => {
  let r = await fetch(lbase + "/events?city=osaka&limit=100");
  const b = await r.json();
  assert.ok(b.items.every((e) => e.city === "osaka"));
  r = await fetch(lbase + "/events?city=" + encodeURIComponent("x' OR 1=1 --"));
  assert.equal(r.status, 400);
  r = await fetch(lbase + "/events?cursor=not-a-cursor");
  assert.equal(r.status, 400);
  r = await fetch(lbase + "/events?limit=-5");
  assert.equal((await r.json()).items.length, 1);
  r = await fetch(lbase + "/events?limit=1000");
  assert.equal((await r.json()).items.length, 26);
});

// --- idempotency over real HTTP
db.exec(IDEMPOTENCY_SQL);
let created = 0;
let gate = null;
const idemServer = createServer(withErrors(async (req, res) => {
  const body = await readJson(req);
  const userId = req.headers["x-test-user"];
  const result = await withIdempotency(db,
    { userId, key: req.headers["idempotency-key"], print: fingerprint(req.method, "/bookings", body) },
    async () => {
      if (gate) await gate;
      if (body.fail) throw new Error("db down");
      const id = db.prepare("INSERT INTO bookings (event_id, user_id, seats) VALUES (?, ?, ?)").run(body.eventId, userId, body.seats).lastInsertRowid;
      created++;
      return { status: 201, body: { id: Number(id), ...body }, headers: { Location: `/bookings/${id}` } };
    });
  send(res, result.status, result.body, result.headers);
}, () => {}));
const ibase = await start(idemServer, 8837);
after(() => stop(idemServer));
const book = (key, body, user = "alice") => fetch(ibase + "/bookings", { method: "POST", headers: { "content-type": "application/json", "x-test-user": user, ...(key ? { "idempotency-key": key } : {}) }, body: JSON.stringify(body) });

test("idempotency: retry replays, does not double-book", async () => {
  const a = await book("k-1", { eventId: 1, seats: 2 });
  const b = await book("k-1", { eventId: 1, seats: 2 });
  assert.equal(a.status, 201); assert.equal(b.status, 201);
  assert.deepEqual(await a.json(), await b.json());
  assert.equal(b.headers.get("location"), a.headers.get("location"));
  assert.equal(created, 1);
});
test("idempotency: same key other user is independent; missing key 400; changed body 422", async () => {
  assert.equal((await book("k-1", { eventId: 1, seats: 2 }, "bob")).status, 201);
  assert.equal(created, 2);
  assert.equal((await book(null, { eventId: 1, seats: 2 })).status, 400);
  assert.equal((await book("k-1", { eventId: 1, seats: 3 })).status, 422);
  assert.equal(created, 2);
});
test("idempotency: concurrent duplicate -> 409, failure releases key", async () => {
  let release; gate = new Promise((r) => (release = r));
  const first = book("k-2", { eventId: 1, seats: 1 });
  await new Promise((r) => setTimeout(r, 50));
  const dup = await book("k-2", { eventId: 1, seats: 1 });
  assert.equal(dup.status, 409);
  release(); gate = null;
  assert.equal((await first).status, 201);
  const f = await book("k-3", { eventId: 1, seats: 1, fail: true });
  assert.equal(f.status, 500);
  assert.equal(db.prepare("SELECT count(*) AS n FROM idempotency_keys WHERE key = 'k-3'").get().n, 0);
});

// --- ETag concurrency
const ev = createEventsServer(db);
const ebase = await start(ev, 8832);
after(() => stop(ev));
const patch = (headers, body) => fetch(ebase + "/events/1", { method: "PATCH", headers: { "content-type": "application/merge-patch+json", ...headers }, body: JSON.stringify(body) });
test("etag: GET gives ETag; PATCH without If-Match 428; stale 412; fresh 200 + new ETag", async () => {
  const g = await fetch(ebase + "/events/1");
  const etag = g.headers.get("etag");
  assert.equal(etag, '"v1"');
  assert.equal((await patch({}, { title: "A" })).status, 428);
  const ok = await patch({ "if-match": etag }, { title: "Alice's edit" });
  assert.equal(ok.status, 200);
  assert.equal(ok.headers.get("etag"), '"v2"');
  const lost = await patch({ "if-match": etag }, { capacity: 5 }); // Bob still holds v1
  assert.equal(lost.status, 412);
  assert.equal((await patch({ "if-match": 'W/"v2"' }, { capacity: 5 })).status, 412);
  assert.equal((await patch({ "if-match": '"v9", "v2"' }, { capacity: 5 })).status, 200);
  assert.equal((await patch({ "if-match": "*" }, { capacity: -1 })).status, 422);
  assert.equal((await fetch(ebase + "/events/1", { method: "PUT" })).status, 405);
  const final = await (await fetch(ebase + "/events/1")).json();
  assert.deepEqual(final, { id: 1, title: "Alice's edit", capacity: 5 });
});

// --- 202 + status resource, and webhook receiver
const xbase = await start(exportsServer, 8833);
after(() => stop(exportsServer));
test("202 Accepted with Location to a status resource", async () => {
  const r = await fetch(xbase + "/exports", { method: "POST" });
  assert.equal(r.status, 202);
  const loc = r.headers.get("location");
  assert.match(loc, /^\/exports\/[0-9a-f-]{36}$/);
  let s = await fetch(xbase + loc);
  assert.equal((await s.json()).state, "pending");
  assert.equal(s.headers.get("retry-after"), "5");
  finishExport(loc.split("/").pop(), "/files/export-1.csv");
  s = await fetch(xbase + loc);
  const job = await s.json();
  assert.equal(job.state, "succeeded");
  assert.equal(job.result.href, "/files/export-1.csv");
  assert.equal(s.headers.get("retry-after"), null);
});
test("webhooks: valid once, replay/old/tampered/wrong-secret rejected", () => {
  const secret = "dev-only-change-me";
  const rawBody = JSON.stringify({ type: "booking.confirmed", bookingId: 10 });
  const t = 1_800_000_000;
  const signature = signWebhook(secret, { id: "evt_1", timestamp: t, rawBody });
  assert.match(signature, /^t=1800000000,v1=[0-9a-f]{64}$/);
  const seen = new Set();
  assert.equal(verifyWebhook(secret, { id: "evt_1", signature, rawBody, now: t + 10, seen }), true);
  assert.equal(verifyWebhook(secret, { id: "evt_1", signature, rawBody, now: t + 11, seen }), false, "replay");
  assert.equal(verifyWebhook(secret, { id: "evt_2", signature, rawBody, now: t + 10, seen: new Set() }), false, "id is signed");
  assert.equal(verifyWebhook(secret, { id: "evt_1", signature, rawBody, now: t + 301, seen: new Set() }), false, "too old");
  assert.equal(verifyWebhook(secret, { id: "evt_1", signature, rawBody: rawBody.replace("10", "11"), now: t, seen: new Set() }), false);
  assert.equal(verifyWebhook("other", { id: "evt_1", signature, rawBody, now: t, seen: new Set() }), false);
  assert.equal(verifyWebhook(secret, { id: "evt_1", signature: "t=1800000000,v1=abcd", rawBody, now: t, seen: new Set() }), false, "short sig no throw");
  assert.equal(verifyWebhook(secret, { id: "evt_1", signature: "garbage", rawBody, now: t, seen: new Set() }), false);
});
