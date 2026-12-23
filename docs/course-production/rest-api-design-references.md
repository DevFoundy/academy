# REST API Design and Development (`rest-api-design`): references and verification

All sources accessed **2026-12-16**. The course file is generated from Markdown lessons, verified snippet files and question modules in the scratchpad (`verify/rest-api-design/build/generate.mjs`). Code blocks in lesson bodies are inserted verbatim from the snippet files that the tests import, so the published code is the code that was run.

## Sources

### HTTP standards (rfc-editor.org)

| Source | Claims supported |
|---|---|
| RFC 9110 HTTP Semantics, https://www.rfc-editor.org/rfc/rfc9110.html | §9.2.1 safe methods (GET, HEAD, OPTIONS, TRACE); §9.2.2 idempotent = PUT, DELETE and safe methods, defined by intended effect; §9.2.3 caching defined for GET, HEAD, POST, and most caches only support GET/HEAD; §9.3.3 POST responses cacheable only with explicit freshness and matching Content-Location; §9.3.4 PUT sets the state (a later GET returns an equivalent representation); §9.3.5 DELETE; §8.8.3 weak tags carry the `W/` prefix; §8.8.3.2 strong vs weak comparison; §10.2.2 Location; §10.2.3 Retry-After (defined with 503 and 3xx); §11.6.1 / §15.5.2 401 MUST send WWW-Authenticate; §13.1.1 If-Match uses strong comparison, failure may answer 412; §13.1.2 If-None-Match uses weak comparison, and 304 for GET/HEAD; §13.2.2 precondition evaluation order; §15.3.1 200; §15.3.2 201 with Location identifying the primary resource; §15.3.3 202 "intentionally noncommittal", should describe status and link a status monitor; §15.3.5 204; §15.4.5 304; §15.5.1 400; §15.5.4 403 and the option to answer 404 to hide a resource's existence; §15.5.5 404 ("not willing to disclose that one exists"; 410 preferred when permanent); §15.5.6 405 MUST include Allow; §15.5.10 409; §15.5.13 412; §15.5.14 "413 Content Too Large"; §15.5.16 415; §15.5.21 "422 Unprocessable Content"; §15.6.4 503 MAY send Retry-After |
| RFC 9111 HTTP Caching (June 2022, obsoletes 7234), https://www.rfc-editor.org/rfc/rfc9111.html | Private vs shared caches; §5.2.2.x max-age, s-maxage (overrides for shared caches), no-cache (store but validate before reuse), no-store, private, public, must-revalidate; §3.5 shared caches reuse responses to requests with Authorization only with public, s-maxage or must-revalidate; §4.1 Vary; §4.4 a cache MUST invalidate the target URI after a non-error response to an unsafe method; §4.2.2 heuristic freshness when no explicit expiry |
| RFC 6585 (April 2012), https://www.rfc-editor.org/rfc/rfc6585.html | 428 Precondition Required (purpose: avoid lost updates; MUST NOT be cached); 429 Too Many Requests (SHOULD explain, MAY include Retry-After, MUST NOT be cached); 431 |
| RFC 9457 Problem Details (July 2023, obsoletes 7807), https://www.rfc-editor.org/rfc/rfc9457.html | application/problem+json and +xml; members type, title, status (advisory, must match), detail (help the client, not debugging), instance; absent type = "about:blank" with title = status phrase; extension members and clients MUST ignore unknown ones; security considerations: do not expose implementation details such as stack dumps |
| RFC 7396 JSON Merge Patch (October 2014), https://www.rfc-editor.org/rfc/rfc7396.html | Media type application/merge-patch+json; null removes; arrays replaced wholesale; non-object patch replaces target; cannot set a value to null |
| RFC 6902 JSON Patch (April 2013), https://www.rfc-editor.org/rfc/rfc6902.html | application/json-patch+json; operations add/remove/replace/move/copy/test; `-` appends to an array |
| RFC 5789 PATCH (March 2010), https://www.rfc-editor.org/rfc/rfc5789.html | "PATCH is neither safe nor idempotent"; conditional requests (strong ETag with If-Match) recommended for patches that need a known base |
| RFC 8288 Web Linking (October 2017, obsoletes 5988), https://www.rfc-editor.org/rfc/rfc8288.html | Link header syntax `<uri>; rel="next"` |
| IANA Link Relations registry, https://www.iana.org/assignments/link-relations/link-relations.xhtml | next, prev, first, last, deprecation (RFC 9745) and sunset (RFC 8594) are registered |
| RFC 9745 Deprecation header (Proposed Standard, March 2025), https://www.rfc-editor.org/rfc/rfc9745.html (via /info/rfc9745) | Value is a Structured Field Date `@<unix seconds>`; may be past or future; Sunset must not be earlier than Deprecation; different date formats "for historical reasons"; rel="deprecation" link |
| draft-ietf-httpapi-deprecation-header-02, https://datatracker.ietf.org/doc/html/draft-ietf-httpapi-deprecation-header-02 | Earlier drafts allowed `Deprecation: true` (ABNF `IMF-fixdate / "true"`) |
| RFC 8594 Sunset header (Informational, May 2019), https://www.rfc-editor.org/info/rfc8594 | Value is an HTTP-date; a hint |

