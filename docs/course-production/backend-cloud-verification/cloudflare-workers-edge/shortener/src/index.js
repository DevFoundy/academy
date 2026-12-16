import { validateLink, randomSlug, SLUG_RE } from "./logic.js";

const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json", ...headers } });
const problem = (status, title, detail) =>
  new Response(JSON.stringify({ type: "about:blank", title, status, detail }), {
    status,
    headers: { "content-type": "application/problem+json" },
  });

async function sha256Hex(text) {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function isAdmin(request, env) {
  const auth = request.headers.get("Authorization") || "";
  if (!auth.startsWith("Bearer ")) return false;
  const presented = new TextEncoder().encode(await sha256Hex(auth.slice(7)));
  const expected = new TextEncoder().encode(env.ADMIN_TOKEN_SHA256);
  return presented.byteLength === expected.byteLength && crypto.subtle.timingSafeEqual(presented, expected);
}

async function resolve(slug, env, ctx) {
  const cached = await env.LINK_CACHE.get(`link:${slug}`);
  if (cached) return { target: cached, source: "kv" };
  const row = await env.DB.prepare(
    "SELECT target FROM links WHERE slug = ? AND (expires_at IS NULL OR expires_at > ?)"
  ).bind(slug, Date.now()).first();
  if (!row) return null;
  ctx.waitUntil(env.LINK_CACHE.put(`link:${slug}`, row.target, { expirationTtl: 300 }));
  return { target: row.target, source: "d1" };
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (path === "/api/links" && request.method === "POST") {
      if (!(await isAdmin(request, env))) return problem(401, "Unauthorized", "Admin token required.");
      const { success } = await env.CREATE_LIMITER.limit({ key: "admin" });
      if (!success) return problem(429, "Too Many Requests", "Link creation is rate limited.");
      let body;
      try { body = await request.json(); } catch { return problem(400, "Bad Request", "Invalid JSON."); }
      const errors = validateLink(body);
      if (errors.length) return problem(422, "Unprocessable Content", errors.join("; "));
      const slug = body.slug ?? randomSlug(crypto.getRandomValues(new Uint8Array(7)));
      const expiresAt = body.ttlDays ? Date.now() + body.ttlDays * 86400000 : null;
      const row = await env.DB.prepare(
        "INSERT INTO links (slug, target, created_at, expires_at) VALUES (?1, ?2, ?3, ?4) ON CONFLICT(slug) DO NOTHING RETURNING slug"
      ).bind(slug, body.target, Date.now(), expiresAt).first();
      if (!row) return problem(409, "Conflict", "Slug already taken.");
      return json({ slug, shortUrl: `${env.PUBLIC_BASE}/${slug}` }, 201, { Location: `/api/links/${slug}` });
    }

    const adminMatch = path.match(/^\/api\/links\/([a-z0-9-]+)$/);
    if (adminMatch) {
      if (!(await isAdmin(request, env))) return problem(401, "Unauthorized", "Admin token required.");
      if (request.method === "DELETE") {
        const r = await env.DB.prepare("DELETE FROM links WHERE slug = ?").bind(adminMatch[1]).run();
        ctx.waitUntil(env.LINK_CACHE.delete(`link:${adminMatch[1]}`));
        return r.meta.changes ? new Response(null, { status: 204 }) : problem(404, "Not Found", "No such link.");
      }
      const row = await env.DB.prepare("SELECT slug, target, clicks, expires_at FROM links WHERE slug = ?").bind(adminMatch[1]).first();
      return row ? json(row) : problem(404, "Not Found", "No such link.");
    }

    const slug = path.slice(1);
    if (request.method === "GET" && SLUG_RE.test(slug)) {
      const hit = await resolve(slug, env, ctx);
      if (!hit) return problem(404, "Not Found", "Unknown or expired link.");
      ctx.waitUntil(env.DB.prepare("UPDATE links SET clicks = clicks + 1 WHERE slug = ?").bind(slug).run());
      return new Response(null, { status: 302, headers: { Location: hit.target, "X-Resolved-From": hit.source, "Cache-Control": "no-store" } });
    }
    return problem(404, "Not Found", "No route.");
  },

  async scheduled(controller, env) {
    const r = await env.DB.prepare("DELETE FROM links WHERE expires_at IS NOT NULL AND expires_at <= ?").bind(controller.scheduledTime).run();
    console.log(JSON.stringify({ event: "purge", deleted: r.meta.changes }));
  },
};
