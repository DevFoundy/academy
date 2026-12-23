import { test } from "node:test";
import assert from "node:assert/strict";
import { validateLink, randomSlug } from "../src/logic.js";
test("rejects http targets", () => assert.deepEqual(validateLink({ target: "http://x.example" }), ["target must use https"]));
test("accepts valid input", () => assert.deepEqual(validateLink({ target: "https://x.example/a", slug: "docs-1", ttlDays: 7 }), []));
test("rejects bad slug", () => assert.equal(validateLink({ target: "https://x.example", slug: "A!" }).length, 1));
test("randomSlug is deterministic over given bytes", () => assert.equal(randomSlug([0, 1, 31, 32]), "ab9a"));