### OAuth, OIDC and JWT

| Source | Claims supported |
|---|---|
| RFC 9700 OAuth 2.0 Security BCP (BCP 240, January 2025), https://www.rfc-editor.org/info/rfc9700 | Updates RFC 6749, 6750, 6819; clients should not use the implicit grant; public clients MUST use PKCE (recommended for confidential clients), S256; password grant MUST NOT be used; public-client refresh tokens sender-constrained or rotated; exact redirect URI matching; audience-restricted access tokens and resource servers must reject tokens not meant for them |
| RFC 6749 (October 2012), https://www.rfc-editor.org/info/rfc6749 | OAuth 2.0 framework date; updated by 8252, 8996, 9700 |
| RFC 6750 Bearer tokens, https://www.rfc-editor.org/rfc/rfc6750.html | §2.1 Authorization: Bearer; §3 WWW-Authenticate with error attribute (omitted when no credentials were sent); §3.1 invalid_request 400, invalid_token 401, insufficient_scope 403; §2.3 and §5.3 tokens SHOULD NOT be passed in page URLs |
| RFC 7636 PKCE (September 2015), https://www.rfc-editor.org/info/rfc7636 | plain and S256 methods; S256 required when possible |
| OpenID Connect Core 1.0, https://openid.net/specs/openid-connect-core-1_0.html | OIDC adds an identity layer; the ID token's aud must contain the client's client_id; UserInfo is accessed with the access token |
| RFC 7519 JWT (May 2015), https://www.rfc-editor.org/info/rfc7519 | Registered claims iss, sub, aud, exp, nbf, iat, jti; updated by RFC 8725 |
| RFC 8725 JWT BCP (BCP 225, February 2020), https://www.rfc-editor.org/rfc/rfc8725.html | §2.1 RS256 to HS256 algorithm confusion; §3.1 caller-specified algorithm allow-list; §3.2 "none" only when otherwise protected; §3.8 issuer; §3.9 audience; §3.11 explicit typing |
| RFC 9068 JWT access token profile (October 2021), https://www.rfc-editor.org/info/rfc9068 | Required claims iss, exp, aud, sub, client_id, iat, jti; typ at+jwt (accept at+jwt or application/at+jwt); validation steps: typ, iss, aud, signature with header alg but reject none, exp with skew; invalid_token per RFC 6750 |
| RFC 7662 Token Introspection (October 2015), https://www.rfc-editor.org/info/rfc7662 | Introspection as a revocation-aware alternative |

### OWASP

