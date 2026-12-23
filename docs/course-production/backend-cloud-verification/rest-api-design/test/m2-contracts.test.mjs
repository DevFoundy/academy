import { test, after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { parseCreateBooking } from "../snippets/booking-validation.mjs";
import { readJson, send, withErrors } from "../snippets/http-helpers.mjs";
import { deprecationHeaders } from "../snippets/deprecation.mjs";
import { start, stop } from "./_util.mjs";

const logged = [];
const server = createServer(withErrors(async (req, res) => {
  if (req.url === "/boom") throw new Error("SQLITE_CONSTRAINT at /srv/app/db.js:42");
  if (req.url === "/v1/events") return send(res, 200, { items: [] }, deprecationHeaders());
  const input = parseCreateBooking(await readJson(req));
  send(res, 201, { id: "1", ...input, status: "confirmed" }, { Location: "/bookings/1" });
}, (e) => logged.push(e.message)));
const base = await start(server, 8831);
after(() => stop(server));
const post = (body) => fetch(base + "/bookings", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });

test("valid booking -> 201", async () => {
  const r = await post({ eventId: "7", seats: 2 });
  assert.equal(r.status, 201);
  assert.equal((await r.json()).status, "confirmed");
});
test("mass assignment attempt -> 422 problem with unrecognized keys", async () => {
  const r = await post({ eventId: "7", seats: 2, status: "confirmed", priceCents: 0 });
  assert.equal(r.status, 422);
  assert.equal(r.headers.get("content-type"), "application/problem+json");
  const p = await r.json();
  assert.equal(p.type, "about:blank");
  assert.equal(p.title, "Unprocessable Content");
  assert.deepEqual(p.errors, [{ pointer: "", code: "unrecognized_keys", keys: ["status", "priceCents"] }]);
});
test("type errors -> pointers", async () => {
  const r = await post({ eventId: 7, seats: 11 });
  const p = await r.json();
  assert.deepEqual(p.errors.map((e) => e.pointer), ["/eventId", "/seats"]);
  assert.deepEqual(p.errors.map((e) => e.code), ["invalid_type", "too_big"]);
});
test("unexpected error -> generic 500, details only in log", async () => {
  const r = await fetch(base + "/boom");
  assert.equal(r.status, 500);
  const text = await r.text();
  assert.ok(!text.includes("SQLITE"));
  assert.deepEqual(JSON.parse(text), { type: "about:blank", status: 500, title: "Internal Server Error" });
  assert.equal(logged.at(-1), "SQLITE_CONSTRAINT at /srv/app/db.js:42");
});
test("deprecation headers", async () => {
  const r = await fetch(base + "/v1/events");
  assert.equal(r.headers.get("deprecation"), "@1796083200");
  assert.equal(r.headers.get("sunset"), "Wed, 30 Jun 2027 23:59:59 GMT");
  assert.match(r.headers.get("link"), /rel="deprecation"/);
  const dep = Number(r.headers.get("deprecation").slice(1)) * 1000;
  assert.ok(Date.parse(r.headers.get("sunset")) >= dep);
});
