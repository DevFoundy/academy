# Cloudflare Workers and Edge Computing: references and verification

Course file: `content/courses/cloudflare-workers-edge.js` (status `draft`).
All sources accessed **2026-12-16**. Every number in the course is labelled "as of December 2026" and links to the page below.

Verification workspace: `/private/tmp/claude-501/s/335189533464/scratchpad/verify/cloudflare-workers-edge/` (`lab/`, `compat/`, `shortener/`). Wrangler **4.174.0** with workerd, local mode only. No `wrangler login`, no deploys, no remote resources.

## Sources

| # | URL | Claim(s) supported |
|---|---|---|
| 1 | https://developers.cloudflare.com/workers/reference/how-workers-works/ | V8 isolates vs containers/VMs; "around a hundred times faster than a Node process"; order of magnitude less memory at startup; "thousands of machines distributed across hundreds of locations"; isolates may be evicted; "do not use or mutate global state" |
| 2 | https://developers.cloudflare.com/workers/runtime-apis/context/ | `ctx.waitUntil` up to 30 s after response/disconnect, shared across calls, pending promises cancelled; `passThroughOnException` fails open to origin, cannot resend a consumed body, does not mitigate CPU/memory limit failures |
| 3 | https://developers.cloudflare.com/workers/wrangler/configuration/ | `wrangler.jsonc` recommended for new projects; JSON config supported from Wrangler v3.91.0; `name`, `main`, `compatibility_date` required to deploy; binding key shapes; bindings and `vars` non-inheritable across environments |
| 4 | https://developers.cloudflare.com/workers/configuration/compatibility-dates/ | What compatibility dates/flags do; set to today on new projects; old dates supported indefinitely; API uploads without a date default to the oldest date (2021-11-02) |
| 5 | https://developers.cloudflare.com/workers/runtime-apis/nodejs/ | `nodejs_compat` needed for dates 2024-09-23 to 2026-08-03; on by default from 2026-08-04; unenv polyfills |
| 6 | https://developers.cloudflare.com/workers/platform/limits/ | Free/Paid table: CPU 10 ms / 5 min (default 30 s); no HTTP duration limit; 128 MB memory; subrequests 50 / 10,000; 100,000 requests/day Free; 6 simultaneous connections; 64 MiB size; Cron Triggers 5 / 1,000; cron CPU 10 ms Free; body size depends on zone plan (100 MB Free/Pro) |
| 7 | https://developers.cloudflare.com/workers/platform/pricing/ | Workers Free 100,000 req/day, 10 ms CPU; Paid $5.00/month minimum, 10M requests + 30M CPU ms included, $0.30/M requests, $0.02/M CPU ms; no duration charge (Durable Objects billed for wall-clock GB-s); KV Free 100k reads/day, 1k writes/day, 1 GB; D1 Free 5M rows read/day, 100k rows written/day, 5 GB; Durable Objects on Free only with SQLite backend; Queues Free 10,000 ops/day, 24 h retention, Paid 1M ops/month included |
| 8 | https://developers.cloudflare.com/workers/runtime-apis/performance/ | `Date.now()`/`performance.now()` advance only after I/O when deployed (Spectre mitigation); advance normally under `wrangler dev` |
| 9 | https://developers.cloudflare.com/workers/runtime-apis/request/ | `request.cf` properties (colo, country, city, region, postalCode, latitude, longitude, timezone, asn, isEUCountry, etc.) |
| 10 | https://developers.cloudflare.com/workers/observability/logs/workers-logs/ | `observability.enabled`, `head_sampling_rate` 0–1 default 1; enabled by default for new Workers; 7-day max retention; 256 KB max entry; ingestion 0.5 GB/day Free, 5 TB Paid; JSON fields indexed |
| 11 | https://developers.cloudflare.com/workers/observability/logs/real-time-logs/ | `wrangler tail` for deployed Workers only, not stored, max 10 concurrent viewers, sampling under high load |
| 12 | https://developers.cloudflare.com/kv/concepts/how-kv-works/ | KV eventually consistent; other locations "may take up to 60 seconds or more"; negative lookups cached; recommended and anti-use cases |
| 13 | https://developers.cloudflare.com/kv/api/write-key-value-pairs/ | `put` options; min `expirationTtl` 60 s; 1 write/s per key (429); key 512 bytes; value 25 MiB; metadata 1024 bytes |
| 14 | https://developers.cloudflare.com/d1/worker-api/prepared-statements/ | `prepare`/`bind`; `run` returns success/meta/results; `run` and `all` equivalent; `first`; `raw`; `?NNN` ordered parameters; bare `?` discouraged |
| 15 | https://developers.cloudflare.com/d1/worker-api/d1-database/ | `batch` runs in one SQLite transaction, rolled back on failure; UPDATE matching zero rows is not a failure; `exec` not for user input, no transaction control |
| 16 | https://developers.cloudflare.com/d1/reference/migrations/ | `wrangler d1 migrations create/list/apply`; default `migrations/` folder; `d1_migrations` tracking table |
| 17 | https://developers.cloudflare.com/r2/api/workers/workers-api-reference/ | `get`/`head` return null when missing; `put`, `delete` (up to 1000 keys), `list` (lexicographic, up to 1000); `body` stream; `writeHttpMetadata`; quoted `httpEtag`; `onlyIf` |
| 18 | https://developers.cloudflare.com/r2/pricing/ | Free tier 10 GB-month, 1M Class A, 10M Class B (Standard storage only); no egress charges |
| 19 | https://developers.cloudflare.com/r2/api/s3/api/ | R2 implements the S3 API |
| 20 | https://developers.cloudflare.com/r2/buckets/public-buckets/ | Buckets private by default; custom domains; `r2.dev` rate-limited, development only |
| 21 | https://developers.cloudflare.com/durable-objects/concepts/what-are-durable-objects/ | Globally unique names; single-threaded; private strongly consistent transactional storage; placed near first request; hibernation clears memory |
| 22 | https://developers.cloudflare.com/durable-objects/get-started/ | `DurableObject` from `cloudflare:workers`, `super(ctx, env)`, `ctx.storage.sql.exec(...).one()`, `getByName`, RPC methods; `exports` key |
| 23 | https://developers.cloudflare.com/durable-objects/reference/durable-objects-migrations/ | `migrations` with `new_sqlite_classes` is the legacy flow; `exports` replaces it; a Worker uses one flow at a time |
| 24 | https://developers.cloudflare.com/workers/platform/storage-options/ | Cloudflare's KV/D1/R2/Durable Objects comparison (used as a resource link) |
| 25 | https://developers.cloudflare.com/workers/configuration/secrets/ | `wrangler secret put` creates and deploys a version immediately; `wrangler versions secret put` for gradual deployments; `.dev.vars` vs `.env` (one or the other); per-environment files; gitignore `.dev.vars*` and `.env*`; values hidden after set |
| 26 | https://developers.cloudflare.com/workers/runtime-apis/web-crypto/ | `crypto.subtle` HMAC, RSASSA-PKCS1-v1_5, ECDSA (P-256/384/521) for sign/verify; `randomUUID`; `getRandomValues`; non-standard `timingSafeEqual` |
| 27 | https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/ | `ratelimits` config (`namespace_id`, `simple.limit`, `simple.period` 10 or 60); Wrangler ≥ 4.36.0; `limit({ key })` → `{ success }`; per-location, eventually consistent, approximate; Durable Objects for strict global limits; avoid IP keys |
| 28 | https://developers.cloudflare.com/changelog/2025-09-19-ratelimit-workers-ga/ | (search result only, title) Rate Limiting in Workers is GA. Not quoted in the course |
| 29 | https://developers.cloudflare.com/d1/configuration/data-location/ | D1 jurisdictions `eu`, `us`, `fedramp`, set at creation only; jurisdiction overrides hint; hints best effort; replicas stay in jurisdiction |
| 30 | https://developers.cloudflare.com/r2/reference/data-location/ | R2 jurisdictions `eu`, `fedramp`, `us`; cannot change once set; hints best effort; FedRAMP via Enterprise account team |
| 31 | https://developers.cloudflare.com/durable-objects/reference/data-location/ | `env.NS.jurisdiction("eu")` then `newUniqueId()`; `eu`, `us`, `fedramp`; hints best effort; accessible from anywhere |
| 32 | https://developers.cloudflare.com/workers/runtime-apis/cache/ | `caches.default`; contents do not replicate outside the data centre; `delete` local only; `put` honours Cache-Control/Cache-Tag/ETag/Expires/Last-Modified; throws for non-GET, 206, `Vary: *`; `Set-Cookie` responses never cached; no effect in dashboard editor/Playground |
| 33 | https://developers.cloudflare.com/workers/testing/vitest-integration/ | Current integration uses `@cloudflare/vitest-plugin` with `cloudflareTest({ remoteBindings, wrangler: { configPath } })`; tests import `env`, `exports` from `cloudflare:workers`; older `@cloudflare/vitest-pool-workers` has a migration guide |
| 34 | https://developers.cloudflare.com/workers/testing/vitest-integration/migration-guides/migrate-to-vitest-plugin/ | Package rename to `@cloudflare/vitest-plugin` (^1.0.0); codemod `npx @cloudflare/codemods vitest:pool-workers-to-vitest-plugin` |
| 35 | https://developers.cloudflare.com/workers/wrangler/environments/ | Environments deploy as `<name>-<env>`; `--env`/`-e`; bindings and vars must be redeclared; top level is default |
| 36 | https://developers.cloudflare.com/workers/configuration/versions-and-deployments/gradual-deployments/ | `versions upload` / `versions deploy`; last 100 versions; same-key affinity; Durable Objects: one version at a time, migrations need `wrangler deploy` |
| 37 | https://developers.cloudflare.com/workers/configuration/versions-and-deployments/rollbacks/ | `wrangler rollback`; 100 most recent versions; >30-day versions may be deleted; connected resources not changed; blocked by DO class changes or deleted KV/R2/queue bindings |
| 38 | https://developers.cloudflare.com/workers/configuration/cron-triggers/ | `triggers.crons`; `scheduled(controller, env, ctx)`, `controller.scheduledTime`; UTC; up to 15 min propagation; local `/cdn-cgi/local/scheduled?cron=...` |
| 39 | https://developers.cloudflare.com/queues/get-started/ | Producer/consumer config, `max_batch_size` (default 10), `max_batch_timeout` (default 5 s), `send`, `queue(batch, env, ctx)` |
| 40 | https://developers.cloudflare.com/queues/reference/delivery-guarantees/ | At-least-once delivery; unique message IDs and consumer-side deduplication / idempotency keys |
| 41 | https://www.rfc-editor.org/rfc/rfc9110 | 405 "MUST generate an Allow header"; 415 for Content-Type constraint failures; If-None-Match uses the weak comparison function and `*` (fetched). The 422 Unprocessable Content definition (section 15.5.21) was not reached by the fetch tool's page window; stated from the standard |
| 42 | https://www.rfc-editor.org/rfc/rfc9457 | Problem details members `type`, `title`, `status`, `detail`, `instance`; `application/problem+json`; `about:blank` means nothing beyond the status code (fetched) |
| 43 | https://www.rfc-editor.org/rfc/rfc9111 | Cache-Control directives (`public`, `private`, `no-store`, `max-age`, `s-maxage`). Not fetched this session; stated from the standard |
| 44 | https://www.rfc-editor.org/rfc/rfc7519 | JWT structure and registered claims (`exp`, `nbf`, `iss`, `aud`, `sub`). Not fetched this session; stated from the standard |
| 45 | https://www.rfc-editor.org/rfc/rfc6585 | 429 Too Many Requests, `Retry-After`. Not fetched this session; stated from the standard |
| 46 | https://api-security.owasp.org/editions/2023/en/0x11-t10 | API1:2023 Broken Object Level Authorization (fetched; the old owasp.org/API-Security URL 308-redirects here, so the course links the new URL) |
| 47 | https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html | Allow-list validation: "Define what the application accepts and reject values outside those rules" (fetched) |
| 48 | https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html | Recommends nosniff, `Referrer-Policy: strict-origin-when-cross-origin`, HSTS, CSP / frame-ancestors (fetched) |
| 49 | https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS | CORS guide; server must not use `*` for credentialed requests (fetched) |
| 50 | https://developers.cloudflare.com/workers/runtime-apis/handlers/fetch/ | fetch handler with request, env, ctx (fetched; resource link) |
| 51 | https://developers.cloudflare.com/workers/runtime-apis/response/ | Workers Response API, including `Response.json()` (fetched) |
| 52 | https://nodejs.org/api/test.html | `node:test` documentation (fetched; resource link) |
| 53 | https://developers.cloudflare.com/workers/runtime-apis/handlers/ (via runtime error) | workerd error text "Disallowed operation called within global scope ... generating random values are not allowed within global scope" observed directly when running a Worker locally (see Verified examples) |

