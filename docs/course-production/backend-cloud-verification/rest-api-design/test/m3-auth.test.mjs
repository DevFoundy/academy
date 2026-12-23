import { test, after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { Database } from "node:sqlite";
import { SignJWT, UnsecuredJWT } from "jose";
import { authenticate } from "../snippets/verify-token.mjs";
import { createBookingsServer } from "../snippets/bookings-authz.mjs";
import { issueApiKey, lookupApiKey, redactHeaders } from "../snippets/api-keys.mjs";
import { send, withErrors } from "../snippets/http-helpers.mjs";
import { start, stop } from "./_util.mjs";

const key = new TextEncoder().encode("dev-only-change-me");
const now = Math.floor(Date.now() / 1000);
async function token({ alg = "HS256", typ = "at+jwt", iss = "https://auth.example.test", aud = "https://api.example.test", exp = now + 300, sub = "u1", k = key } = {}) {
  return new SignJWT({ scope: "bookings:read" }).setProtectedHeader({ alg, typ }).setIssuer(iss).setAudience(aud).setSubject(sub).setIssuedAt(now).setExpirationTime(exp).sign(k);
}

const tokenServer = createServer(withErrors(async (req, res) => send(res, 200, await authenticate(req))));
const tbase = await start(tokenServer, 8838);
after(() => stop(tokenServer));
const call = (auth) => fetch(tbase + "/me", { headers: auth ? { authorization: auth } : {} });

test("jwt: valid token accepted", async () => {
  const r = await call("Bearer " + (await token()));
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { userId: "u1", scopes: ["bookings:read"] });
});
test("jwt: missing header -> 401 with challenge but no error code", async () => {
  const r = await call();
  assert.equal(r.status, 401);
  assert.equal(r.headers.get("www-authenticate"), 'Bearer realm="bookings"');
});
for (const [name, opts] of [
  ["wrong audience", { aud: "https://other.example.test" }],
  ["wrong issuer", { iss: "https://evil.example.test" }],
  ["expired", { exp: now - 3600 }],
  ["wrong typ (e.g. an ID token)", { typ: "JWT" }],
  ["wrong key", { k: new TextEncoder().encode("another-dev-only-key-000000000000") }],
  ["other HMAC alg", { alg: "HS512" }],
]) {
  test(`jwt: ${name} -> 401 invalid_token`, async () => {
    const r = await call("Bearer " + (await token(opts)));
    assert.equal(r.status, 401);
    assert.match(r.headers.get("www-authenticate"), /error="invalid_token"/);
  });
}
test("jwt: alg none rejected", async () => {
  const t = new UnsecuredJWT({ sub: "u1" }).setIssuer("https://auth.example.test").setAudience("https://api.example.test").setExpirationTime(now + 300).encode();
  const r = await call("Bearer " + t);
  assert.equal(r.status, 401);
});

// --- authorization
const db = new Database(":memory:");
db.exec(`CREATE TABLE events (id INTEGER PRIMARY KEY, title TEXT);
CREATE TABLE bookings (id INTEGER PRIMARY KEY, event_id INTEGER, user_id TEXT, seats INTEGER, status TEXT);
CREATE TABLE api_keys (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, key_hash TEXT NOT NULL, revoked INTEGER NOT NULL);
INSERT INTO events VALUES (1, 'Launch');
INSERT INTO bookings VALUES (10, 1, 'alice', 2, 'confirmed'), (11, 1, 'bob', 1, 'confirmed');`);
const users = { a: { id: "alice", role: "member" }, b: { id: "bob", role: "member" }, z: { id: "zoe", role: "admin" } };
const fakeAuth = async (req) => users[req.headers["x-test-user"]];
const authz = createBookingsServer({ db, authenticate: fakeAuth });
const abase = await start(authz, 8836);
after(() => stop(authz));
const as = (u, path, method = "GET") => fetch(abase + path, { method, headers: { "x-test-user": u } });

test("BOLA: own booking 200, other's booking 404 same as missing", async () => {
  let r = await as("a", "/bookings/10");
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { id: 10, eventId: 1, seats: 2, status: "confirmed" });
  const other = await as("a", "/bookings/11");
  const missing = await as("a", "/bookings/99");
  assert.equal(other.status, 404);
  assert.equal(missing.status, 404);
  assert.equal(await other.text(), await missing.text());
});
test("BFLA: member gets 403 on admin route, admin gets 204", async () => {
  assert.equal((await as("b", "/admin/events/1", "DELETE")).status, 403);
  assert.equal(db.prepare("SELECT count(*) AS n FROM events").get().n, 1);
  assert.equal((await as("z", "/admin/events/1", "DELETE")).status, 204);
  assert.equal(db.prepare("SELECT count(*) AS n FROM events").get().n, 0);
});

test("api keys: hash stored, lookup works, revoked and tampered fail", () => {
  const plain = issueApiKey(db, "alice");
  assert.match(plain, /^bk_[0-9a-f]{8}_[A-Za-z0-9_-]{43}$/);
  const row = db.prepare("SELECT key_hash FROM api_keys").get();
  assert.notEqual(row.key_hash, plain);
  assert.equal(row.key_hash.length, 64);
  assert.deepEqual(lookupApiKey(db, plain), { userId: "alice" });
  const tampered = plain.slice(0, -1) + (plain.at(-1) === "A" ? "B" : "A");
  assert.equal(lookupApiKey(db, tampered), null);
  assert.equal(lookupApiKey(db, "example-api-key-123"), null);
  assert.equal(lookupApiKey(db, undefined), null);
  db.prepare("UPDATE api_keys SET revoked = 1").run();
  assert.equal(lookupApiKey(db, plain), null);
});
test("redactHeaders", () => {
  assert.deepEqual(redactHeaders({ Authorization: "Bearer x", "x-api-key": "k", accept: "a" }), { Authorization: "[REDACTED]", "x-api-key": "[REDACTED]", accept: "a" });
});
