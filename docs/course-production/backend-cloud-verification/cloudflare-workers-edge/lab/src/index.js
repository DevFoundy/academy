import { DurableObject } from "cloudflare:workers";

// ---------- Durable Object (lesson: durable-objects) ----------
export class Counter extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.ctx.storage.sql.exec(
      "CREATE TABLE IF NOT EXISTS hits (name TEXT PRIMARY KEY, n INTEGER NOT NULL)"
    );
  }

  async increment(name) {
    this.ctx.storage.sql.exec(
      "INSERT INTO hits (name, n) VALUES (?, 1) ON CONFLICT(name) DO UPDATE SET n = n + 1",
      name
    );
    return this.ctx.storage.sql.exec("SELECT n FROM hits WHERE name = ?", name).one().n;
  }
}

// ---------- helpers (lesson: routing, errors) ----------
function json(data, status = 200, extra = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", ...extra },
  });
}

function problem(status, title, detail) {
  return new Response(JSON.stringify({ type: "about:blank", title, status, detail }), {
    status,
    headers: { "content-type": "application/problem+json" },
  });
}

// ---------- CORS + security headers (lesson: cors) ----------
function corsHeaders(request, env) {
  const origin = request.headers.get("Origin");
  const allowed = env.ALLOWED_ORIGINS.split(",");
  if (!origin || !allowed.includes(origin)) return {};
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Max-Age": "600",
    "Vary": "Origin",
  };
}

function withSecurityHeaders(response) {
  const r = new Response(response.body, response);
  r.headers.set("X-Content-Type-Options", "nosniff");
  r.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  r.headers.set("Content-Security-Policy", "default-src 'none'; frame-ancestors 'none'");
  r.headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  return r;
}

// ---------- JWT HS256 (lesson: auth) ----------
function b64urlToBytes(s) {
  const b64 = s.replace(/-/g, "+").replace(/_/g, "/");
  const padded = b64 + "=".repeat((4 - (b64.length % 4)) % 4);
  return Uint8Array.from(atob(padded), (c) => c.charCodeAt(0));
}

async function verifyJwtHS256(token, secret, nowSeconds) {
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [h, p, sig] = parts;
  const header = JSON.parse(new TextDecoder().decode(b64urlToBytes(h)));
  if (header.alg !== "HS256") return null; // never trust the token to pick the algorithm
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["verify"]
  );
  const ok = await crypto.subtle.verify(
    "HMAC",
    key,
    b64urlToBytes(sig),
    new TextEncoder().encode(`${h}.${p}`)
  );
  if (!ok) return null;
  const claims = JSON.parse(new TextDecoder().decode(b64urlToBytes(p)));
  if (typeof claims.exp !== "number" || claims.exp <= nowSeconds) return null;
  return claims;
}

