import { test } from "node:test";
import assert from "node:assert/strict";
import { parseHash, matchRoute, legacyRedirect, href } from "../src/core/router.js";
import { gradeQuestion, gradeAssessment, normalizeText, normalizeCode, shuffleSeeded, isAnswered } from "../src/core/scoring.js";
import { markdown, inline, safeUrl } from "../src/core/markdown.js";
import { highlight } from "../src/core/highlight.js";
import { filterCatalog, sortResults, scoreCourse, filtersFromQuery, queryFromFilters, highlightTerms } from "../src/core/search.js";
import { makeCertificateId, CERT_ID_PATTERN, awardDraft, certificateFromAward, checkFingerprint } from "../src/core/certificate.js";

/* ---------------------------------------------------------------- routing */
test("parseHash handles paths, encoding and query strings", () => {
  assert.deepEqual(parseHash("#/course/python-for-beginners"), { path: "/course/python-for-beginners", segments: ["course", "python-for-beginners"], query: {} });
  assert.deepEqual(parseHash("#/courses?school=ai&q=neural%20nets").query, { school: "ai", q: "neural nets" });
  assert.equal(parseHash("").path, "/");
  assert.equal(parseHash("#").path, "/");
  assert.equal(parseHash("#//learn///x/").path, "/learn/x");
});

test("matchRoute picks the first matching pattern and extracts params", () => {
  const routes = [{ pattern: "/learn/:course/project" }, { pattern: "/learn/:course/assessment/:module" }, { pattern: "/learn/:course/:lesson" }, { pattern: "/" }];
  assert.deepEqual(matchRoute(routes, "/learn/sql/project").params, { course: "sql" });
  assert.equal(matchRoute(routes, "/learn/sql/project").route.pattern, "/learn/:course/project");
  assert.deepEqual(matchRoute(routes, "/learn/sql/assessment/final").params, { course: "sql", module: "final" });
  assert.deepEqual(matchRoute(routes, "/learn/sql/joins").params, { course: "sql", lesson: "joins" });
  assert.equal(matchRoute(routes, "/").route.pattern, "/");
  assert.equal(matchRoute(routes, "/nope/x/y/z/w"), null);
});

test("legacy routes from the single-course Academy redirect", () => {
  const map = { "1-1": "what-is-ai-assisted-development" };
  assert.equal(legacyRedirect("/lesson/1-1", map), "#/learn/ai-assisted-development/what-is-ai-assisted-development");
  assert.equal(legacyRedirect("/lesson/9-9", map), "#/course/ai-assisted-development");
  assert.equal(legacyRedirect("/project", map), "#/learn/ai-assisted-development/project");
  assert.equal(legacyRedirect("/learn", map), "#/dashboard");
  assert.equal(legacyRedirect("/courses", map), null);
  assert.equal(href("/courses", { q: "x y", school: "" }), "#/courses?q=x+y");
});

/* ---------------------------------------------------------------- scoring */
test("single, scenario and debug questions grade by index/line", () => {
  assert.equal(gradeQuestion({ type: "single", answer: 2 }, 2).correct, true);
  assert.equal(gradeQuestion({ type: "single", answer: 2 }, 1).correct, false);
  assert.equal(gradeQuestion({ type: "scenario", answer: 0 }, 0).correct, true);
  assert.equal(gradeQuestion({ type: "debug", answerLine: 4 }, 4).correct, true);
  assert.equal(gradeQuestion({ type: "debug", answerLine: 4 }, 3).correct, false);
});

test("multi-select is all-or-nothing and order-insensitive", () => {
  const q = { type: "multi", answers: [0, 2] };
  assert.equal(gradeQuestion(q, [2, 0]).correct, true);
  assert.equal(gradeQuestion(q, [0]).correct, false);
  assert.equal(gradeQuestion(q, [0, 1, 2]).correct, false);
});

