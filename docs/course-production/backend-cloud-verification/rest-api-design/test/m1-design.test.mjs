import { test, after } from "node:test";
import assert from "node:assert/strict";
import { applyMergePatch } from "../snippets/merge-patch.mjs";
import { server } from "../snippets/events-status.mjs";
import { start, stop } from "./_util.mjs";

test("merge patch: RFC 7396 appendix A style cases", () => {
  assert.deepEqual(applyMergePatch({ a: "b" }, { a: "c" }), { a: "c" });
  assert.deepEqual(applyMergePatch({ a: "b" }, { b: "c" }), { a: "b", b: "c" });
  assert.deepEqual(applyMergePatch({ a: "b" }, { a: null }), {});
  assert.deepEqual(applyMergePatch({ a: ["b"] }, { a: "c" }), { a: "c" });
  assert.deepEqual(applyMergePatch({ a: [1, 2] }, { a: [3] }), { a: [3] });
  assert.deepEqual(applyMergePatch({ a: { b: "c" } }, { a: { b: "d", c: null } }), { a: { b: "d" } });
  assert.deepEqual(applyMergePatch({ e: null }, { a: 1 }), { e: null, a: 1 });
  assert.deepEqual(applyMergePatch(["a", "b"], ["c", "d"]), ["c", "d"]);
  assert.deepEqual(applyMergePatch({ a: "foo" }, null), null);
  const orig = { a: { b: 1 } };
  applyMergePatch(orig, { a: { b: 2 } });
  assert.deepEqual(orig, { a: { b: 1 } }, "does not mutate the target");
});

const base = await start(server, 8830);
after(() => stop(server));

test("events-status: 201 + Location, then 200", async () => {
  const r = await fetch(base + "/events", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ title: " Launch " }) });
  assert.equal(r.status, 201);
  assert.equal(r.headers.get("location"), "/events/1");
  assert.deepEqual(await r.json(), { id: "1", title: "Launch" });
  const g = await fetch(base + "/events/1");
  assert.equal(g.status, 200);
});
test("events-status: 415, 400, 422, 413", async () => {
  let r = await fetch(base + "/events", { method: "POST", headers: { "content-type": "text/plain" }, body: "x" });
  assert.equal(r.status, 415);
  assert.equal(r.headers.get("content-type"), "application/problem+json");
  r = await fetch(base + "/events", { method: "POST", headers: { "content-type": "application/json" }, body: "{bad" });
  assert.equal(r.status, 400);
  r = await fetch(base + "/events", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ title: "" }) });
  assert.equal(r.status, 422);
  const p = await r.json();
  assert.equal(p.type, "about:blank"); assert.equal(p.status, 422);
  r = await fetch(base + "/events", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ title: "x".repeat(20000) }) });
  assert.equal(r.status, 413);
});
test("events-status: 405 with Allow, 404, 204 twice", async () => {
  let r = await fetch(base + "/events", { method: "PUT" });
  assert.equal(r.status, 405);
  assert.equal(r.headers.get("allow"), "GET, POST");
  r = await fetch(base + "/events/999");
  assert.equal(r.status, 404);
  r = await fetch(base + "/events/1", { method: "DELETE" });
  assert.equal(r.status, 204);
  assert.equal(await r.text(), "");
  r = await fetch(base + "/events/1", { method: "DELETE" });
  assert.equal(r.status, 204);
  r = await fetch(base + "/nope");
  assert.equal(r.status, 404);
});
