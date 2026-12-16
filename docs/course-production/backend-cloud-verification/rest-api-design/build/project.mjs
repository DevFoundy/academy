export default {
  title: "Event-booking REST API",
  brief: `Build the booking API for a small venue network. Organisers publish events with a capacity; members book seats; nobody may read or change another member's bookings; and partner systems retry requests over unreliable networks.

You will deliver a Node.js service (use \`node:http\` or Hono) backed by \`node:sqlite\`, with an OpenAPI 3.1 contract, and a \`node:test\` suite that starts the server on a local port and exercises every requirement through real HTTP. Everything runs locally and free: no cloud account, no paid service. Use obviously fake development secrets such as \`dev-only-change-me\`, read from environment variables.

Suggested resources: \`/events\` (public list with cursor pagination and a city filter), \`/events/{eventId}\` (read; organisers update with ETag concurrency), \`/bookings\` (create with an Idempotency-Key; list the caller's own bookings), \`/bookings/{bookingId}\` (read the caller's own booking) and \`/bookings/{bookingId}/cancellation\`. Authenticate with API keys stored as hashes, or with locally signed JWT access tokens. Reuse and extend the code from the lessons, but make the whole thing your own and keep it consistent.`,
  requirements: [
    "An OpenAPI 3.1 document describes every operation, request and response schema (including error responses as application/problem+json) and the security scheme, and it validates with an OpenAPI validator",
    "Request bodies are parsed with strict schemas: unknown fields get 422 with field pointers, malformed JSON gets 400, unsupported media types get 415, and oversized bodies get 413",
    "Every error response is RFC 9457 Problem Details; unexpected errors return a generic 500 with no stack trace, and the details are logged server-side",
    "Requests are authenticated with hashed API keys or verified JWT access tokens (pinned algorithm, issuer, audience and expiry checked); missing or invalid credentials get 401 with WWW-Authenticate",
    "Object-level authorization: members can only read and cancel their own bookings, and another member's booking returns the same 404 as a missing one; organiser-only functions return 403 to members",
    "GET /events uses keyset cursor pagination over a unique sort key, with clamped limits, an allow-listed filter and a Link rel=\"next\" header",
    "POST /bookings requires an Idempotency-Key: retries replay the original 201, a reused key with a different body gets 422, and concurrent duplicates never double-book; seat capacity is never exceeded",
    "Event updates require If-Match: missing gets 428, stale gets 412, and the write is a compare-and-set on a version column",
    "A per-key token-bucket rate limit returns 429 with Retry-After and a Problem Details body",
    "Public event reads send Cache-Control and an ETag, and honour If-None-Match with 304; per-user responses are private",
    "/healthz and /readyz endpoints exist, configuration comes from environment variables, SIGTERM triggers a graceful shutdown, and logs are structured with credentials redacted",
  ],
  milestones: [
    {
      id: "contract-and-skeleton",
      title: "Contract and skeleton",
      description: "Write the OpenAPI document first, then a server with shared helpers for JSON parsing and Problem Details, and a SQLite schema.",
      checks: [
        "The OpenAPI document validates as 3.1 with zero errors",
        "POST /events with text/plain returns 415 application/problem+json in a node:test test",
        "An exception thrown in a handler returns a 500 body with only type, title and status",
      ],
    },
    {
      id: "validation-and-auth",
      title: "Validation, authentication and authorization",
      description: "Add strict request schemas, credential checks and object- and function-level authorization.",
      checks: [
        "A booking request containing \"status\": \"confirmed\" is rejected with 422 and a pointer to the field",
        "A request without credentials gets 401 with a WWW-Authenticate header",
        "A two-user test shows that user A reading user B's booking gets exactly the same 404 as a missing booking",
        "A member calling an organiser-only endpoint gets 403",
      ],
    },
    {
      id: "collections-and-reliability",
      title: "Pagination, idempotency and concurrency",
      description: "Make the event list, booking creation and event updates correct under retries and concurrent edits.",
      checks: [
        "A test walks every event by following Link headers and sees each exactly once, even when an event is inserted mid-walk",
        "Sending the same booking twice with one Idempotency-Key creates one booking and returns identical 201 responses",
        "Two updates with the same stale ETag: the first returns 200 and the second returns 412",
        "Booking more seats than remain returns 409 with a custom problem type",
      ],
    },
    {
      id: "performance-and-operations",
      title: "Caching, rate limiting and operations",
      description: "Add caching headers, rate limits, health and readiness endpoints, structured redacted logs and graceful shutdown.",
      checks: [
        "Repeating GET /events/{id} with the returned ETag gets 304 with no body",
        "Exceeding the rate limit returns 429 with Retry-After, and another key is unaffected",
        "During shutdown, /readyz returns 503 while an in-flight request still completes",
        "No log line contains an Authorization header value or an API key",
      ],
    },
  ],
  testCases: [
    { name: "Mass assignment is rejected", steps: "POST /bookings with a valid key, an Idempotency-Key and body {\"eventId\": \"1\", \"seats\": 2, \"priceCents\": 0}.", expected: "422 application/problem+json with an errors entry naming priceCents; no booking row is created." },
    { name: "BOLA is prevented", steps: "Create a booking as user A. As user B, GET /bookings/{id} for it, then GET /bookings/999999.", expected: "Both responses are 404 with identical bodies." },
    { name: "Idempotent retry", steps: "POST /bookings twice with the same Idempotency-Key and body, then once more with the same key and seats changed.", expected: "Identical 201 responses with the same Location, one booking in the database, then 422 for the changed body." },
    { name: "Lost update prevented", steps: "GET /events/1 and note the ETag. PATCH twice with that If-Match value, then PATCH without If-Match.", expected: "200 with a new ETag, then 412, then 428." },
    { name: "Pagination is stable", steps: "Seed 25 events, page with limit=7 by following Link rel=\"next\", inserting an earlier event after the first page.", expected: "Four pages, 25 distinct original events in sort order, no duplicates." },
    { name: "Rate limit", steps: "Send requests with one key faster than its refill rate until rejected, then one request with a second key.", expected: "429 with Retry-After and a Problem Details body for the first key; 200 for the second key." },
  ],
  rubric: [
    {
      criterion: "Contract and HTTP semantics",
      levels: {
        excellent: "OpenAPI document validates, documents every status code the server can return, and contract tests check real responses against it; methods and status codes match RFC 9110 throughout.",
        proficient: "OpenAPI document validates and covers the main operations and errors; status codes are mostly precise.",
        developing: "Contract is missing or out of date; errors use generic 400/500 or 200 with error bodies.",
      },
    },
    {
      criterion: "Validation and errors",
      levels: {
        excellent: "Strict schemas on every write, explicit output fields, size and media-type limits, consistent Problem Details with custom types where clients need them, and nothing internal leaks.",
        proficient: "Strict schemas and Problem Details on most endpoints; minor inconsistencies.",
        developing: "Raw bodies reach the database, or error formats vary by endpoint.",
      },
    },
    {
      criterion: "Authentication and authorization",
      levels: {
        excellent: "Credentials verified correctly (hashed keys or fully validated JWTs); object-level checks inside queries; function-level checks deny by default; two-user tests prove both.",
        proficient: "Credentials and object-level checks are correct; some authorization tests are missing.",
        developing: "Authorization relies on the UI or on unguessable IDs; tokens are decoded but not fully validated.",
      },
    },
    {
      criterion: "Reliability under retries and concurrency",
      levels: {
        excellent: "Keyset pagination, atomic idempotency claims with fingerprints, compare-and-set updates and capacity checks are all proven by tests, including concurrent duplicates.",
        proficient: "Pagination, idempotency and ETags work in sequential tests; concurrency cases are untested.",
        developing: "Offset pagination, check-then-insert idempotency or last-write-wins updates.",
      },
    },
    {
      criterion: "Operations, performance and privacy",
      levels: {
        excellent: "Correct caching headers and 304s, per-key rate limits, health and readiness, graceful shutdown, environment config that fails fast, and redacted, pseudonymised structured logs.",
        proficient: "Most operational features present; logging is redacted but not pseudonymised.",
        developing: "No rate limits or health checks; credentials or personal data appear in logs.",
      },
    },
  ],
  estimatedMinutes: 780,
  stretch: [
    "Generate request validators from the OpenAPI schemas so contract and runtime cannot disagree",
    "Add a webhook for booking.confirmed, signed with HMAC, with a receiver that rejects stale and replayed deliveries",
    "Add an export endpoint that returns 202 and a status resource",
    "Send Deprecation, Sunset and Link headers on a deliberately deprecated v1 endpoint",
    "Emit the draft RateLimit and RateLimit-Policy headers, and document which draft revision you follow",
  ],
};