| Source | Claims supported |
|---|---|
| OWASP API Security Top 10 2023 list, https://api-security.owasp.org/editions/2023/en/0x11-t10/ (owasp.org/API-Security redirects here) | Exact IDs and names API1 to API10:2023; API1 per-function object-level checks; API4 resource consumption; API5 admin/regular boundary |
| API3:2023, https://api-security.owasp.org/editions/2023/en/0xa3-broken-object-property-level-authorization/ | Merges API3:2019 Excessive Data Exposure and API6:2019 Mass Assignment; prevention: restrict writable properties, avoid generic serialisation, minimal responses |
| API6:2023, https://api-security.owasp.org/editions/2023/en/0xa6-unrestricted-access-to-sensitive-business-flows/ | Automation abusing business flows (limited-stock purchase scenario, seat reservation scenario); identify flows and add engineering limits |
| API1, API4, API5, API7 pages on api-security.owasp.org (URLs in the course) | Linked as lesson resources; HTTP 200 checked |
| REST Security Cheat Sheet, https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html | Do not rely exclusively on API keys; 429 for excessive requests; JWT integrity and iss/aud/exp checks; no credentials in URLs; 415 and 413; generic error messages; audit logs |
| Logging Cheat Sheet, https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html | Do not log session IDs, access tokens, passwords, connection strings, keys, sensitive PII, sensitive query values; structured logs against CR/LF injection |
| Secrets Management and User Privacy Protection cheat sheets (URLs in course) | Further reading only; HTTP 200 checked |

### OpenAPI, Node.js, platform and other

| Source | Claims supported |
|---|---|
| https://spec.openapis.org/oas/ | Published versions: 3.2.1, 3.2.0, 3.1.2, 3.1.1, 3.1.0, 3.0.x, 2.0 |
| OAS 3.2.0, https://spec.openapis.org/oas/v3.2.0.html | Published 19 September 2025; `query` operation (QUERY method), `additionalOperations`, `querystring` parameter location; `openapi: 3.2.0` |
| OAS 3.1.1, https://spec.openapis.org/oas/v3.1.1.html | Published 24 October 2024; Schema Object is a superset of JSON Schema Draft 2020-12; path parameters must be required: true |
| Node.js sqlite docs (v26.15.0 docs), https://nodejs.org/api/sqlite.html | Stability 1.2 release candidate (since v25.7.0); no flag since v23.4.0/v22.13.0; `Database` class, `:memory:`, prepare/run/get/all, named parameters |
| Node.js deprecations DEP0210/DEP0211, https://nodejs.org/api/deprecations.html | `DatabaseSync` and `StatementSync` renamed to `Database`/`Statement` in v26.11.0, documentation-only deprecation, aliases kept |
| Node.js crypto, https://nodejs.org/api/crypto.html | createHmac usage; timingSafeEqual anchor (length-mismatch throw verified by running) |
| Node.js test runner, https://nodejs.org/api/test.html | Linked resource |
| Kubernetes probes, https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/ | Liveness failure restarts the container; readiness failure removes the Pod from Service endpoints; startup gates the others |
| Fielding dissertation ch. 5 (2000), https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm | The six constraints and four uniform-interface constraints |
| draft-ietf-httpapi-idempotency-key-header, https://datatracker.ietf.org/doc/draft-ietf-httpapi-idempotency-key-header/ | **Internet-Draft**, revision -09, 21 November 2026, WG document, not an RFC; value is an SF String (example `Idempotency-Key: "8e03…"`); 400 missing key, 409 concurrent, 422 reused with different payload (needs fingerprints), replay completed result; §4 Implementation Status lists Stripe, Adyen, Dwolla, Interledger, WorldPay, Yandex, http4s, Finastra and Datatrans (fetched from the -09 HTML) |
| draft-ietf-httpapi-ratelimit-headers, https://datatracker.ietf.org/doc/draft-ietf-httpapi-ratelimit-headers/ | **Internet-Draft**, revision -12, 20 November 2026, not an RFC; RateLimit-Policy (q, qu, w, pk) and RateLimit (a, w, pk, c) examples used in the lesson |
| MDN HTTP caching, Zod docs | Further-reading links only; HTTP 200 checked |
| EDPB, "Respect individuals' rights", https://www.edpb.europa.eu/sme-data-protection-guide/respect-individuals-rights_en | Lesson 19: GDPR gives rights of access and erasure; erasure can be refused only in limited cases such as legal obligations (the employer HR-records example). The lesson gives no deadlines and no legal advice. EUR-Lex returned empty pages to the fetch tool, and the ICO returned 403 |