## Verified examples

All run locally with Wrangler 4.174.0 / workerd on 2026-12-16 on ports 8810–8813, stopped by task id or by the PID of the process started in the same command.

**Lab Worker** (`lab/`, `wrangler dev --port 8810 --ip 127.0.0.1`, D1 migrations applied with `wrangler d1 migrations apply edge-lab-db --local`). Each item was checked with `curl`:

1. Module-syntax `fetch` handler + `ctx.waitUntil` KV write + structured `console.log` (`/hello`, then `/last-hello` showed the timestamp).
2. `vars` + `.dev.vars` secret: Wrangler printed "Using secrets defined in .dev.vars" and listed `JWT_SECRET` as hidden; `/env` reported it present.
3. Validation layers: 201 + `Location`, 409 duplicate, 422 invalid fields, 415 wrong content type, 400 malformed JSON, all `application/problem+json`.
4. Router: `GET /api/users/1` 200, `/api/users/99` 404, list route via `run()` → `results`.
5. D1 `batch` atomicity: second insert violates UNIQUE → zero rows for that email afterwards.
6. D1 `ON CONFLICT ... DO NOTHING RETURNING` → `first()` null on duplicate.
7. CORS: allowed origin preflight got all headers incl. `Vary: Origin`; disallowed origin got 204 with none; security-header wrapper added nosniff/Referrer-Policy/CSP/HSTS.
8. KV: `put` with `expirationTtl`, `get` text, `get` missing → null → 404, `get(..., { type: "json" })`.
9. R2: `put` with `httpMetadata.contentType` → size 8 + quoted ETag; `get` + `writeHttpMetadata` + `etag`; missing → 404.
10. Durable Object (SQLite, `migrations`/`new_sqlite_classes`): `getByName` + RPC `increment` → room-a 1, 2; room-b 1.
11. JWT HS256 verify with `crypto.subtle.importKey`/`verify` (tokens made by `lab/mkjwt.mjs` with Node `crypto`): valid admin 200, member 403, expired 401, wrong key 401, `alg: none` 401, no token 401.
12. `crypto.subtle.digest` SHA-256 matched `shasum -a 256`.
13. Rate limiting binding (limit 3 / 60 s): 200, 200, 200, 429, 429 for one key; 200 for another key.
14. Cache API: first request `X-Cache: MISS`, second `HIT` with identical body.
15. Queues: producer `send` → 202; local consumer processed the message (idempotency check in KV) within seconds.
16. Cron: `curl /cdn-cgi/local/scheduled?cron=0+3+*+*+*` → "ok"; handler stored `controller.cron` and `scheduledTime`.
17. Unhandled exception → 500.