async function sha256Hex(text) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const { pathname } = url;

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(request, env) });
    }

    // lesson: lifecycle + waitUntil
    if (pathname === "/hello") {
      ctx.waitUntil(env.CONFIG.put("last-hello", new Date().toISOString()));
      console.log(JSON.stringify({ event: "hello", path: pathname, colo: request.cf?.colo ?? "local" }));
      return new Response(`Hello from ${pathname}\n`, {
        headers: { "content-type": "text/plain; charset=utf-8" },
      });
    }
    if (pathname === "/last-hello") {
      return json({ lastHello: await env.CONFIG.get("last-hello") });
    }

    // lesson: env and vars
    if (pathname === "/env") {
      return json({ appEnv: env.APP_ENV, hasSecret: typeof env.JWT_SECRET === "string" });
    }

    // lesson: validation + errors
    if (pathname === "/api/users" && request.method === "POST") {
      if (!(request.headers.get("content-type") || "").includes("application/json")) {
        return problem(415, "Unsupported Media Type", "Send application/json.");
      }
      let body;
      try {
        body = await request.json();
      } catch {
        return problem(400, "Bad Request", "Body is not valid JSON.");
      }
      const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
      const name = typeof body.name === "string" ? body.name.trim() : "";
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || name.length < 1 || name.length > 80) {
        return problem(422, "Unprocessable Content", "email must be valid and name 1-80 chars.");
      }
      const row = await env.DB.prepare(
        "INSERT INTO users (email, name) VALUES (?1, ?2) ON CONFLICT(email) DO NOTHING RETURNING id, email, name, plan"
      )
        .bind(email, name)
        .first();
      if (!row) return problem(409, "Conflict", "That email is already registered.");
      return json(row, 201, { Location: `/api/users/${row.id}` });
    }
    const userMatch = pathname.match(/^\/api\/users\/(\d+)$/);
    if (userMatch && request.method === "GET") {
      const user = await env.DB.prepare("SELECT id, email, name, plan FROM users WHERE id = ?")
        .bind(Number(userMatch[1]))
        .first();
      return user ? json(user) : problem(404, "Not Found", "No such user.");
    }
    if (pathname === "/api/users" && request.method === "GET") {
      const { results } = await env.DB.prepare("SELECT id, email FROM users ORDER BY id LIMIT ?")
        .bind(10)
        .run();
      return json({ users: results });
    }
    if (pathname === "/api/batch") {
      try {
        await env.DB.batch([
          env.DB.prepare("INSERT INTO users (email, name) VALUES (?, ?)").bind("batch@example.com", "Batch"),
          env.DB.prepare("INSERT INTO users (email, name) VALUES (?, ?)").bind("batch@example.com", "Dup"),
        ]);
        return json({ ok: true });
      } catch (err) {
        const n = await env.DB.prepare("SELECT COUNT(*) AS n FROM users WHERE email = ?")
          .bind("batch@example.com")
          .first("n");
        return json({ ok: false, rowsAfterFailedBatch: n });
      }
    }

    // lesson: CORS
    if (pathname === "/api/ping") {
      return withSecurityHeaders(json({ pong: true }, 200, corsHeaders(request, env)));
    }

    // lesson: KV
    const kvMatch = pathname.match(/^\/kv\/([\w-]+)$/);
    if (kvMatch) {
      if (request.method === "PUT") {
        await env.CONFIG.put(kvMatch[1], await request.text(), { expirationTtl: 3600 });
        return new Response(null, { status: 204 });
      }
      const value = await env.CONFIG.get(kvMatch[1]);
      return value === null ? problem(404, "Not Found", "No such key.") : new Response(value);
    }
    if (pathname === "/kv-json") {
      await env.CONFIG.put("flags", JSON.stringify({ beta: true }));
      const flags = await env.CONFIG.get("flags", { type: "json" });
      return json(flags);
    }

    // lesson: R2
    const r2Match = pathname.match(/^\/files\/([\w.-]+)$/);
    if (r2Match) {
      const key = r2Match[1];
      if (request.method === "PUT") {
        const obj = await env.FILES.put(key, request.body, {
          httpMetadata: { contentType: request.headers.get("content-type") || "application/octet-stream" },
        });
        return json({ key: obj.key, size: obj.size, etag: obj.httpEtag }, 201);
      }
      const object = await env.FILES.get(key);
      if (object === null) return problem(404, "Not Found", "No such file.");
      const headers = new Headers();
      object.writeHttpMetadata(headers);
      headers.set("etag", object.httpEtag);
      return new Response(object.body, { headers });
    }

    // lesson: Durable Objects
    const doMatch = pathname.match(/^\/count\/([\w-]+)$/);
    if (doMatch) {
      const stub = env.COUNTER.getByName(doMatch[1]);
      const n = await stub.increment(doMatch[1]);
      return json({ name: doMatch[1], count: n });
    }

    // lesson: auth
    if (pathname === "/admin/whoami") {
      const auth = request.headers.get("Authorization") || "";
      const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
      const claims = token
        ? await verifyJwtHS256(token, env.JWT_SECRET, Math.floor(Date.now() / 1000))
        : null;
      if (!claims) return problem(401, "Unauthorized", "Missing or invalid token.");
      if (claims.role !== "admin") return problem(403, "Forbidden", "Admin role required.");
      return json({ sub: claims.sub, role: claims.role });
    }
    if (pathname === "/hash") {
      return json({ sha256: await sha256Hex("example-api-key-123") });
    }

    // lesson: rate limiting
    if (pathname === "/limited") {
      const key = request.headers.get("X-Api-Key") || "anonymous";
      const { success } = await env.LIMITER.limit({ key });
      if (!success) return problem(429, "Too Many Requests", "Slow down.");
      return json({ ok: true });
    }

    // lesson: Cache API
    if (pathname === "/cached") {
      const cache = caches.default;
      const cacheKey = new Request(url.origin + pathname, { method: "GET" });
      let response = await cache.match(cacheKey);
      if (response) {
        response = new Response(response.body, response);
        response.headers.set("X-Cache", "HIT");
        return response;
      }
      response = json({ generatedAt: Date.now() }, 200, { "Cache-Control": "public, max-age=60" });
      ctx.waitUntil(cache.put(cacheKey, response.clone()));
      const out = new Response(response.body, response);
      out.headers.set("X-Cache", "MISS");
      return out;
    }

    // lesson: queues
    if (pathname === "/enqueue" && request.method === "POST") {
      const id = crypto.randomUUID();
      await env.JOBS.send({ id, kind: "welcome-email", userId: 1 });
      return json({ queued: id }, 202);
    }
    if (pathname === "/processed") {
      return json({ processed: await env.CONFIG.get("processed-count") });
    }

    if (pathname === "/boom") {
      throw new Error("unhandled");
    }

    return problem(404, "Not Found", `No route for ${request.method} ${pathname}`);
  },

  async scheduled(controller, env, ctx) {
    await env.CONFIG.put("last-cron", JSON.stringify({ cron: controller.cron, at: controller.scheduledTime }));
    console.log(JSON.stringify({ event: "cron", cron: controller.cron }));
  },

  async queue(batch, env, ctx) {
    for (const message of batch.messages) {
      const seen = await env.CONFIG.get(`job:${message.body.id}`);
      if (!seen) {
        await env.CONFIG.put(`job:${message.body.id}`, "done");
        const n = Number((await env.CONFIG.get("processed-count")) || 0) + 1;
        await env.CONFIG.put("processed-count", String(n));
      }
      message.ack();
    }
  },
};
