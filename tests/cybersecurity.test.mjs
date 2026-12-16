import { test } from "node:test";
import assert from "node:assert/strict";
import { loadCourses } from "../scripts/validate-content.mjs";
import { lintCyberCourse, TRACK_IDS } from "../scripts/cyber-track-lint.mjs";
import { CATALOG } from "../src/data/catalog.generated.js";

// Cybersecurity track (School C). Published 2026-12-17 with the owner's approval; held to
// the published bar plus the track's answer-cue and safety rules. Brief: docs/course-production/cybersecurity-writer-brief.md
const courses = (await loadCourses()).map((c) => c.course).filter((c) => c && TRACK_IDS.includes(c.id));
const byId = Object.fromEntries(courses.map((c) => [c.id, c]));

test("the Cybersecurity track has all four courses", () => {
  assert.deepEqual(courses.map((c) => c.id).sort(), [...TRACK_IDS].sort());
});

test("the track replaces the old security course instead of duplicating it", () => {
  const fundamentals = byId["cybersecurity-fundamentals"];
  assert.equal(fundamentals.version, 2);
  const securityTitled = CATALOG.filter((c) => /secur|crypt|forensic|incident/i.test(c.title)).map((c) => c.id).sort();
  assert.deepEqual(securityTitled, [...TRACK_IDS].sort(), "no other catalogue entry duplicates a track subject");
  // v1 lesson ids that carry over keep their ids, so saved progress and links survive.
  const ids = new Set(fundamentals.modules.flatMap((m) => m.lessons.map((l) => l.id)));
  for (const kept of ["cia-and-risk", "threat-modelling-stride", "defence-in-depth", "authentication-vs-authorisation", "storing-passwords", "mfa-and-sessions",
    "phishing-and-social-engineering", "injection", "access-control-and-misconfiguration", "encoding-hashing-encryption", "certificates-tls-and-safe-crypto",
    "secrets-and-updates", "logging-monitoring-backups", "incident-response-and-disclosure"]) assert.ok(ids.has(kept), `kept lesson id ${kept}`);
});

test("track courses are published and listed as published in the catalogue", () => {
  for (const c of courses) {
    assert.equal(c.status, "published", c.id);
    assert.equal(CATALOG.find((e) => e.id === c.id)?.status, "published", `${c.id} in catalogue`);
  }
});

for (const id of TRACK_IDS) {
  test(`${id} meets the published bar, answer-cue rules and safety rules`, async () => {
    const c = byId[id];
    assert.ok(c, `${id} exists`);
    const { errors } = await lintCyberCourse(c);
    assert.deepEqual(errors, []);
  });
}

test("every track course teaches the brief's core themes", () => {
  const themes = {
    "threat modelling": /threat model/i,
    authentication: /authenticat/i,
    "access control": /access control|authori[sz]ation/i,
    "secure coding": /parameteri[sz]ed|output encoding|input validation|secure coding/i,
    encryption: /encrypt/i,
    "vulnerability prevention": /vulnerab/i,
    logging: /\blog(?:s|ging)?\b/i,
    "incident response": /incident/i,
    privacy: /privacy|personal data/i,
    "responsible disclosure": /disclos/i,
  };
  const text = JSON.stringify(courses);
  for (const [theme, re] of Object.entries(themes)) assert.ok(re.test(text), `track covers ${theme}`);
  // Each specialist course links back into the track.
  for (const c of courses.filter((c) => c.id !== "cybersecurity-fundamentals")) assert.ok(c.prerequisites.courses.includes("cybersecurity-fundamentals"), `${c.id} builds on Fundamentals`);
});