**Compat Worker** (`compat/`, port 8811): `compatibility_date: "2026-12-01"` with **no** `nodejs_compat` flag imported `node:buffer` successfully; Durable Object declared with the newer `exports` key (`"type": "durable-object", "storage": "sqlite"`) worked; module-scope counter returned 1 then 2 (used in lesson 1 to illustrate isolate-local state).

**Capstone reference implementation** (`shortener/`):
- `node --test test/logic.test.mjs`: 4/4 pass (pure `validateLink`, `randomSlug`).
- `node --test test/worker.test.mjs` using `unstable_dev` (port 8812): 4/4 pass — 401 without token; 422 with `application/problem+json`; create 201 → 302 resolved from D1 → 302 resolved from KV → 409 duplicate → clicks 2 → DELETE 204 → 404; 429 from rate limiter. Admin token stored as SHA-256 hash in `.dev.vars`, compared with `crypto.subtle.timingSafeEqual`.
- Scheduled purge (port 8813): expired row inserted with `wrangler d1 execute --local`, `/cdn-cgi/local/scheduled` → log `{"event":"purge","deleted":1}`, follow-up count 0.

**Lesson snippets run verbatim** (`snippets/`, ports 8814–8816):
- `snippets/a`: the lifecycle lesson's opening Worker exactly as printed → `Hello from /hello`.
- `snippets/b`: the M1 assessment debug question code (`crypto.randomUUID()` at module scope) → workerd refused to start: "Disallowed operation called within global scope ... generating random values are not allowed within global scope". The question and lifecycle prose were written to match this observed behaviour.
- `snippets/c`: lesson 1's module-scope counter exactly as printed → `{"counter":1}` then `{"counter":2}`.

