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

A router maps a method and path to a handler. Here is the core of the lab Worker used in this course, verified under \`wrangler dev\`:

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
              { name: "lists users", check: "route({ method: 'GET', path: '/api/users' }).body.handler === 'listUsers'" },
              { name: "creates with 201", check: "route({ method: 'POST', path: '/api/users' }).status === 201" },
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
3. **Well-formed but invalid.** The JSON parses, but \`email\` is missing or \`name\` is 4,000 characters. Respond **422 Unprocessable Content**, which [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110#name-422-unprocessable-content) defines for exactly this case.
4. **Valid but conflicting with current state.** The email is already registered. Respond **409 Conflict**.

This handler from the lab Worker shows all four. Every branch was exercised with \`curl\` under \`wrangler dev\`:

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

Notice three habits. Types are checked before methods are called (\`typeof body.email === "string"\`), so \`{"email": 42}\` cannot crash the handler. Values are **normalised** (trimmed and lower-cased) before they are validated and stored, so \`Ada@Example.com\` and \`ada@example.com\` cannot both be registered. And the duplicate check is done by the database constraint, not by a separate SELECT, which would leave a race between two simultaneous sign-ups.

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

\`type\` identifies the kind of problem (the value \`about:blank\` means "nothing beyond the status code"), \`title\` is a short summary, and \`detail\` explains this occurrence. You may add extension members, such as an \`errors\` array listing each invalid field.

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
              { name: "400 for malformed JSON", check: "validateSignup({ headers: { 'content-type': 'application/json' }, rawBody: '{bad' }).status === 400" },
              { name: "400 for a JSON array", check: "validateSignup({ headers: { 'content-type': 'application/json' }, rawBody: '[1,2]' }).status === 400" },
              { name: "422 lists both bad fields", check: "(() => { const r = validateSignup({ headers: { 'content-type': 'application/json' }, rawBody: JSON.stringify({ email: 'nope', name: '  ' }) }); return r.status === 422 && JSON.stringify(r.body.errors) === JSON.stringify(['email', 'name']) && r.body.title && r.body.status === 422; })()" },
              { name: "non-string email does not crash", check: "validateSignup({ headers: { 'content-type': 'application/json' }, rawBody: JSON.stringify({ email: 42, name: 'Ada' }) }).status === 422" },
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

This code from the lab Worker answered preflights under \`wrangler dev\`:

\`\`\`javascript
function corsHeaders(request, env) {
  const origin = request.headers.get("Origin");
  const allowed = env.ALLOWED_ORIGINS.split(",");
  if (!origin || !allowed.includes(origin)) return {};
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

A preflight from \`http://localhost:5173\`, which is on the allow-list, received all five headers. A preflight from \`https://evil.example\` received a 204 with no CORS headers, so the browser refused to send the real request. The same headers are added to normal responses too, because the browser checks \`Access-Control-Allow-Origin\` on the actual response as well.

## Three rules that prevent most CORS bugs

1. **Use an exact allow-list.** Echoing back whatever \`Origin\` arrives is the same as allowing every site. Substring checks are dangerous too: \`origin.endsWith("example.com")\` accepts \`https://evilexample.com\`.
2. **Never combine \`*\` with credentials.** Browsers reject \`Access-Control-Allow-Origin: *\` when the request includes cookies. Credentialed requests need a specific origin and \`Access-Control-Allow-Credentials: true\`.
3. **Send \`Vary: Origin\`** whenever the response depends on the Origin header. Otherwise a cache may store the response for one origin and serve it to another, with the wrong \`Allow-Origin\` value.

Keeping the allow-list in a \`vars\` entry (\`ALLOWED_ORIGINS\`) means staging and production can differ without code changes.

## Security headers

Workers are a convenient place to add headers that tell browsers to apply extra protections. A wrapper like this adds them to any response:

\`\`\`javascript
function withSecurityHeaders(response) {
  const r = new Response(response.body, response);
  r.headers.set("X-Content-Type-Options", "nosniff");
  r.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  r.headers.set("Content-Security-Policy", "default-src 'none'; frame-ancestors 'none'");
  r.headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  return r;
}
\`\`\`

| Header | What it does |
|---|---|
| \`X-Content-Type-Options: nosniff\` | Stops browsers guessing a different content type than the one you sent |
| \`Referrer-Policy\` | Limits how much of the URL is sent to other sites in the Referer header |
| \`Content-Security-Policy\` | Restricts where scripts, styles and frames may load from; \`default-src 'none'\` suits a JSON API |
| \`Strict-Transport-Security\` | Tells browsers to use HTTPS only for this host for the given time |

The policy above is strict because an API should never be rendered as a page. For a Worker serving HTML, write a CSP that lists the sources your pages actually use, and test it, since a wrong CSP breaks the site. The [Cybersecurity Fundamentals](#/course/cybersecurity-fundamentals) course explains the XSS and clickjacking attacks these headers defend against.

:::tip Copy before modifying
Responses returned by \`fetch\` have immutable headers. \`new Response(response.body, response)\` creates a mutable copy that streams the same body, which is why the wrapper starts that way.
:::`,
          keyTerms: [
            { term: "Preflight", definition: "An OPTIONS request a browser sends to ask whether a cross-origin request is allowed." },
            { term: "Vary: Origin", definition: "Tells caches that the response differs by the Origin request header." },
            { term: "Content-Security-Policy", definition: "A header that restricts which sources a page may load scripts, styles and frames from." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Build CORS headers from an allow-list",
            prompt: `Write \`buildCors(origin, allowList, credentials)\` that returns a plain headers object.

- If \`origin\` is missing or not *exactly* in \`allowList\`, return \`{}\`.
- Otherwise return \`Access-Control-Allow-Origin\` set to the origin, \`Access-Control-Allow-Methods\` set to \`"GET, POST, OPTIONS"\`, \`Access-Control-Allow-Headers\` set to \`"Content-Type, Authorization"\` and \`Vary\` set to \`"Origin"\`.
- If \`credentials\` is \`true\`, also set \`Access-Control-Allow-Credentials\` to \`"true"\`.
- Never return \`"*"\` as the allowed origin, even if \`allowList\` contains \`"*"\`.`,
            starter: "function buildCors(origin, allowList, credentials) {\n  return {};\n}",
            solution:
              "function buildCors(origin, allowList, credentials) {\n  if (!origin || origin === \"*\" || !allowList.includes(origin)) return {};\n  const headers = {\n    \"Access-Control-Allow-Origin\": origin,\n    \"Access-Control-Allow-Methods\": \"GET, POST, OPTIONS\",\n    \"Access-Control-Allow-Headers\": \"Content-Type, Authorization\",\n    \"Vary\": \"Origin\",\n  };\n  if (credentials === true) headers[\"Access-Control-Allow-Credentials\"] = \"true\";\n  return headers;\n}",
            tests: [
              { name: "allowed origin is echoed", check: "buildCors('https://app.example.com', ['https://app.example.com'], false)['Access-Control-Allow-Origin'] === 'https://app.example.com'" },
              { name: "sets Vary: Origin", check: "buildCors('https://app.example.com', ['https://app.example.com'], false).Vary === 'Origin'" },
              { name: "unknown origin gets nothing", check: "Object.keys(buildCors('https://evil.example', ['https://app.example.com'], false)).length === 0" },
              { name: "no suffix matching", check: "Object.keys(buildCors('https://evilapp.example.com', ['https://app.example.com'], false)).length === 0" },
              { name: "missing origin gets nothing", check: "Object.keys(buildCors(null, ['https://app.example.com'], false)).length === 0" },
              { name: "credentials flag", check: "buildCors('https://app.example.com', ['https://app.example.com'], true)['Access-Control-Allow-Credentials'] === 'true' && !('Access-Control-Allow-Credentials' in buildCors('https://app.example.com', ['https://app.example.com'], false))" },
              { name: "never returns a wildcard", check: "Object.keys(buildCors('*', ['*'], true)).length === 0" },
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
              code: "function isAllowed(origin) {\n  if (!origin) return false;\n  const url = new URL(origin);\n  if (url.protocol !== \"https:\") return false;\n  return url.hostname.endsWith(\"example.com\");\n}",
              answerLine: 5,
              fix: "  return [\"app.example.com\", \"admin.example.com\"].includes(url.hostname);",
              explain: "endsWith('example.com') also accepts hosts like evilexample.com. Compare against an exact allow-list of hostnames or origins instead.",
            },
          ],
          takeaways: [
            "CORS relaxes the browser's same-origin policy; it never replaces authentication.",
            "Answer preflights from an exact origin allow-list, send Vary: Origin, and never pair * with credentials.",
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

A redaction helper applied to every log entry turns this from a rule people forget into a default:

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
- Nested plain objects are redacted with the same rules.
- All other values are copied unchanged.`,
            starter: "function redact(entry) {\n  // return a new, redacted object\n}",
            solution:
              "const SENSITIVE = [\"authorization\", \"cookie\", \"password\", \"token\", \"secret\"];\n\nfunction redact(entry) {\n  const out = {};\n  for (const [key, value] of Object.entries(entry)) {\n    const k = key.toLowerCase();\n    if (SENSITIVE.some((s) => k.includes(s))) out[key] = \"[redacted]\";\n    else if (key === \"email\" && typeof value === \"string\") out[key] = \"***@\" + value.split(\"@\").pop();\n    else if (value && typeof value === \"object\" && !Array.isArray(value)) out[key] = redact(value);\n    else out[key] = value;\n  }\n  return out;\n}",
            tests: [
              { name: "redacts authorization", check: "redact({ Authorization: 'Bearer example-token' }).Authorization === '[redacted]'" },
              { name: "redacts keys containing token", check: "redact({ refreshToken: 'x', status: 200 }).refreshToken === '[redacted]' && redact({ refreshToken: 'x', status: 200 }).status === 200" },
              { name: "masks email to domain", check: "redact({ email: 'ada@example.com' }).email === '***@example.com'" },
              { name: "handles nested objects", check: "(() => { const r = redact({ headers: { cookie: 'sid=1', accept: 'json' } }); return r.headers.cookie === '[redacted]' && r.headers.accept === 'json'; })()" },
              { name: "does not mutate the input", check: "(() => { const e = { password: 'p', nested: { secret: 's' } }; redact(e); return e.password === 'p' && e.nested.secret === 's'; })()" },
            ],
            hints: ["Recursion handles nested objects: call redact on any plain-object value."],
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
              "Responses become uncachable because Allow-Credentials is set",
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
              "It is enforced by browsers, so curl ignores it entirely",
              "Preflight OPTIONS requests are sent before many POSTs",
              "It stops attackers from sending requests to your API",
              "The wildcard origin works with cookie credentials too",
            ],
            answers: [0, 1],
            feedback: [
              "Correct: CORS is a browser policy, not a server-side block.",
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
