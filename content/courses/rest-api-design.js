export default {
  id: "rest-api-design",
  version: 1,
  status: "published",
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
  tags: [
    "rest",
    "api design",
    "http",
    "openapi",
    "problem details",
    "oauth",
    "jwt",
    "owasp api security",
    "pagination",
    "idempotency",
    "etag",
    "caching",
    "rate limiting",
    "node.js",
  ],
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
    {
      title: "RFC 9110: HTTP Semantics",
      url: "https://www.rfc-editor.org/rfc/rfc9110.html",
      note: "Methods, status codes, conditional requests",
    },
    {
      title: "RFC 9111: HTTP Caching",
      url: "https://www.rfc-editor.org/rfc/rfc9111.html",
      note: "Cache-Control, Vary and shared caches",
    },
    {
      title: "RFC 9457: Problem Details for HTTP APIs",
      url: "https://www.rfc-editor.org/rfc/rfc9457.html",
      note: "The standard error format",
    },
    {
      title: "OWASP API Security Top 10 (2023)",
      url: "https://api-security.owasp.org/editions/2023/en/0x11-t10/",
      note: "The ten most critical API security risks",
    },
    {
      title: "OpenAPI Specification",
      url: "https://spec.openapis.org/oas/",
      note: "All published versions of the OpenAPI Specification",
    },
    {
      title: "RFC 9700: Best Current Practice for OAuth 2.0 Security",
      url: "https://www.rfc-editor.org/rfc/rfc9700.html",
      note: "Current OAuth 2.0 security requirements",
    },
  ],
  glossary: [
    {
      term: "Resource",
      definition: "Anything a client can name, read or change, identified by a URI.",
    },
    {
      term: "Representation",
      definition: "A document, such as JSON, that describes a resource's state at a point in time.",
    },
    {
      term: "Safe method",
      definition: "A method whose semantics are essentially read-only: GET, HEAD, OPTIONS and TRACE in RFC 9110, and QUERY in RFC 10008.",
    },
    {
      term: "Idempotent method",
      definition: "A method whose intended effect is the same whether sent once or many times: PUT, DELETE and the safe methods.",
    },
    {
      term: "QUERY method",
      definition: "RFC 10008 (June 2026): a safe, idempotent and cacheable method that carries the query in the request body.",
    },
    {
      term: "JSON Merge Patch",
      definition: "RFC 7396 format for partial updates: members replace, null removes, arrays are replaced whole.",
    },
    {
      term: "OpenAPI",
      definition: "A vendor-neutral format for describing HTTP APIs in YAML or JSON.",
    },
    {
      term: "Problem Details",
      definition: "RFC 9457 error format with type, title, status, detail and instance members, served as application/problem+json.",
    },
    {
      term: "Mass assignment",
      definition: "Copying client-supplied fields into a model without an allow-list.",
    },
    {
      term: "BOLA",
      definition: "Broken Object Level Authorization (OWASP API1:2023): missing per-object access checks.",
    },
    {
      term: "BFLA",
      definition: "Broken Function Level Authorization (OWASP API5:2023): missing checks on privileged functions.",
    },
    {
      term: "Access token",
      definition: "A credential issued by an authorization server that lets a client call a specific API with limited scopes.",
    },
    {
      term: "PKCE",
      definition: "Proof Key for Code Exchange (RFC 7636), required for public OAuth clients by RFC 9700.",
    },
    {
      term: "JWT",
      definition: "JSON Web Token (RFC 7519): a signed, compact set of claims.",
    },
    {
      term: "Keyset pagination",
      definition: "Paging by the last-seen sort key instead of an offset.",
    },
    {
      term: "Idempotency key",
      definition: "A client-chosen identifier that lets a server recognise retries of one logical operation.",
    },
    {
      term: "ETag",
      definition: "An opaque validator that changes whenever a representation changes.",
    },
    {
      term: "Conditional request",
      definition: "A request with a precondition header such as If-Match or If-None-Match.",
    },
    {
      term: "Webhook",
      definition: "An HTTP request your API sends to a client-registered URL when an event occurs.",
    },
    {
      term: "Token bucket",
      definition: "A rate-limiting algorithm that allows bursts up to a capacity while enforcing an average refill rate.",
    },
    {
      term: "Internet-Draft",
      definition: "A work-in-progress IETF document; not a standard, and subject to change.",
    },
  ],
  modules: [
    {
      id: "resource-design",
      title: "Resource-oriented design",
      summary: "The REST constraints that matter, HTTP method semantics, resource and URL modelling, and status codes that tell clients exactly what happened.",
      lessons: [
        {
          id: "rest-constraints-in-practice",
          title: "REST constraints that matter in practice",
          objectives: [
            "Name Fielding's REST constraints and the property each one buys",
            "Explain why request-level statelessness and self-descriptive messages matter for real deployments",
            "Distinguish a resource-oriented design from RPC tunnelled over HTTP",
          ],
          body: `"REST" is one of the most overloaded words in software. Some teams use it to mean "JSON over HTTP". Others treat it as a purity test that almost no real API passes. Neither view helps you design a good API. This lesson goes back to the source, then keeps only the parts that change how you build things.

## Where REST comes from

Roy Fielding described Representational State Transfer in Chapter 5 of his 2000 doctoral dissertation. He did not present it as a list of URL rules. It is an *architectural style*: a set of constraints that, applied together, give a networked system useful properties such as scalability, independent evolution of client and server, and visibility to intermediaries. The constraints are:

| Constraint | What it requires | What you get |
|---|---|---|
| Client-server | UI concerns separated from data storage | Clients and servers evolve independently |
| Stateless | Each request carries everything needed to understand it | Any server instance can handle any request |
| Cache | Responses say whether they may be reused | Less latency and load |
| Uniform interface | One generic interface for every resource | Generic tools (caches, proxies, clients) work everywhere |
| Layered system | A component only sees the next layer | Load balancers, gateways and CDNs can be inserted |
| Code-on-demand (optional) | Clients may download code | Rarely relevant to APIs |

The uniform interface has four sub-constraints: identification of resources (URIs), manipulation of resources through representations (you send and receive JSON documents, not database rows), self-descriptive messages (method, status code and headers carry meaning), and hypermedia as the engine of application state, usually shortened to HATEOAS.

## What actually matters day to day

You do not need to follow every constraint to the letter to build a good API. But four of them pay off on every project.

**Statelessness at the request level.** A request must not depend on server memory from a previous request. "Call \`/start-checkout\`, then \`/add-card\`, then \`/confirm\` on the same server" breaks as soon as a load balancer sends the second call to another instance. Authentication still works: the client sends a token or key on *every* request. Data stored in a database is fine. What breaks the constraint is hidden conversational state.

**Self-descriptive messages.** HTTP already has a vocabulary. \`GET\` means "read without side effects". \`412\` means "your precondition failed". \`Cache-Control\` tells caches what to do. If you tunnel everything through \`POST /api\` with \`{"action": "getUser"}\` and always reply \`200 {"error": true}\`, every generic tool loses its meaning. Caches cannot cache, retries cannot be automatic, and monitoring cannot count errors.

**Resources with stable identifiers.** Give each thing clients care about a URL: \`/events/42\`, \`/bookings/981\`. Stable identifiers make links, logs, caching and authorization checks straightforward.

**Cacheability.** Responses should say whether they can be reused. You will spend a whole lesson on this in Module 5.

:::note A common misconception
"Our API is RESTful because it uses JSON and nice URLs." URLs and JSON are not constraints at all. An API with beautiful paths that stores session state between calls and returns 200 for every error ignores more of REST than a plain one that uses methods and status codes correctly.
:::

## What about hypermedia?

HATEOAS means clients discover what they can do next from links in responses, rather than from hard-coded URL templates. Fully hypermedia-driven JSON APIs are rare, and most public APIs document their URL structure instead. Do not throw the idea away, though. You will use small, high-value pieces of it in this course: the \`Location\` header pointing at a newly created resource, \`Link\` headers with \`rel="next"\` for pagination, and status resources that link to their results. These let clients follow links instead of building URLs, which keeps you free to change URL structure later.

## A worked comparison

Here is the same feature designed two ways.

\`\`\`text
RPC-style                              Resource-oriented
POST /api {"op":"createBooking",...}   POST /bookings            -> 201 + Location: /bookings/981
POST /api {"op":"getBooking","id":981} GET  /bookings/981        -> 200 (cacheable, ETag)
POST /api {"op":"cancelBooking",...}   POST /bookings/981/cancellation -> 201
always 200 {"ok":false,"err":"nope"}   404 / 409 / 422 application/problem+json
\`\`\`

The right-hand side is not better because it looks tidier. It is better because a cache can store the \`GET\`, a client library can retry the safe read automatically, a gateway can count \`4xx\` against \`5xx\`, and an authorization check can be written once per resource type.

## How to use this course

You already know what an HTTP request is. This course is about the *contract* you offer and the production concerns behind it: method semantics, validation, error formats, authentication and authorization, pagination, retries, concurrency, caching, rate limiting and operations. Every complete server example in the lesson bodies was run with Node.js and \`node:test\`. Short fragments and deliberately insecure "before" examples are marked as such. The in-app exercises model requests and responses as plain objects, because the runner has no network.`,
          keyTerms: [
            {
              term: "Architectural style",
              definition: "A named set of constraints on how components interact. REST is one; it is not a protocol or a URL convention.",
            },
            {
              term: "Stateless (REST)",
              definition: "Each request contains everything needed to understand it; no conversational state is kept on the server between requests.",
            },
            {
              term: "Uniform interface",
              definition: "One generic interface for all resources: URIs, representations, self-descriptive messages and hypermedia.",
            },
            {
              term: "HATEOAS",
              definition: "Hypermedia as the engine of application state: clients discover next steps from links in responses.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Which constraint does it serve?",
            prompt: "Sort each design practice under the REST constraint it most directly supports.",
            categories: ["Stateless", "Cache", "Uniform interface", "Layered system"],
            items: [
              {
                text: "Every request carries its own Authorization header",
                category: "Stateless",
              },
              {
                text: "Any instance behind the load balancer can serve any request",
                category: "Stateless",
              },
              {
                text: "Responses say whether they may be reused, with Cache-Control",
                category: "Cache",
              },
              {
                text: "A 304 response lets the client reuse its stored copy",
                category: "Cache",
              },
              {
                text: "Errors use standard status codes any client library understands",
                category: "Uniform interface",
              },
              {
                text: "Each booking is identified by its own stable URL",
                category: "Uniform interface",
              },
              {
                text: "A CDN can sit in front of the API without clients noticing",
                category: "Layered system",
              },
              {
                text: "A gateway terminates TLS and forwards requests to the API",
                category: "Layered system",
              },
            ],
            explain: "Statelessness is about requests standing alone, so any server can handle them. The cache constraint is about labelling reusability. The uniform interface covers identifiers and self-descriptive messages such as status codes. A layered system lets intermediaries be inserted transparently.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A checkout API needs three calls: `POST /start-checkout`, `POST /add-card` and `POST /confirm`. The server keeps the cart in process memory between them. After the team adds a second instance behind a load balancer, about half of all checkouts fail at `/add-card`.",
              prompt: "Which REST constraint did the design break?",
              options: [
                "Uniform interface: these calls should have used PUT rather than POST",
                "Statelessness: later requests depend on memory from earlier ones",
                "Layered system: a load balancer should never sit in front of an API",
                "Cache: the checkout responses were never labelled as reusable",
              ],
              answer: 1,
              feedback: [
                "Changing the method would not help, because the state would still live in one process's memory.",
                "Correct. The cart lived in one process's memory, so a request routed to the other instance could not be understood. Store the cart as a resource in shared storage instead.",
                "Load balancers are exactly the kind of intermediary the layered-system constraint is meant to allow.",
                "Caching is unrelated. The failure happens because the second request lands on an instance without the cart in memory.",
              ],
              explain: "Statelessness means each request carries, or references, everything needed to process it. Conversational state in process memory breaks as soon as requests can reach different instances.",
            },
            {
              type: "single",
              prompt: "An API returns `200 OK` with `{\"ok\": false, \"error\": \"not found\"}` for a missing booking. What is the most important practical cost?",
              options: [
                "The response body is a few bytes larger than a bare 404 would be",
                "None: clients read the ok flag, so the status is redundant",
                "Caches, retry logic and monitoring treat a failure as a success",
                "It breaks REST purity but changes nothing for real tooling",
              ],
              answer: 2,
              feedback: [
                "Size is negligible. The real cost is that generic tools misread the outcome.",
                "Your own clients might, but caches, retry logic, gateways and dashboards read the status code, not your flag.",
                "Correct. Status codes are self-descriptive. Hiding errors in a 200 body means every intermediary and dashboard counts the failure as a success.",
                "It changes a lot for real tooling: monitoring, retries and caches all misread the outcome.",
              ],
              explain: "Self-descriptive messages let generic software understand outcomes without knowing your API. A 200 with an error body defeats that.",
            },
          ],
          takeaways: [
            "REST is a set of architectural constraints, not a URL style or \"JSON over HTTP\".",
            "Request-level statelessness and self-descriptive messages pay off on every real deployment.",
            "Use small pieces of hypermedia, such as Location and Link headers, to keep clients from hard-coding URLs.",
          ],
          resources: [
            {
              title: "Fielding dissertation, Chapter 5: REST",
              url: "https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm",
              note: "The original definition of the constraints",
            },
          ],
        },
        {
          id: "method-semantics",
          title: "Method semantics: safe, idempotent, cacheable",
          objectives: [
            "Classify HTTP methods as safe, idempotent and cacheable according to RFC 9110",
            "Explain why PUT replaces state and when to use PATCH instead",
            "Apply JSON Merge Patch (RFC 7396) correctly, including null and array behaviour",
          ],
          body: `HTTP methods are promises. When a client, a proxy or a retry library sees \`GET\` or \`PUT\`, it assumes certain things about what will happen on the server. If your handler breaks those promises, generic software will do the wrong thing on your behalf. The definitions live in RFC 9110, HTTP Semantics, section 9.

## Three properties

**Safe** (RFC 9110 §9.2.1): the method is essentially read-only. The client does not request, and does not expect, any state change. RFC 9110 defines \`GET\`, \`HEAD\`, \`OPTIONS\` and \`TRACE\` as safe. A server may still log the request or count it, but the *client* is not asking for a change and is not responsible for one. Crawlers, link prefetchers and caches rely on this. A \`GET /bookings/9/cancel\` link will eventually be "clicked" by something that is not a person.

**Idempotent** (§9.2.2): sending the same request once or ten times has the same *intended effect* on the server. \`PUT\`, \`DELETE\` and all safe methods are idempotent. This is what lets a client retry automatically after a timeout, when it cannot know whether the first attempt arrived. Note the wording: the *effect* is the same, not the response. Deleting an already-deleted resource may return \`404\` the second time. The server state, "it is gone", is identical.

**Cacheable** (§9.2.3): the specification defines caching for responses to \`GET\`, \`HEAD\` and \`POST\`. In practice most caches only store \`GET\` and \`HEAD\`. A \`POST\` response is only reusable with explicit freshness information and a matching \`Content-Location\`, which almost no API uses.

| Method | Safe | Idempotent | Typical use in an API |
|---|---|---|---|
| GET | yes | yes | Read a resource or collection |
| HEAD | yes | yes | Same as GET without a body |
| PUT | no | yes | Replace the resource's state with the one sent |
| DELETE | no | yes | Remove the resource |
| POST | no | no | Create a subordinate resource, or run a process |
| PATCH | no | no (not by definition) | Apply a partial modification |
| QUERY | yes | yes | Read with a request body, such as a complex search |

\`QUERY\` is the newcomer: RFC 10008 (June 2026) defines it as safe, idempotent and cacheable. Support in clients, proxies and frameworks still varies, so check yours before relying on it.

\`POST\` is not idempotent, so a naive retry can create two bookings. Module 4 fixes this with idempotency keys.

## PUT is replacement, not "update"

A successful \`PUT\` means a later \`GET\` of the same URL should return an equivalent representation (§9.3.4). So \`PUT /events/42\` with \`{"title": "Launch"}\` *replaces* the event. A field the client left out is not "left alone". It is absent from the new state. Teams that treat \`PUT\` as a partial update end up with clients that wipe fields they did not know about. Two consequences follow:

- Use \`PUT\` when the client really holds the complete representation, such as a settings document.
- Never let \`PUT\` silently reset server-owned fields. Ignore or reject them, and say which in your contract.

## PATCH and JSON Merge Patch

\`PATCH\` applies a set of changes described by a *patch document*. Its format is identified by the media type. The simplest standard format is JSON Merge Patch, RFC 7396, with the media type \`application/merge-patch+json\`. Its rules:

- Members present in the patch replace the matching members in the target.
- A member set to \`null\` is *removed* from the target.
- Arrays are replaced whole. You cannot append one element.
- Nested objects merge recursively.

This is the algorithm from RFC 7396, section 2, written in JavaScript. It was run against the examples in the RFC's appendix. It adds one safety rule: a key named \`__proto__\` is skipped, because assigning it would let a client change the prototype of the result.

\`\`\`javascript
// JSON Merge Patch (RFC 7396): the algorithm from section 2, in JavaScript.
export function applyMergePatch(target, patch) {
  if (patch === null || typeof patch !== "object" || Array.isArray(patch)) {
    return patch; // a non-object patch replaces the target wholesale
  }
  const result =
    target !== null && typeof target === "object" && !Array.isArray(target)
      ? { ...target }
      : {};
  for (const [key, value] of Object.entries(patch)) {
    if (key === "__proto__") continue; // assigning it would change the result's prototype
    if (value === null) delete result[key]; // null means "remove this member"
    else result[key] = applyMergePatch(result[key], value);
  }
  return result;
}
\`\`\`

So \`{"title": "Launch", "venue": null}\` changes the title and removes \`venue\`. Because \`null\` means "remove", merge patch cannot set a field to JSON \`null\`. If your model needs explicit nulls, or you need to edit one element of a long array, use JSON Patch (RFC 6902) instead. That format is a list of operations such as \`{"op": "add", "path": "/tags/-", "value": "music"}\`.

:::warning PATCH is not automatically idempotent
A merge patch that sets \`title\` is idempotent in effect. A JSON Patch that *appends* to an array is not: apply it twice and you get two elements. Do not let clients blindly retry \`PATCH\`. Lesson 15 shows how \`If-Match\` makes a retried patch fail safely instead of applying twice.
:::

## Choosing a method for an action

When an operation is not CRUD, for example "cancel this booking", resist \`GET /bookings/9/cancel\`. It is unsafe behind a safe method. Choose based on the properties you need:

- \`PATCH /bookings/9\` with \`{"status": "cancelled"}\` works when cancelling is really just a state change the client may make.
- \`POST /bookings/9/cancellation\` works when cancelling has its own data (reason, refund amount) and side effects. It creates a "cancellation" resource.
- \`DELETE /bookings/9\` works only if a cancelled booking really disappears from the API.

The next lesson looks at modelling those resources and their URLs.`,
          keyTerms: [
            {
              term: "Safe method",
              definition: "A method whose semantics are essentially read-only: GET, HEAD, OPTIONS and TRACE in RFC 9110, and QUERY in RFC 10008.",
            },
            {
              term: "Idempotent method",
              definition: "Repeating the request has the same intended effect on the server as sending it once: PUT, DELETE and the safe methods.",
            },
            {
              term: "JSON Merge Patch",
              definition: "RFC 7396 patch format (application/merge-patch+json) where members replace, null removes, and arrays are replaced whole.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Implement JSON Merge Patch",
            prompt: `Write \`applyMergePatch(target, patch)\` following RFC 7396:

- If \`patch\` is not a plain object (it is a string, number, array or \`null\`), return \`patch\` itself.
- Otherwise start from a **copy** of \`target\` (or \`{}\` if \`target\` is not a plain object). Do not mutate \`target\`.
- For each member of \`patch\`: if its value is \`null\`, delete that key from the result; otherwise set it to \`applyMergePatch(result[key], value)\`, even when the key is new.
- Skip a key named \`__proto__\`, so a patch cannot change the prototype of the result.

This runs on plain objects, exactly as it would inside a PATCH handler after the body is parsed.`,
            starter: `function applyMergePatch(target, patch) {
  // your code
}
`,
            solution: `function applyMergePatch(target, patch) {
  if (patch === null || typeof patch !== "object" || Array.isArray(patch)) return patch;
  const isObj = target !== null && typeof target === "object" && !Array.isArray(target);
  const result = isObj ? { ...target } : {};
  for (const key of Object.keys(patch)) {
    if (key === "__proto__") continue;
    const value = patch[key];
    if (value === null) delete result[key];
    else result[key] = applyMergePatch(result[key], value);
  }
  return result;
}
`,
            tests: [
              {
                name: "replaces a member",
                check: "JSON.stringify(applyMergePatch({a:'b'}, {a:'c'})) === '{\"a\":\"c\"}'",
              },
              {
                name: "adds a member",
                check: "JSON.stringify(applyMergePatch({a:'b'}, {b:'c'})) === '{\"a\":\"b\",\"b\":\"c\"}'",
              },
              {
                name: "null removes a member",
                check: "JSON.stringify(applyMergePatch({a:'b', c:1}, {a:null})) === '{\"c\":1}'",
              },
              {
                name: "arrays are replaced whole",
                check: "JSON.stringify(applyMergePatch({tags:['a','b']}, {tags:['c']})) === '{\"tags\":[\"c\"]}'",
              },
              {
                name: "nested objects merge",
                check: "JSON.stringify(applyMergePatch({a:{b:'c', d:1}}, {a:{b:'x', d:null}})) === '{\"a\":{\"b\":\"x\"}}'",
              },
              {
                name: "non-object patch replaces the target",
                check: "applyMergePatch({a:1}, 'text') === 'text' && applyMergePatch({a:1}, null) === null",
              },
              {
                name: "does not mutate the target",
                check: "(() => { const t = {a:{b:1}}; applyMergePatch(t, {a:{b:2}}); return t.a.b === 1; })()",
              },
              {
                name: "nulls inside a new nested member are removed too",
                check: "JSON.stringify(applyMergePatch({}, {a:{bb:{ccc:null}}})) === '{\"a\":{\"bb\":{}}}'",
              },
              {
                name: "an array target is replaced by an object",
                check: "JSON.stringify(applyMergePatch([1,2], {a:'b', c:null})) === '{\"a\":\"b\"}'",
              },
              {
                name: "a __proto__ key is ignored",
                check: "applyMergePatch({}, JSON.parse('{\"__proto__\":{\"isAdmin\":true}}')).isAdmin === undefined",
              },
            ],
            hints: [
              "Handle the non-object patch case first and return early.",
              "Recursion handles nesting: the merged value of a key is applyMergePatch(oldValue, patchValue).",
              "Spread `{ ...target }` makes a shallow copy; the recursive calls copy nested objects as they go.",
            ],
          },
          check: [
            {
              type: "multi",
              prompt: "Which methods does RFC 9110 define as idempotent? Select all that apply.",
              options: ["POST", "DELETE", "GET", "PATCH", "PUT"],
              answers: [1, 2, 4],
              feedback: [
                "No. Each POST may create another resource or trigger another side effect.",
                "Yes. After the first DELETE, the resource is gone, and repeating the request leaves it gone.",
                "Yes. Every safe method is also idempotent.",
                "No. RFC 5789 says PATCH is neither safe nor idempotent, although a particular patch can be.",
                "Yes. PUT sets the target's state to the one sent, so repeating it changes nothing further.",
              ],
              explain: "RFC 9110 §9.2.2: PUT, DELETE and the safe methods (GET, HEAD, OPTIONS, TRACE) are idempotent.",
            },
            {
              type: "scenario",
              scenario: "An event currently is `{\"title\": \"Launch\", \"venue\": \"Hall A\", \"tags\": [\"music\", \"free\"]}`. A client sends `PATCH /events/1` with `Content-Type: application/merge-patch+json` and the body `{\"venue\": null, \"tags\": [\"sold-out\"]}`.",
              prompt: "What is the event afterwards?",
              options: [
                "`{\"venue\": null, \"tags\": [\"sold-out\"]}`",
                "`{\"title\": \"Launch\", \"tags\": [\"sold-out\"]}`",
                "`{\"title\": \"Launch\", \"tags\": [\"music\", \"free\", \"sold-out\"]}`",
                "`{\"title\": \"Launch\", \"venue\": null, \"tags\": [\"music\", \"free\", \"sold-out\"]}`",
              ],
              answer: 1,
              feedback: [
                "That is what a PUT of the body would do. A merge patch leaves unmentioned members alone.",
                "Correct. null removes venue, the tags array is replaced whole, and title is untouched.",
                "The venue removal is right, but arrays are replaced, not appended to.",
                "Merge patch never stores null, because null means remove, and it cannot append to arrays.",
              ],
              explain: "RFC 7396: null deletes a member, arrays are replaced wholesale, and members not mentioned in the patch are unchanged.",
            },
          ],
          takeaways: [
            "Safe methods must not change state on the client's behalf; idempotent methods can be retried automatically.",
            "PUT replaces the whole representation, so omitted fields are not preserved.",
            "JSON Merge Patch is simple, but null means remove and arrays are replaced whole; use JSON Patch for finer edits.",
          ],
          resources: [
            {
              title: "RFC 9110 section 9: Methods",
              url: "https://www.rfc-editor.org/rfc/rfc9110.html#name-methods",
              note: "Safe, idempotent and cacheable method definitions",
            },
            {
              title: "RFC 7396: JSON Merge Patch",
              url: "https://www.rfc-editor.org/rfc/rfc7396.html",
              note: "The merge patch algorithm and examples",
            },
            {
              title: "RFC 10008: The HTTP QUERY Method",
              url: "https://www.rfc-editor.org/rfc/rfc10008.html",
              note: "Proposed Standard, June 2026",
            },
          ],
        },
        {
          id: "resource-modelling",
          title: "Modelling resources and URLs",
          objectives: [
            "Model API resources from the client's needs rather than database tables",
            "Apply URL conventions for collections, identifiers, nesting depth and query strings",
            "Choose a pattern for non-CRUD actions, and distinguish 404 from 405 with Allow",
          ],
          body: `A resource is anything a client needs to name, read or change: an event, a booking, a refund, a monthly report, an export job. A good resource model makes the API predictable. Once a client has seen \`/events/42\`, it can guess how \`/bookings/981\` behaves. A poor model leaks your database tables, or your internal function names, into a public contract that you then cannot change.

## Model the domain, not the tables

The most common mistake is to expose one resource per table and one field per column. Your schema is an implementation detail. It will change as you normalise, denormalise, split services or add caching. Ask instead: what does a *client* need to do?

For an event-booking service, the client's view might be:

| Resource | URL | Notes |
|---|---|---|
| Event collection | \`/events\` | Public, filterable list |
| Event | \`/events/{eventId}\` | Title, venue, capacity, start time |
| A user's bookings | \`/bookings\` | Implicitly "mine": scoped by the caller's identity |
| Booking | \`/bookings/{bookingId}\` | Seats, status |
| Cancellation | \`/bookings/{bookingId}/cancellation\` | Created once; has a reason and a refund |
| Export job | \`/exports/{exportId}\` | Long-running; see Lesson 16 |

Notice that \`/bookings\` is not \`/users/{userId}/bookings\`. If the caller can only ever see their own bookings, putting a user ID in the path invites a client to try somebody else's. The identity comes from the credential, not from the URL. Admin tooling can have a separate, separately-authorized route.

## URL conventions that age well

- **Plural nouns for collections**, then an identifier: \`/events/42\`. Verbs belong in methods, not paths. \`POST /createEvent\` duplicates what \`POST /events\` already says.
- **Lowercase, hyphenated path segments**: \`/gift-cards\`, not \`/giftCards\` or \`/gift_cards\`. Paths are case-sensitive, so pick one style and keep it.
- **Shallow nesting.** Nest only to express real containment, and stop at one level: \`/events/42/sessions\` is fine. \`/venues/3/events/42/sessions/7/speakers/2\` forces clients to know four IDs to address one speaker. Once a child has a globally unique ID, give it a top-level URL (\`/speakers/2\`) and link to it.
- **Opaque, non-guessable identifiers for anything private.** Sequential integers are convenient, but they reveal volume ("we are booking 981") and make enumeration trivial. Random IDs do *not* replace authorization (Lesson 11), but they remove an easy reconnaissance step. Many teams use UUIDs or prefixed random strings, such as \`bkg_7Q2x…\`, for private resources.
- **Query strings for filtering, sorting and pagination**, not for identity: \`/events?city=osaka&sort=startsAt\`. Never put secrets in the query string. URLs end up in logs, browser history and \`Referer\` headers.

## Actions that are not CRUD

Real domains have verbs: *cancel*, *refund*, *publish*, *check in*. Three patterns cover almost all of them:

1. **A state field changed with PATCH**, when the action is a simple transition the client is allowed to make: \`PATCH /events/42\` with \`{"status": "published"}\`. Validate the transition on the server (draft → published is allowed; cancelled → published is not), and answer \`409 Conflict\` when the current state forbids it.
2. **A sub-resource created with POST**, when the action has its own data or history: \`POST /bookings/981/cancellation\` with \`{"reason": "illness"}\`. You can later \`GET\` the cancellation to see when it happened and the refund issued.
3. **A controller resource**, when the action spans resources and fits neither pattern: \`POST /bookings/981/transfer\` with \`{"toEventId": "57"}\`. Use this sparingly. It is honest RPC, and it is better than pretending.

## A router that knows "not found" from "not allowed"

Your router is where resource modelling meets HTTP. If the *path* matches no resource, the answer is \`404 Not Found\`. If the path matches but the *method* is not supported, the answer is \`405 Method Not Allowed\`. RFC 9110 §15.5.6 says the server MUST send an \`Allow\` header listing the methods the resource does support. Clients and tools use it to discover what they can do.

\`\`\`javascript
const routes = [
  { method: "GET", pattern: "/events/:eventId" },
  { method: "PATCH", pattern: "/events/:eventId" },
];
// GET    /events/42  -> matched, params { eventId: "42" }
// DELETE /events/42  -> 405, Allow: GET, PATCH
// GET    /venues/1   -> 404
\`\`\`

In this lesson's exercise you write that matcher as a pure function over plain objects.

:::tip Design review question
For every URL in your design, ask: "Could a client guess another valid URL from this one, and what would stop them using it?" If the honest answer is "nothing", you have found an authorization requirement, not a naming problem.
:::`,
          keyTerms: [
            {
              term: "Resource",
              definition: "Anything a client needs to name, read or change, identified by a URI.",
            },
            {
              term: "Collection",
              definition: "A resource whose representation lists member resources, such as /events.",
            },
            {
              term: "Allow header",
              definition: "Lists the methods a resource supports; required on every 405 response.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "A router that knows 404 from 405",
            prompt: `Write \`matchRoute(routes, req)\`. \`routes\` is an array of \`{ method, pattern }\`, where a pattern segment starting with \`:\` is a parameter (for example \`/events/:eventId\`). \`req\` models a real request as \`{ method, path }\`.

Return:

- \`{ status: 200, route, params }\` for the first route whose pattern and method both match. \`params\` maps parameter names to the path segments.
- \`{ status: 405, headers: { Allow: "GET, PATCH" } }\` when some patterns match the path but none has the method. List the allowed methods in route order, joined by \`", "\`.
- \`{ status: 404 }\` when no pattern matches the path.

Segments must match one-for-one, so \`/events/1/extra\` does not match \`/events/:eventId\`. A parameter must not be empty, so \`/events/\` does not match it either.`,
            starter: `function matchRoute(routes, req) {
  // your code
}
`,
            solution: `function matchParams(pattern, path) {
  const p = pattern.split("/");
  const s = path.split("/");
  if (p.length !== s.length) return null;
  const params = {};
  for (let i = 0; i < p.length; i++) {
    if (p[i].startsWith(":")) {
      if (s[i] === "") return null;
      params[p[i].slice(1)] = s[i];
    } else if (p[i] !== s[i]) return null;
  }
  return params;
}

function matchRoute(routes, req) {
  const allowed = [];
  for (const route of routes) {
    const params = matchParams(route.pattern, req.path);
    if (!params) continue;
    if (route.method === req.method) return { status: 200, route, params };
    allowed.push(route.method);
  }
  if (allowed.length) return { status: 405, headers: { Allow: allowed.join(", ") } };
  return { status: 404 };
}
`,
            tests: [
              {
                name: "matches and extracts params",
                check: "(() => { const r = matchRoute([{method:'GET', pattern:'/events/:eventId'}], {method:'GET', path:'/events/42'}); return r.status === 200 && r.params.eventId === '42' && r.route.pattern === '/events/:eventId'; })()",
              },
              {
                name: "multiple params",
                check: "matchRoute([{method:'GET', pattern:'/events/:e/sessions/:s'}], {method:'GET', path:'/events/4/sessions/9'}).params.s === '9'",
              },
              {
                name: "405 with Allow in route order",
                check: "(() => { const r = matchRoute([{method:'GET', pattern:'/events/:id'}, {method:'PATCH', pattern:'/events/:id'}], {method:'DELETE', path:'/events/1'}); return r.status === 405 && r.headers.Allow === 'GET, PATCH'; })()",
              },
              {
                name: "404 when no pattern matches",
                check: "matchRoute([{method:'GET', pattern:'/events/:id'}], {method:'GET', path:'/venues/1'}).status === 404",
              },
              {
                name: "extra segments do not match",
                check: "matchRoute([{method:'GET', pattern:'/events/:id'}], {method:'GET', path:'/events/1/extra'}).status === 404",
              },
              {
                name: "a parameter cannot be empty",
                check: "matchRoute([{method:'GET', pattern:'/events/:id'}], {method:'GET', path:'/events/'}).status === 404",
              },
              {
                name: "static routes match exactly",
                check: "matchRoute([{method:'GET', pattern:'/events'}, {method:'POST', pattern:'/events'}], {method:'POST', path:'/events'}).status === 200",
              },
            ],
            hints: [
              "Split both pattern and path on \"/\" and compare segment by segment.",
              "Collect the methods of routes whose pattern matched but whose method did not; that list decides between 405 and 404.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Signed-in users can only ever see their own bookings. Which collection URL is the better design?",
              options: [
                "`/bookings?userId={userId}`, so clients can filter by owner",
                "`/getMyBookings`, so the purpose of the endpoint is obvious",
                "`/bookings`, scoped to the caller by the credential on the request",
                "`/users/{userId}/bookings`, so the owner is explicit in every URL",
              ],
              answer: 2,
              feedback: [
                "A user ID filter is an invitation to read other users' bookings unless the server checks it every time.",
                "A verb in the path duplicates what the method already says, and it is not a resource.",
                "Correct. Identity comes from the credential, so there is no user ID to tamper with. A separately authorized admin route can list other users' bookings.",
                "Putting the user ID in the path invites clients to try other IDs, and the server must still ignore or check it.",
              ],
              explain: "When access is always \"mine\", derive the owner from the authenticated identity rather than from a client-supplied ID.",
            },
            {
              type: "scenario",
              scenario: "Cancelling a booking records a reason, may trigger a refund, and support staff later need to see when it happened.",
              prompt: "Which design fits best?",
              options: [
                "`PUT /bookings/981` sending the full booking with `status` changed",
                "`GET /bookings/981/cancel`, because it is easy to call from a link",
                "`POST /bookings/981/cancellation` with `{\"reason\": \"illness\"}`",
                "`DELETE /bookings/981` with the reason in a request header",
              ],
              answer: 2,
              feedback: [
                "PUT replaces the whole booking and has nowhere natural to keep the refund and its history.",
                "GET must be safe. Crawlers and prefetchers will trigger the cancellation.",
                "Correct. The cancellation has its own data and history, so creating it as a sub-resource lets clients read it later.",
                "DELETE implies the booking disappears from the API, and headers are a poor place for business data.",
              ],
              explain: "When an action has its own data, side effects and history, model it as a sub-resource created with POST.",
            },
          ],
          takeaways: [
            "Model resources from what clients need, not from your tables.",
            "Use plural nouns, shallow nesting, opaque IDs for private data, and keep secrets out of URLs.",
            "404 means no such resource; 405 means the resource exists but not that method, and it must carry Allow.",
          ],
        },
        {
          id: "status-codes",
          title: "Status codes that communicate",
          objectives: [
            "Use 201 with Location, 202 and 204 precisely",
            "Choose between 400, 401, 403, 404, 409, 412, 415, 422, 428 and 429 for a given situation",
            "Hide the existence of other users' objects with 404 where appropriate",
          ],
          body: `A status code is the first thing every piece of software in the path reads: the client library, the retry logic, the load balancer's health counters, your dashboards. Get it right and clients can react without parsing your error text. Get it wrong, for example \`200 {"success": false}\`, and every tool between you and the client misreports what happened.

## The classes carry most of the meaning

- **2xx**: it worked. **4xx**: the client should change something before trying again. **5xx**: the server failed, and the same request might succeed later.
- Retry logic usually keys on the class. Retrying a \`422\` will fail forever. Not retrying a \`503\` gives up too early.
- So the most important rule is: never report a client error as \`5xx\`, and never report a server failure as \`4xx\`.

## Success codes worth using precisely

**201 Created** (RFC 9110 §15.3.2): a new resource exists. The primary resource is identified by the \`Location\` header if present. Send \`Location: /events/7\`, and usually the new representation in the body, so the client does not need a second request.

**202 Accepted** (§15.3.3): accepted for processing, but not finished, and it might still fail. The RFC calls it "intentionally noncommittal". The body should describe the current status and point to a status monitor. Lesson 16 builds one.

**204 No Content** (§15.3.5): success with nothing to send back. It is typical for \`DELETE\`, or a \`PUT\` where echoing the body is pointless. A 204 has no body at all, so do not send \`{}\`.

## Client errors that clients can act on

| Code | Means | Example |
|---|---|---|
| 400 Bad Request | Cannot parse or process the request at all | Malformed JSON, invalid cursor |
| 401 Unauthorized | No valid credentials | Missing or expired token. MUST include \`WWW-Authenticate\` (§15.5.2) |
| 403 Forbidden | Authenticated, but not permitted | A member calling an admin-only function |
| 404 Not Found | No such resource, *or* the server won't disclose that one exists | Someone else's booking |
| 405 Method Not Allowed | Resource exists, method doesn't apply | \`PUT /events\`. MUST include \`Allow\` |
| 409 Conflict | Request conflicts with the current state | Publishing a cancelled event |
| 412 Precondition Failed | A conditional header such as \`If-Match\` evaluated false | Lost-update protection (Lesson 15) |
| 413 Content Too Large | Body exceeds your limit | A 2 MB "note" |
| 415 Unsupported Media Type | Body is in a format you don't accept | \`text/plain\` to a JSON endpoint |
| 422 Unprocessable Content | Syntax is fine, content is not acceptable | \`seats: 0\`, unknown field |
| 428 Precondition Required | You require a conditional request | \`PATCH\` without \`If-Match\` (RFC 6585) |
| 429 Too Many Requests | Rate limited | RFC 6585. \`Retry-After\` MAY be included |

**400 vs 422.** RFC 9110 §15.5.21 defines 422 for a request whose content type is understood and whose syntax is correct, but which "was unable to process the contained instructions". A practical, widely used split: unparseable JSON or a broken cursor gets \`400\`, and well-formed JSON that fails your schema or business rules gets \`422\`. Whichever you choose, document it and be consistent.

**401 vs 403 vs 404.** \`401\` means "I don't know who you are". \`403\` means "I know who you are, and you can't do this". For objects that belong to other users, RFC 9110 §15.5.4 lets a server that wishes to hide a resource's existence answer \`404\` instead of \`403\`. For a booking, that is usually right. Answering \`403\` to \`GET /bookings/982\` confirms that booking 982 exists, which leaks information. Keep \`403\` for *functions* the caller can see but may not use.

## A worked handler

This Node.js server, built with \`node:http\` and the shared helpers from Lesson 7, returns the codes above. Each code was checked with \`node:test\` against a running server.

\`\`\`javascript
// events-status.mjs: status codes that say exactly what happened.
import { createServer } from "node:http";
import { send, problem, parseUrl, readJson, withErrors } from "./http-helpers.mjs";

const events = new Map();
let nextId = 1;

async function handler(req, res) {
  const match = parseUrl(req).pathname.match(/^\\/events(?:\\/(\\d+))?$/);
  if (!match) return problem(res, 404, { title: "Not Found" });
  const id = match[1];

  if (!id) {
    if (req.method === "GET") return send(res, 200, { items: [...events.values()] });
    if (req.method === "POST") {
      const body = await readJson(req); // 415, 413 or 400 if the body is unusable
      // body?.title: the JSON value null is valid JSON, and null.title would throw.
      if (typeof body?.title !== "string" || body.title.trim() === "") {
        return problem(res, 422, {
          title: "Unprocessable Content",
          detail: "title must be a non-empty string.",
        });
      }
      const event = { id: String(nextId++), title: body.title.trim() };
      events.set(event.id, event);
      return send(res, 201, event, { Location: \`/events/\${event.id}\` });
    }
    return problem(res, 405, { title: "Method Not Allowed" }, { Allow: "GET, POST" });
  }

  const event = events.get(id);
  if (req.method === "GET") {
    return event ? send(res, 200, event) : problem(res, 404, { title: "Not Found" });
  }
  if (req.method === "DELETE") {
    events.delete(id); // deleting twice still ends in the same state
    return send(res, 204);
  }
  return problem(res, 405, { title: "Method Not Allowed" }, { Allow: "GET, DELETE" });
}

export const server = createServer(withErrors(handler));
\`\`\`

Things to notice:

- \`readJson\` (Lesson 7) throws \`415\`, \`413\` or \`400\` before any business logic runs.
- A blank title is well-formed JSON that breaks a rule, so the handler answers \`422\`, not \`400\`.
- \`null\` is valid JSON too, so the check reads \`body?.title\`. With \`body.title\`, a body of \`null\` would throw, and a client error would be reported as \`500\`.
- \`201\` comes with \`Location\`, and \`405\` comes with \`Allow\`.
- \`DELETE\` returns \`204\` even when the event is already gone. Some APIs return \`404\` the second time. Both are defensible because the *state* is the same. Pick one and document it.

:::warning Do not invent codes
Custom codes like \`460\`, or reusing \`418\` as a joke, confuse every generic tool. If no specific code fits, use the class's generic code (\`400\` or \`500\`) and put the detail in a Problem Details body (Lesson 7).
:::`,
          keyTerms: [
            {
              term: "422 Unprocessable Content",
              definition: "The content type is understood and the syntax is correct, but the server cannot process the instructions (RFC 9110 §15.5.21).",
            },
            {
              term: "Location header",
              definition: "On a 201, identifies the primary resource the request created.",
            },
            {
              term: "WWW-Authenticate",
              definition: "The challenge header a server must send with every 401 response.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match the situation to the status code",
            prompt: "Match each situation in a booking API to the status code that communicates it best.",
            pairs: [
              ["A booking was created and its URL is returned", "201 Created"],
              ["An export was queued and will finish later", "202 Accepted"],
              ["The body is valid JSON but seats is 0", "422 Unprocessable Content"],
              ["The bearer token has expired", "401 Unauthorized"],
              ["A member calls an admin-only endpoint", "403 Forbidden"],
              ["Publishing an event that is already cancelled", "409 Conflict"],
              ["The If-Match ETag is stale", "412 Precondition Failed"],
              ["The client sent text/plain to a JSON endpoint", "415 Unsupported Media Type"],
            ],
            explain: "201 carries Location. 202 is noncommittal. 422 is for well-formed but unacceptable content. 401 means no valid credentials and 403 means valid but not permitted. 409 is a conflict with current state, 412 a failed precondition, and 415 an unsupported media type.",
          },
          check: [
            {
              type: "scenario",
              scenario: "Alice is signed in and requests `GET /bookings/982`. Booking 982 exists but belongs to Bob. The API must not reveal which bookings other people have.",
              prompt: "Which response is usually best?",
              options: [
                "404 Not Found, identical to the response for a missing booking",
                "403 Forbidden, because Alice is authenticated but not permitted",
                "200 OK with an empty body, so no error is shown to Alice",
                "401 Unauthorized, because her credentials do not cover this booking",
              ],
              answer: 0,
              feedback: [
                "Correct. RFC 9110 lets a server that does not want to disclose a resource's existence answer 404, and it should look exactly like a genuinely missing booking.",
                "403 confirms that booking 982 exists, which leaks information about other users.",
                "A 200 is a false success and breaks clients and monitoring.",
                "Her credentials are valid. 401 means the server does not know who is calling.",
              ],
              explain: "For objects owned by other users, answering 404 hides their existence. Keep 403 for functions the caller can see but may not use.",
            },
            {
              type: "fill",
              prompt: "A server that responds with 405 Method Not Allowed MUST include the ____ header listing the supported methods.",
              accept: ["Allow", "Allow:"],
              explain: "RFC 9110 §15.5.6 requires an Allow header on every 405 response.",
            },
          ],
          takeaways: [
            "The status class drives retries and monitoring, so never misreport client errors as 5xx or failures as 2xx.",
            "201 + Location, 202 + a status resource, and 204 with no body each say something specific.",
            "Use 400 for unparseable requests and 422 for well-formed but invalid content, and be consistent.",
          ],
          resources: [
            {
              title: "RFC 9110 section 15: Status codes",
              url: "https://www.rfc-editor.org/rfc/rfc9110.html#name-status-codes",
              note: "Definitive meanings of every standard status code",
            },
            {
              title: "RFC 6585: Additional HTTP status codes",
              url: "https://www.rfc-editor.org/rfc/rfc6585.html",
              note: "428, 429 and 431",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A mobile client times out waiting for a response to `PUT /me/settings` with a complete settings document. It does not know whether the server applied the change.",
            prompt: "What may the client safely do?",
            options: [
              "Never retry, because any write might be applied twice",
              "Send GET first and only retry if the settings look unchanged",
              "Switch to POST for the retry so a new resource is created",
              "Retry the same PUT, because PUT is idempotent by definition",
            ],
            answer: 3,
            feedback: [
              "That is right for POST without an idempotency key, but too cautious for PUT.",
              "A read first is not needed for an idempotent request, and it races with other writers anyway.",
              "POST is not idempotent, so switching to it makes a retry less safe, not more.",
              "Correct. Repeating a PUT of the same complete document leaves the server in the same state as sending it once.",
            ],
            explain: "Idempotent methods (PUT, DELETE and the safe methods) can be retried after an ambiguous failure.",
          },
          {
            type: "scenario",
            scenario: "`POST /events` creates event 7. The client must open the new event next, and your team wants to stay free to change its URL patterns later.",
            prompt: "Which response serves this client best?",
            options: [
              "200 with the ID in the body, so the client can build the URL",
              "201 with `Location: /events/7` and the new event in the body",
              "202 with `Location: /events/7`, because creation takes work",
              "204 with no body, because the client already knows what it sent",
            ],
            answer: 1,
            feedback: [
              "Building URLs from IDs hard-codes your URL pattern in every client, so you can no longer change it.",
              "Correct. 201 says a resource was created, and Location names it, so the client follows a link instead of building one.",
              "202 means the work is not finished and might still fail. Here the event already exists.",
              "The client does not know the new ID or URL, and a 204 with nothing else leaves it unable to find the event.",
            ],
            explain: "RFC 9110 §15.3.2: a 201 identifies the primary resource it created with Location. Following it keeps clients independent of your URL structure.",
          },
          {
            type: "debug",
            prompt: "This handler deletes a booking when a link is followed. Click the line that breaks HTTP method semantics.",
            language: "javascript",
            code: `const routes = {
  "GET /bookings/:id": getBooking,
  "GET /bookings/:id/cancel": cancelBooking,
  "POST /bookings": createBooking,
  "DELETE /bookings/:id": deleteBooking,
};`,
            answerLine: 3,
            fix: "  \"POST /bookings/:id/cancellation\": cancelBooking,",
            explain: "GET must be safe. A cancellation triggered by GET will be fired by crawlers, link prefetchers and caches. Use POST to a cancellation sub-resource, or PATCH the status.",
          },
          {
            type: "scenario",
            scenario: "A client sends `POST /events` with `Content-Type: application/json` and the body `{\"title\": \"\", \"capacity\": 50}`. The server requires a non-empty title.",
            prompt: "Which response fits the course's convention?",
            options: [
              "409 Conflict, because the title conflicts with the rules",
              "500 Internal Server Error, because the insert would fail",
              "422 Unprocessable Content, with a Problem Details body",
              "400 Bad Request, because any invalid input is a bad request",
            ],
            answer: 2,
            feedback: [
              "409 is for conflicts with the resource's current state, not for input that fails validation.",
              "A client error must never be reported as a server failure.",
              "Correct. The JSON is well-formed and the media type is supported; the content breaks a rule.",
              "Defensible under some conventions, but this course keeps 400 for bodies that cannot be parsed at all.",
            ],
            explain: "Well-formed content that fails validation is 422 (RFC 9110 §15.5.21). Reserve 400 for unparseable requests, and never report client errors as 5xx.",
          },
          {
            type: "multi",
            prompt: "Which of these responses are required by RFC 9110 to include a specific header? Select all that apply.",
            options: [
              "405 Method Not Allowed must include Allow",
              "409 Conflict must include Location",
              "404 Not Found must include Retry-After",
              "401 Unauthorized must include WWW-Authenticate",
            ],
            answers: [0, 3],
            feedback: [
              "Yes. RFC 9110 §15.5.6 says a 405 MUST include Allow.",
              "No. Location is for 201 and redirects, not conflicts.",
              "No. Retry-After is optional and mostly used with 503, 429 and redirects.",
              "Yes. RFC 9110 §15.5.2 says a 401 MUST include a WWW-Authenticate challenge.",
            ],
            explain: "Two mandatory pairings to remember: 401 with WWW-Authenticate, and 405 with Allow.",
          },
          {
            type: "order",
            prompt: "Order these steps for handling `POST /events` so that header checks come before reading the body, and each check happens before work that depends on it.",
            items: [
              "Reject unsupported Content-Type with 415",
              "Reject bodies over the size limit with 413",
              "Parse JSON and reject malformed bodies with 400",
              "Validate the fields and reject invalid content with 422",
              "Insert the event and return 201 with Location",
            ],
            explain: "Cheap checks that do not need the body come first, then parsing, then validation of the parsed value, and only then the side effect.",
          },
          {
            type: "single",
            prompt: "Why should a public API avoid sequential integer IDs for private resources such as bookings?",
            options: [
              "They leak volume and make enumeration easy for an attacker",
              "Random IDs remove the need for per-object access checks",
              "Sequential IDs make the API open to SQL injection",
              "Integers are slower for databases to index than random strings",
            ],
            answer: 0,
            feedback: [
              "Correct. Random IDs remove an easy reconnaissance step, but authorization checks remain the real control.",
              "They do not. Random IDs leak less, but anyone who obtains an ID can still try it.",
              "Injection depends on how input reaches SQL, not on the ID format. Parameterised queries prevent it.",
              "Integers are typically cheap to index. The concern is information leakage, not speed.",
            ],
            explain: "Opaque IDs reduce enumeration and volume leakage. They are defence in depth, not a substitute for object-level authorization.",
          },
        ],
      },
    },
    {
      id: "contracts-and-validation",
      title: "Contracts and validation",
      summary: "Describe the API in OpenAPI 3.1, validate every request at the boundary, return Problem Details errors, and evolve the contract without breaking clients.",
      lessons: [
        {
          id: "contract-first-openapi",
          title: "Contract-first design with OpenAPI",
          objectives: [
            "Explain what an OpenAPI document describes and what tools do with it",
            "Read and write paths, request bodies, responses, components and security schemes in OpenAPI 3.1",
            "Compare contract-first and code-first workflows",
          ],
          body: `An API's contract is everything a client may rely on: paths, methods, parameters, request and response shapes, status codes, headers and authentication. Most API breakages are contract breakages that nobody noticed, such as a renamed field, a new required parameter or a \`200\` that became \`204\`. Writing the contract down in a machine-readable form, before or alongside the code, is how you notice.

## OpenAPI in one paragraph

The OpenAPI Specification (OAS) is a vendor-neutral format, in YAML or JSON, for describing HTTP APIs. From one document, tools can generate reference docs, client SDKs and server stubs, validate requests, and run contract tests. Since version 3.1, OpenAPI Schema Objects are aligned with JSON Schema Draft 2020-12. That means the same schema language you use for validation describes your payloads.

:::note Versions as of December 2026
The OpenAPI Initiative publishes the specs at spec.openapis.org. The 3.2 line is the newest (3.2.0 was published on 19 September 2025, and 3.2.1 followed on 10 September 2026). It adds features such as a \`query\` operation for the HTTP QUERY method and \`additionalOperations\` for other methods. This course writes 3.1.x documents (\`openapi: 3.1.2\`, published 19 September 2025) because support for 3.2 still varies between tools. Check that your validator, docs generator and SDK generator support 3.2 before you switch the \`openapi\` field.
:::

## Contract-first vs code-first

- **Code-first**: write handlers, then generate the document from annotations or route metadata. It is fast to start, but the contract becomes whatever the code happens to do. Accidental changes ship silently.
- **Contract-first**: write or change the OpenAPI document first, review it like code (often with the client teams), then implement against it and test the implementation against it.

Contract-first costs a little more up front. It pays back because API design discussions happen in a small YAML diff, not after a release. Many teams mix the two: they generate validators *from* the contract, so the document and the runtime checks cannot disagree.

## A contract for creating and reading bookings

This is a trimmed version of the capstone contract. It was parsed with the \`yaml\` package, and its structure was checked with Redocly's OpenAPI linter. To stay short, it leaves out the \`500\` response and the headers that errors carry, such as \`WWW-Authenticate\` and \`Retry-After\`.

\`\`\`yaml
openapi: 3.1.2
info:
  title: Event Booking API
  version: 1.0.0
paths:
  /bookings:
    post:
      operationId: createBooking
      security:
        - apiKey: []
      parameters:
        - name: Idempotency-Key
          in: header
          required: true
          schema: { type: string, maxLength: 64 }
      requestBody:
        required: true
        content:
          application/json:
            schema: { $ref: "#/components/schemas/CreateBooking" }
      responses:
        "201":
          description: Booking created
          headers:
            Location:
              schema: { type: string }
          content:
            application/json:
              schema: { $ref: "#/components/schemas/Booking" }
        "400": { $ref: "#/components/responses/Problem" }
        "401": { $ref: "#/components/responses/Problem" }
        "403": { $ref: "#/components/responses/Problem" }
        "409": { $ref: "#/components/responses/Problem" }
        "413": { $ref: "#/components/responses/Problem" }
        "415": { $ref: "#/components/responses/Problem" }
        "422": { $ref: "#/components/responses/Problem" }
        "429": { $ref: "#/components/responses/Problem" }
  /bookings/{bookingId}:
    get:
      operationId: getBooking
      security:
        - apiKey: []
      parameters:
        - name: bookingId
          in: path
          required: true
          schema: { type: string, pattern: "^[0-9]+$" }
      responses:
        "200":
          description: The booking
          content:
            application/json:
              schema: { $ref: "#/components/schemas/Booking" }
        "401": { $ref: "#/components/responses/Problem" }
        "403": { $ref: "#/components/responses/Problem" }
        "404": { $ref: "#/components/responses/Problem" }
        "429": { $ref: "#/components/responses/Problem" }
components:
  securitySchemes:
    apiKey:
      type: apiKey
      in: header
      name: X-API-Key
  responses:
    Problem:
      description: An error, described as Problem Details
      content:
        application/problem+json:
          schema: { $ref: "#/components/schemas/Problem" }
  schemas:
    CreateBooking:
      type: object
      additionalProperties: false
      required: [eventId, seats]
      properties:
        eventId: { type: string, pattern: "^[0-9]+$" }
        seats: { type: integer, minimum: 1, maximum: 10 }
        note: { type: string, maxLength: 280 }
    Booking:
      type: object
      required: [id, eventId, seats, status]
      properties:
        id: { type: string }
        eventId: { type: string }
        seats: { type: integer }
        note: { type: string }
        status: { type: string, enum: [confirmed, cancelled] }
    Problem:
      type: object
      properties:
        type: { type: string }
        title: { type: string }
        status: { type: integer }
        detail: { type: string }
        instance: { type: string }
\`\`\`

Read it top-down:

- \`paths\` maps each URL template to its operations. Path parameters such as \`{bookingId}\` must be declared with \`in: path\` and \`required: true\`.
- \`requestBody\` declares the media type and schema of what the client sends. Note \`additionalProperties: false\`, which says unknown fields are not allowed. Lesson 6 enforces it at runtime.
- \`responses\` lists each status code the operation can return, including the errors, with their media types. The errors share one entry in \`components/responses\`. \`application/problem+json\` comes from Lesson 7.
- \`components/schemas\` holds reusable schemas, and \`$ref\` points at them. \`components/securitySchemes\` declares how clients authenticate. Here it is an API key in the \`X-API-Key\` header, and each operation opts in with \`security\`.
- \`operationId\` gives each operation a stable name that code generators use for method names. Renaming it breaks generated SDKs, even though the HTTP traffic is unchanged.

## Writing contracts that help clients

- **Document the errors, not just the happy path.** A client that knows \`POST /bookings\` can return \`409\` when an event is full can show a useful message. One that only knows \`201\` will show "something went wrong".
- **Separate input and output schemas.** \`CreateBooking\` has no \`id\` or \`status\` because the server owns those. Reusing one \`Booking\` schema for both directions is the documentation version of mass assignment.
- **Constrain everything you can**: string patterns and lengths, integer ranges, enums. Every constraint you document is one you can validate automatically, and one fewer surprise for clients.
- **Put examples in the document.** Examples are the part humans read first.
- **Lint the document in CI.** A validator catches structural errors, such as a security scheme with \`in: body\` (only \`query\`, \`header\` and \`cookie\` are allowed). A linter with house rules catches style drift, such as a missing \`operationId\` or a non-plural collection.

:::tip The contract is also a test oracle
In Lesson 20 you will check real responses from a running server against this exact document, so a handler that drifts from the contract fails the build.
:::`,
          keyTerms: [
            {
              term: "OpenAPI Specification",
              definition: "A vendor-neutral YAML/JSON format for describing HTTP APIs; 3.1 aligns its Schema Object with JSON Schema Draft 2020-12.",
            },
            {
              term: "Contract-first",
              definition: "Designing and reviewing the API description before implementing it, then testing the implementation against it.",
            },
            {
              term: "operationId",
              definition: "A unique, stable name for an operation that code generators use for method names.",
            },
          ],
          exercise: {
            type: "match",
            title: "Where does it go in the OpenAPI document?",
            prompt: "Match each thing you want to describe to the part of an OpenAPI 3.1 document where it belongs.",
            pairs: [
              ["The URL template /bookings/{bookingId} and its operations", "paths"],
              ["The schema a client must send when creating a booking", "requestBody"],
              ["The 201 and 422 outcomes and their media types", "responses"],
              ["A reusable Booking schema referenced with $ref", "components/schemas"],
              ["How clients authenticate, such as an API key header", "components/securitySchemes"],
              ["A stable name used by SDK generators for an operation", "operationId"],
            ],
            explain: "paths maps URL templates to operations; each operation has a requestBody and responses; reusable schemas and security schemes live under components; operationId names the operation.",
          },
          check: [
            {
              type: "single",
              prompt: "A team reuses one `Booking` schema, which includes `id`, `status` and `priceCents`, as both the request body for `POST /bookings` and the response. What is the main problem?",
              options: [
                "It tells clients they may set server-owned fields",
                "The document gets longer and slower for tools to parse",
                "Generated SDKs fail to compile with shared schemas",
                "OpenAPI 3.1 forbids one schema in two places",
              ],
              answer: 0,
              feedback: [
                "Correct. Separate input and output schemas, so the contract does not invite mass assignment of id, status or price.",
                "Sharing a schema makes the document shorter, not longer.",
                "Code generators handle shared schemas routinely.",
                "$ref exists precisely so schemas can be reused anywhere.",
              ],
              explain: "Input schemas should contain only client-writable fields. Reusing the output schema documents server-owned fields as writable.",
            },
            {
              type: "scenario",
              scenario: "Your OpenAPI document is generated from code annotations. A developer renames the response field `startsAt` to `startTime` in a refactor. The docs regenerate, CI passes, and a partner's integration breaks the next day.",
              prompt: "Which practice would most directly have caught this before release?",
              options: [
                "Upgrading the document from OpenAPI 3.1 to 3.2",
                "Adding more examples to the response schema",
                "Diffing the contract against the last release in CI",
                "Writing the document by hand in YAML instead of JSON",
              ],
              answer: 2,
              feedback: [
                "A newer spec version does not detect changes between your own releases.",
                "Examples help readers, but nothing compares them with the previous release.",
                "Correct. Treating the contract as reviewed, versioned and diffed makes a removed or renamed field visible as a breaking change.",
                "YAML and JSON describe the same document. The format is irrelevant.",
              ],
              explain: "Contract changes need review. A contract diff or contract test in CI turns silent breakage into a failed build.",
            },
          ],
          takeaways: [
            "An OpenAPI document is the machine-readable contract: docs, SDKs, validation and tests can all come from it.",
            "Contract-first puts API design discussions into a reviewable diff before code exists.",
            "Document errors, separate input and output schemas, and constrain every field you can.",
          ],
          resources: [
            {
              title: "OpenAPI Specification 3.1.2",
              url: "https://spec.openapis.org/oas/v3.1.2.html",
              note: "The version used in this course",
            },
            {
              title: "OpenAPI Specification versions",
              url: "https://spec.openapis.org/oas/",
              note: "All published versions, including 3.2",
            },
          ],
        },
        {
          id: "boundary-validation",
          title: "Request validation at the boundary",
          objectives: [
            "Parse request bodies into trusted values instead of passing raw input through",
            "Prevent mass assignment (OWASP API3:2023) with strict schemas and explicit field lists",
            "Return precise, field-level validation errors and enforce size and media-type limits",
          ],
          body: `Every request body is untrusted input from a program you did not write. It might be an old client version, a buggy integration, a fuzzing tool or an attacker. Validate it once, at the boundary, and turn it into a value your business logic can trust. Then nothing further in can be surprised.

## Parse, don't just check

There are two styles of validation:

- **Checking** looks at the raw object and says yes or no, then passes the *same raw object* on. Any field you forgot to check travels along with it.
- **Parsing** builds a *new* value that contains only the fields you declared, with the types you declared. Anything else is dropped or rejected.

Prefer parsing. It makes "what can reach the database?" a question about one schema, not about every line of every handler.

## Mass assignment, now part of API3:2023

The OWASP API Security Top 10 (2023 edition) lists **API3:2023 Broken Object Property Level Authorization**. It merges two 2019 categories: *Excessive Data Exposure* (returning properties the caller should not read) and *Mass Assignment* (accepting properties the caller should not write).

Mass assignment looks like this:

\`\`\`javascript
// Vulnerable: the client controls every column it can name.
app.post("/bookings", async (req, res) => {
  const booking = await db.bookings.insert({ ...req.body, userId: req.user.id });
  res.status(201).json(booking);
});
\`\`\`

The form only sends \`eventId\` and \`seats\`. But anyone can add \`"status": "confirmed", "priceCents": 0\` to the JSON, and the spread copies them straight into the row. Note that putting \`userId\` *last* happens to protect that one field. A similar line with the spread last would let the client book in somebody else's name. OWASP's advice is to allow changes only to the properties the client should update, and to avoid generic serialisation in both directions.

## A strict schema with Zod

Zod is a widely used TypeScript-first validation library that also works in plain JavaScript. Here it parses the create-booking request, and \`z.strictObject\` rejects unknown keys.

:::note Library version
This example was run with Zod 4 (4.6). \`z.strictObject\` and \`z.int()\` are Zod 4 APIs. If your project uses an older major version, check its documentation for the equivalents.
:::

\`\`\`javascript
// booking-validation.mjs: validate at the boundary, reject what you did not ask for.
import { z } from "zod";
import { HttpError } from "./http-helpers.mjs";

// Only fields the client may set. Server-owned fields such as
// status, priceCents and userId are deliberately absent.
export const CreateBooking = z.strictObject({
  eventId: z.string().regex(/^\\d+$/),
  seats: z.int().min(1).max(10),
  note: z.string().max(280).optional(),
});

// JSON Pointer (RFC 6901): "~" and "/" inside a key are escaped. "" means the whole body.
const pointer = (path) =>
  path.map((p) => "/" + String(p).replaceAll("~", "~0").replaceAll("/", "~1")).join("");

export function parseCreateBooking(body) {
  const result = CreateBooking.safeParse(body);
  if (result.success) return result.data;
  throw new HttpError(422, {
    title: "Unprocessable Content",
    detail: "The booking request has invalid or unexpected fields.",
    errors: result.error.issues.flatMap((issue) =>
      issue.code === "unrecognized_keys" // one issue lists every unknown key: report each
        ? issue.keys.map((key) => ({ pointer: pointer([...issue.path, key]), code: "unknown_field" }))
        : [{ pointer: pointer(issue.path), code: issue.code }],
    ),
  });
}
\`\`\`

And the handler uses it like this:

\`\`\`javascript
const input = parseCreateBooking(await readJson(req)); // throws 422 on any problem
const booking = createBooking({ ...input, userId: user.id, status: "confirmed" });
\`\`\`

Tested against a running server, a request with \`"status": "confirmed", "priceCents": 0\` gets this response:

\`\`\`json
{
  "type": "about:blank",
  "status": 422,
  "title": "Unprocessable Content",
  "detail": "The booking request has invalid or unexpected fields.",
  "errors": [
    { "pointer": "/status", "code": "unknown_field" },
    { "pointer": "/priceCents", "code": "unknown_field" }
  ]
}
\`\`\`

\`{"eventId": 7, "seats": 11}\` gives two errors, with pointers \`/eventId\` (a number instead of a string) and \`/seats\` (above the maximum). Each pointer is a JSON Pointer (RFC 6901), so a client can highlight the right form field. Zod reports all unknown keys as one issue, so the code turns each key into its own error.

## Reject or strip unknown fields?

There are two defensible policies:

- **Reject (422)**, as above. Clients learn immediately that a field is ignored. A typo like \`"seat": 2\` fails loudly instead of silently booking the default. It is the safer default for write endpoints.
- **Strip silently** (Zod's default \`z.object\`). This is more tolerant of clients sending extra data, such as a whole object they just read. It is still safe against mass assignment, because the stripped fields never reach your code.

What is never acceptable is the third option: *passing unknown fields through*. Whichever you choose, write it in the contract (\`additionalProperties: false\` for reject).

## Beyond shape: limits and semantics

Schema validation is the first layer, not the only one.

- **Size limits before parsing.** The \`readJson\` helper (Lesson 7) refuses bodies over 16 KB with \`413\` *before* calling \`JSON.parse\`, so a 500 MB body cannot exhaust memory. That is OWASP API4:2023, Unrestricted Resource Consumption.
- **Media type.** Accept only the types you document, and answer \`415\` otherwise.
- **Bounded strings and arrays.** Every string needs a \`max\`, and every array needs a \`max\` length. Unbounded fields become storage-cost and denial-of-service problems.
- **Business rules after shape.** "Seats must not exceed remaining capacity" needs the database, so it comes after parsing. Check and book in one statement (Lesson 15), and answer \`409 Conflict\` if it fails.
- **Output filtering too.** Build response objects from an explicit list of fields (\`{ id, eventId, seats, status }\`), never by serialising the database row. That closes the *read* half of API3.

:::warning Client-side validation is a convenience
Validation in the browser or mobile app improves the user experience. It protects nothing, because any HTTP client can skip it. The server-side schema is the security control.
:::`,
          keyTerms: [
            {
              term: "Mass assignment",
              definition: "Copying client-supplied fields into a model without an allow-list, letting clients set fields they should not.",
            },
            {
              term: "API3:2023",
              definition: "OWASP Broken Object Property Level Authorization: reading or writing object properties the caller should not access.",
            },
            {
              term: "JSON Pointer",
              definition: "RFC 6901 syntax such as /seats or /items/0/name identifying a location in a JSON document.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "A strict booking validator",
            prompt: `Write \`validateCreateBooking(body)\` without a library. It receives the parsed JSON body as a plain object.

Allowed fields: \`eventId\` (required, a string of digits), \`seats\` (required, an integer from 1 to 10) and \`note\` (optional, a string of at most 280 characters).

- If everything is valid, return \`{ ok: true, value }\`, where \`value\` contains **only** the allowed fields that were present.
- Otherwise return \`{ ok: false, problem }\`, where \`problem\` is \`{ type: "about:blank", status: 422, title: "Unprocessable Content", errors }\`. \`errors\` is an array of \`{ pointer, code }\` with \`pointer\` like \`"/seats"\`. In a field name, write \`~\` as \`~0\` and \`/\` as \`~1\`, as RFC 6901 requires. Use code \`"unknown_field"\` for each field that is not allowed, \`"required"\` for a missing required field, and \`"invalid"\` for a wrong type or range.
- If \`body\` is not a plain object (null, an array or a primitive), return one error with pointer \`""\` and code \`"invalid"\`.

Report errors in this order: unknown fields (in the body's key order), then \`eventId\`, \`seats\`, \`note\`.`,
            starter: `function validateCreateBooking(body) {
  // your code
}
`,
            solution: `function validateCreateBooking(body) {
  const fail = (errors) => ({ ok: false, problem: { type: "about:blank", status: 422, title: "Unprocessable Content", errors } });
  if (body === null || typeof body !== "object" || Array.isArray(body)) return fail([{ pointer: "", code: "invalid" }]);
  const allowed = ["eventId", "seats", "note"];
  const errors = [];
  for (const key of Object.keys(body)) {
    if (!allowed.includes(key)) errors.push({ pointer: "/" + key.replaceAll("~", "~0").replaceAll("/", "~1"), code: "unknown_field" });
  }
  if (!("eventId" in body)) errors.push({ pointer: "/eventId", code: "required" });
  else if (typeof body.eventId !== "string" || !/^\\d+$/.test(body.eventId)) errors.push({ pointer: "/eventId", code: "invalid" });
  if (!("seats" in body)) errors.push({ pointer: "/seats", code: "required" });
  else if (!Number.isInteger(body.seats) || body.seats < 1 || body.seats > 10) errors.push({ pointer: "/seats", code: "invalid" });
  if ("note" in body && (typeof body.note !== "string" || body.note.length > 280)) errors.push({ pointer: "/note", code: "invalid" });
  if (errors.length) return fail(errors);
  const value = { eventId: body.eventId, seats: body.seats };
  if ("note" in body) value.note = body.note;
  return { ok: true, value };
}
`,
            tests: [
              {
                name: "accepts a valid booking",
                check: "JSON.stringify(validateCreateBooking({eventId:'7', seats:2})) === JSON.stringify({ok:true, value:{eventId:'7', seats:2}})",
              },
              {
                name: "keeps an optional note",
                check: "validateCreateBooking({eventId:'7', seats:2, note:'aisle'}).value.note === 'aisle'",
              },
              {
                name: "rejects server-owned fields (mass assignment)",
                check: "JSON.stringify(validateCreateBooking({eventId:'7', seats:2, status:'confirmed', priceCents:0}).problem.errors) === JSON.stringify([{pointer:'/status', code:'unknown_field'}, {pointer:'/priceCents', code:'unknown_field'}])",
              },
              {
                name: "problem has Problem Details members",
                check: "(() => { const p = validateCreateBooking({}).problem; return p.type === 'about:blank' && p.status === 422 && p.title === 'Unprocessable Content'; })()",
              },
              {
                name: "missing fields are required errors",
                check: "JSON.stringify(validateCreateBooking({}).problem.errors) === JSON.stringify([{pointer:'/eventId', code:'required'}, {pointer:'/seats', code:'required'}])",
              },
              {
                name: "wrong types and ranges are invalid",
                check: "JSON.stringify(validateCreateBooking({eventId:7, seats:2.5, note:5}).problem.errors.map(e => [e.pointer, e.code])) === JSON.stringify([['/eventId','invalid'], ['/seats','invalid'], ['/note','invalid']])",
              },
              {
                name: "seats above 10 is invalid",
                check: "validateCreateBooking({eventId:'7', seats:11}).ok === false",
              },
              {
                name: "seats of 0 or below is invalid",
                check: "[0, -1].every(seats => { const r = validateCreateBooking({eventId:'7', seats}); return r.ok === false && r.problem.errors.length === 1 && r.problem.errors[0].pointer === '/seats' && r.problem.errors[0].code === 'invalid'; })",
              },
              {
                name: "eventId must be only digits",
                check: "['abc', '7 OR 1=1', ''].every(eventId => { const r = validateCreateBooking({eventId, seats:1}); return r.ok === false && r.problem.errors[0].pointer === '/eventId' && r.problem.errors[0].code === 'invalid'; })",
              },
              {
                name: "special characters in a pointer are escaped",
                check: "validateCreateBooking({eventId:'7', seats:1, 'a/b~c':1}).problem.errors[0].pointer === '/a~1b~0c'",
              },
              {
                name: "long note is invalid",
                check: "validateCreateBooking({eventId:'7', seats:1, note:'x'.repeat(281)}).problem.errors[0].pointer === '/note'",
              },
              {
                name: "non-object body",
                check: "[[1], null, 'text', 5].every(b => { const r = validateCreateBooking(b); return r.ok === false && r.problem.errors.length === 1 && r.problem.errors[0].pointer === '' && r.problem.errors[0].code === 'invalid'; })",
              },
            ],
            hints: [
              "Check for a plain object first and return early.",
              "Loop over Object.keys(body) to find unknown fields before checking the known ones.",
              "Build `value` from the allowed fields explicitly rather than copying `body`.",
            ],
          },
          check: [
            {
              type: "debug",
              prompt: "This handler lets clients book seats. Click the line that allows mass assignment.",
              language: "javascript",
              code: `async function createBooking(req, res) {
  const body = await readJson(req);
  if (!Number.isInteger(body.seats)) throw new HttpError(422);
  const row = { userId: req.user.id, status: "pending", ...body };
  const saved = insertBooking(row);
  send(res, 201, { id: saved.id, seats: saved.seats });
}`,
              answerLine: 4,
              fix: "  const row = { userId: req.user.id, status: \"pending\", eventId: body.eventId, seats: body.seats };",
              explain: "Spreading the body last lets the client overwrite userId and status. Build the row from an explicit list of client-writable fields.",
            },
            {
              type: "single",
              prompt: "Why does the course's `readJson` helper check the body size before calling `JSON.parse`?",
              options: [
                "JSON.parse cannot read bodies larger than 16 KB",
                "A huge body would use memory and CPU before validation",
                "Size checks only work on raw bytes, not on parsed objects",
                "RFC 9110 requires every server to limit bodies to 16 KB",
              ],
              answer: 1,
              feedback: [
                "JSON.parse can handle large inputs. The limit is a policy choice, not a parser limit.",
                "Correct. Rejecting oversized bodies with 413 before buffering and parsing them is a resource-consumption defence (API4:2023).",
                "You could measure a parsed object, but by then the cost has already been paid.",
                "RFC 9110 defines 413 but does not set any size limit. Limits are yours to choose.",
              ],
              explain: "Bound the cost of a request before doing expensive work on it.",
            },
          ],
          takeaways: [
            "Parse untrusted input into a new value containing only declared fields; never pass raw bodies through.",
            "Reject (or strip) unknown fields, but never pass them through; reject by default on writes.",
            "Validation includes size limits, media types and business rules, and the server-side check is the security control.",
          ],
          resources: [
            {
              title: "OWASP API3:2023 Broken Object Property Level Authorization",
              url: "https://api-security.owasp.org/editions/2023/en/0xa3-broken-object-property-level-authorization/",
              note: "Mass assignment and excessive data exposure",
            },
            {
              title: "Zod documentation",
              url: "https://zod.dev/",
              note: "The validation library used in the example",
            },
          ],
        },
        {
          id: "problem-details",
          title: "Error responses with Problem Details",
          objectives: [
            "Structure error responses with RFC 9457 Problem Details and the application/problem+json media type",
            "Define custom problem types and extension members that clients can rely on",
            "Keep implementation details out of error responses while keeping them in logs",
          ],
          body: `Every API eventually returns errors. Without a standard shape, each endpoint invents its own: \`{"error": "bad"}\` here, \`{"message": ..., "code": 17}\` there, an HTML error page from the proxy somewhere else. Clients end up with a special case per endpoint. RFC 9457, *Problem Details for HTTP APIs*, published in July 2023 and obsoleting RFC 7807, gives you one shape for all of them.

## The format

A problem details response uses the media type \`application/problem+json\` (there is also \`application/problem+xml\`). The body is a JSON object with five standard members, all optional:

| Member | Meaning |
|---|---|
| \`type\` | A URI reference identifying the *kind* of problem. Clients use it as the primary identifier. If absent, it is assumed to be \`"about:blank"\` |
| \`title\` | A short, human-readable summary of the problem type. It should not change between occurrences, except for localisation |
| \`status\` | The HTTP status code, as a number. It is advisory, so it must match the real status line |
| \`detail\` | A human-readable explanation of *this* occurrence, focused on helping the client fix the problem |
| \`instance\` | A URI reference identifying this specific occurrence, such as a support or log reference |

When \`type\` is \`about:blank\`, the problem has no meaning beyond the status code, and the \`title\` should be the standard reason phrase ("Not Found", "Unprocessable Content").

For errors that clients need to handle specifically, define your own problem types with a URI you control:

\`\`\`json
{
  "type": "https://api.example.test/problems/event-full",
  "title": "Event is full",
  "status": 409,
  "detail": "Only 3 seats remain for event 42; you asked for 4.",
  "instance": "/bookings/requests/7f3c",
  "remainingSeats": 3
}
\`\`\`

\`remainingSeats\` is an **extension member**. The RFC allows problem types to add members, and clients MUST ignore extensions they do not recognise. That is what lets you add fields later without breaking anyone. The \`errors\` array of field pointers from Lesson 6 is another extension.

:::tip Make the type URI resolve
The \`type\` URI does not have to be fetchable, but it is good practice if it leads to human-readable documentation. Treat type URIs as part of your contract: once published, they are identifiers that clients \`switch\` on.
:::

## What not to put in a problem

RFC 9457's security considerations warn against exposing implementation details such as a stack dump through the HTTP interface. \`detail\` is for the client's next step, not for your debugging. Compare:

- Leaky: \`"detail": "SQLITE_CONSTRAINT: UNIQUE failed: bookings.user_id, bookings.event_id at /srv/app/db.js:42"\`. It reveals your database engine, schema and file layout.
- Helpful: \`"detail": "You already have a booking for this event."\` with \`type\` \`.../problems/duplicate-booking\` and \`status\` \`409\`.

Keep the full error, with stack and query, in your server logs, correlated with the \`instance\` value or a request ID.

## The shared helpers

Every server example in this course uses these helpers. They were executed in every module's test suite.

\`\`\`javascript
// http-helpers.mjs: small helpers shared by every handler in this course.
export function send(res, status, body, headers = {}) {
  const hasBody = body !== undefined && status !== 204 && status !== 304;
  const text = hasBody ? JSON.stringify(body) : undefined; // first: if this throws, nothing was sent
  res.writeHead(status, {
    ...(hasBody ? { "Content-Type": "application/json" } : {}),
    ...headers,
  });
  res.end(text);
}

// RFC 9457 Problem Details. "type" defaults to about:blank, whose
// title should be the standard reason phrase for the status code.
export function problem(res, status, fields = {}, headers = {}) {
  const text = JSON.stringify({ type: "about:blank", status, ...fields });
  res.writeHead(status, { "Content-Type": "application/problem+json", ...headers });
  res.end(text);
}

export class HttpError extends Error {
  constructor(status, fields = {}, headers = {}) {
    super(fields.title || \`HTTP \${status}\`);
    this.status = status;
    this.fields = fields;
    this.headers = headers;
  }
}

// Parse the request target. One that is not a valid URL is a client error.
export function parseUrl(req) {
  try {
    // A client may also send the whole URL as the target: GET http://host/events/1
    return new URL(req.url.startsWith("/") ? \`http://localhost\${req.url}\` : req.url);
  } catch {
    throw new HttpError(400, { title: "Bad Request", detail: "Invalid request target." });
  }
}

// Media types are case-insensitive (RFC 9110 §8.3.1).
export function requireMediaType(req, accept) {
  const type = (req.headers["content-type"] || "").split(";")[0].trim().toLowerCase();
  if (type !== accept) throw new HttpError(415, { title: "Unsupported Media Type" });
}

// Read and parse a JSON body, enforcing a media type and a size limit.
export async function readJson(req, { limit = 16 * 1024, accept = "application/json" } = {}) {
  requireMediaType(req, accept);
  if (Number(req.headers["content-length"]) > limit) throw new HttpError(413, { title: "Content Too Large" });
  let size = 0;
  const chunks = [];
  // Without destroyOnReturn: false, leaving the loop early cuts the connection before the 413 is sent.
  for await (const chunk of req.iterator({ destroyOnReturn: false })) {
    size += chunk.length; // a chunked body has no Content-Length, so count as well
    if (size > limit) throw new HttpError(413, { title: "Content Too Large" });
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    throw new HttpError(400, { title: "Bad Request", detail: "Body is not valid JSON." });
  }
}

// Wrap a handler so thrown HttpErrors become Problem Details and
// anything unexpected becomes a generic 500 with no internals leaked.
export function withErrors(handler, log = console.error) {
  return async (req, res) => {
    try {
      await handler(req, res);
    } catch (err) {
      const expected = err instanceof HttpError;
      if (!expected) log(err);
      if (res.headersSent) return res.destroy(); // too late to send an error body
      if (expected) return problem(res, err.status, err.fields, err.headers);
      problem(res, 500, { title: "Internal Server Error" });
    }
  };
}
\`\`\`

How it fits together:

- Handlers **throw** \`HttpError\` for expected failures, such as a validation problem, a missing precondition or a rate limit. They never format error bodies themselves, so every error has the same shape.
- \`withErrors\` turns an \`HttpError\` into a Problem Details response, including any extra headers such as \`Retry-After\` or \`WWW-Authenticate\`.
- Anything *else* thrown is a bug or an outage. The client gets a bare \`500\` with \`title: "Internal Server Error"\` and nothing more. The real error goes to the log function. A test checks that a thrown \`SQLITE_CONSTRAINT …\` message reaches the log and not the response.
- \`readJson\` enforces the media type (\`415\`), a size limit (\`413\`) and JSON syntax (\`400\`) in that order, before any business logic sees the body. Each handler names the one media type it accepts.
- After a \`413\`, Node.js discards the rest of the body, so the client can still read the answer. A proxy may cut the connection instead, so test with a body just over the limit.
- \`send\` and \`problem\` build the text before they write the headers. If a handler fails after the headers have gone out, no error body can follow, so \`withErrors\` closes the connection.

## Errors from other layers

Your Node process is not the only thing that can answer. A reverse proxy might return an HTML \`502\`, and a gateway might return its own \`429\`. Clients should therefore check the \`Content-Type\` before parsing an error body as Problem Details, and fall back to the status code alone. When you control the gateway, configure it to emit \`application/problem+json\` too. One error format end to end is worth the configuration effort.

:::note Status in two places
The \`status\` member duplicates the status line on purpose. It survives when a body is logged or forwarded without its headers. The RFC notes that generic HTTP software will not look at it, so the real status line is what counts. Always make them match.
:::`,
          keyTerms: [
            {
              term: "Problem Details",
              definition: "RFC 9457 JSON (or XML) format for HTTP API errors, with type, title, status, detail and instance members.",
            },
            {
              term: "about:blank",
              definition: "The default problem type, meaning the problem has no semantics beyond the HTTP status code.",
            },
            {
              term: "Extension member",
              definition: "An extra member a problem type defines; clients must ignore ones they do not recognise.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Map internal errors to safe Problem Details",
            prompt: `Write \`toProblem(err)\`, which turns an internal error object into a response modelled as \`{ status, headers, body }\`.

- If \`err.kind === "validation"\`: status 422, body \`{ type: "about:blank", title: "Unprocessable Content", status: 422, errors: err.errors }\`.
- If \`err.kind === "event_full"\`: status 409, body \`{ type: "https://api.example.test/problems/event-full", title: "Event is full", status: 409, detail: "Only N seats remain.", remainingSeats: N }\`, where N is \`err.remaining\`.
- If \`err.kind === "rate_limited"\`: status 429, body with \`type: "about:blank"\`, \`title: "Too Many Requests"\`, \`status: 429\`, and a \`Retry-After\` header set to \`String(err.retryAfter)\`.
- Anything else: status 500, body \`{ type: "about:blank", title: "Internal Server Error", status: 500 }\` and **nothing else**. No message, stack or SQL may leak.

Every response has \`headers["Content-Type"] === "application/problem+json"\`.`,
            starter: `function toProblem(err) {
  // your code
}
`,
            solution: `function toProblem(err) {
  const make = (status, body, extra = {}) => ({ status, headers: { "Content-Type": "application/problem+json", ...extra }, body: { ...body, status } });
  const kind = err && err.kind;
  if (kind === "validation") return make(422, { type: "about:blank", title: "Unprocessable Content", errors: err.errors });
  if (kind === "event_full") return make(409, { type: "https://api.example.test/problems/event-full", title: "Event is full", detail: \`Only \${err.remaining} seats remain.\`, remainingSeats: err.remaining });
  if (kind === "rate_limited") return make(429, { type: "about:blank", title: "Too Many Requests" }, { "Retry-After": String(err.retryAfter) });
  return make(500, { type: "about:blank", title: "Internal Server Error" });
}
`,
            tests: [
              {
                name: "validation becomes 422 with errors",
                check: "(() => { const r = toProblem({kind:'validation', errors:[{pointer:'/seats'}]}); return r.status === 422 && r.body.status === 422 && r.body.type === 'about:blank' && r.body.title === 'Unprocessable Content' && r.body.errors[0].pointer === '/seats'; })()",
              },
              {
                name: "content type is problem+json",
                check: "toProblem({kind:'validation', errors:[]}).headers['Content-Type'] === 'application/problem+json' && toProblem(new Error('x')).headers['Content-Type'] === 'application/problem+json'",
              },
              {
                name: "custom type with extension member",
                check: "(() => { const r = toProblem({kind:'event_full', remaining:3}), b = r.body; return r.status === 409 && b.title === 'Event is full' && b.type === 'https://api.example.test/problems/event-full' && b.remainingSeats === 3 && b.status === 409 && b.detail === 'Only 3 seats remain.'; })()",
              },
              {
                name: "429 carries Retry-After",
                check: "(() => { const r = toProblem({kind:'rate_limited', retryAfter:30}); return r.status === 429 && r.headers['Retry-After'] === '30' && r.body.status === 429 && r.body.type === 'about:blank' && r.body.title === 'Too Many Requests'; })()",
              },
              {
                name: "unknown errors leak nothing",
                check: "(() => { const b = toProblem({message:'SQLITE_CONSTRAINT at db.js:42', stack:'...'}).body; return Object.keys(b).sort().join() === 'status,title,type' && b.type === 'about:blank' && b.title === 'Internal Server Error' && b.status === 500; })()",
              },
              {
                name: "handles a null error",
                check: "toProblem(null).status === 500",
              },
            ],
            hints: [
              "A small helper that builds `{ status, headers, body }` keeps the four branches short.",
              "For the 500 case, build the body from scratch; never copy fields from `err`.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A problem response has no `type` member. How should a client interpret it?",
              options: [
                "As invalid, because type is required by RFC 9457",
                "As a server bug, and retry the same request at once",
                "As a validation error, because that is the most common",
                "As about:blank, meaning only the status code has meaning",
              ],
              answer: 3,
              feedback: [
                "All members are optional in RFC 9457; a missing type has a defined default.",
                "A missing type says nothing about retrying. The status code decides that.",
                "The status code, not a guess, tells the client what kind of failure occurred.",
                "Correct. RFC 9457 says that when type is absent it is assumed to be \"about:blank\".",
              ],
              explain: "about:blank is the default type: the problem carries no semantics beyond the HTTP status.",
            },
            {
              type: "multi",
              prompt: "Which of these belong in a Problem Details response for a duplicate booking? Select all that apply.",
              options: [
                "A type URI such as https://api.example.test/problems/duplicate-booking",
                "The SQL error and the file and line where it was raised",
                "A detail such as \"You already have a booking for this event.\"",
                "A status member equal to the HTTP status code, 409",
                "The full request headers, echoed back for debugging",
              ],
              answers: [0, 2, 3],
              feedback: [
                "Yes. A stable type URI lets clients handle this case specifically.",
                "No. RFC 9457 warns against exposing implementation details; keep them in logs.",
                "Yes. detail should help the client fix or understand the problem.",
                "Yes. status is advisory but must match the real status line.",
                "No. Echoed headers can include credentials. Keep a redacted copy in your logs instead.",
              ],
              explain: "Problem bodies tell the client what happened and what to do next, never how your internals failed.",
            },
          ],
          takeaways: [
            "Use application/problem+json with type, title, status, detail and instance for every error.",
            "Define stable type URIs for errors clients must handle, and add extension members freely; clients ignore unknown ones.",
            "Throw typed errors in handlers, format them in one place, and send unexpected failures as a bare 500.",
          ],
          resources: [
            {
              title: "RFC 9457: Problem Details for HTTP APIs",
              url: "https://www.rfc-editor.org/rfc/rfc9457.html",
              note: "The standard, including security considerations",
            },
          ],
        },
        {
          id: "versioning-evolution",
          title: "Versioning, evolution and deprecation",
          objectives: [
            "Classify API changes as breaking or non-breaking, including the enum and tolerant-reader traps",
            "Compare URL, header and media-type versioning",
            "Announce deprecation in-band with the Deprecation (RFC 9745), Sunset (RFC 8594) and Link headers",
          ],
          body: `Once an API has clients you do not control, such as mobile apps that update slowly, partner integrations or scripts somebody wrote two years ago, every change is a negotiation. Good API teams make most changes *without* a new version, and make the rare breaking change slowly and loudly.

## Breaking vs non-breaking

A change is breaking if a correctly written existing client can fail because of it. The usual classification:

| Usually safe (additive) | Breaking |
|---|---|
| Adding a new endpoint | Removing or renaming an endpoint or field |
| Adding an *optional* request field | Adding a *required* request field or parameter |
| Adding a response field | Changing a field's type (\`"42"\` to \`42\`) |
| Adding a new optional query parameter | Tightening validation (\`max\` 280 to 140) |
| Adding a new problem \`type\` for a new situation | Changing the meaning of a status code or a field |
| Relaxing validation | Changing the default sort order or page size clients rely on |

Two rows hide a trap.

**Adding a response field** is only safe if clients ignore unknown fields. That is the "tolerant reader" principle. Problem Details requires it for extensions, and you should state it in your API guidelines for all responses. Clients that validate responses with \`additionalProperties: false\` break on every additive change.

**Adding an enum value** is breaking for clients that \`switch\` over the values without a default branch. If a client's code assumes \`status\` is \`confirmed\` or \`cancelled\`, a new \`waitlisted\` value can crash it. Say in the contract that enums are open ("clients must handle unknown values"), or treat new values as breaking.

## Evolve without versions where you can

- Add new fields rather than changing old ones. Use \`startsAt\` (ISO 8601) next to the old \`date\`, and deprecate \`date\`.
- Make new request fields optional, with a default that preserves old behaviour.
- Use content negotiation or a new resource for a genuinely different representation, rather than mutating the old one.
- Run contract tests (Lesson 20) against the *previous* version of your OpenAPI document. A tool that diffs two contracts can flag removed fields and new required parameters in code review.

## When you must break: versioning schemes

| Scheme | Example | Trade-off |
|---|---|---|
| URL path | \`/v2/bookings\` | Very visible, easy to route and cache. It encourages big-bang versions of everything |
| Header | \`Api-Version: 2026-12-01\` | Keeps URLs stable and allows fine-grained, date-based versions. Easy for clients to forget |
| Media type | \`Accept: application/vnd.example.booking.v2+json\` | Most "pure" HTTP. Hardest for clients and tools |

No scheme is standard. Path versions are the most common in public APIs because they are obvious in logs and documentation. Whatever you choose, keep version numbers coarse and rare, and never break within a version.

## Deprecating in-band

Documentation and emails reach the humans. HTTP headers reach the *code*, and the monitoring and client libraries that can warn developers automatically. Two IETF specifications cover this:

- **\`Deprecation\`**, RFC 9745 (Proposed Standard, March 2025). Its value is a Structured Field Date: \`@\` followed by Unix seconds. It says when the resource was, or will be, deprecated. A deprecated resource still works, but clients should migrate.
- **\`Sunset\`**, RFC 8594 (Informational, May 2019). Its value is an HTTP-date. It says when the resource is expected to become unresponsive. RFC 9745 says the sunset must not be earlier than the deprecation date.

You can also send a \`Link\` with \`rel="deprecation"\` (registered by RFC 9745) to point at migration documentation. This helper sets all three. It was tested on a running server, including a check that the sunset is not before the deprecation date.

\`\`\`javascript
// deprecation.mjs: announce a deprecation in-band, on every response.
const deprecatedAt = Date.UTC(2026, 11, 1); // 1 Dec 2026, when we deprecated it
const sunsetAt = Date.UTC(2027, 5, 30, 23, 59, 59); // planned shutdown

export function deprecationHeaders() {
  return {
    // RFC 9745: a Structured Field Date, "@" + Unix seconds.
    Deprecation: \`@\${Math.floor(deprecatedAt / 1000)}\`,
    // RFC 8594: an HTTP-date. Must not be earlier than the deprecation date.
    Sunset: new Date(sunsetAt).toUTCString(),
    Link: '</docs/migrate-to-v2>; rel="deprecation"; type="text/html"',
  };
}
\`\`\`

Notice the two different date formats: \`Deprecation: @1796083200\` and \`Sunset: Wed, 30 Jun 2027 23:59:59 GMT\`. RFC 9745 acknowledges this difference and attributes it to history.

## A deprecation playbook

1. Ship the replacement. Make sure it is documented and has had time to settle.
2. Start sending \`Deprecation\`, \`Sunset\` and \`Link\` on the old endpoint. Announce the dates through your usual channels.
3. **Measure.** Log which API keys still call the deprecated endpoint, and contact them directly.
4. As the sunset approaches, consider short planned "brownouts" that return errors for a few minutes, so forgotten clients surface while there is still time.
5. After the sunset, return \`410 Gone\` with a Problem Details body pointing at the migration guide, rather than a confusing \`404\`.

:::note Draft vs standard
Before RFC 9745 was published, many APIs sent \`Deprecation: true\` from earlier Internet-Drafts. The published RFC uses the \`@<seconds>\` date form. If you consume third-party APIs, expect to see both.
:::`,
          keyTerms: [
            {
              term: "Breaking change",
              definition: "A change that can make a correctly written existing client fail.",
            },
            {
              term: "Tolerant reader",
              definition: "A client that ignores fields it does not recognise, so additive changes do not break it.",
            },
            {
              term: "Sunset header",
              definition: "RFC 8594 header giving the HTTP-date when a resource is expected to become unresponsive.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Breaking or additive?",
            prompt: "Classify each change to a published booking API. Assume clients follow your documented rules: they ignore unknown response fields, but nothing else.",
            categories: ["Usually safe", "Breaking"],
            items: [
              {
                text: "Add a new optional `note` field to the create-booking request",
                category: "Usually safe",
              },
              {
                text: "Add a `createdAt` field to booking responses",
                category: "Usually safe",
              },
              {
                text: "Add a new endpoint `GET /venues`",
                category: "Usually safe",
              },
              {
                text: "Raise the maximum length of `note` from 140 to 280",
                category: "Usually safe",
              },
              {
                text: "Make the `note` field required",
                category: "Breaking",
              },
              {
                text: "Change `seats` from a number to a string",
                category: "Breaking",
              },
              {
                text: "Rename `startsAt` to `startTime`",
                category: "Breaking",
              },
              {
                text: "Lower the maximum `seats` per booking from 10 to 4",
                category: "Breaking",
              },
            ],
            explain: "Adding optional inputs, new outputs (for tolerant readers) and new endpoints, or relaxing validation, does not break correct clients. Adding requirements, changing types, renaming and tightening validation all can.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A booking's `status` has always been `confirmed` or `cancelled`. You add `waitlisted`. A partner's app crashes on bookings with the new value.",
              prompt: "What is the best lesson to draw?",
              options: [
                "New enum values must always ship under a new URL version",
                "Enum values can never be added after an API is published",
                "Adding an enum value breaks clients that assume a closed set",
                "The partner should have pinned an older OpenAPI version",
              ],
              answer: 2,
              feedback: [
                "A new major version for one value is heavy. Documenting open enums avoids it.",
                "Too strong. Enums can grow if the contract says clients must handle unknown values.",
                "Correct. Either document enums as open from day one, or treat new values as breaking changes.",
                "The OpenAPI version describes the document format, not your API's evolution.",
              ],
              explain: "Additive changes are only safe when clients are tolerant readers, and that includes unknown enum values.",
            },
            {
              type: "single",
              prompt: "Which pair of headers correctly announces that `/v1/events` was deprecated on 1 December 2026 and will stop working after 30 June 2027?",
              options: [
                "`Deprecation: Wed, 30 Jun 2027 23:59:59 GMT` and `Sunset: @1796083200`",
                "`Deprecation: @1796083200` and `Sunset: Wed, 30 Jun 2027 23:59:59 GMT`",
                "`Deprecation: true` and `Sunset: 2027-06-30`",
                "`Sunset: @1796083200` and `Link: </v2>; rel=\"next\"`",
              ],
              answer: 1,
              feedback: [
                "The formats and the dates are swapped.",
                "Correct. RFC 9745 uses a Structured Field Date (@ plus Unix seconds), and RFC 8594 uses an HTTP-date.",
                "`true` comes from earlier drafts, and Sunset needs an HTTP-date, not an ISO date.",
                "Sunset uses an HTTP-date, and rel=\"next\" is for pagination, not migration documentation.",
              ],
              explain: "Deprecation: @<unix-seconds> (RFC 9745); Sunset: <HTTP-date> (RFC 8594), not earlier than the deprecation date.",
            },
          ],
          takeaways: [
            "Most changes can be additive; make clients tolerant readers and document enums as open.",
            "When you must break, version coarsely and rarely, and never break within a version.",
            "Announce deprecation in-band with Deprecation, Sunset and Link, measure remaining callers, then retire with 410.",
          ],
          resources: [
            {
              title: "RFC 9745: The Deprecation HTTP Response Header Field",
              url: "https://www.rfc-editor.org/rfc/rfc9745.html",
              note: "Proposed Standard, March 2025",
            },
            {
              title: "RFC 8594: The Sunset HTTP Header Field",
              url: "https://www.rfc-editor.org/rfc/rfc8594.html",
              note: "Informational, May 2019",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A `PATCH /users/me` handler validates the body with a schema that allows `displayName` and `avatarUrl`, then runs `db.users.update(req.user.id, req.body)`.",
            prompt: "Is the endpoint protected against mass assignment?",
            options: [
              "Yes, because the user can only update their own row",
              "No: PATCH requests can never be validated safely",
              "No: it saves the raw body, not the parsed value",
              "Yes, because the schema runs before the update",
            ],
            answer: 2,
            feedback: [
              "Ownership is a different check. Mass assignment is about which fields of that row change.",
              "PATCH bodies validate like any other. The problem is what reaches the update.",
              "Correct. Pass the validator's output, containing only declared fields, to the update. Otherwise a role or isAdmin field can slip through.",
              "Validating the raw body without using the parsed result protects nothing if the schema strips unknown fields rather than rejecting them.",
            ],
            explain: "Parse, don't just check: the database must only ever see the validated value.",
          },
          {
            type: "fill",
            prompt: "RFC 9457 registers a media type for JSON error bodies. Complete it: application/____+json.",
            accept: ["problem"],
            explain: "The media types are application/problem+json and application/problem+xml.",
          },
          {
            type: "single",
            prompt: "In OpenAPI 3.1, what does `additionalProperties: false` on a request schema tell clients and validators?",
            options: [
              "Fields not listed in properties are rejected",
              "Properties are optional unless listed in required",
              "Clients must ignore unknown response fields",
              "The schema may not be reused through $ref",
            ],
            answer: 0,
            feedback: [
              "Correct. It is the JSON Schema way to say unknown fields make the instance invalid.",
              "That is the default behaviour of properties versus required, and unrelated.",
              "It constrains the instance being validated, here the request, not client behaviour on responses.",
              "Reuse through $ref is unaffected.",
            ],
            explain: "additionalProperties: false documents and enforces the \"reject unknown fields\" policy.",
          },
          {
            type: "debug",
            prompt: "This error handler is meant to return safe Problem Details. Click the line that leaks implementation details.",
            language: "javascript",
            code: `function onError(err, res) {
  if (err instanceof HttpError) return problem(res, err.status, err.fields);
  log.error({ err });
  problem(res, 500, { title: "Internal Server Error", detail: err.stack });
}`,
            answerLine: 4,
            fix: "  problem(res, 500, { title: \"Internal Server Error\" });",
            explain: "The stack trace reveals file paths, libraries and sometimes data. Log it on the server and send a generic 500.",
          },
          {
            type: "scenario",
            scenario: "You plan to retire `/v1/bookings`. Usage logs show 40 API keys still calling it, three weeks before the sunset date.",
            prompt: "What is the most effective next step?",
            options: [
              "Return 200 with a warning in the body after sunset",
              "Contact those keys' owners and plan short brownouts",
              "Remove the Deprecation header so clients stop warning",
              "Move the sunset date earlier to force migration",
            ],
            answer: 1,
            feedback: [
              "After sunset, a 410 with a migration link is clearer than a false success.",
              "Correct. Measured, direct outreach plus planned brownouts surface forgotten clients while there is still time.",
              "Hiding the warning makes it less likely that anyone migrates.",
              "Moving the date earlier breaks trust and the clients at the same time.",
            ],
            explain: "Deprecation headers reach code. Usage measurement and direct contact reach the people who must act.",
          },
          {
            type: "multi",
            prompt: "Which of these are breaking changes for clients that ignore unknown response fields? Select all that apply.",
            options: [
              "Adding a new required query parameter to GET /events",
              "Adding a `venue` object to event responses",
              "Adding an optional `include` query parameter",
              "Changing the default page size from 20 to 100",
            ],
            answers: [0, 3],
            feedback: [
              "Yes. Existing requests without it now fail.",
              "No. Tolerant readers ignore the new field.",
              "No. Existing requests behave exactly as before.",
              "Yes. Clients relying on the default may get pages that are too large or show different results.",
            ],
            explain: "New requirements and changed defaults break existing behaviour. Optional inputs and new output fields do not.",
          },
          {
            type: "single",
            prompt: "Why does a Problem Details body repeat the status code in a `status` member?",
            options: [
              "So it survives when the body is logged or forwarded alone",
              "So the server can send a different code in the status line",
              "Because the status line is optional in HTTP/2 and HTTP/3",
              "Because generic HTTP software reads the body status first",
            ],
            answer: 0,
            feedback: [
              "Correct. The member is advisory and convenient when the body travels without its headers; it must match the real status.",
              "They must match. Sending different codes is a bug.",
              "Every HTTP version carries a status code.",
              "RFC 9457 notes generic software will not look at it. The status line is what counts.",
            ],
            explain: "The status member duplicates the status line for convenience; it must always agree with it.",
          },
        ],
      },
    },
    {
      id: "authentication-authorization",
      title: "Authentication and authorization",
      summary: "Choose between API keys, sessions and OAuth 2.0, validate JWT access tokens properly, enforce object- and function-level authorization, and handle API secrets safely.",
      lessons: [
        {
          id: "choosing-credentials",
          title: "API keys, sessions and OAuth 2.0",
          objectives: [
            "Compare API keys, session cookies and OAuth 2.0 access tokens for different API clients",
            "Apply the OAuth 2.0 Security BCP (RFC 9700): authorization code with PKCE, no implicit or password grants",
            "Explain how OpenID Connect ID tokens differ from access tokens",
          ],
          body: `Authentication answers one question: *who* is making this request? For an API, "who" might be a person using your web app, a partner's backend server, a mobile app acting for a user, or one of your own services. Each calls for a different credential. The [Cybersecurity Fundamentals](#/course/cybersecurity-fundamentals) course covers password hashing, MFA and session hygiene. This lesson is about choosing the right credential *for an API*.

## Three families of credential

**API keys.** A long random string that identifies a *client application or account*, sent in a header such as \`X-API-Key\` on every request.

- Simple for server-to-server integrations, CLIs and scripts.
- Usually long-lived and not tied to a user's login, so a leaked key works until someone revokes it.
- The OWASP REST Security Cheat Sheet warns: do not rely exclusively on API keys to protect sensitive, critical or high-value resources. Pair them with per-key scopes, rate limits, IP restrictions where practical, and good revocation.

**Session cookies.** After a user logs in, the server sets an \`HttpOnly\`, \`Secure\`, \`SameSite\` cookie with a session ID, and looks the session up on each request.

- The best fit when *your own* browser front end calls *your own* API on the same site. The browser handles storage, and JavaScript never sees the credential.
- Cookies are sent automatically, so you inherit the CSRF concerns covered in Cybersecurity Fundamentals.
- Not suitable for third-party clients or for APIs called from other origins.

**OAuth 2.0 access tokens.** A token issued by an *authorization server* to a *client* so it can call a *resource server* (your API) on behalf of a user, or on its own behalf, with limited scopes.

- The right choice when third-party applications act for your users ("Let this calendar app read my bookings"), or when many services must share one sign-in system.
- The client never sees the user's password. Tokens are short-lived, scoped and revocable at the authorization server.
- More moving parts: you will usually adopt an existing identity provider rather than build an authorization server yourself.

## OAuth 2.0 in 2026: follow the Security BCP

The core framework is RFC 6749 (2012). The rules have tightened since then. **RFC 9700**, *Best Current Practice for OAuth 2.0 Security* (BCP 240, January 2025), updates RFC 6749 and RFC 6750. Its headline requirements:

- **Use the authorization code grant with PKCE.** PKCE (RFC 7636) binds the authorization code to a secret the client generated, so a stolen code is useless on its own. Public clients (mobile apps, single-page apps) MUST use it. It is recommended for confidential clients too. Use the \`S256\` challenge method.
- **Do not use the implicit grant** (\`response_type=token\`), which returns access tokens in the browser redirect. RFC 9700 says clients SHOULD NOT use it unless they mitigate token injection and leakage.
- **Do not use the resource owner password credentials grant**, where the client collects the user's password. RFC 9700 says it MUST NOT be used.
- **Exact redirect URI matching** at the authorization server, because pattern matching has led to real attacks.
- **Audience-restricted access tokens**: a token should be usable only at the resource server it was issued for, and that server must reject tokens meant for others.

For machine-to-machine calls with no user involved, the **client credentials grant** gives a service a token for its own identity.

## Where OpenID Connect fits

OAuth 2.0 is about *delegated authorization*. It does not, by itself, tell a client who the user is. **OpenID Connect (OIDC)** adds an identity layer: the client requests the \`openid\` scope and receives an **ID token**, a JWT that describes the authentication event. The ID token's audience is the *client*. It is proof of login for the app, not a credential for your API. Your API should accept *access tokens* whose audience is the API. Lesson 10 shows how to enforce that.

## Choosing, by scenario

| Scenario | Good fit |
|---|---|
| Your SPA at \`app.example.test\` calls your API on the same site | Session cookie (or a backend-for-frontend that holds tokens server-side) |
| A partner's nightly job pulls bookings | API key with narrow scope, or OAuth client credentials |
| A third-party app books on behalf of your users | OAuth 2.0 authorization code + PKCE |
| Your mobile app calls your API | OAuth 2.0 authorization code + PKCE via the system browser |
| Service-to-service inside your platform | Client credentials, or mutual TLS issued by your platform |

## Transport rules that apply to all of them

- Credentials go in **headers**, never in URLs. RFC 6750 says bearer tokens SHOULD NOT be passed in page URLs. The OWASP cheat sheet says passwords, tokens and API keys should not appear in URLs, because URLs are logged everywhere.
- Use HTTPS everywhere. A bearer credential is usable by *anyone* who holds it.
- Return \`401\` with a \`WWW-Authenticate\` challenge when credentials are missing or invalid, and \`403\` when they are valid but insufficient. \`Bearer\` is a registered scheme. API keys have none, so APIs choose a name, such as \`WWW-Authenticate: ApiKey realm="bookings"\`.`,
          keyTerms: [
            {
              term: "Authorization server",
              definition: "The OAuth 2.0 component that authenticates users and issues access tokens to clients.",
            },
            {
              term: "Resource server",
              definition: "Your API: it accepts access tokens and serves protected resources.",
            },
            {
              term: "PKCE",
              definition: "Proof Key for Code Exchange (RFC 7636): binds an authorization code to a secret the client generated, using the S256 method.",
            },
            {
              term: "ID token",
              definition: "An OpenID Connect JWT about the user's authentication, whose audience is the client, not your API.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Pick the credential",
            prompt: "For each client, choose the most appropriate way to authenticate to your booking API.",
            categories: ["API key", "Session cookie", "OAuth 2.0 authorization code + PKCE", "OAuth 2.0 client credentials"],
            items: [
              {
                text: "A partner's nightly script that downloads its own event sales report",
                category: "API key",
              },
              {
                text: "A developer's command-line tool for their own account's data",
                category: "API key",
              },
              {
                text: "Your own web app on the same site as the API",
                category: "Session cookie",
              },
              {
                text: "A third-party calendar app that books events for your users",
                category: "OAuth 2.0 authorization code + PKCE",
              },
              {
                text: "Your iOS app acting for the signed-in user",
                category: "OAuth 2.0 authorization code + PKCE",
              },
              {
                text: "Your billing service calling the booking API with its own identity",
                category: "OAuth 2.0 client credentials",
              },
            ],
            explain: "API keys suit simple server-side integrations acting for their own account. Same-site browser apps fit cookies. Anything acting for a user, especially third-party or public clients, uses the authorization code grant with PKCE. Service identities use client credentials.",
          },
          check: [
            {
              type: "single",
              prompt: "According to RFC 9700, which OAuth 2.0 grant MUST NOT be used?",
              options: [
                "The authorization code grant with PKCE using S256",
                "The refresh token grant with token rotation",
                "The resource owner password credentials grant",
                "The client credentials grant for service identities",
              ],
              answer: 2,
              feedback: [
                "That is the recommended flow.",
                "Refresh tokens are fine. For public clients they must be sender-constrained or rotated.",
                "Correct. RFC 9700 says the password grant MUST NOT be used, because it exposes user credentials to the client.",
                "Client credentials is appropriate for machine-to-machine calls.",
              ],
              explain: "RFC 9700 (BCP 240) forbids the password grant and says clients should not use the implicit grant.",
            },
            {
              type: "scenario",
              scenario: "A single-page app signs users in with OpenID Connect and receives an ID token and an access token. A developer sends the ID token to the booking API in `Authorization: Bearer`, \"because it has the user's details\".",
              prompt: "Why should the API reject it?",
              options: [
                "ID tokens are unsigned, so the API cannot trust them",
                "ID tokens expire too quickly to be useful for an API",
                "ID tokens are encrypted, so the API cannot read them",
                "Its audience is the client app, not the booking API",
              ],
              answer: 3,
              feedback: [
                "ID tokens are signed JWTs. The problem is their audience and purpose, not integrity.",
                "Lifetimes vary. The issue is audience and purpose, not expiry.",
                "ID tokens are usually signed, not encrypted; the API could read one. That is not the problem.",
                "Correct. OIDC requires the ID token's aud to contain the client's client_id. The API must only accept access tokens issued for it.",
              ],
              explain: "ID tokens prove a login to the client. Access tokens, audience-restricted to your API, authorize API calls.",
            },
          ],
          takeaways: [
            "API keys suit simple server-side integrations; same-site browser apps suit cookies; delegated access needs OAuth 2.0.",
            "Follow RFC 9700: authorization code with PKCE, no implicit or password grants, exact redirect URIs, audience-restricted tokens.",
            "Credentials travel in headers over HTTPS, never in URLs.",
          ],
          resources: [
            {
              title: "RFC 9700: Best Current Practice for OAuth 2.0 Security",
              url: "https://www.rfc-editor.org/rfc/rfc9700.html",
              note: "BCP 240, January 2025",
            },
            {
              title: "OWASP REST Security Cheat Sheet",
              url: "https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html",
              note: "API keys, JWTs and transport guidance",
            },
          ],
        },
        {
          id: "jwt-access-tokens",
          title: "JWT access tokens and their pitfalls",
          objectives: [
            "List the claims and header an RFC 9068 JWT access token carries",
            "Validate algorithm, signature, issuer, audience, expiry and type, and explain the attack each check stops",
            "Choose a revocation strategy for self-contained tokens",
          ],
          body: `Many authorization servers issue access tokens as JSON Web Tokens (JWT, RFC 7519). A JWT is three base64url parts, \`header.payload.signature\`. The payload carries *claims*, such as who the token is about and who it is for, and the signature lets your API check them without calling the authorization server. That convenience is also the danger. Most JWT vulnerabilities come from an API that decodes a token without checking it properly.

## What a JWT access token contains

RFC 9068 (October 2021) profiles JWTs for OAuth 2.0 access tokens. It requires these claims: \`iss\` (issuer), \`exp\` (expiry), \`aud\` (audience), \`sub\` (subject), \`client_id\`, \`iat\` (issued at) and \`jti\` (token ID). It also requires the header \`typ\` to be \`at+jwt\`. Scopes usually arrive in a space-separated \`scope\` claim.

\`\`\`json
{ "alg": "RS256", "typ": "at+jwt", "kid": "2026-12" }
{ "iss": "https://auth.example.test", "aud": "https://api.example.test",
  "sub": "user_381", "client_id": "calendar-app", "scope": "bookings:read",
  "iat": 1797000000, "exp": 1797000600, "jti": "a1b2c3" }
\`\`\`

## The checks, and the attacks they stop

RFC 8725, the JWT Best Current Practices (BCP 225, February 2020), and RFC 9068 section 4 give the validation rules. (A revision of RFC 8725 is approved and in the RFC Editor queue as of December 2026, so check for its new number.) Every one of them maps to a real class of bug:

1. **Pin the algorithm.** The library must use the algorithm *you* configure, never whatever the token's \`alg\` header says. Two classic attacks exploit trusting the header. With \`alg: "none"\`, an unsigned token is accepted. In **algorithm confusion**, a token is signed with HS256 using the server's *public* RSA key as the HMAC secret, and a naive verifier that "uses the key it has" with the attacker's chosen algorithm accepts it.
2. **Verify the signature** with keys that belong to the expected issuer. In production, that means the issuer's published public keys (a JWKS document), selected by \`kid\`.
3. **Check \`iss\`** exactly against your authorization server's issuer identifier.
4. **Check \`aud\`** contains *your* API's identifier. Without it, a token issued for another API from the same issuer works on yours. RFC 9700 requires resource servers to reject tokens not intended for them.
5. **Check \`exp\`** (and \`nbf\` if present), with a small clock-skew allowance.
6. **Check \`typ\`** is \`at+jwt\`, so an OIDC ID token, which is also a signed JWT from the same issuer, cannot be replayed as an access token.

## Verifying with a library

:::note Library version
The code was run with jose 6.3 on Node.js 26.12. Option names such as \`typ\`, \`requiredClaims\` and \`clockTolerance\` are from jose's \`jwtVerify\` options. Check your library's documentation if you use another version or library.
:::

Do not write JWT verification by hand. This example uses \`jose\`, a widely used JavaScript library for JOSE and JWT with no runtime dependencies. The tests sign real tokens and check that wrong audience, wrong issuer, expired, \`typ: "JWT"\`, wrong key, \`HS512\` and \`alg: "none"\` tokens are all rejected with \`401\`.

\`\`\`javascript
// verify-token.mjs: validate a JWT access token with the jose library.
import { jwtVerify } from "jose";
import { HttpError } from "./http-helpers.mjs";

const unauthorized = (challenge) =>
  new HttpError(401, { title: "Unauthorized" }, { "WWW-Authenticate": challenge });

// jose error codes that mean "this token is bad", not "we failed to check it".
const BAD_TOKEN = /^ERR_(JWT|JWS)_|^ERR_JOSE_(ALG_NOT_ALLOWED|NOT_SUPPORTED)$|^ERR_JWKS_NO_MATCHING_KEY$/;

// secret is config.jwtSecret from loadConfig (Lesson 20), which refuses to start without one.
// A shared secret is for local development. In production the authorization server signs
// with a private key and you verify with its public keys (createRemoteJWKSet).
export function createJwtAuthenticate(db, secret, log = console.error) {
  const key = new TextEncoder().encode(secret);
  const findUser = db.prepare("SELECT id, role FROM users WHERE id = ?");

  return async function authenticate(req) {
    const [scheme, token] = (req.headers.authorization || "").split(" ");
    if (scheme.toLowerCase() !== "bearer" || !token) throw unauthorized('Bearer realm="bookings"');
    let payload;
    try {
      ({ payload } = await jwtVerify(token, key, {
        algorithms: ["HS256"], // never let the token's header choose
        issuer: "https://auth.example.test",
        audience: "https://api.example.test",
        typ: "at+jwt", // RFC 9068 access-token type
        requiredClaims: ["sub", "exp"],
        clockTolerance: 30, // seconds of allowed clock skew
      }));
    } catch (err) {
      if (!BAD_TOKEN.test(err.code)) throw err; // for example, the key server is down: not a 401
      log(\`token rejected: \${err.code}\`);
      throw unauthorized('Bearer realm="bookings", error="invalid_token"');
    }
    const user = findUser.get(payload.sub); // the role comes from your database
    if (!user) throw unauthorized('Bearer realm="bookings", error="invalid_token"');
    const scopes = String(payload.scope || "").split(" ").filter(Boolean);
    return { id: user.id, role: user.role, scopes };
  };
}
\`\`\`

Some details:

- \`algorithms: ["HS256"]\` is the pin. A token signed with HS512, even with the right key, is rejected.
- HS256 with a shared secret keeps the example self-contained and local. With a real identity provider you would verify asymmetric signatures (RS256, ES256 or EdDSA) against the provider's JWKS endpoint, using \`createRemoteJWKSet\`, so your API never holds a signing key.
- With no credentials at all, the \`401\` challenge has no \`error\` attribute. With a bad token, it says \`error="invalid_token"\`. That matches RFC 6750 section 3.
- The error response never says *which* check failed. The code logs the library's error code on the server, and tells the client only that the token is invalid.
- Only errors that mean "bad token" become \`401\`. If the key server is down, the error is rethrown and becomes a \`500\`, because the client did nothing wrong.
- \`authenticate\` returns \`{ id, role, scopes }\`. The role is read from your own \`users\` table, so a role change works at once. Every server in this course expects this shape, and Lesson 12 returns the same one for API keys.

## Revocation: the cost of self-contained tokens

Your API validates a JWT locally, so it cannot know the user logged out or an admin revoked access five minutes ago. Your options:

- **Short lifetimes.** Access tokens valid for minutes, not days, with refresh tokens to get new ones. RFC 9700 requires refresh tokens for public clients to be sender-constrained or rotated.
- **A deny-list of \`jti\` values** for emergency revocation, checked on each request. This is small because entries only need to live until the token's \`exp\`.
- **Token introspection** (RFC 7662), where the API asks the authorization server about each token, or about tokens for sensitive operations. It is stronger and slower.

:::warning Decoding is not verifying
\`JSON.parse(atob(token.split(".")[1]))\` tells you what a token *claims*. Anyone can create a token claiming anything. Never base an authorization decision on decoded but unverified claims, not even "just for logging which user it was".
:::

## Scopes are not object permissions

A token with \`scope: "bookings:read"\` says the *client* may read bookings on the user's behalf. It does not say *which* bookings. Your handler must still check that booking 981 belongs to \`sub\`. That is the next lesson.`,
          keyTerms: [
            {
              term: "JWT",
              definition: "JSON Web Token (RFC 7519): a compact, signed set of claims in three base64url parts.",
            },
            {
              term: "Algorithm confusion",
              definition: "An attack where the verifier lets the token's alg header choose the algorithm, for example accepting an HMAC made with a public key.",
            },
            {
              term: "aud claim",
              definition: "The intended recipients of a token; a resource server must reject tokens not issued for it.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Check JWT claims after signature verification",
            prompt: `Signature checking needs crypto, which the in-app runner does not have, so assume a library has *already verified the signature*. Write \`checkToken(token, expected)\` for the remaining checks.

\`token\` is \`{ header, payload }\` (already decoded). \`expected\` is \`{ algorithms, issuer, audience, now, leeway }\`, with times in Unix seconds.

Return \`{ ok: true, sub }\` or \`{ ok: false, reason }\`, checking **in this order**:

1. \`header.alg\` must be in \`expected.algorithms\` (reason \`"alg"\`). Note that \`"none"\` is never in the list.
2. \`header.typ\` must be \`"at+jwt"\` or \`"application/at+jwt"\` (reason \`"typ"\`).
3. \`payload.iss\` must equal \`expected.issuer\` exactly (reason \`"iss"\`).
4. \`payload.aud\` may be a string or an array, and must contain \`expected.audience\` (reason \`"aud"\`).
5. \`payload.exp\` must be a number with \`now < exp + leeway\` (reason \`"exp"\`).
6. If \`payload.nbf\` is present, \`now >= nbf - leeway\` (reason \`"nbf"\`).
7. \`payload.sub\` must be a non-empty string (reason \`"sub"\`).`,
            starter: `function checkToken(token, expected) {
  // your code
}
`,
            solution: `function checkToken(token, expected) {
  const { header, payload } = token;
  const fail = (reason) => ({ ok: false, reason });
  if (!expected.algorithms.includes(header.alg)) return fail("alg");
  if (header.typ !== "at+jwt" && header.typ !== "application/at+jwt") return fail("typ");
  if (payload.iss !== expected.issuer) return fail("iss");
  const aud = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
  if (!aud.includes(expected.audience)) return fail("aud");
  if (typeof payload.exp !== "number" || !(expected.now < payload.exp + expected.leeway)) return fail("exp");
  if (payload.nbf !== undefined && !(expected.now >= payload.nbf - expected.leeway)) return fail("nbf");
  if (typeof payload.sub !== "string" || payload.sub === "") return fail("sub");
  return { ok: true, sub: payload.sub };
}
`,
            tests: [
              {
                name: "valid token",
                check: "(() => { const r = checkToken({header:{alg:'RS256', typ:'at+jwt'}, payload:{iss:'https://auth.example.test', aud:'https://api.example.test', exp:1100, sub:'u1'}}, {algorithms:['RS256'], issuer:'https://auth.example.test', audience:'https://api.example.test', now:1000, leeway:30}); return r.ok === true && r.sub === 'u1'; })()",
              },
              {
                name: "rejects alg none",
                check: "checkToken({header:{alg:'none', typ:'at+jwt'}, payload:{iss:'https://auth.example.test', aud:'https://api.example.test', exp:1100, sub:'u1'}}, {algorithms:['RS256'], issuer:'https://auth.example.test', audience:'https://api.example.test', now:1000, leeway:30}).reason === 'alg'",
              },
              {
                name: "rejects algorithm confusion (HS256 when RS256 is pinned)",
                check: "checkToken({header:{alg:'HS256', typ:'at+jwt'}, payload:{}}, {algorithms:['RS256'], issuer:'x', audience:'y', now:0, leeway:0}).reason === 'alg'",
              },
              {
                name: "rejects an ID token by typ",
                check: "checkToken({header:{alg:'RS256', typ:'JWT'}, payload:{}}, {algorithms:['RS256'], issuer:'x', audience:'y', now:0, leeway:0}).reason === 'typ'",
              },
              {
                name: "accepts application/at+jwt",
                check: "checkToken({header:{alg:'RS256', typ:'application/at+jwt'}, payload:{iss:'x', aud:'y', exp:10, sub:'s'}}, {algorithms:['RS256'], issuer:'x', audience:'y', now:0, leeway:0}).ok === true",
              },
              {
                name: "rejects wrong issuer",
                check: "checkToken({header:{alg:'RS256', typ:'at+jwt'}, payload:{iss:'https://evil.example.test', aud:'y', exp:10, sub:'s'}}, {algorithms:['RS256'], issuer:'https://auth.example.test', audience:'y', now:0, leeway:0}).reason === 'iss'",
              },
              {
                name: "audience array must contain this API",
                check: "checkToken({header:{alg:'RS256', typ:'at+jwt'}, payload:{iss:'x', aud:['other', 'y'], exp:10, sub:'s'}}, {algorithms:['RS256'], issuer:'x', audience:'y', now:0, leeway:0}).ok === true && checkToken({header:{alg:'RS256', typ:'at+jwt'}, payload:{iss:'x', aud:['other'], exp:10, sub:'s'}}, {algorithms:['RS256'], issuer:'x', audience:'y', now:0, leeway:0}).reason === 'aud'",
              },
              {
                name: "expiry with leeway",
                check: "checkToken({header:{alg:'RS256', typ:'at+jwt'}, payload:{iss:'x', aud:'y', exp:1000, sub:'s'}}, {algorithms:['RS256'], issuer:'x', audience:'y', now:1020, leeway:30}).ok === true && checkToken({header:{alg:'RS256', typ:'at+jwt'}, payload:{iss:'x', aud:'y', exp:1000, sub:'s'}}, {algorithms:['RS256'], issuer:'x', audience:'y', now:1031, leeway:30}).reason === 'exp'",
              },
              {
                name: "missing exp is rejected",
                check: "checkToken({header:{alg:'RS256', typ:'at+jwt'}, payload:{iss:'x', aud:'y', sub:'s'}}, {algorithms:['RS256'], issuer:'x', audience:'y', now:0, leeway:0}).reason === 'exp'",
              },
              {
                name: "not-before is enforced",
                check: "checkToken({header:{alg:'RS256', typ:'at+jwt'}, payload:{iss:'x', aud:'y', exp:5000, nbf:2000, sub:'s'}}, {algorithms:['RS256'], issuer:'x', audience:'y', now:1000, leeway:30}).reason === 'nbf'",
              },
              {
                name: "subject required",
                check: "checkToken({header:{alg:'RS256', typ:'at+jwt'}, payload:{iss:'x', aud:'y', exp:10}}, {algorithms:['RS256'], issuer:'x', audience:'y', now:0, leeway:0}).reason === 'sub'",
              },
              {
                name: "an empty subject is rejected",
                check: "checkToken({header:{alg:'RS256', typ:'at+jwt'}, payload:{iss:'https://auth.example.test', aud:'https://api.example.test', exp:10, sub:''}}, {algorithms:['RS256'], issuer:'https://auth.example.test', audience:'https://api.example.test', now:0, leeway:0}).reason === 'sub'",
              },
              {
                name: "a longer audience that starts with ours is rejected",
                check: "checkToken({header:{alg:'RS256', typ:'at+jwt'}, payload:{iss:'https://auth.example.test', aud:'https://api.example.test.evil', exp:10, sub:'s'}}, {algorithms:['RS256'], issuer:'https://auth.example.test', audience:'https://api.example.test', now:0, leeway:0}).reason === 'aud'",
              },
              {
                name: "a longer issuer that starts with ours is rejected",
                check: "checkToken({header:{alg:'RS256', typ:'at+jwt'}, payload:{iss:'https://auth.example.test.evil', aud:'https://api.example.test', exp:10, sub:'s'}}, {algorithms:['RS256'], issuer:'https://auth.example.test', audience:'https://api.example.test', now:0, leeway:0}).reason === 'iss'",
              },
              {
                name: "exactly exp + leeway is too late",
                check: "checkToken({header:{alg:'RS256', typ:'at+jwt'}, payload:{iss:'https://auth.example.test', aud:'https://api.example.test', exp:1000, sub:'s'}}, {algorithms:['RS256'], issuer:'https://auth.example.test', audience:'https://api.example.test', now:1030, leeway:30}).reason === 'exp'",
              },
              {
                name: "leeway also applies to nbf",
                check: "checkToken({header:{alg:'RS256', typ:'at+jwt'}, payload:{iss:'https://auth.example.test', aud:'https://api.example.test', exp:5000, nbf:2000, sub:'s'}}, {algorithms:['RS256'], issuer:'https://auth.example.test', audience:'https://api.example.test', now:1970, leeway:30}).ok === true",
              },
            ],
            hints: [
              "Normalise `aud` to an array first: `Array.isArray(a) ? a : [a]`.",
              "Return as soon as one check fails, so the reasons come out in the required order.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "Your API verifies RS256 tokens. Its verification code calls `verify(token, publicKey)`, and the library picks the algorithm from the token header. An attacker submits a token with `alg: \"HS256\"`, signed with HMAC using your public key as the secret.",
              prompt: "What happens, and what is the fix?",
              options: [
                "Nothing: public keys cannot be used as HMAC secrets",
                "It verifies; pin the accepted algorithms in code",
                "It fails: an HS256 signature is shorter than RS256",
                "It verifies; shorten token lifetimes to limit damage",
              ],
              answer: 1,
              feedback: [
                "A public key is just bytes. A naive library will happily use them as an HMAC key.",
                "Correct. This is algorithm confusion. RFC 8725 requires the verifier to use only algorithms the caller allows, never the header's choice.",
                "Verifiers do not compare signature lengths across algorithms. With HS256 chosen, the HMAC check simply passes.",
                "Shorter lifetimes do not help when the attacker can mint fresh tokens at will.",
              ],
              explain: "Never let the token choose its verification algorithm. Configure an explicit allow-list per key.",
            },
            {
              type: "multi",
              prompt: "Which checks must a resource server perform on a JWT access token, beyond verifying the signature? Select all that apply.",
              options: [
                "aud contains this API's identifier",
                "The token is less than 1 KB long",
                "exp is in the future, allowing small clock skew",
                "iss matches the expected authorization server",
                "The payload was encrypted by the authorization server",
              ],
              answers: [0, 2, 3],
              feedback: [
                "Yes. Otherwise a token issued for another API is accepted by yours.",
                "No. Size is not a security property of the token.",
                "Yes. Expired tokens must be rejected.",
                "Yes. Otherwise tokens from any issuer whose keys you happen to trust would work.",
                "No. A signed JWT is readable by design. The signature, not encryption, shows who issued it.",
              ],
              explain: "RFC 9068 and RFC 8725: check typ, iss, aud, exp and the signature with a pinned algorithm.",
            },
          ],
          takeaways: [
            "Use a maintained library, pin algorithms, and check iss, aud, exp and typ on every request.",
            "Decoded claims are not trusted until the signature is verified; never authorize on decoded-only data.",
            "Self-contained tokens trade revocation for speed: keep them short-lived, and add a jti deny-list or introspection where needed.",
          ],
          resources: [
            {
              title: "RFC 8725: JWT Best Current Practices",
              url: "https://www.rfc-editor.org/rfc/rfc8725.html",
              note: "Algorithm verification, audience and typing rules",
            },
            {
              title: "RFC 9068: JWT Profile for OAuth 2.0 Access Tokens",
              url: "https://www.rfc-editor.org/rfc/rfc9068.html",
              note: "Required claims and validation steps",
            },
          ],
        },
        {
          id: "object-level-authorization",
          title: "Object- and function-level authorization",
          objectives: [
            "Recognise Broken Object Level Authorization (API1:2023) and Broken Function Level Authorization (API5:2023)",
            "Enforce object-level checks inside queries so they cannot be skipped",
            "Combine scopes, roles and ownership into one testable decision",
          ],
          body: `Authentication tells you *who* is calling. Authorization decides *what they may do*, and in APIs that decision has to be made for every object, in every handler. It is the most common serious API flaw: the OWASP API Security Top 10 (2023) puts **API1:2023 Broken Object Level Authorization (BOLA)** first, and **API5:2023 Broken Function Level Authorization (BFLA)** fifth.

## BOLA: the right function, the wrong object

APIs pass object IDs around constantly: \`/bookings/981\`, \`?invoiceId=77\`, \`{"cardId": "c_19"}\`. BOLA happens when the handler loads the object by ID and returns or modifies it *without checking that the caller may access that particular object*:

\`\`\`javascript
// Vulnerable: any logged-in user can read any booking by changing the number.
const booking = db.prepare("SELECT * FROM bookings WHERE id = ?").get(id);
if (!booking) return problem(res, 404, { title: "Not Found" });
return send(res, 200, booking);
\`\`\`

Why is this so common?

- **Authentication feels like authorization.** "The route requires a valid token" is true and irrelevant. The attacker *has* a valid token, for their own account.
- **IDs feel secret.** They are not. They appear in URLs, logs, shared links, browser history and other API responses. Random IDs make guessing harder. They do not make access correct.
- **The check lives somewhere else.** The UI only shows your own bookings, so the API "doesn't need" to check. But the API is the boundary, and anyone can call it directly.

OWASP's guidance is that every function that accesses a data source using an ID from the client must check that the logged-in user is allowed to perform the action on that record.

## Put the check where it cannot be forgotten

The most robust pattern scopes the *query* by the caller's identity, so there is no code path that loads an object without the owner constraint:

\`\`\`javascript
// bookings-authz.mjs: object-level and function-level checks in every handler.
import { createServer } from "node:http";
import { send, problem, parseUrl, withErrors, HttpError } from "./http-helpers.mjs";

export function requireScope(user, scope) {
  if (!user.scopes.includes(scope)) {
    throw new HttpError(403, { title: "Forbidden", detail: \`This needs the \${scope} scope.\` });
  }
}

// authenticate(req) returns { id, role, scopes } or throws a 401. Lesson 10 builds one
// for JWTs, and Lesson 12 builds one for API keys.
export function createBookingsServer({ db, authenticate }) {
  const findOwnBooking = db.prepare(
    "SELECT id, event_id AS eventId, seats, status FROM bookings WHERE id = ? AND user_id = ?",
  );
  const deleteEvent = db.prepare("DELETE FROM events WHERE id = ?");

  return createServer(withErrors(async (req, res) => {
    const user = await authenticate(req);
    const { pathname } = parseUrl(req);

    let m = pathname.match(/^\\/bookings\\/(\\d+)$/);
    if (m) {
      if (req.method !== "GET") return problem(res, 405, { title: "Method Not Allowed" }, { Allow: "GET" });
      requireScope(user, "bookings:read");
      // Object-level check (API1:2023) inside the query itself:
      // another user's booking is indistinguishable from a missing one.
      const booking = findOwnBooking.get(m[1], user.id);
      if (!booking) return problem(res, 404, { title: "Not Found" });
      return send(res, 200, { ...booking, id: String(booking.id), eventId: String(booking.eventId) });
    }

    m = pathname.match(/^\\/admin\\/events\\/(\\d+)$/);
    if (m) {
      if (req.method !== "DELETE") return problem(res, 405, { title: "Method Not Allowed" }, { Allow: "DELETE" });
      requireScope(user, "events:write");
      // Function-level check (API5:2023): the route exists, the caller may not use it.
      if (user.role !== "admin") throw new HttpError(403, { title: "Forbidden" });
      deleteEvent.run(m[1]);
      return send(res, 204);
    }
    return problem(res, 404, { title: "Not Found" });
  }));
}
\`\`\`

This was run against a real SQLite database (\`node:sqlite\`) behind a real HTTP server:

- Alice reading her own booking gets \`200\`.
- Alice reading Bob's booking gets \`404\`, and the response body is byte-for-byte identical to reading a booking that does not exist. That is deliberate. A \`403\` would confirm that booking 11 exists. RFC 9110 explicitly allows \`404\` for a server that does not want to disclose existence.
- A member calling the admin delete route gets \`403\`, and the event survives. The admin gets \`204\`.
- A known path with another method gets \`405\` with \`Allow\`, as in Lesson 3.

:::note node:sqlite naming
The examples use \`Database\` from \`node:sqlite\`. In Node.js 26.11 the class was renamed from \`DatabaseSync\`, which remains as a documentation-deprecated alias. On Node.js versions before 26.11 (from 22.13 onwards), import \`DatabaseSync\` instead. As of December 2026 the module has stability 1.2, Release candidate, and needs no flag.
:::

## BFLA: the wrong function

BFLA is the same mistake one level up: a regular user can call an *administrative function*. OWASP notes it often comes from complex role hierarchies and an unclear line between admin and regular endpoints. Typical shapes:

- \`DELETE /admin/events/42\` checks for a valid token but not for the admin role.
- \`PATCH /users/me\` accepts \`{"role": "admin"}\`. That is a mass-assignment route to BFLA, and Lesson 6's strict schema stops it.
- The admin UI is hidden, but the endpoints behind it are not protected.

Protect functions with **deny-by-default**: every route declares the permission it needs, and the router refuses a route that declares none.

## Scopes, roles and ownership together

Real decisions usually combine three questions:

1. **Does the client have the scope?** A token with \`bookings:read\` must not be able to cancel. If not, answer \`403\`. For bearer tokens, RFC 6750 adds a challenge with \`error="insufficient_scope"\`.
2. **Does the user's role allow this function?** A member versus an organiser versus an admin. If not, answer \`403\`.
3. **Does the user have a relationship to this object?** They own the booking, or they organise the event it belongs to. If not, answer \`404\`, so existence stays hidden. If they may see the object but not do this to it, \`403\` reveals nothing new.

Write that decision as one small, pure function per resource type, such as \`canReadBooking(user, booking)\`, and test it exhaustively. It is the cheapest high-value test you will ever write. This lesson's exercise builds one.

## Checklist for every handler that takes an ID

- Is the ID from the client (path, query, body or header)? Then an object-level check is needed.
- Is the check in the query or immediately after the load, *before* any data is returned or changed?
- Do list endpoints filter by the caller too? \`GET /bookings\` must not return everyone's bookings.
- Do nested IDs get checked? \`POST /bookings\` with \`{"eventId": "42"}\` must check that event 42 is bookable *by this user*.
- Are there tests where user A tries to use user B's IDs? Automated "two users" tests catch most BOLA regressions.`,
          keyTerms: [
            {
              term: "BOLA",
              definition: "Broken Object Level Authorization (OWASP API1:2023): a handler accesses an object by client-supplied ID without checking the caller may access it.",
            },
            {
              term: "BFLA",
              definition: "Broken Function Level Authorization (OWASP API5:2023): a caller can use a function, often administrative, they should not reach.",
            },
            {
              term: "Deny by default",
              definition: "Access is refused unless a rule explicitly allows it.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "One authorization decision for bookings",
            prompt: `Write \`authorizeBooking(user, booking, action)\` returning an HTTP status number: \`200\` (allowed), \`401\`, \`403\` or \`404\`.

\`user\` is \`null\` (not authenticated) or \`{ id, role, scopes }\`, where \`role\` is \`"member"\`, \`"organiser"\` or \`"admin"\`, and \`scopes\` is an array. \`booking\` is \`null\` (not found) or \`{ id, userId, eventOrganiserId }\`. \`action\` is \`"read"\` or \`"cancel"\`.

Rules, applied in this order:

1. No user: \`401\`.
2. Scope: \`"read"\` needs \`"bookings:read"\`; \`"cancel"\` needs \`"bookings:write"\`. Missing scope: \`403\`.
3. Missing booking: \`404\`.
4. Admins may do anything.
5. The booking's owner (\`userId\`) may read and cancel.
6. The event's organiser (\`eventOrganiserId\`) may **read** but not cancel. If they try to cancel, answer \`403\`, because they can already see the booking.
7. Everyone else: \`404\`, so the booking's existence stays hidden.`,
            starter: `function authorizeBooking(user, booking, action) {
  // your code
}
`,
            solution: `function authorizeBooking(user, booking, action) {
  if (!user) return 401;
  const needed = action === "read" ? "bookings:read" : "bookings:write";
  if (!(user.scopes || []).includes(needed)) return 403;
  if (!booking) return 404;
  if (user.role === "admin") return 200;
  if (booking.userId === user.id) return 200;
  if (booking.eventOrganiserId === user.id) return action === "read" ? 200 : 403;
  return 404;
}
`,
            tests: [
              {
                name: "anonymous gets 401",
                check: "authorizeBooking(null, {id:1, userId:'a'}, 'read') === 401",
              },
              {
                name: "missing scope gets 403",
                check: "authorizeBooking({id:'a', role:'member', scopes:['bookings:read']}, {id:1, userId:'a'}, 'cancel') === 403",
              },
              {
                name: "owner can read and cancel",
                check: "authorizeBooking({id:'a', role:'member', scopes:['bookings:read','bookings:write']}, {id:1, userId:'a', eventOrganiserId:'o'}, 'read') === 200 && authorizeBooking({id:'a', role:'member', scopes:['bookings:read','bookings:write']}, {id:1, userId:'a', eventOrganiserId:'o'}, 'cancel') === 200",
              },
              {
                name: "another member gets 404 (BOLA)",
                check: "authorizeBooking({id:'b', role:'member', scopes:['bookings:read']}, {id:1, userId:'a', eventOrganiserId:'o'}, 'read') === 404",
              },
              {
                name: "not found and not yours look the same",
                check: "authorizeBooking({id:'b', role:'member', scopes:['bookings:read']}, null, 'read') === authorizeBooking({id:'b', role:'member', scopes:['bookings:read']}, {id:1, userId:'a'}, 'read')",
              },
              {
                name: "organiser can read but not cancel",
                check: "authorizeBooking({id:'o', role:'organiser', scopes:['bookings:read','bookings:write']}, {id:1, userId:'a', eventOrganiserId:'o'}, 'read') === 200 && authorizeBooking({id:'o', role:'organiser', scopes:['bookings:read','bookings:write']}, {id:1, userId:'a', eventOrganiserId:'o'}, 'cancel') === 403",
              },
              {
                name: "admin can do anything with the scope",
                check: "authorizeBooking({id:'z', role:'admin', scopes:['bookings:write']}, {id:1, userId:'a', eventOrganiserId:'o'}, 'cancel') === 200",
              },
              {
                name: "organiser of another event gets 404",
                check: "authorizeBooking({id:'p', role:'organiser', scopes:['bookings:read']}, {id:1, userId:'a', eventOrganiserId:'o'}, 'read') === 404",
              },
              {
                name: "an admin still gets 404 for a missing booking",
                check: "authorizeBooking({id:'z', role:'admin', scopes:['bookings:read']}, null, 'read') === 404",
              },
              {
                name: "an admin without the write scope cannot cancel",
                check: "authorizeBooking({id:'z', role:'admin', scopes:['bookings:read']}, {id:1, userId:'a', eventOrganiserId:'o'}, 'cancel') === 403",
              },
              {
                name: "reading needs a scope too, even for the owner",
                check: "authorizeBooking({id:'a', role:'member', scopes:[]}, {id:1, userId:'a', eventOrganiserId:'o'}, 'read') === 403",
              },
              {
                name: "the scope is checked before the booking",
                check: "authorizeBooking({id:'a', role:'member', scopes:[]}, null, 'read') === 403",
              },
            ],
            hints: [
              "Follow the rules strictly in order and return at the first one that decides.",
              "The final line should deny with 404: anything not explicitly allowed is refused.",
            ],
          },
          check: [
            {
              type: "debug",
              prompt: "This handler returns an invoice. Click the line where the object-level authorization flaw is.",
              language: "javascript",
              code: `async function getInvoice(req, res) {
  const user = await authenticate(req);
  const id = req.params.invoiceId;
  const invoice = db.prepare("SELECT * FROM invoices WHERE id = ?").get(id);
  if (!invoice) return problem(res, 404, { title: "Not Found" });
  return send(res, 200, invoice);
}`,
              answerLine: 4,
              fix: "  const invoice = db.prepare(\"SELECT * FROM invoices WHERE id = ? AND user_id = ?\").get(id, user.id);",
              explain: "The query loads any invoice by ID, and nothing after it asks who the caller is. A check after the load would also work, but scoping the query itself cannot be forgotten, and it makes another user's invoice indistinguishable from a missing one.",
            },
            {
              type: "single",
              prompt: "The admin dashboard is only linked for admins, but `DELETE /admin/events/42` only checks that the token is valid. Which OWASP API Security 2023 category is this?",
              options: [
                "API8:2023 Security Misconfiguration",
                "API2:2023 Broken Authentication",
                "API1:2023 Broken Object Level Authorization",
                "API5:2023 Broken Function Level Authorization",
              ],
              answer: 3,
              feedback: [
                "Misconfiguration covers insecure settings. This is a missing permission check in code.",
                "Authentication works fine here; the token is valid. Authorization is what is missing.",
                "BOLA is about accessing the wrong object through a legitimate function. Here the function itself should be off-limits.",
                "Correct. A regular user can reach an administrative function. Hiding the UI does not protect the endpoint.",
              ],
              explain: "BFLA: a function that should require a role or permission is reachable by any authenticated caller.",
            },
          ],
          takeaways: [
            "Every handler that takes a client-supplied ID needs an object-level check; authentication is not authorization.",
            "Scope queries by the caller's identity so the check cannot be forgotten, and answer 404 for others' objects.",
            "Protect functions deny-by-default, and test with two users trying each other's IDs.",
          ],
          resources: [
            {
              title: "OWASP API1:2023 Broken Object Level Authorization",
              url: "https://api-security.owasp.org/editions/2023/en/0xa1-broken-object-level-authorization/",
              note: "Description, examples and prevention",
            },
            {
              title: "OWASP API5:2023 Broken Function Level Authorization",
              url: "https://api-security.owasp.org/editions/2023/en/0xa5-broken-function-level-authorization/",
              note: "Description, examples and prevention",
            },
          ],
        },
        {
          id: "api-secrets",
          title: "Secrets, key storage and rotation",
          objectives: [
            "Store issued API keys as hashes and explain why a fast hash suffices for high-entropy keys",
            "Load the API's own secrets from the environment or a secret manager and fail fast when they are missing",
            "Design rotation for client keys, JWT keys and webhook secrets, and keep credentials out of logs",
          ],
          body: `An API is surrounded by secrets: the keys you issue to clients, the keys *you* use to call other services, database credentials, JWT signing or verification keys, and webhook signing secrets. General secrets hygiene, such as never committing secrets, scanning repositories and using a secret manager, is covered in [Cybersecurity Fundamentals](#/course/cybersecurity-fundamentals). This lesson covers the API-specific parts: storing the keys you issue, getting your own secrets into the process, rotating both, and keeping them out of logs.

## Issuing API keys: store a hash, not the key

When you issue an API key, you hold the same position as a password database. A leaked \`api_keys\` table must not hand an attacker every client's key. So store only a hash, and show the plaintext to the customer *once*.

Why plain SHA-256 here, when [Cybersecurity Fundamentals](#/course/cybersecurity-fundamentals) insists on slow, salted hashes for passwords? Passwords are low-entropy and humans choose them, so attackers can guess them. A slow hash makes each guess expensive. An API key is 256 bits of randomness generated by your server, so there is nothing to guess. A fast hash is enough, and it keeps per-request verification cheap.

\`\`\`javascript
// api-keys.mjs: issue, store and check API keys without storing the keys.
import { randomBytes, createHash } from "node:crypto";
import { HttpError } from "./http-helpers.mjs";

const sha256 = (s) => createHash("sha256").update(s).digest("hex");

export function issueApiKey(db, userId, scopes = ["bookings:read"]) {
  const id = randomBytes(4).toString("hex"); // public, lets you find and revoke the key
  const secret = randomBytes(32).toString("base64url"); // 256 bits of randomness
  const plaintext = \`bk_\${id}_\${secret}\`; // show once, never store
  db.prepare("INSERT INTO api_keys (id, user_id, key_hash, scopes, revoked) VALUES (?, ?, ?, ?, 0)")
    .run(id, userId, sha256(plaintext), scopes.join(" "));
  return plaintext;
}

export function lookupApiKey(db, presented) {
  const m = /^bk_([0-9a-f]{8})_[A-Za-z0-9_-]{43}$/.exec(presented || "");
  if (!m) return null;
  const row = db.prepare(\`
    SELECT users.id, users.role, scopes, key_hash AS keyHash, revoked
    FROM api_keys JOIN users ON users.id = api_keys.user_id WHERE api_keys.id = ?\`).get(m[1]);
  // Compare hashes, not secrets: a timing difference on a hash reveals nothing useful.
  if (!row || row.revoked || row.keyHash !== sha256(presented)) return null;
  return { id: row.id, role: row.role, scopes: row.scopes.split(" ").filter(Boolean) };
}

// The same shape as the JWT version in Lesson 10, so any server can use either.
export function createApiKeyAuthenticate(db) {
  return async function authenticate(req) {
    const user = lookupApiKey(db, req.headers["x-api-key"]);
    if (user) return user;
    throw new HttpError(401, { title: "Unauthorized" }, { "WWW-Authenticate": 'ApiKey realm="bookings"' });
  };
}

// Never let credentials reach the logs.
const SENSITIVE = new Set(["authorization", "proxy-authorization", "cookie", "x-api-key"]);
export function redactHeaders(headers) {
  return Object.fromEntries(
    Object.entries(headers).map(([k, v]) => [k, SENSITIVE.has(k.toLowerCase()) ? "[REDACTED]" : v]),
  );
}
\`\`\`

Design choices, each tested:

- **A public key ID inside the key** (\`bk_<id>_<secret>\`). The server looks up one row by ID, instead of hashing and scanning, and support staff can refer to a key without seeing it. The prefix also makes leaked keys easy to spot with secret scanners.
- **Format check before the database.** Malformed input such as \`example-api-key-123\` is rejected without a query.
- **Scopes are stored with the key**, and the role comes from its owner. \`lookupApiKey\` returns \`{ id, role, scopes }\`, the same shape as Lesson 10, so the Lesson 11 server accepts either kind of credential.
- **Revocation is a column**, checked on every lookup. A revoked key stops working on the next request.
- The comparison is between *hashes* of the presented key and the stored hash. A timing difference there tells an attacker nothing useful about the key.

## Your own secrets: from the environment, not the code

Your process needs secrets of its own, such as a database password, a JWT verification key or a webhook signing secret. The rules:

- **Read them from the environment** (\`process.env.JWT_SECRET\`), injected at deploy time by your platform or a secret manager. Never read them from a file in the repository.
- **Fail fast** if a required secret is missing (see \`loadConfig\` in Lesson 20). Allow a development value only when the environment says explicitly that it is development.
- **Development defaults must look fake**: \`dev-only-change-me-dev-only-change-me\` (long enough for an HS256 key, which needs 32 bytes), never something that might be a real credential.
- **Prefer a secret manager** for production. Your cloud provider's service or a tool like Vault adds access control, audit logs and rotation, and gives secrets to the process at runtime.
- **Least privilege per secret.** The API's database user needs \`SELECT/INSERT/UPDATE\` on its own tables, not superuser rights.

## Rotation without downtime

Every secret leaks eventually, or must be changed because someone left. Design for rotation from day one:

- **Client API keys:** allow *several* active keys per account. The customer creates key 2, deploys it, then revokes key 1. With only one key slot, rotation means an outage.
- **JWT verification:** identity providers publish several keys in their JWKS with different \`kid\` values. Verify against the set, and new and old keys overlap during rotation.
- **Webhook secrets:** sign with the new secret but *accept* both during a grace period, or send two signatures.
- **Database credentials:** create the new credential, roll out the config, then remove the old one.

## Never log credentials

Logs are copied to more places, with weaker access control, than any database. The OWASP Logging Cheat Sheet lists access tokens, session identifiers, passwords, database connection strings and encryption keys among the data that should not be recorded directly. In practice:

- Redact \`Authorization\`, \`Cookie\`, \`X-API-Key\` and similar headers *before* the request reaches the logger. The \`redactHeaders\` helper above does this, and a test checks that only the sensitive values are replaced.
- Never log raw request URLs if credentials could ever appear in a query string. Better still, reject credentials in query strings outright.
- Log the *key ID* (\`bk_3fa9…\`), not the key, so you can still trace which client made a call.
- Watch error paths. A failed upstream call that logs the full outgoing request will log your outgoing \`Authorization\` header too.

:::warning Leaked key response
If a key leaks, revoke it first, then investigate. Look up its ID in your logs to see what it accessed, and notify the owner. Rotation drills, where you practise this before you need it, turn a crisis into a routine change.
:::`,
          keyTerms: [
            {
              term: "Key ID",
              definition: "A public identifier embedded in or stored with an API key, used for lookup, logging and revocation.",
            },
            {
              term: "Rotation",
              definition: "Replacing a secret with a new one, ideally with an overlap period so nothing breaks.",
            },
            {
              term: "Secret manager",
              definition: "A service that stores secrets with access control and audit logs and delivers them to processes at runtime.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Redact a request before logging it",
            prompt: `Write \`toLogEntry(req)\` that turns a request, modelled as \`{ method, path, query, headers }\`, into an object that is safe to log.

- Copy \`method\` and \`path\` unchanged.
- \`headers\`: copy every header, but replace the values of \`authorization\`, \`cookie\`, \`x-api-key\` and \`proxy-authorization\` with \`"[REDACTED]"\`. Match header names case-insensitively, and keep the original name.
- \`query\`: copy every parameter, but replace the values of any key named \`token\`, \`api_key\`, \`apikey\`, \`access_token\` or \`password\` (case-insensitive) with \`"[REDACTED]"\`.
- Do not mutate the input.`,
            starter: `function toLogEntry(req) {
  // your code
}
`,
            solution: `function toLogEntry(req) {
  const H = ["authorization", "cookie", "x-api-key", "proxy-authorization"];
  const Q = ["token", "api_key", "apikey", "access_token", "password"];
  const scrub = (obj, names) => {
    const out = {};
    for (const [k, v] of Object.entries(obj || {})) out[k] = names.includes(k.toLowerCase()) ? "[REDACTED]" : v;
    return out;
  };
  return { method: req.method, path: req.path, headers: scrub(req.headers, H), query: scrub(req.query, Q) };
}
`,
            tests: [
              {
                name: "redacts Authorization regardless of case",
                check: "toLogEntry({method:'GET', path:'/x', headers:{Authorization:'Bearer abc'}, query:{}}).headers.Authorization === '[REDACTED]'",
              },
              {
                name: "redacts cookie and x-api-key",
                check: "(() => { const h = toLogEntry({method:'GET', path:'/x', headers:{cookie:'sid=1', 'X-API-Key':'example-api-key-123'}, query:{}}).headers; return h.cookie === '[REDACTED]' && h['X-API-Key'] === '[REDACTED]'; })()",
              },
              {
                name: "keeps harmless headers",
                check: "toLogEntry({method:'GET', path:'/x', headers:{accept:'application/json'}, query:{}}).headers.accept === 'application/json'",
              },
              {
                name: "redacts credentials in the query string",
                check: "(() => { const q = toLogEntry({method:'GET', path:'/x', headers:{}, query:{access_token:'t', City:'osaka', API_KEY:'k'}}).query; return q.access_token === '[REDACTED]' && q.API_KEY === '[REDACTED]' && q.City === 'osaka'; })()",
              },
              {
                name: "does not mutate the request",
                check: "(() => { const r = {method:'GET', path:'/x', headers:{authorization:'Bearer abc'}, query:{token:'t'}}; toLogEntry(r); return r.headers.authorization === 'Bearer abc' && r.query.token === 't'; })()",
              },
              {
                name: "copies method and path",
                check: "(() => { const e = toLogEntry({method:'POST', path:'/bookings', headers:{}, query:{}}); return e.method === 'POST' && e.path === '/bookings'; })()",
              },
              {
                name: "redacts proxy-authorization",
                check: "toLogEntry({method:'GET', path:'/x', headers:{'Proxy-Authorization':'Basic x'}, query:{}}).headers['Proxy-Authorization'] === '[REDACTED]'",
              },
              {
                name: "redacts every listed query parameter",
                check: "(() => { const q = toLogEntry({method:'GET', path:'/x', headers:{}, query:{token:'t', apikey:'k', Password:'p'}}).query; return q.token === '[REDACTED]' && q.apikey === '[REDACTED]' && q.Password === '[REDACTED]'; })()",
              },
            ],
            hints: [
              "Write one helper that copies an object and replaces values whose lower-cased key is in a list.",
              "Object.entries plus a new object avoids mutating the input.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why is a single fast SHA-256 hash acceptable for storing issued API keys, when passwords need a slow, salted hash?",
              options: [
                "Slow hash functions cannot run inside an HTTP request",
                "API keys are public, so a leaked hash has no consequences",
                "SHA-256 output is longer than any password hash function's",
                "Server-generated 256-bit random keys cannot be guessed",
              ],
              answer: 3,
              feedback: [
                "Slow hashes run per login all the time. The point is that they are unnecessary for random keys.",
                "API keys are secrets. The hash protects them if the table leaks.",
                "Output length is not what protects passwords; the cost of each guess does.",
                "Correct. Slow hashing defends low-entropy, human-chosen secrets against guessing. Random 256-bit keys have no guessable space.",
              ],
              explain: "The defence matches the threat: guessing attacks need slow hashes, and random keys are not guessable.",
            },
            {
              type: "scenario",
              scenario: "A partner tells you their only API key was committed to a public repository an hour ago. Their integration runs 24/7, and your platform allows one key per account.",
              prompt: "What would have made this incident easier to handle?",
              options: [
                "Encoding the key in base64 so scanners cannot spot it",
                "Never expiring keys so integrations never need changing",
                "Sending keys in a query parameter so they are easy to find",
                "Allowing several active keys per account for overlap",
              ],
              answer: 3,
              feedback: [
                "Base64 hides nothing from an attacker, and it defeats the secret scanners that help you.",
                "Long-lived keys increase the damage window. They do not reduce it.",
                "Query strings leak keys into logs and make the problem worse.",
                "Correct. With several active keys, the partner creates a new key, deploys it and revokes the leaked one with no outage.",
              ],
              explain: "Design for rotation up front: overlapping keys turn a leak into a routine change.",
            },
          ],
          takeaways: [
            "Store issued API keys as hashes with a public key ID; show the plaintext once.",
            "Load your own secrets from the environment or a secret manager, and refuse to start without them.",
            "Plan rotation with overlap, and redact credentials before anything reaches a log.",
          ],
          resources: [
            {
              title: "OWASP Logging Cheat Sheet",
              url: "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html",
              note: "What to exclude from logs",
            },
            {
              title: "OWASP Secrets Management Cheat Sheet",
              url: "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html",
              note: "Storage, rotation and access control for secrets",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "`GET /bookings/{id}` requires a valid access token with scope `bookings:read`. A tester signs in as Alice and reads booking 982, which belongs to Bob.",
            prompt: "What is the flaw, and where is it fixed?",
            options: [
              "Broken authentication; fix it by shortening tokens",
              "Missing scope; fix it by adding bookings:write",
              "BFLA; fix it by hiding the endpoint from the docs",
              "BOLA; fix it in the handler with an ownership check",
            ],
            answer: 3,
            feedback: [
              "Alice's authentication is valid. Token lifetime is irrelevant.",
              "Scopes say what kind of operation the client may do, not which objects.",
              "This is the right function used on the wrong object, and hiding docs protects nothing.",
              "Correct. The handler must check that this object belongs to (or is shared with) the caller, ideally inside the query.",
            ],
            explain: "BOLA (API1:2023): every object access by client-supplied ID needs an object-level check.",
          },
          {
            type: "order",
            prompt: "Order the checks a resource server performs on a request carrying a JWT access token.",
            items: [
              "Extract the token from the Authorization: Bearer header",
              "Verify the signature with a pinned algorithm and the issuer's key",
              "Check iss, aud, exp and typ",
              "Check the token's scopes allow this operation",
              "Check the caller may access this specific object",
            ],
            explain: "Authenticate first (signature, then claims), then authorize the operation (scope), then the object.",
          },
          {
            type: "single",
            prompt: "Where should a CLI send an API key to your API?",
            options: [
              "In a request header such as X-API-Key over HTTPS",
              "In the query string, e.g. ?api_key=example-api-key-123",
              "In the JSON body of every request, GETs included",
              "In the URL path, e.g. /keys/example-api-key-123/events",
            ],
            answer: 0,
            feedback: [
              "Correct. Headers over HTTPS keep the key out of URLs and logs (if you redact them).",
              "URLs are logged by servers, proxies and tools, so keys in query strings leak.",
              "GET requests should not carry bodies, and body logging leaks keys too.",
              "Paths are logged everywhere, just like query strings.",
            ],
            explain: "OWASP's REST cheat sheet: passwords, tokens and API keys should not appear in the URL.",
          },
          {
            type: "multi",
            prompt: "Which practices does RFC 9700 recommend or require? Select all that apply.",
            options: [
              "Exact string matching of redirect URIs",
              "The implicit grant for single-page applications",
              "PKCE for public clients using the authorization code grant",
              "Access tokens restricted to a specific resource server",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Yes. Authorization servers must compare redirect URIs exactly.",
              "No. Clients should not use the implicit grant; SPAs use the authorization code grant with PKCE.",
              "Yes. Public clients MUST use PKCE.",
              "Yes. Audience restriction limits the damage of a leaked token.",
            ],
            explain: "RFC 9700 (BCP 240) replaces older advice: authorization code + PKCE, exact redirect URIs, audience-restricted tokens.",
          },
          {
            type: "debug",
            prompt: "This JWT middleware has one dangerous line. Click it.",
            language: "javascript",
            code: `async function auth(req) {
  const token = (req.headers.authorization || "").replace(/^Bearer /, "");
  const header = JSON.parse(Buffer.from(token.split(".")[0], "base64url"));
  const { payload } = await jwtVerify(token, key, { algorithms: [header.alg], issuer: ISS, audience: AUD });
  return payload.sub;
}`,
            answerLine: 4,
            fix: "  const { payload } = await jwtVerify(token, key, { algorithms: [\"RS256\"], issuer: ISS, audience: AUD });",
            explain: "Taking the allowed algorithm from the token's own header defeats algorithm pinning and enables algorithm confusion.",
          },
          {
            type: "scenario",
            scenario: "Your service logs every incoming request as `JSON.stringify(req.headers)` to a log platform that the whole engineering department can search.",
            prompt: "What is the most important change?",
            options: [
              "Compress the logs so they are cheaper to store",
              "Redact Authorization, Cookie and API key headers first",
              "Log only failed requests so fewer headers are kept",
              "Lower the log retention period from 90 to 30 days",
            ],
            answer: 1,
            feedback: [
              "Compression does not change who can read the data.",
              "Correct. Bearer credentials in logs can be replayed by anyone who can search them.",
              "Failed requests contain credentials too, often the interesting ones.",
              "Shorter retention helps a little, but credentials are still exposed to everyone for 30 days.",
            ],
            explain: "Never log credentials. Redact at the source, in the logging helper.",
          },
          {
            type: "scenario",
            scenario: "Organisers may read the bookings for their own events, but only the member who booked, or an admin, may cancel. An organiser opens booking 77 for her event, then sends a cancellation for it. Her token has the `bookings:write` scope.",
            prompt: "What should the response be?",
            options: [
              "401, because her credentials do not cover cancellation",
              "403, because she can see the booking but not cancel it",
              "404, the same as for a booking that does not exist",
              "409, because the booking belongs to another member",
            ],
            answer: 1,
            feedback: [
              "401 means the server does not know who is calling. Her token is valid.",
              "Correct. She has already read the booking, so 403 reveals nothing new and tells her plainly that this action is not hers.",
              "404 hides that a booking exists. She has already seen this one, so a 404 would only confuse her.",
              "409 is for a conflict with the booking's state, such as cancelling it twice. Here the caller lacks permission.",
            ],
            explain: "Use 404 when the caller may not know that the object exists, and 403 when they may see it but not do this to it.",
          },
        ],
      },
    },
    {
      id: "collections-and-reliability",
      title: "Collections and reliability",
      summary: "Paginate and filter collections safely, make POST retries safe with idempotency keys, prevent lost updates with ETags, and run long operations and webhooks reliably.",
      lessons: [
        {
          id: "pagination-filtering",
          title: "Pagination, filtering and sorting",
          objectives: [
            "Compare offset and keyset (cursor) pagination for performance and stability under writes",
            "Implement opaque cursors over a unique sort key and link pages with RFC 8288 Link headers",
            "Filter and sort safely with allow-lists and clamped limits",
          ],
          body: `No collection endpoint should return "everything". Collections grow, and an endpoint that returns 50 rows in development returns 500,000 in production, along with the memory, latency and bill that come with them. Pagination is a correctness and availability feature, not a nicety. OWASP lists the failure to limit response sizes under API4:2023, Unrestricted Resource Consumption.

## Offset pagination and its two problems

The familiar version is \`GET /events?limit=20&offset=40\`, implemented with \`LIMIT 20 OFFSET 40\`. It is simple, and it lets clients jump to "page 37". But:

1. **It gets slower the deeper you go.** To skip 100,000 rows, the database still has to walk past them. Deep pages cost the most, and crawlers love deep pages.
2. **It is unstable under writes.** If a row is inserted before your current position while you page, every later row shifts by one. You see one row twice. If a row is deleted, you skip one. For a feed or a sync job, that is a real bug.

## Keyset (cursor) pagination

Keyset pagination remembers *where you stopped*, not how many rows you skipped: "give me 20 events that sort after (startsAt = 2027-01-03T18:00Z, id = 812)". With an index on the sort columns, and a query that can use it, every page costs about the same, and inserts elsewhere cannot shift your position. Two rules make it correct:

- **The sort key must be unique**, so add a tiebreaker. Many events start at 18:00, so order by \`(starts_at, id)\`, never by \`starts_at\` alone. Otherwise rows with equal timestamps can be skipped or repeated at page boundaries.
- **The cursor must be opaque to clients.** Encode the position (here base64url of a small JSON object). Clients must pass it back unchanged and must not build or parse it. That leaves you free to change what is inside.

\`\`\`javascript
// list-events.mjs: keyset (cursor) pagination with an allow-listed filter.
import { HttpError } from "./http-helpers.mjs";

// The indexes that make every page a short seek, with and without the city filter.
export const EVENT_INDEXES = \`
  CREATE INDEX IF NOT EXISTS events_by_start ON events (starts_at, id);
  CREATE INDEX IF NOT EXISTS events_by_city ON events (city, starts_at, id)\`;

const encodeCursor = (row) =>
  Buffer.from(JSON.stringify({ s: row.startsAt, i: row.id })).toString("base64url");

function decodeCursor(cursor) {
  try {
    const { s, i } = JSON.parse(Buffer.from(cursor, "base64url").toString("utf8"));
    if (typeof s !== "string" || !Number.isInteger(i)) throw new Error();
    return { s, i };
  } catch {
    throw new HttpError(400, { title: "Bad Request", detail: "Invalid cursor." });
  }
}

const CITIES = new Set(["lisbon", "osaka", "nairobi"]); // allow-list, not free text into SQL

export function listEvents(db, searchParams) {
  const requested = Number.parseInt(searchParams.get("limit") ?? "20", 10);
  const limit = Math.min(Math.max(Number.isNaN(requested) ? 20 : requested, 1), 100);
  const city = searchParams.get("city");
  if (city !== null && !CITIES.has(city)) {
    throw new HttpError(400, { title: "Bad Request", detail: "Unknown city filter." });
  }
  const after = searchParams.get("cursor") ? decodeCursor(searchParams.get("cursor")) : null;

  // Add each condition only when it applies. The fragments are fixed text; values are bound.
  const where = [];
  const params = { n: limit + 1 };
  if (city !== null) {
    where.push("city = :city");
    params.city = city;
  }
  if (after) {
    where.push("(starts_at, id) > (:s, :i)");
    Object.assign(params, after);
  }
  const rows = db.prepare(\`
    SELECT id, title, city, starts_at AS startsAt FROM events
    \${where.length ? \`WHERE \${where.join(" AND ")}\` : ""}
    ORDER BY starts_at, id
    LIMIT :n\`).all(params);

  const hasMore = rows.length > limit; // fetched one extra row to find out
  const items = rows.slice(0, limit);
  const next = hasMore ? encodeCursor(items.at(-1)) : null;
  return { items, next };
}

export function linkHeader(path, searchParams, next) {
  if (!next) return {};
  const params = new URLSearchParams(searchParams);
  params.set("cursor", next);
  return { Link: \`<\${path}?\${params}>; rel="next"\` };
}
\`\`\`

The test for this code ran against SQLite through a real HTTP server. It walked 25 events in pages of 7 by following \`Link\` headers. It inserted a new early event *mid-walk*, and asserted that every original row appeared exactly once, in order, across 4 pages. It also checked that a garbage cursor and an unknown city give \`400\`, that \`limit=-5\` is clamped to 1, and that \`limit=1000\` is clamped to 100.

Points worth copying:

- **Add a condition only when it applies.** One query with \`(:s IS NULL OR (starts_at, id) > (:s, :i))\` looks tidier, but the \`OR\` stops SQLite seeking in the index, so deep pages become slow again. \`EXPLAIN QUERY PLAN\` shows the difference:

\`\`\`text
with OR:    SCAN events USING INDEX events_by_start
as above:   SEARCH events USING INDEX events_by_start (starts_at>?)
\`\`\`

- **Fetch \`limit + 1\` rows.** The extra row tells you whether a next page exists without a separate \`COUNT(*)\`.
- **Row-value comparison** \`(starts_at, id) > (:s, :i)\` expresses "after this position" in one predicate. SQLite and PostgreSQL both support it. For more on indexes, see [Databases and SQL](#/course/databases-sql).
- **Clamp the limit** on both sides. A negative \`LIMIT\` in SQLite means "no limit", so \`limit=-5\` without clamping would return the whole table.
- **Validate the cursor** and answer \`400\` for anything that does not decode to the expected shape. An opaque cursor is still untrusted input.

:::warning Opaque is not secret
base64url is an encoding, not encryption. Anyone can decode the cursor and see \`{"s":"2027-01-03T18:00:00Z","i":7}\`. Never put anything sensitive in a cursor. If tampering matters, for example a cursor that encodes a filter the user is not allowed to change, sign it with an HMAC.
:::

## Linking pages with RFC 8288

\`Link\` headers (RFC 8288, Web Linking) let clients follow pages without building URLs:

\`\`\`text
Link: </events?limit=7&cursor=eyJzIjoiMjAyNy0wMS0wMiIsImkiOjIwfQ>; rel="next"
\`\`\`

\`next\`, \`prev\`, \`first\` and \`last\` are registered relation types in the IANA Link Relations registry. Many APIs also put \`next\` in the JSON body for clients that find headers awkward. Do both if you like, but make them agree.

## Filtering and sorting: allow-lists only

Filters and sort orders are where injection and performance problems sneak back in:

- **Never interpolate a sort field or direction into SQL.** \`ORDER BY \${req.query.sort}\` is SQL injection, and placeholders cannot bind identifiers. Map allowed values to fixed SQL fragments: \`{ startsAt: "starts_at", title: "title" }\`. Reject anything else with \`400\`.
- **Allow-list filter fields and values** where the set is small (the \`CITIES\` set above). Bind values as parameters where it is not.
- **Only offer sorts you can index.** Every sort the API offers is a promise that it will perform well. A sort on an unindexed column over a large table is a denial-of-service lever.
- **Combine filters with the cursor carefully.** A cursor is only valid for the filter and sort it was created with. Either encode the filter in the cursor and reject mismatches, or document that clients must keep sending the same filter, as this example does.

## Total counts

Clients often want "showing 1 to 20 of 4,312". An exact \`COUNT(*)\` on a large filtered table can cost more than the page itself. Offer it only when it is cheap, make it opt-in (\`?include=total\`), or return an estimate clearly labelled as one.`,
          keyTerms: [
            {
              term: "Keyset pagination",
              definition: "Paging by remembering the last row's sort key and asking for rows after it, instead of skipping N rows.",
            },
            {
              term: "Cursor",
              definition: "An opaque token encoding a position in a result set; clients pass it back unchanged.",
            },
            {
              term: "Link header",
              definition: "RFC 8288 header carrying typed links such as rel=\"next\".",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Keyset pages over an in-memory list",
            prompt: `Write \`encodeCursor(pos)\`, \`decodeCursor(cursor)\` and \`page(items, cursor, limit)\`.

\`items\` is an array of \`{ id, startsAt }\` (ISO strings, so they sort as strings). The sort order is \`startsAt\` ascending, then \`id\` ascending as a tiebreaker. \`page\` must sort a **copy** and never mutate \`items\`.

- \`encodeCursor({ s, i })\` returns an opaque string. The runner has no base64, so encode the JSON text of \`{ s, i }\` with \`encodeURIComponent\`.
- \`decodeCursor(c)\` returns \`{ s, i }\`, or \`null\` if \`c\` cannot be decoded and parsed, or lacks a string \`s\` and an integer \`i\`.
- \`page(items, cursor, limit)\`: clamp \`limit\` to 1..50 (a non-number means 20). If \`cursor\` is given and decodes to \`null\`, return \`{ error: 400 }\`. Otherwise return \`{ items, next }\`: up to \`limit\` items strictly after the cursor position, and \`next\` is the cursor for the last returned item, or \`null\` if there are no more items.`,
            starter: `function encodeCursor(pos) {
}

function decodeCursor(cursor) {
}

function page(items, cursor, limit) {
}
`,
            solution: `function encodeCursor(pos) {
  return encodeURIComponent(JSON.stringify({ s: pos.s, i: pos.i }));
}

function decodeCursor(cursor) {
  try {
    const v = JSON.parse(decodeURIComponent(cursor));
    if (!v || typeof v.s !== "string" || !Number.isInteger(v.i)) return null;
    return { s: v.s, i: v.i };
  } catch (e) {
    return null;
  }
}

function page(items, cursor, limit) {
  const n = typeof limit === "number" && !Number.isNaN(limit) ? Math.min(Math.max(Math.trunc(limit), 1), 50) : 20;
  let after = null;
  if (cursor !== undefined && cursor !== null) {
    after = decodeCursor(cursor);
    if (!after) return { error: 400 };
  }
  const sorted = items.slice().sort((a, b) => (a.startsAt < b.startsAt ? -1 : a.startsAt > b.startsAt ? 1 : a.id - b.id));
  const rest = after ? sorted.filter((x) => x.startsAt > after.s || (x.startsAt === after.s && x.id > after.i)) : sorted;
  const out = rest.slice(0, n);
  const next = rest.length > n ? encodeCursor({ s: out[out.length - 1].startsAt, i: out[out.length - 1].id }) : null;
  return { items: out, next };
}
`,
            tests: [
              {
                name: "cursor round-trips",
                check: "JSON.stringify(decodeCursor(encodeCursor({s:'2027-01-01', i:7}))) === JSON.stringify({s:'2027-01-01', i:7})",
              },
              {
                name: "bad cursors decode to null",
                check: "decodeCursor('%E0%A4%A') === null && decodeCursor(encodeURIComponent('{\"s\":1,\"i\":2}')) === null && decodeCursor('nope') === null",
              },
              {
                name: "first page and next cursor",
                check: "(() => { const it = [{id:3,startsAt:'b'},{id:1,startsAt:'a'},{id:2,startsAt:'b'}]; const p = page(it, null, 2); return p.items.map(x => x.id).join() === '1,2' && typeof p.next === 'string'; })()",
              },
              {
                name: "tiebreaker on id across a page boundary",
                check: "(() => { const it = [{id:3,startsAt:'b'},{id:1,startsAt:'a'},{id:2,startsAt:'b'}]; const p1 = page(it, null, 2); const p2 = page(it, p1.next, 2); return p2.items.map(x => x.id).join() === '3' && p2.next === null; })()",
              },
              {
                name: "walks everything exactly once",
                check: "(() => { const it = []; for (let k = 0; k < 23; k++) it.push({id:k+1, startsAt:'2027-01-0' + (k % 4)}); let c = null, seen = []; do { const p = page(it, c, 5); seen.push(...p.items.map(x => x.id)); c = p.next; } while (c); return seen.length === 23 && new Set(seen).size === 23; })()",
              },
              {
                name: "an exactly full last page has no next cursor",
                check: "(() => { const it = [1,2,3,4].map(k => ({id:k, startsAt:'x'})); const p2 = page(it, page(it, null, 2).next, 2); return p2.items.length === 2 && p2.next === null; })()",
              },
              {
                name: "invalid cursor is a 400",
                check: "page([], 'garbage', 5).error === 400",
              },
              {
                name: "limit is clamped",
                check: "(() => { const it = []; for (let k = 0; k < 60; k++) it.push({id:k, startsAt:'x'}); return page(it, null, -3).items.length === 1 && page(it, null, 500).items.length === 50 && page(it, null, 'ten').items.length === 20; })()",
              },
              {
                name: "does not mutate the input",
                check: "(() => { const it = [{id:2,startsAt:'b'},{id:1,startsAt:'a'}]; page(it, null, 5); return it[0].id === 2; })()",
              },
            ],
            hints: [
              "Sort with a comparator that compares startsAt first, then id.",
              "\"After the cursor\" means startsAt is greater, or startsAt is equal and id is greater.",
              "Only produce a next cursor when there are more items than you returned.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A sync job pages through `/events?limit=100&offset=N` while organisers are creating events. Afterwards, a few events appear twice in the job's output.",
              prompt: "What caused the duplicates?",
              options: [
                "The default page size of 100 is too large for HTTP",
                "Inserts shift later rows, so OFFSET re-reads some",
                "The job needed a larger page size to avoid the overlap",
                "The job forgot to send an Idempotency-Key with each GET",
              ],
              answer: 1,
              feedback: [
                "Page size affects speed, not duplication.",
                "Correct. With offsets, a row inserted before your position pushes later rows into the next page. Keyset pagination remembers the position itself.",
                "Larger pages make it rarer per page, but any insert ahead of the offset still shifts rows.",
                "GET is already idempotent, and idempotency keys are for unsafe requests.",
              ],
              explain: "Offset pagination is unstable under concurrent writes. A keyset cursor on a unique sort key is not.",
            },
            {
              type: "single",
              prompt: "Why must a keyset cursor be built from `(starts_at, id)` rather than `starts_at` alone?",
              options: [
                "Rows sharing a timestamp could be skipped or repeated",
                "An index on starts_at alone cannot serve the ORDER BY",
                "Two fields make the cursor harder for clients to forge",
                "The id column makes the cursor shorter after encoding",
              ],
              answer: 0,
              feedback: [
                "Correct. The sort key must be unique; id is the tiebreaker that makes \"after this position\" unambiguous.",
                "An index on starts_at can serve that ordering. The problem is ties, not index use.",
                "Cursors are not a security boundary. The reason is that the sort key must be unique.",
                "Adding a field makes the cursor longer, not shorter.",
              ],
              explain: "Keyset pagination needs a total order. Append a unique column as a tiebreaker.",
            },
          ],
          takeaways: [
            "Always paginate collections, and clamp the page size on both sides.",
            "Keyset cursors over a unique sort key are fast at any depth and stable under writes; keep cursors opaque and validate them.",
            "Allow-list filters and sorts; never interpolate client input into ORDER BY.",
          ],
          resources: [
            {
              title: "RFC 8288: Web Linking",
              url: "https://www.rfc-editor.org/rfc/rfc8288.html",
              note: "The Link header",
            },
            {
              title: "IANA Link Relations registry",
              url: "https://www.iana.org/assignments/link-relations/link-relations.xhtml",
              note: "Registered rel values such as next, prev, first and last",
            },
          ],
        },
        {
          id: "idempotency-keys",
          title: "Idempotency keys for safe retries",
          objectives: [
            "Explain why retrying POST is unsafe without an idempotency mechanism",
            "Implement idempotency keys with atomic claiming, stored responses and request fingerprints",
            "Describe the behaviour in the IETF Idempotency-Key draft and label its standards status correctly",
          ],
          body: `Networks fail in the worst possible place: *after* the server did the work but *before* the client heard about it. The client sees a timeout and does not know whether the booking exists. If it retries a plain \`POST /bookings\`, the customer may be charged twice. If it does not retry, the booking may be lost. Idempotency keys let the client retry safely.

## The idea

The client generates a unique key for each *logical* operation, such as a random UUID, and sends it with the request:

\`\`\`text
POST /bookings
Idempotency-Key: "6f1c6a1e-6c7e-4b8e-9a51-2a1e0f6f3b9d"
Content-Type: application/json

{"eventId": "42", "seats": 2}
\`\`\`

The server remembers the key together with the outcome. A retry with the same key returns the *stored* outcome instead of running the operation again. A request with a new key is a new operation.

:::note Standards status, as of December 2026
The \`Idempotency-Key\` header is specified in an IETF Internet-Draft, *draft-ietf-httpapi-idempotency-key-header*. Its latest revision is -09, dated 21 November 2026, and it is a working-group document of the HTTPAPI WG. It is **not an RFC**, so details may change. The draft defines the value as a Structured Field String, which is why it is quoted above. The draft's implementation-status section lists APIs that already used the header, such as Stripe and Adyen, so expect variations, including unquoted values.
:::

## The behaviour the draft describes

- **Missing key** on an operation that requires one: \`400 Bad Request\`, with a problem body explaining what is needed.
- **Same key, same request, already completed**: return the result of the original request, as if it had just completed.
- **Same key, original still in progress**: \`409 Conflict\`. The client should retry later.
- **Same key, different request body**: \`422 Unprocessable Content\`. The client is reusing a key for a different operation, which is a client bug. Detecting this needs a *fingerprint* of the request, such as a hash of method, path and body.
- Keys are scoped by the server, typically per account or per API key, and expire after a documented period.

## An implementation on SQLite

The dangerous moment is between making the booking and saving its result. If the process dies there, or the save fails, the server has booked but does not remember it. So this version commits the key, the booking and the stored response in **one transaction**.

\`\`\`javascript
// idempotency.mjs: make POST /bookings safe to retry.
import { createHash } from "node:crypto";
import { HttpError } from "./http-helpers.mjs";

export const IDEMPOTENCY_SQL = \`
  CREATE TABLE IF NOT EXISTS idempotency_keys (
    user_id TEXT NOT NULL,
    key TEXT NOT NULL,
    fingerprint TEXT NOT NULL,
    response TEXT,
    created_at INTEGER NOT NULL,
    PRIMARY KEY (user_id, key)
  )\`;

export function fingerprint(method, path, body) {
  return createHash("sha256").update(\`\${method} \${path} \${JSON.stringify(body)}\`).digest("hex");
}

// operation must be synchronous and must only change this database. The key, the booking
// and the stored response then commit together, or not at all.
export function withIdempotency(db, { userId, key, print }, operation) {
  if (!key || key.length > 64) {
    throw new HttpError(400, { title: "Bad Request", detail: "Send an Idempotency-Key header (max 64 chars)." });
  }
  db.exec("BEGIN IMMEDIATE"); // one writer at a time: a duplicate waits here
  try {
    // Claim the key atomically. Only one request can insert this row.
    const claimed = db.prepare(\`
      INSERT INTO idempotency_keys (user_id, key, fingerprint, created_at)
      VALUES (?, ?, ?, ?) ON CONFLICT DO NOTHING\`)
      .run(userId, key, print, Date.now()).changes === 1;

    let result;
    if (claimed) {
      result = operation(); // { status, body, headers }
      if (typeof result?.then === "function") throw new TypeError("operation must be synchronous");
      db.prepare("UPDATE idempotency_keys SET response = ? WHERE user_id = ? AND key = ?")
        .run(JSON.stringify(result), userId, key);
    } else {
      const row = db.prepare("SELECT fingerprint, response FROM idempotency_keys WHERE user_id = ? AND key = ?")
        .get(userId, key);
      if (row.fingerprint !== print) {
        throw new HttpError(422, { title: "Unprocessable Content", detail: "Idempotency-Key reused with a different request." });
      }
      result = JSON.parse(row.response); // replay the stored result, do not run again
    }
    db.exec("COMMIT");
    return result;
  } catch (err) {
    // Undo the booking and the key together, so a retry starts clean.
    if (db.isTransaction) db.exec("ROLLBACK");
    throw err;
  }
}
\`\`\`

The handler wraps the real work:

\`\`\`javascript
const user = await authenticate(req);      // Lesson 10, or Lesson 12 for API keys
requireScope(user, "bookings:write");      // Lesson 11
const input = parseCreateBooking(await readJson(req)); // finish all waiting before the transaction
const result = withIdempotency(db,
  { userId: user.id, key: req.headers["idempotency-key"], print: fingerprint("POST", "/bookings", input) },
  () => {
    const id = bookSeats(db, user.id, input); // Lesson 15: checks capacity and inserts the row
    return { status: 201, body: { id, ...input, status: "confirmed" }, headers: { Location: \`/bookings/\${id}\` } };
  });
send(res, result.status, result.body, result.headers);
\`\`\`

The tests ran this behind a real HTTP server and checked each rule:

- A retry with the same key returned an identical \`201\` body and \`Location\`, and the bookings table still had one row.
- The same key from a *different user* was independent.
- A missing key gave \`400\`, and a reused key with \`seats: 3\` instead of \`2\` gave \`422\`.
- Twenty copies sent at once to two server processes got the same \`201\`, and made one booking. Here a duplicate waits and is then replayed, so it never needs the draft's \`409\`.
- When saving the response failed, the booking was rolled back too. The retry made exactly one booking.
- The process was killed after the booking but before the commit, and again after the commit but before the reply. Both times, a retry after the restart left exactly one booking.

## Why each design decision matters

**Claim the key atomically, before doing the work.** \`INSERT … ON CONFLICT DO NOTHING\` on a primary key means only one request can win the claim. Checking with \`SELECT\` and *then* inserting has a race window where two concurrent retries both see "no key" and both book. In PostgreSQL the same pattern works too. The [PostgreSQL course](#/course/postgresql-engineering) covers the transaction details.

**Store the response, not just "done".** A retry must get the same answer as the original, including the new resource's ID and \`Location\`, or the client cannot continue.

**Commit everything together.** If anything fails, \`ROLLBACK\` removes the booking and the key, so a retry starts clean. That includes refusals: an "Event is full" \`409\` is not stored, so the same key is tried afresh. Do not delete the key by hand: if only the save failed, the retry would book again. Keep the operation synchronous, because an \`await\` inside the transaction would let other requests on the same connection join it. Open the database with a \`timeout\`, such as \`new Database(path, { timeout: 2000 })\`. The default is 0, so a second process would fail at once instead of waiting.

**Effects outside the database need more.** You cannot roll back a card payment. Commit a key marked \`processing\` first, answer duplicates with \`409\`, and pass your own idempotency key to the payment provider. After a crash the key stays \`processing\`. Ask the provider what happened before you finish or release it.

**Scope and expire keys.** Scope by user so two customers' UUIDs can never collide. Expire rows after a documented window, such as 24 hours. A periodic \`DELETE … WHERE created_at < ?\` keeps the table small.

**Fingerprint carefully.** Hash a *canonical* form of the request. The example hashes the parsed and validated input, so whitespace does not matter. Nor does field order, because Zod returns keys in schema order. If you hash the raw body, sort the keys first.

## The client side

- Generate the key **once per user intent**, such as one click of "Book", and reuse it for every retry of that intent.
- Retry only on network errors, \`429\` and \`5xx\`, with exponential backoff and jitter. Retry a \`409\` only if its problem \`type\` says the original is still in progress, not if the event is full. Never retry \`400\` or \`422\` unchanged.
- Never reuse a key for a different request.

:::tip Prefer natural idempotency when you have it
If the client can choose the resource ID, \`PUT /bookings/{clientGeneratedId}\` is idempotent by HTTP semantics, with no extra table. Idempotency keys are for operations that must be \`POST\`.
:::`,
          keyTerms: [
            {
              term: "Idempotency key",
              definition: "A unique client-generated value that identifies one logical operation so retries can be recognised.",
            },
            {
              term: "Request fingerprint",
              definition: "A hash of the request's method, path and canonical body, used to detect key reuse with a different request.",
            },
            {
              term: "Internet-Draft",
              definition: "A work-in-progress IETF document; it is not a standard and may change or expire.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "An idempotency store",
            prompt: `Write \`createIdempotencyStore()\`, returning an object with \`handle(userId, key, fingerprint, operation)\`. \`operation\` is a synchronous function returning a response object \`{ status, body }\`. The store is a \`Map\` in memory, standing in for the database table.

Behaviour:

- Missing or empty \`key\`: return \`{ status: 400 }\` and do not run the operation.
- First time for this \`(userId, key)\`: run \`operation()\` once, remember its response and fingerprint, and return the response.
- Same \`(userId, key)\` and same \`fingerprint\`: return the **stored** response without running the operation again.
- Same \`(userId, key)\` with a different \`fingerprint\`: return \`{ status: 422 }\`.
- If \`operation()\` throws, store nothing and rethrow, so the client can retry.
- Different users' keys never collide, even with the same key string.`,
            starter: `function createIdempotencyStore() {
  const entries = new Map();
  return {
    handle(userId, key, fingerprint, operation) {
      // your code
    },
  };
}
`,
            solution: `function createIdempotencyStore() {
  const entries = new Map();
  return {
    handle(userId, key, fingerprint, operation) {
      if (!key) return { status: 400 };
      const id = JSON.stringify([userId, key]);
      const existing = entries.get(id);
      if (existing) {
        if (existing.fingerprint !== fingerprint) return { status: 422 };
        return existing.response;
      }
      const response = operation();
      entries.set(id, { fingerprint, response });
      return response;
    },
  };
}
`,
            tests: [
              {
                name: "runs once and replays",
                check: "(() => { const s = createIdempotencyStore(); let n = 0; const op = () => ({ status: 201, body: { id: ++n } }); const a = s.handle('u', 'k1', 'f', op); const b = s.handle('u', 'k1', 'f', op); return n === 1 && a.status === 201 && b.body.id === 1; })()",
              },
              {
                name: "missing key is 400 and does not run",
                check: "(() => { const s = createIdempotencyStore(); let n = 0; const r = s.handle('u', '', 'f', () => { n++; return { status: 201 }; }); return r.status === 400 && n === 0; })()",
              },
              {
                name: "an undefined key is 400 and does not run",
                check: "(() => { const s = createIdempotencyStore(); let n = 0; const r = s.handle('u', undefined, 'f', () => { n++; return { status: 201 }; }); return r.status === 400 && n === 0; })()",
              },
              {
                name: "different fingerprint is 422",
                check: "(() => { const s = createIdempotencyStore(); s.handle('u', 'k', 'f1', () => ({ status: 201 })); return s.handle('u', 'k', 'f2', () => ({ status: 201 })).status === 422; })()",
              },
              {
                name: "keys are scoped per user",
                check: "(() => { const s = createIdempotencyStore(); let n = 0; const op = () => ({ status: 201, body: { id: ++n } }); s.handle('alice', 'k', 'f', op); s.handle('bob', 'k', 'f', op); return n === 2; })()",
              },
              {
                name: "no ambiguity between user and key strings",
                check: "(() => { const s = createIdempotencyStore(); let n = 0; const op = () => ({ status: 201, body: { id: ++n } }); s.handle('a:b', 'c', 'f', op); s.handle('a', 'b:c', 'f', op); return n === 2; })()",
              },
              {
                name: "failure stores nothing",
                check: "(() => { const s = createIdempotencyStore(); try { s.handle('u', 'k', 'f', () => { throw new Error('down'); }); } catch (e) {} let n = 0; s.handle('u', 'k', 'f', () => { n++; return { status: 201 }; }); return n === 1; })()",
              },
              {
                name: "failure is rethrown",
                check: "(() => { const s = createIdempotencyStore(); try { s.handle('u', 'k', 'f', () => { throw new Error('down'); }); return false; } catch (e) { return e.message === 'down'; } })()",
              },
            ],
            hints: [
              "Build the Map key so that the user and key cannot run together: JSON.stringify([userId, key]) is unambiguous.",
              "Only call entries.set after operation() has returned successfully.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "What is the standards status of the `Idempotency-Key` header as of December 2026?",
              options: [
                "It is RFC 6585, alongside 428 and 429 status codes",
                "It is RFC 9110 section 9.2.2, defined for every POST",
                "A W3C Recommendation published for browser fetch()",
                "An IETF Internet-Draft, not yet an RFC (revision -09)",
              ],
              answer: 3,
              feedback: [
                "RFC 6585 defines status codes, not this header.",
                "RFC 9110 §9.2.2 defines idempotent methods; it does not define this header.",
                "The W3C is not involved; this is IETF work.",
                "Correct. draft-ietf-httpapi-idempotency-key-header is an HTTPAPI working-group draft, latest revision -09 (21 November 2026). It is not an RFC.",
              ],
              explain: "Label drafts as drafts: the behaviour is widely used, but the specification may still change.",
            },
            {
              type: "scenario",
              scenario: "A handler checks `SELECT … WHERE key = ?`, finds nothing, books the seats, then inserts the key. Two retries of the same request arrive within the same millisecond on two instances.",
              prompt: "What can happen?",
              options: [
                "Nothing: SELECT queries take locks that block the second request",
                "Both see no key and both book, so the customer is charged twice",
                "The second request gets 409, because SELECT detects the conflict",
                "A unique key on bookings rejects the second insert anyway",
              ],
              answer: 1,
              feedback: [
                "A plain SELECT does not reserve the key for the first request.",
                "Correct. Check-then-insert has a race window. Claim the key atomically first, for example with INSERT … ON CONFLICT DO NOTHING on a primary key.",
                "Nothing in this flow produces a 409. Both requests take the \"new\" path.",
                "Only if such a constraint exists. A user may legitimately book one event twice, so there usually is not one.",
              ],
              explain: "The claim must be atomic, enforced by a unique constraint, and it must happen before the side effect.",
            },
          ],
          takeaways: [
            "Idempotency keys make POST retries safe by replaying the stored result of the first attempt.",
            "Claim keys atomically, and commit the key, the work and the stored response in one transaction.",
            "Scope keys per account, fingerprint the request, and expire old keys.",
            "The Idempotency-Key header is an IETF draft as of December 2026, so document the behaviour you implement.",
          ],
          resources: [
            {
              title: "The Idempotency-Key HTTP Header Field (Internet-Draft)",
              url: "https://datatracker.ietf.org/doc/draft-ietf-httpapi-idempotency-key-header/",
              note: "Work in progress; check the latest revision",
            },
          ],
        },
        {
          id: "optimistic-concurrency",
          title: "Optimistic concurrency with ETags",
          objectives: [
            "Explain the lost-update problem and how If-Match with 412 prevents it",
            "Require conditional writes with 428 and compare ETags with the strong comparison",
            "Implement compare-and-set updates so the check cannot race",
          ],
          body: `Two organisers open the same event in their dashboards. Alice changes the title, and Bob changes the capacity. Each client sends the whole edited event. Whoever saves second silently overwrites the other's change. This is the **lost update** problem. Nothing errors, nothing is logged, and the data is simply wrong. HTTP has had a standard fix for decades: entity tags and conditional requests.

## ETags in one paragraph

An \`ETag\` response header is a *validator*: an opaque string that changes whenever the representation changes (RFC 9110 §8.8.3). It can be **strong** (\`"v7"\`), meaning byte-for-byte identical content, or **weak** (\`W/"v7"\`), meaning semantically equivalent content. How you compute it is up to you. A version counter, an update timestamp or a content hash all work, as long as it changes on every write.

## Conditional writes with If-Match

The client sends back the ETag it last saw:

\`\`\`text
GET /events/1                      ->  200  ETag: "v1"
PATCH /events/1  If-Match: "v1"    ->  200  ETag: "v2"     (Alice wins)
PATCH /events/1  If-Match: "v1"    ->  412 Precondition Failed   (Bob's view is stale)
\`\`\`

RFC 9110 §13.1.1 says a server MUST use the **strong comparison** for \`If-Match\`. A weak tag never matches, and \`If-Match: *\` matches any current representation. When the condition is false, the server can answer \`412 Precondition Failed\`. Bob's client then re-reads the event, shows him Alice's change, and lets him reapply his own. Nobody's work disappears silently.

What if a client does not send \`If-Match\` at all? Then you are back to last-write-wins. RFC 6585 defines **\`428 Precondition Required\`** for servers that insist on conditional requests. Its purpose is to avoid exactly this lost-update problem.

## An implementation

This server uses a \`version\` column as the ETag source and JSON Merge Patch from Lesson 2 as the patch format.

\`\`\`javascript
// event-concurrency.mjs: optimistic concurrency with ETag and If-Match.
import { createServer } from "node:http";
import { send, problem, parseUrl, requireMediaType, readJson, withErrors, HttpError } from "./http-helpers.mjs";
import { applyMergePatch } from "./merge-patch.mjs";

const MERGE_PATCH = "application/merge-patch+json";
const etagOf = (row) => \`"v\${row.version}"\`; // strong validator: changes on every write

function ifMatchSatisfied(header, current) {
  if (header.trim() === "*") return true;
  // Strong comparison: weak tags (W/"...") never match for If-Match.
  return header.split(",").map((t) => t.trim()).includes(current);
}

export function createEventsServer(db) {
  const get = db.prepare("SELECT id, title, capacity, version FROM events WHERE id = ?");
  const update = db.prepare(
    "UPDATE events SET title = ?, capacity = ?, version = version + 1 WHERE id = ? AND version = ?",
  );

  return createServer(withErrors(async (req, res) => {
    // Real code: authenticate first, and let only the event's organiser PATCH (Lesson 11).
    const m = parseUrl(req).pathname.match(/^\\/events\\/(\\d+)$/);
    const row = m && get.get(m[1]);
    if (!row) return problem(res, 404, { title: "Not Found" });
    const { version, ...event } = row;

    if (req.method === "GET") return send(res, 200, event, { ETag: etagOf(row) });
    if (req.method !== "PATCH") return problem(res, 405, { title: "Method Not Allowed" }, { Allow: "GET, PATCH" });

    requireMediaType(req, MERGE_PATCH); // known from the headers, so it comes before If-Match
    const ifMatch = req.headers["if-match"];
    if (!ifMatch) throw new HttpError(428, { title: "Precondition Required", detail: "Send If-Match with the ETag you last saw." });
    if (!ifMatchSatisfied(ifMatch, etagOf(row))) throw new HttpError(412, { title: "Precondition Failed" });

    const patched = applyMergePatch(event, await readJson(req, { accept: MERGE_PATCH }));
    // patched?.title: a patch of null replaces the whole event with null.
    if (typeof patched?.title !== "string" || !Number.isInteger(patched.capacity) || patched.capacity < 0) {
      throw new HttpError(422, { title: "Unprocessable Content" });
    }
    // Compare-and-set: if someone else wrote since our read, zero rows change.
    if (update.run(patched.title, patched.capacity, row.id, version).changes === 0) {
      throw new HttpError(412, { title: "Precondition Failed" });
    }
    const fresh = get.get(row.id);
    return send(res, 200, { id: fresh.id, title: fresh.title, capacity: fresh.capacity }, { ETag: etagOf(fresh) });
  }));
}
\`\`\`

The test played the Alice-and-Bob story against a running server. A \`text/plain\` body got \`415\` even with a stale tag: RFC 9110 §13.2.1 puts checks that need only the headers before preconditions. A \`PATCH\` with no \`If-Match\` got \`428\`. Alice's patch with \`"v1"\` got \`200\` and the new ETag \`"v2"\`. Bob's patch with the stale \`"v1"\` got \`412\`. A weak \`W/"v2"\` also got \`412\` because of strong comparison. A list \`"v9", "v2"\` matched, \`*\` passed the precondition, and the final state contained Alice's title and the later capacity, with no lost update.

## Check-then-act is not enough on its own

Look closely at the handler. It compares the ETag *and then* runs:

\`\`\`sql
UPDATE events SET title = ?, capacity = ?, version = version + 1
WHERE id = ? AND version = ?
\`\`\`

Why both? Between reading the row and writing it, another request could commit. If the \`UPDATE\` only said \`WHERE id = ?\`, two requests that both passed the \`If-Match\` check could both write, which is the lost update again in a smaller window. Putting the version in the \`WHERE\` clause makes the write a **compare-and-set**. Zero changed rows means someone else won, so we answer \`412\`. The header check gives a fast, clear answer. The \`WHERE\` clause gives correctness.

This is **optimistic** concurrency: no locks are held while the user thinks, and conflicts are detected at write time. It suits APIs well, because HTTP requests are independent and a user may take minutes between read and write. Pessimistic locking (\`SELECT … FOR UPDATE\`) holds a database lock and only makes sense *within* a single short request. Locking and isolation levels are covered in the [PostgreSQL course](#/course/postgresql-engineering).

## Capacity: the same race, the same cure

Selling seats has the same gap. If you \`SELECT\` the free seats and then insert a booking, two requests can both see the last seat and both take it. Put the check inside the write. Here \`events\` has a \`booked\` column next to \`capacity\`. These are the tables that the lesson code uses, apart from the two created in Lessons 14 and 16:

\`\`\`sql
-- schema.sql: the tables that the lessons share. Foreign keys are left out to keep it short.
CREATE TABLE users    (id TEXT PRIMARY KEY, role TEXT NOT NULL);
CREATE TABLE api_keys (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, key_hash TEXT NOT NULL,
                       scopes TEXT NOT NULL, revoked INTEGER NOT NULL);
CREATE TABLE events   (id INTEGER PRIMARY KEY, title TEXT NOT NULL, city TEXT NOT NULL,
                       starts_at TEXT NOT NULL, capacity INTEGER NOT NULL,
                       booked INTEGER NOT NULL DEFAULT 0, version INTEGER NOT NULL DEFAULT 1);
CREATE TABLE bookings (id INTEGER PRIMARY KEY, user_id TEXT NOT NULL, event_id INTEGER NOT NULL,
                       seats INTEGER NOT NULL, note TEXT, status TEXT NOT NULL);
\`\`\`

The booking function changes \`events\` first:

\`\`\`javascript
// book-seats.mjs: never sell more seats than exist. Call it inside withIdempotency (Lesson 14).
import { HttpError } from "./http-helpers.mjs";

export function bookSeats(db, userId, { eventId, seats, note }) {
  // The check and the change are one statement, so no other request can get between them.
  const taken = db.prepare(
    "UPDATE events SET booked = booked + :seats WHERE id = :eventId AND booked + :seats <= capacity",
  ).run({ seats, eventId });
  if (taken.changes === 0) {
    const event = db.prepare("SELECT capacity - booked AS remaining FROM events WHERE id = ?").get(eventId);
    if (!event) {
      throw new HttpError(422, { title: "Unprocessable Content", errors: [{ pointer: "/eventId", code: "unknown_event" }] });
    }
    throw new HttpError(409, {
      type: "https://api.example.test/problems/event-full",
      title: "Event is full",
      remainingSeats: event.remaining,
    });
  }
  const { lastInsertRowid } = db.prepare(
    "INSERT INTO bookings (user_id, event_id, seats, note, status) VALUES (?, ?, ?, ?, 'confirmed')",
  ).run(userId, eventId, seats, note ?? null);
  return String(lastInsertRowid);
}
\`\`\`

Zero changed rows means there are not enough seats, or no such event. The code looks up which, and answers \`409\` or \`422\`. Run it inside the transaction from Lesson 14, so the seat count, the booking and the stored response commit together. Ten parallel requests for the last two seats gave exactly two \`201\`s and eight \`409\`s. Cancelling must subtract the seats in the same way, and lowering \`capacity\` must not go below \`booked\`. The \`PATCH\` handler above does not check that, so add it before you combine the two.

## Precondition order and other conditionals

RFC 9110 §13.2.2 fixes the order in which a server evaluates preconditions: \`If-Match\`, then \`If-Unmodified-Since\`, then \`If-None-Match\`, then \`If-Modified-Since\`, then \`If-Range\`. For write APIs, \`If-Match\` is the one that matters. \`If-None-Match: *\` on a \`PUT\` means "create only if it does not already exist", which is handy for client-chosen IDs. \`If-None-Match\` on \`GET\` powers caching, as Lesson 17 shows.

## Design notes

- **Return the ETag on every read and every successful write**, so the client always holds a fresh one.
- **Make the 412 actionable**: say in the Problem Details \`detail\` that the resource changed, and consider including the current ETag in the response.
- **Expose the ETag to browsers.** For cross-origin browser clients, list \`ETag\` in \`Access-Control-Expose-Headers\`, or the client's JavaScript cannot read it.
- **Unknown fields in a merge patch.** This example ignores fields it does not store. A production API should reject them with \`422\`, using the strict schema from Lesson 6.`,
          keyTerms: [
            {
              term: "ETag",
              definition: "An opaque validator for a representation that changes whenever the representation changes.",
            },
            {
              term: "Lost update",
              definition: "Two clients edit the same resource, and the later write silently overwrites the earlier one.",
            },
            {
              term: "Compare-and-set",
              definition: "A write that succeeds only if the stored version still matches the expected one.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Evaluate write preconditions",
            prompt: `Write \`checkWritePreconditions(req, currentEtag)\`. \`req\` models a request as \`{ method, headers }\`, with lower-case header names. \`currentEtag\` is the resource's current strong ETag, such as \`'"v3"'\`, or \`null\` if the resource does not exist.

Return \`null\` if the write may proceed, or a status number:

- If there is no \`if-match\` header and no \`if-none-match\` header: \`428\`.
- \`if-match\`: \`*\` matches any existing resource. Otherwise it is a comma-separated list of tags. Use the **strong** comparison: a weak tag such as \`W/"v3"\` never matches. If it does not match (or the resource does not exist), return \`412\`.
- \`if-none-match: *\` means "only if it does not exist". If the resource exists, return \`412\`.
- If both headers are present, evaluate \`if-match\` first.`,
            starter: `function checkWritePreconditions(req, currentEtag) {
  // your code
}
`,
            solution: `function checkWritePreconditions(req, currentEtag) {
  const ifMatch = req.headers["if-match"];
  const ifNoneMatch = req.headers["if-none-match"];
  if (ifMatch === undefined && ifNoneMatch === undefined) return 428;
  if (ifMatch !== undefined) {
    if (currentEtag === null) return 412;
    if (ifMatch.trim() !== "*") {
      const tags = ifMatch.split(",").map((t) => t.trim());
      const strongMatch = tags.some((t) => !t.startsWith("W/") && t === currentEtag);
      if (!strongMatch) return 412;
    }
  }
  if (ifNoneMatch !== undefined && ifNoneMatch.trim() === "*" && currentEtag !== null) return 412;
  return null;
}
`,
            tests: [
              {
                name: "no conditional header is 428",
                check: "checkWritePreconditions({method:'PATCH', headers:{}}, '\"v1\"') === 428",
              },
              {
                name: "matching tag proceeds",
                check: "checkWritePreconditions({method:'PATCH', headers:{'if-match':'\"v1\"'}}, '\"v1\"') === null",
              },
              {
                name: "stale tag is 412",
                check: "checkWritePreconditions({method:'PATCH', headers:{'if-match':'\"v1\"'}}, '\"v2\"') === 412",
              },
              {
                name: "weak tags never match If-Match",
                check: "checkWritePreconditions({method:'PATCH', headers:{'if-match':'W/\"v2\"'}}, '\"v2\"') === 412",
              },
              {
                name: "lists are supported",
                check: "checkWritePreconditions({method:'PATCH', headers:{'if-match':'\"v9\", \"v2\"'}}, '\"v2\"') === null",
              },
              {
                name: "star matches an existing resource only",
                check: "checkWritePreconditions({method:'PUT', headers:{'if-match':'*'}}, '\"v2\"') === null && checkWritePreconditions({method:'PUT', headers:{'if-match':'*'}}, null) === 412",
              },
              {
                name: "If-None-Match * creates only",
                check: "checkWritePreconditions({method:'PUT', headers:{'if-none-match':'*'}}, null) === null && checkWritePreconditions({method:'PUT', headers:{'if-none-match':'*'}}, '\"v1\"') === 412",
              },
              {
                name: "both headers are evaluated",
                check: "checkWritePreconditions({method:'PUT', headers:{'if-match':'\"v1\"', 'if-none-match':'*'}}, '\"v1\"') === 412",
              },
            ],
            hints: [
              "Handle the \"neither header\" case first.",
              "Split If-Match on commas and trim; reject any tag that starts with W/ before comparing.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "Alice and Bob both load event 1 and receive `ETag: \"v4\"`. Alice saves with `If-Match: \"v4\"` and gets `200` with `ETag: \"v5\"`. Bob then saves with `If-Match: \"v4\"`.",
              prompt: "What should Bob's request receive, and what should his client do?",
              options: [
                "200, because Bob's changes are newer than Alice's",
                "409; retry the same request until it succeeds",
                "428; send the request again without If-Match",
                "412; re-read the event and let Bob reapply his edit",
              ],
              answer: 3,
              feedback: [
                "That silently discards Alice's change: the lost update.",
                "Blind retries will fail forever, because the tag is still stale.",
                "428 means a precondition is missing. Bob sent one, and it failed.",
                "Correct. The precondition failed because the event changed. The client fetches the new version and merges or redoes the edit.",
              ],
              explain: "If-Match turns a silent overwrite into an explicit 412 that the client can resolve.",
            },
            {
              type: "single",
              prompt: "Why does the example also put `AND version = ?` in the UPDATE, after already checking If-Match?",
              options: [
                "It makes the update faster by using the version index",
                "It repeats the strong comparison so weak tags fail",
                "Another write can commit between the check and the update",
                "It is only needed on SQLite; PostgreSQL serialises UPDATEs",
              ],
              answer: 2,
              feedback: [
                "Speed is not the purpose. Correctness under concurrency is.",
                "Strong versus weak comparison is done in the header check. The WHERE clause is about concurrent writes.",
                "Correct. The WHERE clause makes the write a compare-and-set, so a race between the check and the write cannot cause a lost update.",
                "PostgreSQL at its default isolation level does not prevent this lost update either. The conditional WHERE does.",
              ],
              explain: "The header check gives a clear early answer; the conditional UPDATE guarantees correctness.",
            },
          ],
          takeaways: [
            "Return an ETag on every read and write, and require If-Match for updates (428 if missing).",
            "If-Match uses the strong comparison; a stale or weak tag gets 412.",
            "Back the header check with a compare-and-set write so the race window disappears.",
            "Check capacity inside the UPDATE that takes the seats, never in a separate SELECT.",
          ],
          resources: [
            {
              title: "RFC 9110 section 13: Conditional requests",
              url: "https://www.rfc-editor.org/rfc/rfc9110.html#name-conditional-requests",
              note: "If-Match, If-None-Match and evaluation order",
            },
          ],
        },
        {
          id: "async-operations-webhooks",
          title: "Long-running operations and webhooks",
          objectives: [
            "Model long-running work as a status resource returned with 202 Accepted",
            "Sign and verify webhooks with HMAC, timestamps and replay protection",
            "Design webhook delivery for at-least-once semantics and SSRF safety",
          ],
          body: `Some operations take longer than any client should wait on an open connection: exporting a year of bookings, generating 5,000 tickets, running a refund through a payment provider. Holding a request open for minutes ties up connections, collides with proxy timeouts, and leaves the client unsure what happened when the connection drops. Model the work as a resource instead, and tell the client when it is done.

## 202 Accepted plus a status resource

RFC 9110 §15.3.3 defines \`202 Accepted\` for exactly this: the request was accepted for processing, but processing has not completed and might still fail. The response should describe the current status and point to a status monitor.

\`\`\`javascript
// exports-async.mjs: a long-running operation as a status resource.
import { createServer } from "node:http";
import { randomUUID } from "node:crypto";
import { send, problem, parseUrl, withErrors } from "./http-helpers.mjs";

const jobs = new Map(); // id -> { userId, job }. Real code: a table.

export function createExportsServer({ authenticate }) {
  return createServer(withErrors(async (req, res) => {
    const user = await authenticate(req);
    const { pathname } = parseUrl(req);
    if (pathname === "/exports") {
      if (req.method !== "POST") return problem(res, 405, { title: "Method Not Allowed" }, { Allow: "POST" });
      const id = randomUUID();
      const job = { id, state: "pending", createdAt: new Date().toISOString() };
      jobs.set(id, { userId: user.id, job });
      // Real code: put { id } on a queue. A worker does the export, then calls finishExport.
      return send(res, 202, job, { Location: \`/exports/\${id}\`, "Retry-After": "5" });
    }
    const m = pathname.match(/^\\/exports\\/([0-9a-f-]{36})$/);
    if (m) {
      if (req.method !== "GET") return problem(res, 405, { title: "Method Not Allowed" }, { Allow: "GET" });
      const found = jobs.get(m[1]);
      // Someone else's export looks the same as a missing one (Lesson 11).
      if (found?.userId !== user.id) return problem(res, 404, { title: "Not Found" });
      const retry = found.job.state === "pending" ? { "Retry-After": "5" } : {};
      return send(res, 200, found.job, retry);
    }
    return problem(res, 404, { title: "Not Found" });
  }));
}

export function finishExport(id, fileUrl) {
  Object.assign(jobs.get(id).job, { state: "succeeded", result: { href: fileUrl } });
}
\`\`\`

The flow, as tested against the running server:

\`\`\`text
POST /exports                 -> 202  Location: /exports/0b7c…   {"state":"pending"}
GET  /exports/0b7c…           -> 200  Retry-After: 5             {"state":"pending"}
   ... a worker finishes ...
GET  /exports/0b7c…           -> 200                             {"state":"succeeded","result":{"href":"/files/export-1.csv"}}
\`\`\`

Design notes:

- **The job is a real resource** with an ID, a state machine (\`pending\`, \`running\`, \`succeeded\`, \`failed\`), timestamps and, on failure, a Problem Details object explaining why.
- **Link to the result** rather than embedding it. The status resource stays small, and the file can have its own caching and authorization.
- **\`Retry-After\` on the status response** tells polling clients how long to wait. RFC 9110 defines \`Retry-After\` for \`503\` and redirects. Using it on \`202\` and \`200\` as a polling hint is a widespread convention, not something RFC 9110 specifies for those codes, so document it.
- **Make the \`POST\` idempotent** with an Idempotency-Key (Lesson 14). Otherwise a retried request starts a second export.
- **Authorize the status resource like any other.** \`/exports/{id}\` is an object ID, so the BOLA rules apply. The code stores the owner and answers \`404\` to everyone else.

## Webhooks: let the server call the client

Polling is simple but wasteful. **Webhooks** reverse the direction: the client registers an HTTPS URL, and your API sends a \`POST\` there when something happens (\`booking.confirmed\`, \`export.succeeded\`). That makes *you* a client of somebody else's server, and the receiver must treat every incoming webhook as untrusted until proven otherwise.

### Signing and verifying

The sender computes an HMAC over the delivery ID, a timestamp and the exact raw body, using a secret shared with that subscriber. The receiver recomputes it and compares.

\`\`\`javascript
// webhooks.mjs: sign outgoing webhooks, verify and store incoming ones.
import { createHmac, timingSafeEqual } from "node:crypto";

const sign = (secret, id, timestamp, rawBody) =>
  createHmac("sha256", secret).update(\`\${id}.\${timestamp}.\`).update(rawBody).digest();

// Sender: sign the id, the timestamp and the exact bytes of the body together.
// Every retry keeps the same id but is signed again with a new timestamp.
export function signWebhook(secret, { id, timestamp, rawBody }) {
  return \`t=\${timestamp},v1=\${sign(secret, id, timestamp, rawBody).toString("hex")}\`;
}

// Receiver, step 1: is this delivery authentic and fresh? A repeat can be both.
export function verifyWebhook(secret, { id, signature, rawBody, now, toleranceSec = 300 }) {
  const parts = Object.fromEntries(String(signature).split(",").map((p) => p.split("=")));
  const timestamp = Number(parts.t);
  if (!Number.isInteger(timestamp) || !parts.v1) return false;
  if (Math.abs(now - timestamp) > toleranceSec) return false; // too old (or from the future)

  const expected = sign(secret, id, timestamp, rawBody);
  const given = Buffer.from(parts.v1, "hex");
  // timingSafeEqual throws on different lengths, so check length first.
  return given.length === expected.length && timingSafeEqual(given, expected);
}

export const WEBHOOK_SQL = \`
  CREATE TABLE IF NOT EXISTS webhook_events (
    id TEXT PRIMARY KEY,
    body TEXT NOT NULL,
    received_at INTEGER NOT NULL,
    processed_at INTEGER
  )\`;

// Receiver, step 2: store the event and its id in one statement, then answer.
// Returns the status to send. A worker processes rows where processed_at is null.
export function receiveWebhook(db, secret, delivery) {
  if (!verifyWebhook(secret, delivery)) return 400;
  db.prepare("INSERT INTO webhook_events (id, body, received_at) VALUES (?, ?, ?) ON CONFLICT DO NOTHING")
    .run(delivery.id, String(delivery.rawBody), delivery.now);
  return 204; // the same answer for a repeat, so the sender stops retrying
}
\`\`\`

Each line defends against something, and each defence was tested:

- **HMAC over the raw bytes.** Verify *before* parsing JSON, against the body exactly as received. Re-serialising parsed JSON can change whitespace or key order and break the signature. A tampered body fails.
- **A timestamp in the signed data, plus a tolerance window** (5 minutes here). A captured delivery replayed an hour later fails, even though its signature is genuine. This check is one subtraction, so it runs before the HMAC, which must hash the whole body.
- **The delivery ID in the signed data, plus a unique ID column.** A repeat inside the window has a genuine signature, so \`verifyWebhook\` accepts it. The primary key then stops it being stored twice.
- **Constant-time comparison** with \`crypto.timingSafeEqual\`, so response timing does not reveal how many bytes of a forged signature were right. It throws if the two buffers have different lengths, so check the length first. A truncated signature returns \`false\` instead of crashing the receiver.
- **Wrong secret, wrong ID, malformed header** all return \`false\`, and the receiver answers \`400\`.

### Delivery semantics

- **At-least-once, not exactly-once.** Networks fail, so senders retry, and receivers must ignore repeats by ID. Each retry keeps its ID but is signed with a new timestamp. If the sender reused the old signature, a late retry would always be rejected and the event lost.
- **Answer \`2xx\` to a repeat.** An error would make the sender try again.
- **Store only after verifying, and before answering.** A forged event stored first could take a real event's ID. If you answer \`2xx\` and then crash before storing, the sender will not try again.
- **Store the event and its ID together.** If you record the ID first and crash before storing the event, the retry looks like a repeat and the event is lost.
- **Keep IDs for the sender's whole retry period**, often days. The 5-minute tolerance is not enough, because a retry hours later carries a fresh timestamp. Even for replays alone you need twice the tolerance, because a timestamp may be 5 minutes in the future as well as the past.
- **Retry with backoff** on timeouts and \`5xx\`, for a bounded period, then mark the subscription unhealthy and tell its owner.
- **Acknowledge fast.** Verify, store, return \`2xx\`, and let a worker do the slow work afterwards. If the answer is late, the sender times out and sends the event again. The worker should save its result and set \`processed_at\` in one transaction.
- **Order is not guaranteed.** \`booking.cancelled\` can arrive before \`booking.confirmed\`. Include a timestamp or version so receivers can ignore stale events, or send "thin" events that tell the receiver to \`GET\` the current state.

:::warning Webhook URLs are an SSRF surface
A subscriber chooses the URL, and your servers call it. An attacker can register \`http://169.254.169.254/…\` or an internal hostname and make your infrastructure call it. That is **API7:2023 Server Side Request Forgery** in the OWASP API Top 10. Require HTTPS, resolve the host and refuse private, loopback and link-local addresses. Do this on every delivery, connect to the address you checked rather than resolving the name again, and do not follow redirects. Send webhooks from an isolated network egress.
:::`,
          keyTerms: [
            {
              term: "Status resource",
              definition: "A resource representing the progress and outcome of a long-running operation.",
            },
            {
              term: "Webhook",
              definition: "An HTTP callback: your API sends a request to a URL the client registered when an event happens.",
            },
            {
              term: "HMAC",
              definition: "A keyed hash that proves a message came from someone holding the shared secret and was not altered.",
            },
            {
              term: "At-least-once delivery",
              definition: "Every event is delivered one or more times, so receivers must deduplicate.",
            },
          ],
          exercise: {
            type: "order",
            title: "Verify an incoming webhook",
            prompt: "Put the receiver's steps in a safe order. Do the cheaper check first, and leave slow work until after the answer.",
            items: [
              "Read the signature header and the raw body bytes, without parsing the body",
              "Reject the request if the signed timestamp is outside the tolerance window",
              "Recompute the HMAC over id, timestamp and raw body and compare in constant time",
              "Insert the event under its id, doing nothing if that id is already stored",
              "Return 2xx quickly, for a new event and for a repeat",
              "Let a worker process newly stored events",
            ],
            explain: "Both checks need the header, so read it first. The timestamp check is cheaper than the HMAC, so it comes next. Store only after both pass, or a forged event could take a real id. Store before you answer, or a crash could lose an event that the sender thinks you have. Slow work comes last, because a late answer makes the sender retry.",
          },
          check: [
            {
              type: "single",
              prompt: "A webhook receiver parses the JSON body, re-serialises it with `JSON.stringify`, and computes the HMAC over that. Valid deliveries keep failing verification. Why?",
              options: [
                "Re-serialising can change bytes, so the HMAC differs",
                "Sender and receiver must use the same JSON library",
                "The HMAC secret must be base64-decoded before use",
                "The sender should have signed the parsed object instead",
              ],
              answer: 0,
              feedback: [
                "Correct. Whitespace, key order and number formatting can differ. Verify over the raw body exactly as received.",
                "Matching libraries would not guarantee identical bytes either. Verify the raw body instead.",
                "Secret encoding must match the sender's, but this fails even with the right secret, because the signed bytes changed.",
                "There is no canonical \"parsed object\" to sign across languages. The bytes are the contract.",
              ],
              explain: "Signatures cover bytes. Keep the raw body for verification, and parse only after it passes.",
            },
            {
              type: "multi",
              prompt: "Which measures protect a webhook receiver against replayed deliveries? Select all that apply.",
              options: [
                "Requiring the sender's User-Agent to match a known value",
                "Comparing signatures with crypto.timingSafeEqual",
                "Remembering stored delivery ids and ignoring repeats",
                "Including a timestamp in the signed data and rejecting old ones",
              ],
              answers: [2, 3],
              feedback: [
                "Headers like User-Agent are trivially forged.",
                "Constant-time comparison stops timing attacks on the signature, not replays of a genuine one.",
                "Yes. This catches replays inside the window and also deduplicates retries.",
                "Yes. A captured delivery stops working after the tolerance window.",
              ],
              explain: "Replay protection needs freshness (signed timestamp) plus uniqueness (seen-id store).",
            },
          ],
          takeaways: [
            "Return 202 with Location to a status resource for slow work, and make the POST idempotent.",
            "Sign webhooks with HMAC over id, timestamp and raw body; verify in constant time, reject stale deliveries, and answer 2xx to repeats without processing them again.",
            "Webhooks are at-least-once and unordered, and subscriber URLs are an SSRF risk.",
          ],
          resources: [
            {
              title: "Node.js crypto: timingSafeEqual",
              url: "https://nodejs.org/api/crypto.html#cryptotimingsafeequala-b",
              note: "Constant-time comparison and its length requirement",
            },
            {
              title: "OWASP API7:2023 Server Side Request Forgery",
              url: "https://api-security.owasp.org/editions/2023/en/0xa7-server-side-request-forgery/",
              note: "Why outbound calls to client-chosen URLs need restrictions",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A list endpoint accepts `?sort=` and builds `ORDER BY ${req.query.sort}` because placeholders \"don't work for column names\".",
            prompt: "What is the right fix?",
            options: [
              "Escape quotes in the sort value before inserting it",
              "Remove sorting from the API and sort on the client",
              "Map allowed sort names to fixed SQL, and 400 otherwise",
              "Wrap the value in double quotes so it is an identifier",
            ],
            answer: 2,
            feedback: [
              "Escaping does not stop injection of expressions that need no quotes.",
              "That throws away a useful feature and forces clients to download everything.",
              "Correct. An allow-list maps client words to fixed, indexed SQL fragments, so nothing from the client reaches the query text.",
              "Identifier quoting can be broken out of, and it still allows sorting by any column, including unindexed ones.",
            ],
            explain: "Identifiers cannot be bound, so allow-list them. That also limits sorts to ones you can index.",
          },
          {
            type: "fill",
            prompt: "A server that requires clients to send If-Match on updates should reject an update without it using status code ____.",
            accept: ["428", "428 Precondition Required"],
            explain: "RFC 6585 defines 428 Precondition Required for servers that require conditional requests, to prevent lost updates.",
          },
          {
            type: "debug",
            prompt: "This keyset query returns duplicates and skips rows at page boundaries. Click the faulty line.",
            language: "sql",
            code: `SELECT id, title, starts_at
FROM events
WHERE starts_at > :lastStartsAt
ORDER BY starts_at, id
LIMIT :n;`,
            answerLine: 3,
            fix: "WHERE (starts_at, id) > (:lastStartsAt, :lastId)",
            explain: "Comparing only starts_at skips the remaining rows that share the last timestamp. Compare the full (starts_at, id) key.",
          },
          {
            type: "single",
            prompt: "A client retries `POST /bookings` with the same `Idempotency-Key` but changes `seats` from 2 to 3. What does the IETF draft say the server should do?",
            options: [
              "Respond 409, because the first booking is still pending",
              "Return the stored 201 and ignore the changed body",
              "Apply the new body, since the latest request wins",
              "Respond 422, because the key is reused for a new request",
            ],
            answer: 3,
            feedback: [
              "The draft uses 409 for a duplicate that arrives while the original is still processing, not for a changed body.",
              "Silently returning an unrelated result hides a client bug.",
              "That would make the key meaningless and could double-book.",
              "Correct. The draft says a server that fingerprints requests SHOULD answer 422 when a key is reused with a different payload.",
            ],
            explain: "Same key with the same request: replay. Same key with a different request: 422. Original still running: 409.",
          },
          {
            type: "scenario",
            scenario: "An export takes about 4 minutes. The current endpoint holds the HTTP connection open until it finishes, and clients behind corporate proxies keep getting `504 Gateway Timeout`.",
            prompt: "Which redesign is best?",
            options: [
              "Raise every proxy and load-balancer timeout to 10 minutes",
              "Stream whitespace to keep the connection open until done",
              "Return 200 at once with an empty body and email the file",
              "Return 202 with Location to a status resource and poll it",
            ],
            answer: 3,
            feedback: [
              "You do not control your clients' proxies, and long-held connections waste capacity.",
              "A fragile workaround that still ties up a connection and breaks on any interruption.",
              "A 200 claims the work succeeded when it has not even started.",
              "Correct. RFC 9110 defines 202 for work accepted but not finished. A status resource (or a webhook) reports completion.",
            ],
            explain: "Long-running work becomes a resource: 202 + Location, a status resource, and optionally a webhook on completion.",
          },
          {
            type: "multi",
            prompt: "Which statements about webhook delivery are true? Select all that apply.",
            options: [
              "Receivers must be idempotent because senders retry",
              "A valid HMAC proves the event has not been delivered before",
              "Subscriber URLs must be checked so they cannot target internal hosts",
              "Events always arrive in the order in which they happened",
            ],
            answers: [0, 2],
            feedback: [
              "Yes. Delivery is at-least-once.",
              "No. A replayed delivery has a perfectly valid HMAC. You need timestamps and seen ids.",
              "Yes. Otherwise webhooks become a server-side request forgery tool (API7:2023).",
              "No. Order is not guaranteed. Include timestamps or versions so stale events can be ignored.",
            ],
            explain: "Webhooks are at-least-once and unordered. Authenticity is not freshness, and outbound URLs need SSRF controls.",
          },
          {
            type: "single",
            prompt: "Which comparison does RFC 9110 require for `If-Match`?",
            options: [
              "Strong comparison, so weak tags never match",
              "Prefix comparison, so \"v2\" matches \"v2-gzip\"",
              "Weak comparison, so W/\"v2\" matches \"v2\"",
              "Case-insensitive comparison of the tag text",
            ],
            answer: 0,
            feedback: [
              "Correct. §13.1.1: the origin server MUST use the strong comparison for If-Match.",
              "There is no prefix matching for entity tags.",
              "Weak comparison is for If-None-Match.",
              "Entity tags are compared character by character, so case matters.",
            ],
            explain: "If-Match protects writes, so it demands byte-identical representations: strong comparison only.",
          },
        ],
      },
    },
    {
      id: "performance-and-operations",
      title: "Performance and operations",
      summary: "Cache responses correctly, rate-limit and bound request cost, protect privacy in data and logs, and test and run the API like a production service.",
      lessons: [
        {
          id: "http-caching",
          title: "HTTP caching for APIs",
          objectives: [
            "Choose Cache-Control directives for public, per-user and sensitive responses",
            "Implement conditional GET with ETag, If-None-Match and 304 using weak comparison",
            "Use Vary correctly and avoid serving one user's data to another from a shared cache",
          ],
          body: `The fastest request is one that never reaches your server. HTTP caching, specified in RFC 9111 (June 2022), lets browsers, CDNs and reverse proxies reuse responses safely. They can only do it if you tell them how. An API that sends no caching headers is not "uncached". It leaves the decision to heuristics in every cache along the way.

## Two kinds of cache

RFC 9111 distinguishes a **private cache**, which serves one user (typically the browser), from a **shared cache**, which serves many users (a CDN, a corporate proxy, your reverse proxy). The distinction is about *privacy*: a response with Alice's bookings must never be served from a shared cache to Bob.

## The directives you will actually use

| \`Cache-Control\` directive | Meaning (RFC 9111 §5.2.2) |
|---|---|
| \`max-age=60\` | Fresh for 60 seconds. Caches may reuse it without asking |
| \`s-maxage=300\` | Like \`max-age\`, but only for *shared* caches, and it overrides \`max-age\` there |
| \`no-cache\` | May be stored, but must be *revalidated* with the origin before every reuse |
| \`no-store\` | Must not be stored by any cache, private or shared |
| \`private\` | Only private caches may store it. Shared caches must not |
| \`public\` | Any cache may store it, even where it otherwise could not (for example with \`Authorization\`) |

The most common misunderstanding: **\`no-cache\` does not mean "don't cache"**. It means "check with me first", which is perfect with ETags. For sensitive data that must not be written to disk anywhere, the directive is \`no-store\`.

## Authenticated responses and shared caches

RFC 9111 §3.5 says a shared cache must not reuse a response to a request with an \`Authorization\` header unless the response explicitly allows it with \`public\`, \`s-maxage\` or \`must-revalidate\`. That is a safety net, but do not rely on defaults. For per-user API responses, say what you mean:

- Per-user data: \`Cache-Control: private, no-cache\` or \`private, max-age=0\`, which lets the browser revalidate cheaply with an ETag. Use \`no-store\` for highly sensitive data.
- Public data, the same for everyone (event listings, venue pages): \`Cache-Control: public, max-age=60\`, perhaps with a longer \`s-maxage\` for your CDN.

Adding \`public\` to a response that depends on *who* asked is how account pages end up served to strangers.

## Validation: ETag, If-None-Match and 304

When a cached response is stale, the cache can *revalidate* instead of downloading it again. It sends the stored ETag in \`If-None-Match\`. If nothing changed, the server answers \`304 Not Modified\` with no body (RFC 9110 §15.4.5), and the cache reuses its copy. RFC 9110 §13.1.2 says \`If-None-Match\` uses **weak** comparison, so \`W/"abc"\` and \`"abc"\` match.

\`\`\`javascript
// conditional-get.mjs: cache headers and 304 for a public event page.
import { createHash } from "node:crypto";
import { send } from "./http-helpers.mjs";

const hashTag = (body) =>
  \`"\${createHash("sha256").update(JSON.stringify(body)).digest("base64url").slice(0, 22)}"\`;

export function sendCacheable(req, res, body, { maxAge = 60, isPrivate = false, etag = hashTag(body) } = {}) {
  const headers = {
    ETag: etag,
    "Cache-Control": \`\${isPrivate ? "private" : "public"}, max-age=\${maxAge}\`,
  };
  // If-None-Match uses weak comparison: ignore any W/ prefix on either side.
  const strip = (t) => t.trim().replace(/^W\\//, "");
  const inm = req.headers["if-none-match"];
  if (inm && (inm.trim() === "*" || inm.split(",").map(strip).includes(strip(etag)))) {
    return send(res, 304, undefined, headers); // no body: the client reuses its copy
  }
  return send(res, 200, body, headers);
}
\`\`\`

Tested against a running server: the first request got \`200\` with an ETag and \`public, max-age=60\`. Sending the ETag back gave \`304\` with an empty body. A list containing the weak form of the tag also gave \`304\`. After the event changed, the same ETag got \`200\` and a new tag.

Notes on this design:

- **A content hash as ETag** is simple and always correct, but you still build the full response to hash it. You save bandwidth, not CPU. A version column, as in Lesson 15, can answer \`304\` before loading the whole object.
- **Use one ETag per resource.** If clients send the tag back in \`If-Match\`, pass the version tag in as \`etag\`. A hash here and a version there would never match, so every update would get \`412\`.
- **Send the same caching headers on the \`304\`** as on the \`200\`, so caches refresh their metadata.

## Vary: the cache key

A cache normally keys on method and URL. If your response depends on a request header, for example \`Accept-Language\` for localised titles or \`Accept-Encoding\` for gzip, you must say so with \`Vary\` (RFC 9111 §4.1). Otherwise a cache can serve the Japanese response to a French client. Two rules:

- \`Vary\` on every header the response *really* depends on. The function above uses none, so it sends no \`Vary\`.
- Do **not** \`Vary: Authorization\` as a way to cache per-user data in a shared cache. Use \`private\` instead. Varying on high-cardinality headers fills caches with single-use entries.

## What should not be cached

- Responses to unsafe methods. In practice caches do not store \`POST\`, \`PATCH\` or \`DELETE\` responses. A successful unsafe request also *invalidates* cached responses for the target URL in caches that see it (RFC 9111 §4.4).
- Error responses that are temporary. \`429\` and \`428\` responses MUST NOT be stored by a cache (RFC 6585).
- Anything containing credentials, one-time tokens or personal data in a shared cache.

:::tip Measure before tuning
Caching makes data stale *by design*. For each resource, decide how stale is acceptable (event title: a minute; seat availability: zero) and set \`max-age\` accordingly. Then check hit rates in your CDN. A cache that never hits is just added complexity.
:::`,
          keyTerms: [
            {
              term: "Shared cache",
              definition: "A cache that serves many users, such as a CDN or proxy.",
            },
            {
              term: "Revalidation",
              definition: "Asking the origin whether a stored response is still current, typically answered with 304.",
            },
            {
              term: "Vary",
              definition: "Response header listing request headers that change the response, so caches key on them.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Conditional GET",
            prompt: `Write \`conditionalGet(req, resource)\`. \`req\` models a request as \`{ headers }\` with lower-case names. \`resource\` is \`{ etag, body, isPrivate }\`, where \`etag\` is a strong tag such as \`'"abc"'\`.

Return a response modelled as \`{ status, headers, body }\`:

- Headers always include \`ETag\` (the resource's tag) and \`Cache-Control\`: \`"private, no-cache"\` if \`isPrivate\`, otherwise \`"public, max-age=60"\`.
- If \`if-none-match\` is \`*\`, or is a comma-separated list containing the tag under **weak** comparison (ignore a leading \`W/\` on either side), return status \`304\` with \`body: undefined\`.
- Otherwise return \`200\` with the body.`,
            starter: `function conditionalGet(req, resource) {
  // your code
}
`,
            solution: `function conditionalGet(req, resource) {
  const headers = {
    ETag: resource.etag,
    "Cache-Control": resource.isPrivate ? "private, no-cache" : "public, max-age=60",
  };
  const strip = (t) => t.trim().replace(/^W\\//, "");
  const inm = req.headers["if-none-match"];
  if (inm !== undefined) {
    if (inm.trim() === "*" || inm.split(",").map(strip).includes(strip(resource.etag))) {
      return { status: 304, headers, body: undefined };
    }
  }
  return { status: 200, headers, body: resource.body };
}
`,
            tests: [
              {
                name: "200 with validators",
                check: "(() => { const r = conditionalGet({headers:{}}, {etag:'\"a\"', body:{id:1}, isPrivate:false}); return r.status === 200 && r.headers.ETag === '\"a\"' && r.headers['Cache-Control'] === 'public, max-age=60' && r.body.id === 1; })()",
              },
              {
                name: "304 on a matching tag, no body",
                check: "(() => { const r = conditionalGet({headers:{'if-none-match':'\"a\"'}}, {etag:'\"a\"', body:{id:1}}); return r.status === 304 && r.body === undefined && r.headers.ETag === '\"a\"' && r.headers['Cache-Control'] === 'public, max-age=60'; })()",
              },
              {
                name: "weak comparison",
                check: "conditionalGet({headers:{'if-none-match':'W/\"a\"'}}, {etag:'\"a\"', body:1}).status === 304",
              },
              {
                name: "lists and star",
                check: "conditionalGet({headers:{'if-none-match':'\"x\", \"a\"'}}, {etag:'\"a\"', body:1}).status === 304 && conditionalGet({headers:{'if-none-match':'*'}}, {etag:'\"a\"', body:1}).status === 304",
              },
              {
                name: "changed resource gets 200",
                check: "conditionalGet({headers:{'if-none-match':'\"old\"'}}, {etag:'\"new\"', body:1}).status === 200",
              },
              {
                name: "private responses are private",
                check: "conditionalGet({headers:{}}, {etag:'\"a\"', body:1, isPrivate:true}).headers['Cache-Control'] === 'private, no-cache'",
              },
            ],
            hints: [
              "Build the headers object first, because 200 and 304 both need it.",
              "A helper that trims and removes a leading W/ makes weak comparison a simple equality.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "`GET /me/bookings` returns the signed-in user's bookings with `Cache-Control: public, max-age=300`. The API sits behind a CDN.",
              prompt: "What is the risk?",
              options: [
                "Browsers will refuse to cache any response marked public",
                "Users see their own new bookings up to five minutes late",
                "The CDN may serve one user's bookings to another user",
                "The CDN will strip the Authorization header from requests",
              ],
              answer: 2,
              feedback: [
                "Browsers cache public responses normally.",
                "Staleness is real but minor compared with leaking data between users.",
                "Correct. public explicitly allows shared caches to store a response even for an authenticated request. Per-user data must be private (or no-store).",
                "Caching directives do not change which request headers are forwarded.",
              ],
              explain: "RFC 9111 §3.5 lets shared caches reuse authenticated responses when public is present. Use private for per-user data.",
            },
            {
              type: "single",
              prompt: "A response contains a one-time password-reset link. Which directive keeps it out of every cache?",
              options: [
                "Cache-Control: no-cache",
                "Cache-Control: max-age=0",
                "Cache-Control: no-store",
                "Cache-Control: private",
              ],
              answer: 2,
              feedback: [
                "no-cache allows storage, as long as the response is revalidated before reuse.",
                "max-age=0 makes it stale at once, but it may still be stored.",
                "Correct. no-store forbids storing the response in private and shared caches alike.",
                "private still allows the browser cache to store it.",
              ],
              explain: "Only no-store prevents storage. no-cache means \"revalidate before reuse\".",
            },
          ],
          takeaways: [
            "Say explicitly how every response may be cached: public, private, no-cache or no-store.",
            "ETag plus If-None-Match lets caches revalidate cheaply with 304, using weak comparison.",
            "Vary on headers that change the response; use private, not Vary: Authorization, for per-user data.",
          ],
          resources: [
            {
              title: "RFC 9111: HTTP Caching",
              url: "https://www.rfc-editor.org/rfc/rfc9111.html",
              note: "Cache-Control directives, Vary and shared-cache rules",
            },
            {
              title: "HTTP caching (MDN)",
              url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching",
              note: "A readable overview with examples",
            },
          ],
        },
        {
          id: "rate-limiting-and-cost",
          title: "Rate limiting, payload size and N+1",
          objectives: [
            "Implement a token-bucket rate limiter and respond with 429 and Retry-After",
            "Choose rate-limit keys and limits per endpoint cost, and describe the draft RateLimit headers' status",
            "Bound per-request cost and remove N+1 query patterns",
          ],
          body: `Every request costs CPU, memory, database time, bandwidth and sometimes money paid to a third party. OWASP's **API4:2023 Unrestricted Resource Consumption** covers APIs that let one client spend those resources without limit, whether by accident (a retry loop with no backoff) or on purpose (scraping, credential stuffing, denial of service). Rate limiting is one control. Bounding the cost of each individual request is the other.

## Token bucket

The token bucket is the most widely used rate-limiting algorithm because it allows short bursts while enforcing an average rate.

- Each client has a bucket holding at most \`capacity\` tokens.
- Tokens refill continuously at \`refillPerSec\`.
- Each request removes one token, or more for expensive operations. If there are not enough, the request is rejected.

\`\`\`javascript
// rate-limit.mjs: a token bucket per client, with 429 and Retry-After.
import { HttpError } from "./http-helpers.mjs";

export function createLimiter({ capacity, refillPerSec, now = () => Date.now() / 1000 }) {
  const buckets = new Map(); // real code: a shared store such as Redis, with expiry

  return function take(clientId, cost = 1) {
    // A cost above capacity could never succeed, so Retry-After would be a lie.
    if (cost > capacity) throw new RangeError(\`cost \${cost} is above capacity \${capacity}\`);
    const t = now();
    const b = buckets.get(clientId) ?? { tokens: capacity, at: t };
    b.tokens = Math.min(capacity, b.tokens + (t - b.at) * refillPerSec);
    b.at = t;
    buckets.set(clientId, b);
    if (b.tokens >= cost) {
      b.tokens -= cost;
      return { remaining: Math.floor(b.tokens) };
    }
    const wait = Math.ceil((cost - b.tokens) / refillPerSec);
    throw new HttpError(429, { title: "Too Many Requests", detail: \`Retry in \${wait} s.\` }, {
      "Retry-After": String(wait),
    });
  };
}
\`\`\`

Passing \`now\` in as a function is what makes this testable. The test drove a fake clock through a real server. A capacity of 3 allowed a burst of 3 requests, and the fourth got \`429\` with \`Retry-After: 2\`. At 0.5 tokens per second, one token takes 2 seconds. A different API key was unaffected. Advancing the clock by 2 seconds allowed exactly one more request. After a long idle period, the bucket was full again but no fuller than capacity. A cost above the capacity is a configuration mistake, so the limiter throws instead of asking the client to wait for something that can never succeed.

## 429 and Retry-After

\`429 Too Many Requests\` is defined in RFC 6585 §4. The response should explain the condition, MAY include \`Retry-After\`, and MUST NOT be stored by a cache. \`Retry-After\` can be a number of seconds or an HTTP-date. Return Problem Details like every other error, so clients can tell *your* \`429\` from a gateway's.

Well-behaved clients wait at least \`Retry-After\`, then retry with exponential backoff and jitter. A random spread stops every client retrying at the same instant.

:::note RateLimit header fields are still a draft (December 2026)
The IETF HTTPAPI working group is standardising headers that tell clients their quota *before* they hit the limit: \`RateLimit-Policy\`, which describes a quota (for example \`RateLimit-Policy: burst;q=100;w=60\`, meaning 100 units per 60-second window), and \`RateLimit\`, which reports what is left (for example \`RateLimit: burst;a=50;w=30\`, meaning 50 units available). The current text is *draft-ietf-httpapi-ratelimit-headers-12* (20 November 2026), which is an Internet-Draft, not an RFC. Field names and parameters have changed between revisions, and many APIs still send older, unstandardised \`X-RateLimit-*\` headers. If you emit the draft headers, pin and document the revision you follow.
:::

## Choosing limits and keys

- **Key by identity**: the API key or user ID for authenticated traffic. Use the IP address only for unauthenticated endpoints, and remember many users can share one IP behind a NAT or proxy.
- **Different limits for different costs.** Login and password-reset endpoints need tight limits to slow credential stuffing. A search endpoint that fans out to three services should cost more tokens than a cached \`GET\`.
- **Use shared state** across instances. An in-memory \`Map\` per process means three instances allow three times the limit. Production limiters usually keep buckets in Redis or at the gateway.
- **Limit business flows too.** OWASP **API6:2023 Unrestricted Access to Sensitive Business Flows** covers abuse that stays under technical limits, such as bots booking every seat at a popular event. That needs per-flow limits ("max 4 seats per user per event"), not just requests per second.

## Bound the cost of each request

Rate limits count requests. A single request can still be enormous. Cap every dimension:

- **Request body size** (\`413\`), as \`readJson\` does at 16 KB.
- **Page size**, clamped as in Lesson 13.
- **Query complexity**: limit the number of filters, \`include\` expansions and nesting depth.
- **Timeouts** on database queries and upstream calls, so one slow dependency cannot hold every worker.
- **Upload sizes and processing time** for files.

## The N+1 query problem

A handler for \`GET /bookings\` loads 50 bookings, then runs one query per booking to fetch its event: 1 + 50 queries. Each is fast, but the round trips add up, and the count grows with page size. Fixes:

\`\`\`sql
-- One query: join, or fetch the related rows in a batch.
SELECT b.id, b.seats, e.id AS event_id, e.title
FROM bookings AS b JOIN events AS e ON e.id = b.event_id
WHERE b.user_id = ? ORDER BY b.id LIMIT 51;
\`\`\`

Or collect the distinct \`event_id\` values and run one \`WHERE id IN (…)\` query. N+1 also happens across the network: a client that must call \`GET /events/{id}\` for each of 50 bookings is the same problem in your API design. Embed a small event summary in each booking, or offer \`?include=event\`, to remove those round trips.

## Payload size

Return only what clients need. Big responses cost serialisation time, bandwidth and client memory, and every extra field is one more you might leak (API3:2023). Use compression (\`Content-Encoding: gzip\` or \`br\`) for large JSON. Consider sparse fieldsets (\`?fields=id,title\`) for heavy resources. Always paginate.`,
          keyTerms: [
            {
              term: "Token bucket",
              definition: "A limiter where tokens refill at a steady rate up to a capacity, and each request spends tokens.",
            },
            {
              term: "API4:2023",
              definition: "OWASP Unrestricted Resource Consumption: requests can consume unbounded CPU, memory, bandwidth or paid services.",
            },
            {
              term: "N+1 queries",
              definition: "Loading a list with one query, then running one more query per item.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "A testable token bucket",
            prompt: `Write \`createLimiter({ capacity, refillPerSec })\`, returning \`take(clientId, now)\`. \`now\` is the current time in seconds and is passed explicitly, so the limiter is deterministic.

- A new client starts with a full bucket of \`capacity\` tokens.
- Before each take, add \`(now - lastTime) * refillPerSec\` tokens, but never exceed \`capacity\`.
- If at least 1 token is available, spend 1 and return \`{ allowed: true, remaining }\`, where \`remaining\` is \`Math.floor\` of the tokens left.
- Otherwise return \`{ allowed: false, status: 429, retryAfter }\`, where \`retryAfter\` is the whole number of seconds (rounded up) until one token is available.
- Each client has its own bucket.`,
            starter: `function createLimiter({ capacity, refillPerSec }) {
  const buckets = new Map();
  return function take(clientId, now) {
    // your code
  };
}
`,
            solution: `function createLimiter({ capacity, refillPerSec }) {
  const buckets = new Map();
  return function take(clientId, now) {
    const b = buckets.get(clientId) || { tokens: capacity, at: now };
    b.tokens = Math.min(capacity, b.tokens + (now - b.at) * refillPerSec);
    b.at = now;
    buckets.set(clientId, b);
    if (b.tokens >= 1) {
      b.tokens -= 1;
      return { allowed: true, remaining: Math.floor(b.tokens) };
    }
    return { allowed: false, status: 429, retryAfter: Math.ceil((1 - b.tokens) / refillPerSec) };
  };
}
`,
            tests: [
              {
                name: "allows a burst up to capacity",
                check: "(() => { const t = createLimiter({capacity:3, refillPerSec:1}); return t('a',0).allowed && t('a',0).allowed && t('a',0).remaining === 0; })()",
              },
              {
                name: "then rejects with 429 and Retry-After",
                check: "(() => { const t = createLimiter({capacity:2, refillPerSec:0.5}); t('a',0); t('a',0); const r = t('a',0); return r.allowed === false && r.status === 429 && r.retryAfter === 2; })()",
              },
              {
                name: "refills over time",
                check: "(() => { const t = createLimiter({capacity:2, refillPerSec:1}); t('a',0); t('a',0); return t('a',0).allowed === false && t('a',1).allowed === true; })()",
              },
              {
                name: "never exceeds capacity",
                check: "(() => { const t = createLimiter({capacity:2, refillPerSec:1}); t('a',0); return t('a',1000).remaining === 1; })()",
              },
              {
                name: "clients are independent",
                check: "(() => { const t = createLimiter({capacity:1, refillPerSec:1}); t('a',0); return t('a',0).allowed === false && t('b',0).allowed === true; })()",
              },
              {
                name: "partial refill rounds Retry-After up",
                check: "(() => { const t = createLimiter({capacity:1, refillPerSec:0.25}); t('a',0); return t('a',1).retryAfter === 3; })()",
              },
              {
                name: "polling every second does not add extra tokens",
                check: "(() => { const t = createLimiter({capacity:1, refillPerSec:0.125}); let n = 0; for (let s = 0; s < 64; s++) if (t('a', s).allowed) n++; return n === 8; })()",
              },
              {
                name: "part of a token left over is kept",
                check: "(() => { const t = createLimiter({capacity:3, refillPerSec:0.5}); t('a',0); t('a',0); t('a',0); return t('a',3).allowed === true && t('a',4).allowed === true; })()",
              },
            ],
            hints: [
              "Store `{ tokens, at }` per client in the Map.",
              "Refill first, then decide. The time until one token is (1 - tokens) / refillPerSec.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "What is the standards status of the `RateLimit` and `RateLimit-Policy` header fields as of December 2026?",
              options: [
                "Defined in RFC 6585 together with the 429 status code",
                "Standardised by RFC 9110 as the X-RateLimit headers",
                "Withdrawn; the IETF recommends Retry-After only",
                "An IETF Internet-Draft (revision -12), not yet an RFC",
              ],
              answer: 3,
              feedback: [
                "RFC 6585 defines 429 and allows Retry-After; it defines no quota headers.",
                "X-RateLimit-* headers are unstandardised conventions, and RFC 9110 does not define them.",
                "The draft is active, not withdrawn.",
                "Correct. draft-ietf-httpapi-ratelimit-headers-12 (20 November 2026) is an active working-group draft, not an RFC.",
              ],
              explain: "Label drafts as drafts, and pin the revision you implement because field details have changed between revisions.",
            },
            {
              type: "scenario",
              scenario: "`GET /bookings?limit=50` takes 900 ms. Tracing shows one query for the bookings, then 50 separate `SELECT * FROM events WHERE id = ?` queries.",
              prompt: "Which change fixes the root cause?",
              options: [
                "Add a rate limit so clients call the endpoint less",
                "Cache each event query result for five minutes",
                "Fetch the events with a JOIN or one IN (...) query",
                "Lower the default page size from 50 to 10 bookings",
              ],
              answer: 2,
              feedback: [
                "Rate limiting reduces total load, not the cost of each request.",
                "Caching may help, but the access pattern is still N+1 on every cache miss.",
                "Correct. Loading related rows in one batched query removes the per-item round trips.",
                "Smaller pages hide the problem: 1 + 10 queries per page is still N+1.",
              ],
              explain: "N+1 is fixed by batching: a JOIN or a single IN query for all related rows.",
            },
          ],
          takeaways: [
            "Token buckets allow bursts and enforce averages; answer 429 with Retry-After and a Problem Details body.",
            "Key limits by identity, price expensive endpoints higher, share state across instances, and limit business flows too.",
            "Bound every request: body size, page size, query complexity, timeouts; batch related queries to avoid N+1.",
          ],
          resources: [
            {
              title: "OWASP API4:2023 Unrestricted Resource Consumption",
              url: "https://api-security.owasp.org/editions/2023/en/0xa4-unrestricted-resource-consumption/",
              note: "Resource limits an API should enforce",
            },
            {
              title: "RateLimit header fields for HTTP (Internet-Draft)",
              url: "https://datatracker.ietf.org/doc/draft-ietf-httpapi-ratelimit-headers/",
              note: "Work in progress; check the latest revision",
            },
          ],
        },
        {
          id: "privacy-and-logging",
          title: "Privacy, data minimisation and logging",
          objectives: [
            "Apply data minimisation to request fields, responses and URLs",
            "Write request logs that are useful but contain no credentials or direct identifiers",
            "Design retention and deletion support into the API",
          ],
          body: `APIs move personal data: names, emails, phone numbers, locations, payment references, and the behavioural trail of who booked what and when. Privacy is not a policy page you add later. It is a set of design choices about what you collect, what you return, what you log and how long you keep it. Those choices are much cheaper to make in the contract than to retrofit after a breach or a regulator's letter.

## Data minimisation in the contract

- **Collect only what the feature needs.** A booking needs a contact email. It probably does not need a date of birth. Every field you accept is a field you must protect, retain correctly and eventually delete.
- **Return only what the caller needs.** A public event page can show "42 attendees", not the attendee list. An organiser's attendee list may need names, but not home addresses. Design separate representations per audience rather than one "full" object with fields hidden in the UI. Hidden fields are still in the JSON, which is API3:2023 again.
- **Avoid personal data in URLs.** \`/users/by-email/alice@example.test\` puts an email address into access logs, proxy logs, browser history and analytics. Use opaque IDs in paths. If you must search by email, use \`QUERY\` where your stack supports it (Lesson 2), otherwise a \`POST\` search endpoint.
- **Separate identifiers from identity.** Internal IDs, pseudonymous IDs in analytics, and real names in one tightly controlled table mean that most systems never touch the real identity at all.

## Logging without leaking

Logs are essential for debugging, security monitoring and audits, and they are a classic leak. They are copied to log platforms, shared in tickets, and often kept longer and guarded less carefully than the database. The OWASP Logging Cheat Sheet lists data that should usually be removed, masked, hashed or encrypted rather than logged directly. The list includes session identifiers, access tokens, passwords, connection strings, encryption keys, sensitive personal data, and sensitive query-string values.

A safer request log records the route *template*, not the raw URL, and a *pseudonym* for the user:

\`\`\`javascript
// request-log.mjs: one structured line per request, with no personal data in it.
import { createHmac } from "node:crypto";

// pseudonymKey is config.logPseudonymKey from loadConfig (Lesson 20). There is no default:
// with a key everyone knows, anyone could reverse the pseudonyms.
export function createLogLine(pseudonymKey) {
  if (!pseudonymKey) throw new Error("a pseudonym key is required");
  return function logLine({ method, route, status, ms, userId }) {
    return JSON.stringify({
      at: new Date().toISOString(),
      method,
      route, // the template "/bookings/:id", not the raw URL with its query string
      status,
      ms: Math.round(ms),
      // A keyed hash lets you correlate one user's requests without storing who they are.
      user: userId ? createHmac("sha256", pseudonymKey).update(String(userId)).digest("hex").slice(0, 16) : null,
    });
  };
}
\`\`\`

Tested: the line contains \`"/bookings/:id"\`, the status and a rounded duration. The user field is 16 hex characters, the same for the same user, and the string \`alice\` appears nowhere in the output. Why a *keyed* hash (HMAC) rather than plain SHA-256? Emails and user IDs are guessable. Anyone with a list of customer emails could hash them all and reverse an unkeyed hash. With a secret key, only systems holding that key can link the pseudonym back. So the function has no default key.

More rules:

- **Structured logs** (one JSON object per line) rather than concatenated strings. The OWASP cheat sheet notes that unstructured text logs are vulnerable to CR/LF injection, where a user-supplied value containing a newline forges extra log entries.
- **Redact at the source**, in the logging helper, not by asking every developer to remember. Combine this with \`redactHeaders\` from Lesson 12.
- **Audit logs are different.** Security-relevant events, such as login, permission changes, data exports and admin deletions, need a reliable, tamper-resistant record of *who did what*. Keep them separate, with stricter access control and their own retention.

## Retention

Keep data only as long as you need it for a stated purpose, then delete or anonymise it. Concretely:

- Give every store a retention period: request logs 30 days, idempotency keys 24 hours, audit logs as long as your obligations require, bookings for a defined period after the event.
- Automate deletion with scheduled jobs. A retention policy nobody enforces is a document, not a control.
- Remember backups and replicas. Deleted data that lives on in a nightly backup for a year is still retained.

## Deletion and access requests, conceptually

Privacy laws such as the EU GDPR give people rights over their data, including access to it and, in many circumstances, erasure. The legal details, deadlines and exceptions are for your legal and privacy team. This course does not give legal advice. As an API designer, though, you will be asked to *support* those rights. That works far better if the design anticipates them:

- **Know where personal data lives.** You cannot delete what you cannot find. Keep an inventory of which tables, logs, caches, search indexes and third parties hold which fields.
- **Model deletion as an operation with a status.** "Delete my account" touches many systems and may be partly blocked by legal holds, such as accounting records. A \`POST /me/deletion-requests\` returning \`202\` and a status resource (Lesson 16) is more honest than a \`DELETE /me\` that pretends to finish instantly.
- **Decide what "deleted" means per field**: hard delete, anonymise (replace the name with "Deleted user" and keep the booking counts), or retain under a documented legal basis.
- **Export in a machine-readable format** for access requests, built from the same representations your API already defines.
- **Authenticate these operations strongly** and log them in the audit log. Account deletion is an attractive target for account takeover.

:::tip A privacy review question for every new endpoint
Which personal fields does this endpoint accept, return, log and cache, and for how long does each copy live? If the answer needs more than a minute to work out, the design needs more work.
:::`,
          keyTerms: [
            {
              term: "Data minimisation",
              definition: "Collecting, returning and keeping only the personal data a purpose actually needs.",
            },
            {
              term: "Pseudonymisation",
              definition: "Replacing direct identifiers with values that cannot be linked back without separately held information, such as a secret key.",
            },
            {
              term: "Retention period",
              definition: "How long a type of data is kept before it is deleted or anonymised.",
            },
          ],
          exercise: {
            type: "classify",
            title: "What may go in a request log?",
            prompt: "For a booking API's everyday request log, classify each value.",
            categories: ["Log as is", "Log only in transformed form", "Never log"],
            items: [
              {
                text: "HTTP method and route template, such as /bookings/:id",
                category: "Log as is",
              },
              {
                text: "Status code and duration in milliseconds",
                category: "Log as is",
              },
              {
                text: "The caller's user ID, needed to correlate one user's requests",
                category: "Log only in transformed form",
              },
              {
                text: "The client IP address, kept for abuse investigation",
                category: "Log only in transformed form",
              },
              {
                text: "The Authorization header",
                category: "Never log",
              },
              {
                text: "The full request body of a password-change request",
                category: "Never log",
              },
              {
                text: "The API key presented by the client",
                category: "Never log",
              },
            ],
            explain: "Operational metadata is safe. Identifiers you need for correlation can be pseudonymised, for example with a keyed hash, or truncated, with short retention. Credentials and secrets are never logged.",
          },
          check: [
            {
              type: "single",
              prompt: "Why does the example pseudonymise user IDs with an HMAC rather than a plain SHA-256 hash?",
              options: [
                "SHA-256 is deprecated and should not be used for anything",
                "HMAC values are encrypted, so they can be decrypted later",
                "HMAC output is shorter, which saves space in log storage",
                "Without a key, anyone can hash known IDs and reverse it",
              ],
              answer: 3,
              feedback: [
                "SHA-256 is not deprecated. HMAC-SHA256 uses it internally.",
                "HMAC is a keyed hash; it cannot be decrypted.",
                "The example truncates the output anyway. Length is not the reason.",
                "Correct. User IDs and emails are guessable; a secret key stops anyone without it from linking pseudonyms to people.",
              ],
              explain: "Unkeyed hashes of low-entropy identifiers are reversible by enumeration; keyed hashes are not, without the key.",
            },
            {
              type: "scenario",
              scenario: "Support asks for `GET /users/by-email/{email}` so they can look customers up quickly.",
              prompt: "What is the main privacy concern with this URL design?",
              options: [
                "Email addresses can contain characters that need percent-encoding",
                "Emails land in access logs, proxies, history and analytics",
                "Two customers might share one email, so the lookup is ambiguous",
                "TLS encrypts query strings but leaves URL paths readable",
              ],
              answer: 1,
              feedback: [
                "Encoding is a minor technical detail, not the privacy problem.",
                "Correct. URLs are copied into many systems with weak controls. Use opaque IDs in paths, and a QUERY or POST search for email lookups.",
                "Uniqueness is a data-model question, not the privacy risk.",
                "TLS encrypts the whole request line, path and query alike. The problem is every system that stores URLs after decryption.",
              ],
              explain: "Keep personal data out of URLs: they are the most widely copied part of every request.",
            },
          ],
          takeaways: [
            "Collect and return only what each audience needs, and keep personal data out of URLs.",
            "Log route templates, statuses and pseudonymous IDs as structured JSON; never credentials.",
            "Give every store a retention period, and model deletion and export as real, auditable operations.",
          ],
          resources: [
            {
              title: "OWASP Logging Cheat Sheet",
              url: "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html",
              note: "Data to exclude and log-injection defences",
            },
            {
              title: "OWASP User Privacy Protection Cheat Sheet",
              url: "https://cheatsheetseries.owasp.org/cheatsheets/User_Privacy_Protection_Cheat_Sheet.html",
              note: "Privacy practices for applications",
            },
          ],
        },
        {
          id: "testing-and-deploying",
          title: "Testing and deploying APIs",
          objectives: [
            "Combine unit, integration, contract and security regression tests for an API",
            "Validate real responses against the OpenAPI document in node:test",
            "Implement health and readiness endpoints, environment configuration and graceful shutdown",
          ],
          body: `An API is a promise to clients you cannot see. Tests are how you keep that promise while you change the code underneath it, and operational endpoints are how your platform keeps the service healthy. This lesson pulls the course together: test layers that fit APIs, a contract test against the OpenAPI document from Lesson 5, and the health checks, configuration and graceful shutdown a deployable Node.js API needs. [Docker and Containerisation](#/course/docker-containerisation) and [CI/CD with GitHub Actions](#/course/cicd-github-actions) cover containers and pipelines. Here the focus is what the *API process* must do.

## Test layers for an API

- **Unit tests for pure decisions.** Authorization rules, status-code choice, cursor encoding, precondition evaluation, rate-limit arithmetic. Most of this course's exercises are exactly these functions. They are fast and exhaustive, and they need no network.
- **Integration tests through real HTTP.** Start the server in-process on a real port, send real requests with \`fetch\`, and assert status codes, headers and bodies. This catches what unit tests miss: a missing \`Location\`, a \`Content-Type\` of \`application/json\` on an error, middleware in the wrong order. Every server example in this course was tested this way with \`node:test\`.
- **Contract tests.** Check that real responses match the published OpenAPI document. A required field renamed in code but not in the contract fails the build. The test below is also stricter than the contract, so a renamed optional field or a leaked column fails too.
- **Security regression tests.** Two-user BOLA tests, a \`PATCH\` with extra privileged fields, an expired token, an oversized body. Write one for every bug you fix.

## An integration test with node:test

The pattern used throughout the course: start the server on a fixed local port, run requests, stop it in \`after\`.

\`\`\`javascript
import { test, after } from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { server } from "./events-status.mjs";

server.listen(8830, "127.0.0.1");
await once(server, "listening");
after(() => server.close());

test("POST /events returns 201 and Location", async () => {
  const res = await fetch("http://127.0.0.1:8830/events", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ title: "Launch" }),
  });
  assert.equal(res.status, 201);
  assert.match(res.headers.get("location"), /^\\/events\\/\\d+$/);
});
\`\`\`

Run it with \`node --test\`. Node.js has \`fetch\` built in, so there are no test dependencies at all.

## Contract tests against the OpenAPI document

This helper looks up the documented response for the actual status code, checks the media type and documented headers, and validates the body against the schema. The \`Booking\` schema allows extra properties, so clients must stay tolerant. The test does not: \`unevaluatedProperties: false\` makes any undocumented field an error. It uses Ajv, a JSON Schema validator that supports Draft 2020-12, which OpenAPI 3.1 schemas build on.

\`\`\`javascript
// contract.mjs: check real responses against the OpenAPI document.
import { readFileSync } from "node:fs";
import { parse } from "yaml";
import { Ajv2020 } from "ajv/dist/2020.js";

const doc = parse(readFileSync(new URL("./openapi.yaml", import.meta.url), "utf8"));
const ajv = new Ajv2020({ strict: false, allErrors: true });
ajv.addSchema({ $id: "openapi", components: doc.components });

// Follow a reference such as "#/components/responses/Problem".
const deref = (x) => (x?.$ref ? x.$ref.slice(2).split("/").reduce((node, name) => node[name], doc) : x);

export async function assertMatchesContract(response, path, method) {
  const spec = deref(doc.paths[path][method].responses[String(response.status)]);
  if (!spec) throw new Error(\`\${method} \${path}: status \${response.status} is not in the contract\`);
  const [mediaType, { schema }] = Object.entries(spec.content ?? {})[0] ?? [null, {}];
  const contentType = (response.headers.get("content-type") || "").split(";")[0];
  if (mediaType && contentType !== mediaType) throw new Error(\`expected \${mediaType}, got \${contentType}\`);
  for (const name of Object.keys(spec.headers ?? {})) {
    if (!response.headers.has(name)) throw new Error(\`missing header \${name}\`);
  }
  if (schema) {
    // Stricter than the contract: an undocumented field fails here, so a renamed optional
    // field or a leaked column is caught. Problem Details may carry extension members.
    const allowExtra = mediaType === "application/problem+json";
    const validate = ajv.compile({ $ref: \`openapi\${schema.$ref}\`, unevaluatedProperties: allowExtra });
    if (!validate(await response.json())) throw new Error(ajv.errorsText(validate.errors));
  }
}
\`\`\`

Tested: a valid \`201\` and a \`422\` from a running server both passed. A response missing its \`Location\` header failed. A response with \`status: "CONFIRMED"\`, which is not in the enum, failed. So did one that called \`note\` \`comment\`, and one that leaked \`userId\`. With the \`415\` entry removed from the contract, a \`text/plain\` request failed with "status 415 is not in the contract". That last one is useful. It tells you either the contract is incomplete or the server does something nobody agreed to.

## Configuration from the environment

Read configuration once, validate it, and fail at startup rather than on the first request. Defaults exist only when \`NODE_ENV\` is \`development\`:

\`\`\`javascript
// config.mjs: read configuration once, from the environment, and fail fast.
const DEV_ONLY = "dev-only-change-me-dev-only-change-me"; // printed in a course, so never a real secret

export function loadConfig(env = process.env) {
  const dev = env.NODE_ENV === "development"; // the only way to get the defaults below
  const secret = (name) => {
    const value = env[name] ?? (dev ? DEV_ONLY : "");
    // RFC 7518 §3.2: an HS256 key needs at least 256 bits (32 bytes).
    if (Buffer.byteLength(value) < 32) throw new Error(\`\${name} must be at least 32 bytes\`);
    if (!dev && value === DEV_ONLY) throw new Error(\`\${name} is still the development value\`);
    return value;
  };
  const port = Number(env.PORT ?? 8830);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("PORT must be 1-65535");
  const dbPath = env.DB_PATH ?? (dev ? ":memory:" : "");
  if (!dbPath) throw new Error("DB_PATH is required"); // :memory: would lose every booking on restart
  return Object.freeze({
    port,
    dbPath,
    jwtSecret: secret("JWT_SECRET"),
    logPseudonymKey: secret("LOG_PSEUDONYM_KEY"),
  });
}
\`\`\`

## Health, readiness and graceful shutdown

Platforms such as Kubernetes distinguish **liveness** ("is the process stuck? restart it") from **readiness** ("should this instance receive traffic right now?"). A failing liveness probe restarts the container. A failing readiness probe only removes the instance from load balancing. Keep liveness trivial, because a liveness check that queries the database will restart every instance during a database blip. Put dependency checks in readiness.

\`\`\`javascript
// lifecycle.mjs: health, readiness and graceful shutdown.
import { createServer } from "node:http";
import { send } from "./http-helpers.mjs";

export function createApp({ db, handler, drainMs = 5000 }) {
  let shuttingDown = false;

  const server = createServer((req, res) => {
    if (req.url === "/healthz") return send(res, 200, { status: "ok" }); // the process is alive
    if (req.url === "/readyz") {
      if (shuttingDown) return send(res, 503, { status: "draining" });
      try {
        db.prepare("SELECT 1").get(); // can we reach our dependencies?
        return send(res, 200, { status: "ready" });
      } catch {
        return send(res, 503, { status: "unavailable" });
      }
    }
    return handler(req, res);
  });

  async function shutdown() {
    shuttingDown = true; // readiness now fails, so the load balancer stops routing here
    await new Promise((r) => setTimeout(r, drainMs)); // give it time to notice
    await new Promise((resolve) => {
      server.close(resolve); // stop accepting; wait for in-flight requests
      server.closeIdleConnections(); // drop idle keep-alive sockets now
    });
    db.close();
  }
  return { server, shutdown };
}

// In the entry file:
//   const { server, shutdown } = createApp({ db, handler });
//   server.listen(config.port);
//   process.once("SIGTERM", () => shutdown().then(() => process.exit(0)));
\`\`\`

When the platform sends \`SIGTERM\` during a deploy, \`shutdown()\`:

1. Marks the instance as draining, so \`/readyz\` returns \`503\` and the load balancer stops routing new requests to it.
2. Waits a short drain period so the load balancer notices.
3. Calls \`server.close()\`, which stops accepting new connections and waits for in-flight requests to finish. \`closeIdleConnections()\` drops idle keep-alive sockets so they don't hold the process open.
4. Closes the database last, after the last request has used it.

The test started a slow request, triggered shutdown, and confirmed that \`/readyz\` answered \`503\` during the drain. The slow request still completed with \`200\`, the server stopped listening, and the database was closed afterwards.

:::note Node.js versions
Examples were run on Node.js 26.12 (December 2026). If you use an older release line, check the version history in the Node.js documentation for each API you rely on. \`node:sqlite\` naming differs by version (see Lesson 11).
:::

## Before you deploy

- Every required secret comes from the environment or a secret manager, and the process refuses to start without it.
- Logs are structured, redacted and pseudonymised (Lessons 12 and 19).
- Rate limits use shared state if you run more than one instance.
- The OpenAPI document is published, and the contract tests run in CI.
- Deprecation headers and a migration guide are ready for anything you plan to retire.`,
          keyTerms: [
            {
              term: "Contract test",
              definition: "A test that checks real responses against the published API description.",
            },
            {
              term: "Readiness probe",
              definition: "A check that decides whether an instance should receive traffic; failing it removes the instance from load balancing.",
            },
            {
              term: "Graceful shutdown",
              definition: "Stopping new work, finishing in-flight requests and closing resources before the process exits.",
            },
          ],
          exercise: {
            type: "order",
            title: "Shut down without dropping requests",
            prompt: "The platform sends SIGTERM to one instance during a deploy. Put the API's shutdown steps in order.",
            items: [
              "Mark the instance as draining so /readyz returns 503",
              "Wait briefly so the load balancer stops routing new requests here",
              "Stop accepting new connections with server.close()",
              "Let in-flight requests finish and close idle keep-alive connections",
              "Close the database connection",
              "Exit the process",
            ],
            explain: "Fail readiness first so traffic moves away, then stop accepting connections, drain in-flight work, release dependencies, and exit last.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A team's liveness probe runs `SELECT 1` against the database. During a 30-second database failover, every API instance is restarted at once, and recovery takes several minutes.",
              prompt: "What should they change?",
              options: [
                "Run the liveness probe more often so failures show sooner",
                "Keep liveness trivial and check the database in readiness",
                "Remove all probes so the platform never restarts instances",
                "Restart the database whenever any liveness probe fails",
              ],
              answer: 1,
              feedback: [
                "More frequent probes would restart instances even sooner.",
                "Correct. Liveness should only detect a stuck process. A dependency outage should take instances out of rotation, not restart them.",
                "Without probes, a genuinely stuck process is never replaced.",
                "Coupling database restarts to API probes amplifies outages.",
              ],
              explain: "Failing liveness restarts the container; failing readiness only stops traffic. Put dependency checks in readiness.",
            },
            {
              type: "single",
              prompt: "A contract test fails with \"status 415 is not in the contract\" for `POST /bookings`. What does this tell you?",
              options: [
                "The test is wrong, because 415 is always allowed",
                "The client sent a valid request the server lost",
                "The OpenAPI document failed to parse correctly",
                "Contract or server is wrong: an undocumented 415",
              ],
              answer: 3,
              feedback: [
                "Any status a client can receive belongs in the contract, so clients can handle it.",
                "A 415 means the media type was unsupported, and the test sent text/plain on purpose.",
                "The document parsed. The test looked up the operation and found no 415 entry.",
                "Correct. Either document the 415 response or change the server. The mismatch is the point of the test.",
              ],
              explain: "Contract tests catch both missing documentation and behaviour nobody agreed to.",
            },
          ],
          takeaways: [
            "Test pure decisions as units, real HTTP behaviour with in-process servers, and responses against the contract.",
            "Read configuration from the environment once and fail fast; keep secrets out of code.",
            "Liveness stays trivial; readiness checks dependencies and drains on shutdown before server.close().",
          ],
          resources: [
            {
              title: "Node.js test runner",
              url: "https://nodejs.org/api/test.html",
              note: "node:test API reference",
            },
            {
              title: "Kubernetes liveness, readiness and startup probes",
              url: "https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/",
              note: "What each probe does when it fails",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "Event pages are identical for everyone and change a few times a day. Each `GET /events/{id}` currently reaches the origin.",
            prompt: "Which caching setup is most appropriate?",
            options: [
              "Cache-Control: private, so only browsers may store it",
              "Cache-Control: no-store, so users never see stale data",
              "Vary: Authorization, so each user gets a separate copy",
              "Cache-Control: public, max-age=60 with an ETag for 304s",
            ],
            answer: 3,
            feedback: [
              "private wastes the CDN for data that is not per-user.",
              "no-store throws away all the benefit for data that is the same for everyone.",
              "Varying on Authorization fragments the cache for content that does not depend on the user.",
              "Correct. Shared caches can serve it for a minute, and revalidation with the ETag keeps refreshes cheap.",
            ],
            explain: "Public, slowly changing data: public with a modest max-age, plus validators for cheap revalidation.",
          },
          {
            type: "fill",
            prompt: "When rejecting a request for exceeding a rate limit, a server returns status 429 and MAY include the ____ header to say how long to wait.",
            accept: ["Retry-After", "Retry-After:"],
            explain: "RFC 6585 §4: 429 responses MAY include Retry-After, and MUST NOT be stored by a cache.",
          },
          {
            type: "debug",
            prompt: "This rate limiter lets a client exceed its limit after a long pause. Click the faulty line.",
            language: "javascript",
            code: `function take(b, now) {
  b.tokens = b.tokens + (now - b.at) * b.refillPerSec;
  b.at = now;
  if (b.tokens < 1) return false;
  b.tokens -= 1;
  return true;
}`,
            answerLine: 2,
            fix: "  b.tokens = Math.min(b.capacity, b.tokens + (now - b.at) * b.refillPerSec);",
            explain: "Without capping at capacity, an idle client accumulates unlimited tokens and can then send an unlimited burst.",
          },
          {
            type: "multi",
            prompt: "Which belong in a privacy-conscious request log line? Select all that apply.",
            options: [
              "The route template, such as /bookings/:id",
              "The raw URL including its query string",
              "A keyed-hash pseudonym of the user ID",
              "The status code and latency",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Yes. It identifies the endpoint without embedding IDs or data.",
              "No. Query strings can contain emails, search terms and even credentials.",
              "Yes. It allows correlation without storing who the user is.",
              "Yes. Essential operational data with no personal content.",
            ],
            explain: "Log what operations need, transform identifiers, and leave out raw URLs and credentials.",
          },
          {
            type: "order",
            prompt: "Order these checks from fastest and most numerous to slowest and fewest in a typical API test suite.",
            items: [
              "Unit tests of pure decisions such as authorization and cursor encoding",
              "Integration tests through real HTTP against an in-process server",
              "End-to-end tests against a deployed environment",
              "Manual exploratory testing by a person before a release",
            ],
            explain: "Pure functions are cheapest and most exhaustive; each later layer adds realism and cost, so you write fewer of them.",
          },
          {
            type: "single",
            prompt: "Why should `/readyz` start returning 503 before the server calls `server.close()` during shutdown?",
            options: [
              "So in-flight requests are cancelled before the DB closes",
              "So the load balancer stops sending traffic before it closes",
              "Failing readiness makes the platform restart it faster",
              "Because 503 responses make clients retry against this instance",
            ],
            answer: 1,
            feedback: [
              "The aim is the opposite: in-flight requests should finish before the database closes.",
              "Correct. Draining via readiness first means new requests go elsewhere instead of hitting a closing socket.",
              "Readiness failures never restart containers. Liveness failures do.",
              "Retrying against the same draining instance is exactly what you want to avoid.",
            ],
            explain: "Fail readiness, wait for the load balancer to notice, then close and drain.",
          },
          {
            type: "scenario",
            scenario: "A popular concert sells out in seconds. Bots stay under your 10 requests-per-second limit but each books the maximum 10 seats, and real fans get nothing.",
            prompt: "Which OWASP API Security 2023 category best describes this, and what helps?",
            options: [
              "API2 Broken Authentication; force password resets",
              "API10 Unsafe Consumption of APIs; validate inputs",
              "API6 Sensitive Business Flows; per-user flow limits",
              "API8 Security Misconfiguration; turn on TLS 1.3",
            ],
            answer: 2,
            feedback: [
              "The bots authenticate legitimately. Password resets do nothing.",
              "API10 concerns your API trusting third-party APIs, not bots using yours.",
              "Correct. API6:2023 covers abuse of business flows that technical rate limits miss. Limit seats per user per event and add anti-automation where appropriate.",
              "Transport settings are unrelated to this abuse.",
            ],
            explain: "Requests-per-second limits protect infrastructure; business-flow limits protect fairness and revenue.",
          },
          {
            type: "single",
            prompt: "What does `Cache-Control: no-cache` on a response actually mean?",
            options: [
              "The response must not be written to any cache at all",
              "Only the browser may cache it, and shared caches must not",
              "It may be stored but must be revalidated before every reuse",
              "It is simply shorthand for Cache-Control: max-age=0",
            ],
            answer: 2,
            feedback: [
              "That is no-store.",
              "That is private.",
              "Correct. no-cache requires successful validation with the origin before a stored response is reused.",
              "max-age=0 marks a response stale at once, which is similar in effect, but no-cache is defined as a revalidation requirement in its own right.",
            ],
            explain: "RFC 9111 §5.2.2.4: no-cache allows storage but forbids reuse without successful validation. no-store forbids storage.",
          },
        ],
      },
    },
  ],
  project: {
    title: "Event-booking REST API",
    brief: `Build the booking API for a small venue network. Organisers publish events with a capacity; members book seats; nobody may read or change another member's bookings; and partner systems retry requests over unreliable networks.

You will deliver a Node.js service (use \`node:http\` or Hono) backed by \`node:sqlite\`, with an OpenAPI 3.1 contract, and a \`node:test\` suite that starts the server on a local port and exercises every requirement through real HTTP. Everything runs locally and free: no cloud account, no paid service. Use obviously fake development secrets such as \`dev-only-change-me-dev-only-change-me\`, read from environment variables.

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
          "Two updates sent with the same, initially current ETag: the first returns 200 and the second returns 412",
          "Booking more seats than remain returns 409 with a custom problem type",
          "Ten parallel one-seat bookings for the last two seats: exactly two return 201, and the rest return 409",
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
      {
        name: "Mass assignment is rejected",
        steps: "POST /bookings with a valid key, an Idempotency-Key and body {\"eventId\": \"1\", \"seats\": 2, \"priceCents\": 0}.",
        expected: "422 application/problem+json with an errors entry naming priceCents; no booking row is created.",
      },
      {
        name: "BOLA is prevented",
        steps: "Create a booking as user A. As user B, GET /bookings/{id} for it, then GET /bookings/999999.",
        expected: "Both responses are 404 with identical bodies.",
      },
      {
        name: "Idempotent retry",
        steps: "POST /bookings twice with the same Idempotency-Key and body, then once more with the same key and seats changed.",
        expected: "Identical 201 responses with the same Location, one booking in the database, then 422 for the changed body.",
      },
      {
        name: "Lost update prevented",
        steps: "GET /events/1 and note the ETag. PATCH twice with that If-Match value, then PATCH without If-Match.",
        expected: "200 with a new ETag, then 412, then 428.",
      },
      {
        name: "Pagination is stable",
        steps: "Seed 25 events, page with limit=7 by following Link rel=\"next\", inserting an earlier event after the first page.",
        expected: "Four pages, 25 distinct original events in sort order, no duplicates.",
      },
      {
        name: "Rate limit",
        steps: "Send requests with one key faster than its refill rate until rejected, then one request with a second key.",
        expected: "429 with Retry-After and a Problem Details body for the first key; 200 for the second key.",
      },
      {
        name: "Failed save does not double-book",
        steps: "Make the write that stores the idempotent response fail once, for example with a temporary SQLite trigger. POST /bookings, remove the fault, then retry with the same key.",
        expected: "500 first, with no booking left behind, then 201. The database has exactly one booking.",
      },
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
      "Add a webhook for booking.confirmed, signed with HMAC, with a receiver that rejects stale deliveries and stores a repeated one only once",
      "Add an export endpoint that returns 202 and a status resource",
      "Send Deprecation, Sunset and Link headers on a deliberately deprecated v1 endpoint",
      "Emit the draft RateLimit and RateLimit-Policy headers, and document which draft revision you follow",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "single",
        prompt: "A client retries a timed-out `DELETE /bookings/9` and gets `404` the second time. Is DELETE still idempotent?",
        options: [
          "Yes, but only because the booking id was an integer",
          "No, because the two responses had different status codes",
          "Yes: idempotency is about server state, not the response",
          "No, because idempotent methods must always return 204",
        ],
        answer: 2,
        feedback: [
          "The ID format has nothing to do with method semantics.",
          "Idempotency does not require identical responses.",
          "Correct. After one or many DELETEs, the booking is gone. RFC 9110 defines idempotency by the intended effect on the server.",
          "No status code is mandated for idempotent methods.",
        ],
        explain: "RFC 9110 §9.2.2: idempotency means the intended effect of repeated requests equals that of one request.",
      },
      {
        type: "scenario",
        scenario: "A client sends `PUT /events/42` with `{\"title\": \"Launch\"}`. The stored event also has `venue` and `capacity`, and the server implements PUT according to RFC 9110.",
        prompt: "What should the client expect?",
        options: [
          "The server must reject PUT for any partial document",
          "The server converts the request to PATCH automatically",
          "Only the title changes, and venue and capacity are kept",
          "The event's state becomes the representation that was sent",
        ],
        answer: 3,
        feedback: [
          "Rejecting incomplete documents with 422 is allowed, but it is a design choice, not a rule.",
          "Servers do not silently change methods.",
          "That is merge-patch behaviour, which is what PATCH is for.",
          "Correct. PUT replaces the state. The server may reject a document missing required fields, but it must not treat PUT as a partial update.",
        ],
        explain: "PUT means \"make the resource's state equal to this representation\" (§9.3.4). Use PATCH for partial updates.",
      },
      {
        type: "order",
        prompt: "Order these checks for a `PATCH /events/{id}` request. As RFC 9110 requires, evaluate preconditions after the normal request checks and before processing the request content.",
        items: [
          "Authenticate the caller (401) and reject an unsupported Content-Type (415)",
          "Load the event scoped to the caller's permissions, or 404",
          "Require If-Match (428) and compare it with the current ETag (412)",
          "Parse and validate the merge patch result (400, 422)",
          "Apply a compare-and-set update and return 200 with the new ETag",
        ],
        explain: "Identity and the other header checks first, then the object the identity may see, then preconditions on that object, then the body, and the write last, guarded again by the version.",
      },
      {
        type: "fill",
        prompt: "The media type for RFC 7396 JSON Merge Patch documents is application/____.",
        accept: ["merge-patch+json"],
        explain: "JSON Merge Patch uses application/merge-patch+json; JSON Patch (RFC 6902) uses application/json-patch+json.",
      },
      {
        type: "scenario",
        scenario: "Your OpenAPI document says `status` is `confirmed` or `cancelled`. You want to add `waitlisted` next month without a new API version.",
        prompt: "What makes this safe for clients that are already in use?",
        options: [
          "Listing waitlisted in the schema before the server sends it",
          "Having documented from the start that enums are open",
          "Bumping the openapi field from 3.1.2 to 3.2.1 in the document",
          "Adding `additionalProperties: false` to the Booking schema",
        ],
        answer: 1,
        feedback: [
          "Documenting it helps, but clients written against the old closed enum still break unless enums were declared open.",
          "Correct. If the contract says clients must handle unknown values, adding one is an additive change.",
          "The openapi field is the document format version, not your API version.",
          "That constrains unknown properties, not enum values, and it would make additive changes harder.",
        ],
        explain: "Additive changes are only non-breaking for tolerant readers, and that includes enum values.",
      },
      {
        type: "debug",
        prompt: "This Problem Details response is meant for a client whose booking exceeded the remaining seats. Click the line that should not be there.",
        language: "json",
        code: `{
  "type": "https://api.example.test/problems/event-full",
  "title": "Event is full",
  "status": 409,
  "detail": "Only 3 seats remain for event 42; you asked for 4.",
  "query": "UPDATE events SET remaining = remaining - 4 WHERE id = 42",
  "remainingSeats": 3
}`,
        answerLine: 6,
        fix: "  \"instance\": \"/bookings/requests/7f3c\",",
        explain: "SQL is an implementation detail and must stay in server logs. Extension members such as remainingSeats are fine.",
      },
      {
        type: "multi",
        prompt: "Which are correct validations for a JWT access token at a resource server? Select all that apply.",
        options: [
          "Accept only algorithms configured in code, never the header's choice",
          "Require aud to contain this API's identifier",
          "Reject tokens whose typ is not at+jwt (or application/at+jwt)",
          "Accept alg none for internal service-to-service calls",
          "Trust an ID token if its signature and issuer are valid",
        ],
        answers: [0, 1, 2],
        feedback: [
          "Yes. This prevents algorithm confusion.",
          "Yes. Otherwise tokens for other APIs work here.",
          "Yes. RFC 9068 uses typ to stop ID tokens being replayed as access tokens.",
          "No. Unsigned tokens can be forged by anyone who can reach the service.",
          "No. An ID token's audience is the client that requested it, not your API.",
        ],
        explain: "Pin algorithms, check issuer, audience, expiry and type, and never accept unsigned tokens.",
      },
      {
        type: "scenario",
        scenario: "An organiser dashboard calls `GET /events/{eventId}/attendees`. The handler checks that the caller has the `organiser` role, then returns the attendees for whatever eventId was requested.",
        prompt: "What is missing?",
        options: [
          "A rate limit on the attendee list endpoint",
          "An object-level check that they organise this event",
          "A function-level check that the caller is an organiser",
          "An ETag so the list can be cached by browsers",
        ],
        answer: 1,
        feedback: [
          "Rate limits do not stop an organiser reading another organiser's data.",
          "Correct. Any organiser can read any event's attendees. That is BOLA, even though the function check passes.",
          "The role check exists; that part is done.",
          "Caching is unrelated to who may see the data.",
        ],
        explain: "Function-level and object-level checks are both needed: the right role and a relationship to this object.",
      },
      {
        type: "single",
        prompt: "Which pagination approach keeps page cost constant at any depth and stays stable while rows are inserted?",
        options: [
          "LIMIT and OFFSET with a sort on starts_at alone",
          "A keyset cursor over (starts_at, id) with an index",
          "Page numbers cached on the server for each client",
          "Returning everything and letting clients paginate",
        ],
        answer: 1,
        feedback: [
          "Offsets get slower with depth and shift under inserts, and a non-unique sort adds ambiguity.",
          "Correct. The cursor remembers the position, the unique key makes it unambiguous, and the index makes each page cheap.",
          "Server-side page state breaks statelessness and still shifts under inserts.",
          "That is unbounded resource consumption, API4:2023.",
        ],
        explain: "Keyset pagination over a unique, indexed sort key is fast and stable.",
      },
      {
        type: "scenario",
        scenario: "A payment-backed `POST /bookings` succeeds on the server, but the response is lost. The client retries with the same Idempotency-Key and identical body after 2 seconds.",
        prompt: "What should the server return?",
        options: [
          "A new 201 for a second booking, since this is a new request",
          "409 Conflict, because a booking with that key exists",
          "The stored 201 response, with the same Location as before",
          "422, because an Idempotency-Key cannot be sent twice",
        ],
        answer: 2,
        feedback: [
          "That double-books and double-charges, which is exactly what the key prevents.",
          "The draft reserves 409 for a duplicate that arrives while the original is still in progress.",
          "Correct. A completed operation with the same key and fingerprint is replayed, not re-run.",
          "Sending the same key again is the whole point; 422 is for a different body under the same key.",
        ],
        explain: "Replay completed operations; 409 for in-flight duplicates; 422 for reuse with a different request.",
      },
      {
        type: "fill",
        prompt: "An If-Match precondition that evaluates to false on a PATCH should produce status code ____.",
        accept: ["412", "412 Precondition Failed"],
        explain: "RFC 9110 §13.1.1 and §15.5.13: a failed precondition gets 412 Precondition Failed.",
      },
      {
        type: "single",
        prompt: "Which response headers are right for a per-user `GET /me/bookings`, so the browser can revalidate cheaply but no shared cache stores it?",
        options: [
          "No caching headers, so the CDN uses its defaults",
          "Cache-Control: s-maxage=60, plus Last-Modified",
          "Cache-Control: private, no-cache, plus an ETag",
          "Cache-Control: public, max-age=300, Vary: Authorization",
        ],
        answer: 2,
        feedback: [
          "Defaults and heuristics are not a privacy policy.",
          "s-maxage targets shared caches, which is the opposite of what you want.",
          "Correct. private keeps shared caches out; no-cache plus an ETag lets the browser revalidate with 304.",
          "public invites shared caches, and Vary on Authorization fragments them. That is the wrong tool.",
        ],
        explain: "Per-user data: private. Revalidation: no-cache plus a validator.",
      },
      {
        type: "multi",
        prompt: "Which statements about the standards status of these header fields are correct as of December 2026? Select all that apply.",
        options: [
          "Idempotency-Key is still an Internet-Draft",
          "RateLimit and RateLimit-Policy are in RFC 6585",
          "Sunset is an Informational RFC, RFC 8594",
          "Deprecation is a Proposed Standard, RFC 9745",
        ],
        answers: [0, 2, 3],
        feedback: [
          "Yes. draft-ietf-httpapi-idempotency-key-header-09 is a working-group draft.",
          "No. They are in draft-ietf-httpapi-ratelimit-headers; RFC 6585 defines 428, 429 and 431.",
          "Yes. Published in May 2019.",
          "Yes. Published in March 2025.",
        ],
        explain: "Check status before citing: two of these are RFCs, and two are still drafts.",
      },
      {
        type: "short",
        prompt: "A teammate proposes letting the liveness probe query the database \"so we notice when the database is down\". Explain what you would recommend instead, and why.",
        modelAnswer: "Keep liveness trivial, only detecting a stuck process, and put the database check in the readiness probe. A failing liveness probe restarts the container, so a short database outage would restart every instance at once and slow recovery. A failing readiness probe only removes the instance from load balancing until the dependency returns. Alert on the database separately.",
        keyPoints: [
          "Liveness failure restarts the container; readiness failure only stops traffic",
          "Dependency checks belong in readiness",
          "A database blip would otherwise restart every instance at once",
        ],
      },
    ],
  },
};
