import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parse } from "yaml";
import { validate } from "@readme/openapi-parser";

test("openapi.yaml parses and validates as OpenAPI 3.1", async () => {
  const doc = parse(readFileSync(new URL("../snippets/openapi.yaml", import.meta.url), "utf8"));
  assert.equal(doc.openapi, "3.1.1");
  const result = await validate(structuredClone(doc));
  assert.equal(result.valid, true, JSON.stringify(result.errors));
  assert.deepEqual(Object.keys(doc.paths), ["/bookings", "/bookings/{bookingId}"]);
});
test("broken doc is rejected by the validator", async () => {
  const doc = parse(readFileSync(new URL("../snippets/openapi.yaml", import.meta.url), "utf8"));
  doc.components.securitySchemes.apiKey.in = "body"; // only query, header, cookie are allowed
  const result = await validate(doc);
  assert.equal(result.valid, false);
});
test("3.1 no longer requires responses on an operation", async () => {
  const doc = parse(readFileSync(new URL("../snippets/openapi.yaml", import.meta.url), "utf8"));
  delete doc.paths["/bookings/{bookingId}"].get.responses;
  assert.equal((await validate(doc)).valid, true);
});
