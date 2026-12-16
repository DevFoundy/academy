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
It doesn't. \`waitUntil\` extends the life of one invocation; it does not retry on failure or survive a crash. For work that must happen, such as sending an email, put a message on a queue (Module 5) and let a consumer retry it.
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
              { name: "rejects a badly formatted date", check: "lintConfig({ name: 'a', main: 'm.js', compatibility_date: '1/12/2026' }).includes('missing compatibility_date')" },
              { name: "flags secret-looking vars", check: "JSON.stringify(lintConfig({ name: 'a', main: 'm.js', compatibility_date: '2026-12-01', vars: { API_KEY: 'x', MODE: 'y', jwt_secret: 'z' } })) === JSON.stringify(['possible secret in vars: API_KEY', 'possible secret in vars: jwt_secret'])" },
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
| Requests per day | 100,000 | No limit |
| Simultaneous outgoing connections per request | 6 | 6 |
| Worker size (uncompressed) | 64 MiB | 64 MiB |
| Cron Triggers per account | 5 | 1,000 |

Two details deserve attention. The request body limit depends on the Cloudflare plan of the *domain*, not the Workers plan (100 MB on Free and Pro zones). And the memory limit is per isolate, which can serve several requests at once, so buffering large bodies in memory is risky even on Paid.

## Subrequests

A **subrequest** is any outgoing \`fetch\` your Worker makes while handling a request. On the Free plan, a Worker that loops over 60 product IDs and fetches each one separately fails partway through. The fix is usually a better API shape: one batched call, or a D1 query that returns all 60 rows at once.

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
- Subrequests: 1 per request is under 50.

It fits, with one caution: the KV free allowance is counted separately (as of December 2026, 100,000 reads per day), so 40,000 reads also fits. If traffic tripled, both the request limit and the KV read allowance would be exceeded, and that is the moment to consider Paid or to cache more aggressively.

## Designing within limits

- Push heavy, non-urgent work to queues or scheduled jobs.
- Batch outgoing calls instead of making one per item.
- Stream large bodies rather than buffering them.
- Profile CPU locally with realistic inputs, especially for parsing and cryptography.`,
          keyTerms: [
            { term: "CPU time", definition: "Time spent executing code; waiting on I/O does not count." },
            { term: "Wall time", definition: "Elapsed clock time for a request, including time spent waiting." },
            { term: "Subrequest", definition: "An outgoing fetch made while handling a request; counted against a per-request limit." },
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
                "Increase compatibility_date to get a larger allowance",
              ],
              answers: [0, 1],
              feedback: [
                "Correct: one subrequest instead of 80 stays under the per-request limit.",
                "Correct: one D1 query replaces the loop of fetches.",
                "waitUntil changes timing, not counting; the subrequests are still made by this invocation.",
                "Compatibility dates control runtime behaviour, not plan limits.",
              ],
              explain: "As of December 2026, the Free plan allows 50 subrequests per request. Reducing the number of calls is the durable fix.",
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
              "Copy the date from the oldest tutorial you can find",
              "Set it to a future date to get upcoming features early",
            ],
            answer: 0,
            feedback: [
              "Correct: start current, then change the date as a tested upgrade.",
              "Omitting it through the API defaults to the oldest date, the opposite of the newest behaviour.",
              "An old date opts you out of years of fixes and features for no benefit.",
              "Individual early features are enabled with compatibility flags, not a future date.",
            ],
            explain: "A current date gives you today's behaviour; old dates remain supported so nothing breaks over time.",
          },
          {
            type: "order",
            prompt: "Order these steps for running a new Worker with a D1 database locally.",
            items: [
              "Write wrangler.jsonc with name, main, compatibility_date and a d1_databases binding",
              "Create a migration file in the migrations folder",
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
              "Free plan requests are cut off after 10 ms of wall time",
              "The request body limit depends on the Workers plan only",
            ],
            answers: [0, 1],
            feedback: [
              "Correct: the limits page lists 128 MB per isolate for Free and Paid.",
              "Correct: the CPU limit on Free is 10 ms per HTTP request.",
              "HTTP requests have no fixed duration limit; only CPU time is capped.",
              "The body size limit depends on the domain's Cloudflare plan, not the Workers plan.",
            ],
            explain: "CPU and memory are the binding constraints; wall time is not capped for HTTP requests.",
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
