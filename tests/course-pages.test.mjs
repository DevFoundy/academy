/* Static course pages, sitemap and share metadata (scripts/build-course-pages.mjs). */
import test from "node:test";
import assert from "node:assert/strict";
import { access, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { CATALOG } from "../src/data/catalog.generated.js";
import { escapeHtml } from "../src/core/highlight.js";
import { SITE, buildPages, courseUrl, findDrift, renderCoursePage } from "../scripts/build-course-pages.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const indexHtml = await readFile(path.join(root, "index.html"), "utf8");
const files = buildPages(CATALOG, indexHtml);
const published = CATALOG.filter((c) => c.status === "published");
const page = (id) => files.get(`course/${id}/index.html`);
const attr = (html, re) => html.match(re)?.[1];
const canonical = (html) => attr(html, /<link rel="canonical" href="([^"]+)"/);
const og = (html, name) => attr(html, new RegExp(`<meta property="og:${name}" content="([^"]*)"`));

test("the committed pages and sitemap match the catalogue, with nothing left over", async () => {
  assert.deepEqual(await findDrift(files), { outdated: [], stale: [] });
});

test("building twice gives identical output", () => {
  assert.deepEqual(buildPages(CATALOG, indexHtml), files);
});

test("there is one page per published course and none for drafts", () => {
  assert.deepEqual([...files.keys()].sort(), [...published.map((c) => `course/${c.id}/index.html`), "sitemap.xml"].sort());
});

test("the sitemap lists the home page and every course page's canonical address", async () => {
  const locs = [...files.get("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.deepEqual(locs, [canonical(indexHtml), ...published.map((c) => canonical(page(c.id)))]);
  assert.equal(new Set(locs).size, locs.length);
  const cname = (await readFile(path.join(root, "CNAME"), "utf8")).trim();
  assert.equal(SITE, `https://${cname}/`);
  for (const l of locs) assert.ok(l.startsWith(SITE) && l.endsWith("/"), l);
});

test("each page carries the real course facts and a link into the app", () => {
  for (const c of published) {
    const html = page(c.id);
    for (const text of [c.title, c.subtitle, c.summary, c.projectTitle, ...c.skills, ...c.modules.flatMap((m) => [m.title, ...m.lessons.map((l) => l.title)])]) {
      if (text) assert.ok(html.includes(escapeHtml(text)), `${c.id}: missing "${text}"`);
    }
    assert.ok(html.includes(`class="btn btn-primary" href="../../#/course/${c.id}"`), c.id);
    for (const p of c.prerequisites) assert.match(html, new RegExp(`href="(\\.\\./${p}/|\\.\\./\\.\\./#/course/${p})"`), `${c.id}: prerequisite ${p}`);
    assert.equal(canonical(html), courseUrl(c.id));
    assert.equal(og(html, "url"), courseUrl(c.id));
    assert.equal(html.match(/<h1>/g).length, 1);
  }
});

test("pages are content, not redirects, and don't load the app", () => {
  for (const c of published) {
    const html = page(c.id);
    assert.doesNotMatch(html, /http-equiv|location\s*[.=]|noindex|src\/main\.js/i, c.id);
  }
});

test("local links are relative and resolve to real files", async () => {
  const targets = new Set();
  for (const c of published) {
    for (const [, url] of page(c.id).matchAll(/\b(?:href|src)="([^"]+)"/g)) {
      if (/^https:/.test(url) || url.startsWith("#")) continue;
      assert.ok(url.startsWith("../"), `${c.id}: ${url} should be relative`);
      const file = path.join(root, "course", c.id, url.split("#")[0]);
      targets.add(url.split("#")[0].endsWith("/") ? path.join(file, "index.html") : file);
    }
  }
  for (const t of targets) await access(t);
});

test("a draft prerequisite links to the app, because it has no page", () => {
  const draft = { ...published[0], id: "later", title: "Later", status: "draft" };
  const course = { ...published[0], prerequisites: ["later"] };
  const html = renderCoursePage(course, { byId: new Map([["later", draft]]), published, footer: "" });
  assert.ok(html.includes('<a href="../../#/course/later">Later</a> <span class="muted small">(in development)'));
});

test("course text is escaped", () => {
  const course = { ...published[0], title: `A "<b>" & co` };
  const html = renderCoursePage(course, { byId: new Map(), published, footer: "" });
  assert.ok(!html.includes("<b>"));
  assert.equal(og(html, "title"), "A &quot;&lt;b&gt;&quot; &amp; co");
});

test("missing, edited and leftover pages are all reported", async () => {
  const dir = await mkdtemp(path.join(tmpdir(), "course-pages-"));
  try {
    await mkdir(path.join(dir, "course/a"), { recursive: true });
    await mkdir(path.join(dir, "course/old"), { recursive: true });
    await writeFile(path.join(dir, "course/a/index.html"), "edited");
    await writeFile(path.join(dir, "course/old/index.html"), "x");
    const expected = new Map([["course/a/index.html", "a"], ["course/b/index.html", "b"]]);
    assert.deepEqual(await findDrift(expected, dir), { outdated: ["course/a/index.html", "course/b/index.html"], stale: ["course/old/index.html"] });
  } finally {
    await rm(dir, { recursive: true });
  }
});

test("the share image exists at the advertised size", async () => {
  for (const html of [indexHtml, page(published[0].id)]) {
    const url = og(html, "image");
    assert.ok(url.startsWith(SITE));
    const png = await readFile(path.join(root, url.slice(SITE.length)));
    assert.equal(png.toString("latin1", 1, 4), "PNG");
    assert.equal(png.readUInt32BE(16), Number(og(html, "image:width")));
    assert.equal(png.readUInt32BE(20), Number(og(html, "image:height")));
    assert.match(html, /<meta name="twitter:card" content="summary_large_image"/);
  }
});

test("the accreditation sentence and the full disclaimer are on every page", () => {
  for (const html of [indexHtml, ...published.map((c) => page(c.id))]) {
    assert.match(html, /is not an accredited institution, and its certificates are completion records/);
    assert.match(html, /<details class="footer-legal">\s*<summary>Educational disclaimer<\/summary>/);
    assert.match(html, /does not guarantee professional competence or accept responsibility for errors, losses or consequences/);
    assert.match(html, /does not imply professional endorsement or authorization/);
  }
});
