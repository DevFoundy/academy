/*
 * Catalogue search, filtering and sorting. Pure.
 */
import { SCHOOLS } from "../data/schools.js";

const tokenize = (s) =>
  String(s || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .split(/[^a-z0-9+#]+/)
    .filter(Boolean);

/** Bounds follow the real catalogue (6 to 27.5 hours), so every choice finds courses. */
export const DURATION_BUCKETS = [
  { id: "short", label: "Up to 8 hours", test: (h) => h !== null && h <= 8 },
  { id: "medium", label: "8–15 hours", test: (h) => h !== null && h > 8 && h <= 15 },
  { id: "long", label: "Over 15 hours", test: (h) => h !== null && h > 15 },
];

/** `status=development` is the public spelling; the catalogue stores "draft". Both work in links. */
export const isDevelopmentStatus = (status) => status === "development" || status === "draft";

/**
 * The two audiences the Academy serves. An unset `audience` filter means
 * everything, so older links to an education school, track or pathway still work.
 */
export const AUDIENCES = [
  { id: "technology", label: "Learn technology" },
  { id: "teaching", label: "Teach and design learning" },
];
export const audienceOf = (course) => (course.school === "education" ? "teaching" : "technology");

/** A pathway belongs to the audience most of its courses serve. */
export function audienceOfPathway(path, catalogById) {
  const courses = path.courses.map((id) => catalogById.get(id)).filter(Boolean);
  return courses.filter((c) => audienceOf(c) === "teaching").length * 2 > courses.length ? "teaching" : "technology";
}

/** Score one course for a query. 0 = no match. */
export function scoreCourse(course, query) {
  const terms = tokenize(query);
  if (!terms.length) return 1;
  const fields = [
    [tokenize(course.title), 8],
    [tokenize(course.code), 8],
    [tokenize(course.track), 5],
    [tokenize((course.tags || []).join(" ")), 5],
    [tokenize(course.subtitle), 3],
    [tokenize((course.skills || []).join(" ")), 3],
    [tokenize(course.summary), 2],
    [tokenize((course.modules || []).map((m) => [m.title, ...(m.lessons || []).map((l) => l.title)].join(" ")).join(" ")), 1.5],
    [tokenize((course.outline || []).join(" ")), 1],
  ];
  let total = 0;
  for (const term of terms) {
    let best = 0;
    for (const [tokens, weight] of fields) {
      for (const t of tokens) {
        if (t === term) best = Math.max(best, weight * 1.5);
        else if (t.startsWith(term) && term.length >= 2) best = Math.max(best, weight);
      }
    }
    if (!best) return 0; // every term must match somewhere
    total += best;
  }
  return total;
}

/**
 * filters: { q, audience, school, track, level, duration, status, path, prereq: "none" | "any" }
 * pathways: [{ id, courses: [...] }] used by the `path` filter.
 */
export function filterCatalog(catalog, filters = {}, pathways = []) {
  const f = filters;
  const pathSet = f.path ? new Set((pathways.find((p) => p.id === f.path) || { courses: [] }).courses) : null;
  return catalog
    .map((c) => ({ c, score: scoreCourse(c, f.q) }))
    .filter(({ c, score }) => {
      if (!score) return false;
      if (f.audience && audienceOf(c) !== f.audience) return false;
      if (f.school && c.school !== f.school) return false;
      if (f.track && c.track !== f.track) return false;
      if (f.level && c.level !== f.level) return false;
      if (f.status && (isDevelopmentStatus(f.status) ? c.status === "published" : c.status !== f.status)) return false;
      if (f.duration) {
        const b = DURATION_BUCKETS.find((d) => d.id === f.duration);
        if (b && !b.test(c.hours)) return false;
      }
      if (pathSet && !pathSet.has(c.id)) return false;
      if (f.prereq === "none" && (c.prerequisites || []).length) return false;
      if (f.prereq === "any" && !(c.prerequisites || []).length) return false;
      return true;
    });
}

/**
 * What the catalogue shows for a set of filters. Courses you can take are the
 * default; courses in development only appear when asked for, but `alsoInDevelopment`
 * says how many would match so a search for one is never a dead end.
 */
export function catalogView(catalog, filters = {}, pathways = []) {
  const development = isDevelopmentStatus(filters.status);
  const matches = filterCatalog(catalog, { ...filters, status: "" }, pathways);
  const published = matches.filter(({ c }) => c.status === "published");
  const upcoming = matches.filter(({ c }) => c.status !== "published");
  return { development, results: development ? upcoming : published, alsoInDevelopment: development ? 0 : upcoming.length };
}

/**
 * Change one filter. The audience switch overlaps with school, track and
 * pathway, so when a new choice contradicts an older one, the older one gives way.
 */
export function changeFilter(filters, key, value, catalog, pathways = []) {
  const next = { ...filters, [key]: value };
  if (!next.audience) return next;
  const possible = (k) => !next[k] || filterCatalog(catalog, { audience: next.audience, [k]: next[k] }, pathways).length > 0;
  if (key === "audience") {
    for (const k of ["school", "track", "path"]) if (!possible(k)) next[k] = "";
  } else if (!possible(key)) next.audience = "";
  return next;
}

/** How many courses each value of one filter would give, with every other filter kept. */
export function facetCounts(catalog, filters, key, values, pathways = []) {
  const all = catalogView(catalog, { ...filters, [key]: "" }, pathways).results.map((x) => x.c);
  return new Map([["", all.length], ...values.map((v) => [v, filterCatalog(all, { [key]: v }, pathways).length])]);
}

/** For a dead end: which single filter to drop, and how many courses that would bring back. Best first. */
export function relaxations(catalog, filters, pathways = []) {
  return ["q", "audience", "school", "track", "level", "duration", "path", "prereq"]
    .filter((k) => filters[k])
    .map((key) => ({ key, count: catalogView(catalog, { ...filters, [key]: "" }, pathways).results.length }))
    .filter((x) => x.count)
    .sort((a, b) => b.count - a.count);
}

/** Edit distance, counting two swapped neighbours as one slip. Stops caring above `max`. */
function distance(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 0; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  return d[a.length][b.length];
}

/** A corrected spelling of `query` that does find published courses, or "" when there is none. */
export function suggestQuery(catalog, query) {
  const published = catalog.filter((c) => c.status === "published");
  const finds = (q) => published.some((c) => scoreCourse(c, q));
  const terms = tokenize(query);
  if (!terms.length || finds(query)) return "";
  const vocabulary = new Set(published.flatMap((c) => tokenize([c.title, c.track, ...(c.tags || [])].join(" "))).filter((w) => w.length > 2));
  const fixed = terms.map((term) => {
    if (finds(term)) return term;
    const max = term.length < 4 ? 0 : term.length < 7 ? 1 : 2;
    const near = [...vocabulary].map((w) => [distance(term, w, max), w]).filter(([d]) => d <= max).sort((a, b) => a[0] - b[0] || a[1].localeCompare(b[1]));
    return near[0]?.[1] || term;
  });
  const out = fixed.join(" ");
  return out !== terms.join(" ") && finds(out) ? out : "";
}

/** Published courses that match at least one word of a search nothing matches completely. */
export function nearestCourses(catalog, query, limit = 3) {
  const terms = tokenize(query).filter((t) => t.length > 2);
  return catalog
    .filter((c) => c.status === "published")
    .map((c) => {
      const scores = terms.map((t) => scoreCourse(c, t)).filter(Boolean);
      return { c, hits: scores.length, score: scores.reduce((a, b) => a + b, 0) };
    })
    .filter((x) => x.hits)
    .sort((a, b) => b.hits - a.hits || b.score - a.score || a.c.title.localeCompare(b.c.title))
    .slice(0, limit)
    .map((x) => x.c);
}

const LEVEL_ORDER = { beginner: 0, intermediate: 1, advanced: 2 };

/** Hand-picked opening order for "Recommended": good first courses, broadest appeal first. */
export const RECOMMENDED_ORDER = ["python-for-beginners", "html-css-foundations", "intro-to-ai", "javascript-fundamentals", "prompt-engineering-fundamentals", "git-and-github"];

/**
 * Recommended order: the hand-picked courses, then one course from each school
 * in turn (easiest first within a school) so no single school fills the page.
 */
export function recommendedOrder(courses) {
  const byId = new Map(courses.map((c) => [c.id, c]));
  const picked = RECOMMENDED_ORDER.map((id) => byId.get(id)).filter(Boolean);
  const rest = courses.filter((c) => !RECOMMENDED_ORDER.includes(c.id));
  const known = SCHOOLS.map((s) => s.id);
  const schools = [...known, ...new Set(rest.map((c) => c.school).filter((id) => !known.includes(id)))];
  const queues = schools.map((id) => rest.filter((c) => c.school === id).sort((a, b) => LEVEL_ORDER[a.level] - LEVEL_ORDER[b.level] || a.title.localeCompare(b.title)));
  const mixed = [];
  while (queues.some((q) => q.length)) for (const q of queues) if (q.length) mixed.push(q.shift());
  return [...picked, ...mixed];
}

export function sortResults(results, sort = "relevance", hasQuery = false) {
  const r = [...results];
  const publishedFirst = (a, b) => (a.c.status === b.c.status ? 0 : a.c.status === "published" ? -1 : 1);
  const rank = new Map(recommendedOrder(r.map((x) => x.c)).map((c, i) => [c.id, i]));
  const by = {
    relevance: (a, b) => publishedFirst(a, b) || (hasQuery ? b.score - a.score : 0) || rank.get(a.c.id) - rank.get(b.c.id),
    title: (a, b) => a.c.title.localeCompare(b.c.title),
    level: (a, b) => LEVEL_ORDER[a.c.level] - LEVEL_ORDER[b.c.level] || publishedFirst(a, b) || a.c.title.localeCompare(b.c.title),
    shortest: (a, b) => publishedFirst(a, b) || (a.c.hours ?? 999) - (b.c.hours ?? 999),
    longest: (a, b) => publishedFirst(a, b) || (b.c.hours ?? -1) - (a.c.hours ?? -1),
  };
  return r.sort(by[sort] || by.relevance).map((x) => x.c);
}

/** Lesson-level matches for the command palette. */
export function searchLessons(catalog, query, limit = 8) {
  const terms = tokenize(query);
  if (!terms.length) return [];
  const out = [];
  for (const c of catalog) {
    if (c.status !== "published") continue;
    for (const m of c.modules || []) {
      for (const l of m.lessons || []) {
        const tokens = tokenize(`${l.title} ${m.title}`);
        const ok = terms.every((t) => tokens.some((x) => x.startsWith(t)));
        if (ok) out.push({ course: c, module: m, lesson: l, score: terms.filter((t) => tokenize(l.title).some((x) => x.startsWith(t))).length });
      }
    }
  }
  return out.sort((a, b) => b.score - a.score).slice(0, limit);
}

/** Wrap matching terms in <mark> — input must already be HTML-escaped. */
export function highlightTerms(escapedText, query) {
  const terms = tokenize(query).filter((t) => t.length >= 2);
  if (!terms.length) return escapedText;
  const re = new RegExp(`\\b(${terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
  return escapedText.replace(re, "<mark>$1</mark>");
}

/** Read/write catalogue filters from the hash query string. */
export const FILTER_KEYS = ["q", "audience", "school", "track", "level", "duration", "status", "path", "prereq", "sort"];
export function filtersFromQuery(query) {
  const f = {};
  for (const k of FILTER_KEYS) if (query[k]) f[k] = String(query[k]);
  return f;
}
export function queryFromFilters(f) {
  const p = new URLSearchParams();
  for (const k of FILTER_KEYS) if (f[k]) p.set(k, f[k]);
  const s = p.toString();
  return s ? `?${s}` : "";
}
