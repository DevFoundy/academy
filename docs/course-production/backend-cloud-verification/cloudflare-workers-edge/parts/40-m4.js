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

This function ran in the lab Worker:

\`\`\`javascript
async function verifyJwtHS256(token, secret, nowSeconds) {
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [h, p, sig] = parts;
  const header = JSON.parse(new TextDecoder().decode(b64urlToBytes(h)));
  if (header.alg !== "HS256") return null; // never let the token pick the algorithm
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["verify"]
  );
  const ok = await crypto.subtle.verify(
    "HMAC", key, b64urlToBytes(sig), new TextEncoder().encode(\`\${h}.\${p}\`)
  );
  if (!ok) return null;
  const claims = JSON.parse(new TextDecoder().decode(b64urlToBytes(p)));
  if (typeof claims.exp !== "number" || claims.exp <= nowSeconds) return null;
  return claims;
}
\`\`\`

Tokens were generated with Node's \`crypto\` module and sent to \`/admin/whoami\`. Results: a valid admin token returned 200; a valid member token returned 403; an expired token, a token signed with the wrong key and a token whose header claimed \`alg: "none"\` each returned 401; no token returned 401.

Points to notice:

- **Pin the algorithm.** The header is attacker-controlled. Libraries that honoured \`alg: "none"\`, or let an RSA public key be used as an HMAC secret, caused real vulnerabilities. Decide the algorithm in your code.
- **\`crypto.subtle.verify\`** compares the signature in constant time for you. Do not compute an HMAC and compare strings with \`===\`.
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

The session ID should be long and random (\`crypto.randomUUID()\` produces 122 random bits) and map to server-side state, for example in D1 or a Durable Object, so you can revoke it. Note that the Cache API never stores responses that set cookies, which protects you from caching one user's session for another.

## Authorisation on every route

Authentication once at the top of the router is not enough. Every handler must check that **this** user may act on **this** resource:

\`\`\`javascript
if (!claims) return problem(401, "Unauthorized", "Missing or invalid token.");
if (claims.role !== "admin") return problem(403, "Forbidden", "Admin role required.");
\`\`\`

**401** means "I do not know who you are" (missing or invalid credentials). **403** means "I know who you are, and the answer is no". For per-object checks, such as "can user 42 read order 1001?", compare the resource's owner with \`claims.sub\` in the query itself: \`WHERE id = ? AND owner_id = ?\`. Missing per-object checks (broken object-level authorisation) top the [OWASP API Security Top 10 (2023)](https://api-security.owasp.org/editions/2023/en/0x11-t10).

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

Workers offer a built-in rate limiting binding. The lab configuration declared one:

\`\`\`json
{
  "ratelimits": [
    { "name": "LIMITER", "namespace_id": "1001", "simple": { "limit": 3, "period": 60 } }
  ]
}
\`\`\`

\`\`\`javascript
const key = request.headers.get("X-Api-Key") || "anonymous";
const { success } = await env.LIMITER.limit({ key });
if (!success) return problem(429, "Too Many Requests", "Slow down.");
\`\`\`

Under \`wrangler dev\`, five requests with the same key returned 200, 200, 200, 429, 429, and a request with a different key returned 200: each key has its own counter.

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

Good keys combine identity and action: \`login:<email>\` stops guessing one account's password from many places; \`api:<apiKeyId>\` limits a customer's integration; \`signup:<route>\` caps total sign-ups during an attack. Hash or truncate keys that contain personal data, since counters are infrastructure, not a user database.

:::warning Misconception: "Rate limiting stops attackers"
It slows them down and caps cost. A credential-stuffing attack spread over thousands of IPs and accounts may stay under every per-key limit. Combine limits with strong authentication, breached-password checks and monitoring, as described in [Cybersecurity Fundamentals](#/course/cybersecurity-fundamentals).
:::

## How a token bucket works

When you need your own limiter, for example inside a Durable Object for a strict per-user limit, the **token bucket** is the usual algorithm. Each client has a bucket with a maximum number of tokens (the burst size). Tokens refill at a steady rate. Each request takes one token; if the bucket is empty, the request is refused.

\`\`\`javascript
function take(bucket, now, capacity, refillPerSecond) {
  const elapsed = Math.max(0, now - bucket.updatedAt) / 1000;
  const tokens = Math.min(capacity, bucket.tokens + elapsed * refillPerSecond);
  if (tokens < 1) return { allowed: false, bucket: { tokens, updatedAt: now } };
  return { allowed: true, bucket: { tokens: tokens - 1, updatedAt: now } };
}
\`\`\`

The function takes \`now\` as a parameter instead of calling \`Date.now()\`. That makes it deterministic and trivially testable, and it is how the exercise is written. A token bucket allows short bursts up to \`capacity\` while enforcing the long-term average, which matches real usage better than a fixed window that resets abruptly on the minute.

## Where the state lives

The algorithm is only as strict as its storage:

| Storage | Strictness | Notes |
|---|---|---|
| Module-scope Map | None | Per isolate, lost on eviction |
| Rate limiting binding | Approximate, per location | Simple and fast |
| KV | Poor | Eventually consistent; 1 write per second per key |
| Durable Object per key | Strict, global | One object serialises every check for that key |

## Responding well

Return 429 with a problem body, and add a \`Retry-After\` header with the number of seconds until the client can try again. Well-behaved clients back off; badly behaved ones at least do not get your expensive work done for free. Apply the limit **before** the expensive part: before hashing a password, querying a database or calling a paid API.`,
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
- Otherwise return \`{ allowed: false, retryAfter, bucket }\` where \`retryAfter\` is the whole number of seconds (rounded up) until 1 token will be available.
- The returned \`bucket\` has the new \`tokens\` and \`updatedAt: now\`. Do not modify the input object.`,
            starter: "function take(bucket, now, capacity, refillPerSecond) {\n  return { allowed: true, retryAfter: 0, bucket };\n}",
            solution:
              "function take(bucket, now, capacity, refillPerSecond) {\n  const start = bucket || { tokens: capacity, updatedAt: now };\n  const elapsed = Math.max(0, now - start.updatedAt) / 1000;\n  const tokens = Math.min(capacity, start.tokens + elapsed * refillPerSecond);\n  if (tokens >= 1) {\n    return { allowed: true, retryAfter: 0, bucket: { tokens: tokens - 1, updatedAt: now } };\n  }\n  const retryAfter = Math.ceil((1 - tokens) / refillPerSecond);\n  return { allowed: false, retryAfter, bucket: { tokens, updatedAt: now } };\n}",
            tests: [
              { name: "new client starts full", check: "(() => { const r = take(null, 0, 3, 1); return r.allowed && r.bucket.tokens === 2; })()" },
              { name: "burst then refuse", check: "(() => { let b = null; const out = []; for (let i = 0; i < 4; i++) { const r = take(b, 0, 3, 1); out.push(r.allowed); b = r.bucket; } return JSON.stringify(out) === JSON.stringify([true, true, true, false]); })()" },
              { name: "retryAfter rounds up", check: "take({ tokens: 0, updatedAt: 0 }, 0, 3, 0.5).retryAfter === 2" },
              { name: "refills over time", check: "take({ tokens: 0, updatedAt: 0 }, 1500, 3, 1).allowed === true" },
              { name: "never exceeds capacity", check: "take({ tokens: 3, updatedAt: 0 }, 60000, 3, 1).bucket.tokens === 2" },
              { name: "clock going backwards adds nothing", check: "take({ tokens: 0, updatedAt: 5000 }, 1000, 3, 1).allowed === false" },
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
            "Key limits by user, API key, tenant or route rather than IP, and apply them before expensive work.",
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
            fix: "  const payload = await verifyJwtHS256(token, env.JWT_SECRET, Math.floor(Date.now() / 1000)); if (!payload) return new Response(\"Unauthorized\", { status: 401 });",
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
