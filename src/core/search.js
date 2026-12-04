/*
 * Catalogue search, filtering and sorting. Pure.
 */

const tokenize = (s) =>
  String(s || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .split(/[^a-z0-9+#]+/)
    .filter(Boolean);

export const DURATION_BUCKETS = [
  { id: "short", label: "Under 6 hours", test: (h) => h !== null && h < 6 },
  { id: "medium", label: "6–12 hours", test: (h) => h !== null && h >= 6 && h <= 12 },
  { id: "long", label: "Over 12 hours", test: (h) => h !== null && h > 12 },
];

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
 * filters: { q, school, track, level, duration, status, path, prereq: "none" | "any" }
 * pathways: [{ id, courses: [...] }] used by the `path` filter.
 */
export function filterCatalog(catalog, filters = {}, pathways = []) {
  const f = filters;
  const pathSet = f.path ? new Set((pathways.find((p) => p.id === f.path) || { courses: [] }).courses) : null;
  return catalog
    .map((c) => ({ c, score: scoreCourse(c, f.q) }))
    .filter(({ c, score }) => {
      if (!score) return false;
      if (f.school && c.school !== f.school) return false;
      if (f.track && c.track !== f.track) return false;
      if (f.level && c.level !== f.level) return false;
      if (f.status && c.status !== f.status) return false;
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

const LEVEL_ORDER = { beginner: 0, intermediate: 1, advanced: 2 };

export function sortResults(results, sort = "relevance", hasQuery = false) {
  const r = [...results];
  const publishedFirst = (a, b) => (a.c.status === b.c.status ? 0 : a.c.status === "published" ? -1 : 1);
  const by = {
    relevance: (a, b) => publishedFirst(a, b) || (hasQuery ? b.score - a.score : 0) || LEVEL_ORDER[a.c.level] - LEVEL_ORDER[b.c.level] || a.c.title.localeCompare(b.c.title),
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
export const FILTER_KEYS = ["q", "school", "track", "level", "duration", "status", "path", "prereq", "sort"];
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
