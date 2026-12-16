export default {
  id: "cloudflare-workers-edge",
  version: 1,
  status: "draft",
  title: "Cloudflare Workers and Edge Computing",
  subtitle: "Build fast, secure HTTP services that run close to every user",
  summary:
    "Learn to build, secure, test and ship serverless HTTP services on Cloudflare Workers: the isolate runtime, routing and validation, KV, D1, R2 and Durable Objects, secrets and authentication, caching, cron, queues and safe deployments.",
  description: `Cloudflare Workers run your JavaScript in lightweight V8 isolates on Cloudflare's global network, so the code that answers a request runs near the person who sent it. That model is fast and cheap, but it changes the rules you are used to from servers and containers: there is no long-lived process, CPU time is metered, global variables are not a database, and every storage product makes a different consistency promise.

This course teaches the platform-specific depth. You will write Workers with the standard \`fetch\` handler, run them locally with Wrangler and the \`workerd\` runtime, and learn when to reach for KV, D1, R2 or Durable Objects. You will protect secrets, verify tokens with the Web Crypto API, add rate limiting, cache responses at the edge, test your code and roll out new versions gradually.

The Worker examples in the lesson bodies were run locally under \`wrangler dev\`; the few that need a real account (deployments, jurisdictions) or a package not used here (the Vitest plugin) are explained rather than run, and the lessons say so. In-app exercises are pure JavaScript functions over plain objects that model the real \`Request\` and \`Response\`, plus SQL on SQLite for D1. The capstone is an edge link shortener with D1, KV, authenticated admin routes, rate limiting and tests, and it runs entirely on your own machine without a paid account.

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
    { term: "Subrequest", definition: "An outgoing request a Worker makes while handling a request, such as a fetch to an API." },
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
