/* The founder's note on Professional Development: where it applies, what it says and how it is remembered. */
import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { CATALOG } from "../src/data/catalog.generated.js";
import { FOUNDER_NOTE, needsFounderNote, professionalNotice, ABOUT_ANCHOR } from "../src/data/professional-notice.js";
import { buildPages } from "../scripts/build-course-pages.mjs";

const byId = new Map(CATALOG.map((c) => [c.id, c]));
const needs = (pattern, params, query) => needsFounderNote({ pattern, params, query }, byId);
const inSchool = CATALOG.filter((c) => c.school === "professional");
const others = CATALOG.filter((c) => c.school !== "professional");

test("the note covers the category and every course in it, planned ones included", () => {
  assert.ok(inSchool.some((c) => c.status === "published") && inSchool.some((c) => c.status === "draft"));
  assert.equal(needs("/courses", {}, { school: "professional" }), true);
  for (const c of inSchool) {
    assert.equal(needs("/course/:id", { id: c.id }), true, c.id);
    for (const p of ["/learn/:course", "/learn/:course/:lesson", "/learn/:course/project", "/learn/:course/assessment/:module"]) assert.equal(needs(p, { course: c.id }), c.status === "published", `${p} ${c.id}`);
  }
});

test("no other page or course asks for it", () => {
  for (const c of others) {
    assert.equal(needs("/course/:id", { id: c.id }), false, c.id);
    assert.equal(needs("/learn/:course/:lesson", { course: c.id }), false, c.id);
    assert.equal(professionalNotice(c.school), "", c.id);
  }
  assert.ok(others.some((c) => c.id === "typescript-professional-development"), "named like the category, but a programming course");
  for (const p of ["/", "/courses", "/paths", "/about", "/dashboard", "/labs"]) assert.equal(needs(p), false, p);
  assert.equal(needs("/courses", {}, { school: "ai" }), false);
  assert.equal(needs("/course/:id", { id: "no-such-course" }), false);
});

test("static pages carry the permanent notice in this school only", async () => {
  const files = buildPages(CATALOG, await readFile(new URL("../index.html", import.meta.url), "utf8"));
  for (const c of CATALOG.filter((x) => x.status === "published")) {
    const html = files.get(`course/${c.id}/index.html`);
    assert.equal(html.includes("pro-notice"), c.school === "professional", c.id);
    if (c.school === "professional") assert.ok(html.includes(`href="../../#/about#${ABOUT_ANCHOR}"`));
  }
});

test("the note says plainly what the founder is not", () => {
  const text = FOUNDER_NOTE.paragraphs.join(" ");
  assert.match(text, /not currently a professional software engineer or an accredited career advisor/);
  assert.match(text, /should not be treated as a substitute for professional qualifications, industry experience or individual career advice/);
});

/** A fresh copy of the module, as a page load would make. */
let copies = 0;
const load = () => import(`../src/components/founder-note.js?copy=${++copies}`);
const area = () => {
  const data = new Map();
  return { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, v), keys: () => [...data.keys()] };
};
function withStorage(t, session, local) {
  const was = ["sessionStorage", "localStorage"].map((k) => [k, Object.getOwnPropertyDescriptor(globalThis, k)]);
  const set = (k, get) => Object.defineProperty(globalThis, k, { configurable: true, get });
  set("sessionStorage", session);
  set("localStorage", local);
  t.after(() => was.forEach(([k, d]) => (d ? Object.defineProperty(globalThis, k, d) : delete globalThis[k])));
}

test("seen lasts for the session; only the tick box makes it last longer", async (t) => {
  let session = area();
  const local = area();
  withStorage(t, () => session, () => local);
  const first = await load();
  assert.equal(first.founderNoteSeen(), false);
  first.rememberFounderNote();
  assert.equal((await load()).founderNoteSeen(), true, "after a reload");
  assert.deepEqual(local.keys(), []);
  session = area();
  const later = await load();
  assert.equal(later.founderNoteSeen(), false, "in a new session");
  later.rememberFounderNote({ forever: true });
  session = area();
  assert.equal((await load()).founderNoteSeen(), true);
  assert.deepEqual(local.keys(), [first.FOUNDER_NOTE_KEY], "nothing else is written");
});

test("blocked storage neither breaks the page nor repeats the note", async (t) => {
  const blocked = () => {
    throw new Error("SecurityError");
  };
  withStorage(t, blocked, blocked);
  const m = await load();
  assert.equal(m.founderNoteSeen(), false);
  m.rememberFounderNote({ forever: true });
  assert.equal(m.founderNoteSeen(), true);
});
