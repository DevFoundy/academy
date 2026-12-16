    {
      id: "performance-and-delivery",
      title: "Performance, testing and delivery",
      summary: "Cache responses at the edge, test Workers automatically, ship with environments, gradual deployments and rollbacks, and run background work with cron triggers and queues.",
      lessons: [
        {
          id: "caching-at-the-edge",
          title: "The Cache API and HTTP caching",
          objectives: [
            "Cache responses with caches.default and Cache-Control",
            "Explain why the Cache API is per data centre",
            "Normalise cache keys to raise hit rates without mixing users' data",
          ],
          body: `The fastest request is the one you do not have to compute. Workers can store responses in Cloudflare's cache and serve them on later requests, skipping databases, origins and CPU work.

## The Cache API

Workers expose a cache through \`caches.default\`. This route in the lab Worker caches a JSON response for 60 seconds:

\`\`\`javascript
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
\`\`\`

Under \`wrangler dev\`, the first request returned \`X-Cache: MISS\` and the second \`X-Cache: HIT\` with the same \`generatedAt\` value, proving the body came from the cache. Three details make it work:

- \`cache.match\` returns \`undefined\` on a miss, and never calls your origin.
- The response is **cloned** before \`put\`, because a body can be read only once: one copy goes to the cache, the other to the client.
- \`put\` runs inside \`ctx.waitUntil\`, so storing does not delay the response.

## Rules from the documentation

As of December 2026, the [Cache API docs](https://developers.cloudflare.com/workers/runtime-apis/cache/) state:

- Cached content **does not replicate** outside the data centre where it was stored. A user in Sydney and a user in Paris each fill their own local cache.
- \`delete\` only affects the data centre where the Worker ran.
- \`put\` respects \`Cache-Control\`, \`Cache-Tag\`, \`ETag\`, \`Expires\` and \`Last-Modified\` on the response.
- \`put\` throws for non-GET requests, \`206\` partial responses and \`Vary: *\`.
- Responses with a \`Set-Cookie\` header are **never cached**.
- Cache operations in the dashboard editor and Playground previews have no effect; they work for Workers on custom domains.

:::warning Misconception: "Purging the Cache API entry removes it everywhere"
\`cache.delete\` removes the entry in one data centre only. Other locations keep their copy until it expires. Use short \`max-age\` values for data that changes, and version your cache keys (for example \`?v=42\`) when you need a clean break.
:::

## What to cache, and what never to cache

Public, identical-for-everyone responses are ideal: product listings, published articles, rendered images, public API lookups. **Personalised** responses are dangerous: if you cache \`/api/me\` under a key that does not include the user, the next visitor receives the previous visitor's profile. That is why the platform refuses to cache \`Set-Cookie\` responses. Responses that depend on an \`Authorization\` header should not go into a shared cache at all.

## Cache keys

A **cache key** decides which requests share an entry. By default the key is the full URL, so these are four different entries for the same content:

\`\`\`text
/products?page=2&sort=price
/products?sort=price&page=2
/products?page=2&sort=price&utm_source=newsletter
/Products?page=2&sort=price
\`\`\`

**Normalising** the key raises the hit rate: sort query parameters, drop tracking parameters such as \`utm_*\` and \`fbclid\`, and lower-case the path if your routes are case-insensitive. But normalise carefully: dropping a parameter that changes the response (such as \`page\` or \`lang\`) serves the wrong content. Allow-list the parameters that matter rather than deny-listing the ones that do not.

## HTTP caching headers

The Cache API is explicit caching inside your code. Responses also carry \`Cache-Control\` headers that browsers and other caches obey ([RFC 9111](https://www.rfc-editor.org/rfc/rfc9111)):

| Directive | Meaning |
|---|---|
| \`public, max-age=60\` | Any cache may store it for 60 seconds |
| \`private, max-age=60\` | Only the user's browser may store it |
| \`no-store\` | Do not store it anywhere |
| \`s-maxage=300\` | Lifetime for shared caches, overriding max-age there |

The capstone's redirects send \`Cache-Control: no-store\` so that every click reaches the Worker and is counted. That is a deliberate trade: correctness of analytics over a few milliseconds.

## Caching as a design choice

Before adding a cache, decide how stale the data may be, who may see it, and how you will invalidate it. Then measure: a cache with a 2% hit rate adds complexity for no benefit.`,
          keyTerms: [
            { term: "Cache key", definition: "The value, usually a URL, that decides which requests share a cached response." },
            { term: "Cache-Control", definition: "Response header that tells caches whether and how long they may store a response." },
            { term: "Hit rate", definition: "The share of requests served from cache rather than computed or fetched." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Normalise a cache key",
            prompt: `Write \`cacheKey(req, allowedParams)\`. \`req\` models a real request as \`{ method, origin, path, query }\` where \`query\` is an object of string values. Return a string key, or \`null\` when the request must not be cached.

- Return \`null\` if \`method\` is not \`"GET"\`.
- Return \`null\` if \`req.headers\` exists and has an \`authorization\` or \`cookie\` key.
- Otherwise build \`origin + lower-cased path\`, then append only the parameters in \`allowedParams\`, sorted by name, as \`?a=1&b=2\`. Omit the \`?\` when none remain. Values are kept as-is.`,
            starter: "function cacheKey(req, allowedParams) {\n  return req.origin + req.path;\n}",
            solution:
              "function cacheKey(req, allowedParams) {\n  if (req.method !== \"GET\") return null;\n  const h = req.headers || {};\n  if (\"authorization\" in h || \"cookie\" in h) return null;\n  const names = Object.keys(req.query || {}).filter((n) => allowedParams.includes(n)).sort();\n  const qs = names.map((n) => n + \"=\" + req.query[n]).join(\"&\");\n  return req.origin + req.path.toLowerCase() + (qs ? \"?\" + qs : \"\");\n}",
            tests: [
              { name: "sorts and filters params", check: "cacheKey({ method: 'GET', origin: 'https://shop.example', path: '/products', query: { sort: 'price', page: '2', utm_source: 'mail' } }, ['page', 'sort']) === 'https://shop.example/products?page=2&sort=price'" },
              { name: "same key regardless of order", check: "cacheKey({ method: 'GET', origin: 'https://s.example', path: '/p', query: { b: '1', a: '2' } }, ['a', 'b']) === cacheKey({ method: 'GET', origin: 'https://s.example', path: '/p', query: { a: '2', b: '1' } }, ['a', 'b'])" },
              { name: "lower-cases the path", check: "cacheKey({ method: 'GET', origin: 'https://s.example', path: '/Products', query: {} }, []) === 'https://s.example/products'" },
              { name: "no query string when nothing allowed", check: "cacheKey({ method: 'GET', origin: 'https://s.example', path: '/p', query: { fbclid: 'x' } }, ['page']) === 'https://s.example/p'" },
              { name: "POST is not cached", check: "cacheKey({ method: 'POST', origin: 'https://s.example', path: '/p', query: {} }, []) === null" },
              { name: "authorised requests are not cached", check: "cacheKey({ method: 'GET', origin: 'https://s.example', path: '/me', query: {}, headers: { authorization: 'Bearer x' } }, []) === null" },
            ],
            hints: ["Filter Object.keys(req.query) by the allow-list, then sort before joining."],
          },
          check: [
            {
              type: "single",
              prompt: "A Worker calls \`cache.delete(key)\` after a product's price changes. Users in other countries still see the old price for a while. Why?",
              options: [
                "Cache API deletes only affect the data centre where the Worker ran",
                "delete only marks the entry stale; the next put call really removes it",
                "Prices are cached in the browser, which the Cache API cannot reach",
                "The cache only replicates deletes once every 24 hours worldwide",
              ],
              answer: 0,
              feedback: [
                "Correct: Cache API contents and deletes are local to one data centre.",
                "delete removes the entry, but only in that one location.",
                "Browser caching can contribute, but the documented cause here is the per-location cache.",
                "Cache API entries do not replicate at all, so there is no replication schedule.",
              ],
              explain: "Plan invalidation around local caches: short TTLs and versioned keys.",
            },
            {
              type: "scenario",
              scenario: "A Worker caches \`GET /api/me\` using the URL as the key, with \`Cache-Control: public, max-age=300\`. The response is built from the user's session cookie.",
              prompt: "What is the risk?",
              options: [
                "One user's profile can be served to other users from the cache",
                "The cache refuses to store any responses that are JSON-encoded",
                "Each user's response is cached separately, wasting cache space",
                "Responses are cached for longer than 300 seconds by default",
              ],
              answer: 0,
              feedback: [
                "Correct: the key ignores who is asking, so a cached profile is shared with everyone requesting that URL.",
                "JSON responses can be cached normally.",
                "The key is the URL alone, so users share one entry, which is the problem.",
                "max-age=300 is honoured; duration is not the issue.",
              ],
              explain: "Never cache personalised responses under a shared key. Mark them private or no-store.",
            },
          ],
          takeaways: [
            "caches.default stores responses per data centre; match on miss returns undefined, and deletes are local.",
            "Clone before put, store in waitUntil, and never cache personalised or Set-Cookie responses.",
            "Normalise cache keys with an allow-list of parameters to raise hit rates safely.",
          ],
          resources: [
            { title: "Cache API", url: "https://developers.cloudflare.com/workers/runtime-apis/cache/", note: "match, put, delete and their rules" },
            { title: "RFC 9111: HTTP Caching", url: "https://www.rfc-editor.org/rfc/rfc9111", note: "Cache-Control semantics" },
          ],
        },
        {
          id: "testing-workers",
          title: "Testing Workers",
          objectives: [
            "Separate pure logic from runtime code so it can be unit-tested",
            "Write integration tests that run a Worker locally",
            "Describe Cloudflare's Vitest integration and its current package",
          ],
          body: `A Worker that "works when I curl it" is not tested. Automated tests let you change code, upgrade the compatibility date or refactor a route with confidence, and they are a requirement for safe gradual deployments.

## Layer your tests

| Layer | What it checks | How it runs |
|---|---|---|
| Unit | Pure functions: validation, routing decisions, claim checks, cache keys | Any test runner, in plain Node |
| Integration | Handlers with real bindings: D1 queries, KV, status codes, headers | Inside workerd, locally |
| End-to-end | The deployed system, including DNS and real resources | Against a staging environment |

Most of your tests should be unit tests, because they are fast and precise. The exercises in this course are already unit-testable: \`validateSignup\`, \`checkClaims\` and \`take\` take plain objects and an explicit \`now\`, and return plain objects. Keeping that logic out of the handler is the single most useful testing decision you can make.

## Unit tests with node:test

The capstone keeps its validation in \`src/logic.js\`, which imports nothing from Cloudflare, and tests it with Node's built-in runner:

\`\`\`javascript
import { test } from "node:test";
import assert from "node:assert/strict";
import { validateLink } from "../src/logic.js";

test("rejects http targets", () => {
  assert.deepEqual(validateLink({ target: "http://x.example" }), ["target must use https"]);
});
\`\`\`

\`node --test test/\` passed four such tests in well under a second.

## Integration tests against workerd

Integration tests need the real runtime and bindings. One verified approach starts the Worker in-process with Wrangler's programmatic API and sends it requests:

\`\`\`javascript
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { unstable_dev } from "wrangler";

let worker;
before(async () => {
  worker = await unstable_dev("src/index.js", { config: "wrangler.jsonc", ip: "127.0.0.1" });
});
after(async () => { await worker.stop(); });

test("create requires admin", async () => {
  const r = await worker.fetch("/api/links", { method: "POST", body: "{}" });
  assert.equal(r.status, 401);
});
\`\`\`

The capstone's suite used this to check a 401 without a token, a 422 with \`application/problem+json\`, a full create-redirect-delete cycle (including that the second redirect came from KV rather than D1), and a 429 from the rate limiter. All four tests passed against local D1, KV and rate limiting. As the \`unstable_\` prefix says, this API may change between Wrangler versions.

## Cloudflare's Vitest integration

Cloudflare's recommended way to run integration tests is its **Vitest** integration, which runs your tests inside workerd so they can use bindings directly.

:::note Version-dependent: the Vitest package changed
Older guides and many existing projects use \`@cloudflare/vitest-pool-workers\`. As of December 2026, the [Vitest integration docs](https://developers.cloudflare.com/workers/testing/vitest-integration/) describe a newer \`@cloudflare/vitest-plugin\` package and provide a migration guide and codemod from the pool package. Check which one your project uses before copying examples.
:::

The current documentation shows a configuration like this:

\`\`\`javascript
// vitest.config.js
import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [
    cloudflareTest({ remoteBindings: false, wrangler: { configPath: "./wrangler.jsonc" } }),
  ],
});
\`\`\`

and tests that import \`env\` and \`exports\` from \`cloudflare:workers\`, calling \`exports.default.fetch(...)\` to send a request to the Worker. This configuration was **not executed** for this course (see the references file), so treat it as a pointer to the docs rather than a tested recipe.

## What to test in a Worker

- **Every status code your API promises:** 200, 201, 204, 400, 401, 403, 404, 409, 415, 422, 429.
- **Security behaviour:** missing tokens, expired tokens, wrong roles, CORS for allowed and disallowed origins, and that sensitive headers never appear in responses.
- **Storage edge cases:** missing keys returning \`null\`, batches rolling back, migrations applying cleanly to an empty database.
- **Time-dependent logic** with an injected clock rather than \`Date.now()\`.

:::warning Misconception: "Integration tests can use my production database"
Never point tests at production resources. Local bindings are free, isolated and disposable: delete \`.wrangler/state\` and you have a clean slate. Tests that write to production will one day delete real data.
:::

## Running tests in CI

Run unit tests on every push. Run integration tests before every deployment, against local bindings. Because Wrangler is a dev dependency, CI installs exactly the version you tested with.`,
          keyTerms: [
            { term: "Unit test", definition: "A test of one pure function in isolation, without the runtime or storage." },
            { term: "Integration test", definition: "A test that runs handlers with real (local) bindings in the Workers runtime." },
            { term: "Injected clock", definition: "Passing the current time as a parameter so time-dependent logic can be tested deterministically." },
          ],
          exercise: {
            type: "classify",
            title: "Which test layer?",
            prompt: "Sort each check into the test layer where it belongs.",
            categories: ["Unit test", "Integration test (local workerd)", "End-to-end test (staging)"],
            items: [
              { text: "checkClaims rejects a token whose exp is in the past", category: "Unit test" },
              { text: "cacheKey sorts query parameters into a stable order", category: "Unit test" },
              { text: "POST /api/links writes a row that a later GET redirect reads from D1", category: "Integration test (local workerd)" },
              { text: "A failed D1 batch leaves no rows behind", category: "Integration test (local workerd)" },
              { text: "The custom domain's DNS and TLS route traffic to the new version", category: "End-to-end test (staging)" },
              { text: "A real email arrives after sign-up on the staging account", category: "End-to-end test (staging)" },
            ],
            explain:
              "Pure logic belongs in fast unit tests, behaviour that needs bindings belongs in local integration tests, and anything involving real infrastructure such as DNS or third-party delivery needs a staging environment.",
          },
          check: [
            {
              type: "single",
              prompt: "Why does the token bucket in this course take \`now\` as a parameter instead of calling \`Date.now()\` inside?",
              options: [
                "Tests can supply exact times, so results are deterministic",
                "Date.now() is unavailable inside Workers request handlers",
                "It is faster because the clock is read fewer times overall",
                "Workers forbid reading the clock inside non-async functions",
              ],
              answer: 0,
              feedback: [
                "Correct: an injected clock makes time-dependent logic easy to test precisely.",
                "Date.now() exists in Workers; it advances after I/O when deployed.",
                "Performance is not the reason; reading the clock is cheap.",
                "There is no such restriction.",
              ],
              explain: "Injecting time is a standard technique for testing time-based behaviour.",
            },
            {
              type: "single",
              prompt: "A project's tests import from \`@cloudflare/vitest-pool-workers\`. What does the December 2026 documentation say?",
              options: [
                "It describes a newer @cloudflare/vitest-plugin and offers a migration guide",
                "That package is the only supported way to test Workers, with no alternatives",
                "Vitest is no longer supported, so tests must move to plain node:test",
                "The package only works with wrangler.toml, not with wrangler.jsonc",
              ],
              answer: 0,
              feedback: [
                "Correct: the docs point to @cloudflare/vitest-plugin and a codemod for migrating.",
                "The docs now describe the plugin package as the current approach.",
                "Vitest remains the documented integration; only the package changed.",
                "Configuration format is unrelated to which Vitest package you use.",
              ],
              explain: "Check package names against current docs; testing tools move faster than course material.",
            },
          ],
          takeaways: [
            "Keep logic in pure functions with injected inputs so most tests are fast unit tests.",
            "Run integration tests in workerd against local bindings, never against production resources.",
            "Cloudflare's Vitest integration now documents @cloudflare/vitest-plugin; older projects use the pool package.",
          ],
          resources: [
            { title: "Vitest integration", url: "https://developers.cloudflare.com/workers/testing/vitest-integration/", note: "Cloudflare's current testing setup" },
            { title: "node:test (Node.js docs)", url: "https://nodejs.org/api/test.html", note: "Node's built-in test runner" },
          ],
        },
        {
          id: "deployments-and-rollbacks",
          title: "Environments, gradual deployments and rollbacks",
          objectives: [
            "Configure staging and production environments with their own bindings",
            "Roll out a version to a percentage of traffic",
            "Explain what a rollback restores and what it does not",
          ],
          body: `Shipping is where many outages begin. Workers deploy globally in seconds, which is great until a bug also reaches everyone in seconds. This lesson covers the tools that limit the damage. Deploying requires a Cloudflare account and is optional in this course, so commands here are explained, not run.

## Environments

An **environment** is a named variant of your Worker in the same config file:

\`\`\`json
{
  "name": "shortener",
  "main": "src/index.js",
  "compatibility_date": "2026-12-01",
  "vars": { "APP_ENV": "production" },
  "kv_namespaces": [{ "binding": "LINK_CACHE", "id": "<production-kv-id>" }],
  "env": {
    "staging": {
      "vars": { "APP_ENV": "staging" },
      "kv_namespaces": [{ "binding": "LINK_CACHE", "id": "<staging-kv-id>" }]
    }
  }
}
\`\`\`

As of December 2026, the [environments docs](https://developers.cloudflare.com/workers/wrangler/environments/) say each environment deploys as a **separate Worker** named \`<name>-<environment>\` (here \`shortener-staging\`), selected with \`--env staging\`. Most keys, such as \`main\` and \`compatibility_date\`, are **inherited** from the top level. **Bindings and vars are not**: they must be declared again in every environment.

:::warning Misconception: "Staging inherits my bindings, so I only list what differs"
Leaving out a binding in an environment does not fall back to production's binding; the binding is simply missing, and \`env.LINK_CACHE\` is \`undefined\` in staging. That non-inheritance is deliberate: it stops staging from writing to production data by accident. Secrets are also set per environment.
:::

## Versions and deployments

Cloudflare separates two ideas. A **version** is an uploaded snapshot of your code and configuration. A **deployment** decides which versions receive traffic, and in what proportions.

\`\`\`bash
npx wrangler versions upload          # create a version, no traffic yet
npx wrangler versions deploy          # choose traffic percentages interactively
npx wrangler rollback [version-id]    # return to an earlier version
\`\`\`

\`wrangler deploy\` does both in one step: upload a version and send it 100% of traffic.

## Gradual deployments

A **gradual deployment** splits traffic between two versions, for example 95% old and 5% new. You watch error rates and latency for the new version and either increase its share or roll back. As of December 2026, the [gradual deployments docs](https://developers.cloudflare.com/workers/configuration/versions-and-deployments/gradual-deployments/) note:

- You can create a gradual deployment only from the last 100 uploaded versions.
- Requests with the same key can be kept on the same version, so a user does not bounce between old and new behaviour.
- Durable Objects work differently: only one version of each Durable Object can run at a time, and a pending Durable Object migration must be applied with \`wrangler deploy\`.

How does a 5% split choose requests? Conceptually, each request (or each user, with version affinity) is hashed to a number from 0 to 99, and the deployment maps ranges of that number to versions. The exercise implements this mapping.

## Rollbacks

\`wrangler rollback\` returns traffic to an earlier version. As of December 2026, the [rollbacks docs](https://developers.cloudflare.com/workers/configuration/versions-and-deployments/rollbacks/) say:

- You can roll back to any of the 100 most recently published versions (versions older than 30 days may have been deleted).
- **Resources connected to your Worker are not changed** by a rollback. KV data, D1 rows and schema, and R2 objects stay as they are.
- Rollback is blocked if a Durable Object class changed between the versions, or if the target version binds to a KV namespace, R2 bucket or queue that no longer exists.

That second point is the important one. Rolling back code does not roll back a migration that dropped a column. This is why schema changes should be **backward compatible**: add a nullable or defaulted column first, deploy code that uses it, and only remove old columns once no version that needs them can be rolled back to.

## A release checklist

1. Tests pass locally and in CI.
2. Migrations are applied and compatible with both the current and the new code.
3. \`wrangler versions upload\`, then deploy the new version to a small percentage.
4. Watch errors and latency in Workers Logs for the new version.
5. Increase to 100%, or roll back.`,
          keyTerms: [
            { term: "Environment", definition: "A named variant of a Worker in the same config, deployed as a separate Worker with its own bindings." },
            { term: "Version", definition: "An uploaded snapshot of a Worker's code and configuration that may or may not receive traffic." },
            { term: "Rollback", definition: "Returning traffic to an earlier version; connected data and resources are not changed." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Map traffic to versions",
            prompt: `Write \`pickVersion(split, bucket)\` for a gradual deployment.

- \`split\` is an array like \`[{ id: "v1", percent: 90 }, { id: "v2", percent: 10 }]\`.
- \`bucket\` is an integer from 0 to 99 (a hash of the request or user).
- Assign ranges in array order: the first version gets buckets \`0\` to \`percent - 1\`, the next version the following range, and so on. Return the \`id\` whose range contains \`bucket\`.
- If the percentages do not add up to exactly 100, or \`bucket\` is outside 0 to 99, return \`null\`.`,
            starter: "function pickVersion(split, bucket) {\n  return split[0].id;\n}",
            solution:
              "function pickVersion(split, bucket) {\n  const total = split.reduce((sum, v) => sum + v.percent, 0);\n  if (total !== 100 || !Number.isInteger(bucket) || bucket < 0 || bucket > 99) return null;\n  let upper = 0;\n  for (const v of split) {\n    upper += v.percent;\n    if (bucket < upper) return v.id;\n  }\n  return null;\n}",
            tests: [
              { name: "first range", check: "pickVersion([{ id: 'v1', percent: 90 }, { id: 'v2', percent: 10 }], 0) === 'v1'" },
              { name: "boundary goes to the next version", check: "pickVersion([{ id: 'v1', percent: 90 }, { id: 'v2', percent: 10 }], 90) === 'v2'" },
              { name: "last bucket", check: "pickVersion([{ id: 'v1', percent: 90 }, { id: 'v2', percent: 10 }], 99) === 'v2'" },
              { name: "single version gets everything", check: "pickVersion([{ id: 'v3', percent: 100 }], 57) === 'v3'" },
              { name: "bad totals are rejected", check: "pickVersion([{ id: 'v1', percent: 60 }, { id: 'v2', percent: 30 }], 10) === null" },
              { name: "out-of-range bucket is rejected", check: "pickVersion([{ id: 'v1', percent: 100 }], 100) === null" },
            ],
            hints: ["Keep a running upper bound and return the first version whose bound is above the bucket."],
          },
          check: [
            {
              type: "scenario",
              scenario: "Version 12 ran a migration that renamed a D1 column. Version 12 has a bug, so the team runs \`wrangler rollback\` to version 11, which uses the old column name.",
              prompt: "What happens?",
              options: [
                "Version 11's queries fail: the rollback leaves the column renamed",
                "The rollback also reverses the D1 migration, so version 11 works normally",
                "Wrangler refuses any rollback of a Worker that has a D1 binding at all",
                "D1 keeps both column names until all versions using the old one are deleted",
              ],
              answer: 0,
              feedback: [
                "Correct: rollbacks do not change connected resources, so the old code meets the new schema.",
                "The docs state resources connected to the Worker are not changed during a rollback.",
                "D1 bindings do not block rollbacks; the listed blockers involve Durable Object changes and deleted resources.",
                "There is no automatic dual naming; the rename is permanent until another migration.",
              ],
              explain: "Make schema changes backward compatible so earlier versions keep working after a rollback.",
            },
            {
              type: "single",
              prompt: "A staging environment declares \`vars\` but no \`d1_databases\`. The top level declares a D1 binding named DB. What is \`env.DB\` in staging?",
              options: [
                "undefined: bindings are not inherited by named environments",
                "The production database, inherited from the top-level config",
                "A fresh empty database that Wrangler creates on each deploy",
                "A read-only copy of the production database for safety",
              ],
              answer: 0,
              feedback: [
                "Correct: bindings must be declared in each environment.",
                "Bindings are non-inheritable precisely to avoid staging touching production data.",
                "Wrangler does not create databases implicitly for missing bindings.",
                "No read-only copy exists; the binding is simply absent.",
              ],
              explain: "Declare every binding and var in every environment, with that environment's own resources.",
            },
          ],
          takeaways: [
            "Environments deploy as separate Workers; bindings and vars must be declared in each one.",
            "Upload versions, shift traffic gradually, watch metrics, then promote or roll back.",
            "Rollbacks change code, not data, so keep migrations backward compatible.",
          ],
          resources: [
            { title: "Environments", url: "https://developers.cloudflare.com/workers/wrangler/environments/", note: "Named environments and inheritance" },
            { title: "Gradual deployments", url: "https://developers.cloudflare.com/workers/configuration/versions-and-deployments/gradual-deployments/", note: "Versions, traffic splits and affinity" },
            { title: "Rollbacks", url: "https://developers.cloudflare.com/workers/configuration/versions-and-deployments/rollbacks/", note: "What a rollback does and does not change" },
          ],
        },
        {
          id: "cron-and-queues",
          title: "Scheduled work with cron triggers and queues",
          objectives: [
            "Write a scheduled handler and test it locally",
            "Send and consume messages with Cloudflare Queues",
            "Make consumers idempotent for at-least-once delivery",
          ],
          body: `Not every task belongs in a request. Cleaning up expired data, sending a digest email or resizing an upload should happen on a schedule or in the background, with retries. Workers have two tools for this: **Cron Triggers** and **Queues**.

## Cron Triggers

A Cron Trigger runs your Worker's \`scheduled\` handler on a schedule written in cron syntax:

\`\`\`json
{ "triggers": { "crons": ["0 4 * * *"] } }
\`\`\`

\`\`\`javascript
async scheduled(controller, env) {
  const r = await env.DB.prepare(
    "DELETE FROM links WHERE expires_at IS NOT NULL AND expires_at <= ?"
  ).bind(controller.scheduledTime).run();
  console.log(JSON.stringify({ event: "purge", deleted: r.meta.changes }));
},
\`\`\`

This is the capstone's daily clean-up. \`controller.scheduledTime\` is the time the run was scheduled for, in milliseconds, which makes a better "now" than \`Date.now()\` because a retried or delayed run still uses its intended time.

As of December 2026, the [Cron Triggers docs](https://developers.cloudflare.com/workers/configuration/cron-triggers/) say:

- Schedules run in **UTC**. \`0 4 * * *\` is 04:00 UTC, not your local time.
- Changes to triggers may take up to 15 minutes to propagate.
- Local development does not fire triggers automatically. You trigger them by hand:

\`\`\`bash
curl "http://127.0.0.1:8787/cdn-cgi/local/scheduled?cron=0+4+*+*+*"
\`\`\`

To verify the clean-up, an expired row was inserted with \`wrangler d1 execute --local\`, the scheduled endpoint was called, the log printed \`{"event":"purge","deleted":1}\` and a follow-up query found zero matching rows.

As of December 2026, the [limits page](https://developers.cloudflare.com/workers/platform/limits/) allows 5 Cron Triggers per account on Free and 1,000 on Paid, with 10 ms of CPU per scheduled run on Free.

## Queues

A **queue** decouples the code that requests work from the code that does it. A producer sends messages; a consumer receives them in batches, possibly later and with retries.

\`\`\`json
{
  "queues": {
    "producers": [{ "binding": "JOBS", "queue": "edge-lab-jobs" }],
    "consumers": [{ "queue": "edge-lab-jobs", "max_batch_size": 10, "max_batch_timeout": 1 }]
  }
}
\`\`\`

\`\`\`javascript
// producer, in fetch:
const id = crypto.randomUUID();
await env.JOBS.send({ id, kind: "welcome-email", userId: 1 });
return json({ queued: id }, 202);

// consumer, on the same default export:
async queue(batch, env) {
  for (const message of batch.messages) {
    const seen = await env.CONFIG.get(\`job:\${message.body.id}\`);
    if (!seen) {
      await env.CONFIG.put(\`job:\${message.body.id}\`, "done");
      // ... do the work once ...
    }
    message.ack();
  }
},
\`\`\`

Under \`wrangler dev\`, the POST returned 202 with a message ID and the local consumer processed it within seconds. The **202 Accepted** status tells the client the work is queued, not finished.

## At-least-once delivery

The [delivery guarantees page](https://developers.cloudflare.com/queues/reference/delivery-guarantees/) says Queues delivers **at least once**: a message may occasionally arrive more than once. Your consumer must therefore be **idempotent**: processing the same message twice must have the same effect as processing it once.

The standard technique, recommended in the docs, is to give every message a unique ID when you send it and deduplicate on the consumer side, using a database primary key or an idempotency key passed to the external API.

:::warning Misconception: "If I ack the message, it can't come back"
Acknowledging tells the queue you are done, but a crash between doing the work and acknowledging means the message is redelivered and the work is done again. Only idempotency makes that safe. A KV check, as above, is a reasonable demo; for strict once-only effects, record the ID in D1 with a UNIQUE constraint in the same batch as the work, or pass it to an API that deduplicates.
:::

## Pricing, as of December 2026

The [pricing page](https://developers.cloudflare.com/workers/platform/pricing/) lists Queues on the Free plan with 10,000 operations per day and 24-hour message retention, and on Paid with 1,000,000 operations per month included. Local queues under \`wrangler dev\` need no account.

## Choosing between them

Use **cron** for work defined by time ("every night, purge expired links"). Use a **queue** for work triggered by events ("after each sign-up, send a welcome email"). They combine well: a cron job can scan for work and enqueue one message per item, letting the queue handle retries and parallelism.`,
          keyTerms: [
            { term: "Scheduled handler", definition: "The scheduled(controller, env, ctx) function that Cron Triggers invoke." },
            { term: "At-least-once delivery", definition: "Every message is delivered, but some may be delivered more than once." },
            { term: "202 Accepted", definition: "Status meaning the request was accepted for processing that has not finished yet." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "An idempotent queue consumer",
            prompt: `Write \`processBatch(messages, seen)\`. Each message is \`{ id, body }\` where \`body\` is \`{ userId, amount }\`. \`seen\` is a \`Set\` of message IDs already processed.

Return \`{ credited, acked, skipped }\` where:

- \`credited\` is an object mapping \`userId\` to the total \`amount\` applied in this batch, counting each **message ID** only once (including duplicates within the batch).
- \`acked\` lists every message ID in input order (duplicates are acknowledged too).
- \`skipped\` lists the IDs that were not applied because they were already seen, in input order.

Add each newly applied ID to \`seen\`.`,
            starter: "function processBatch(messages, seen) {\n  return { credited: {}, acked: [], skipped: [] };\n}",
            solution:
              "function processBatch(messages, seen) {\n  const credited = {};\n  const acked = [];\n  const skipped = [];\n  for (const m of messages) {\n    if (seen.has(m.id)) {\n      skipped.push(m.id);\n    } else {\n      seen.add(m.id);\n      credited[m.body.userId] = (credited[m.body.userId] || 0) + m.body.amount;\n    }\n    acked.push(m.id);\n  }\n  return { credited, acked, skipped };\n}",
            tests: [
              { name: "applies new messages", check: "(() => { const r = processBatch([{ id: 'a', body: { userId: 'u1', amount: 5 } }, { id: 'b', body: { userId: 'u1', amount: 3 } }], new Set()); return r.credited.u1 === 8 && r.skipped.length === 0; })()" },
              { name: "skips already seen IDs", check: "(() => { const r = processBatch([{ id: 'a', body: { userId: 'u1', amount: 5 } }], new Set(['a'])); return !('u1' in r.credited) && r.skipped[0] === 'a'; })()" },
              { name: "dedupes within one batch", check: "(() => { const r = processBatch([{ id: 'a', body: { userId: 'u2', amount: 4 } }, { id: 'a', body: { userId: 'u2', amount: 4 } }], new Set()); return r.credited.u2 === 4 && JSON.stringify(r.skipped) === JSON.stringify(['a']); })()" },
              { name: "acks every message in order", check: "JSON.stringify(processBatch([{ id: 'x', body: { userId: 'u', amount: 1 } }, { id: 'x', body: { userId: 'u', amount: 1 } }, { id: 'y', body: { userId: 'u', amount: 1 } }], new Set()).acked) === JSON.stringify(['x', 'x', 'y'])" },
              { name: "records new IDs in seen", check: "(() => { const s = new Set(); processBatch([{ id: 'z', body: { userId: 'u', amount: 1 } }], s); return s.has('z'); })()" },
            ],
            hints: ["Check seen before applying, and add to seen as soon as you apply a message."],
          },
          check: [
            {
              type: "single",
              prompt: "A cron schedule of \`0 9 * * 1\` is meant to send a report at 9 am Tokyo time every Monday. When does it actually run?",
              options: [
                "09:00 UTC on Mondays, which is 18:00 in Tokyo",
                "09:00 in the time zone of the first visitor's data centre",
                "09:00 in the account owner's time zone from their profile",
                "09:00 in each data centre's time zone, so many times a day",
              ],
              answer: 0,
              feedback: [
                "Correct: Cron Triggers run on UTC, so the schedule needs converting.",
                "Cron Triggers are not tied to visitors or data centres.",
                "Profiles do not change cron time zones; schedules are UTC.",
                "A trigger fires once per scheduled time, not once per location.",
              ],
              explain: "Write cron schedules in UTC and convert from local time yourself.",
            },
            {
              type: "scenario",
              scenario: "A queue consumer charges a customer's card for each message, then acknowledges it. After a deploy, a few customers are charged twice.",
              prompt: "What is the most likely cause and fix?",
              options: [
                "Redelivery after a crash; pass the message ID as an idempotency key",
                "Two consumers share the queue; rename the queue to make it unique",
                "Batches are too large; set max_batch_size to one message per batch",
                "The producer sent twice; wrap send in ctx.waitUntil instead",
              ],
              answer: 0,
              feedback: [
                "Correct: at-least-once delivery means retries happen; an idempotency key lets the payment API reject duplicates.",
                "Renaming does not change delivery semantics; duplicates are a property of at-least-once delivery.",
                "Smaller batches reduce the blast radius but do not prevent redelivery.",
                "waitUntil changes timing, not how many times a message is delivered.",
              ],
              explain: "Assume duplicates and make every side effect idempotent.",
            },
          ],
          takeaways: [
            "Cron Triggers call scheduled on a UTC schedule; trigger them locally through /cdn-cgi/local/scheduled.",
            "Queues decouple producers and consumers; return 202 when work is queued, not done.",
            "Delivery is at least once, so give messages IDs and make consumers idempotent.",
          ],
          resources: [
            { title: "Cron Triggers", url: "https://developers.cloudflare.com/workers/configuration/cron-triggers/", note: "Schedules, UTC and local testing" },
            { title: "Queues delivery guarantees", url: "https://developers.cloudflare.com/queues/reference/delivery-guarantees/", note: "At-least-once delivery and idempotency" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "debug",
            prompt: "This handler caches responses but the cached copies are always empty. Click the faulty line.",
            language: "javascript",
            code: "async function cached(request, ctx, build) {\n  const hit = await caches.default.match(request);\n  if (hit) return hit;\n  const response = await build();\n  ctx.waitUntil(caches.default.put(request, response));\n  return response;\n}",
            answerLine: 5,
            fix: "  ctx.waitUntil(caches.default.put(request, response.clone()));",
            explain: "A body can be read once. Putting the same response in the cache and returning it means one consumer gets an empty or used body. Clone before put.",
          },
          {
            type: "single",
            prompt: "Which response is safe to store in a shared cache with \`Cache-Control: public, max-age=300\`?",
            options: [
              "GET /api/me, built from the session cookie of the caller",
              "A response that sets a fresh session cookie for the user",
              "GET /api/categories, which is the same for every visitor",
              "GET /api/orders, filtered by the caller's bearer token",
            ],
            answer: 2,
            feedback: [
              "Personalised by cookie; sharing it leaks one user's data to others.",
              "The Cache API never caches Set-Cookie responses, and it would be dangerous if it did.",
              "Correct: identical for everyone and safe to share.",
              "Filtered by identity, so it must not be shared across users.",
            ],
            explain: "Only cache in shared caches what is identical for every requester.",
          },
          {
            type: "order",
            prompt: "Order a safe release of a Worker change that adds a new D1 column.",
            items: [
              "Run unit and integration tests locally and in CI",
              "Apply a migration that adds the column with a default value",
              "Upload the new version with wrangler versions upload",
              "Deploy it to a small percentage of traffic and watch errors",
              "Promote the new version to 100% of traffic",
            ],
            explain: "Tests first, then a backward-compatible schema change, then a gradual rollout that can be reversed safely.",
          },
          {
            type: "single",
            prompt: "What does \`wrangler rollback\` restore?",
            options: [
              "The code and configuration of an earlier version, and nothing else",
              "The earlier version's code together with its KV and D1 contents",
              "Only the secrets, which are snapshotted with every new version",
              "Everything on the account to how it was at the chosen time",
            ],
            answer: 0,
            feedback: [
              "Correct: connected resources such as KV data and D1 are not changed by a rollback.",
              "The docs state resources connected to your Worker are not changed during a rollback.",
              "A rollback moves traffic to a version; it is not a secrets-only operation.",
              "Rollbacks are per Worker and do not restore account state.",
            ],
            explain: "Rollbacks move traffic between versions; data changes must be designed to be compatible.",
          },
          {
            type: "multi",
            prompt: "Which statements about Cloudflare Queues are correct? Select all that apply.",
            options: [
              "Messages may be delivered more than once to a consumer",
              "Consumers receive messages in batches from the queue",
              "Acknowledging a message makes redelivery impossible",
              "A producer must wait for the consumer to finish its work",
            ],
            answers: [0, 1],
            feedback: [
              "Correct: delivery is at least once.",
              "Correct: the queue handler receives a batch of messages.",
              "A crash before or during acknowledgement can still lead to redelivery, so idempotency is needed.",
              "Decoupling is the point: producers return as soon as the message is sent.",
            ],
            explain: "Queues decouple producers from consumers and deliver at least once.",
          },
          {
            type: "fill",
            prompt: "Locally, you trigger a Worker's scheduled handler by requesting the path /cdn-cgi/local/____.",
            accept: ["scheduled"],
            explain: "wrangler dev exposes /cdn-cgi/local/scheduled, optionally with a cron query parameter, because local cron triggers do not fire automatically.",
          },
          {
            type: "scenario",
            scenario: "An integration test suite for a Worker currently writes to the team's production D1 database because \"it has realistic data\".",
            prompt: "What should the team do instead?",
            options: [
              "Keep production but wrap each test in a D1 batch for safety",
              "Point tests at a staging database shared by every developer",
              "Use local bindings seeded by migrations and test fixtures",
              "Only run the suite at night when production is less busy",
            ],
            answer: 2,
            feedback: [
              "Batches give atomicity, not isolation from real users' data.",
              "A shared staging database makes tests interfere with each other and with manual testing.",
              "Correct: local bindings are isolated, free and disposable, and fixtures make data realistic.",
              "Timing does not change the risk of corrupting real data.",
            ],
            explain: "Tests should never touch production resources; local bindings make isolation easy.",
          },
        ],
      },
    },
