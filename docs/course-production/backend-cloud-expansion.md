# Backend & Cloud expansion: completion report

Branch `courses/backend-cloud-expansion` (cut from origin/main 79f17d5), dated 2026-12-16. All four courses are **`status: "draft"`**: they appear in the catalogue as "In development" with module and lesson titles visible, but lessons cannot be opened until a reviewer flips them to `"published"`.

## Courses

| id | Course | School | Prerequisite | Modules | Lessons | Questions | Exercises | Est. hours | Capstone |
|---|---|---|---|---|---|---|---|---|---|
| `cloudflare-workers-edge` | Cloudflare Workers and Edge Computing | cs | javascript-fundamentals | 5 | 20 | 90 | 20 | 18.5 | Edge link shortener (D1 + KV, hashed admin token, rate limiting, cron purge, tests) under `wrangler dev` |
| `firebase-app-development` | Firebase Application Development | programming | javascript-fundamentals | 5 | 19 | 87 | 19 | 18.5 | Team task board (custom-claim roles, validated rules, Functions trigger) on the Emulator Suite |
| `postgresql-engineering` | PostgreSQL and Relational Database Engineering | cs | databases-sql | 5 | 19 | 87 | 19 | 17.5 | Multi-tenant booking DB (exclusion constraint, migrations, roles, RLS, EXPLAIN-backed workload, backup runbook) |
| `rest-api-design` | REST API Design and Development | programming | javascript-fundamentals | 5 | 20 | 89 | 20 | 20 | Event-booking API (OpenAPI 3.1, validation, Problem Details, JWT/API keys, object-level authz, cursor pagination, idempotency, ETags, rate limiting, node:test) |
| **Total** | | | | **20** | **78** | **353** | **78** | | |

Track: `Backend & Cloud`. No DFA codes were assigned, because codes come from the owner's catalogue.

Every lesson has stated objectives, a 450–900-word body with code, an exercise, 2–3 knowledge checks and takeaways. Each module has a 6–8-question assessment, and each course has a 12–15-question final, a glossary and a capstone. The capstone comes with requirements, milestones, test cases and a rubric. Every essential exercise and every capstone is completable free and locally. Deployment is optional stretch work, and paid features are flagged in `:::warning` callouts.

## Overlap decisions

- **`databases-sql`** (published) already covers the SQL basics. The PostgreSQL course requires it, links to it, and teaches PostgreSQL-specific engineering instead: types, jsonb, migrations, EXPLAIN, index types, MVCC and isolation, RLS, backups and pooling.
- **`cybersecurity-fundamentals`** (published) already covers general security. The auth and secrets lessons link to it and apply the ideas to each platform rather than re-teach them.
- **`backend-apis`** (draft, unwritten) is a planned introduction to HTTP, REST, auth and testing. `rest-api-design` was scoped as the design-and-production-depth course and assumes basic HTTP. **Decision (owner, 2026-12-17): keep both.** `backend-apis` stays the planned introduction; `rest-api-design` is the follow-on depth course. When `backend-apis` is written, avoid duplicating `rest-api-design` lessons and consider adding `backend-apis` as an optional prerequisite once it is published.
- **`cloud-deployment`** and **`computer-networks`** (drafts): the Workers and Firebase courses teach only platform-specific deployment and leave generic hosting, CI/CD and TCP/IP to those courses.

## Verification

- `node docs/course-production/check-backend-cloud-course.mjs <course>` passes all four courses with zero errors and zero warnings. It checks:
  - the published-level schema
  - 15–25 lessons, each at least 450 words
  - that every exercise solution executes
  - that options are never named by letter or position
  - that no length rank holds more than 40% of answer keys
  - that always picking the same length rank never passes an assessment
  - that there are no secret-shaped strings
- `npm run check` (catalogue `--check`, content validation and unit tests) gives **106/106 pass** with the courses as drafts, and **106/106 pass** with all four temporarily set to `published`. They were then restored to draft and the catalogue regenerated.
- Examples were run on real tooling. The scripts are kept in `backend-cloud-verification/<course-id>/`; secrets files such as `.dev.vars` and `.secret.local`, which held fake values, were excluded.

