/*
 * Static checks on firestore.rules (always run). The behavioural rules tests
 * need the Firestore emulator: `npm run test:rules` (see tests/rules/).
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const rules = readFileSync(new URL("../firestore.rules", import.meta.url), "utf8");

test("users/{uid} is owner-only for every operation", () => {
  assert.match(rules, /function isOwner\(uid\)\s*\{\s*return request\.auth != null && request\.auth\.uid == uid;/);
  const block = rules.slice(rules.indexOf("match /users/{uid}"), rules.indexOf("match /certificates"));
  for (const op of ["read, delete", "create", "update"]) assert.match(block, new RegExp(`allow ${op}: if isOwner\\(uid\\)`), op);
});

test("writes require the exact document shape, server time and a revision bump", () => {
  assert.match(rules, /hasOnly\(\['schema', 'rev', 'updatedAt', 'state'\]\)/);
  assert.match(rules, /d\.updatedAt == request\.time/);
  assert.match(rules, /request\.resource\.data\.rev == resource\.data\.get\('rev', 0\) \+ 1/);
  assert.match(rules, /request\.resource\.data\.rev == 1/);
});

test("state keys in the rules match the client state shape", async () => {
  const { emptyState } = await import("../src/core/state.js");
  const listed = /st\.keys\(\)\.hasOnly\(\[([^\]]+)\]\)/.exec(rules)[1].match(/'([^']+)'/g).map((k) => k.slice(1, -1));
  assert.deepEqual([...listed].sort(), Object.keys(emptyState()).sort());
});

test("verified certificates can never be written by clients; everything else is closed", () => {
  assert.match(rules, /match \/certificates\/\{certId\} \{\s*allow read: if true;\s*allow write: if false;/);
  assert.match(rules, /match \/\{document=\*\*\} \{\s*allow read, write: if false;/);
});

test("certificates are only created by their owner, for a course their saved progress shows as finished", () => {
  const block = rules.slice(rules.indexOf("match /users/{uid}/awards/{courseId}"), rules.indexOf("match /certificates"));
  assert.match(block, /allow create: if isOwner\(uid\) && validAward\(request\.resource\.data, courseId\) && finishedCourse\(uid, courseId\);/);
  assert.doesNotMatch(block, /update|allow write/);
  assert.match(rules, /d\.issuedAt == request\.time/);
});

test("no service-account or private keys are committed", async () => {
  const { execSync } = await import("node:child_process");
  const files = execSync("git ls-files", { cwd: new URL("..", import.meta.url) }).toString();
  assert.doesNotMatch(files, /service[-_]?account.*\.json|firebase-adminsdk|\.pem$/im);
  const cfg = readFileSync(new URL("../src/config/firebase-config.js", import.meta.url), "utf8");
  assert.doesNotMatch(cfg, /private_key|BEGIN PRIVATE KEY/);
});