test("fill answers are case/whitespace/punctuation tolerant; code ignores whitespace", () => {
  assert.equal(gradeQuestion({ type: "fill", accept: ["stringify"] }, "  Stringify. ").correct, true);
  assert.equal(gradeQuestion({ type: "fill", accept: ["git switch"] }, "git   switch").correct, true);
  assert.equal(gradeQuestion({ type: "fill", accept: ["stringify"] }, "parse").correct, false);
  assert.equal(gradeQuestion({ type: "code", accept: ["JSON.parse(raw)"] }, "JSON.parse( raw );").correct, true);
  assert.equal(gradeQuestion({ type: "code", accept: ["return a + b"] }, "return b + a").correct, false);
  assert.equal(normalizeText("“Hello”"), "hello");
  assert.equal(normalizeCode("x = 'a';"), "x='a'");
});

test("order questions require the exact sequence", () => {
  const q = { type: "order", items: ["a", "b", "c"] };
  assert.equal(gradeQuestion(q, ["a", "b", "c"]).correct, true);
  assert.equal(gradeQuestion(q, ["b", "a", "c"]).correct, false);
  assert.notDeepEqual(shuffleSeeded(q.items, 7), q.items, "shuffled items never start solved");
  assert.deepEqual([...shuffleSeeded(q.items, 7)].sort(), q.items);
});

test("short answers are not auto-scored and don't affect the total", () => {
  const qs = [{ type: "single", answer: 0 }, { type: "short", modelAnswer: "x", keyPoints: ["a", "b"] }, { type: "single", answer: 1 }];
  const r = gradeAssessment(qs, [0, { text: "a reasonably long answer" }, 0], 0.5);
  assert.equal(r.total, 2);
  assert.equal(r.correct, 1);
  assert.equal(r.percent, 50);
  assert.equal(r.passed, true);
  assert.equal(gradeAssessment(qs, [1, null, 0], 0.7).passed, false);
  assert.equal(isAnswered({ type: "short" }, { text: "too short" }), false);
});

test("pass mark boundary is inclusive", () => {
  const qs = Array.from({ length: 10 }, () => ({ type: "single", answer: 0 }));
  assert.equal(gradeAssessment(qs, [0, 0, 0, 0, 0, 0, 0, 1, 1, 1], 0.7).passed, true);
  assert.equal(gradeAssessment(qs, [0, 0, 0, 0, 0, 0, 1, 1, 1, 1], 0.7).passed, false);
});

/* ---------------------------------------------------------------- rendering safety */
test("markdown escapes raw HTML and script injection", () => {
  const html = markdown('Hello <script>alert(1)</script> and <img src=x onerror="alert(1)">');
  assert.ok(!html.includes("<script>"));
  assert.ok(!html.includes("<img"));
  assert.ok(html.includes("&lt;script&gt;"));
});

test("markdown links allow only https and in-app routes", () => {
  assert.equal(safeUrl("javascript:alert(1)"), null);
  assert.equal(safeUrl("http://example.com"), null);
  assert.equal(safeUrl("https://developer.mozilla.org/"), "https://developer.mozilla.org/");
  assert.equal(safeUrl("#/course/intro-to-ai"), "#/course/intro-to-ai");
  assert.ok(!inline("[x](javascript:alert(1))").includes("href"));
  assert.ok(inline("[MDN](https://developer.mozilla.org)").includes('rel="noopener noreferrer"'));
  const breakout = inline('[x](https://a.com" onmouseover="alert(1))');
  assert.ok(!breakout.includes("<a") && !breakout.includes('"'), "attribute breakout stays escaped text");
});

test("markdown renders the supported block syntax", () => {
  const html = markdown("## Title\n\n- one\n- two\n\n1. a\n2. b\n\n```js\nconst a = 1;\n```\n\n| A | B |\n|---|---|\n| 1 | 2 |\n\n:::tip Remember\nBe **kind**.\n:::\n\n> quoted");
  for (const frag of ["<h2>Title</h2>", "<ul>", "<ol>", 'class="language-js"', "<table>", 'class="callout callout-tip"', "<strong>kind</strong>", "<blockquote>"]) assert.ok(html.includes(frag), frag);
});

test("code inside backticks is escaped, not formatted", () => {
  assert.equal(inline("`<b>**x**</b>`"), "<code>&lt;b&gt;**x**&lt;/b&gt;</code>");
});

