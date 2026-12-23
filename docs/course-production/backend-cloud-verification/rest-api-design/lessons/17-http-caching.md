The fastest request is one that never reaches your server. HTTP caching, specified in RFC 9111 (June 2022), lets browsers, CDNs and reverse proxies reuse responses safely. They can only do it if you tell them how. An API that sends no caching headers is not "uncached". It leaves the decision to heuristics in every cache along the way.

## Two kinds of cache

RFC 9111 distinguishes a **private cache**, which serves one user (typically the browser), from a **shared cache**, which serves many users (a CDN, a corporate proxy, your reverse proxy). The distinction is about *privacy*: a response with Alice's bookings must never be served from a shared cache to Bob.

## The directives you will actually use

| `Cache-Control` directive | Meaning (RFC 9111 §5.2.2) |
|---|---|
| `max-age=60` | Fresh for 60 seconds. Caches may reuse it without asking |
| `s-maxage=300` | Like `max-age`, but only for *shared* caches, and it overrides `max-age` there |
| `no-cache` | May be stored, but must be *revalidated* with the origin before every reuse |
| `no-store` | Must not be stored by any cache, private or shared |
| `private` | Only private caches may store it. Shared caches must not |
| `public` | Any cache may store it, even where it otherwise could not (for example with `Authorization`) |

The most common misunderstanding: **`no-cache` does not mean "don't cache"**. It means "check with me first", which is perfect with ETags. For sensitive data that must not be written to disk anywhere, the directive is `no-store`.

## Authenticated responses and shared caches

RFC 9111 §3.5 says a shared cache must not reuse a response to a request with an `Authorization` header unless the response explicitly allows it with `public`, `s-maxage` or `must-revalidate`. That is a safety net, but do not rely on defaults. For per-user API responses, say what you mean:

- Per-user data: `Cache-Control: private, no-cache` or `private, max-age=0`, which lets the browser revalidate cheaply with an ETag. Use `no-store` for highly sensitive data.
- Public data, the same for everyone (event listings, venue pages): `Cache-Control: public, max-age=60`, perhaps with a longer `s-maxage` for your CDN.

Adding `public` to a response that depends on *who* asked is how account pages end up served to strangers.

## Validation: ETag, If-None-Match and 304

When a cached response is stale, the cache can *revalidate* instead of downloading it again. It sends the stored ETag in `If-None-Match`. If nothing changed, the server answers `304 Not Modified` with no body (RFC 9110 §15.4.5), and the cache reuses its copy. RFC 9110 §13.1.2 says `If-None-Match` uses **weak** comparison, so `W/"abc"` and `"abc"` match.

@@include conditional-get.mjs@@

Tested against a running server: the first request got `200` with an ETag, `public, max-age=60` and a `Vary` header. Sending the ETag back gave `304` with an empty body. A list containing the weak form of the tag also gave `304`. After the event changed, the same ETag got `200` and a new tag.

Notes on this design:

- **A content hash as ETag** is simple and always correct, but you still build the full response to hash it. You save bandwidth, not CPU. A version column, as in Lesson 15, can answer `304` before loading the whole object.
- **Send the same caching headers on the `304`** as on the `200`, so caches refresh their metadata.

## Vary: the cache key

A cache normally keys on method and URL. If your response depends on a request header, for example `Accept-Language` for localised titles or `Accept-Encoding` for gzip, you must say so with `Vary` (RFC 9111 §4.1). Otherwise a cache can serve the Japanese response to a French client. Two rules:

- `Vary` on every header the response *really* depends on.
- Do **not** `Vary: Authorization` as a way to cache per-user data in a shared cache. Use `private` instead. Varying on high-cardinality headers fills caches with single-use entries.

## What should not be cached

- Responses to unsafe methods. In practice caches do not store `POST`, `PATCH` or `DELETE` responses. A successful unsafe request also *invalidates* cached responses for the target URL in caches that see it (RFC 9111 §4.4).
- Error responses that are temporary. `429` and `428` responses MUST NOT be stored by a cache (RFC 6585).
- Anything containing credentials, one-time tokens or personal data in a shared cache.

:::tip Measure before tuning
Caching makes data stale *by design*. For each resource, decide how stale is acceptable (event title: a minute; seat availability: zero) and set `max-age` accordingly. Then check hit rates in your CDN. A cache that never hits is just added complexity.
:::
