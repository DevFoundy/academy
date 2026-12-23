export default {
  id: "cloudflare-workers-edge",
  version: 1,
  status: "published",
  title: "Cloudflare Workers and Edge Computing",
  subtitle: "Build fast, secure HTTP services that run close to every user",
  summary:
    "Learn to build, secure, test and ship serverless HTTP services on Cloudflare Workers: the isolate runtime, routing and validation, KV, D1, R2 and Durable Objects, secrets and authentication, caching, cron, queues and safe deployments.",
  description: `Cloudflare Workers run your JavaScript in lightweight V8 isolates on Cloudflare's global network, so the code that answers a request runs near the person who sent it. That model is fast and cheap, but it changes the rules you are used to from servers and containers: there is no long-lived process, CPU time is metered, global variables are not a database, and every storage product makes a different consistency promise.

This course teaches the platform-specific depth. You will write Workers with the standard \`fetch\` handler, run them locally with Wrangler and the \`workerd\` runtime, and learn when to reach for KV, D1, R2 or Durable Objects. You will protect secrets, verify tokens with the Web Crypto API, add rate limiting, cache responses at the edge, test your code and roll out new versions gradually.

The Worker examples in the lesson bodies were run locally in the Workers runtime; the few that need a real account (deployments, jurisdictions) or a package not used here (the Vitest plugin) are explained rather than run, and the lessons say so. In-app exercises are pure JavaScript functions over plain objects that model the real \`Request\` and \`Response\`, plus SQL on SQLite for D1. The capstone is an edge link shortener with D1, KV, authenticated admin routes, rate limiting and tests, and it runs entirely on your own machine without a paid account.

Prices, quotas and limits change. Every number in this course is labelled "as of December 2026" and linked to the official page, so check the current page before you rely on it.`,
  school: "cs",
  track: "Backend & Cloud",
  level: "intermediate",
  audience: "JavaScript developers who want to build and operate production HTTP services on Cloudflare's edge platform.",
  updated: "2026-12",
  tags: ["cloudflare", "workers", "edge computing", "serverless", "wrangler", "kv", "d1", "r2", "durable objects", "web crypto", "caching", "queues"],
  skills: [
    "Build HTTP services with the Workers fetch handler and Web-standard APIs",
    "Configure and run Workers locally with Wrangler, bindings and compatibility dates",
    "Choose between KV, D1, R2 and Durable Objects from their consistency guarantees",
    "Manage secrets and verify JWTs with the Web Crypto API",
    "Apply CORS, security headers, input validation and rate limiting at the edge",
    "Cache responses, test Workers and ship with gradual deployments and rollbacks",
  ],
  objectives: [
    "Explain how isolate-based edge computing differs from containers and VMs, and what that means for state, cold starts and limits",
    "Build a routed JSON API on Workers with validation, structured errors, CORS and security headers",
    "Store and query data with KV, D1, R2 and Durable Objects, choosing each for its consistency model",
    "Keep secrets out of code, authenticate requests with verified tokens and enforce authorisation on every route",
    "Protect services with rate limiting, data minimisation and jurisdiction-aware storage",
    "Use the Cache API, automated tests, environments, gradual deployments, cron triggers and queues to run Workers reliably",
  ],
  prerequisites: {
    courses: ["javascript-fundamentals"],
    knowledge: [
      "Comfortable with JavaScript functions, objects, promises and async/await",
      "Basic idea of HTTP requests, responses, methods and status codes",
      "Able to run Node.js and npm commands in a terminal",
      "Basic SQL: CREATE TABLE, INSERT, and SELECT with WHERE, as taught in Databases and SQL",
    ],
  },
  resources: [
    { title: "Cloudflare Workers documentation", url: "https://developers.cloudflare.com/workers/", note: "Official documentation for the Workers platform" },
    { title: "Workers limits", url: "https://developers.cloudflare.com/workers/platform/limits/", note: "Current CPU, memory, subrequest and size limits" },
    { title: "Workers pricing", url: "https://developers.cloudflare.com/workers/platform/pricing/", note: "Current Free and Paid plan pricing for Workers and storage products" },
    { title: "Wrangler configuration", url: "https://developers.cloudflare.com/workers/wrangler/configuration/", note: "Every key in wrangler.jsonc and wrangler.toml" },
    { title: "Storage options guide", url: "https://developers.cloudflare.com/workers/platform/storage-options/", note: "Cloudflare's own comparison of KV, D1, R2 and Durable Objects" },
    { title: "Fetch API (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API", note: "The Request, Response and Headers APIs that Workers implement" },
  ],
  glossary: [
    { term: "Edge computing", definition: "Running code in data centres close to users rather than in one central region." },
    { term: "V8 isolate", definition: "A lightweight sandbox inside the V8 JavaScript engine with its own memory, used by Workers instead of a container per function." },
    { term: "Cold start", definition: "The delay before code can run when no warm instance is available to handle a request." },
    { term: "Binding", definition: "A named connection from a Worker to a resource such as a KV namespace, D1 database, secret or variable, exposed on env." },
    { term: "Compatibility date", definition: "A date in the Worker's configuration that fixes which runtime behaviour changes the Worker opts into." },
    { term: "Wrangler", definition: "Cloudflare's command-line tool for developing, testing, configuring and deploying Workers." },
    { term: "workerd", definition: "The open-source Workers runtime that Wrangler uses to run Workers locally." },
    { term: "CPU time", definition: "Time the processor spends executing your code, excluding time spent waiting for network or storage." },
    { term: "Subrequest", definition: "A request a Worker makes while handling a request: a fetch to an API, or a call to a Cloudflare service such as KV, D1 or R2." },
    { term: "KV", definition: "Workers KV, a global, eventually consistent key-value store optimised for frequent reads." },
    { term: "D1", definition: "Cloudflare's serverless SQL database built on SQLite." },
    { term: "R2", definition: "Cloudflare's object storage for files and blobs, with an S3-compatible API." },
    { term: "Durable Object", definition: "A uniquely named, single-threaded object with its own strongly consistent storage, used for coordination." },
    { term: "Eventual consistency", definition: "A guarantee that all readers will see a write eventually, but some may see old data for a while." },
    { term: "Secret", definition: "A sensitive binding whose value is hidden after it is set, such as a signing key or API token." },
    { term: "CORS", definition: "Cross-Origin Resource Sharing, the browser mechanism that lets a server permit cross-origin requests through response headers." },
    { term: "JWT", definition: "JSON Web Token, a signed, base64url-encoded set of claims used to carry identity between systems." },
    { term: "Cache API", definition: "A Workers API for storing and retrieving responses in the cache of the data centre that ran the Worker." },
    { term: "Gradual deployment", definition: "Rolling out a new Worker version to a percentage of traffic before sending it all traffic." },
    { term: "Cron Trigger", definition: "A schedule in the Worker's configuration that invokes its scheduled handler at set times, in UTC." },
    { term: "Idempotent", definition: "Safe to apply more than once with the same result as applying it once." },
    { term: "Jurisdiction", definition: "A storage setting that restricts where data for a D1 database, R2 bucket or Durable Object is stored and processed." },
  ],
  modules: [
    {
      id: "edge-fundamentals",
      title: "Edge fundamentals",
      summary: "What the edge is and is not, how a Worker handles a request, how to run and configure Workers locally, and the limits and pricing model that shape your design.",
      lessons: [
        {
          id: "what-edge-computing-is",
          title: "What edge computing is (and isn't)",
          objectives: [
            "Explain how V8 isolates differ from containers and virtual machines",
            "Describe where Worker code runs and why that reduces latency",
            "Explain why module-scope variables are not reliable state",
          ],
          body: `"Edge computing" is a vague phrase, so start with a concrete definition. On Cloudflare Workers, **the edge** means Cloudflare's global network of data centres. When someone sends a request to your Worker, it is handled in a data centre near them, not in one region you picked. Cloudflare describes this as running on "thousands of machines distributed across hundreds of locations" (see [How Workers works](https://developers.cloudflare.com/workers/reference/how-workers-works/)).

That placement is the first half of the story. The second half is the runtime model that makes it affordable.

## Isolates instead of containers

Most serverless platforms run each function in a container or a small virtual machine with its own copy of a language runtime. Starting that container is expensive, which is where **cold starts** come from: the first request after a quiet period waits while the platform boots a process.

Workers take a different approach. One runtime process hosts many **V8 isolates**. An isolate is a sandbox inside the V8 JavaScript engine (the engine in Chrome) with its own memory heap. Isolates share the runtime process but never share memory with each other, so your code cannot read another customer's data.

| | Container or VM per function | V8 isolate (Workers) |
|---|---|---|
| Unit of isolation | A process or virtual machine | An isolate inside a shared runtime |
| Runtime overhead | Paid per instance | Paid once per runtime process |
| Startup | Boots a runtime | Creates a sandbox in a running engine |
| Language | Anything the image contains | JavaScript and WebAssembly (other languages compile to them) |

Cloudflare's documentation says an isolate can start "around a hundred times faster than a Node process on a container or virtual machine" and uses an order of magnitude less memory at startup. Treat those as the vendor's own figures, but the direction is real: cold starts are small enough that most designs can ignore them.

:::warning Misconception: "Edge means my code runs on the user's device"
It doesn't. Edge code runs on Cloudflare's servers, close to the user. The user's browser still sends a normal HTTPS request. You must validate input and protect secrets exactly as you would on any server.
:::

## What the model costs you

Isolates are cheap because they are disposable. Cloudflare may evict an isolate at any time, one isolate may handle several requests concurrently, and two consecutive requests from the same user may land in different data centres. The docs are blunt: "Cloudflare recommends you do not use or mutate global state."

Here is a Worker that looks like it counts visits. It ran under \`wrangler dev\` and returned 1, then 2, on the same machine.

\`\`\`javascript
let counter = 0; // module scope: lives only as long as this isolate

export default {
  async fetch(request, env) {
    counter++;
    return Response.json({ counter });
  },
};
\`\`\`

Locally there is one isolate, so the number climbs. In production the count resets whenever the isolate is evicted and differs between data centres. Module scope is fine for **caches you can rebuild** (a parsed config, a compiled regular expression). Anything that must survive, such as counts, sessions or orders, belongs in a storage product. Module 3 covers which one.

## A good fit, and a poor one

Workers shine when the work is short, request-driven and benefits from being near users:

- APIs and backends for web and mobile apps
- Authentication checks, redirects and header rewriting in front of an origin
- Personalisation, A/B routing and geolocation-aware responses
- Webhooks, image and HTML transformation, and lightweight aggregation

They are a poor fit for long CPU-heavy batch jobs, software that needs a full operating system or arbitrary native binaries, and workloads that hold huge amounts of data in memory. Each isolate has a fixed memory limit and CPU time is metered, as you will see in the limits lesson.

:::note Edge does not mean "data everywhere"
Running code near users only helps if the data is near them too. A Worker in Singapore that queries a database in Virginia for every request pays the round trip anyway. Good edge designs cache, replicate or partition data so most requests never cross an ocean.
:::

## Worked example: deciding where logic belongs

A shop has a product API in one region. Three ideas are on the table:

1. **Redirect old URLs to new ones.** The mapping is small and rarely changes. This is ideal edge work: no origin call at all.
2. **Check a session token before forwarding to the origin.** Verifying a signature needs only a key and the token, so rejecting bad requests at the edge saves the origin from junk traffic.
3. **Generate a 300-page PDF report.** This is long, CPU-heavy and not latency-sensitive. It belongs in a job system, not in a request handler.

The question to ask is always: does this work benefit from being close to the user, and does it fit in a short, stateless request?`,
          keyTerms: [
            { term: "V8 isolate", definition: "A sandbox inside the V8 engine with its own memory, many of which share one runtime process." },
            { term: "Cold start", definition: "Delay while a platform prepares an instance to run code that has no warm instance." },
            { term: "Module scope", definition: "Variables declared outside the handler; they persist only for the life of one isolate." },
          ],
          exercise: {
            type: "classify",
            title: "Edge fit or not?",
            prompt: "Sort each workload by whether it suits a Worker request handler.",
            categories: ["Good fit for a Worker", "Poor fit for a Worker"],
            items: [
              { text: "Redirecting legacy URLs using a small lookup table", category: "Good fit for a Worker" },
              { text: "Rejecting requests with an invalid signed token before they reach the origin", category: "Good fit for a Worker" },
              { text: "Adding security headers to every response from an existing site", category: "Good fit for a Worker" },
              { text: "Transcoding a two-hour video file in one request", category: "Poor fit for a Worker" },
              { text: "Keeping a shopping cart in a module-level variable", category: "Poor fit for a Worker" },
              { text: "Running a native binary that needs a full Linux userland", category: "Poor fit for a Worker" },
            ],
            explain:
              "Workers suit short, request-driven work that benefits from running near users. Long CPU-heavy jobs, native binaries and state held in module scope fight the isolate model: CPU is metered, there is no full operating system, and isolates can be evicted at any time.",
          },
          check: [
            {
              type: "single",
              prompt: "Why do Workers usually have much smaller cold starts than container-based functions?",
              options: [
                "A new isolate is created inside a runtime that is already running",
                "Cloudflare keeps one container per customer warm at all times",
                "Workers compile JavaScript ahead of time into native machine code",
                "Each request reuses the same global variables left by the previous one",
              ],
              answer: 0,
              feedback: [
                "Correct: the expensive runtime startup is paid once per process, and creating an isolate inside it is cheap.",
                "Workers do not use a container per customer; many isolates share one runtime process.",
                "V8 compiles JavaScript just in time, as in a browser. The saving comes from not booting a runtime.",
                "Global state is not guaranteed to persist, and reusing it would not explain fast startup anyway.",
              ],
              explain: "Isolates avoid booting a new runtime per function, which is the main cost behind container cold starts.",
            },
            {
              type: "scenario",
              scenario: "A developer stores a rate-limit counter in a module-level \`Map\`. In local testing it blocks the 11th request correctly. In production, users report that the limit is sometimes never reached.",
              prompt: "What best explains the production behaviour?",
              options: [
                "The Map is reset when isolates are evicted and is separate in every location",
                "Production Workers forbid the Map type, so the code silently does nothing",
                "Local development uses a slower CPU, which makes the counter more accurate",
                "The Map is shared globally, so other customers' requests are being counted",
              ],
              answer: 0,
              feedback: [
                "Correct: each isolate has its own memory, isolates come and go, and requests spread across data centres.",
                "Map is a standard ECMAScript built-in and works normally in Workers.",
                "CPU speed has nothing to do with whether in-memory state persists between requests.",
                "Isolates never share memory with other isolates, let alone other customers.",
              ],
              explain: "Module-scope state lives only inside one isolate. Durable state needs a storage product such as a Durable Object.",
            },
          ],
          takeaways: [
            "Workers run in V8 isolates on Cloudflare's network, close to the user who sent the request.",
            "Isolates make cold starts small, but they can be evicted at any time, so module scope is not storage.",
            "Edge code suits short, request-driven work; long CPU-heavy jobs belong elsewhere.",
          ],
          resources: [
            { title: "How Workers works", url: "https://developers.cloudflare.com/workers/reference/how-workers-works/", note: "Isolates, eviction and global state" },
          ],
        },
        {
          id: "worker-request-lifecycle",
          title: "The Worker request lifecycle",
          objectives: [
            "Write a Worker with the module syntax fetch handler",
            "Explain the roles of request, env and ctx",
            "Use ctx.waitUntil for work that should not delay the response",
            "Describe what passThroughOnException does and does not protect against",
          ],
          body: `Every Worker is an ES module whose default export is an object of **handlers**. The one you will use most is \`fetch\`, which runs for every HTTP request:

\`\`\`javascript
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    ctx.waitUntil(env.CONFIG.put("last-hello", new Date().toISOString()));
    console.log(JSON.stringify({ event: "hello", path: url.pathname }));
    return new Response(\`Hello from \${url.pathname}\\n\`, {
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  },
};
\`\`\`

This exact Worker ran under \`wrangler dev\` and returned \`Hello from /hello\`. In the course's larger lab Worker, the same route plus a second endpoint confirmed that the KV write had landed a moment after the response.

## The three arguments

- **\`request\`** is a standard [Request](https://developer.mozilla.org/en-US/docs/Web/API/Request) object: method, URL, headers and a body stream. On Cloudflare it also carries \`request.cf\`, an object of metadata such as the data centre and approximate country.
- **\`env\`** holds your **bindings**: variables, secrets, KV namespaces, D1 databases, R2 buckets, queues and Durable Object namespaces, each under the name you configured. Nothing global like \`process.env\` is needed. Bindings arrive as an argument, which also makes handlers easy to test.
- **\`ctx\`** is the execution context. Its two most important methods are \`waitUntil\` and \`passThroughOnException\`.

The handler must return a \`Response\` (or a promise of one). Returning nothing, or throwing, produces an error response.

## ctx.waitUntil: work after the response

Some work does not need to finish before the user sees a result: writing an analytics event, warming a cache, updating a click counter. If you \`await\` it, the user waits. If you start it and forget it, the runtime may stop your Worker as soon as the response is sent, and the work is lost.

\`ctx.waitUntil(promise)\` solves both problems. It tells the runtime to keep the Worker alive until the promise settles. As of December 2026, the [Context API docs](https://developers.cloudflare.com/workers/runtime-apis/context/) say HTTP-triggered Workers can continue for up to 30 seconds after the response is sent or the client disconnects. That budget is shared by every \`waitUntil\` call in the request, and promises still pending after it are cancelled.

:::warning Misconception: "waitUntil makes background work reliable"
It doesn't. \`waitUntil\` extends the life of one invocation; it does not retry on failure or survive a crash. For work that must happen, such as sending an email, put a message on a queue (Module 5), where a consumer can retry it and a dead-letter queue can keep messages that still fail.
:::

## ctx.passThroughOnException: failing open

If your Worker sits in front of an existing origin server, an unhandled exception would normally return an error page. Calling \`ctx.passThroughOnException()\` early in the handler asks the runtime to forward the original request to the origin instead, so a bug in your Worker does not take the site down.

It has sharp edges, all listed in the docs:

- Request bodies are streams. If your code already read the body before throwing, it cannot be sent again, so the origin may receive the request without its body.
- It does not help when the Worker exceeds CPU or memory limits.
- It only makes sense when there is an origin behind the Worker. For a pure API Worker there is nothing to pass through to.

For most APIs, a \`try/catch\` around your router that returns a clean 500 response is the better tool.

## Other handlers

The same default export can include other handlers, each invoked by a different event:

| Handler | Invoked by | Covered in |
|---|---|---|
| \`fetch(request, env, ctx)\` | HTTP requests | This module |
| \`scheduled(controller, env, ctx)\` | Cron Triggers | Module 5 |
| \`queue(batch, env, ctx)\` | Messages on a Cloudflare Queue | Module 5 |

## Following one request

Put together, a request to a Worker goes through these steps:

1. DNS sends the client to a nearby Cloudflare data centre.
2. The runtime finds or creates an isolate with your code.
3. Your module's top-level code runs, but only if the isolate is new.
4. \`fetch\` runs with the request, your bindings and the context.
5. Your handler returns a \`Response\`, which streams back to the client.
6. Any \`waitUntil\` promises keep running, within their time limit.
7. The isolate stays warm for later requests until the runtime evicts it.

Step 3 explains a common surprise. Top-level code does not run per request, so per-request values such as the current time or a request ID must be computed inside the handler. The runtime also refuses some operations at top level: generating random values, starting a \`fetch\` or setting a timer there makes the Worker fail to start with "Disallowed operation called within global scope". That is exactly what happened when this course tried \`crypto.randomUUID()\` at module scope.`,
          keyTerms: [
            { term: "Handler", definition: "A function on the Worker's default export that the runtime calls for an event, such as fetch or scheduled." },
            { term: "ctx.waitUntil", definition: "Keeps the invocation alive until a promise settles, without delaying the response." },
            { term: "passThroughOnException", definition: "Forwards the request to the origin if the Worker throws an unhandled exception." },
          ],
          exercise: {
            type: "order",
            title: "Follow a request through a Worker",
            prompt: "Put the stages of a first request to a newly deployed Worker in order.",
            items: [
              "The client's request reaches a nearby Cloudflare data centre",
              "The runtime creates an isolate and runs the module's top-level code",
              "The fetch handler runs with request, env and ctx",
              "The handler returns a Response that streams to the client",
              "Promises passed to ctx.waitUntil finish within their time budget",
            ],
            explain:
              "Top-level code runs once when the isolate is created, then fetch runs per request. The response can be sent while waitUntil work continues, up to the documented limit after the response.",
          },
          check: [
            {
              type: "debug",
              prompt: "This Worker should send an analytics event to a collector without slowing the response, but events are often missing in production. Click the faulty line.",
              language: "javascript",
              code: "export default {\n  async fetch(request, env, ctx) {\n    const event = { path: new URL(request.url).pathname, at: Date.now() };\n    fetch(\"https://collector.example/events\", { method: \"POST\", body: JSON.stringify(event) });\n    return new Response(\"ok\");\n  },\n};",
              answerLine: 4,
              fix: "    ctx.waitUntil(fetch(\"https://collector.example/events\", { method: \"POST\", body: JSON.stringify(event) }));",
              explain: "The fetch promise is started but neither awaited nor handed to ctx.waitUntil, so the runtime may end the invocation once the response is sent. Wrapping it in ctx.waitUntil keeps it alive without delaying the response.",
            },
            {
              type: "single",
              prompt: "A team adds \`ctx.passThroughOnException()\` to a JSON API Worker that has no origin server behind it. What does this achieve?",
              options: [
                "Little: there is no origin to forward failing requests to",
                "It retries the handler automatically after a thrown exception",
                "It converts thrown exceptions into RFC 9457 problem responses",
                "It protects the Worker from exceeding its CPU time limit",
              ],
              answer: 0,
              feedback: [
                "Correct: passing through only helps when an origin can serve the request instead.",
                "The runtime does not retry handlers; passThroughOnException forwards to an origin.",
                "You must build structured error responses yourself, for example in a try/catch.",
                "The docs state it does not mitigate CPU or memory limit failures.",
              ],
              explain: "passThroughOnException fails open to an origin. Without an origin, use try/catch and return a clean error response.",
            },
          ],
          takeaways: [
            "A Worker's default export holds handlers; fetch receives request, env and ctx and returns a Response.",
            "Bindings arrive on env, so code never needs a global configuration object.",
            "ctx.waitUntil keeps short follow-up work alive after the response, but it is not a reliable job system.",
          ],
          resources: [
            { title: "Context (ctx) API", url: "https://developers.cloudflare.com/workers/runtime-apis/context/", note: "waitUntil and passThroughOnException" },
            { title: "Fetch handler", url: "https://developers.cloudflare.com/workers/runtime-apis/handlers/fetch/", note: "The fetch handler reference" },
          ],
        },
        {
          id: "local-dev-and-config",
          title: "Local development, Wrangler and configuration",
          objectives: [
            "Create a wrangler.jsonc file with name, main and compatibility_date",
            "Explain what compatibility dates and flags control",
            "Declare bindings and run a Worker locally with wrangler dev",
          ],
          body: `You do not need a Cloudflare account to build a Worker. **Wrangler**, Cloudflare's CLI, runs your code locally in **workerd**, the open-source Workers runtime, and simulates KV, D1, R2, Durable Objects, queues and rate limiting on your disk. Everything in this course, including the capstone, runs this way.

## The configuration file

Wrangler reads a configuration file next to your code. Two formats exist: \`wrangler.toml\` and \`wrangler.jsonc\` (JSON with comments).

:::note Version-dependent: JSON or TOML
As of December 2026, the [configuration docs](https://developers.cloudflare.com/workers/wrangler/configuration/) say Cloudflare recommends \`wrangler.jsonc\` for new projects, and that JSON configuration is supported from Wrangler v3.91.0. Older tutorials use \`wrangler.toml\`; both describe the same keys. This course was verified with Wrangler 4.174.0.
:::

This is the lab configuration used to verify the course examples, trimmed to the essentials:

\`\`\`json
{
  "name": "edge-lab",
  "main": "src/index.js",
  "compatibility_date": "2026-12-01",
  "observability": { "enabled": true },
  "vars": { "APP_ENV": "local" },
  "kv_namespaces": [{ "binding": "CONFIG", "id": "local-config" }],
  "d1_databases": [
    { "binding": "DB", "database_name": "edge-lab-db", "database_id": "00000000-0000-0000-0000-000000000000" }
  ],
  "r2_buckets": [{ "binding": "FILES", "bucket_name": "edge-lab-files" }]
}
\`\`\`

\`name\`, \`main\` and \`compatibility_date\` are the keys the docs list as required to deploy. Each **binding** entry has a \`binding\` name, which becomes a property on \`env\` (\`env.CONFIG\`, \`env.DB\`, \`env.FILES\`), plus the identifiers of the real resource. Locally, Wrangler accepts placeholder IDs and stores data under \`.wrangler/state\`. When you later create real resources, you replace the IDs.

## Compatibility dates and flags

The Workers runtime keeps changing, sometimes in ways that would break existing code. Instead of versioning the runtime, Cloudflare lets each Worker pin a **compatibility date**. Your Worker gets every behaviour change that became default on or before that date, and none after. You can opt into individual changes early, or out of them, with \`compatibility_flags\`.

The docs recommend setting the date to today when you start a project. Old dates are supported indefinitely, so a Worker never breaks just because time passes. Updating the date is a deliberate change that you test like any other upgrade.

:::note Version-dependent: Node.js compatibility
Many Workers enable Node.js APIs with the \`nodejs_compat\` flag. As of December 2026, the [Node.js compatibility docs](https://developers.cloudflare.com/workers/runtime-apis/nodejs/) say the flag is needed for compatibility dates from 2024-09-23 through 2026-08-03, and that Node.js compatibility is on by default from 2026-08-04. A Worker with date 2026-12-01 and no flag imported \`node:buffer\` successfully under \`wrangler dev\` while this course was written.
:::

## Running locally

From the project folder:

\`\`\`bash
npx wrangler dev --port 8787 --ip 127.0.0.1
\`\`\`

Wrangler prints each binding and whether it is local, then serves your Worker. Saving a file reloads it. Two related commands appear throughout the course:

\`\`\`bash
# apply D1 migrations to the local database
npx wrangler d1 migrations apply edge-lab-db --local

# trigger the scheduled handler by hand (cron does not fire locally)
curl "http://127.0.0.1:8787/cdn-cgi/local/scheduled"
\`\`\`

Nothing you do with \`wrangler dev\` touches your Cloudflare account. Deploying requires \`wrangler login\` and \`wrangler deploy\`, which this course treats as optional stretch work.

:::tip Pin Wrangler per project
Install Wrangler as a dev dependency (\`npm install --save-dev wrangler\`) rather than globally. Then everyone on the team, and CI, runs the same version with \`npx wrangler\`.
:::

## A config mistake checklist

Most "it works locally but not when deployed" problems come from configuration, not code:

- **Missing compatibility date.** The docs say uploads through the API without one default to the oldest date, before any flags took effect.
- **Binding name mismatch.** Code reads \`env.DB\` but the config says \`"binding": "DATABASE"\`, so \`env.DB\` is \`undefined\`.
- **Secrets in \`vars\`.** Plain variables are visible in the config file and dashboard. Secrets have their own mechanism, covered in Module 4.
- **Environment drift.** Bindings are not inherited by named environments, as you will see in Module 5.`,
          keyTerms: [
            { term: "wrangler.jsonc", definition: "Wrangler's JSON-with-comments configuration file, recommended for new projects." },
            { term: "Compatibility flag", definition: "A switch that enables or disables one specific runtime behaviour change." },
            { term: "workerd", definition: "The open-source runtime Wrangler uses to run Workers on your machine." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Lint a Wrangler config",
            prompt: `Write \`lintConfig(cfg)\`, which takes a parsed Wrangler config (a plain object) and returns an array of problem strings, in this order:

1. \`"missing name"\` if \`name\` is not a non-empty string
2. \`"missing main"\` if \`main\` is not a non-empty string
3. \`"missing compatibility_date"\` if \`compatibility_date\` is not a string matching \`YYYY-MM-DD\`
4. For each key in \`cfg.vars\` (if present) whose name contains \`SECRET\`, \`TOKEN\`, \`PASSWORD\` or \`KEY\` (case-insensitive): \`"possible secret in vars: <NAME>"\`

Return an empty array for a clean config.`,
            starter: "function lintConfig(cfg) {\n  const problems = [];\n  // your checks here\n  return problems;\n}",
            solution:
              "function lintConfig(cfg) {\n  const problems = [];\n  const isStr = (v) => typeof v === \"string\" && v.length > 0;\n  if (!isStr(cfg.name)) problems.push(\"missing name\");\n  if (!isStr(cfg.main)) problems.push(\"missing main\");\n  if (typeof cfg.compatibility_date !== \"string\" || !/^\\d{4}-\\d{2}-\\d{2}$/.test(cfg.compatibility_date)) {\n    problems.push(\"missing compatibility_date\");\n  }\n  for (const name of Object.keys(cfg.vars || {})) {\n    if (/secret|token|password|key/i.test(name)) problems.push(\"possible secret in vars: \" + name);\n  }\n  return problems;\n}",
            tests: [
              { name: "clean config passes", check: "lintConfig({ name: 'a', main: 'src/index.js', compatibility_date: '2026-12-01', vars: { APP_ENV: 'prod' } }).length === 0" },
              { name: "flags missing date", check: "JSON.stringify(lintConfig({ name: 'a', main: 'm.js' })) === JSON.stringify(['missing compatibility_date'])" },
              { name: "flags an empty name and main", check: "JSON.stringify(lintConfig({ name: '', main: '', compatibility_date: '2026-12-01' })) === JSON.stringify(['missing name', 'missing main'])" },
              { name: "rejects a badly formatted date", check: "lintConfig({ name: 'a', main: 'm.js', compatibility_date: '1/12/2026' }).includes('missing compatibility_date')" },
              { name: "flags secret-looking vars", check: "JSON.stringify(lintConfig({ name: 'a', main: 'm.js', compatibility_date: '2026-12-01', vars: { API_KEY: 'x', MODE: 'y', jwt_secret: 'z', AUTH_TOKEN: 'a', DbPassword: 'b' } })) === JSON.stringify(['possible secret in vars: API_KEY', 'possible secret in vars: jwt_secret', 'possible secret in vars: AUTH_TOKEN', 'possible secret in vars: DbPassword'])" },
              { name: "reports problems in order", check: "JSON.stringify(lintConfig({})) === JSON.stringify(['missing name', 'missing main', 'missing compatibility_date'])" },
            ],
            hints: [
              "A regular expression like /^\\d{4}-\\d{2}-\\d{2}$/ checks the date shape.",
              "Object.keys(cfg.vars || {}) safely handles a config with no vars.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A Worker has had \`compatibility_date: \"2024-05-01\"\` for two years. What happens to its runtime behaviour as Cloudflare ships new changes?",
              options: [
                "It keeps the behaviour defined by its date until you change the date",
                "It receives every new runtime change automatically on its next deployment",
                "It stops deploying once the date is older than one calendar year",
                "It switches to the newest date the first time a request fails",
              ],
              answer: 0,
              feedback: [
                "Correct: the date pins behaviour, and old dates are supported indefinitely.",
                "That would defeat the purpose of a compatibility date, which is to avoid surprise breakage.",
                "The docs say old dates remain supported; there is no expiry.",
                "The runtime never changes your date for you.",
              ],
              explain: "Compatibility dates let each Worker opt into runtime changes deliberately. You update the date when you are ready to test the new behaviour.",
            },
            {
              type: "scenario",
              scenario: "The config declares \`\"d1_databases\": [{ \"binding\": \"DATABASE\", ... }]\` and the code calls \`env.DB.prepare(...)\`. Locally, every request fails with \"Cannot read properties of undefined\".",
              prompt: "What is the fix?",
              options: [
                "Make the binding name and the env property match",
                "Run the D1 migrations again with the --remote flag",
                "Add the nodejs_compat flag so env is populated",
                "Move the database ID into the vars section instead",
              ],
              answer: 0,
              feedback: [
                "Correct: env properties are named by the binding field, so env.DATABASE exists and env.DB does not.",
                "Remote migrations change a deployed database, not the name of a local binding.",
                "env is always populated with configured bindings; Node.js compatibility is unrelated.",
                "vars holds plain strings; a string is not a D1 binding with a prepare method.",
              ],
              explain: "Each binding appears on env under exactly the name in its binding field. A mismatch leaves the property undefined.",
            },
          ],
          takeaways: [
            "Wrangler runs Workers locally in workerd and simulates storage bindings, with no account needed.",
            "name, main and compatibility_date are the core keys; each binding appears on env under its binding name.",
            "Compatibility dates pin runtime behaviour, and changing the date is a deliberate, tested upgrade.",
          ],
          resources: [
            { title: "Compatibility dates", url: "https://developers.cloudflare.com/workers/configuration/compatibility-dates/", note: "How dates and flags opt you into runtime changes" },
            { title: "Wrangler configuration", url: "https://developers.cloudflare.com/workers/wrangler/configuration/", note: "Reference for every configuration key" },
          ],
        },
        {
          id: "limits-and-pricing",
          title: "Platform limits and the pricing model",
          objectives: [
            "Distinguish CPU time from wall-clock time",
            "Name the main per-request limits on the Free and Paid plans",
            "Estimate whether a workload fits the Free plan",
          ],
          body: `Every platform has limits. On Workers they shape your design more than usual, because the runtime meters **CPU time** rather than how long a request takes.

## CPU time versus wall time

**Wall time** is how long a request takes from start to finish by the clock. **CPU time** is the part of that spent actually executing your code. When your Worker awaits a \`fetch\` to an API or a database query, the clock keeps running but the CPU is idle, and idle time does not count.

Consider a Worker that parses a small JSON body (about 1 ms of CPU), queries D1 (40 ms waiting), calls a payment API (300 ms waiting) and builds a response (1 ms). Wall time is about 342 ms. CPU time is about 2 ms. That is why I/O-heavy Workers fit comfortably within limits that sound tiny, while a Worker that resizes images in JavaScript can hit them quickly.

:::warning Misconception: "My Worker is slow, so it must be using lots of CPU"
Slow usually means *waiting*: on an origin, a database in another region or a third-party API. Measure before optimising. A request that takes two seconds may use five milliseconds of CPU.
:::

## The key limits, as of December 2026

These figures come from the [Workers limits page](https://developers.cloudflare.com/workers/platform/limits/), accessed in December 2026. Check it before you rely on any number.

| Limit | Workers Free | Workers Paid |
|---|---|---|
| CPU time per HTTP request | 10 ms | 5 min (default 30 s) |
| Duration (wall time), HTTP request | No limit | No limit |
| Memory per isolate | 128 MB | 128 MB |
| Subrequests per request | 50 | 10,000 |
| Subrequests to Cloudflare services, per request | 1,000 | 10,000 |
| Requests per day | 100,000 | No limit |
| Simultaneous outgoing connections per request | 6 | 6 |
| Worker size (uncompressed) | 64 MiB | 64 MiB |
| Cron Triggers per account | 5 | 1,000 |

Two details deserve attention. The request body limit depends on the Cloudflare plan of the *domain*, not the Workers plan (100 MB on Free and Pro zones). And the memory limit is per isolate, which can serve several requests at once, so buffering large bodies in memory is risky even on Paid.

## Subrequests

A **subrequest** is any \`fetch\` your Worker makes while handling a request, or any call to a Cloudflare service such as KV, D1 or R2. The limits page counts the two kinds separately: on the Free plan, 50 per request, plus 1,000 to Cloudflare services. Cache API calls share the smaller \`fetch\` allowance.

On the Free plan, a Worker that loops over 60 product IDs and fetches each one separately fails partway through. The fix is usually a better API shape: one batched call, or a D1 query that returns all 60 rows at once. A loop of KV or D1 calls has more room, but it still has a limit, and each call adds waiting time.

## How pricing works

As of December 2026, the [pricing page](https://developers.cloudflare.com/workers/platform/pricing/) lists:

- **Workers Free:** 100,000 requests per day and 10 ms of CPU per invocation.
- **Workers Paid:** a minimum charge of $5.00 per month, including 10 million requests and 30 million CPU milliseconds per month, then $0.30 per additional million requests and $0.02 per additional million CPU milliseconds.
- **Duration** (wall time) is not charged for Workers. Durable Objects are the exception: their active wall-clock time is billed in GB-seconds.

Storage products (KV, D1, R2, Durable Objects, Queues) have their own free allowances and prices, which later lessons quote where they matter.

:::warning Paid plan features
The higher CPU limit, the larger subrequest allowance and unlimited daily requests all require Workers Paid. Every exercise and the capstone in this course run locally and need no paid plan.
:::

## Worked example: will it fit the Free plan?

A hobby project expects 40,000 requests a day. Each request verifies a token (about 1 ms CPU), reads one KV key and makes one subrequest to a weather API. Peak CPU in testing is 3 ms.

- Requests: 40,000 per day is under 100,000.
- CPU: 3 ms is under the 10 ms Free limit, with room for slower inputs.
- Subrequests: 1 weather call per request is under 50, and 1 KV read is under the 1,000 allowed to Cloudflare services.

It fits, with one caution: the KV free allowance is counted separately (as of December 2026, 100,000 reads per day), so 40,000 reads also fits. If traffic tripled, both the request limit and the KV read allowance would be exceeded, and that is the moment to consider Paid or to cache more aggressively.

## Designing within limits

- Push heavy, non-urgent work to queues or scheduled jobs.
- Batch outgoing calls instead of making one per item.
- Stream large bodies rather than buffering them.
- Profile CPU locally with realistic inputs, especially for parsing and cryptography.`,
          keyTerms: [
            { term: "CPU time", definition: "Time spent executing code; waiting on I/O does not count." },
            { term: "Wall time", definition: "Elapsed clock time for a request, including time spent waiting." },
            { term: "Subrequest", definition: "A fetch, or a call to a Cloudflare service such as KV or D1, made while handling a request; each kind has a per-request limit." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Check a workload against plan limits",
            prompt: `Write \`checkPlan(usage, limits)\` that returns an array of the limit names the workload exceeds, in the order \`"requestsPerDay"\`, \`"cpuMs"\`, \`"subrequests"\`.

- \`usage\` looks like \`{ requestsPerDay: 40000, cpuMsP99: 3, subrequestsPerRequest: 1 }\`.
- \`limits\` looks like \`{ requestsPerDay: 100000, cpuMs: 10, subrequests: 50 }\`. A limit of \`null\` means "no limit".
- A value equal to the limit is allowed; only values above it are reported.

The test data uses the Free plan figures from this lesson, as of December 2026.`,
            starter: "function checkPlan(usage, limits) {\n  const exceeded = [];\n  return exceeded;\n}",
            solution:
              "function checkPlan(usage, limits) {\n  const exceeded = [];\n  const over = (value, limit) => limit !== null && value > limit;\n  if (over(usage.requestsPerDay, limits.requestsPerDay)) exceeded.push(\"requestsPerDay\");\n  if (over(usage.cpuMsP99, limits.cpuMs)) exceeded.push(\"cpuMs\");\n  if (over(usage.subrequestsPerRequest, limits.subrequests)) exceeded.push(\"subrequests\");\n  return exceeded;\n}",
            tests: [
              { name: "hobby project fits Free", check: "checkPlan({ requestsPerDay: 40000, cpuMsP99: 3, subrequestsPerRequest: 1 }, { requestsPerDay: 100000, cpuMs: 10, subrequests: 50 }).length === 0" },
              { name: "reports every exceeded limit in order", check: "JSON.stringify(checkPlan({ requestsPerDay: 150000, cpuMsP99: 12, subrequestsPerRequest: 60 }, { requestsPerDay: 100000, cpuMs: 10, subrequests: 50 })) === JSON.stringify(['requestsPerDay', 'cpuMs', 'subrequests'])" },
              { name: "equal to the limit is allowed", check: "checkPlan({ requestsPerDay: 100000, cpuMsP99: 10, subrequestsPerRequest: 50 }, { requestsPerDay: 100000, cpuMs: 10, subrequests: 50 }).length === 0" },
              { name: "null means no limit", check: "JSON.stringify(checkPlan({ requestsPerDay: 9000000, cpuMsP99: 25, subrequestsPerRequest: 3 }, { requestsPerDay: null, cpuMs: 30000, subrequests: 10000 })) === '[]'" },
            ],
            hints: ["A small helper like over(value, limit) keeps the null check in one place."],
          },
          check: [
            {
              type: "single",
              prompt: "A Worker takes 1.8 seconds to respond because it waits on a slow origin API, and uses 4 ms of CPU. On the Free plan, what is the main risk to this request?",
              options: [
                "None from CPU limits; it is well inside the 10 ms CPU budget",
                "It exceeds the CPU limit because 1.8 s is far over 10 ms",
                "It exceeds the wall-time limit that applies to Free requests",
                "It uses up too many subrequests because the origin call was slow",
              ],
              answer: 0,
              feedback: [
                "Correct: waiting on I/O is wall time, not CPU time, and HTTP requests have no fixed duration limit.",
                "This confuses wall time with CPU time. Only the 4 ms of execution counts.",
                "As of December 2026 the limits page lists no duration limit for HTTP requests on either plan.",
                "Subrequests are counted by number, not by how long each one takes.",
              ],
              explain: "CPU limits count only execution time. Slow I/O hurts latency, not the CPU budget.",
            },
            {
              type: "multi",
              prompt: "A Worker on the Free plan fetches 80 product records from an API, one fetch per record. Which changes address the problem it will hit? Select all that apply.",
              options: [
                "Request all 80 records with one batched API call",
                "Store the catalogue in D1 and read all rows with one query",
                "Wrap each fetch in ctx.waitUntil so they no longer count",
                "Move to Workers Paid, which has a larger allowance per request",
              ],
              answers: [0, 1, 3],
              feedback: [
                "Correct: one subrequest instead of 80 stays under the per-request limit.",
                "Correct: one D1 query replaces the loop of fetches.",
                "waitUntil changes timing, not counting; the subrequests are still made by this invocation.",
                "Correct: 80 calls fit within the Paid allowance, though each one still adds waiting time and cost.",
              ],
              explain: "As of December 2026, the Free plan allows 50 fetch subrequests per request and Paid allows 10,000. Making fewer calls is the better fix, because it also makes the response faster.",
            },
          ],
          takeaways: [
            "Workers meter CPU time, not waiting time, so I/O-heavy handlers fit small CPU budgets.",
            "As of December 2026, the Free plan allows 100,000 requests a day and 10 ms of CPU per request; Paid raises both.",
            "Design within limits by batching subrequests, streaming bodies and moving heavy work to queues or cron.",
          ],
          resources: [
            { title: "Workers limits", url: "https://developers.cloudflare.com/workers/platform/limits/", note: "Current per-plan limits" },
            { title: "Workers pricing", url: "https://developers.cloudflare.com/workers/platform/pricing/", note: "Current Free and Paid pricing" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A team ports an Express app to Workers. It keeps logged-in users in \`const sessions = new Map()\` at the top of the module.",
            prompt: "What will happen in production?",
            options: [
              "Users are logged out at random as isolates are evicted or traffic moves",
              "Sessions work, because each customer gets one dedicated isolate",
              "Deployment fails, because Workers reject top-level Map objects",
              "Sessions leak between different customers sharing the runtime",
            ],
            answer: 0,
            feedback: [
              "Correct: module state lives in one isolate, which can be evicted, and other locations have their own isolates.",
              "There is no one-isolate-per-customer guarantee; requests spread across isolates and data centres.",
              "Top-level code and Map objects are allowed. The problem is reliability, not syntax.",
              "Isolates never share memory, so data cannot leak to another isolate this way.",
            ],
            explain: "Durable state such as sessions must live in a storage product, not in module scope.",
          },
          {
            type: "single",
            prompt: "Which statement about \`ctx.waitUntil\` is accurate as of December 2026?",
            options: [
              "Work may continue for up to 30 seconds after the response is sent",
              "Work is retried automatically until it succeeds or a full day passes",
              "Work runs before the response is sent, so the user waits for it",
              "Work runs in a separate isolate with its own CPU time allowance",
            ],
            answer: 0,
            feedback: [
              "Correct: that is the documented budget for HTTP-triggered Workers, shared across all waitUntil calls.",
              "There is no automatic retry. Use a queue when work must be retried.",
              "The point of waitUntil is that the response does not wait.",
              "It runs in the same invocation; it does not get a separate isolate.",
            ],
            explain: "waitUntil extends one invocation's lifetime after the response, within a fixed budget.",
          },
          {
            type: "debug",
            prompt: "This Worker is meant to tag every response with a request ID, but wrangler dev fails to start it with \"Disallowed operation called within global scope\". Click the faulty line.",
            language: "javascript",
            code: "const requestId = crypto.randomUUID();\n\nexport default {\n  async fetch(request, env) {\n    console.log(JSON.stringify({ requestId, path: new URL(request.url).pathname }));\n    return new Response(\"ok\", { headers: { \"x-request-id\": requestId } });\n  },\n};",
            answerLine: 1,
            fix: "// move into the handler: const requestId = crypto.randomUUID();",
            explain: "The runtime refuses to generate random values, start fetches or set timers in global scope. Even if it allowed it, top-level code runs once per isolate, so every request would share one ID. Compute per-request values inside the handler.",
          },
          {
            type: "single",
            prompt: "You start a new Worker today. What does Cloudflare's documentation recommend for compatibility_date?",
            options: [
              "Set it to today's date and update it deliberately later",
              "Leave it out so the newest behaviour always applies",
              "Copy the date from your last project so both match",
              "Set it to a future date to get upcoming features early",
            ],
            answer: 0,
            feedback: [
              "Correct: start current, then change the date as a tested upgrade.",
              "Omitting it through the API defaults to the oldest date, the opposite of the newest behaviour.",
              "That starts new code on old behaviour; each Worker has its own date, so nothing needs to match.",
              "Individual early features are enabled with compatibility flags, not a future date.",
            ],
            explain: "A current date gives you today's behaviour; old dates remain supported so nothing breaks over time.",
          },
          {
            type: "order",
            prompt: "Order these steps for running a new Worker with a D1 database locally.",
            items: [
              "Write wrangler.jsonc with name, main, compatibility_date and a d1_databases binding",
              "Create a migration file for that database with wrangler d1 migrations create",
              "Apply migrations with wrangler d1 migrations apply and the --local flag",
              "Start the Worker with wrangler dev",
              "Send requests with curl and check the responses",
            ],
            explain: "Configuration declares the binding, migrations create the schema in the local database, and only then does the running Worker have tables to query.",
          },
          {
            type: "multi",
            prompt: "Which statements about Workers limits are accurate as of December 2026? Select all that apply.",
            options: [
              "Memory is limited to 128 MB per isolate on both plans",
              "Free plan requests are limited to 10 ms of CPU each",
              "Free plan requests end after 10 ms of wall time",
              "Calls to KV and D1 count towards a limit per request",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Correct: the limits page lists 128 MB per isolate for Free and Paid.",
              "Correct: the CPU limit on Free is 10 ms per HTTP request.",
              "HTTP requests have no fixed duration limit; only CPU time is capped.",
              "Correct: they are subrequests to Cloudflare services, with 1,000 allowed per request on Free.",
            ],
            explain: "CPU, memory and subrequests are capped; wall time is not capped for HTTP requests.",
          },
          {
            type: "fill",
            prompt: "The open-source runtime that Wrangler uses to run Workers on your own machine is called ____.",
            accept: ["workerd"],
            explain: "workerd is the Workers runtime; Wrangler starts it for wrangler dev and simulates bindings around it.",
          },
        ],
      },
    },
    {
      id: "http-services",
      title: "Building HTTP services",
      summary: "Route requests with Web-standard APIs, validate input and return structured errors, apply CORS and security headers, and log and observe Workers in production.",
      lessons: [
        {
          id: "routing-request-response",
          title: "Routing with Request, Response, Headers and URL",
          objectives: [
            "Parse the method, path and query of a request with the URL API",
            "Build JSON responses with correct status codes and headers",
            "Write a small router that distinguishes 404 from 405",
          ],
          body: `Workers use the same **Fetch API** objects as browsers: \`Request\`, \`Response\`, \`Headers\` and \`URL\`. If you have used \`fetch\` in front-end code, you already know most of the server-side API, because a Worker is the other end of that call.

## Reading the request

\`\`\`javascript
const url = new URL(request.url);
url.pathname;                    // "/api/users/7"
url.searchParams.get("expand");  // "orders" or null
request.method;                  // "GET"
request.headers.get("Accept");   // header names are case-insensitive
\`\`\`

\`request.url\` is always an absolute URL, so \`new URL(request.url)\` never needs a base. \`searchParams.get\` returns \`null\` for a missing parameter, never \`undefined\`.

Bodies are **streams** and can be read only once: \`await request.json()\`, \`await request.text()\` or \`await request.formData()\`. Reading twice throws. If you need the body in two places, read it once into a variable, or call \`request.clone()\` before the first read.

## Building responses

\`\`\`javascript
function json(data, status = 200, extra = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", ...extra },
  });
}
\`\`\`

\`Response.json(data, init)\` is a built-in shortcut that sets the content type for you. A small helper like the one above is still common because it lets you set defaults in one place. Responses are immutable once created by \`fetch\`, so to add a header to a response you received, copy it first: \`new Response(res.body, res)\` makes a mutable copy that shares the body stream.

## A router without a framework

A router maps a method and path to a handler. Here is the core of the lab Worker used in this course, verified under \`wrangler dev\`. \`problem\` is a small helper for error responses, printed in the next lesson:

\`\`\`javascript
const userMatch = pathname.match(/^\\/api\\/users\\/(\\d+)$/);
if (userMatch && request.method === "GET") {
  const user = await env.DB.prepare("SELECT id, email, name, plan FROM users WHERE id = ?")
    .bind(Number(userMatch[1]))
    .first();
  return user ? json(user) : problem(404, "Not Found", "No such user.");
}
\`\`\`

Requesting \`/api/users/1\` returned the stored user and \`/api/users/99\` returned 404. For more than a handful of routes, a table-driven router is easier to read and test:

\`\`\`javascript
const routes = [
  { method: "GET", pattern: /^\\/api\\/users\\/(\\d+)$/, handler: getUser },
  { method: "POST", pattern: /^\\/api\\/users$/, handler: createUser },
];
\`\`\`

## 404 versus 405

A common bug is returning 404 for every unmatched request. HTTP distinguishes two cases ([RFC 9110](https://www.rfc-editor.org/rfc/rfc9110)):

- **404 Not Found:** no resource exists at this path.
- **405 Method Not Allowed:** the path exists but does not support this method. The response must include an \`Allow\` header listing the methods that are supported.

Getting this right helps clients debug their own mistakes. A \`DELETE /api/users\` that returns 404 suggests the URL is wrong; a 405 with \`Allow: GET, POST\` tells the caller exactly what to change.

:::warning Misconception: "Path matching with startsWith is good enough"
\`pathname.startsWith("/admin")\` also matches \`/administrator-guide\` and \`/admin-public\`. Anchored patterns (\`^...$\`) or exact segment comparisons prevent routes from accidentally swallowing paths, which matters most for routes that perform authorisation checks.
:::

## Frameworks

Small routers like this are fine, and they make the request flow obvious. Many teams use a lightweight framework such as Hono, which is built on the same Web-standard APIs and runs on Workers. The concepts in this module (status codes, validation, headers) apply either way, and you will find it easier to debug a framework once you have written the plain version.

## Modelling requests in exercises

The in-app exercises run plain JavaScript without the Fetch API. They model a request as \`{ method, path, query, headers, body }\` and a response as \`{ status, headers, body }\`. The logic you write, such as matching routes and choosing status codes, is the same logic you put inside a real \`fetch\` handler, and keeping it in pure functions like these is also what makes it easy to unit-test (Module 5).`,
          keyTerms: [
            { term: "Fetch API", definition: "The Web-standard Request, Response, Headers and fetch interfaces that Workers implement." },
            { term: "405 Method Not Allowed", definition: "Status for a known path that does not support the request method; must include an Allow header." },
            { term: "Body stream", definition: "A request or response body that can be read only once unless cloned first." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "A router that knows 404 from 405",
            prompt: `Write \`route(req)\` for a users API. \`req\` models a real \`Request\` as \`{ method, path }\`; return a plain response object \`{ status, headers, body }\`.

- \`GET /api/users\` returns status 200 with body \`{ handler: "listUsers" }\`
- \`POST /api/users\` returns status 201 with body \`{ handler: "createUser" }\`
- \`GET /api/users/<digits>\` returns 200 with body \`{ handler: "getUser", id: <number> }\`
- A known path with an unsupported method returns 405 with \`headers.Allow\` listing the allowed methods joined by \`", "\` (for example \`"GET, POST"\`)
- Anything else returns 404

Use \`headers: {}\` when there are no headers.`,
            starter: "function route(req) {\n  // return { status, headers, body }\n}",
            solution:
              "const ROUTES = [\n  { pattern: /^\\/api\\/users$/, methods: { GET: () => ({ handler: \"listUsers\" }), POST: () => ({ handler: \"createUser\" }) }, created: \"POST\" },\n  { pattern: /^\\/api\\/users\\/(\\d+)$/, methods: { GET: (m) => ({ handler: \"getUser\", id: Number(m[1]) }) } },\n];\n\nfunction route(req) {\n  for (const r of ROUTES) {\n    const m = req.path.match(r.pattern);\n    if (!m) continue;\n    const handler = r.methods[req.method];\n    if (!handler) {\n      return { status: 405, headers: { Allow: Object.keys(r.methods).join(\", \") }, body: null };\n    }\n    return { status: r.created === req.method ? 201 : 200, headers: {}, body: handler(m) };\n  }\n  return { status: 404, headers: {}, body: null };\n}",
            tests: [
              { name: "lists users", check: "(() => { const r = route({ method: 'GET', path: '/api/users' }); return r.status === 200 && r.body.handler === 'listUsers'; })()" },
              { name: "creates with 201", check: "(() => { const r = route({ method: 'POST', path: '/api/users' }); return r.status === 201 && r.body.handler === 'createUser'; })()" },
              { name: "gets a user by numeric id", check: "(() => { const r = route({ method: 'GET', path: '/api/users/42' }); return r.status === 200 && r.body.id === 42 && r.body.handler === 'getUser'; })()" },
              { name: "405 with Allow header", check: "(() => { const r = route({ method: 'DELETE', path: '/api/users' }); return r.status === 405 && r.headers.Allow === 'GET, POST'; })()" },
              { name: "405 on single user lists GET", check: "route({ method: 'PUT', path: '/api/users/7' }).headers.Allow === 'GET'" },
              { name: "non-numeric id is 404", check: "route({ method: 'GET', path: '/api/users/abc' }).status === 404" },
              { name: "prefix paths do not match", check: "route({ method: 'GET', path: '/api/users-export' }).status === 404" },
            ],
            hints: [
              "Match the path first, then check whether the method is supported for that path.",
              "Anchor patterns with ^ and $ so /api/users-export does not match /api/users.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A handler calls \`await request.json()\` to validate the body, then later calls \`await request.text()\` to log it. What happens?",
              options: [
                "The second read throws, because the body stream was already used",
                "Both reads succeed, because Workers cache the body automatically",
                "The second read returns an empty string without raising an error",
                "The first read returns a string, because JSON parsing is lazy",
              ],
              answer: 0,
              feedback: [
                "Correct: bodies are streams that can be consumed once. Clone the request or reuse the parsed value.",
                "The runtime does not buffer the body for repeat reads; that would defeat streaming.",
                "Reading a used body throws a TypeError rather than quietly returning nothing.",
                "request.json() resolves to the parsed object; the problem is the second read.",
              ],
              explain: "Read the body once and keep the result, or call request.clone() before the first read.",
            },
            {
              type: "scenario",
              scenario: "A client sends \`DELETE /api/orders\`. The API supports only GET and POST on that path.",
              prompt: "Which response is most correct?",
              options: [
                "405 with an Allow header listing GET and POST",
                "404, because there is no DELETE route defined at all",
                "400, because the request itself was malformed",
                "200 with an error message inside the JSON body",
              ],
              answer: 0,
              feedback: [
                "Correct: the resource exists but not for this method, and RFC 9110 requires Allow on a 405.",
                "404 says the path does not exist, which misleads the client.",
                "The request is well formed; the method is the problem, which 405 describes exactly.",
                "Success codes for failures break clients, caches and monitoring.",
              ],
              explain: "Use 405 plus Allow when the path is valid but the method is not supported there.",
            },
          ],
          takeaways: [
            "Workers use Web-standard Request, Response, Headers and URL objects.",
            "Bodies can be read once; copy a response with new Response(body, res) before changing headers.",
            "Distinguish 404 from 405 and anchor route patterns so paths do not match by accident.",
          ],
          resources: [
            { title: "Request (Workers runtime)", url: "https://developers.cloudflare.com/workers/runtime-apis/request/", note: "Request properties, including request.cf" },
            { title: "Response (Workers runtime)", url: "https://developers.cloudflare.com/workers/runtime-apis/response/", note: "Creating and modifying responses" },
          ],
        },
        {
          id: "validation-and-errors",
          title: "Input validation and error responses",
          objectives: [
            "Validate content type, JSON syntax and field values separately",
            "Choose between 400, 409, 415 and 422 for invalid requests",
            "Return machine-readable errors with RFC 9457 problem details",
          ],
          body: `Every byte that arrives in a request was chosen by someone you do not control. The general case for input validation is covered in [Cybersecurity Fundamentals](#/course/cybersecurity-fundamentals). This lesson is about doing it well inside a Worker, where failing fast also saves CPU time and storage operations.

## Validate in layers

A JSON endpoint can fail for several distinct reasons, and each deserves its own answer:

1. **Wrong media type.** The client sent \`text/plain\` or a form. Respond **415 Unsupported Media Type**.
2. **Malformed syntax.** The body claims to be JSON but does not parse. Respond **400 Bad Request**.
3. **Well-formed but invalid.** The JSON parses, but \`email\` is missing or \`name\` is 4,000 characters. Respond **422 Unprocessable Content**, which [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html#name-422-unprocessable-content) defines for exactly this case.
4. **Valid but conflicting with current state.** The email is already registered. Respond **409 Conflict**.

This handler shows all four, and every branch was run in the Workers runtime. \`json\` is the helper from the previous lesson, and \`problem\` is printed further down:

\`\`\`javascript
if (!(request.headers.get("content-type") || "").includes("application/json")) {
  return problem(415, "Unsupported Media Type", "Send application/json.");
}
let body;
try {
  body = await request.json();
} catch {
  return problem(400, "Bad Request", "Body is not valid JSON.");
}
if (body === null || typeof body !== "object" || Array.isArray(body)) {
  return problem(400, "Bad Request", "Body must be a JSON object.");
}
const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
const name = typeof body.name === "string" ? body.name.trim() : "";
if (!/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(email) || name.length < 1 || name.length > 80) {
  return problem(422, "Unprocessable Content", "email must be valid and name 1-80 chars.");
}
const row = await env.DB.prepare(
  "INSERT INTO users (email, name) VALUES (?1, ?2) ON CONFLICT(email) DO NOTHING RETURNING id, email, name, plan"
).bind(email, name).first();
if (!row) return problem(409, "Conflict", "That email is already registered.");
return json(row, 201, { Location: \`/api/users/\${row.id}\` });
\`\`\`

Notice three habits. Types are checked before methods are called (\`typeof body.email === "string"\`), so \`{"email": 42}\` cannot crash the handler. The same goes for the body itself: \`null\` is valid JSON, and reading \`body.email\` from it would throw, so anything that is not an object is refused first. Values are **normalised** (trimmed and lower-cased) before they are validated and stored, so \`Ada@Example.com\` and \`ada@example.com\` cannot both be registered. And the duplicate check is done by the database constraint, not by a separate SELECT, which would leave a race between two simultaneous sign-ups.

:::warning Misconception: "The front end already validates this"
Browser validation is a convenience for honest users. Anyone can send a request with \`curl\`. The Worker is the first place where validation actually protects anything.
:::

## Allow-lists, not deny-lists

Validate what a value *should* be, not what it should not be. A slug rule like "3 to 32 characters from a to z, digits and hyphens" is short and complete. A rule like "no spaces, no slashes, no angle brackets" misses whatever you did not think of. Also reject **unknown fields** where it matters: if a client can send \`{"role": "admin"}\` and your code spreads the body into a database insert, you have a mass-assignment bug.

## Problem details: errors machines can read

A bare \`400\` with the text "error" forces every client to guess. [RFC 9457](https://www.rfc-editor.org/rfc/rfc9457) defines a standard JSON shape, served as \`application/problem+json\`:

\`\`\`json
{
  "type": "about:blank",
  "title": "Unprocessable Content",
  "status": 422,
  "detail": "email must be valid and name 1-80 chars."
}
\`\`\`

\`type\` identifies the kind of problem (the value \`about:blank\` means "nothing beyond the status code"), \`title\` is a short summary, and \`detail\` explains this occurrence. You may add extension members, such as an \`errors\` array listing each invalid field. This is the helper the course uses:

\`\`\`javascript
function problem(status, title, detail, headers = {}) {
  return new Response(JSON.stringify({ type: "about:blank", title, status, detail }), {
    status,
    headers: { "content-type": "application/problem+json", ...headers },
  });
}
\`\`\`

## What not to put in errors

Error responses are read by attackers too. Never include stack traces, SQL text, internal hostnames or secrets. Log those details server-side, with a request ID, and return the ID in the response so support can find the log entry. An unexpected exception should become a generic 500 problem response, which a top-level \`try/catch\` around your router can guarantee.

## Libraries

For larger schemas, validation libraries such as Zod run on Workers and produce structured error lists. They are worth using once you have more than a few fields. The layering above, and the choice of status codes, still has to come from you.`,
          keyTerms: [
            { term: "422 Unprocessable Content", definition: "Status for a syntactically valid request whose content fails validation." },
            { term: "Problem details", definition: "RFC 9457's JSON error format with type, title, status and detail, served as application/problem+json." },
            { term: "Normalisation", definition: "Converting input to a canonical form, such as trimming and lower-casing, before validating and storing it." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Validate a sign-up request",
            prompt: `Write \`validateSignup(req)\`. \`req\` models a real \`Request\` as \`{ headers, rawBody }\`, where \`headers\` keys are lower-case and \`rawBody\` is a string. Return a plain response \`{ status, body }\`:

- If \`headers["content-type"]\` does not include \`application/json\`: status 415
- If \`rawBody\` is not valid JSON, or is not a JSON object: status 400
- If \`email\` (trimmed, lower-cased) does not match \`/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/\`, or \`name\` (trimmed) is not a string of 1 to 80 characters: status 422, with \`body.errors\` an array naming each bad field (\`"email"\`, \`"name"\`) in that order
- Otherwise status 200 with \`body\` \`{ email, name }\` normalised. Ignore any other fields.

All error bodies must include \`title\` and \`status\` (problem-details style).`,
            starter: "function validateSignup(req) {\n  // return { status, body }\n}",
            solution:
              "function validateSignup(req) {\n  const fail = (status, title, extra = {}) => ({ status, body: { type: \"about:blank\", title, status, ...extra } });\n  if (!String(req.headers[\"content-type\"] || \"\").includes(\"application/json\")) return fail(415, \"Unsupported Media Type\");\n  let data;\n  try { data = JSON.parse(req.rawBody); } catch (e) { return fail(400, \"Bad Request\"); }\n  if (data === null || typeof data !== \"object\" || Array.isArray(data)) return fail(400, \"Bad Request\");\n  const email = typeof data.email === \"string\" ? data.email.trim().toLowerCase() : \"\";\n  const name = typeof data.name === \"string\" ? data.name.trim() : \"\";\n  const errors = [];\n  if (!/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(email)) errors.push(\"email\");\n  if (name.length < 1 || name.length > 80) errors.push(\"name\");\n  if (errors.length) return fail(422, \"Unprocessable Content\", { errors });\n  return { status: 200, body: { email, name } };\n}",
            tests: [
              { name: "415 for wrong content type", check: "validateSignup({ headers: { 'content-type': 'text/plain' }, rawBody: '{}' }).status === 415" },
              { name: "415 and 400 bodies have title and status", check: "[[{ 'content-type': 'text/plain' }, '{}', 415], [{ 'content-type': 'application/json' }, '{bad', 400], [{ 'content-type': 'application/json' }, '[1]', 400]].every(([headers, rawBody, status]) => { const r = validateSignup({ headers, rawBody }); return r.status === status && Boolean(r.body) && r.body.status === status && typeof r.body.title === 'string' && r.body.title.length > 0; })" },
              { name: "400 for a JSON null", check: "validateSignup({ headers: { 'content-type': 'application/json' }, rawBody: 'null' }).status === 400" },
              { name: "400 for malformed JSON", check: "validateSignup({ headers: { 'content-type': 'application/json' }, rawBody: '{bad' }).status === 400" },
              { name: "400 for a JSON array", check: "validateSignup({ headers: { 'content-type': 'application/json' }, rawBody: '[1,2]' }).status === 400" },
              { name: "422 lists both bad fields", check: "(() => { const r = validateSignup({ headers: { 'content-type': 'application/json' }, rawBody: JSON.stringify({ email: 'nope', name: '  ' }) }); return r.status === 422 && JSON.stringify(r.body.errors) === JSON.stringify(['email', 'name']) && r.body.title && r.body.status === 422; })()" },
              { name: "non-string email does not crash", check: "validateSignup({ headers: { 'content-type': 'application/json' }, rawBody: JSON.stringify({ email: 42, name: 'Ada' }) }).status === 422" },
              { name: "non-string name does not crash", check: "(() => { const r = validateSignup({ headers: { 'content-type': 'application/json' }, rawBody: JSON.stringify({ email: 'ada@example.com', name: 42 }) }); return r.status === 422 && JSON.stringify(r.body.errors) === JSON.stringify(['name']); })()" },
              { name: "name may be 80 characters but not 81", check: "[80, 81].map((n) => validateSignup({ headers: { 'content-type': 'application/json' }, rawBody: JSON.stringify({ email: 'ada@example.com', name: 'a'.repeat(n) }) }).status).join() === '200,422'" },
              { name: "normalises and drops extra fields", check: "(() => { const r = validateSignup({ headers: { 'content-type': 'application/json; charset=utf-8' }, rawBody: JSON.stringify({ email: ' Ada@Example.COM ', name: ' Ada ', role: 'admin' }) }); return r.status === 200 && r.body.email === 'ada@example.com' && r.body.name === 'Ada' && !('role' in r.body); })()" },
            ],
            hints: [
              "JSON.parse throws on malformed input, so wrap it in try/catch.",
              "typeof null is 'object' and arrays are objects too, so check both cases.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A request body is valid JSON, but its \`quantity\` field is -3. Which status code fits best?",
              options: [
                "422 Unprocessable Content",
                "400 Bad Request with no body",
                "415 Unsupported Media Type",
                "409 Conflict with the cart",
              ],
              answer: 0,
              feedback: [
                "Correct: the syntax is fine, but the content fails a validation rule.",
                "400 is often used loosely, but it is better kept for malformed syntax; a bare 400 also gives the client nothing to act on.",
                "The media type was JSON, as expected. 415 is for the wrong format.",
                "409 is for a conflict with the resource's current state, such as a duplicate.",
              ],
              explain: "Separate syntax errors (400), wrong formats (415), invalid content (422) and state conflicts (409).",
            },
            {
              type: "scenario",
              scenario: "A sign-up handler first runs \`SELECT 1 FROM users WHERE email = ?\` and, if no row comes back, runs an INSERT. Under load, duplicate accounts appear.",
              prompt: "What is the most robust fix?",
              options: [
                "Add a UNIQUE constraint and handle the conflict on insert",
                "Add a short delay between the SELECT and the INSERT",
                "Validate the email format more strictly before the check",
                "Run the SELECT twice to be sure the row does not exist",
              ],
              answer: 0,
              feedback: [
                "Correct: the database enforces uniqueness atomically, and ON CONFLICT turns a duplicate into a clean 409.",
                "A delay widens the window between check and insert, making the race more likely.",
                "Format checks do not stop two valid, identical emails arriving at once.",
                "Two checks still leave a gap before the insert, so the race remains.",
              ],
              explain: "Check-then-insert is a race. Let a constraint decide, then map the conflict to 409.",
            },
          ],
          takeaways: [
            "Validate in layers: media type (415), syntax (400), content (422) and state conflicts (409).",
            "Check types before calling methods, normalise before storing, and prefer allow-lists.",
            "Return RFC 9457 problem details and keep stack traces and internals out of responses.",
          ],
          resources: [
            { title: "RFC 9457: Problem Details for HTTP APIs", url: "https://www.rfc-editor.org/rfc/rfc9457", note: "The standard error body format" },
            { title: "OWASP Input Validation Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html", note: "Allow-list validation guidance" },
          ],
        },
        {
          id: "cors-and-security-headers",
          title: "CORS and security headers",
          objectives: [
            "Explain what CORS protects and what it does not",
            "Answer preflight requests with an origin allow-list",
            "Add baseline security headers to every response",
          ],
          body: `A Worker often serves a front end on a different origin: the app at \`https://app.example.com\` calls the API at \`https://api.example.com\`. Browsers block JavaScript from reading cross-origin responses unless the server opts in with **CORS** headers.

## What CORS is, and is not

CORS is a way for a server to **relax** the browser's same-origin policy for specific origins. It is enforced by the browser, on the browser's side.

:::warning Misconception: "CORS protects my API from other sites"
CORS does not stop requests from reaching your Worker. \`curl\`, scripts and servers ignore it completely, and browsers still *send* many cross-origin requests; they just hide the response. Authentication and authorisation protect your API. CORS only decides which web pages may read the responses.
:::

## Preflight requests

For "non-simple" requests, such as a POST with \`Content-Type: application/json\` or any request with an \`Authorization\` header, the browser first sends an \`OPTIONS\` **preflight** asking permission. Your Worker must answer it before the real request is sent.

This code answered preflights in the Workers runtime:

\`\`\`javascript
function corsHeaders(request, env) {
  const origin = request.headers.get("Origin");
  const allowed = env.ALLOWED_ORIGINS.split(",");
  // Vary goes on refusals too: the answer still depended on Origin
  if (!origin || !allowed.includes(origin)) return { "Vary": "Origin" };
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Max-Age": "600",
    "Vary": "Origin",
  };
}

// in fetch:
if (request.method === "OPTIONS") {
  return new Response(null, { status: 204, headers: corsHeaders(request, env) });
}
\`\`\`

A preflight from \`http://localhost:5173\`, which is on the allow-list, received all five headers. A preflight from \`https://evil.example\` received a 204 with \`Vary: Origin\` and no \`Access-Control-\` headers, which tells a browser not to send the real request. The same headers are added to normal responses too, because the browser checks \`Access-Control-Allow-Origin\` on the actual response as well.

## Three rules that prevent most CORS bugs

1. **Use an exact allow-list.** Echoing back whatever \`Origin\` arrives is the same as allowing every site. Substring checks are dangerous too: \`origin.endsWith("example.com")\` accepts \`https://evilexample.com\`.
2. **Never combine \`*\` with credentials.** Browsers reject \`Access-Control-Allow-Origin: *\` when the request includes cookies. Credentialed requests need a specific origin and \`Access-Control-Allow-Credentials: true\`.
3. **Send \`Vary: Origin\`** whenever the response depends on the Origin header. Otherwise a cache may store the response for one origin and serve it to another, with the wrong \`Allow-Origin\` value. That includes responses to a refused or missing origin: cached without \`Vary\`, one of those can be served to an allowed origin, which then fails. Browsers and many shared caches follow \`Vary\`, but Cloudflare's own cache ignores \`Vary: Origin\` by default, so Module 5 shows how to cache such responses safely.

Keeping the allow-list in a \`vars\` entry (\`ALLOWED_ORIGINS\`) means staging and production can differ without code changes.

## Security headers

Workers are a convenient place to add headers that tell browsers to apply extra protections. A wrapper like this adds them to any response:

\`\`\`javascript
function withSecurityHeaders(response) {
  const r = new Response(response.body, response);
  r.headers.set("X-Content-Type-Options", "nosniff");
  r.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  r.headers.set("Content-Security-Policy", "default-src 'none'; frame-ancestors 'none'");
  r.headers.set("Strict-Transport-Security", "max-age=31536000");
  return r;
}
\`\`\`

| Header | What it does |
|---|---|
| \`X-Content-Type-Options: nosniff\` | Stops browsers guessing a different content type than the one you sent |
| \`Referrer-Policy\` | Limits how much of the URL is sent to other sites in the Referer header |
| \`Content-Security-Policy\` | Restricts where scripts, styles and frames may load from; \`default-src 'none'\` suits a JSON API |
| \`Strict-Transport-Security\` | Tells browsers to use HTTPS only for this host for the given time |

Browsers remember \`Strict-Transport-Security\` for the whole \`max-age\`, a year here, so start with a short value and raise it once HTTPS works everywhere. The \`includeSubDomains\` option extends the rule to every subdomain. Add it only when all of them serve HTTPS, because any that do not become unreachable for returning visitors.

The policy above is strict because an API should never be rendered as a page. For a Worker serving HTML, write a CSP that lists the sources your pages actually use, and test it, since a wrong CSP breaks the site. The [Cybersecurity Fundamentals](#/course/cybersecurity-fundamentals) course explains the XSS and clickjacking attacks these headers defend against.

:::tip Copy before modifying
Responses returned by \`fetch\` have immutable headers. \`new Response(response.body, response)\` creates a mutable copy that streams the same body, which is why the wrapper starts that way.
:::`,
          keyTerms: [
            { term: "Preflight", definition: "An OPTIONS request a browser sends to ask whether a cross-origin request is allowed." },
            { term: "Vary: Origin", definition: "Tells caches that the response differs by the Origin request header. Browsers follow it; Cloudflare's cache does not by default." },
            { term: "Content-Security-Policy", definition: "A header that restricts which sources a page may load scripts, styles and frames from." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Build CORS headers from an allow-list",
            prompt: `Write \`buildCors(origin, allowList, credentials)\` that returns a plain headers object.

- If \`origin\` is missing or not *exactly* in \`allowList\`, return only \`{ Vary: "Origin" }\`.
- Otherwise return \`Access-Control-Allow-Origin\` set to the origin, \`Access-Control-Allow-Methods\` set to \`"GET, POST, OPTIONS"\`, \`Access-Control-Allow-Headers\` set to \`"Content-Type, Authorization"\` and \`Vary\` set to \`"Origin"\`.
- If \`credentials\` is \`true\`, also set \`Access-Control-Allow-Credentials\` to \`"true"\`.
- Never return \`"*"\` as the allowed origin, even if \`allowList\` contains \`"*"\`. Treat it as a refused origin.`,
            starter: "function buildCors(origin, allowList, credentials) {\n  return {};\n}",
            solution:
              "function buildCors(origin, allowList, credentials) {\n  if (!origin || origin === \"*\" || !allowList.includes(origin)) return { \"Vary\": \"Origin\" };\n  const headers = {\n    \"Access-Control-Allow-Origin\": origin,\n    \"Access-Control-Allow-Methods\": \"GET, POST, OPTIONS\",\n    \"Access-Control-Allow-Headers\": \"Content-Type, Authorization\",\n    \"Vary\": \"Origin\",\n  };\n  if (credentials === true) headers[\"Access-Control-Allow-Credentials\"] = \"true\";\n  return headers;\n}",
            tests: [
              { name: "allowed origin is echoed", check: "buildCors('https://app.example.com', ['https://app.example.com'], false)['Access-Control-Allow-Origin'] === 'https://app.example.com'" },
              { name: "sets Vary: Origin", check: "buildCors('https://app.example.com', ['https://app.example.com'], false).Vary === 'Origin'" },
              { name: "sets allowed methods and headers", check: "(() => { const h = buildCors('https://app.example.com', ['https://app.example.com'], false); return h['Access-Control-Allow-Methods'] === 'GET, POST, OPTIONS' && h['Access-Control-Allow-Headers'] === 'Content-Type, Authorization'; })()" },
              { name: "unknown origin gets only Vary", check: "JSON.stringify(buildCors('https://evil.example', ['https://app.example.com'], true)) === JSON.stringify({ Vary: 'Origin' })" },
              { name: "no suffix matching", check: "(() => { const h = buildCors('https://evilapp.example.com', ['https://app.example.com'], false); return !('Access-Control-Allow-Origin' in h) && h.Vary === 'Origin'; })()" },
              { name: "no prefix matching", check: "(() => { const h = buildCors('https://app.example.com.evil.example', ['https://app.example.com'], false); return !('Access-Control-Allow-Origin' in h) && h.Vary === 'Origin'; })()" },
              { name: "a shortened origin is refused", check: "!('Access-Control-Allow-Origin' in buildCors('https://app.example.co', ['https://app.example.com'], true))" },
              { name: "letter case must match", check: "!('Access-Control-Allow-Origin' in buildCors('https://APP.example.com', ['https://app.example.com'], true))" },
              { name: "missing origin gets only Vary", check: "(() => { const h = buildCors(null, ['https://app.example.com'], false); return !('Access-Control-Allow-Origin' in h) && h.Vary === 'Origin'; })()" },
              { name: "credentials flag", check: "buildCors('https://app.example.com', ['https://app.example.com'], true)['Access-Control-Allow-Credentials'] === 'true' && !('Access-Control-Allow-Credentials' in buildCors('https://app.example.com', ['https://app.example.com'], false))" },
              { name: "only true turns credentials on", check: "!('Access-Control-Allow-Credentials' in buildCors('https://app.example.com', ['https://app.example.com'], 'false'))" },
              { name: "never returns a wildcard", check: "(() => { const h = buildCors('*', ['*'], true); return !('Access-Control-Allow-Origin' in h) && h.Vary === 'Origin'; })()" },
            ],
            hints: ["Array.prototype.includes compares whole strings, which is exactly the check you want."],
          },
          check: [
            {
              type: "single",
              prompt: "An API without authentication returns \`Access-Control-Allow-Origin: https://app.example.com\` only. An attacker runs a script with curl against it. What does the CORS header do to the attacker's request?",
              options: [
                "Nothing; CORS is enforced by browsers, not by servers or curl",
                "It blocks the request before it reaches the Worker at all",
                "It makes the Worker return 403 to every other origin",
                "It encrypts the response so only the allowed origin can read it",
              ],
              answer: 0,
              feedback: [
                "Correct: non-browser clients ignore CORS. Protection must come from authentication and authorisation.",
                "CORS headers are part of the response; the request has already arrived.",
                "The Worker returns whatever your code returns; CORS headers do not change the status.",
                "CORS has nothing to do with encryption; TLS handles that for every client.",
              ],
              explain: "CORS controls which web pages may read responses in a browser. It is not access control.",
            },
            {
              type: "debug",
              prompt: "This check is meant to allow only the company's own front ends. Click the line that lets other sites through.",
              language: "javascript",
              code: "function isAllowed(origin) {\n  if (!origin || !URL.canParse(origin)) return false;\n  const url = new URL(origin);\n  if (url.protocol !== \"https:\") return false;\n  return url.hostname.endsWith(\"example.com\");\n}",
              answerLine: 5,
              fix: "  return [\"https://app.example.com\", \"https://admin.example.com\"].includes(origin);",
              explain: "endsWith('example.com') also accepts hosts like evilexample.com. Compare the whole origin against an exact allow-list instead. Browsers can also send the word null as the Origin, for example from a sandboxed frame. The canParse check refuses it here, and it should never be on your list.",
            },
          ],
          takeaways: [
            "CORS relaxes the browser's same-origin policy; it never replaces authentication.",
            "Answer preflights from an exact origin allow-list, send Vary: Origin even on refusals, and never pair * with credentials.",
            "A small wrapper can add nosniff, Referrer-Policy, CSP and HSTS headers to every response.",
          ],
          resources: [
            { title: "CORS (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS", note: "How browsers apply CORS and preflights" },
            { title: "OWASP HTTP Headers Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html", note: "Recommended security headers" },
          ],
        },
        {
          id: "logging-and-observability",
          title: "Logging and observability",
          objectives: [
            "Write structured JSON logs from a Worker",
            "Choose between wrangler tail and Workers Logs",
            "Keep personal data and secrets out of logs",
          ],
          body: `When a Worker misbehaves in production, you cannot attach a debugger to an isolate in another country. Logs are how you find out what happened. On Workers, logging is simple to start and easy to get wrong in ways that cost money or leak data.

## console.log, structured

Anything you pass to \`console.log\`, \`console.warn\` or \`console.error\` is captured. Log **objects**, not sentences:

\`\`\`javascript
console.log(JSON.stringify({ event: "hello", path: url.pathname, colo: request.cf?.colo ?? "local" }));
\`\`\`

A line like \`"user 123 failed login"\` can only be found by text search. A structured entry such as \`{"event":"login_failed","userId":123}\` can be filtered and counted by field. The [Workers Logs docs](https://developers.cloudflare.com/workers/observability/logs/workers-logs/) note that logged JSON fields are extracted and indexed automatically, so \`userId\` becomes a filterable field.

A good event usually includes an **event name**, a **request ID**, the **route**, the **status** and a **duration**, plus the minimum extra context needed to act. The lab Worker printed these lines in the \`wrangler dev\` terminal, which is where logs go during local development.

## Two ways to see production logs

**\`wrangler tail\`** streams real-time logs from a deployed Worker to your terminal. As of December 2026, the [real-time logs docs](https://developers.cloudflare.com/workers/observability/logs/real-time-logs/) say it works only for deployed Workers, does not store anything, allows at most 10 viewers per Worker at once, and drops messages under high traffic ("sampling mode"). It is a debugging tool, not a record.

**Workers Logs** stores logs so you can search them later. You enable it in configuration:

\`\`\`json
{
  "observability": { "enabled": true, "head_sampling_rate": 1 }
}
\`\`\`

As of December 2026, the docs say new Workers have it enabled by default, logs are retained for a maximum of 7 days, an individual log entry is truncated beyond 256 KB, and daily ingestion is capped at 0.5 GB on Free and 5 TB on Paid. \`head_sampling_rate\` keeps a fraction of requests, from 0 to 1; 0.01 keeps one request in a hundred, with all of its log lines.

:::note Sampling is a trade-off
At high volume, logging every request costs money and makes searching slower. Sampling 10% of successful requests is often fine. Many teams log every error at full rate by deciding in code what to log rather than relying on one global rate.
:::

For long-term retention or your own analytics stack, Cloudflare also offers Logpush and Tail Workers. Those are beyond this lesson; the important point is that Workers Logs is short-term.

## What never to log

Logs are copied, exported and read by more people than your database. Treat them as semi-public.

- **Secrets and credentials:** \`Authorization\` headers, cookies, API keys, passwords and tokens. A leaked log becomes a leaked credential.
- **Request bodies by default:** they contain whatever users typed, including personal data you did not plan for.
- **Personal data you do not need:** full email addresses, precise locations, IP addresses. Ask whether the log helps you fix a problem. If it does, consider a truncated or hashed form.

:::warning Misconception: "Logs are internal, so it's fine"
Logging full request bodies "for debugging" is one of the most common ways personal data ends up somewhere it should not be. Breach reports regularly involve log files. Log *that* a validation failed and *which field*, not the value.
:::

A redaction helper applied to every log entry turns this from a rule people forget into a default. This short version checks top-level keys only, so a password inside a nested object or an array would still be logged. The exercise closes that gap:

\`\`\`javascript
const SENSITIVE = ["authorization", "cookie", "password", "token", "secret"];

function redact(entry) {
  const out = {};
  for (const [k, v] of Object.entries(entry)) {
    out[k] = SENSITIVE.some((s) => k.toLowerCase().includes(s)) ? "[redacted]" : v;
  }
  return out;
}
\`\`\`

## Errors and correlation

Wrap your router in \`try/catch\`. In the \`catch\` block, log the error message, stack and request ID with \`console.error\`, and return a generic 500 problem response that includes the same request ID. When a user reports "error ID 7f3c...", you can find the exact log line, and the user never saw your stack trace.

## Measuring time

When deployed, \`Date.now()\` and \`performance.now()\` advance only after I/O occurs, such as a \`fetch\`. The [Performance and timers docs](https://developers.cloudflare.com/workers/runtime-apis/performance/) describe this as a mitigation against Spectre-style attacks. Timers still measure the latency of an outgoing call, but a CPU-only loop measures as 0 ms in production. Under \`wrangler dev\` timers advance normally, so do not be surprised when local and deployed numbers differ.`,
          keyTerms: [
            { term: "Structured logging", definition: "Writing log entries as key-value data, such as JSON, so they can be filtered by field." },
            { term: "wrangler tail", definition: "Streams real-time logs from a deployed Worker; nothing is stored." },
            { term: "Head sampling", definition: "Deciding at the start of a request whether to keep its logs, using a fixed rate." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Redact a log entry",
            prompt: `Write \`redact(entry)\` that returns a **new** object (do not modify the input):

- Any key whose lower-cased name contains \`authorization\`, \`cookie\`, \`password\`, \`token\` or \`secret\` gets the value \`"[redacted]"\`.
- A key named exactly \`email\` with a string value keeps only the domain, as \`"***@domain"\` (for example \`"ada@example.com"\` becomes \`"***@example.com"\`).
- Nested plain objects, and plain objects inside arrays, are redacted with the same rules.
- All other values are copied unchanged.`,
            starter: "function redact(entry) {\n  // return a new, redacted object\n}",
            solution:
              "const SENSITIVE = [\"authorization\", \"cookie\", \"password\", \"token\", \"secret\"];\n\nfunction redact(entry) {\n  const out = {};\n  for (const [key, value] of Object.entries(entry)) {\n    const k = key.toLowerCase();\n    if (SENSITIVE.some((s) => k.includes(s))) out[key] = \"[redacted]\";\n    else if (key === \"email\" && typeof value === \"string\") out[key] = \"***@\" + value.split(\"@\").pop();\n    else out[key] = clean(value);\n  }\n  return out;\n}\n\nfunction clean(value) {\n  if (Array.isArray(value)) return value.map(clean);\n  return value && typeof value === \"object\" ? redact(value) : value;\n}",
            tests: [
              { name: "redacts authorization", check: "redact({ Authorization: 'Bearer example-token' }).Authorization === '[redacted]'" },
              { name: "redacts keys containing token", check: "redact({ refreshToken: 'x', status: 200 }).refreshToken === '[redacted]' && redact({ refreshToken: 'x', status: 200 }).status === 200" },
              { name: "masks email to domain", check: "redact({ email: 'ada@example.com' }).email === '***@example.com'" },
              { name: "handles nested objects", check: "(() => { const r = redact({ headers: { cookie: 'sid=1', accept: 'json' } }); return r.headers.cookie === '[redacted]' && r.headers.accept === 'json'; })()" },
              { name: "redacts password and secret", check: "(() => { const r = redact({ userPassword: 'p', client_secret: 's' }); return r.userPassword === '[redacted]' && r.client_secret === '[redacted]'; })()" },
              { name: "copies null and simple values", check: "(() => { const r = redact({ user: null, tags: ['a', 1, null], ok: false }); return r.user === null && JSON.stringify(r.tags) === JSON.stringify(['a', 1, null]) && r.ok === false; })()" },
              { name: "redacts objects inside arrays", check: "(() => { const r = redact({ items: [{ password: 'p', id: 7 }] }); return Array.isArray(r.items) && r.items[0].password === '[redacted]' && r.items[0].id === 7; })()" },
              { name: "does not mutate the input", check: "(() => { const e = { password: 'p', nested: { secret: 's' }, list: [{ token: 't' }] }; redact(e); return e.password === 'p' && e.nested.secret === 's' && e.list[0].token === 't'; })()" },
            ],
            hints: ["Recursion handles nested objects: call redact on any plain-object value.", "typeof null is 'object', so check for null before you recurse. Array.isArray tells arrays apart from objects."],
          },
          check: [
            {
              type: "single",
              prompt: "An on-call engineer needs to see what happened in production two days ago. Which tool can show it, assuming defaults as of December 2026?",
              options: [
                "Workers Logs, which retains logs for up to 7 days",
                "wrangler tail, run with the date of the incident as a flag",
                "The wrangler dev terminal from that day's session",
                "ctx.waitUntil, which stores each request's console",
              ],
              answer: 0,
              feedback: [
                "Correct: Workers Logs stores logs, with a maximum retention of 7 days.",
                "wrangler tail streams live logs only and stores nothing.",
                "wrangler dev shows logs from your local machine, not production.",
                "waitUntil keeps work alive after a response; it has nothing to do with log storage.",
              ],
              explain: "Use tail for live debugging and Workers Logs for searching recent history.",
            },
            {
              type: "multi",
              prompt: "Which of these should a production Worker avoid logging by default? Select all that apply.",
              options: [
                "The full Authorization header of each request",
                "The complete JSON body of every sign-up request",
                "The route, status code and duration of each request",
                "A request ID that is also returned to the client",
              ],
              answers: [0, 1],
              feedback: [
                "Correct: logged credentials can be replayed by anyone who reads the logs.",
                "Correct: bodies contain personal data you did not decide to keep.",
                "These are low-risk, high-value fields for debugging and monitoring.",
                "A request ID ties a user's report to a log entry without exposing anything sensitive.",
              ],
              explain: "Log metadata that helps you act; keep credentials and raw personal data out.",
            },
          ],
          takeaways: [
            "Log JSON objects with an event name, request ID, route, status and duration.",
            "wrangler tail is live and unstored; Workers Logs keeps searchable logs for a limited time.",
            "Redact credentials and personal data by default, and return request IDs instead of stack traces.",
          ],
          resources: [
            { title: "Workers Logs", url: "https://developers.cloudflare.com/workers/observability/logs/workers-logs/", note: "Enabling, sampling and limits" },
            { title: "Real-time logs", url: "https://developers.cloudflare.com/workers/observability/logs/real-time-logs/", note: "wrangler tail and its limits" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "debug",
            prompt: "This Worker adds a header to a proxied response, but it throws \"Can't modify immutable headers\". Click the faulty line.",
            language: "javascript",
            code: "export default {\n  async fetch(request) {\n    const res = await fetch(\"https://origin.example.com\" + new URL(request.url).pathname);\n    res.headers.set(\"X-Content-Type-Options\", \"nosniff\");\n    return res;\n  },\n};",
            answerLine: 4,
            fix: "    const out = new Response(res.body, res); out.headers.set(\"X-Content-Type-Options\", \"nosniff\"); return out;",
            explain: "Responses from fetch have immutable headers. Copy with new Response(res.body, res), then set headers on the copy.",
          },
          {
            type: "scenario",
            scenario: "A Worker returns \`Access-Control-Allow-Origin\` with whichever Origin the request sent, and \`Access-Control-Allow-Credentials: true\`. The API uses cookie sessions.",
            prompt: "What is the risk?",
            options: [
              "Any website can make credentialed calls and read the responses",
              "Browsers reject the response because the origin is never a wildcard",
              "Nothing, because cookies are sent only to the API's own domain",
              "Responses become uncacheable because Allow-Credentials is set",
            ],
            answer: 0,
            feedback: [
              "Correct: reflecting any origin with credentials lets a malicious page read a logged-in user's data.",
              "Reflected origins are specific values, so browsers accept them; that is exactly the danger.",
              "The cookie is sent to the API, but the attacker's page is the one reading the response.",
              "Caching is a separate concern and does not reduce the data exposure.",
            ],
            explain: "Use an exact allow-list. Reflecting the Origin header with credentials effectively allows every site.",
          },
          {
            type: "single",
            prompt: "A JSON body parses correctly, but \`email\` is the number 42. Which response fits best?",
            options: [
              "400, since every validation failure is a Bad Request",
              "415, because the field has the wrong data type in it",
              "422 problem details naming the invalid email field",
              "500, because the handler crashed calling trim on it",
            ],
            answer: 2,
            feedback: [
              "400 fits malformed syntax better; here the syntax is fine and the content is wrong.",
              "415 is about the media type of the whole body, which was correctly JSON.",
              "Correct: the content fails validation, and naming the field lets the client fix it.",
              "A crash means the handler forgot to check the type; the client still deserves a 4xx.",
            ],
            explain: "Check types before calling methods, and report content errors as 422 with field-level detail.",
          },
          {
            type: "multi",
            prompt: "Which statements about CORS are correct? Select all that apply.",
            options: [
              "It is enforced by the server, so curl is blocked as well",
              "Browsers send a preflight OPTIONS request before many POSTs",
              "It stops attackers from sending requests to your API",
              "The wildcard origin works with cookie credentials too",
            ],
            answers: [1],
            feedback: [
              "CORS is enforced by browsers. curl ignores the headers and reads the response.",
              "Correct: JSON POSTs and requests with Authorization trigger a preflight.",
              "Requests still reach your Worker; only browser reads are restricted.",
              "Browsers reject * when credentials are included.",
            ],
            explain: "CORS governs which pages may read responses in a browser; it is not access control.",
          },
          {
            type: "single",
            prompt: "Which log line is most useful and least risky?",
            options: [
              "{\"event\":\"login_failed\",\"requestId\":\"r-91\",\"reason\":\"bad_password\"}",
              "\"Login failed for ada@example.com with password hunter2\"",
              "{\"event\":\"login_failed\",\"headers\":{\"cookie\":\"sid=abc\"}}",
              "\"Something went wrong, please check the server for details\"",
            ],
            answer: 0,
            feedback: [
              "Correct: structured, searchable, correlated by request ID and free of credentials.",
              "This leaks a password and an email address into logs, and it is not structured.",
              "Logging cookies exposes session credentials to anyone who reads the logs.",
              "This gives on-call engineers nothing to search or act on.",
            ],
            explain: "Structured events with a request ID and no secrets are what you want during an incident.",
          },
          {
            type: "fill",
            prompt: "RFC 9457 error responses are served with the media type application/____+json.",
            accept: ["problem"],
            explain: "application/problem+json identifies an RFC 9457 problem details body.",
          },
          {
            type: "single",
            prompt: "What does \`head_sampling_rate: 0.05\` do in a Worker's observability settings?",
            options: [
              "Sends 5% of requests to a slower logging pipeline",
              "Keeps logs for about 5% of requests, each one complete",
              "Keeps 5% of the log lines from every single request",
              "Limits each individual log entry to 5% of 256 KB",
            ],
            answer: 1,
            feedback: [
              "Sampling decides whether to keep a request's logs; there is no separate slow pipeline.",
              "Correct: head sampling picks requests, and all logs in a sampled request are kept.",
              "Sampling is per request, not per line, so you never get half of a request's story.",
              "Entry size is limited separately; the sampling rate controls which requests are logged.",
            ],
            explain: "Head sampling decides at the start of a request whether all of its logs are kept.",
          },
        ],
      },
    },
    {
      id: "edge-storage",
      title: "State and storage at the edge",
      summary: "Use Workers KV, D1, R2 and Durable Objects for what each does best, and choose between them from their consistency guarantees and access patterns.",
      lessons: [
        {
          id: "workers-kv",
          title: "Workers KV: fast reads, eventual consistency",
          objectives: [
            "Read and write KV values with get, put and expirationTtl",
            "Explain what eventual consistency means for KV readers",
            "Identify workloads that suit KV and workloads that do not",
          ],
          body: `**Workers KV** is a global key-value store designed for data that is read far more often than it is written. Values are cached in Cloudflare's data centres close to readers, which makes reads fast everywhere. The price of that speed is **eventual consistency**.

## The API

A KV namespace is a binding on \`env\`. These calls ran in the lab Worker under \`wrangler dev\`:

\`\`\`javascript
// write a string that expires in one hour
await env.CONFIG.put("theme", "dark", { expirationTtl: 3600 });

// read it back; get returns null for a missing key
const value = await env.CONFIG.get("theme"); // "dark"

// store and read JSON
await env.CONFIG.put("flags", JSON.stringify({ beta: true }));
const flags = await env.CONFIG.get("flags", { type: "json" }); // { beta: true }

await env.CONFIG.delete("theme");
\`\`\`

\`get\` returns \`null\` when a key is missing, so always handle that case. The \`type\` option (\`"text"\`, \`"json"\`, \`"arrayBuffer"\` or \`"stream"\`) saves you parsing by hand. \`put\` also accepts \`metadata\`, a small JSON object stored alongside the value.

As of December 2026, the [KV write docs](https://developers.cloudflare.com/kv/api/write-key-value-pairs/) state these limits:

| Limit | Value |
|---|---|
| Minimum \`expirationTtl\` | 60 seconds |
| Writes to the same key | 1 per second (more return 429) |
| Maximum key size | 512 bytes |
| Maximum value size | 25 MiB |
| Maximum metadata size | 1024 bytes as JSON |

## What eventual consistency means here

When you write a key, the write is not instantly visible everywhere. The [How KV works page](https://developers.cloudflare.com/kv/concepts/how-kv-works/) says changes are usually visible immediately in the location where they were made, but not guaranteed, and in other locations they "may take up to 60 seconds or more to be visible". **Missing keys are cached too**, so a key you just created may still read as \`null\` elsewhere for a while.

A concrete consequence: a user in London changes their display name, which writes to KV. A friend in Tokyo loads the profile a few seconds later and sees the old name. That is fine for a display name. It is not fine for a bank balance, an inventory count or a "has this coupon been used?" flag.

:::warning Misconception: "KV is a fast database"
KV has no queries, no transactions and no atomic increment. Two Workers that each read a counter, add one and write it back will lose updates, and the 1-write-per-second limit per key makes hot counters fail outright. For counters, use a Durable Object, or a single atomic \`UPDATE\` in D1. For relational data, use D1.
:::

## Good uses and poor uses

The docs recommend KV for read-heavy, highly cacheable data:

- **Good:** configuration and feature flags, allow-lists and deny-lists, cached API responses, static assets, user preferences, redirect tables.
- **Poor:** anything write-heavy on the same key, anything needing atomic read-modify-write, anything where a reader must see the latest write immediately.

## The cache-aside pattern

KV shines as a cache in front of a slower or more expensive source of truth. The capstone link shortener does exactly this:

\`\`\`javascript
async function resolve(slug, env, ctx) {
  const cached = await env.LINK_CACHE.get(\`link:\${slug}\`);
  if (cached) return { target: cached, source: "kv" };
  const row = await env.DB.prepare(
    "SELECT target FROM links WHERE slug = ?1 AND (expires_at IS NULL OR expires_at > ?2)"
  ).bind(slug, Date.now()).first();
  if (!row) return null;
  ctx.waitUntil(env.LINK_CACHE.put(\`link:\${slug}\`, row.target, { expirationTtl: 300 }));
  return { target: row.target, source: "d1" };
}
\`\`\`

In the verified integration test, the first redirect was served from D1 and the second from KV. The TTL bounds how stale a cached entry can get, and the write happens in \`waitUntil\` so the user does not wait for it. The same bound applies to expiry: a link that expires in one minute can still be served from KV for up to five, so when that matters, cap the TTL at the link's remaining lifetime and skip the cache if less than the 60-second minimum is left. When a link is deleted, the shortener deletes the KV key too, but remember that other locations may keep serving the cached value until it propagates or expires. Design for that: a short TTL is the safety net.

## Pricing, as of December 2026

The [pricing page](https://developers.cloudflare.com/workers/platform/pricing/) lists the KV Free plan at 100,000 reads per day, 1,000 writes per day and 1 GB stored. Writes are the scarce resource, which is one more reason to keep KV for read-mostly data.

## Choosing keys

KV has no secondary indexes. You find values only by key, or by listing keys with a prefix. Design keys around how you read: \`link:<slug>\`, \`user:<id>:prefs\`, \`flags:v3\`. A prefix scheme lets one namespace hold several kinds of data without collisions.`,
          keyTerms: [
            { term: "Eventual consistency", definition: "All readers see a write eventually; for KV, other locations may see old data for 60 seconds or more." },
            { term: "expirationTtl", definition: "Seconds until a KV key expires; the minimum is 60 as of December 2026." },
            { term: "Cache-aside", definition: "Read from a cache first, fall back to the source of truth, then populate the cache." },
          ],
          exercise: {
            type: "classify",
            title: "Is KV the right store?",
            prompt: "Sort each use case by whether Workers KV is a good fit.",
            categories: ["Good fit for KV", "Poor fit for KV"],
            items: [
              { text: "Feature flags read on every request and changed weekly", category: "Good fit for KV" },
              { text: "A redirect table for 2,000 marketing URLs", category: "Good fit for KV" },
              { text: "A cached copy of a slow third-party API response", category: "Good fit for KV" },
              { text: "A live counter of seats left for a concert", category: "Poor fit for KV" },
              { text: "Orders that must be queried by customer and date", category: "Poor fit for KV" },
              { text: "A one-time coupon that must never be redeemed twice", category: "Poor fit for KV" },
            ],
            explain:
              "KV is ideal for read-heavy data that tolerates staleness. Counters and one-time actions need atomic, strongly consistent updates (a Durable Object, or one conditional UPDATE in D1), and queries by several fields need a relational store (D1).",
          },
          check: [
            {
              type: "scenario",
              scenario: "An admin disables a feature flag stored in KV. Thirty seconds later, users in another continent still see the feature.",
              prompt: "What is happening?",
              options: [
                "Expected behaviour: KV changes can take 60 seconds or more to propagate",
                "The write failed silently, because KV only accepts JSON for flags",
                "The admin's Worker is in a different account from the users' one",
                "KV is strongly consistent, so the users must be hitting a stale CDN",
              ],
              answer: 0,
              feedback: [
                "Correct: KV is eventually consistent, and other locations may serve cached values for a while.",
                "KV accepts any string; the write succeeded, it has just not reached every location.",
                "Nothing suggests different accounts; this is ordinary propagation delay.",
                "KV is eventually consistent, not strongly consistent; the delay is KV's own caching.",
              ],
              explain: "Design for propagation delay: KV suits data where a short period of staleness is acceptable.",
            },
            {
              type: "single",
              prompt: "A Worker increments a page-view counter by reading a KV key, adding one and writing it back, on every request. What goes wrong under traffic?",
              options: [
                "Updates are lost and writes beyond 1 per second per key fail",
                "Reads become slow because each value is fetched from origin",
                "The counter is exact but appears in other regions after a minute",
                "Each key is limited to 512 bytes, so the counter overflows",
              ],
              answer: 0,
              feedback: [
                "Correct: read-modify-write races lose increments, and same-key writes are limited to one per second.",
                "KV reads are served from nearby caches; speed is not the problem.",
                "The count will not be exact: concurrent increments overwrite each other.",
                "A number fits easily in 512 bytes; the key size limit is irrelevant here.",
              ],
              explain: "KV has no atomic increment. Counters belong in a Durable Object or D1.",
            },
          ],
          takeaways: [
            "KV is a global, read-optimised key-value store; get returns null for missing keys.",
            "Writes may take 60 seconds or more to appear elsewhere, and same-key writes are limited to 1 per second.",
            "Use KV for configuration, flags and caches; use D1 or Durable Objects for counters and transactional data.",
          ],
          resources: [
            { title: "How KV works", url: "https://developers.cloudflare.com/kv/concepts/how-kv-works/", note: "Consistency and caching" },
            { title: "Write key-value pairs", url: "https://developers.cloudflare.com/kv/api/write-key-value-pairs/", note: "put options and limits" },
          ],
        },
        {
          id: "d1-sql-at-the-edge",
          title: "D1: SQLite at the edge",
          objectives: [
            "Query D1 with prepared statements and bind parameters",
            "Use batch for atomic multi-statement writes",
            "Manage schema changes with Wrangler migrations",
          ],
          body: `**D1** is Cloudflare's serverless SQL database, built on SQLite. If you know SQL from [Databases and SQL](#/course/databases-sql), you already know most of D1. This lesson covers what is specific: the Worker API, batches, migrations and the SQLite dialect.

## Prepared statements and bind

Every query goes through \`prepare\`, with values supplied separately by \`bind\`:

\`\`\`javascript
const user = await env.DB.prepare("SELECT id, email, name, plan FROM users WHERE id = ?")
  .bind(Number(userMatch[1]))
  .first();
\`\`\`

The methods that run a statement differ in what they return. As of December 2026, the [prepared statements docs](https://developers.cloudflare.com/d1/worker-api/prepared-statements/) describe them as:

| Method | Returns |
|---|---|
| \`run()\` | A result object with \`success\`, \`meta\` and a \`results\` array of row objects |
| \`all()\` | The same as \`run()\`; the docs describe them as functionally equivalent |
| \`first()\` | The first row as an object, or \`null\`; \`first("col")\` returns one column's value |
| \`raw()\` | Rows as arrays of values, without metadata |

D1 follows SQLite's parameter rules. \`?1\`, \`?2\` and so on refer to bind arguments by position, which lets you reuse a value. A bare \`?\` also works, though the docs call it discouraged because it is easy to miscount. This course uses it only when there is a single value.

:::warning Misconception: "Template literals are fine if I escape quotes"
Building SQL with a template literal such as \`WHERE email = '\${email}'\` is SQL injection, however carefully you escape. \`bind\` sends values separately from the SQL text, so they are never parsed as SQL. D1 also offers \`db.exec()\`, which runs raw SQL without parameters; the docs say to keep it for maintenance and one-shot tasks such as migrations, never for user input.
:::

## Using the database to enforce rules

The lab Worker's sign-up route inserts and detects duplicates in one statement:

\`\`\`javascript
const row = await env.DB.prepare(
  "INSERT INTO users (email, name) VALUES (?1, ?2) ON CONFLICT(email) DO NOTHING RETURNING id, email, name, plan"
).bind(email, name).first();
if (!row) return problem(409, "Conflict", "That email is already registered.");
\`\`\`

\`ON CONFLICT ... DO NOTHING RETURNING\` returns the new row, or no row when the UNIQUE constraint blocks a duplicate. Both cases were verified under \`wrangler dev\`: the first POST returned 201, the second 409.

## Batches are transactions

D1 does not let you send \`BEGIN\` and \`COMMIT\` from a Worker. Instead, \`batch\` runs several prepared statements in order, inside one SQLite transaction:

\`\`\`javascript
await env.DB.batch([
  env.DB.prepare("INSERT INTO users (email, name) VALUES (?1, ?2)").bind("batch@example.com", "Batch"),
  env.DB.prepare("INSERT INTO users (email, name) VALUES (?1, ?2)").bind("batch@example.com", "Dup"),
]);
\`\`\`

The second insert violates the UNIQUE constraint, so the batch throws, and the lab Worker then counted **zero** rows for that email: the first insert was rolled back too. That matches the [D1 database docs](https://developers.cloudflare.com/d1/worker-api/d1-database/), which say a failed batch leaves none of its changes in place. One subtlety from the same page: an UPDATE that matches no rows is not a failure, so it does not roll the batch back.

## Atomic updates and replicas

A \`SELECT\` that checks a value followed by an \`UPDATE\` is a race: two requests can both pass the check. The [D1 query docs](https://developers.cloudflare.com/d1/best-practices/query-d1/) recommend putting the check and the write in one statement:

\`\`\`javascript
const left = await env.DB.prepare(
  "UPDATE stock SET n = n - 1 WHERE id = ? AND n > 0 RETURNING n"
).bind(itemId).first();
if (left === null) return problem(409, "Conflict", "Sold out, or no such item.");
\`\`\`

By default, every query runs on the database's **primary**. You can also turn on [read replication](https://developers.cloudflare.com/d1/best-practices/read-replication/), which keeps copies nearer to users. A copy can be out of date by any amount, so D1 uses copies only for queries made through a session, \`env.DB.withSession()\`. Within one session you never read a version older than one you have already seen.

## Migrations

Schema changes live in numbered SQL files in a \`migrations/\` folder. Wrangler records which ones have been applied in a \`d1_migrations\` table:

\`\`\`bash
npx wrangler d1 migrations create edge-lab-db add_plan   # creates migrations/0002_add_plan.sql
npx wrangler d1 migrations apply edge-lab-db --local      # applies pending files locally
\`\`\`

\`\`\`sql
-- migrations/0001_create_users.sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL CHECK (length(name) BETWEEN 1 AND 80)
);

-- migrations/0002_add_plan.sql
ALTER TABLE users ADD COLUMN plan TEXT NOT NULL DEFAULT 'free';
\`\`\`

The \`CHECK\` makes the database refuse a bad value even if your validation misses it. Applying migrations locally ran both files and marked them done. Migrations are forward-only scripts, so treat a migration that has reached production as immutable and fix mistakes with a new one. When code and schema change together, deploy the schema change first in a form the old code tolerates, such as a new column with a default.

## SQLite dialect notes

D1 speaks SQLite, which differs from PostgreSQL in ways that bite:

- Types are flexible: a column declared \`INTEGER\` turns the text \`'42'\` into a number, but stores \`'abc'\` as text unless you use a \`STRICT\` table or a \`CHECK\` constraint.
- There is no native boolean or timestamp type. Store booleans as 0/1 and times as ISO text or epoch numbers.
- Foreign keys and \`RETURNING\`, \`ON CONFLICT\`, CTEs and window functions all work.

## Pricing and location, as of December 2026

The [pricing page](https://developers.cloudflare.com/workers/platform/pricing/) lists the D1 Free plan at 5 million rows read per day, 100,000 rows written per day and 5 GB of storage in total. Rows *read* include rows scanned, so a query without a suitable index can use your allowance quickly. A database has a primary location, and Module 4 covers jurisdictions for data residency.`,
          keyTerms: [
            { term: "Prepared statement", definition: "SQL text compiled separately from its parameter values, which are supplied with bind." },
            { term: "db.batch", definition: "Runs several prepared statements in one transaction; if one fails, none take effect." },
            { term: "Migration", definition: "A numbered SQL file that changes the schema, tracked by Wrangler in the d1_migrations table." },
          ],
          exercise: {
            type: "code",
            language: "sql",
            dataset: "shop",
            title: "Insert-or-count with ON CONFLICT",
            prompt: `This runs on **SQLite**, the same engine D1 uses. The \`shop\` dataset is loaded but not needed; the starter creates its own \`links\` table.

Complete the script so that:

1. Inserting \`docs\` a second time (with a different target) is **ignored**, keeping the original target.
2. Inserting \`blog\` when it already exists **increments** its \`clicks\` by 1 instead of failing.
3. The final query returns \`slug\`, \`target\` and \`clicks\` for every link, ordered by \`slug\`.

Use \`ON CONFLICT(slug) DO NOTHING\` and \`ON CONFLICT(slug) DO UPDATE\`. Expected final rows: \`blog | https://blog.example.com/ | 6\` and \`docs | https://developers.cloudflare.com/ | 0\`.`,
            starter:
              "CREATE TABLE links (slug TEXT PRIMARY KEY, target TEXT NOT NULL, clicks INTEGER NOT NULL DEFAULT 0);\nINSERT INTO links (slug, target) VALUES ('docs', 'https://developers.cloudflare.com/');\nINSERT INTO links (slug, target, clicks) VALUES ('blog', 'https://blog.example.com/', 5);\n-- 1. insert docs again with target 'https://example.com/' but keep the original\n-- 2. insert blog again so that its clicks goes from 5 to 6\n-- 3. select slug, target, clicks ordered by slug\n",
            solution:
              "CREATE TABLE links (slug TEXT PRIMARY KEY, target TEXT NOT NULL, clicks INTEGER NOT NULL DEFAULT 0);\nINSERT INTO links (slug, target) VALUES ('docs', 'https://developers.cloudflare.com/');\nINSERT INTO links (slug, target, clicks) VALUES ('blog', 'https://blog.example.com/', 5);\nINSERT INTO links (slug, target) VALUES ('docs', 'https://example.com/') ON CONFLICT(slug) DO NOTHING;\nINSERT INTO links (slug, target, clicks) VALUES ('blog', 'https://blog.example.com/', 1) ON CONFLICT(slug) DO UPDATE SET clicks = clicks + 1;\nSELECT slug, target, clicks FROM links ORDER BY slug;",
            orderMatters: true,
            hints: [
              "In DO UPDATE, the bare column name refers to the existing row's value.",
              "excluded.clicks would refer to the value you tried to insert, which is not what you want here.",
            ],
          },
          check: [
            {
              type: "debug",
              prompt: "This handler looks up a user by email. Click the line with the security bug.",
              language: "javascript",
              code: "async function findUser(env, email) {\n  const clean = email.trim().toLowerCase();\n  const sql = `SELECT id, name FROM users WHERE email = '${clean}'`;\n  return env.DB.prepare(sql).first();\n}",
              answerLine: 3,
              fix: "  const sql = \"SELECT id, name FROM users WHERE email = ?\"; // then run prepare(sql).bind(clean).first()",
              explain: "This line puts input into the SQL text, which allows injection. Use a placeholder here and pass the value with bind when you run the query, so it is never parsed as SQL.",
            },
            {
              type: "single",
              prompt: "A D1 batch contains an INSERT into orders and an UPDATE to stock. The UPDATE fails a CHECK constraint. What is the state afterwards?",
              options: [
                "Neither change is applied, because the batch is one transaction",
                "The INSERT is kept, because it ran before the failing statement",
                "Both changes are applied, and the error is only logged to Workers",
                "The INSERT is retried alone once the batch has been rolled back",
              ],
              answer: 0,
              feedback: [
                "Correct: D1 runs a batch in one SQLite transaction and rolls it all back on failure.",
                "Statements run in order, but the transaction means the earlier INSERT is undone too.",
                "A constraint failure aborts the batch; nothing is committed.",
                "D1 does not retry individual statements; your code decides what to do next.",
              ],
              explain: "Use batch when several writes must succeed or fail together.",
            },
          ],
          takeaways: [
            "Query D1 with prepare and bind; never interpolate input into SQL text.",
            "batch runs statements in one transaction, and a conditional UPDATE checks and writes in one step.",
            "Keep schema changes in forward-only migration files and apply them with Wrangler.",
          ],
          resources: [
            { title: "D1 prepared statements", url: "https://developers.cloudflare.com/d1/worker-api/prepared-statements/", note: "bind, run, first and raw" },
            { title: "D1 migrations", url: "https://developers.cloudflare.com/d1/reference/migrations/", note: "Creating and applying migrations" },
          ],
        },
        {
          id: "r2-object-storage",
          title: "R2: object storage",
          objectives: [
            "Store and serve files with the R2 binding",
            "Return correct headers and 404s for objects",
            "Use ETags to answer conditional requests with 304",
          ],
          body: `Databases are the wrong place for images, PDFs, backups and other large blobs. **R2** is Cloudflare's object storage for them. Objects live in **buckets** under string **keys**, and each object carries its bytes plus HTTP metadata such as content type.

## The binding API

The lab Worker stores and serves files with an \`r2_buckets\` binding named \`FILES\`. This code ran under \`wrangler dev\`:

\`\`\`javascript
// PUT /files/<key>: store the request body as an object
const obj = await env.FILES.put(key, request.body, {
  httpMetadata: { contentType: request.headers.get("content-type") || "application/octet-stream" },
});
return json({ key: obj.key, size: obj.size, etag: obj.httpEtag }, 201);

// GET /files/<key>: stream it back
const object = await env.FILES.get(key);
if (object === null) return problem(404, "Not Found", "No such file.");
const headers = new Headers();
object.writeHttpMetadata(headers);
headers.set("etag", object.httpEtag);
return new Response(object.body, { headers });
\`\`\`

Uploading \`hello r2\` as \`text/plain\` returned a size of 8 and a quoted ETag. Fetching it returned the bytes with \`Content-Type: text/plain\` and the same ETag, and a missing key returned 404.

The key points, from the [R2 Workers API reference](https://developers.cloudflare.com/r2/api/workers/workers-api-reference/):

- \`get\` and \`head\` return \`null\` for a missing key. Always check.
- \`object.body\` is a stream. Passing it straight into \`new Response\` means a large file never sits in memory, which matters with a 128 MB isolate limit.
- \`writeHttpMetadata(headers)\` copies the stored content type and other HTTP metadata onto your response.
- \`httpEtag\` is the ETag already wrapped in quotes, ready to use as a header.
- \`list\` returns keys in lexicographic order, up to 1,000 at a time, and \`delete\` accepts up to 1,000 keys per call.

:::warning Misconception: "Content-Type is worked out automatically"
R2 stores whatever metadata you give it. If you upload without \`httpMetadata.contentType\`, browsers may download an image instead of showing it. Worse, if you trust a client-supplied content type such as \`text/html\` for user uploads and serve it from your main domain, you have created a stored XSS vector. Validate the type against an allow-list, and add \`X-Content-Type-Options: nosniff\`.
:::

## Keys are your namespace

R2 has no folders, only keys, though \`/\` in keys lets list operations filter by prefix. Never use a raw user-supplied filename as the key. Build it yourself, for example \`uploads/<userId>/<random id>.png\`, so users cannot overwrite each other's files or guess other people's keys.

## Conditional requests and ETags

Browsers and CDNs re-validate cached files with conditional requests. If the client already has the version with ETag \`"abc"\`, it sends \`If-None-Match: "abc"\`. When the object has not changed, the right answer is **304 Not Modified** with no body, saving bandwidth for both sides. R2 supports this natively through the \`onlyIf\` option on \`get\` (which accepts a \`Headers\` object), and you can implement the comparison yourself, as the exercise does.

The comparison rules come from [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html#name-if-none-match): \`If-None-Match\` can list several ETags separated by commas, \`*\` matches any existing representation, and a weak ETag prefix \`W/\` is ignored for this comparison.

## Private by default

A bucket bound to a Worker is private: the only way in is through your code. That is what you want for user uploads, because your Worker can check authentication and authorisation before streaming the object. The docs state that buckets are never publicly accessible by default. You can expose one through a custom domain, which suits genuinely public assets; the managed \`r2.dev\` subdomain is rate limited and meant for development only.

## S3 compatibility

R2 also exposes an **S3-compatible API**, so tools and SDKs built for S3 can read and write buckets from outside Workers with their own API credentials. Inside a Worker, the binding is simpler and needs no credentials at all, which is one less secret to manage.

## Pricing, as of December 2026

The [R2 pricing page](https://developers.cloudflare.com/r2/pricing/) lists a monthly free tier for Standard storage of 10 GB-month of storage, 1 million Class A operations (writes and lists) and 10 million Class B operations (reads), and states there are no egress charges for any storage class. Local development with \`wrangler dev\` does not need an R2 subscription at all.

:::warning Account setup
Creating real R2 buckets on your account may require enabling R2 in the dashboard and agreeing to its billing terms. Check the current dashboard and pricing page before deploying. Everything in this course uses a local bucket.
:::`,
          keyTerms: [
            { term: "Object", definition: "A blob of bytes plus metadata, stored in a bucket under a key." },
            { term: "ETag", definition: "An identifier for a specific version of a resource, used for caching and conditional requests." },
            { term: "304 Not Modified", definition: "Response to a conditional request when the client's cached copy is still current; it has no body." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Answer If-None-Match",
            prompt: `Write \`conditionalStatus(objectEtag, ifNoneMatch)\` that decides the status for a GET of an existing object.

- \`objectEtag\` is the object's quoted ETag, such as \`'"abc"'\`.
- \`ifNoneMatch\` is the request header value, or \`null\` if absent.
- Return \`304\` if the header is \`*\`, or if any comma-separated entry (trimmed, with a leading \`W/\` removed) equals the ETag.
- Otherwise return \`200\`.`,
            starter: "function conditionalStatus(objectEtag, ifNoneMatch) {\n  return 200;\n}",
            solution:
              "function conditionalStatus(objectEtag, ifNoneMatch) {\n  if (ifNoneMatch === null || ifNoneMatch === undefined) return 200;\n  if (ifNoneMatch.trim() === \"*\") return 304;\n  const strip = (t) => t.trim().replace(/^W\\//, \"\");\n  const target = strip(objectEtag);\n  return ifNoneMatch.split(\",\").some((t) => strip(t) === target) ? 304 : 200;\n}",
            tests: [
              { name: "no header means 200", check: "conditionalStatus('\"abc\"', null) === 200" },
              { name: "matching tag means 304", check: "conditionalStatus('\"abc\"', '\"abc\"') === 304" },
              { name: "different tag means 200", check: "conditionalStatus('\"abc\"', '\"xyz\"') === 200" },
              { name: "list with a match", check: "conditionalStatus('\"abc\"', '\"x\", \"abc\" , \"y\"') === 304" },
              { name: "weak tag compares equal", check: "conditionalStatus('\"abc\"', 'W/\"abc\"') === 304" },
              { name: "star matches any", check: "conditionalStatus('\"abc\"', '*') === 304" },
            ],
            hints: ["Split on commas, trim each entry and strip a leading W/ before comparing."],
          },
          check: [
            {
              type: "single",
              prompt: "A Worker serves user uploads from R2 with \`return new Response((await env.FILES.get(key)).body)\`. A user requests a key that does not exist. What happens?",
              options: [
                "The Worker throws: get returned null, which has no body",
                "R2 returns an empty object, so the user gets a blank 200",
                "The runtime turns the missing object into a 404 for you",
                "R2 waits until the object is uploaded and then streams it",
              ],
              answer: 0,
              feedback: [
                "Correct: get returns null for a missing key, and reading .body on null throws a TypeError.",
                "There is no empty placeholder object; the API returns null.",
                "Nothing converts null into 404 for you; your code must check.",
                "get resolves immediately; it never waits for a future upload.",
              ],
              explain: "Always check for null from get and head, and return your own 404.",
            },
            {
              type: "scenario",
              scenario: "An app lets users upload avatars. The Worker stores each file under the key \`avatars/\` + the original filename and sets the content type from the upload request.",
              prompt: "Which change fixes the most serious problems?",
              options: [
                "Generate keys per user and allow-list image types",
                "Add a CDN in front of the bucket to cache the files",
                "Switch to the S3-compatible API for all the uploads",
                "Compress every file before writing it to the bucket",
              ],
              answer: 0,
              feedback: [
                "Correct: server-built keys stop overwrites and guessing, and a type allow-list stops HTML or script uploads.",
                "Caching speeds up delivery but does nothing about overwrites or dangerous content types.",
                "The API used for uploads does not change the key or content-type problems.",
                "Compression saves space but leaves both security problems in place.",
              ],
              explain: "Users should never control object keys or served content types directly.",
            },
          ],
          takeaways: [
            "R2 stores large objects in buckets; get and head return null for missing keys.",
            "Stream object bodies, copy stored metadata with writeHttpMetadata and use httpEtag for ETags.",
            "Build keys yourself and allow-list content types for user uploads.",
          ],
          resources: [
            { title: "R2 Workers API reference", url: "https://developers.cloudflare.com/r2/api/workers/workers-api-reference/", note: "Bucket methods and object properties" },
            { title: "R2 pricing", url: "https://developers.cloudflare.com/r2/pricing/", note: "Free tier and operation classes" },
          ],
        },
        {
          id: "durable-objects",
          title: "Durable Objects and choosing a store",
          objectives: [
            "Explain the single-instance, single-threaded model of Durable Objects",
            "Store state with the SQLite storage API and call objects over RPC",
            "Choose between KV, D1, R2 and Durable Objects for a requirement",
          ],
          body: `KV is fast but eventually consistent. D1 gives up-to-date reads from its primary, but it is one database shared by everyone. Some problems need something different: **one authoritative place** for a specific thing, such as a chat room, a document being edited, a user's rate-limit counter or a seat map, that every request can reach and that processes updates one at a time. That is a **Durable Object**.

## The model

The [Durable Objects overview](https://developers.cloudflare.com/durable-objects/concepts/what-are-durable-objects/) describes four properties that matter:

- **Globally unique by name.** \`getByName("room-a")\` always reaches the same object, wherever the request comes from.
- **Single-threaded.** An object handles its events one at a time, cooperatively, like JavaScript in a browser. There are no data races inside one object.
- **Private, strongly consistent, transactional storage.** Each object has its own storage that only it can access.
- **Placed near first use.** An object is created close to where it is first requested, and stays there.

Single-threaded execution is the feature, not a limitation. A read-modify-write that loses updates in KV is safe inside one Durable Object, because no other request runs in the middle of it. That holds while the method only uses the object's own storage. If you \`await\` something else between the read and the write, such as a \`fetch\` to another service, other requests can run during the wait, so finish the read-modify-write before or after the external call.

## A counter, verified

\`\`\`javascript
import { DurableObject } from "cloudflare:workers";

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

// in the Worker's fetch handler:
const stub = env.COUNTER.getByName(doMatch[1]);
const n = await stub.increment(doMatch[1]);
\`\`\`

Under \`wrangler dev\`, two requests to \`/count/room-a\` returned 1 then 2, and \`/count/room-b\` returned 1: separate names are separate objects. Public methods on the class are callable from the Worker through the **stub**, as remote procedure calls (RPC). \`ctx.storage.sql.exec\` is synchronous and returns a cursor; \`.one()\` reads exactly one row.

## Configuration

The class is exported from the Worker and bound on \`env\`:

\`\`\`json
{
  "durable_objects": { "bindings": [{ "name": "COUNTER", "class_name": "Counter" }] },
  "migrations": [{ "tag": "v1", "new_sqlite_classes": ["Counter"] }]
}
\`\`\`

:::note Version-dependent: migrations versus exports
As of December 2026, the [Durable Objects migrations page](https://developers.cloudflare.com/durable-objects/reference/durable-objects-migrations/) describes the \`migrations\` array as the legacy flow and a newer \`exports\` key, such as \`"exports": { "Counter": { "type": "durable-object", "storage": "sqlite" } }\`, as its replacement. Both are supported, but one Worker can use only one. Both forms ran locally with Wrangler 4.174.0. Older tutorials only show \`migrations\`.
:::

## Lifecycle and cost

An object stays in memory while it handles requests and for a few seconds after, then **hibernates**, clearing its in-memory state. Anything that must survive goes in storage. As of December 2026, the [pricing page](https://developers.cloudflare.com/workers/platform/pricing/) says Durable Objects are available on the Free plan only with the SQLite storage backend, and, unlike Workers, active Durable Objects are billed for wall-clock duration while they are not hibernated.

:::warning Misconception: "One Durable Object for the whole app"
A single object processes one event at a time, so routing all traffic through one object creates a bottleneck. Design objects around a natural unit (one per room, per document, per user) so load spreads across many objects.
:::

## Choosing the right store

| Need | Best fit | Why |
|---|---|---|
| Read-heavy config, flags, cached responses | KV | Fast global reads; staleness is acceptable |
| Relational data, queries by several fields | D1 | SQL, indexes, transactions via batch, conditional updates |
| Files, images, backups, large blobs | R2 | Streams large objects; no egress fees |
| Counters, coordination, one-at-a-time updates | Durable Objects | Single-threaded, strongly consistent per object |

Real applications combine them. The capstone uses D1 as the source of truth for links and KV as a read cache, and a production version might add a Durable Object per user for strict rate limiting. Start from the guarantee you need, then pick the product that provides it.`,
          keyTerms: [
            { term: "Durable Object", definition: "A uniquely named, single-threaded object with private, strongly consistent storage." },
            { term: "Stub", definition: "A client-side handle to a Durable Object, used to call its methods over RPC." },
            { term: "Hibernation", definition: "An idle Durable Object is removed from memory; only data in storage survives." },
          ],
          exercise: {
            type: "match",
            title: "Match the requirement to the store",
            prompt: "Match each requirement to the Cloudflare storage product that fits it best.",
            pairs: [
              ["Feature flags read on every request, changed rarely", "Workers KV"],
              ["Orders queried by customer, status and date", "D1"],
              ["User-uploaded videos streamed to viewers", "R2"],
              ["A shared whiteboard where every edit must apply in order", "Durable Objects"],
              ["The live state of a multiplayer match, with every player connected", "Durable Objects"],
            ],
            explain:
              "KV suits read-mostly data, D1 suits relational queries, R2 suits large blobs, and Durable Objects suit anything that needs one authoritative, serialised place for updates.",
          },
          check: [
            {
              type: "single",
              prompt: "Two requests call \`increment()\` on the same Durable Object at the same moment. What guarantees the count is not lost?",
              options: [
                "The object processes its events one at a time, so updates do not interleave",
                "Cloudflare duplicates the object so that each request has its own copy",
                "The Worker must wrap each call in ctx.waitUntil to serialise the calls",
                "SQLite retries the failed write automatically until both calls succeed",
              ],
              answer: 0,
              feedback: [
                "Correct: a Durable Object is single-threaded, so its read-modify-write runs without interference.",
                "There is exactly one instance per name; copies would defeat the purpose.",
                "waitUntil extends a request's lifetime; it does not serialise calls.",
                "There is no failure to retry; the calls simply run one after the other.",
              ],
              explain: "Single-threaded execution per object is what makes Durable Objects safe for coordination.",
            },
            {
              type: "scenario",
              scenario: "A team stores each chat room's recent messages in a class field \`this.messages = []\` inside a Durable Object. After quiet periods, rooms appear empty.",
              prompt: "What should they change?",
              options: [
                "Persist the messages in ctx.storage, which survives hibernation",
                "Move the messages array into module scope in the calling Worker instead",
                "Store each message in KV so all the rooms can share one key",
                "Call getByName more often so that the object never hibernates",
              ],
              answer: 0,
              feedback: [
                "Correct: in-memory state is lost when the object hibernates; storage survives.",
                "Module scope in the Worker is even less durable and is not shared between isolates.",
                "One shared KV key would hit the write limit and lose updates.",
                "You cannot keep an object in memory forever, and you would pay for the duration.",
              ],
              explain: "Treat Durable Object memory as a cache; durable state goes in ctx.storage.",
            },
          ],
          takeaways: [
            "A Durable Object is one named, single-threaded instance with private, strongly consistent storage.",
            "Call public methods through a stub from getByName; persist state with ctx.storage because hibernation clears memory.",
            "Pick storage by guarantee: KV for read-mostly, D1 for relational, R2 for blobs, Durable Objects for coordination.",
          ],
          resources: [
            { title: "What are Durable Objects?", url: "https://developers.cloudflare.com/durable-objects/concepts/what-are-durable-objects/", note: "The model and its guarantees" },
            { title: "Choose a data or storage product", url: "https://developers.cloudflare.com/workers/platform/storage-options/", note: "Cloudflare's own comparison" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A ticketing Worker must make sure no seat is sold twice, even when hundreds of buyers click at once.",
            prompt: "Which design gives the strongest guarantee?",
            options: [
              "Store sold seats in KV and check the key before each write",
              "Cache the seat map in module scope and refresh it each minute",
              "Route each event's seat sales through one Durable Object",
              "Write each sale to R2 with a plain put, keyed by the seat",
            ],
            answer: 2,
            feedback: [
              "KV is eventually consistent; two buyers can both see the seat as free.",
              "Module scope differs per isolate and location, so buyers see different maps.",
              "Correct: one object per event serialises the sales, so a seat can be taken only once.",
              "A plain put overwrites, so the last buyer silently wins. A conditional put could refuse the second sale, but this design has no condition.",
            ],
            explain: "Coordination problems need one authoritative, serialised place for updates.",
          },
          {
            type: "single",
            prompt: "As of December 2026, what does the KV documentation say about writing the same key repeatedly?",
            options: [
              "Writes are limited to 1 per second per key; extra writes get 429",
              "Writes to one key are unlimited, but reads are limited per key instead",
              "Each key can be written 1,000 times a day on every plan offered",
              "Writes to one key are queued and applied strictly in order",
            ],
            answer: 0,
            feedback: [
              "Correct: same-key writes are limited to one per second.",
              "It is the write rate per key that is limited, and reads are KV's strength.",
              "1,000 writes per day is the Free plan's account-wide allowance, not a per-key rule.",
              "KV does not queue writes; excess writes are rejected.",
            ],
            explain: "KV is built for read-heavy data. Hot keys that change often belong elsewhere.",
          },
          {
            type: "debug",
            prompt: "This handler serves files from R2 but crashes for missing files. Click the faulty line.",
            language: "javascript",
            code: "async function serveFile(env, key) {\n  const object = await env.FILES.get(key);\n  const headers = new Headers();\n  object.writeHttpMetadata(headers);\n  headers.set(\"etag\", object.httpEtag);\n  return new Response(object.body, { headers });\n}",
            answerLine: 4,
            fix: "  if (object === null) return new Response(\"Not found\", { status: 404 }); object.writeHttpMetadata(headers);",
            explain: "get returns null for a missing key. Check for null before using the object, and return 404.",
          },
          {
            type: "code",
            prompt: "Complete the D1 call so the email is sent separately from the SQL text.",
            language: "javascript",
            code: "const user = await env.DB.prepare(\"SELECT id FROM users WHERE email = ?\").____(email).first();",
            accept: ["bind"],
            explain: "bind attaches parameter values to a prepared statement, which prevents SQL injection.",
          },
          {
            type: "single",
            prompt: "Which D1 feature makes several writes succeed or fail together?",
            options: [
              "db.exec with BEGIN and COMMIT statements written inside it",
              "Calling run() on each statement inside a try/catch block",
              "Wrapping each separate write in its own ctx.waitUntil call",
              "db.batch, which runs the statements in a single transaction",
            ],
            answer: 3,
            feedback: [
              "The docs say D1 rejects transaction control statements in exec.",
              "Separate run() calls commit independently; a later failure does not undo earlier ones.",
              "waitUntil affects timing, not atomicity.",
              "Correct: a failed batch rolls back every statement in it.",
            ],
            explain: "batch is D1's way to group writes atomically from a Worker.",
          },
          {
            type: "multi",
            prompt: "Which statements about Durable Objects are correct? Select all that apply.",
            options: [
              "An object with a given name is unique across the whole world",
              "In-memory fields survive hibernation, so storage is optional",
              "Each object has private, strongly consistent, transactional storage",
              "One object for all traffic scales best, because it has no locks",
            ],
            answers: [0, 2],
            feedback: [
              "Correct: getByName reaches the same object from anywhere.",
              "Hibernation clears memory; durable state must be in storage.",
              "Correct: this is one of the defining properties.",
              "One object handles events one at a time, so it becomes a bottleneck.",
            ],
            explain: "Design many objects around natural units, and persist state in their storage.",
          },
          {
            type: "short",
            prompt: "A team stores product catalogue data in D1 and wants faster product page loads worldwide. Describe how KV could help, and one risk they must design for.",
            modelAnswer:
              "Use KV as a read-through cache in front of D1: on a request, read the product from KV; on a miss, query D1, return the result and write it to KV with a TTL in ctx.waitUntil. The risk is staleness: KV is eventually consistent, so updated prices or stock may take 60 seconds or more to appear everywhere. Keep TTLs short, delete or overwrite the cache entry on updates, and never use cached values for decisions that need the latest state, such as checkout totals.",
            keyPoints: [
              "Cache-aside: read KV first, fall back to D1, populate KV with a TTL",
              "Write the cache entry without delaying the response, for example with ctx.waitUntil",
              "KV is eventually consistent, so cached data can be stale",
              "Critical decisions such as checkout must read the source of truth",
            ],
          },
        ],
      },
    },
    {
      id: "edge-security",
      title: "Security at the edge",
      summary: "Keep secrets out of code, authenticate requests with verified tokens or cookie sessions, authorise every route, rate-limit abuse and handle personal data and data location deliberately.",
      lessons: [
        {
          id: "secrets-and-environment",
          title: "Secrets and environment configuration",
          objectives: [
            "Distinguish plain variables from secrets",
            "Set secrets for local development and for deployed Workers",
            "Rotate a secret without downtime",
          ],
          body: `Every real Worker needs credentials: a token-signing key, an API key for an email provider, a webhook secret. The general rules for handling them are in [Cybersecurity Fundamentals](#/course/cybersecurity-fundamentals). This lesson applies them to Workers specifically.

## Vars versus secrets

Both arrive on \`env\`, so your code reads them the same way: \`env.APP_ENV\` and \`env.JWT_SECRET\`. The difference is where they live and who can see them.

| | \`vars\` | Secrets |
|---|---|---|
| Defined in | The Wrangler config file, committed to git | \`wrangler secret put\`, the dashboard, or \`.dev.vars\` locally |
| Visible after setting | Yes, in the config and dashboard | No: the [secrets docs](https://developers.cloudflare.com/workers/configuration/secrets/) say values are hidden in Wrangler and the dashboard |
| Use for | Environment names, feature switches, public URLs, allowed origins | Signing keys, API tokens, passwords, webhook secrets |

The docs warn against putting sensitive data in plain variables. A simple test: if this value appeared in a public screenshot of your repository, would you need to rotate it? If yes, it is a secret.

## Secrets in local development

For \`wrangler dev\`, put secrets in a \`.dev.vars\` file next to your config, using dotenv syntax:

\`\`\`bash
# .dev.vars  (never commit this file)
JWT_SECRET=dev-only-change-me
\`\`\`

When the lab Worker started, Wrangler printed "Using secrets defined in .dev.vars" and listed \`env.JWT_SECRET ("(hidden)")\` as a secret binding, and the Worker confirmed the value was present without printing it.

:::note Version-dependent: .dev.vars and .env
As of December 2026, the docs say Wrangler can read local secrets from either \`.dev.vars\` or \`.env\` files, but not both: if \`.dev.vars\` is used, \`.env\` is skipped. Per-environment files exist too (\`.dev.vars.staging\`). Add \`.dev.vars*\` and \`.env*\` to \`.gitignore\` at the start of every project.
:::

Use obviously fake values locally, such as \`dev-only-change-me\`. Never copy a production secret into \`.dev.vars\`. Local files end up in backups, screen shares and laptop thefts.

## Secrets for deployed Workers

\`\`\`bash
npx wrangler secret put JWT_SECRET
\`\`\`

Wrangler prompts for the value, so it never appears in your shell history. Two details from the docs matter in practice:

- \`wrangler secret put\` **creates a new version and deploys it immediately**. It is a deployment, so do it deliberately.
- If you use gradual deployments (Module 5), use \`wrangler versions secret put\`, which creates a version without deploying it, then roll it out with \`wrangler versions deploy\`.

:::warning Misconception: "Secrets are safe once they are in a secret binding"
A secret binding protects the value at rest. Your code can still leak it: by logging \`env\`, returning it in an error, sending it to the wrong host, or embedding it in a response. Treat \`env\` as sensitive and never serialise the whole object.
:::

## Avoid secrets where you can

The safest secret is one you do not need. Inside Workers, bindings replace many credentials entirely: a D1 binding or R2 binding needs no password, because the platform authorises the Worker to use the resource. Reach for an API token only when you call something outside Cloudflare.

## Store hashes, not tokens

When your Worker *checks* a credential, such as an admin API token, it does not need the token itself, only a way to recognise it. The capstone stores a SHA-256 hash of the admin token and compares hashes with the runtime's timing-safe comparison:

\`\`\`javascript
async function sha256Hex(text) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function isAdmin(request, env) {
  const auth = request.headers.get("Authorization") || "";
  if (!auth.startsWith("Bearer ")) return false;
  const presented = new TextEncoder().encode(await sha256Hex(auth.slice(7)));
  const expected = new TextEncoder().encode(env.ADMIN_TOKEN_SHA256);
  return presented.byteLength === expected.byteLength
    && crypto.subtle.timingSafeEqual(presented, expected);
}
\`\`\`

\`crypto.subtle.timingSafeEqual\` is a non-standard Workers extension that compares buffers in constant time; it requires equal lengths, hence the length check first. A leak of the stored hash does not reveal a usable token, provided the token is long and random (a hash of a weak password can be guessed). The integration tests confirmed that requests without the token got 401 and requests with it succeeded.

This Node command makes a random token and its hash:

\`\`\`bash
node -e '
const { randomBytes, createHash } = require("node:crypto");
const token = randomBytes(32).toString("base64url");
console.log("token (give this to the admin):", token);
console.log("ADMIN_TOKEN_SHA256=" + createHash("sha256").update(token).digest("hex"));
'
\`\`\`

Put the last line in \`.dev.vars\` for local work. For a deployed Worker, make a new token and paste its hash when \`wrangler secret put ADMIN_TOKEN_SHA256\` asks for the value. Keep the token itself in a password manager, not in the project.

## Rotation

Plan for rotation before you need it. For a signing key, support two keys during a changeover: sign with the new one, accept both for verification, then remove the old one after every token signed with it has expired. Name secrets so the plan is obvious: \`JWT_KEY_CURRENT\` and \`JWT_KEY_PREVIOUS\`.`,
          keyTerms: [
            { term: "Secret binding", definition: "A Worker binding whose value is hidden once set, used for credentials." },
            { term: ".dev.vars", definition: "A git-ignored dotenv file that supplies secrets to wrangler dev." },
            { term: "Key rotation", definition: "Replacing a credential with a new one, usually with an overlap period where both are accepted." },
          ],
          exercise: {
            type: "classify",
            title: "Var, secret, or neither?",
            prompt: "Decide where each value belongs for a Worker that sends emails and signs session tokens.",
            categories: ["Plain var in the config", "Secret binding", "Neither: use a binding or omit it"],
            items: [
              { text: "APP_ENV set to staging or production", category: "Plain var in the config" },
              { text: "The list of allowed CORS origins", category: "Plain var in the config" },
              { text: "The HMAC key used to sign session tokens", category: "Secret binding" },
              { text: "The email provider's API key", category: "Secret binding" },
              { text: "A password for the Worker's own D1 database", category: "Neither: use a binding or omit it" },
              { text: "A production secret copied into .dev.vars for testing", category: "Neither: use a binding or omit it" },
            ],
            explain:
              "Non-sensitive settings go in vars, credentials go in secrets, and D1 needs no password because the binding itself grants access. Production secrets never belong in local files; use separate development values.",
          },
          check: [
            {
              type: "single",
              prompt: "A developer runs \`wrangler secret put STRIPE_KEY\` on a Worker that uses gradual deployments. What happens, according to the docs?",
              options: [
                "A new version is created and deployed to all traffic straight away",
                "The secret is stored but waits until the next wrangler deploy",
                "The secret only applies to the next gradual deployment step",
                "Wrangler refuses, because secrets are only set in the dashboard",
              ],
              answer: 0,
              feedback: [
                "Correct: secret put deploys immediately. With gradual rollouts, use wrangler versions secret put instead.",
                "That is the behaviour of wrangler versions secret put, not secret put.",
                "secret put bypasses the gradual rollout entirely.",
                "Wrangler can set secrets; that is its documented purpose.",
              ],
              explain: "Setting a secret is a deployment. Choose the command that matches your rollout process.",
            },
            {
              type: "scenario",
              scenario: "A debugging endpoint returns \`JSON.stringify(env)\` so engineers can check configuration. It is protected by a hidden URL.",
              prompt: "What is the main problem?",
              options: [
                "It exposes every secret in env to whoever finds the hidden URL",
                "JSON.stringify is too slow to run inside a Worker request handler",
                "It returns vars only, so the engineers cannot see any secrets",
                "Hidden URLs are blocked by Cloudflare, so the route never works",
              ],
              answer: 0,
              feedback: [
                "Correct: secrets are hidden in the dashboard, not from your own code. Serialising env leaks them.",
                "Speed is not the issue; disclosure is.",
                "Secrets are ordinary strings on env, so they would be included.",
                "Cloudflare does not block paths; and a hidden URL is not access control anyway.",
              ],
              explain: "Never serialise env. Report which bindings exist, not their values, and protect debug routes properly.",
            },
          ],
          takeaways: [
            "vars are visible configuration; secrets are hidden after setting and hold credentials.",
            "Use a git-ignored .dev.vars with fake values locally, and wrangler secret put for deployed Workers.",
            "Prefer bindings over credentials, store hashes of tokens you only need to check, and plan rotation.",
          ],
          resources: [
            { title: "Secrets", url: "https://developers.cloudflare.com/workers/configuration/secrets/", note: "wrangler secret put, .dev.vars and .env" },
            { title: "Web Crypto in Workers", url: "https://developers.cloudflare.com/workers/runtime-apis/web-crypto/", note: "crypto.subtle and timingSafeEqual" },
          ],
        },
        {
          id: "authentication-and-authorisation",
          title: "Authentication and authorisation",
          objectives: [
            "Verify an HS256 JWT with crypto.subtle and check its claims",
            "Configure session cookies with safe attributes",
            "Enforce authorisation per route and distinguish 401 from 403",
          ],
          body: `**Authentication** answers "who is this?"; **authorisation** answers "may they do this?". [Cybersecurity Fundamentals](#/course/cybersecurity-fundamentals) covers the concepts, password storage and session security. This lesson shows how to implement them in a Worker with the Web Crypto API, which Workers expose as \`crypto.subtle\`.

## Verifying a JWT

A **JSON Web Token** ([RFC 7519](https://www.rfc-editor.org/rfc/rfc7519)) has three base64url parts: a header, a payload of **claims** and a signature. Anyone can read the first two; only the signature proves the token came from someone holding the key. Verification therefore has two halves: check the signature, then check the claims.

The first two functions decode the parts, and the third does the check:

\`\`\`javascript
function b64urlToBytes(text) {
  if (!/^[A-Za-z0-9_-]+$/.test(text)) throw new Error("not base64url");
  const binary = atob(text.replaceAll("-", "+").replaceAll("_", "/"));
  return Uint8Array.from(binary, (c) => c.charCodeAt(0));
}

function decodeJsonObject(part) {
  const value = JSON.parse(new TextDecoder().decode(b64urlToBytes(part)));
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    throw new Error("not a JSON object");
  }
  return value;
}

async function verifyJwtHS256(token, secret, nowSeconds) {
  if (!secret) throw new Error("JWT secret is not configured");
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [h, p, sig] = parts;
  let header, claims, signature;
  try {
    header = decodeJsonObject(h);
    claims = decodeJsonObject(p); // readable, but not trusted yet
    signature = b64urlToBytes(sig);
  } catch {
    return null; // malformed token
  }
  if (header.alg !== "HS256") return null; // never let the token pick the algorithm
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["verify"]
  );
  const ok = await crypto.subtle.verify(
    "HMAC", key, signature, new TextEncoder().encode(\`\${h}.\${p}\`)
  );
  if (!ok) return null;
  if (typeof claims.exp !== "number" || claims.exp <= nowSeconds) return null;
  return claims;
}
\`\`\`

Tokens made with Node's \`crypto\` module were sent to an admin route in the Workers runtime. A valid admin token returned 200 and a valid member token returned 403. An expired token, a token signed with the wrong key, a token whose header claimed \`alg: "none"\`, a malformed token and no token at all each returned 401.

Points to notice:

- **Pin the algorithm.** The header is attacker-controlled. Libraries that honoured \`alg: "none"\`, or let an RSA public key be used as an HMAC secret, caused real vulnerabilities. Decide the algorithm in your code.
- **\`crypto.subtle.verify\`** compares the signature in constant time for you. Do not compute an HMAC and compare strings with \`===\`.
- **Treat malformed input as a failed check.** \`atob\` and \`JSON.parse\` throw on garbage. The \`try\`/\`catch\` around the decoding turns that into \`null\`, so the caller answers 401, not 500.
- **Fail loudly on a missing secret.** That is your mistake, not the caller's, so the function throws a clear error and the request becomes a 500 that you will notice.
- **Check claims after the signature.** At minimum \`exp\` (expiry). If your issuer sets them, also check \`iss\` (issuer), \`aud\` (audience) and \`nbf\` (not before), each against values you expect, with a small allowance for clock skew.
- **Verify with a public key** when tokens come from an identity provider. The [Web Crypto docs](https://developers.cloudflare.com/workers/runtime-apis/web-crypto/) list RSASSA-PKCS1-v1_5 and ECDSA (P-256, P-384, P-521) as supported, so RS256 and ES256 tokens work the same way with \`importKey\` in a public-key format.

:::warning Misconception: "Decoding a JWT is verifying it"
\`JSON.parse(atob(payload))\` tells you what the token *says*, not whether it is true. Anyone can create a payload that says \`"role": "admin"\`. Only a verified signature makes the claims trustworthy.
:::

## Cookie sessions

For a browser app on the same site, a session cookie is often simpler than a token held in JavaScript. Set it with these attributes:

\`\`\`javascript
headers.append("Set-Cookie",
  \`sid=\${sessionId}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=3600\`);
\`\`\`

- **HttpOnly:** page scripts cannot read it, so an XSS bug cannot steal it directly.
- **Secure:** sent only over HTTPS.
- **SameSite=Lax:** not sent on most cross-site requests, a strong CSRF defence.
- **Max-Age:** a bounded lifetime.

The session ID should be long and random (\`crypto.randomUUID()\` produces 122 random bits) and map to server-side state, for example in D1 or a Durable Object, so you can revoke it. Note that by default the Cache API does not store responses that set cookies, which helps protect you from caching one user's session for another.

## Authorisation on every route

Authentication once at the top of the router is not enough. Every handler must check that **this** user may act on **this** resource:

\`\`\`javascript
if (!claims) {
  return problem(401, "Unauthorized", "Missing or invalid token.", { "WWW-Authenticate": "Bearer" });
}
if (claims.role !== "admin") return problem(403, "Forbidden", "Admin role required.");
\`\`\`

**401** means "I do not know who you are" (missing or invalid credentials). [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.2) requires a 401 to carry a \`WWW-Authenticate\` header naming the scheme to use, here \`Bearer\`. **403** means "I know who you are, and the answer is no". For per-object checks, such as "can user 42 read order 1001?", compare the resource's owner with \`claims.sub\` in the query itself: \`WHERE id = ?1 AND owner_id = ?2\`. Missing per-object checks (broken object-level authorisation) top the [OWASP API Security Top 10 (2023)](https://api-security.owasp.org/editions/2023/en/0x11-t10).

## Libraries and providers

Hand-written verification is useful for understanding and for small, controlled cases such as service-to-service HS256 tokens. For user login, prefer an established identity provider and a maintained JWT library that runs on Workers, and keep the same checks: pinned algorithms, validated claims and authorisation on every route.`,
          keyTerms: [
            { term: "Claim", definition: "A statement in a JWT payload, such as sub (subject), exp (expiry), iss (issuer) or aud (audience)." },
            { term: "Algorithm pinning", definition: "Deciding the accepted signature algorithm in code instead of trusting the token header." },
            { term: "401 versus 403", definition: "401: not authenticated. 403: authenticated but not permitted." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Check JWT claims",
            prompt: `Signature verification needs \`crypto.subtle\`, which the in-app runner does not have, so this exercise covers the second half. Write \`checkClaims(claims, opts)\` for a payload that has **already** passed signature verification.

\`opts\` is \`{ now, issuer, audience, requiredRole, skew }\` with times in seconds. Return:

- \`{ ok: false, status: 401, reason: "expired" }\` if \`exp\` is missing, not a number, or \`exp + skew <= now\`
- \`{ ok: false, status: 401, reason: "not_yet_valid" }\` if \`nbf\` is a number and \`nbf - skew > now\`
- \`{ ok: false, status: 401, reason: "bad_issuer" }\` if \`iss !== issuer\`
- \`{ ok: false, status: 401, reason: "bad_audience" }\` if \`aud\` is neither equal to \`audience\` nor an array containing it
- \`{ ok: false, status: 403, reason: "forbidden" }\` if \`requiredRole\` is set and \`claims.role !== requiredRole\`
- otherwise \`{ ok: true, status: 200, sub: claims.sub }\`

Check in that order.`,
            starter: "function checkClaims(claims, opts) {\n  return { ok: true, status: 200, sub: claims.sub };\n}",
            solution:
              "function checkClaims(claims, opts) {\n  const { now, issuer, audience, requiredRole, skew = 0 } = opts;\n  const fail = (status, reason) => ({ ok: false, status, reason });\n  if (typeof claims.exp !== \"number\" || claims.exp + skew <= now) return fail(401, \"expired\");\n  if (typeof claims.nbf === \"number\" && claims.nbf - skew > now) return fail(401, \"not_yet_valid\");\n  if (claims.iss !== issuer) return fail(401, \"bad_issuer\");\n  const aud = claims.aud;\n  if (!(aud === audience || (Array.isArray(aud) && aud.includes(audience)))) return fail(401, \"bad_audience\");\n  if (requiredRole && claims.role !== requiredRole) return fail(403, \"forbidden\");\n  return { ok: true, status: 200, sub: claims.sub };\n}",
            tests: [
              { name: "valid admin token", check: "(() => { const r = checkClaims({ sub: 'u1', exp: 2000, iss: 'auth.example', aud: 'api', role: 'admin' }, { now: 1000, issuer: 'auth.example', audience: 'api', requiredRole: 'admin', skew: 30 }); return r.ok && r.status === 200 && r.sub === 'u1'; })()" },
              { name: "expired", check: "checkClaims({ exp: 900, iss: 'auth.example', aud: 'api' }, { now: 1000, issuer: 'auth.example', audience: 'api', skew: 30 }).reason === 'expired'" },
              { name: "missing exp is rejected", check: "checkClaims({ iss: 'auth.example', aud: 'api' }, { now: 1000, issuer: 'auth.example', audience: 'api', skew: 0 }).reason === 'expired'" },
              { name: "skew allows a just-expired token", check: "checkClaims({ exp: 990, iss: 'auth.example', aud: 'api' }, { now: 1000, issuer: 'auth.example', audience: 'api', skew: 30 }).ok === true" },
              { name: "not yet valid", check: "checkClaims({ exp: 5000, nbf: 2000, iss: 'auth.example', aud: 'api' }, { now: 1000, issuer: 'auth.example', audience: 'api', skew: 30 }).reason === 'not_yet_valid'" },
              { name: "wrong issuer", check: "checkClaims({ exp: 5000, iss: 'evil.example', aud: 'api' }, { now: 1000, issuer: 'auth.example', audience: 'api', skew: 0 }).reason === 'bad_issuer'" },
              { name: "identity failures use status 401", check: "[{ exp: 900, iss: 'auth.example', aud: 'api' }, { exp: 5000, nbf: 2000, iss: 'auth.example', aud: 'api' }, { exp: 5000, iss: 'evil.example', aud: 'api' }, { exp: 5000, iss: 'auth.example', aud: 'web' }].every((c) => { const r = checkClaims(c, { now: 1000, issuer: 'auth.example', audience: 'api', skew: 30 }); return r.ok === false && r.status === 401; })" },
              { name: "checks run in the stated order", check: "(() => { const o = { now: 1000, issuer: 'auth.example', audience: 'api', requiredRole: 'admin', skew: 0 }; const c = { exp: 900, nbf: 2000, iss: 'evil.example', aud: 'web', role: 'member' }; const out = []; for (const fix of [{}, { exp: 5000 }, { nbf: 500 }, { iss: 'auth.example' }, { aud: 'api' }]) { Object.assign(c, fix); const r = checkClaims({ ...c }, o); out.push(r.status + ' ' + r.reason); } return out.join() === '401 expired,401 not_yet_valid,401 bad_issuer,401 bad_audience,403 forbidden'; })()" },
              { name: "exp must be a number", check: "checkClaims({ exp: '5000', iss: 'auth.example', aud: 'api' }, { now: 1000, issuer: 'auth.example', audience: 'api', skew: 0 }).reason === 'expired'" },
              { name: "expired at the exact second", check: "checkClaims({ exp: 1000, iss: 'auth.example', aud: 'api' }, { now: 1000, issuer: 'auth.example', audience: 'api', skew: 0 }).reason === 'expired'" },
              { name: "skew applies to nbf", check: "checkClaims({ exp: 5000, nbf: 1020, iss: 'auth.example', aud: 'api' }, { now: 1000, issuer: 'auth.example', audience: 'api', skew: 30 }).ok === true" },
              { name: "audience must match exactly", check: "['my-api-other', ['my-api-other']].every((aud) => checkClaims({ exp: 5000, iss: 'auth.example', aud }, { now: 1000, issuer: 'auth.example', audience: 'api', skew: 0 }).reason === 'bad_audience')" },
              { name: "audience array", check: "checkClaims({ exp: 5000, iss: 'auth.example', aud: ['web', 'api'] }, { now: 1000, issuer: 'auth.example', audience: 'api', skew: 0 }).ok === true" },
              { name: "wrong audience", check: "checkClaims({ exp: 5000, iss: 'auth.example', aud: 'web' }, { now: 1000, issuer: 'auth.example', audience: 'api', skew: 0 }).reason === 'bad_audience'" },
              { name: "member gets 403", check: "(() => { const r = checkClaims({ exp: 5000, iss: 'auth.example', aud: 'api', role: 'member' }, { now: 1000, issuer: 'auth.example', audience: 'api', requiredRole: 'admin', skew: 0 }); return r.status === 403 && r.reason === 'forbidden'; })()" },
            ],
            hints: ["Write a small fail(status, reason) helper and return early from each check."],
          },
          check: [
            {
              type: "debug",
              prompt: "This verifier accepts forged tokens. Click the line that causes it.",
              language: "javascript",
              code: "async function verify(token, key) {\n  const [h, p, sig] = token.split(\".\");\n  const header = JSON.parse(decode(h));\n  if (header.alg === \"none\") return JSON.parse(decode(p));\n  const ok = await crypto.subtle.verify(\"HMAC\", key, toBytes(sig), encode(h + \".\" + p));\n  return ok ? JSON.parse(decode(p)) : null;\n}",
              answerLine: 4,
              fix: "  if (header.alg !== \"HS256\") return null;",
              explain: "The header is controlled by whoever made the token. Accepting alg none returns unsigned claims. Pin the algorithm and reject anything else.",
            },
            {
              type: "single",
              prompt: "A user with a valid token for account 42 requests \`GET /api/invoices/9001\`, which belongs to account 77. What should the Worker do?",
              options: [
                "Refuse, because the invoice owner does not match the token's subject",
                "Return it, because the token is valid and has not yet expired",
                "Return 401, because the user is not authenticated for this route",
                "Return it but log a warning, since the token itself was signed correctly",
              ],
              answer: 0,
              feedback: [
                "Correct: authorisation must check this user against this object, typically with 403 or 404.",
                "A valid token proves identity, not permission for every object.",
                "The user is authenticated; 401 would wrongly suggest logging in again.",
                "Logging does not prevent the data leak.",
              ],
              explain: "Object-level authorisation compares the resource's owner with the authenticated subject on every request.",
            },
          ],
          takeaways: [
            "Verify the signature with crypto.subtle, pin the algorithm, then check exp, nbf, iss and aud.",
            "Session cookies should be HttpOnly, Secure, SameSite and short-lived, backed by revocable server state.",
            "Authorise every route and every object; 401 means unauthenticated and 403 means not permitted.",
          ],
          resources: [
            { title: "RFC 7519: JSON Web Token", url: "https://www.rfc-editor.org/rfc/rfc7519", note: "Token structure and registered claims" },
            { title: "OWASP API Security Top 10 (2023)", url: "https://api-security.owasp.org/editions/2023/en/0x11-t10", note: "Broken object-level authorisation and related risks" },
          ],
        },
        {
          id: "rate-limiting-and-abuse",
          title: "Rate limiting and abuse protection",
          objectives: [
            "Use the Workers rate limiting binding and explain its accuracy",
            "Choose good rate-limit keys",
            "Implement a token bucket and know when to use a Durable Object instead",
          ],
          body: `Any endpoint that does real work can be abused: login forms by credential stuffing, sign-up forms by bots, expensive search endpoints by scrapers, and every paid API call by someone running up your bill. **Rate limiting** caps how often a client may act within a time window and returns **429 Too Many Requests** ([RFC 6585](https://www.rfc-editor.org/rfc/rfc6585)) when they exceed it.

## The rate limiting binding

Workers offer a built-in rate limiting binding. This configuration declares two limits, a loose one for a whole route and a tight one for each client:

\`\`\`json
{
  "ratelimits": [
    { "name": "ROUTE_LIMITER", "namespace_id": "1000", "simple": { "limit": 100, "period": 60 } },
    { "name": "CLIENT_LIMITER", "namespace_id": "1001", "simple": { "limit": 3, "period": 60 } }
  ]
}
\`\`\`

\`\`\`javascript
async function findClient(request, env) {
  const auth = request.headers.get("Authorization") || "";
  if (!auth.startsWith("Bearer ")) return null;
  return env.DB.prepare("SELECT id FROM clients WHERE key_hash = ?")
    .bind(await sha256Hex(auth.slice(7))) // the helper from the secrets lesson
    .first();
}

async function checkLimits(request, env) {
  const tooMany = () => problem(429, "Too Many Requests", "Slow down.", { "Retry-After": "60" });
  const route = await env.ROUTE_LIMITER.limit({ key: "route:/api/reports" });
  if (!route.success) return tooMany();
  const client = await findClient(request, env);
  if (!client) return problem(401, "Unauthorized", "Unknown API key.", { "WWW-Authenticate": "Bearer" });
  const { success } = await env.CLIENT_LIMITER.limit({ key: \`client:\${client.id}\` });
  return success ? null : tooMany(); // null means carry on
}
\`\`\`

In the Workers runtime, five requests with one valid key returned 200, 200, 200, 429, 429. A second client's key still returned 200, because each client has its own counter, and made-up keys returned 401.

The order matters. The route cap costs almost nothing and protects the key lookup, but one noisy caller can use it up for everybody, so set it well above normal traffic. The tight limit uses the ID you found, never the raw header.

:::warning Never count by a value the caller can change freely
If the key were an unchecked \`X-Api-Key\` header, a caller could send a new value each time and get a new allowance each time. Check the credential first, then count by the identity it proves.
:::

As of December 2026, the [rate limit binding docs](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/) say:

- \`period\` must be 10 or 60 seconds, and Wrangler 4.36.0 or later is required.
- Limits are counted **per Cloudflare location**. Each data centre keeps its own count, so a global client could exceed the limit in total.
- Counts are **eventually consistent** and the limits are **approximate**: some requests over the limit may get through.
- For one strict, global limit, the docs recommend Durable Objects instead.

:::warning Plan availability
The rate limiting binding is simulated locally by \`wrangler dev\`, which is all this course needs. The docs page does not state which plans include it for deployed Workers, so check the current documentation and pricing before relying on it in production.
:::

## Choosing the key

The key decides **who** shares a counter. The docs recommend keys that identify a user or class of user (an API key, user ID, tenant ID or route) and advise against IP addresses, because many people can share one IP: a whole office, a university or a mobile carrier's NAT. Blocking by IP can lock out hundreds of innocent users while an attacker with many IPs walks around it.

Good keys combine identity and action: \`login:<email>\` slows down guessing one account's password from many places; \`api:<apiKeyId>\` limits a customer's integration; \`signup:<route>\` caps total sign-ups during an attack. Before login there is no proven identity, so the login key protects the targeted account rather than limiting the caller. Pair it with a route cap, because each new email gets a new counter. It also has a cost: anyone who knows the address can use up that counter and keep the real owner out, so keep the window short and offer another way in, such as a passkey or an emailed link. Hash or truncate keys that contain personal data, since counters are infrastructure, not a user database.

:::warning Misconception: "Rate limiting stops attackers"
It slows them down and caps cost. A credential-stuffing attack spread over thousands of IPs and accounts may stay under every per-key limit. Combine limits with strong authentication, breached-password checks and monitoring, as described in [Cybersecurity Fundamentals](#/course/cybersecurity-fundamentals).
:::

## How a token bucket works

When you need your own limiter, for example inside a Durable Object for a strict per-user limit, the **token bucket** is the usual algorithm. Each client has a bucket with a maximum number of tokens (the burst size). Tokens refill at a steady rate. Each request takes one token; if the bucket is empty, the request is refused.

\`\`\`javascript
function take(bucket, now, capacity, refillPerSecond) {
  const updatedAt = Math.max(now, bucket.updatedAt); // never move backwards
  const elapsed = (updatedAt - bucket.updatedAt) / 1000;
  const tokens = Math.min(capacity, bucket.tokens + elapsed * refillPerSecond);
  if (tokens < 1) return { allowed: false, bucket: { tokens, updatedAt } };
  return { allowed: true, bucket: { tokens: tokens - 1, updatedAt } };
}
\`\`\`

The function takes \`now\` as a parameter instead of calling \`Date.now()\`. That makes it deterministic and easy to test, and it is how the exercise is written. \`updatedAt\` must move forward on every call, and never back. Otherwise the same stretch of time is credited twice, and the limit leaks. A token bucket allows short bursts up to \`capacity\` while enforcing the long-term average, which matches real usage better than a fixed window that resets abruptly on the minute.

## Where the state lives

The algorithm is only as strict as its storage:

| Storage | Strictness | Notes |
|---|---|---|
| Module-scope Map | None | Per isolate, lost on eviction |
| Rate limiting binding | Approximate, per location | Simple and fast |
| KV | Poor | Eventually consistent; 1 write per second per key |
| Durable Object per key | Strict, global | One object serialises every check for that key |

## Responding well

Return 429 with a problem body, and add a \`Retry-After\` header with the number of seconds until the client can try again. Well-behaved clients back off; badly behaved ones at least do not get your expensive work done for free. Apply the limit **before** the expensive part: before hashing a password, running a heavy query or calling a paid API. The key lookup above is one indexed read, and the route cap stands in front of it.`,
          keyTerms: [
            { term: "429 Too Many Requests", definition: "Status for a client that has sent too many requests in a given time; often sent with Retry-After." },
            { term: "Token bucket", definition: "A rate-limiting algorithm where tokens refill at a steady rate and each request consumes one." },
            { term: "Rate-limit key", definition: "The value that decides which requests share a counter, such as a user ID or API key." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "A token bucket with an explicit clock",
            prompt: `Write \`take(bucket, now, capacity, refillPerSecond)\`.

- \`bucket\` is \`{ tokens, updatedAt }\` (\`updatedAt\` in milliseconds), or \`null\` for a new client, which starts full (\`tokens = capacity\`) at time \`now\`.
- Refill by \`elapsedSeconds * refillPerSecond\`, never above \`capacity\`. Treat a \`now\` earlier than \`updatedAt\` as zero elapsed time.
- If at least 1 token is available, take one and return \`{ allowed: true, retryAfter: 0, bucket }\`.
- Otherwise return \`{ allowed: false, retryAfter, bucket }\` where \`retryAfter\` is the whole number of seconds (rounded up) of refilling needed to reach 1 token.
- The returned \`bucket\` has the new \`tokens\`, and \`updatedAt\` set to \`now\` or the previous \`updatedAt\`, whichever is later. Do not modify the input object.`,
            starter: "function take(bucket, now, capacity, refillPerSecond) {\n  return { allowed: true, retryAfter: 0, bucket };\n}",
            solution:
              "function take(bucket, now, capacity, refillPerSecond) {\n  const start = bucket || { tokens: capacity, updatedAt: now };\n  const updatedAt = Math.max(now, start.updatedAt);\n  const elapsed = (updatedAt - start.updatedAt) / 1000;\n  const tokens = Math.min(capacity, start.tokens + elapsed * refillPerSecond);\n  if (tokens >= 1) {\n    return { allowed: true, retryAfter: 0, bucket: { tokens: tokens - 1, updatedAt } };\n  }\n  const retryAfter = Math.ceil((1 - tokens) / refillPerSecond);\n  return { allowed: false, retryAfter, bucket: { tokens, updatedAt } };\n}",
            tests: [
              { name: "new client starts full", check: "(() => { const r = take(null, 0, 3, 1); return r.allowed && r.bucket.tokens === 2; })()" },
              { name: "burst then refuse", check: "(() => { let b = null; const out = []; for (let i = 0; i < 4; i++) { const r = take(b, 0, 3, 1); out.push(r.allowed); b = r.bucket; } return JSON.stringify(out) === JSON.stringify([true, true, true, false]); })()" },
              { name: "retryAfter rounds up", check: "take({ tokens: 0, updatedAt: 0 }, 0, 3, 0.5).retryAfter === 2" },
              { name: "refills over time", check: "take({ tokens: 0, updatedAt: 0 }, 1500, 3, 1).allowed === true" },
              { name: "never exceeds capacity", check: "take({ tokens: 3, updatedAt: 0 }, 60000, 3, 1).bucket.tokens === 2" },
              { name: "clock going backwards adds nothing", check: "take({ tokens: 0, updatedAt: 5000 }, 1000, 3, 1).allowed === false" },
              { name: "moves updatedAt forward", check: "take({ tokens: 0, updatedAt: 0 }, 1500, 3, 1).bucket.updatedAt === 1500 && take({ tokens: 0, updatedAt: 0 }, 500, 3, 1).bucket.updatedAt === 500" },
              { name: "elapsed time is credited only once", check: "(() => { let b = { tokens: 3, updatedAt: 0 }; const out = []; for (const t of [10000, 10000, 10000, 10001]) { const r = take(b, t, 3, 1); out.push(r.allowed); b = r.bucket; } return JSON.stringify(out) === JSON.stringify([true, true, true, false]); })()" },
              { name: "a clock that steps back and returns adds nothing", check: "(() => { const first = take({ tokens: 0, updatedAt: 5000 }, 1000, 3, 1); return first.allowed === false && take(first.bucket, 5000, 3, 1).allowed === false; })()" },
              { name: "retryAfter is 0 when allowed", check: "take({ tokens: 2, updatedAt: 0 }, 0, 3, 1).retryAfter === 0" },
              { name: "does not mutate input", check: "(() => { const b = { tokens: 2, updatedAt: 0 }; take(b, 0, 3, 1); return b.tokens === 2; })()" },
            ],
            hints: [
              "Compute the refilled token count first, then decide.",
              "Tokens needed is 1 - tokens; divide by the refill rate and round up for retryAfter.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A login endpoint rate-limits by client IP address. Which problem does the rate limiting documentation warn about?",
              options: [
                "Many users can share one IP, so you may block more people than intended",
                "IP addresses are hidden from Workers, so the key is always the same value",
                "IP-based keys make the binding strongly consistent and much slower",
                "The binding only accepts numeric keys, and IPs contain full stops",
              ],
              answer: 0,
              feedback: [
                "Correct: offices, campuses and carrier NAT put many people behind one address.",
                "Workers can read the client IP; the problem is that it is a poor identity.",
                "The key does not change the binding's consistency model.",
                "Keys are strings; the docs' own example uses a URL path.",
              ],
              explain: "Prefer keys that identify a user, API key, tenant or route.",
            },
            {
              type: "scenario",
              scenario: "A payment API must allow at most 100 refund calls per merchant per minute, worldwide, with no exceptions.",
              prompt: "Which implementation fits the requirement?",
              options: [
                "The rate limiting binding keyed by merchant ID, period 60",
                "A Durable Object per merchant that runs a token bucket",
                "A KV counter per merchant, incremented on every refund call",
                "A module-scope Map in the Worker, keyed by merchant ID",
              ],
              answer: 1,
              feedback: [
                "The binding counts per location and is approximate, so it cannot guarantee a strict global cap.",
                "Correct: one object per merchant serialises every check, giving a strict, global limit.",
                "KV is eventually consistent and limits writes per key, so counts are lost.",
                "Module state is per isolate and disappears on eviction.",
              ],
              explain: "Strict global limits need one authoritative counter per key, which is what a Durable Object provides.",
            },
          ],
          takeaways: [
            "The rate limiting binding is simple and fast, but per-location and approximate.",
            "Key limits by a verified user, client or tenant, or by route, not by IP or an unchecked header.",
            "For strict global limits, run a token bucket in a Durable Object per key.",
          ],
          resources: [
            { title: "Rate limiting binding", url: "https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/", note: "Configuration, keys and accuracy" },
            { title: "RFC 6585: Additional HTTP Status Codes", url: "https://www.rfc-editor.org/rfc/rfc6585", note: "Defines 429 Too Many Requests" },
          ],
        },
        {
          id: "privacy-and-data-locality",
          title: "Privacy and data locality",
          objectives: [
            "Identify personal data a Worker receives and decide what to keep",
            "Use jurisdictions for D1, R2 and Durable Objects",
            "Explain the difference between a location hint and a jurisdiction",
          ],
          body: `A Worker sees a lot about the people who use it, often more than the developer realises. Privacy at the edge means deciding deliberately what you collect, what you keep, and where it is stored.

## What a Worker receives

Every request carries the client's IP address, user agent and other headers, plus whatever the body contains. On Cloudflare, \`request.cf\` adds more. The [Request docs](https://developers.cloudflare.com/workers/runtime-apis/request/) list properties including \`country\`, \`city\`, \`region\`, \`postalCode\`, \`latitude\`, \`longitude\`, \`timezone\`, \`asn\` and \`isEUCountry\`.

That data is useful: choosing a language, routing EU users to EU storage, spotting abuse. It is also **personal data** in many legal frameworks, especially in combination. An IP address plus a city plus a precise timestamp can identify a person.

:::warning Misconception: "We only log technical data, not personal data"
IP addresses, approximate locations and device details are personal data under laws such as the EU's GDPR. "Technical" logs are still subject to purpose limits, retention limits and access requests. This course is not legal advice: involve whoever is responsible for privacy in your organisation.
:::

## Data minimisation in practice

Apply the principle from [Cybersecurity Fundamentals](#/course/cybersecurity-fundamentals): data you never collect cannot leak.

- **Use, don't store.** Read \`request.cf.country\` to pick a currency, then discard it. Storing it adds risk and no value.
- **Coarsen.** If analytics need location, store the country, not the city and coordinates. If you need time, store the hour, not the millisecond.
- **Pseudonymise.** Where you need to count unique visitors, store a keyed hash (an HMAC with a secret that you rotate) rather than raw IPs. Note that a plain hash of an IP is easy to reverse, because the input space is small.
- **Expire.** Use KV's \`expirationTtl\`, D1 clean-up jobs (cron, Module 5) and short log retention so data does not live forever by default.
- **Redact logs** as in the observability lesson; logs are the most common accidental store of personal data.

## Where your code runs versus where your data lives

Worker code runs in whichever data centre receives the request, which can be anywhere in the world. Data at rest is different: storage products let you constrain where it is stored. Two tools exist, and they are not interchangeable.

**Location hints** are a performance setting. They suggest where a D1 database's primary or a Durable Object should be created. The docs for D1, R2 and Durable Objects all say hints are best effort, not a guarantee.

**Jurisdictions** are a compliance setting. As of December 2026, the data location pages for [D1](https://developers.cloudflare.com/d1/configuration/data-location/), [R2](https://developers.cloudflare.com/r2/reference/data-location/) and [Durable Objects](https://developers.cloudflare.com/durable-objects/reference/data-location/) list \`eu\`, \`us\` and \`fedramp\` jurisdictions, which guarantee where data is stored (and, for Durable Objects, where they run).

\`\`\`bash
# D1: set at creation time; it cannot be changed later
npx wrangler d1 create customer-db --jurisdiction=eu

# R2: likewise fixed at creation
npx wrangler r2 bucket create customer-files --jurisdiction=eu
\`\`\`

\`\`\`javascript
// Durable Objects: create IDs from a jurisdiction-restricted namespace
const euNamespace = env.MY_DURABLE_OBJECT.jurisdiction("eu");
const id = euNamespace.newUniqueId();
\`\`\`

A few consequences from the same pages: a D1 jurisdiction can only be set when the database is created, and its read replicas stay inside it; an R2 bucket's jurisdiction cannot be changed once set; a jurisdiction-restricted Durable Object can still be called by Workers running anywhere. FedRAMP access for R2 is arranged with Cloudflare's Enterprise team, according to the R2 page.

:::warning Paid and contractual features
Jurisdiction options and their availability on each plan change over time. Check the current data location pages and your contract before promising data residency to a customer. The jurisdiction commands above were **not executed** for this course, because they create real resources on an account.
:::

## Designing for residency

Choose jurisdictions at design time, because they cannot be added later. A common pattern partitions by region: EU customers' records in an \`eu\` D1 database and R2 bucket, everyone else in an unrestricted one, with the Worker choosing the binding from the customer's account record, never from \`request.cf\`, because a traveller's location is not their legal residency.

## Transparency

Finally, tell users what you collect and why. A privacy notice that matches what your Worker actually logs and stores is part of the system, and reviewing it whenever you add a field is a habit worth building.`,
          keyTerms: [
            { term: "Data minimisation", definition: "Collecting and keeping only the personal data needed for a stated purpose." },
            { term: "Jurisdiction", definition: "A storage setting that guarantees data stays within a region such as the EU; usually fixed at creation." },
            { term: "Location hint", definition: "A best-effort suggestion for where a database or Durable Object should be placed, for performance." },
          ],
          exercise: {
            type: "reflect",
            title: "Minimise a Worker's data",
            prompt:
              "A Worker for a newsletter sign-up form currently logs every request body, stores each subscriber's IP address, city and exact sign-up timestamp in D1, and keeps data forever. Some subscribers are in the EU. Write a short redesign covering what to collect, how long to keep it, what to log and where to store it.",
            guidance: `A strong answer:

- Keeps only what the newsletter needs (email address, consent record and time, perhaps language) and drops city and raw IP from storage.
- Stops logging request bodies; logs event names, request IDs and outcomes instead, with redaction as a default.
- Sets retention: delete unconfirmed sign-ups after a few days with a cron job, and remove data promptly after unsubscribing (keeping only what is needed to honour the unsubscribe).
- Uses a keyed hash, not a raw IP, if abuse detection needs to count repeat sign-ups.
- Chooses storage location deliberately, for example an \`eu\` jurisdiction D1 database for EU subscribers, decided at creation time and based on account data rather than \`request.cf\`.
- Mentions updating the privacy notice and checking with whoever owns privacy compliance.`,
          },
          check: [
            {
              type: "single",
              prompt: "A team sets a D1 location hint of weur and tells customers their data \"stays in Europe\". What is wrong with that promise?",
              options: [
                "A hint is best effort; only a jurisdiction guarantees where data is stored",
                "Location hints only apply to R2 buckets, so D1 ignores the setting entirely",
                "weur means western United States, so the data is in the wrong continent",
                "Nothing; a location hint and a jurisdiction offer the same guarantee",
              ],
              answer: 0,
              feedback: [
                "Correct: the docs say hints are not guaranteed. Residency promises need the eu jurisdiction, set at creation.",
                "D1 supports location hints, but they remain best effort.",
                "weur is western Europe in D1's hint list; the issue is the guarantee, not the region.",
                "The docs distinguish them clearly: hints optimise performance, jurisdictions enforce residency.",
              ],
              explain: "Use jurisdictions for compliance and hints for performance.",
            },
            {
              type: "multi",
              prompt: "Which practices reduce privacy risk in a Worker that counts unique daily visitors? Select all that apply.",
              options: [
                "Store an HMAC of the IP with a rotating secret, not the raw IP",
                "Delete the daily counts' underlying identifiers after the day ends",
                "Store a plain SHA-256 of each IP, since hashes cannot be reversed",
                "Store request.cf latitude and longitude to improve uniqueness",
              ],
              answers: [0, 1],
              feedback: [
                "Correct: a keyed hash cannot be recomputed by someone without the secret.",
                "Correct: short retention limits what can leak.",
                "IPv4 has few enough values that a plain hash can be reversed by trying them all.",
                "Precise location adds identifying data the count does not need.",
              ],
              explain: "Pseudonymise with a secret, keep data briefly, and avoid collecting extra identifiers.",
            },
          ],
          takeaways: [
            "IP addresses, location and device details are personal data; use them without storing them where possible.",
            "Minimise, coarsen, pseudonymise with keyed hashes and expire what you keep, including logs.",
            "Location hints are best effort; eu, us and fedramp jurisdictions, set at creation, govern where data lives.",
          ],
          resources: [
            { title: "D1 data location", url: "https://developers.cloudflare.com/d1/configuration/data-location/", note: "Jurisdictions and location hints for D1" },
            { title: "R2 data location", url: "https://developers.cloudflare.com/r2/reference/data-location/", note: "Jurisdictional restrictions for buckets" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Which value belongs in a Worker's vars rather than in a secret?",
            options: [
              "The webhook signing key shared with a payment provider",
              "The public URL of the front end allowed by CORS rules",
              "An API token for the transactional email provider",
              "The HMAC key used to sign and verify session tokens",
            ],
            answer: 1,
            feedback: [
              "Anyone with this key could forge webhooks; it is a secret.",
              "Correct: an allowed origin is public information and safe in the config.",
              "API tokens grant access to an account; they are secrets.",
              "A signing key lets anyone mint valid sessions; it is a secret.",
            ],
            explain: "If exposure would force a rotation, the value is a secret.",
          },
          {
            type: "debug",
            prompt: "This middleware should allow only admins. Click the line with the authorisation bug.",
            language: "javascript",
            code: "async function requireAdmin(request, env) {\n  const token = (request.headers.get(\"Authorization\") || \"\").replace(\"Bearer \", \"\");\n  const payload = JSON.parse(atob(token.split(\".\")[1]));\n  if (payload.role !== \"admin\") return new Response(\"Forbidden\", { status: 403 });\n  return null;\n}",
            answerLine: 3,
            fix: "  const payload = await verifyJwtHS256(token, env.JWT_SECRET, Math.floor(Date.now() / 1000)); if (!payload) return new Response(\"Unauthorized\", { status: 401, headers: { \"WWW-Authenticate\": \"Bearer\" } });",
            explain: "Decoding the payload without verifying the signature trusts whatever the client wrote. Verify first, and return 401 for invalid tokens.",
          },
          {
            type: "scenario",
            scenario: "A signed-in user with role member calls an admin-only endpoint with a valid, unexpired token.",
            prompt: "Which response is correct?",
            options: [
              "401 Unauthorized, prompting the user to log in once again",
              "404 Not Found, so the endpoint's existence is always hidden",
              "403 Forbidden: the identity is known but lacks permission",
              "429 Too Many Requests, to slow down further privileged calls",
            ],
            answer: 2,
            feedback: [
              "The user is authenticated; asking them to log in again will not help.",
              "Some APIs hide admin routes with 404, but the general rule here is 403 for a known identity without permission.",
              "Correct: 403 means authenticated but not allowed.",
              "Rate limiting is unrelated to a permission failure.",
            ],
            explain: "401 for missing or invalid credentials, 403 for valid credentials without permission.",
          },
          {
            type: "multi",
            prompt: "Which cookie attributes should a session cookie set by a Worker include? Select all that apply.",
            options: ["HttpOnly", "Secure", "SameSite=Lax", "Domain set to the public suffix"],
            answers: [0, 1, 2],
            feedback: [
              "Correct: scripts cannot read the cookie.",
              "Correct: it is sent only over HTTPS.",
              "Correct: it is withheld from most cross-site requests, which helps against CSRF.",
              "Browsers reject cookies scoped to a public suffix, and broad domains share cookies with other hosts.",
            ],
            explain: "HttpOnly, Secure, SameSite and a bounded Max-Age are the baseline for session cookies.",
          },
          {
            type: "single",
            prompt: "As of December 2026, which statement about the Workers rate limiting binding is accurate?",
            options: [
              "Each location keeps its own count, and the limits are approximate",
              "Counts are global and exact, because they are stored in Durable Objects",
              "Any period in seconds can be set, from one second up to one day",
              "It only works when the key is the client's IP address string",
            ],
            answer: 0,
            feedback: [
              "Correct: counts are per location and eventually consistent.",
              "The docs recommend Durable Objects precisely because the binding is not strict or global.",
              "period must be 10 or 60 seconds.",
              "Any string key works; the docs advise against IPs.",
            ],
            explain: "Use the binding for simple, approximate limits; use Durable Objects for strict ones.",
          },
          {
            type: "order",
            prompt: "Order the steps to rotate a JWT signing key without logging everyone out.",
            items: [
              "Generate a new key and store it as a second secret",
              "Deploy code that verifies tokens with either key",
              "Switch signing to the new key",
              "Wait until every token signed with the old key has expired",
              "Remove the old key and the code path that accepts it",
            ],
            explain: "Accept both keys before you change which one signs, and remove the old key only once nothing valid depends on it.",
          },
          {
            type: "single",
            prompt: "An EU customer requires that their files are stored only in the EU. What should the team do?",
            options: [
              "Set a weur location hint on the bucket that stores the files",
              "Check request.cf.isEUCountry and refuse uploads from abroad",
              "Create the R2 bucket with the eu jurisdiction from the start",
              "Encrypt the files so their storage location stops mattering",
            ],
            answer: 2,
            feedback: [
              "Hints are best effort, not a guarantee.",
              "This restricts where uploads come from, not where data is stored.",
              "Correct: jurisdictions guarantee storage location and are set at creation.",
              "Encryption protects confidentiality but does not satisfy a residency requirement.",
            ],
            explain: "Residency requirements are met with jurisdictions, chosen when the resource is created.",
          },
        ],
      },
    },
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
- Other \`Vary\` values do not split entries. The [cache-control docs](https://developers.cloudflare.com/cache/concepts/cache-control/) say Cloudflare does not consider them by default, apart from cases such as \`Accept-Encoding\`.
- Responses with a \`Set-Cookie\` header are **not cached** as they stand. To store one, delete that header first, or set \`Cache-Control: private=Set-Cookie\`, which stores the response without it.
- Cache operations in the dashboard editor and Playground previews have no effect; they work for Workers on custom domains.

:::warning Misconception: "Purging the Cache API entry removes it everywhere"
\`cache.delete\` removes the entry in one data centre only. Other locations keep their copy until it expires. Use short \`max-age\` values for data that changes, and version your cache keys (for example \`?v=42\`) when you need a clean break.
:::

## What to cache, and what never to cache

Public, identical-for-everyone responses are ideal: product listings, published articles, rendered images, public API lookups. **Personalised** responses are dangerous: if you cache \`/api/me\` under a key that does not include the user, the next visitor receives the previous visitor's profile. That is why the platform does not cache \`Set-Cookie\` responses by default. Responses that depend on an \`Authorization\` header should not go into a shared cache at all.

## Caching a response that needs CORS headers

Because \`Vary: Origin\` does not separate entries here, a response stored with CORS headers goes to every origin. A copy made for a refused origin then breaks an allowed one, and a copy made for one allowed origin breaks another. Store the response **without** CORS headers, and add them to a copy after every hit or miss:

\`\`\`javascript
async function cachedWithCors(request, env, ctx, build) {
  if (request.method !== "GET") throw new Error("cachedWithCors is for GET routes only");
  const cacheKey = new Request(request.url, { method: "GET" });
  let response = await caches.default.match(cacheKey);
  if (!response) {
    response = await build(); // no CORS headers here
    ctx.waitUntil(caches.default.put(cacheKey, response.clone()));
  }
  const out = new Response(response.body, response);
  for (const [name, value] of Object.entries(corsHeaders(request, env))) {
    // decided for this request's origin; keep any Vary the response already has
    if (name === "Vary") out.headers.append(name, value);
    else out.headers.set(name, value);
  }
  return out;
}
\`\`\`

\`corsHeaders\` is the function from the CORS lesson. In the local Workers runtime, a refused origin and two allowed origins shared one entry in every order, and each got its own correct headers.

## Cache keys

A **cache key** decides which requests share an entry. By default the key is the full URL, so these are four different entries for the same content:

\`\`\`text
/products?page=2&sort=price
/products?sort=price&page=2
/products?page=2&sort=price&utm_source=newsletter
/Products?page=2&sort=price
\`\`\`

**Normalising** the key raises the hit rate: sort query parameters, drop tracking parameters such as \`utm_*\` and \`fbclid\`, and lower-case the path if your routes are case-insensitive. But normalise carefully: dropping a parameter that changes the response (such as \`page\` or \`lang\`) serves the wrong content. Allow-list the parameters that matter rather than deny-listing the ones that do not.

Also **encode** names and values when you build a key from parsed parameters. Without that, \`?lang=en%26page%3D2\` (one odd value) and \`?lang=en&page=2\` (two normal ones) produce the same key. An attacker could use the first to store a wrong response under the second one's key, which is called cache poisoning.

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
- Otherwise build \`origin + lower-cased path\`, then append only the parameters in \`allowedParams\`, sorted by name, as \`?a=1&b=2\`. Omit the \`?\` when none remain.
- \`query\` holds decoded values, so pass every name and value through \`encodeURIComponent\`.`,
            starter: "function cacheKey(req, allowedParams) {\n  return req.origin + req.path;\n}",
            solution:
              "function cacheKey(req, allowedParams) {\n  if (req.method !== \"GET\") return null;\n  const h = req.headers || {};\n  if (\"authorization\" in h || \"cookie\" in h) return null;\n  const names = Object.keys(req.query || {}).filter((n) => allowedParams.includes(n)).sort();\n  const qs = names.map((n) => encodeURIComponent(n) + \"=\" + encodeURIComponent(req.query[n])).join(\"&\");\n  return req.origin + req.path.toLowerCase() + (qs ? \"?\" + qs : \"\");\n}",
            tests: [
              { name: "sorts and filters params", check: "cacheKey({ method: 'GET', origin: 'https://shop.example', path: '/products', query: { sort: 'price', page: '2', utm_source: 'mail' } }, ['page', 'sort']) === 'https://shop.example/products?page=2&sort=price'" },
              { name: "same key regardless of order", check: "cacheKey({ method: 'GET', origin: 'https://s.example', path: '/p', query: { b: '1', a: '2' } }, ['a', 'b']) === cacheKey({ method: 'GET', origin: 'https://s.example', path: '/p', query: { a: '2', b: '1' } }, ['a', 'b'])" },
              { name: "lower-cases the path", check: "cacheKey({ method: 'GET', origin: 'https://s.example', path: '/Products', query: {} }, []) === 'https://s.example/products'" },
              { name: "no query string when nothing allowed", check: "cacheKey({ method: 'GET', origin: 'https://s.example', path: '/p', query: { fbclid: 'x' } }, ['page']) === 'https://s.example/p'" },
              { name: "POST is not cached", check: "cacheKey({ method: 'POST', origin: 'https://s.example', path: '/p', query: {} }, []) === null" },
              { name: "authorised requests are not cached", check: "cacheKey({ method: 'GET', origin: 'https://s.example', path: '/me', query: {}, headers: { authorization: 'Bearer x' } }, []) === null" },
              { name: "requests with a cookie are not cached", check: "cacheKey({ method: 'GET', origin: 'https://s.example', path: '/me', query: {}, headers: { cookie: 'sid=1' } }, []) === null" },
              { name: "different queries never share a key", check: "cacheKey({ method: 'GET', origin: 'https://s.example', path: '/p', query: { lang: 'en&page=2' } }, ['lang', 'page']) !== cacheKey({ method: 'GET', origin: 'https://s.example', path: '/p', query: { lang: 'en', page: '2' } }, ['lang', 'page'])" },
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
            "Clone before put, store in waitUntil, encode cache keys, and never cache personalised responses.",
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

Integration tests need the real runtime and bindings. Wrangler's \`createTestHarness\` builds your Worker from its config file, starts it locally and sends it requests, from any Node.js test runner:

\`\`\`javascript
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createTestHarness } from "wrangler";

const server = createTestHarness({
  workers: [{ configPath: "./wrangler.jsonc" }],
});

before(async () => {
  await server.listen();
  await server.getWorker().applyD1Migrations("DB"); // storage starts empty
});
after(() => server.close());

test("create requires admin", async () => {
  const r = await server.fetch("/api/links", { method: "POST", body: "{}" });
  assert.equal(r.status, 401);
});
\`\`\`

The harness reads secrets from \`.dev.vars\`, or you can pass test values in a \`secrets\` option next to \`configPath\`. \`server.reset()\` recreates the storage, which keeps tests independent, and \`server.getWorker().scheduled(...)\` runs your cron handler.

The capstone's suite used this to check a 401 without a token, a 422 with \`application/problem+json\`, a full create-redirect-delete cycle (including that the second redirect came from KV rather than D1), and a 429 from the rate limiter. All four tests passed with Wrangler 4.173.1 against local D1, KV and rate limiting.

:::note Version-dependent: older and newer test APIs
Many projects still use \`unstable_dev\`. As of December 2026, the [Wrangler API docs](https://developers.cloudflare.com/workers/wrangler/api/) mark it as deprecated and recommend \`createTestHarness\`. Cloudflare also has an experimental \`@cloudflare/test-server\` package for projects that use its newer \`cf\` tool instead of a Wrangler config file.
:::

## Cloudflare's Vitest integration

Cloudflare also provides a **Vitest** integration, which runs the test code itself inside workerd, so tests can call single functions and use bindings directly. Its [testing page](https://developers.cloudflare.com/workers/testing/) suggests Vitest for unit tests and the harness above for testing a whole Worker.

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

and tests that import \`env\` and \`exports\` from \`cloudflare:workers\`, calling \`exports.default.fetch(...)\` to send a request to the Worker. This configuration was **not executed** for this course, so treat it as a pointer to the docs rather than a tested recipe.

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
            "Run integration tests with createTestHarness against local bindings, never against production resources.",
            "Cloudflare's Vitest integration now documents @cloudflare/vitest-plugin; older projects use the pool package.",
          ],
          resources: [
            { title: "Vitest integration", url: "https://developers.cloudflare.com/workers/testing/vitest-integration/", note: "Running tests inside workerd" },
            { title: "Integration test server", url: "https://developers.cloudflare.com/workers/testing/test-server/", note: "createTestHarness: set-up, seeding and resetting" },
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
- If the percentages do not add up to exactly 100, or \`bucket\` is not a whole number from 0 to 99, return \`null\`.`,
            starter: "function pickVersion(split, bucket) {\n  return split[0].id;\n}",
            solution:
              "function pickVersion(split, bucket) {\n  const total = split.reduce((sum, v) => sum + v.percent, 0);\n  if (total !== 100 || !Number.isInteger(bucket) || bucket < 0 || bucket > 99) return null;\n  let upper = 0;\n  for (const v of split) {\n    upper += v.percent;\n    if (bucket < upper) return v.id;\n  }\n  return null;\n}",
            tests: [
              { name: "first range", check: "pickVersion([{ id: 'v1', percent: 90 }, { id: 'v2', percent: 10 }], 0) === 'v1'" },
              { name: "boundary goes to the next version", check: "pickVersion([{ id: 'v1', percent: 90 }, { id: 'v2', percent: 10 }], 90) === 'v2'" },
              { name: "last bucket", check: "pickVersion([{ id: 'v1', percent: 90 }, { id: 'v2', percent: 10 }], 99) === 'v2'" },
              { name: "single version gets everything", check: "pickVersion([{ id: 'v3', percent: 100 }], 57) === 'v3'" },
              { name: "bad totals are rejected", check: "pickVersion([{ id: 'v1', percent: 60 }, { id: 'v2', percent: 30 }], 10) === null" },
              { name: "out-of-range bucket is rejected", check: "[100, -1, 1.5].every((b) => pickVersion([{ id: 'v1', percent: 100 }], b) === null)" },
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
- Weekdays are numbered from **1 for Sunday to 7 for Saturday**, unlike many other cron systems, where 1 is Monday. Write a name such as \`mon\` to avoid the trap.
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
    "consumers": [{
      "queue": "edge-lab-jobs", "max_batch_size": 10, "max_batch_timeout": 1,
      "max_retries": 3, "dead_letter_queue": "edge-lab-jobs-dlq"
    }]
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
      // ... do the work ...
      await env.CONFIG.put(\`job:\${message.body.id}\`, "done"); // only after the work succeeded
    }
    message.ack();
  }
},
\`\`\`

Under \`wrangler dev\`, the POST returned 202 with a message ID and the local consumer processed it within seconds. The **202 Accepted** status tells the client the work is queued, not finished. The order inside the consumer matters: if it recorded the marker first and then crashed, the redelivered message would look finished and the work would be lost.

## When a message keeps failing

If the consumer throws, the messages it has not acknowledged are delivered again. That does not go on for ever. By default a message is retried three times (\`max_retries\`), and the [retry docs](https://developers.cloudflare.com/queues/configuration/batching-retries/) say it is then **deleted**, unless you name a **dead-letter queue**. That is an ordinary queue that receives the failed messages, so you can inspect them and send them again. Set one for any work you cannot afford to lose, and watch it: an email provider can easily be down for longer than three retries.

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
            { term: "At-least-once delivery", definition: "Each message is delivered one or more times. One that keeps failing is deleted after its retries unless a dead-letter queue is set." },
            { term: "Dead-letter queue", definition: "A queue that receives messages whose retries have run out, so they are not lost." },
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
              { name: "lists every skipped copy", check: "(() => { const m = { id: 'a', body: { userId: 'u3', amount: 2 } }; const r = processBatch([m, m, m], new Set()); return r.credited.u3 === 2 && JSON.stringify(r.skipped) === JSON.stringify(['a', 'a']); })()" },
              { name: "acks every message in order", check: "JSON.stringify(processBatch([{ id: 'x', body: { userId: 'u', amount: 1 } }, { id: 'x', body: { userId: 'u', amount: 1 } }, { id: 'y', body: { userId: 'u', amount: 1 } }], new Set()).acked) === JSON.stringify(['x', 'x', 'y'])" },
              { name: "records new IDs in seen", check: "(() => { const s = new Set(); processBatch([{ id: 'z', body: { userId: 'u', amount: 1 } }], s); return s.has('z'); })()" },
            ],
            hints: ["Check seen before applying, and add to seen as soon as you apply a message."],
          },
          check: [
            {
              type: "single",
              prompt: "A cron schedule of \`0 9 * * mon\` is meant to send a report at 9 am Tokyo time every Monday. When does it actually run?",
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
              explain: "Write cron schedules in UTC and convert from local time yourself. Name the weekday: Cloudflare numbers days from 1 for Sunday, so a 1 in the last field would mean Sunday, not Monday.",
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
            "Delivery is at least once and retries run out, so make consumers idempotent and set a dead-letter queue.",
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
            prompt: "The first request for each URL fails with \"Body has already been used\", and later requests work. Click the faulty line.",
            language: "javascript",
            code: "async function cached(request, ctx, build) {\n  const hit = await caches.default.match(request);\n  if (hit) return hit;\n  const response = await build();\n  ctx.waitUntil(caches.default.put(request, response));\n  return response;\n}",
            answerLine: 5,
            fix: "  ctx.waitUntil(caches.default.put(request, response.clone()));",
            explain: "A body can be read once. put reads it to fill the cache, so the same response can no longer be sent to the client. Clone before put. Later requests work because they are served from the cache.",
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
              "The Cache API does not store Set-Cookie responses by default, because sharing one would share a session.",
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
              "Upload the new version and send it a small percentage of traffic",
              "Watch errors and latency for the new version",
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
              "A failing message is deleted once its retries run out, by default",
              "A producer waits until the consumer has done the work",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Correct: delivery is at least once.",
              "Correct: the queue handler receives a batch of messages.",
              "Correct: the default is three retries, then deletion. A dead-letter queue keeps the message instead.",
              "Decoupling is the point: a producer can return 202 as soon as the message is sent.",
            ],
            explain: "Queues decouple producers from consumers and deliver at least once, but a message that keeps failing is lost unless you set a dead-letter queue.",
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
              "Mark test rows in production and delete them after each run",
            ],
            answer: 2,
            feedback: [
              "Batches give atomicity, not isolation from real users' data.",
              "A shared staging database makes tests interfere with each other and with manual testing.",
              "Correct: local bindings are isolated, free and disposable, and fixtures make data realistic.",
              "One wrong WHERE clause in a test or its clean-up still changes real rows.",
            ],
            explain: "Tests should never touch production resources; local bindings make isolation easy.",
          },
        ],
      },
    },
  ],
  project: {
    title: "Edge link shortener API",
    brief: `Build **Shortcut**, a link shortener API that runs on Cloudflare Workers. Visitors follow short links such as \`/docs-1\` and are redirected to the full URL. A small team of admins creates, inspects and deletes links through an authenticated JSON API.

Everything runs locally with \`wrangler dev\`, local D1 and KV, and the local rate limiting binding. You do **not** need a Cloudflare account. Deploying is an optional stretch goal.

## What to build

- **Data model:** a D1 \`links\` table (slug, target, created time, optional expiry, click count) created by a Wrangler migration, with constraints that enforce slug format and uniqueness.
- **Redirects:** \`GET /<slug>\` returns 302 to the target. Look the slug up in KV first and fall back to D1, populating KV with a short TTL in \`ctx.waitUntil\`. Unknown or expired slugs return a 404 problem response.
- **Admin API:** \`POST /api/links\` creates a link (optionally with a chosen slug and a lifetime in days), \`GET /api/links/<slug>\` returns its details and click count, and \`DELETE /api/links/<slug>\` removes it and its cached copy. All admin routes require a bearer token, and a 401 carries \`WWW-Authenticate: Bearer\`. Store only a SHA-256 hash of the token as a secret, and compare with \`crypto.subtle.timingSafeEqual\`.
- **Validation and errors:** targets must be absolute \`https:\` URLs; slugs must match an allow-list pattern. Use 400, 401, 404, 409, 415 or 422 as appropriate, with RFC 9457 problem details.
- **Abuse protection:** rate-limit link creation with the rate limiting binding and return 429 with a problem body. Count by the checked admin or by the route, never by a header the caller can change.
- **Housekeeping:** a scheduled handler deletes expired links nightly (UTC).
- **Tests:** unit tests for your pure validation logic and integration tests that run the Worker locally, for example with \`createTestHarness\`.

## Constraints

- No secrets in code, config \`vars\` or git. Use \`.dev.vars\` (git-ignored) with obviously fake development values such as \`dev-only-change-me\`.
- Every SQL statement uses \`prepare\` and \`bind\`.
- Do not log tokens, request bodies or full IP addresses.

A reference implementation of this brief was built and tested locally while this course was written, so every requirement is achievable with the free, local tooling.`,
    requirements: [
      "A D1 migration creates the links table with a primary key on slug and a CHECK on slug length, and it applies cleanly with wrangler d1 migrations apply --local",
      "GET /<slug> returns 302 with a Location header for a live link, served from D1 on the first request and from KV on a later one",
      "Unknown and expired slugs return 404 with Content-Type application/problem+json",
      "POST /api/links without a valid bearer token returns 401 with a WWW-Authenticate header; with one, it returns 201, a Location header and the short URL",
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
          "Requests without the token get 401 with WWW-Authenticate, and requests with it succeed",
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
        expected: "401 with Content-Type application/problem+json and WWW-Authenticate: Bearer; no row is created.",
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
          "Correct: it stops browsers, and caches that follow Vary, reusing one origin's headers for another.",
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
          "Reading one store and writing another is still a check-then-act race. One conditional UPDATE in D1 would be safe, but this is two steps.",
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
        prompt: "This verifier accepts a token that never expires. Click the faulty line.",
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
          "Set the eu jurisdiction once the first EU customer signs up",
          "Create the database with the eu jurisdiction from the start",
        ],
        answer: 3,
        feedback: [
          "Hints are best effort and cannot guarantee residency.",
          "Routing by visitor location does not control where data is stored.",
          "A D1 jurisdiction can be set only when the database is created, so this comes too late.",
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