test("highlighter escapes everything it emits", () => {
  const out = highlight('const s = "<img src=x onerror=alert(1)>"; // </script>', "javascript");
  assert.ok(!out.includes("<img") && !out.includes("</script>"));
  assert.ok(out.includes('class="tok-keyword"'));
  assert.ok(highlight("<div class=\"a\">x</div>", "html").includes("tok-tag"));
  assert.equal(highlight("<b>", "unknown-lang"), "&lt;b&gt;");
});

/* ---------------------------------------------------------------- search */
const CAT = [
  { id: "a", title: "Python for Beginners", subtitle: "", summary: "Write real programs", tags: ["python"], skills: [], school: "programming", level: "beginner", status: "published", hours: 9, prerequisites: [], modules: [{ title: "Loops", lessons: [{ id: "l1", title: "for loops" }] }] },
  { id: "b", title: "Databases and SQL", subtitle: "", summary: "Query data", tags: ["sql"], skills: [], school: "cs", level: "beginner", status: "published", hours: 11, prerequisites: [], modules: [] },
  { id: "c", title: "Intermediate Python", subtitle: "", summary: "Classes and testing", tags: [], skills: [], school: "programming", level: "intermediate", status: "draft", hours: null, prerequisites: ["a"], modules: [], outline: ["Classes"] },
];
test("search requires every term to match and ranks titles first", () => {
  assert.ok(scoreCourse(CAT[0], "python") > scoreCourse(CAT[2], "classes"));
  assert.equal(scoreCourse(CAT[1], "python"), 0);
  assert.ok(scoreCourse(CAT[0], "pyth loops") > 0, "prefix + lesson match");
  assert.deepEqual(filterCatalog(CAT, { q: "python" }).map((x) => x.c.id).sort(), ["a", "c"]);
});
test("filters combine and published courses sort first", () => {
  assert.deepEqual(filterCatalog(CAT, { school: "programming", prereq: "none" }).map((x) => x.c.id), ["a"]);
  assert.deepEqual(filterCatalog(CAT, { status: "draft" }).map((x) => x.c.id), ["c"]);
  assert.deepEqual(filterCatalog(CAT, { duration: "long" }).map((x) => x.c.id), []);
  assert.deepEqual(sortResults(filterCatalog(CAT, {}), "relevance").map((c) => c.id).at(-1), "c");
  assert.deepEqual(filterCatalog(CAT, { path: "p1" }, [{ id: "p1", courses: ["b"] }]).map((x) => x.c.id), ["b"]);
});
test("filters round-trip through the URL", () => {
  const f = { q: "neural nets", school: "ai", sort: "title" };
  assert.deepEqual(filtersFromQuery(Object.fromEntries(new URLSearchParams(queryFromFilters(f).slice(1)))), f);
  assert.equal(highlightTerms("Python basics", "pyth"), "<mark>Pyth</mark>on basics");
});

/* ---------------------------------------------------------------- certificates */
test("certificate ids are well-formed and fingerprints detect edits", async () => {
  const id = makeCertificateId(new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));
  assert.match(id, CERT_ID_PATTERN);
  assert.equal(makeCertificateId(new Uint8Array(10)), "DFA-00000-00000-00000");
  const cert = await certificateFromAward({ ...awardDraft({ course: { id: "x", title: "X", skills: ["a"] }, name: "  Sam  " }), issuedAt: 1000 });
  assert.equal(cert.name, "Sam");
  assert.equal(cert.kind, "account");
  assert.equal(await checkFingerprint(cert), true);
  assert.equal(await checkFingerprint({ ...cert, name: "Someone else" }), false);
});

test("track filter and course code search (catalogue codes from the course map)", () => {
  const cat = [
    { id: "x", code: "DFA-0751", track: "Learning Science", title: "Memory and Retrieval Basics", subtitle: "", summary: "", tags: [], skills: [], school: "education", level: "beginner", status: "published", hours: 5, prerequisites: [], modules: [] },
    { id: "y", code: "DFA-0761", track: "Instructional Design", title: "Writing Measurable Learning Outcomes", subtitle: "", summary: "", tags: [], skills: [], school: "education", level: "beginner", status: "published", hours: 5, prerequisites: [], modules: [] },
  ];
  assert.deepEqual(filterCatalog(cat, { track: "Learning Science" }).map((r) => r.c.id), ["x"]);
  assert.deepEqual(filterCatalog(cat, { q: "DFA-0761" }).map((r) => r.c.id), ["y"]);
  assert.deepEqual(filterCatalog(cat, { q: "instructional design" }).map((r) => r.c.id), ["y"]);
});

