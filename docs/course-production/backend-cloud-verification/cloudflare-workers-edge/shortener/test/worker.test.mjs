import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { unstable_dev } from "wrangler";

let worker;
const ADMIN = { Authorization: "Bearer dev-only-change-me", "content-type": "application/json" };
before(async () => {
  worker = await unstable_dev("src/index.js", { config: "wrangler.jsonc", ip: "127.0.0.1", port: 8812, experimental: { disableExperimentalWarning: true } });
});
after(async () => { await worker.stop(); });

test("create requires admin", async () => {
  const r = await worker.fetch("/api/links", { method: "POST", body: "{}", headers: { "content-type": "application/json" } });
  assert.equal(r.status, 401);
});
test("validation returns 422", async () => {
  const r = await worker.fetch("/api/links", { method: "POST", headers: ADMIN, body: JSON.stringify({ target: "http://insecure.example" }) });
  assert.equal(r.status, 422);
  assert.equal(r.headers.get("content-type"), "application/problem+json");
});
test("create, redirect (d1 then kv), duplicate, delete", async () => {
  const slug = "docs-" + Date.now().toString(36);
  let r = await worker.fetch("/api/links", { method: "POST", headers: ADMIN, body: JSON.stringify({ target: "https://developers.cloudflare.com/workers/", slug }) });
  assert.equal(r.status, 201);
  r = await worker.fetch(`/${slug}`, { redirect: "manual" });
  assert.equal(r.status, 302);
  assert.equal(r.headers.get("location"), "https://developers.cloudflare.com/workers/");
  assert.equal(r.headers.get("x-resolved-from"), "d1");
  await new Promise((res) => setTimeout(res, 300));
  r = await worker.fetch(`/${slug}`, { redirect: "manual" });
  assert.equal(r.headers.get("x-resolved-from"), "kv");
  r = await worker.fetch("/api/links", { method: "POST", headers: ADMIN, body: JSON.stringify({ target: "https://example.com/", slug }) });
  assert.equal(r.status, 409);
  r = await worker.fetch(`/api/links/${slug}`, { headers: ADMIN });
  assert.equal((await r.json()).clicks, 2);
  r = await worker.fetch(`/api/links/${slug}`, { method: "DELETE", headers: ADMIN });
  assert.equal(r.status, 204);
  await new Promise((res) => setTimeout(res, 300));
  r = await worker.fetch(`/${slug}`, { redirect: "manual" });
  assert.equal(r.status, 404);
});
test("rate limit kicks in", async () => {
  const codes = [];
  for (let i = 0; i < 6; i++) {
    const r = await worker.fetch("/api/links", { method: "POST", headers: ADMIN, body: JSON.stringify({ target: "https://example.com/" }) });
    codes.push(r.status);
  }
  assert.ok(codes.includes(429), codes.join(","));
});