| Course | What was executed |
|---|---|
| Cloudflare | Wrangler 4.174 / workerd local: fetch lifecycle, vars and secrets, problem responses, D1 bind/batch rollback, KV, R2, Durable Objects (SQLite, RPC), Web Crypto JWT verification (valid, expired, wrong key, `alg: none`), the rate-limit binding returning 429, Cache API MISS→HIT, queues, cron. Capstone reference: 4 unit and 4 integration tests pass. |
| Firebase | firebase-tools 15.40 emulators (`demo-` project, no login): 36/36 rules tests, 26/26 client/Admin SDK tests (auth, claims, callables, triggers, `defineSecret`, Storage, `recursiveDelete`), and 17/17 faulty and fixed rules debug items. |
| PostgreSQL | PGlite (PostgreSQL 19.0): 228 statements from the lesson bodies, with 0 unexpected errors (7 intended failures did fail). Version-specific claims were spot-checked. |
| REST | Node 26 `node:http` + `node:sqlite`: 42/42 `node:test` cases covering every server example. OpenAPI documents were validated, and row-value pagination was also checked on PGlite. |

In the REST course, lesson code is generated from the same snippet files the tests import, so the published code is the code that ran; the other courses were built from source fragments kept alongside their verification scripts.

## Sources

Per-course reference files list each source with its URL, the date accessed (2026-12-16) and the claim it supports, together with "Verified examples" and "Not executed" sections:

- `cloudflare-workers-edge-references.md`: 53 unique URLs (developers.cloudflare.com, RFCs)
- `firebase-app-development-references.md`: 37 unique URLs (firebase.google.com, Google Cloud docs)
- `postgresql-engineering-references.md`: 69 unique URLs (postgresql.org docs and release notes, PgBouncer)
- `rest-api-design-references.md`: 38 unique URLs (RFC Editor/IETF, OWASP API Top 10 2023, OpenAPI spec, MDN)

## Outstanding concerns (for the reviewer)

1. **Not executed.** These items are illustrative and labelled as such:
   - multi-session Postgres concurrency, locking and deadlock timelines (PGlite has a single connection)
   - shell operations: pg_dump, PITR, replication, PgBouncer
   - Wrangler deploy, rollback and jurisdiction commands
   - OAuth flows
   - Firestore composite-index enforcement (the emulator ignores indexes)
   - anything that depends on billing
2. **Conflicting Firebase sources on Storage.** The Storage FAQ says Cloud Storage for Firebase has required Blaze since 2026-02-03, while the pricing page still lists a no-cost quota. The course follows the dated FAQ. Re-check before publishing.
3. **Firebase Extensions** are announced to shut down on 2027-03-31. The course teaches a hand-written user-data deletion routine and mentions the extension only with that date.
4. **Cloudflare testing package.** The docs now point to `@cloudflare/vitest-plugin`, replacing `vitest-pool-workers`. The config shown comes from the docs but was not run. Which plans include the rate-limiting binding is not stated in the docs, so the course tells learners to check.
5. **Fast-moving facts dated "as of December 2026".** These need a re-check at review time:
   - Workers limits and pricing
   - PostgreSQL supported majors (15–19)
   - OpenAPI 3.2 (the course writes 3.1.1 documents)
   - Idempotency-Key and RateLimit headers, which are still IETF drafts
   - the `node:sqlite` `Database` class, named `DatabaseSync` before Node 26.11
6. **Auth emulator error codes differ from production.** The emulator returns `auth/wrong-password`, while production returns `auth/invalid-credential` when enumeration protection is on. The lesson tells learners not to branch on the specific code.
7. **SQL exercises ran under `node:sqlite`** in the validator, not under the browser's sql.js build. They use only portable SQL, but a browser pass is recommended.
8. **Review status.** All review so far is AI self-review; no human subject-matter review has happened. Publishing requires changing `status` to `"published"` in each course file, running `npm run build:catalog`, then `npm run check`.
