import { test, after } from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { server } from "./events-status.mjs";

server.listen(8830, "127.0.0.1");
await once(server, "listening");
after(() => server.close());

test("POST /events returns 201 and Location", async () => {
  const res = await fetch("http://127.0.0.1:8830/events", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ title: "Launch" }),
  });
  assert.equal(res.status, 201);
  assert.match(res.headers.get("location"), /^\/events\/\d+$/);
});
