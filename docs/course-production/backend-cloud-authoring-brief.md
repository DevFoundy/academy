# Backend & Cloud track — authoring brief

Branch `courses/backend-cloud-expansion`. Four courses, written in parallel, one writer per course. All four stay **`status: "draft"`** until a human reviews them. Draft course files appear in the catalogue as "In development" (their module and lesson titles are visible), but lessons cannot be opened.

| id | title | school | level | prerequisites.courses |
|---|---|---|---|---|
| `cloudflare-workers-edge` | Cloudflare Workers and Edge Computing | `cs` | intermediate | `javascript-fundamentals` |
| `firebase-app-development` | Firebase Application Development | `programming` | intermediate | `javascript-fundamentals` |
| `postgresql-engineering` | PostgreSQL and Relational Database Engineering | `cs` | intermediate | `databases-sql` |
| `rest-api-design` | REST API Design and Development | `programming` | intermediate | `javascript-fundamentals` |

All four use `track: "Backend & Cloud"` and `updated: "2026-12"`. They carry no `code`. DFA codes come from the owner's catalogue, so never invent one.

## Read first

- `docs/CONTENT_SCHEMA.md`: the format and the quality bar. Follow it exactly.
- One published course as a model, e.g. `content/courses/databases-sql.js` or `content/courses/cybersecurity-fundamentals.js`.

## Size

- 15–25 lessons (aim for 16–20) in 4–6 modules of 3–5 lessons.
- Lesson bodies are 450–900 words of prose plus code.
- Each module assessment has 6–8 questions. The final has 12–15 questions and covers every module.
- Every lesson has an exercise and 2–3 checks.
- The capstone sets `estimatedMinutes` ≤ 900. The course must stay under 40 estimated hours.

## Overlap: do not re-teach

- **`databases-sql`** (published) already covers SELECT/WHERE, NULL, aggregates, GROUP BY, joins, INSERT/UPDATE/DELETE, basic constraints, normalisation, basic indexes, transactions and SQL injection. Link to it with `[Databases and SQL](#/course/databases-sql)` and build on it.
- **`cybersecurity-fundamentals`** (published) covers the CIA triad, STRIDE, password hashing, MFA and sessions, XSS, CSRF, TLS and general secrets hygiene. Link to it and apply it to your platform instead of re-explaining.
- **`backend-apis`** (draft) is a planned intro to HTTP, REST, validation, auth and testing. **`cloud-deployment`** (draft) covers hosting models, containers, CI/CD and generic secrets. **`computer-networks`** (draft) covers TCP/IP, DNS and TLS. Teach the platform-specific depth, not those generic intros.

## The runtime constraint (read carefully)

The in-app runner can execute only the following:

- **JavaScript.** The Node validator runs it in `vm.createContext({})`, so only ECMAScript built-ins exist: `JSON`, `Map`, `Set`, `Date`, `RegExp`, `Array`, `Math`, `Number`, `String` and so on.
  - Not available: `URL`, `Request`, `Response`, `Headers`, `fetch`, `crypto`, `TextEncoder`, `atob`/`btoa`, `structuredClone`, `setTimeout`.
  - There is no `await`, no `async`, and no Promises that need resolving.
  - So code exercises must be **pure synchronous functions over plain objects**. Model a request as `{ method, path, query, headers, body }` and a response as `{ status, headers, body }`. Say in the exercise prompt that this models the real `Request`/`Response`.
  - Tests are JS boolean expressions evaluated after the learner's code, e.g. `"route({method:'GET', path:'/users/7'}).status === 200"`.
- **SQL** runs on **SQLite** (`node:sqlite` in the validator, sql.js in the browser).
  - Use `dataset: "school"` or `"shop"` (see `src/data/sql-datasets.js` for the tables), or have the solution and starter create their own tables. Check that the validator accepts that, by running it.
  - Portable features work: CTEs, recursive CTEs, window functions, `ON CONFLICT ... DO UPDATE`, `RETURNING`, partial indexes, `CHECK`.
  - Postgres-only features (jsonb, RLS, roles/GRANT, `EXPLAIN ANALYZE` output, isolation levels, `timestamptz`, GIN, plpgsql) must be taught through `predict`, `debug`, `classify`, `order`, `match` and `reflect` items, never as runnable SQL exercises.
  - When an exercise runs on SQLite, say so in its prompt, and note any dialect difference.
- **Python** runs, but don't use it unless it clearly fits.
- **Firebase security rules, Workers code with bindings, OpenAPI YAML** and the like cannot run in the app. Use `debug` (click the faulty line), `predict`, `classify`, `order`, `match` and `reflect` exercises and questions for these.

## Verification: every technical claim and every code sample

Tools are installed in `/private/tmp/claude-501/s/335189533464/scratchpad/verify` (`node_modules`: `@electric-sql/pglite`, `wrangler` 4.x with workerd, `hono`, `zod`, `firebase-tools` 15.x, `@firebase/rules-unit-testing`, `firebase`).

- Work only in **your own subfolder**: `verify/<course-id>/`.
- Import packages from `../node_modules` or with `NODE_PATH`.
- **Postgres:** run every SQL snippet from your lesson bodies against PGlite, a real PostgreSQL build in WASM.

  ```js
  const { PGlite } = await import("@electric-sql/pglite");
  const db = new PGlite();
  await db.exec(sql);
  ```

  PGlite is single-user and single-connection. It cannot demonstrate concurrent sessions, so mark the concurrency and locking examples as "illustrative, not executed" in your references file. Run `EXPLAIN` on it, but tell learners that plans and costs vary.
