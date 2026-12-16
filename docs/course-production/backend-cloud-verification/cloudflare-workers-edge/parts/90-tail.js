  ],
  project: {
    title: "Edge link shortener API",
    brief: `Build **Shortcut**, a link shortener API that runs on Cloudflare Workers. Visitors follow short links such as \`/docs-1\` and are redirected to the full URL. A small team of admins creates, inspects and deletes links through an authenticated JSON API.

Everything runs locally with \`wrangler dev\`, local D1 and KV, and the local rate limiting binding. You do **not** need a Cloudflare account. Deploying is an optional stretch goal.

## What to build

- **Data model:** a D1 \`links\` table (slug, target, created time, optional expiry, click count) created by a Wrangler migration, with constraints that enforce slug format and uniqueness.
- **Redirects:** \`GET /<slug>\` returns 302 to the target. Look the slug up in KV first and fall back to D1, populating KV with a short TTL in \`ctx.waitUntil\`. Unknown or expired slugs return a 404 problem response.
- **Admin API:** \`POST /api/links\` creates a link (optionally with a chosen slug and a lifetime in days), \`GET /api/links/<slug>\` returns its details and click count, and \`DELETE /api/links/<slug>\` removes it and its cached copy. All admin routes require a bearer token. Store only a SHA-256 hash of the token as a secret, and compare with \`crypto.subtle.timingSafeEqual\`.
- **Validation and errors:** targets must be absolute \`https:\` URLs; slugs must match an allow-list pattern. Use 400, 401, 404, 409, 415 or 422 as appropriate, with RFC 9457 problem details.
- **Abuse protection:** rate-limit link creation with the rate limiting binding and return 429 with a problem body.
- **Housekeeping:** a scheduled handler deletes expired links nightly (UTC).
- **Tests:** unit tests for your pure validation logic and integration tests that run the Worker locally.

## Constraints

- No secrets in code, config \`vars\` or git. Use \`.dev.vars\` (git-ignored) with obviously fake development values such as \`dev-only-change-me\`.
- Every SQL statement uses \`prepare\` and \`bind\`.
- Do not log tokens, request bodies or full IP addresses.

A reference implementation of this brief was built and tested locally while this course was written, so every requirement is achievable with the free, local tooling.`,
    requirements: [
      "A D1 migration creates the links table with a primary key on slug and a CHECK on slug length, and it applies cleanly with wrangler d1 migrations apply --local",
      "GET /<slug> returns 302 with a Location header for a live link, served from D1 on the first request and from KV on a later one",
      "Unknown and expired slugs return 404 with Content-Type application/problem+json",
      "POST /api/links without a valid bearer token returns 401; with one, it returns 201, a Location header and the short URL",
      "Invalid input returns 422 (bad target or slug), 400 (malformed JSON) or 409 (slug already taken), each as a problem response",
      "Link creation is rate limited and returns 429 once the configured limit is exceeded",
      "DELETE /api/links/<slug> returns 204, removes the row and deletes the KV entry",
      "A scheduled handler deletes expired links, verified with the local /cdn-cgi/local/scheduled endpoint",
      "Automated tests cover validation logic and at least the 401, 422, 302, 409, 204 and 429 paths",
    ],
    milestones: [
      {
        id: "scaffold-and-schema",
        title: "Scaffold, config and schema",
        description: "Create the project with wrangler.jsonc (name, main, compatibility_date, D1, KV and rate limiting bindings), a git-ignored .dev.vars and the first migration.",
        checks: [
          "wrangler dev lists the D1, KV and rate limit bindings and the secret as hidden",
          "The migration applies locally and the links table rejects a two-character slug",
          ".dev.vars and .wrangler are listed in .gitignore",
        ],
      },
      {
        id: "redirects",
        title: "Redirects with a KV cache",
        description: "Implement GET /<slug> with cache-aside lookups and a click counter updated in ctx.waitUntil.",
        checks: [
          "The first redirect reports it was resolved from D1 and a second from KV (for example with a debug header)",
          "Expired links return 404 even though the row still exists",
          "Clicks increase by one per redirect",
        ],
      },
      {
        id: "admin-api",
        title: "Authenticated admin API",
        description: "Add create, read and delete routes protected by a hashed bearer token, with validation and problem details.",
        checks: [
          "Requests without the token get 401 and requests with it succeed",
          "Each invalid input returns the documented status code and a problem body",
          "Deleting a link also removes its KV entry",
        ],
      },
      {
        id: "abuse-and-housekeeping",
        title: "Rate limiting and scheduled clean-up",
        description: "Rate-limit link creation and add a nightly scheduled handler that purges expired links.",
        checks: [
          "Exceeding the configured limit returns 429",
          "Triggering /cdn-cgi/local/scheduled deletes an expired row inserted with wrangler d1 execute --local",
        ],
      },
      {
        id: "tests-and-review",
        title: "Tests and security review",
        description: "Write unit and integration tests, then review the code against the security checklist from Module 4.",
        checks: [
          "All tests pass from a clean checkout with one command",
          "No secrets, tokens or request bodies appear in code, config or logs",
          "A short README explains how to run the project locally",
        ],
      },
    ],
    testCases: [
      {
        name: "Create requires authentication",
        steps: "POST /api/links with a JSON body and no Authorization header.",
        expected: "401 with Content-Type application/problem+json; no row is created.",
      },
      {
        name: "Insecure target is rejected",
        steps: "POST /api/links with a valid admin token and body {\"target\": \"http://insecure.example\"}.",
        expected: "422 problem response naming the target error.",
      },
      {
        name: "Create, redirect and cache",
        steps: "Create a link with slug docs-1, then GET /docs-1 twice without following redirects.",
        expected: "201 on create; both GETs return 302 to the target; the first is resolved from D1 and the second from KV.",
      },
      {
        name: "Duplicate slug",
        steps: "Create docs-1 again with a different target.",
        expected: "409 problem response; the original target is unchanged.",
      },
      {
        name: "Delete removes link and cache",
        steps: "DELETE /api/links/docs-1 with the admin token, then GET /docs-1.",
        expected: "204, then 404 (allowing for local KV deletion to complete).",
      },
      {
        name: "Rate limit",
        steps: "Send more create requests than the configured limit within its period.",
        expected: "At least one 429 problem response.",
      },
      {
        name: "Nightly purge",
        steps: "Insert an expired link with wrangler d1 execute --local, then request /cdn-cgi/local/scheduled.",
        expected: "The handler logs a purge event and the expired row is gone.",
      },
    ],
    rubric: [
      {
        criterion: "Correctness of HTTP behaviour",
        levels: {
          excellent: "Every route returns the specified status codes, headers and problem bodies, including 405 or 404 for unknown methods and paths.",
          proficient: "Main routes behave correctly; a few edge cases return a less precise status.",
          developing: "Several routes return success codes for failures or lack problem bodies.",
        },
      },
      {
        criterion: "Storage design",
        levels: {
          excellent: "D1 is the source of truth with constraints doing the validation they can; KV is a TTL-bounded cache that is invalidated on delete; writes that need not block use waitUntil.",
          proficient: "D1 and KV are used appropriately, with minor gaps such as no cache invalidation.",
          developing: "KV is used as the source of truth or data integrity relies on check-then-insert races.",
        },
      },
      {
        criterion: "Security",
        levels: {
          excellent: "Token stored only as a hash and compared in constant time; all SQL bound; no secrets in code or logs; rate limiting applied before expensive work.",
          proficient: "Authentication and binding are correct; one minor issue such as a missing redaction.",
          developing: "Secrets in config or code, string-built SQL, or admin routes reachable without authentication.",
        },
      },
      {
        criterion: "Testing",
        levels: {
          excellent: "Unit tests cover validation logic; integration tests cover every status path in the requirements and run from one command.",
          proficient: "Tests cover the main paths; a few error paths are only checked manually.",
          developing: "Few or no automated tests.",
        },
      },
      {
        criterion: "Operability",
        levels: {
          excellent: "Structured, redacted logs with request IDs; scheduled clean-up verified; README explains setup, configuration and an optional deployment path with environments.",
          proficient: "Logs and clean-up work; documentation is brief.",
          developing: "No useful logging or no clean-up of expired data.",
        },
      },
    ],
    estimatedMinutes: 720,
    stretch: [
      "Replace the rate limiting binding with a strict per-admin token bucket in a Durable Object",
      "Add a staging environment with its own bindings and deploy it with a gradual rollout (requires a Cloudflare account)",
      "Record click events on a queue and aggregate them in a consumer instead of updating D1 on every redirect",
      "Port the integration tests to Cloudflare's Vitest integration",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "single",
        prompt: "What makes Workers' cold starts small compared with container-based functions?",
        options: [
          "Code runs in isolates created inside an already running runtime",
          "Each customer has one warm container reserved at every location",
          "The platform keeps every Worker's global variables in a database",
          "Requests are queued until a virtual machine has finished booting",
        ],
        answer: 0,
        feedback: [
          "Correct: isolates avoid booting a new runtime per function.",
          "Workers do not reserve containers per customer.",
          "Global variables are not persisted; that is why module state is unreliable.",
          "There is no VM boot per request; that is the cost isolates avoid.",
        ],
        explain: "Isolates share a runtime process but not memory, which makes them cheap to create.",
      },
      {
        type: "scenario",
        scenario: "A Worker on the Free plan waits 2 seconds for an origin API and uses 6 ms of CPU per request.",
        prompt: "Which limit is it closest to breaking, as of December 2026?",
        options: [
          "The wall-time limit, since 2 seconds is too long for Free requests",
          "The subrequest limit, because slow subrequests count several times",
          "The memory limit, because waiting requests keep memory reserved",
          "None yet, though the 10 ms CPU limit leaves little headroom",
        ],
        answer: 3,
        feedback: [
          "HTTP requests have no fixed duration limit on either plan.",
          "Each fetch counts once regardless of how long it takes.",
          "Waiting does not consume the 128 MB memory limit by itself.",
          "Correct: only CPU time is capped, and 6 ms of a 10 ms budget leaves limited room.",
        ],
        explain: "Workers meter CPU time, not waiting time.",
      },
      {
        type: "debug",
        prompt: "This route should return 405 for unsupported methods on /api/items. Click the faulty line.",
        language: "javascript",
        code: "function route(req) {\n  if (req.path === \"/api/items\") {\n    if (req.method === \"GET\") return { status: 200 };\n    if (req.method === \"POST\") return { status: 201 };\n    return { status: 404 };\n  }\n  return { status: 404 };\n}",
        answerLine: 5,
        fix: "    return { status: 405, headers: { Allow: \"GET, POST\" } };",
        explain: "The path exists, so an unsupported method is 405 with an Allow header, not 404.",
      },
      {
        type: "single",
        prompt: "Which response best describes a JSON body that parses correctly but has a name of 500 characters, where the limit is 80?",
        options: [
          "400 Bad Request, because any invalid input is a bad request",
          "413 Content Too Large, since that field is longer than allowed",
          "422 problem details that name the invalid field for the client",
          "409 Conflict, because the value conflicts with the field's rules",
        ],
        answer: 2,
        feedback: [
          "400 is better kept for malformed syntax; here the JSON is valid.",
          "413 concerns the size of the whole request body, not a field rule.",
          "Correct: valid syntax, invalid content, with field-level detail.",
          "409 is for conflicts with the resource's current state, such as duplicates.",
        ],
        explain: "Use 422 with RFC 9457 problem details for content that fails validation.",
      },
      {
        type: "multi",
        prompt: "Which CORS practices are correct for an API that uses cookies? Select all that apply.",
        options: [
          "Compare the Origin header against an exact allow-list",
          "Send Vary: Origin when the response depends on Origin",
          "Reflect any Origin header so mobile apps keep working",
          "Use Access-Control-Allow-Origin: * with credentials",
        ],
        answers: [0, 1],
        feedback: [
          "Correct: exact matching prevents look-alike domains.",
          "Correct: it stops caches serving one origin's headers to another.",
          "Reflecting any origin with credentials lets any site read users' data; native apps do not use CORS anyway.",
          "Browsers reject the wildcard with credentials.",
        ],
        explain: "Exact allow-lists and Vary: Origin; never wildcards or reflection with credentials.",
      },
      {
        type: "scenario",
        scenario: "A flash sale has 50 units. Several Workers worldwide decrement a stock count stored in KV on each purchase. The sale oversells.",
        prompt: "Which redesign prevents overselling?",
        options: [
          "Lower the KV cacheTtl so that each region sees the count sooner",
          "Store the count in D1 and read it before each KV decrement call",
          "Keep the count in a module-scope variable updated per request",
          "Keep the count in one Durable Object that handles each purchase",
        ],
        answer: 3,
        feedback: [
          "KV stays eventually consistent and has no atomic decrement, so races remain.",
          "Reading one store and writing another is still a check-then-act race.",
          "Module state is per isolate and per location.",
          "Correct: a single-threaded object serialises purchases, so stock cannot go negative.",
        ],
        explain: "Atomic coordination needs one authoritative, serialised owner of the state.",
      },
      {
        type: "single",
        prompt: "A D1 batch inserts an order and then updates stock; the UPDATE violates a CHECK constraint. What is stored?",
        options: [
          "The order only, since it ran first and was committed already",
          "Both rows, while the error is recorded in Workers Logs instead",
          "Nothing at all, because the whole batch is rolled back together",
          "The stock change only, since updates take priority over inserts",
        ],
        answer: 2,
        feedback: [
          "The batch runs in one transaction, so the order insert is undone too.",
          "A failing statement aborts the batch; nothing is committed.",
          "Correct: D1 batches are atomic.",
          "There is no priority between statements; the failing statement aborts all of them.",
        ],
        explain: "db.batch runs statements in one SQLite transaction.",
      },
      {
        type: "code",
        prompt: "Complete the R2 handler so it returns 404 for a missing object instead of crashing.",
        language: "javascript",
        code: "const object = await env.FILES.get(key);\nif (object === ____) return new Response(\"Not found\", { status: 404 });",
        accept: ["null"],
        explain: "R2's get returns null when the key does not exist.",
      },
      {
        type: "single",
        prompt: "Where should a Worker's HMAC signing key be stored for a deployed Worker?",
        options: [
          "In vars within wrangler.jsonc, since env reads both alike",
          "As a constant in source code, so it is bundled with the Worker",
          "In a KV namespace, so every location can read it quickly",
          "As a secret set with wrangler secret put, hidden after setting",
        ],
        answer: 3,
        feedback: [
          "vars are visible in config and dashboard; credentials do not belong there.",
          "Source code is copied widely and stored in git history.",
          "KV values are readable by anyone with access to the namespace and are not designed for secrets.",
          "Correct: secrets are hidden once set and reach the Worker on env.",
        ],
        explain: "Credentials go in secrets; .dev.vars with fake values covers local development.",
      },
      {
        type: "debug",
        prompt: "This verifier lets an expired token through. Click the faulty line.",
        language: "javascript",
        code: "function claimsOk(claims, now) {\n  if (claims.iss !== \"auth.example\") return false;\n  if (claims.aud !== \"api\") return false;\n  if (claims.exp && claims.exp < now) return false;\n  return true;\n}",
        answerLine: 4,
        fix: "  if (typeof claims.exp !== \"number\" || claims.exp <= now) return false;",
        explain: "A token without exp passes this check, because the condition short-circuits. Require exp to be a number and reject it at or before now.",
      },
      {
        type: "single",
        prompt: "Which key choice does the rate limiting documentation advise against?",
        options: [
          "The customer's API key identifier for each API request",
          "The URL path, to cap total traffic to one costly route",
          "The client's IP address, as many users can share one",
          "A tenant ID, so that each customer has a separate budget",
        ],
        answer: 2,
        feedback: [
          "API keys identify a client precisely; the docs list them as good keys.",
          "Paths are listed as suitable keys for route-wide limits.",
          "Correct: shared IPs mean you may limit more people than intended.",
          "Tenant IDs are one of the recommended kinds of key.",
        ],
        explain: "Prefer identities and routes over IP addresses for rate-limit keys.",
      },
      {
        type: "single",
        prompt: "A team needs EU-only storage for a new D1 database. What must they do?",
        options: [
          "Add a weur location hint to the database after it is created",
          "Route EU visitors using request.cf.isEUCountry in the Worker",
          "Enable nodejs_compat so the GDPR helpers are made available",
          "Create the database with the eu jurisdiction from the start",
        ],
        answer: 3,
        feedback: [
          "Hints are best effort and cannot guarantee residency.",
          "Routing by visitor location does not control where data is stored.",
          "Node.js compatibility has nothing to do with data residency.",
          "Correct: jurisdictions are set at creation and guarantee location.",
        ],
        explain: "Jurisdictions are a creation-time compliance setting; hints are only performance suggestions.",
      },
      {
        type: "scenario",
        scenario: "A Worker caches GET /api/dashboard with the URL as the key and Cache-Control: public. The dashboard is built from the caller's bearer token.",
        prompt: "What should change?",
        options: [
          "Cache it per data centre only, which keeps data inside each region",
          "Do not cache it in a shared cache; send private or no-store instead",
          "Lower max-age to 10 seconds so that data leaks are brief at worst",
          "Add Vary: Origin so that each website gets its own cache entry",
        ],
        answer: 1,
        feedback: [
          "The Cache API is already per data centre; users in one location would still share entries.",
          "Correct: personalised responses must not be stored under a shared key.",
          "A shorter lifetime still leaks data to other users within it.",
          "Origin does not identify the user, so users would still share entries.",
        ],
        explain: "Shared caches are for responses that are identical for every requester.",
      },
      {
        type: "order",
        prompt: "Order the steps of a gradual deployment for a Worker.",
        items: [
          "Run the test suite and apply backward-compatible migrations",
          "Upload a new version with wrangler versions upload",
          "Send a small percentage of traffic to it with wrangler versions deploy",
          "Watch errors and latency for the new version in Workers Logs",
          "Promote the version to 100% or roll back",
        ],
        explain: "Test, upload without traffic, shift a little traffic, observe, then decide.",
      },
      {
        type: "multi",
        prompt: "A queue consumer applies account credits. Which measures make duplicate deliveries harmless? Select all that apply.",
        options: [
          "Give each message a unique ID when the producer sends it",
          "Record applied IDs under a UNIQUE constraint with the credit",
          "Acknowledge each message before applying it to be safe",
          "Trust the queue to deliver every message exactly once",
        ],
        answers: [0, 1],
        feedback: [
          "Correct: IDs make duplicates recognisable.",
          "Correct: the database rejects a second application atomically.",
          "Acknowledging first risks losing work if the consumer crashes before applying it.",
          "Queues delivers at least once, not exactly once.",
        ],
        explain: "Assume at-least-once delivery and make side effects idempotent.",
      },
    ],
  },
};
