Every request costs CPU, memory, database time, bandwidth and sometimes money paid to a third party. OWASP's **API4:2023 Unrestricted Resource Consumption** covers APIs that let one client spend those resources without limit, whether by accident (a retry loop with no backoff) or on purpose (scraping, credential stuffing, denial of service). Rate limiting is one control. Bounding the cost of each individual request is the other.

## Token bucket

The token bucket is the most widely used rate-limiting algorithm because it allows short bursts while enforcing an average rate.

- Each client has a bucket holding at most `capacity` tokens.
- Tokens refill continuously at `refillPerSec`.
- Each request removes one token, or more for expensive operations. If there are not enough, the request is rejected.

@@include rate-limit.mjs@@

Passing `now` in as a function is what makes this testable. The test drove a fake clock through a real server. A capacity of 3 allowed a burst of 3 requests, and the fourth got `429` with `Retry-After: 2`. At 0.5 tokens per second, one token takes 2 seconds. A different API key was unaffected. Advancing the clock by 2 seconds allowed exactly one more request. After a long idle period, the bucket was full again but no fuller than capacity.

## 429 and Retry-After

`429 Too Many Requests` is defined in RFC 6585 §4. The response should explain the condition, MAY include `Retry-After`, and MUST NOT be stored by a cache. `Retry-After` can be a number of seconds or an HTTP-date. Return Problem Details like every other error, so clients can tell *your* `429` from a gateway's.

Well-behaved clients wait at least `Retry-After`, then retry with exponential backoff and jitter. A random spread stops every client retrying at the same instant.

:::note RateLimit header fields are still a draft (December 2026)
The IETF HTTPAPI working group is standardising headers that tell clients their quota *before* they hit the limit: `RateLimit-Policy`, which describes a quota (for example `RateLimit-Policy: burst;q=100;w=60`, meaning 100 units per 60-second window), and `RateLimit`, which reports what is left (for example `RateLimit: burst;a=50;w=30`, meaning 50 units available). The current text is *draft-ietf-httpapi-ratelimit-headers-12* (20 November 2026), which is an Internet-Draft, not an RFC. Field names and parameters have changed between revisions, and many APIs still send older, unstandardised `X-RateLimit-*` headers. If you emit the draft headers, pin and document the revision you follow.
:::

## Choosing limits and keys

- **Key by identity**: the API key or user ID for authenticated traffic. Use the IP address only for unauthenticated endpoints, and remember many users can share one IP behind a NAT or proxy.
- **Different limits for different costs.** Login and password-reset endpoints need tight limits to slow credential stuffing. A search endpoint that fans out to three services should cost more tokens than a cached `GET`.
- **Use shared state** across instances. An in-memory `Map` per process means three instances allow three times the limit. Production limiters usually keep buckets in Redis or at the gateway.
- **Limit business flows too.** OWASP **API6:2023 Unrestricted Access to Sensitive Business Flows** covers abuse that stays under technical limits, such as bots booking every seat at a popular event. That needs per-flow limits ("max 4 seats per user per event"), not just requests per second.

## Bound the cost of each request

Rate limits count requests. A single request can still be enormous. Cap every dimension:

- **Request body size** (`413`), as `readJson` does at 16 KB.
- **Page size**, clamped as in Lesson 13.
- **Query complexity**: limit the number of filters, `include` expansions and nesting depth.
- **Timeouts** on database queries and upstream calls, so one slow dependency cannot hold every worker.
- **Upload sizes and processing time** for files.

## The N+1 query problem

A handler for `GET /bookings` loads 50 bookings, then runs one query per booking to fetch its event: 1 + 50 queries. Each is fast, but the round trips add up, and the count grows with page size. Fixes:

```sql
-- One query: join, or fetch the related rows in a batch.
SELECT b.id, b.seats, e.id AS event_id, e.title
FROM bookings AS b JOIN events AS e ON e.id = b.event_id
WHERE b.user_id = ? ORDER BY b.id LIMIT 51;
```

Or collect the distinct `event_id` values and run one `WHERE id IN (…)` query. N+1 also happens across the network: a client that must call `GET /events/{id}` for each of 50 bookings is the same problem in your API design. Embed a small event summary in each booking, or offer `?include=event`, to remove those round trips.

## Payload size

Return only what clients need. Big responses cost serialisation time, bandwidth and client memory, and every extra field is one more you might leak (API3:2023). Use compression (`Content-Encoding: gzip` or `br`) for large JSON. Consider sparse fieldsets (`?fields=id,title`) for heavy resources. Always paginate.
