/*
 * Hash router. Hash URLs (#/course/x) work on GitHub Pages project sites
 * without 404 rewrites, so deep links survive the /academy/ base path.
 * parseHash/matchRoute are pure and unit-tested.
 */

export function parseHash(hash) {
  const raw = String(hash || "").replace(/^#/, "") || "/";
  const [pathPart, queryPart = ""] = raw.split("?");
  const path = "/" + pathPart.split("/").filter(Boolean).map(decodeURIComponent).join("/");
  const query = Object.fromEntries(new URLSearchParams(queryPart));
  return { path, segments: path.split("/").filter(Boolean), query };
}

/** Patterns like "/course/:id" or "/learn/:course/:lesson". */
export function matchRoute(routes, path) {
  const segs = path.split("/").filter(Boolean);
  for (const r of routes) {
    const parts = r.pattern.split("/").filter(Boolean);
    if (parts.length !== segs.length) continue;
    const params = {};
    let ok = true;
    for (let i = 0; i < parts.length; i++) {
      if (parts[i].startsWith(":")) params[parts[i].slice(1)] = segs[i];
      else if (parts[i] !== segs[i]) {
        ok = false;
        break;
      }
    }
    if (ok) return { route: r, params };
  }
  return null;
}

/** Old single-course routes → new routes. */
export function legacyRedirect(path, legacyLessonMap) {
  const m = /^\/lesson\/(\d+-\d+)$/.exec(path);
  if (m) {
    const lid = legacyLessonMap?.[m[1]];
    return lid ? `#/learn/ai-assisted-development/${lid}` : "#/course/ai-assisted-development";
  }
  const q = /^\/quiz\/(\d+)$/.exec(path);
  if (q) return "#/course/ai-assisted-development";
  if (path === "/learn") return "#/dashboard";
  if (path === "/project") return "#/learn/ai-assisted-development/project";
  if (path === "/resources") return "#/course/ai-assisted-development#resources";
  return null;
}

export function href(path, query) {
  const q = query ? new URLSearchParams(Object.entries(query).filter(([, v]) => v !== undefined && v !== "")).toString() : "";
  return `#${path}${q ? `?${q}` : ""}`;
}
