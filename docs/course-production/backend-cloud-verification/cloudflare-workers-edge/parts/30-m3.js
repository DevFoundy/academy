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
KV has no queries, no transactions and no atomic increment. Two Workers that each read a counter, add one and write it back will lose updates, and the 1-write-per-second limit per key makes hot counters fail outright. For counters, use a Durable Object. For relational data, use D1.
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
    "SELECT target FROM links WHERE slug = ? AND (expires_at IS NULL OR expires_at > ?)"
  ).bind(slug, Date.now()).first();
  if (!row) return null;
  ctx.waitUntil(env.LINK_CACHE.put(\`link:\${slug}\`, row.target, { expirationTtl: 300 }));
  return { target: row.target, source: "d1" };
}
\`\`\`

In the verified integration test, the first redirect was served from D1 and the second from KV. The TTL bounds how stale a cached entry can get, and the write happens in \`waitUntil\` so the user does not wait for it. When a link is deleted, the shortener deletes the KV key too, but remember that other locations may keep serving the cached value until it propagates or expires. Design for that: a short TTL is the safety net.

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
              "KV is ideal for read-heavy data that tolerates staleness. Counters and one-time actions need atomic, strongly consistent updates (a Durable Object), and queries by several fields need a relational store (D1).",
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

D1 follows SQLite's parameter rules. \`?1\`, \`?2\` and so on refer to bind arguments by position, which lets you reuse a value. A bare \`?\` also works, though the docs call it discouraged.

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
  env.DB.prepare("INSERT INTO users (email, name) VALUES (?, ?)").bind("batch@example.com", "Batch"),
  env.DB.prepare("INSERT INTO users (email, name) VALUES (?, ?)").bind("batch@example.com", "Dup"),
]);
\`\`\`

The second insert violates the UNIQUE constraint, so the batch throws, and the lab Worker then counted **zero** rows for that email: the first insert was rolled back too. That matches the [D1 database docs](https://developers.cloudflare.com/d1/worker-api/d1-database/), which say a failed batch leaves none of its changes in place. One subtlety from the same page: an UPDATE that matches no rows is not a failure, so it does not roll the batch back.

## Migrations

Schema changes live in numbered SQL files in a \`migrations/\` folder. Wrangler records which ones have been applied in a \`d1_migrations\` table:

\`\`\`bash
npx wrangler d1 migrations create edge-lab-db add_plan   # creates migrations/0002_add_plan.sql
npx wrangler d1 migrations apply edge-lab-db --local      # applies pending files locally
\`\`\`

\`\`\`sql
-- migrations/0002_add_plan.sql
ALTER TABLE users ADD COLUMN plan TEXT NOT NULL DEFAULT 'free';
\`\`\`

Applying migrations locally ran both files and marked them done. Migrations are forward-only scripts, so treat a migration that has reached production as immutable and fix mistakes with a new one. When code and schema change together, deploy the schema change first in a form the old code tolerates, such as a new column with a default.

## SQLite dialect notes

D1 speaks SQLite, which differs from PostgreSQL in ways that bite:

- Types are flexible: a column declared \`INTEGER\` will store a string unless you add a \`CHECK\` constraint.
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

Use \`ON CONFLICT(slug) DO NOTHING\` and \`ON CONFLICT(slug) DO UPDATE\`. Expected final rows: \`blog | https://blog.example.com/ | 2\` and \`docs | https://developers.cloudflare.com/ | 0\`.`,
            starter:
              "CREATE TABLE links (slug TEXT PRIMARY KEY, target TEXT NOT NULL, clicks INTEGER NOT NULL DEFAULT 0);\nINSERT INTO links (slug, target) VALUES ('docs', 'https://developers.cloudflare.com/');\nINSERT INTO links (slug, target, clicks) VALUES ('blog', 'https://blog.example.com/', 1);\n-- 1. insert docs again with target 'https://example.com/' but keep the original\n-- 2. insert blog again so that its clicks becomes 2\n-- 3. select slug, target, clicks ordered by slug\n",
            solution:
              "CREATE TABLE links (slug TEXT PRIMARY KEY, target TEXT NOT NULL, clicks INTEGER NOT NULL DEFAULT 0);\nINSERT INTO links (slug, target) VALUES ('docs', 'https://developers.cloudflare.com/');\nINSERT INTO links (slug, target, clicks) VALUES ('blog', 'https://blog.example.com/', 1);\nINSERT INTO links (slug, target) VALUES ('docs', 'https://example.com/') ON CONFLICT(slug) DO NOTHING;\nINSERT INTO links (slug, target, clicks) VALUES ('blog', 'https://blog.example.com/', 1) ON CONFLICT(slug) DO UPDATE SET clicks = clicks + 1;\nSELECT slug, target, clicks FROM links ORDER BY slug;",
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
              fix: "  return env.DB.prepare(\"SELECT id, name FROM users WHERE email = ?\").bind(clean).first();",
              explain: "Interpolating input into SQL text allows injection. Pass the value with bind so it is never parsed as SQL.",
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
            "batch runs statements in one transaction, so a failure rolls back all of them.",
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

The comparison rules come from [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110#name-if-none-match): \`If-None-Match\` can list several ETags separated by commas, \`*\` matches any existing representation, and a weak ETag prefix \`W/\` is ignored for this comparison.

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
          body: `KV is fast but eventually consistent. D1 is consistent but is one database shared by everyone. Some problems need something different: **one authoritative place** for a specific thing, such as a chat room, a document being edited, a user's rate-limit counter or a seat map, that every request can reach and that processes updates one at a time. That is a **Durable Object**.

## The model

The [Durable Objects overview](https://developers.cloudflare.com/durable-objects/concepts/what-are-durable-objects/) describes four properties that matter:

- **Globally unique by name.** \`getByName("room-a")\` always reaches the same object, wherever the request comes from.
- **Single-threaded.** An object handles its events one at a time, cooperatively, like JavaScript in a browser. There are no data races inside one object.
- **Private, strongly consistent, transactional storage.** Each object has its own storage that only it can access.
- **Placed near first use.** An object is created close to where it is first requested, and stays there.

Single-threaded execution is the feature, not a limitation. A read-modify-write that loses updates in KV is safe inside one Durable Object, because no other request runs in the middle of it.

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
| Relational data, queries by several fields | D1 | SQL, indexes, transactions via batch |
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
              ["Remaining stock for a flash sale that must never oversell", "Durable Objects"],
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
              "Write each sale to R2 as its own object keyed by the seat",
            ],
            answer: 2,
            feedback: [
              "KV is eventually consistent; two buyers can both see the seat as free.",
              "Module scope differs per isolate and location, so buyers see different maps.",
              "Correct: one object per event serialises the sales, so a seat can be taken only once.",
              "Separate objects give no atomic check-and-set across concurrent buyers.",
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