// D1 (audit): bold, italic and links can wrap inline code.
test("inline formatting wraps code spans", async () => {
  const { inline, plainText } = await import("../src/core/markdown.js");
  assert.equal(inline("**`x`**"), "<strong><code>x</code></strong>");
  assert.equal(inline("**see `a` and `b`**"), "<strong>see <code>a</code> and <code>b</code></strong>");
  assert.equal(inline("*use `y` here*"), "<em>use <code>y</code> here</em>");
  assert.ok(inline("[the `fetch` docs](https://developer.mozilla.org)").startsWith('<a href="https://developer.mozilla.org" target="_blank" rel="noopener noreferrer">the <code>fetch</code> docs'));
  assert.equal(inline("`**not bold**`"), "<code>**not bold**</code>");
  assert.equal(inline("a `<i>` b"), "a <code>&lt;i&gt;</code> b");
  assert.ok(!inline("**`x`** and \u0000 0 \u0000").includes("undefined"));
  // D3: legends use plain text.
  assert.equal(plainText("What does **`len(x)`** return for [a *list*](https://a.org)?"), "What does len(x) return for a list?");
});

// D2 (audit): fenced code is rejected in prompts and rendered from `code` instead.
test("the validator rejects fenced code in a question prompt", async () => {
  const { validateQuestion } = await import("../src/core/schema.js");
  const errors = [];
  validateQuestion({ type: "single", prompt: "What prints?\n\n```python\nprint(1)\n```", options: ["1", "2"], answer: 0, explain: "It prints one." }, "q", errors);
  assert.ok(errors.some((e) => /fenced code/.test(e)), errors.join("; "));
  const ok = [];
  validateQuestion({ type: "single", prompt: "What prints?", code: "print(1)", language: "python", options: ["1", "2"], answer: 0, explain: "It prints one." }, "q", ok);
  assert.deepEqual(ok, []);
});

// technical-documentation-14: ~~~ fences can wrap a README that itself contains ``` blocks.
test("tilde fences render as code and may contain backtick fences", async () => {
  const { markdown } = await import("../src/core/markdown.js");
  const { countWords, countCodeLines } = await import("../src/core/schema.js");
  const src = "Intro.\n\n~~~markdown\n# Title\n\n```bash\nnpm test\n```\n~~~\n\nAfter.";
  const html = markdown(src);
  assert.match(html, /npm test/);
  assert.ok(!/<pre[^>]*>[\s\S]*<\/pre>[\s\S]*<pre/.test(html), "one code block, not two");
  assert.match(html, /```bash/, "inner fence shown as text inside the block");
  assert.match(html, /<p>After\.<\/p>/);
  assert.equal(countWords(src), 2, "code inside ~~~ is not counted as prose");
  assert.equal(countCodeLines(src), 6, "same convention as backtick fences (content lines + 1)");
});

// Reference fix: DOIs with parentheses (scaling-mentor-communities, Dunbar 1992) must not be cut at the first ")".
test("markdown links keep balanced parentheses in the URL", async () => {
  const { markdown, plainText } = await import("../src/core/markdown.js");
  const html = markdown("See [Neocortex](https://doi.org/10.1016/0047-2484(92)90081-J). Next.");
  assert.match(html, /href="https:\/\/doi\.org\/10\.1016\/0047-2484\(92\)90081-J"/);
  assert.match(html, /<\/a>\. Next\./);
  assert.match(markdown("A [plain](https://example.org/a) link (with a note)."), /href="https:\/\/example\.org\/a"[^>]*>plain<span[^>]*>[^<]*<\/span><\/a> link \(with a note\)\./);
  assert.equal(plainText("[x](https://doi.org/10.1/a(1)b) y"), "x y");
});
