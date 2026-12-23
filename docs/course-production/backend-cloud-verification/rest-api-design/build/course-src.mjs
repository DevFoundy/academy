import m1 from "./m1.mjs";
import m2 from "./m2.mjs";
import m3 from "./m3.mjs";
import m4 from "./m4.mjs";
import m5 from "./m5.mjs";
import final from "./final.mjs";
import project from "./project.mjs";

export default {
  id: "rest-api-design",
  version: 1,
  status: "draft",
  title: "REST API Design and Development",
  subtitle: "Design HTTP API contracts that are safe, evolvable and fast",
  summary: "Go beyond HTTP basics: design resource models and contracts with OpenAPI 3.1, validate at the boundary, return Problem Details, secure APIs against BOLA and token pitfalls, and build reliable pagination, retries, concurrency, caching and rate limiting in Node.js.",
  description: `This course is for developers who already know what an HTTP request is and want to design APIs that other teams can rely on for years. It focuses on the *contract* you offer and on the production concerns behind it: method semantics, status codes, validation, error formats, versioning, authentication, authorization, pagination, safe retries, concurrency control, caching, rate limiting, privacy and operations.

Every claim is grounded in the current standards: RFC 9110 and RFC 9111 for HTTP semantics and caching, RFC 9457 for Problem Details, RFC 9700 for OAuth 2.0 security, the OWASP API Security Top 10 (2023) and OpenAPI 3.1. Where something is still an IETF Internet-Draft, such as the Idempotency-Key and RateLimit header fields, the course says so and dates it.

Each lesson includes server code that was run with Node.js, \`node:test\` and \`node:sqlite\`, plus an exercise. Most exercises are small, pure JavaScript functions that model requests and responses as plain objects (a router, a validator, a JWT claim checker, an authorization rule, a cursor pager, an idempotency store, a precondition evaluator and a token bucket), because the in-app runner has no network.

The capstone is an event-booking API in Node.js with an OpenAPI 3.1 contract, schema validation, Problem Details errors, object-level authorization, cursor pagination, idempotent bookings, ETag concurrency, rate limiting and a test suite. It runs entirely free and locally.`,
  school: "programming",
  track: "Backend & Cloud",
  level: "intermediate",
  audience: "Developers who can write JavaScript and know HTTP basics, and want to design and build production-quality REST APIs.",
  updated: "2026-12",
  tags: ["rest", "api design", "http", "openapi", "problem details", "oauth", "jwt", "owasp api security", "pagination", "idempotency", "etag", "caching", "rate limiting", "node.js"],
  skills: [
    "Model resources and choose methods and status codes according to RFC 9110",
    "Write OpenAPI 3.1 contracts and validate requests at the boundary",
    "Return consistent RFC 9457 Problem Details errors",
    "Validate JWT access tokens and enforce object- and function-level authorization",
    "Implement cursor pagination, idempotency keys and ETag concurrency control",
    "Apply HTTP caching, rate limiting and privacy-conscious logging",
    "Test APIs with node:test and contract tests, and run them with health checks and graceful shutdown",
  ],
  objectives: [
    "Design resource-oriented APIs whose methods and status codes mean what RFC 9110 says they mean",
    "Write and evolve an OpenAPI 3.1 contract without breaking existing clients, and announce deprecations in-band",
    "Validate untrusted input strictly and report errors as Problem Details without leaking internals",
    "Choose suitable credentials, validate access tokens correctly, and prevent BOLA, BFLA and mass assignment",
    "Make collections, retries, concurrent edits, long-running work and webhooks reliable",
    "Use caching, rate limits and request-cost bounds to keep an API fast and available",
    "Test, configure and operate an API safely, including privacy-aware logging and graceful shutdown",
  ],
  prerequisites: {
    courses: ["javascript-fundamentals"],
    knowledge: [
      "Comfortable writing JavaScript functions, objects and async/await",
      "Basic HTTP: requests, responses, methods, headers and JSON bodies",
      "Helpful: basic SQL (see Databases and SQL) and security basics (see Cybersecurity Fundamentals)",
    ],
  },
  resources: [
    { title: "RFC 9110: HTTP Semantics", url: "https://www.rfc-editor.org/rfc/rfc9110.html", note: "Methods, status codes, conditional requests" },
    { title: "RFC 9111: HTTP Caching", url: "https://www.rfc-editor.org/rfc/rfc9111.html", note: "Cache-Control, Vary and shared caches" },
    { title: "RFC 9457: Problem Details for HTTP APIs", url: "https://www.rfc-editor.org/rfc/rfc9457.html", note: "The standard error format" },
    { title: "OWASP API Security Top 10 (2023)", url: "https://api-security.owasp.org/editions/2023/en/0x11-t10/", note: "The ten most critical API security risks" },
    { title: "OpenAPI Specification", url: "https://spec.openapis.org/oas/", note: "All published versions of the OpenAPI Specification" },
    { title: "RFC 9700: Best Current Practice for OAuth 2.0 Security", url: "https://www.rfc-editor.org/rfc/rfc9700.html", note: "Current OAuth 2.0 security requirements" },
  ],
  glossary: [
    { term: "Resource", definition: "Anything a client can name, read or change, identified by a URI." },
    { term: "Representation", definition: "A document, such as JSON, that describes a resource's state at a point in time." },
    { term: "Safe method", definition: "A method whose semantics are essentially read-only: GET, HEAD, OPTIONS, TRACE." },
    { term: "Idempotent method", definition: "A method whose intended effect is the same whether sent once or many times: PUT, DELETE and the safe methods." },
    { term: "JSON Merge Patch", definition: "RFC 7396 format for partial updates: members replace, null removes, arrays are replaced whole." },
    { term: "OpenAPI", definition: "A vendor-neutral format for describing HTTP APIs in YAML or JSON." },
    { term: "Problem Details", definition: "RFC 9457 error format with type, title, status, detail and instance members, served as application/problem+json." },
    { term: "Mass assignment", definition: "Copying client-supplied fields into a model without an allow-list." },
    { term: "BOLA", definition: "Broken Object Level Authorization (OWASP API1:2023): missing per-object access checks." },
    { term: "BFLA", definition: "Broken Function Level Authorization (OWASP API5:2023): missing checks on privileged functions." },
    { term: "Access token", definition: "A credential issued by an authorization server that lets a client call a specific API with limited scopes." },
    { term: "PKCE", definition: "Proof Key for Code Exchange (RFC 7636), required for public OAuth clients by RFC 9700." },
    { term: "JWT", definition: "JSON Web Token (RFC 7519): a signed, compact set of claims." },
    { term: "Keyset pagination", definition: "Paging by the last-seen sort key instead of an offset." },
    { term: "Idempotency key", definition: "A client-chosen identifier that lets a server recognise retries of one logical operation." },
    { term: "ETag", definition: "An opaque validator that changes whenever a representation changes." },
    { term: "Conditional request", definition: "A request with a precondition header such as If-Match or If-None-Match." },
    { term: "Webhook", definition: "An HTTP request your API sends to a client-registered URL when an event occurs." },
    { term: "Token bucket", definition: "A rate-limiting algorithm that allows bursts up to a capacity while enforcing an average refill rate." },
    { term: "Internet-Draft", definition: "A work-in-progress IETF document; not a standard, and subject to change." },
  ],
  modules: [m1, m2, m3, m4, m5],
  project,
  final,
};
