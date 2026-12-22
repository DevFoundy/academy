import { test } from "node:test";
import assert from "node:assert/strict";
import { normalizeState, mergeStates, emptyState, canonicalJSON } from "../src/core/state.js";
import { createStore } from "../src/core/store.js";
import { normalizeProfile, normalizePrefs, BIO_MAX, MAX_SUBJECTS, ACCENTS, OUTFIT_IDS } from "../src/core/profile.js";
import { hasNestedArray, byteLength, MAX_DOC_BYTES } from "../src/core/sync-engine.js";

const memoryStorage = () => {
  const data = {};
  return { getItem: (k) => (k in data ? data[k] : null), setItem: (k, v) => (data[k] = String(v)), removeItem: (k) => delete data[k], data };
};

test("profile normalisation whitelists every field", () => {
  const p = normalizeProfile({
    displayName: "  Sam\u0000 Rivera  ",
    bio: "x".repeat(BIO_MAX + 50),
    accent: "url(javascript:alert(1))",
    avatar: "mascot:hacker",
    banner: "https://evil.example/banner.png",
    subjects: ["ai", "ai", "nope", "cs", "programming", "creative", "professional", "education"],
    outfit: "robot",
    expression: "angry",
    extra: "dropped",
  });
  assert.equal(p.displayName, "Sam  Rivera");
  assert.equal(p.bio.length, BIO_MAX);
  assert.equal(p.accent, "orange");
  assert.equal(p.avatar, "");
  assert.equal(p.banner, "");
  assert.deepEqual(p.subjects, ["ai", "cs", "programming", "creative", "professional", "education"].slice(0, MAX_SUBJECTS));
  assert.equal(p.outfit, "core");
  assert.equal(p.expression, "happy");
  assert.equal("extra" in p, false);
});

test("valid profile values survive normalisation", () => {
  for (const a of ACCENTS) assert.equal(normalizeProfile({ accent: a.id }).accent, a.id);
  for (const o of OUTFIT_IDS) {
    assert.equal(normalizeProfile({ outfit: o }).outfit, o);
    assert.equal(normalizeProfile({ avatar: `mascot:${o}` }).avatar, `mascot:${o}`);
  }
  assert.equal(normalizeProfile({ avatar: "photo", banner: "photo" }).avatar, "photo");
  assert.equal(normalizeProfile({ banner: "grid" }).banner, "grid");
  assert.equal(normalizeProfile({ bio: "line one\nline two" }).bio, "line one\nline two");
});

test("old saves (displayName only) gain profile and mascot defaults", () => {
  const s = normalizeState({ profile: { displayName: "Ari", updatedAt: 5 }, prefs: { theme: "dark", updatedAt: 3 } });
  assert.equal(s.profile.displayName, "Ari");
  assert.equal(s.profile.outfit, "core");
  assert.deepEqual(s.profile.subjects, []);
  assert.deepEqual(s.prefs, { theme: "dark", mascot: "full", updatedAt: 3 });
  assert.equal(normalizePrefs({ mascot: "loud" }).mascot, "full");
});

test("display name, theme and mascot setters don't wipe other profile/pref fields", () => {
  const s = createStore(memoryStorage());
  s.setProfile({ bio: "I like graphs", subjects: ["cs"], outfit: "scientist", accent: "blue" });
  s.setDisplayName("Kai");
  s.setMascotMode("still");
  s.setTheme("dark");
  const { profile, prefs } = s.get();
  assert.equal(profile.displayName, "Kai");
  assert.equal(profile.bio, "I like graphs");
  assert.deepEqual(profile.subjects, ["cs"]);
  assert.equal(profile.outfit, "scientist");
  assert.equal(profile.accent, "blue");
  assert.equal(prefs.mascot, "still");
  assert.equal(prefs.theme, "dark");
});

test("profile edits made on another device win by recency and both devices converge", () => {
  const laptop = createStore(memoryStorage());
  const phone = createStore(memoryStorage());
  laptop.setLessonComplete("c1", "a");
  laptop.setProfile({ bio: "old bio", outfit: "coder" });
  // Phone edits later.
  const later = laptop.get().profile.updatedAt + 1000;
  phone.replace({ ...phone.get(), profile: { ...phone.get().profile, displayName: "Kai", bio: "new bio", outfit: "musician", updatedAt: later } });
  const a = mergeStates(laptop.get(), phone.get());
  const b = mergeStates(phone.get(), laptop.get());
  assert.equal(canonicalJSON(a), canonicalJSON(b));
  assert.equal(a.profile.bio, "new bio");
  assert.equal(a.profile.outfit, "musician");
  assert.ok(a.courses.c1.lessons.a, "progress from the other device is kept");
});

test("profile data stays sync-safe: no nested arrays, no images, small", () => {
  const s = createStore(memoryStorage());
  s.setProfile({ displayName: "Long", bio: "あ".repeat(500), subjects: ["ai", "cs", "programming", "creative", "professional", "education"], avatar: "photo", banner: "photo" });
  const st = s.get();
  assert.equal(hasNestedArray(st), false);
  assert.ok(byteLength(canonicalJSON(st.profile)) < 2000);
  assert.ok(byteLength(canonicalJSON(st)) < MAX_DOC_BYTES);
  assert.ok(!/data:image|base64/.test(canonicalJSON(st)), "photos never enter the synced state");
  // Data URLs smuggled into a field are rejected by the whitelist.
  assert.equal(normalizeProfile({ avatar: "data:image/png;base64,AAAA" }).avatar, "");
  assert.deepEqual(Object.keys(emptyState().profile).sort(), ["accent", "avatar", "banner", "bio", "displayName", "expression", "outfit", "subjects", "updatedAt"]);
});