- **Workers:** run examples with `npx wrangler dev --port <unique port> --ip 127.0.0.1` as a **background** command, `curl` them, then stop the process by its own PID or task id. Never use `pkill`. Use local mode only, and never `wrangler deploy` or `wrangler login`. Tests may also use `wrangler`'s `unstable_dev` or the Vitest pool if useful.
- **Firebase:** use `npx firebase emulators:exec --only firestore,auth --project demo-<something> "node test.mjs"`.
  - The `demo-` prefix means no real project and no login.
  - Java 21 is at `/opt/homebrew/opt/openjdk@21/bin`; prepend it to `PATH`.
  - Test every security-rules sample with `@firebase/rules-unit-testing`.
  - Never run `firebase login`, `firebase deploy` or create projects.
- **REST:** run handler examples with Node (`node:http` or Hono) and `node:test`. Check that status codes and headers match the RFCs you cite.
- Any snippet you could not run gets an entry under "Not executed" in your references file, with the reason.

## Sources and dated claims

- Use current official documentation, and record each source in `docs/course-production/<course-id>-references.md` with the URL, the date accessed (2026-12-16) and the claim it supports.
  - Cloudflare: developers.cloudflare.com
  - Firebase: firebase.google.com/docs. The Firebase developer-knowledge MCP tools may be available to you through ToolSearch ("firebase developerknowledge"); otherwise web-fetch.
  - PostgreSQL: postgresql.org/docs/current
  - HTTP: the RFCs (RFC 9110 HTTP semantics, RFC 9111 caching, RFC 9457 problem details, RFC 6749/9700 OAuth, RFC 7519 JWT, RFC 8288 links, RFC 6585 for 429)
  - Security: OWASP API Security Top 10 (2023), OWASP cheat sheets
  - Use the `web-fetch` agent type, or WebSearch/WebFetch if you have them.
- Your knowledge may be stale, and today is 2026-12-16. **Fetch before you state** any version number, quota, free-tier limit, price, default, deprecation or "new in vX" fact.
  - Write such facts with "as of December 2026", plus a link to the official limits or pricing page.
  - If you could not fetch it, do not state the number. Write "see the current limits page" and link it.
- Version-dependent behaviour goes in a `:::note` callout. Examples: `compatibility_date` and flags, `wrangler.jsonc` vs `wrangler.toml`, the modular vs namespaced Firebase SDK, `rules_version = '2'`, the minimum Postgres major version for a feature, and Node versions.
- **Paid services:** flag anything that needs a paid plan or a billing account in a `:::warning` callout. Examples: Firebase Blaze for Cloud Functions deploys, some Cloudflare products, managed Postgres hosts. Every essential exercise and the whole capstone must be completable for free, locally, with emulators or a local database. Deploying is optional stretch work.
- Links in `resources` go only to stable official pages.

## Security content

Teach authentication, authorisation, input validation, performance, privacy and data minimisation, deployment concepts and secret management in the way that fits each platform.

- **Secrets:**
  - Workers: `wrangler secret put` and `.dev.vars` (git-ignored).
  - Firebase: the web config is not a secret, while service-account keys are; App Check; and the Functions secrets via Secret Manager.
  - Postgres: roles, least privilege, connection strings in env vars.
  - REST: API keys vs OAuth tokens, hashing stored API keys.
- **Never** put anything that looks like a real credential in content. Use obviously fake values such as `dev-only-change-me`, `example-api-key-123` or `<your-project-id>`. Never use the shapes `sk_live_`, `AIza…`, `ghp_…`, `AKIA…` or PEM private keys. The checker rejects them.

## Question quality (the audit failures to avoid)

- Options are shuffled on screen. `feedback` and `explain` **must never name an option by letter or position** ("A", "option 2", "the first answer", "above").
- **Length cue:** the correct option must not usually be the longest, and not usually the second-longest either.
  - Write options of similar length.
  - Make distractors as specific and reasoned as the key.
  - Vary which length rank the key has.
  - The checker fails a course if any length rank holds more than 40% of keys, or if "always pick length rank k" passes any assessment.
- **Justification cue:** do not give only the key a "because …" clause.
- Every distractor is a real misconception that practitioners hold.
- Prefer scenarios, code reading and debugging. Every assessment mixes types; the course uses at least 5 question types.

## Run before you report

```bash
cd "/Users/epikkenta/Claude code/academy-wt-backend-cloud"
node docs/course-production/check-backend-cloud-course.mjs content/courses/<id>.js
```

It must print `✓` with zero errors. It validates the course as if published, executes every exercise solution and runs the cue checks. Fix the warnings too where reasonable, including lessons under 450 words.

Also check that `node -e 'import("./content/courses/<id>.js")'` loads. An unescaped `` ` `` or `${` inside a body template literal breaks the import, and the catalogue then silently drops the course.

## Ownership (parallel writers)

- You own only `content/courses/<your-id>.js`, `docs/course-production/<your-id>-references.md` and `verify/<your-id>/` in the scratchpad.
- Do **not** edit `content/roster.js`, `content/drafts.js`, `src/data/*`, tests or other courses, and do not run `npm run build:catalog`. The coordinator does those.
- The checker accepts your id before it is in the roster.
- Do not commit, push or deploy.