All 35 resource URLs in the course returned HTTP 200 on 2026-12-16; the RFC 9110 `#name-*` and Node crypto anchors exist.

## Verified examples

Environment: Node.js v26.12.1, macOS; `hono` 5.0.3 (installed but unused), `zod` 4.6.7, `yaml`, `ajv` (Ajv2020) from `verify/node_modules`; `jose` 6.3.1 and `@readme/openapi-parser` 12.0.0 installed in `verify/rest-api-design/node_modules`; `@electric-sql/pglite` for two PostgreSQL cross-checks.

Command: `node --test --test-concurrency=1 test/ snippets/events.test.mjs` in `verify/rest-api-design/`: **42 tests, 42 pass**. Every server ran in-process on 127.0.0.1 ports 8830 to 8839 and was closed in `after()`. No listeners remained afterwards (`lsof` check).

| Lesson | Snippet | What was tested against a real server or real data |
|---|---|---|
| 2 | merge-patch.mjs | RFC 7396 cases: replace, add, null removes, arrays replaced, nested merge, non-object patch, no mutation |
| 4, 20 | events-status.mjs, events.test.mjs | 201 + Location, 200, 415 problem+json, 400 bad JSON, 422, 413, 405 + Allow, 404, 204 twice with empty body; the lesson's own node:test file run as published |
| 5 | openapi.yaml | Parsed with `yaml`; validated as OpenAPI 3.1 with @readme/openapi-parser; an apiKey scheme with `in: body` is rejected |
| 6 | booking-validation.mjs | Mass-assignment body gives 422 with `unrecognized_keys` [status, priceCents] and pointer ""; type and range errors give pointers /eventId, /seats; the JSON output shown in the lesson is this response; `z.object` strips unknown keys (checked) |
| 7 | http-helpers.mjs | Used by every server test; a thrown SQLITE-looking error gives a bare 500 and reaches the log only |
| 8 | deprecation.mjs | `Deprecation: @1796083200` (= 2026-12-01T00:00:00Z), `Sunset: Wed, 30 Jun 2027 23:59:59 GMT`, rel="deprecation" Link, sunset not before deprecation |
| 10 | verify-token.mjs | jose-signed tokens: valid accepted; missing header gives 401 with challenge and no error attribute; wrong aud, wrong iss, expired, typ JWT, wrong key, HS512 and alg none all give 401 `error="invalid_token"` |
| 11 | bookings-authz.mjs | node:sqlite: own booking 200; another user's booking 404 with a body identical to a missing one; member DELETE admin route 403 (row kept), admin 204 |
| 12 | api-keys.mjs | Stored value is a 64-hex hash, not the key; lookup OK; tampered, malformed (`example-api-key-123`) and revoked keys rejected; redactHeaders |
| 13 | list-events.mjs | 25 events walked in pages of 7 via Link headers, with an insert mid-walk: each original row once, in order, 4 pages; unknown city 400; bad cursor 400; limit -5 clamps to 1, limit 1000 to 100. Also checked: SQLite treats a negative LIMIT as no limit; row-value comparison works in SQLite and in PostgreSQL (PGlite) |
| 14 | idempotency.mjs | Replay gives an identical 201 and Location with one row; per-user scoping; missing key 400; changed body 422; concurrent duplicate 409 while the first is held mid-operation; a failed operation releases the key. `INSERT … ON CONFLICT DO NOTHING` without a target was checked in SQLite and in PostgreSQL (PGlite) |
| 15 | event-concurrency.mjs | GET ETag "v1"; PATCH without If-Match 428; with "v1" 200 and ETag "v2"; stale "v1" 412; weak W/"v2" 412; list match 200; `*` passes the precondition, then 422 on invalid capacity; PUT 405; final state has no lost update |
| 16 | exports-async.mjs, webhooks.mjs | 202 + Location to a UUID status resource, Retry-After while pending, result link after completion; webhook valid once; replay, changed id, stale timestamp, tampered body, wrong secret, short signature (no throw) and garbage header all rejected |
| 17 | conditional-get.mjs | 200 with ETag, `public, max-age=60` and Vary; 304 with empty body on a match and on a weak match; 200 and a new tag after change |
| 18 | rate-limit.mjs | Fake clock: burst of 3, then 429 + Retry-After 2 + problem+json; independent keys; refill; capped at capacity. The N+1 JOIN query in the lesson was run on SQLite |
| 19 | request-log.mjs | Route template, rounded ms, stable 16-hex pseudonym, no raw identifier in output |
| 20 | contract.mjs, config.mjs, lifecycle.mjs | 201 and 422 match the contract; a missing Location, a wrong enum value and an undocumented 415 are each caught; config fails fast on a bad PORT or a missing production JWT_SECRET; /healthz and /readyz 200; during shutdown /readyz 503, the in-flight request completes 200, the server stops listening and the DB is closed |