**Wrangler CLI syntax** checked offline with `--help` (no network calls): `wrangler r2 bucket create --jurisdiction`, `wrangler d1 create --jurisdiction`, `wrangler versions secret put`, `wrangler rollback [version-id]`. Note: the grep of `wrangler d1 create --help` showed `eu` and `fedramp` among the options (output was truncated by grep, so `us` may also be listed); the D1 data location docs page lists `eu`, `us` and `fedramp`, and the course follows the docs.

**In-app exercises**: every JS solution and the SQLite exercise were executed by `docs/course-production/check-backend-cloud-course.mjs` (✓, zero errors, zero warnings).

## Not executed

| Snippet / claim | Lesson | Reason |
|---|---|---|
| `@cloudflare/vitest-plugin` config and `cloudflare:workers` test imports | testing-workers | Package not installed in the shared verify `node_modules`; installing new packages was out of scope. Shown verbatim from the docs and flagged in the lesson as not executed |
| `wrangler secret put`, `wrangler versions upload/deploy`, `wrangler rollback`, `wrangler deploy --env` | secrets-and-environment, deployments-and-rollbacks | Require login and a real account; brief forbids deploy/login. Syntax checked with `--help` only |
| `wrangler d1 create --jurisdiction=eu`, `wrangler r2 bucket create --jurisdiction=eu`, `env.NS.jurisdiction("eu").newUniqueId()` | privacy-and-data-locality | Create real remote resources; local mode cannot demonstrate jurisdictions. Stated as not executed in the lesson |
| `wrangler tail`, Workers Logs dashboard behaviour, sampling | logging-and-observability | Only work for deployed Workers |
| Environments config block with `<production-kv-id>` placeholders | deployments-and-rollbacks | Illustrative config; deploying environments needs an account |
| Session `Set-Cookie` line (`HttpOnly; Secure; SameSite=Lax`) | authentication-and-authorisation | Attribute semantics are standard; not run as part of the lab Worker |
| `redact()` code block in the body (same logic as the exercise solution) | logging-and-observability | Logic executed through the exercise checker, not inside workerd |
| Token-bucket `take()` body snippet | rate-limiting-and-abuse | Logic executed through the exercise checker (pure JS), not inside workerd |
| Cache key list (`text` block) and Cache-Control table | caching-at-the-edge | Illustrative, no code |
| Production timer behaviour (`Date.now()` frozen during CPU work) | logging-and-observability | Only observable when deployed; stated from docs |

## Claims deliberately not made

- Rate limiting binding plan availability for deployed Workers: the docs page does not state it, so the course says to check the docs (warning callout) instead of naming a plan.
- Whether creating R2 buckets requires a payment method: not stated on the pricing page; the course hedges ("may require ... check the current dashboard").
- No version numbers beyond those fetched (Wrangler 3.91.0 JSON support, 4.36.0 rate-limit binding, 4.174.0 used for verification).