In-app exercises: all 12 code-exercise solutions pass their tests in the validator's `vm` context (`check-backend-cloud-course.mjs` runs them), and no starter passes.

## Not executed (illustrative)

| Lesson | Snippet | Reason |
|---|---|---|
| 1 | RPC vs resource-oriented comparison (`text`) | A conceptual comparison table, not code |
| 3 | `routes` array with outcome comments | Describes the exercise; the behaviour is executed by the exercise's tests |
| 6 | Express-style "vulnerable" `app.post` handler | A deliberately insecure anti-pattern in a framework the course does not install; the fix is the executed validator |
| 6, 14 | Short handler usage fragments (`parseCreateBooking(...)`, `withIdempotency(...)` call) | Fragments that reference app functions (`createBooking`, `insertBooking`); the same calls are executed inside the test servers in `m2-contracts.test.mjs` and `m4-collections.test.mjs` |
| 7 | event-full Problem Details JSON | An example document; the same shape is produced by the `toProblem` exercise solution, which runs in the validator |
| 10 | Decoded JWT header and payload JSON | Illustrative claims; real tokens with these claims were signed and verified in `m3-auth.test.mjs` |
| 11 | "Vulnerable" query without an owner check | An anti-pattern; the fixed version is executed |
| 13 | `Link:` header line | The header format was produced and parsed in the pagination test; this cursor value is illustrative |
| 14, 15, 16 | HTTP exchange transcripts (`text`) | Summaries of flows that the tests executed |
| 15 | The `UPDATE … WHERE id = ? AND version = ?` statement | Shown separately for discussion; it is the statement inside the executed `event-concurrency.mjs` |
| 9, 10 | OAuth flows (authorization code + PKCE, client credentials, introspection, JWKS rotation) | Need an authorization server; described from RFC 9700, 7636, 9068 and 7662, not run |
| 18 | `RateLimit` / `RateLimit-Policy` header examples | Taken from draft -12; no server in the course emits them |
| All | Concurrency across processes or instances | Idempotency and ETag races were simulated in one process (a held operation, then a duplicate request); multi-instance races were not run |
| Capstone | The learner's full project | Not authored as code; the requirements reuse the executed snippets |

## Notes and open items

- OpenAPI: the course writes 3.1.1 documents and states that 3.2 is the newest line (3.2.0 published 19 September 2025, 3.2.1 listed). The claim that 3.2 tool support "varies" is a hedge, not a measured survey.
- The `node:sqlite` note (Database vs DatabaseSync, Node 26.11+, stability 1.2) should be rechecked when the course is reviewed, because the module is still evolving.
- Drafts are labelled with their revision and date: Idempotency-Key -09 (21 Nov 2026) and RateLimit headers -12 (20 Nov 2026).
- The 400-vs-422 split is presented as a convention, consistent with RFC 9110 §15.5.21, not as a rule.
- Version-specific library APIs (Zod 4 `z.strictObject`/`z.int()`, jose 6 `jwtVerify` options) are flagged in `:::note` callouts with the versions that were run. Lesson 20 no longer claims API availability in older Node.js lines, because that was not fetched.
- Distractors were revised after review so that each one is a misconception practitioners actually hold, rather than a strawman.
- No credential-shaped strings: fake values are `dev-only-change-me` and `example-api-key-123`. The issued-key format `bk_<8 hex>_<43 base64url>` never appears with a real value.
