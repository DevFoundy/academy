No collection endpoint should return "everything". Collections grow, and an endpoint that returns 50 rows in development returns 500,000 in production, along with the memory, latency and bill that come with them. Pagination is a correctness and availability feature, not a nicety. OWASP lists the failure to limit response sizes under API4:2023, Unrestricted Resource Consumption.

## Offset pagination and its two problems

The familiar version is `GET /events?limit=20&offset=40`, implemented with `LIMIT 20 OFFSET 40`. It is simple, and it lets clients jump to "page 37". But:

1. **It gets slower the deeper you go.** To skip 100,000 rows, the database still has to walk past them. Deep pages cost the most, and crawlers love deep pages.
2. **It is unstable under writes.** If a row is inserted before your current position while you page, every later row shifts by one. You see one row twice. If a row is deleted, you skip one. For a feed or a sync job, that is a real bug.

## Keyset (cursor) pagination

Keyset pagination remembers *where you stopped*, not how many rows you skipped: "give me 20 events that sort after (startsAt = 2027-01-03T18:00Z, id = 812)". With an index on the sort columns, every page costs the same, and inserts elsewhere cannot shift your position. Two rules make it correct:

- **The sort key must be unique**, so add a tiebreaker. Many events start at 18:00, so order by `(starts_at, id)`, never by `starts_at` alone. Otherwise rows with equal timestamps can be skipped or repeated at page boundaries.
- **The cursor must be opaque to clients.** Encode the position (here base64url of a small JSON object). Clients must pass it back unchanged and must not build or parse it. That leaves you free to change what is inside.

@@include list-events.mjs@@

The test for this code ran against SQLite through a real HTTP server. It walked 25 events in pages of 7 by following `Link` headers. It inserted a new early event *mid-walk*, and asserted that every original row appeared exactly once, in order, across 4 pages. It also checked that a garbage cursor and an unknown city give `400`, that `limit=-5` is clamped to 1, and that `limit=1000` is clamped to 100.

Points worth copying:

- **Fetch `limit + 1` rows.** The extra row tells you whether a next page exists without a separate `COUNT(*)`.
- **Row-value comparison** `(starts_at, id) > (:s, :i)` expresses "after this position" in one predicate. SQLite and PostgreSQL both support it. For more on indexes, see [Databases and SQL](#/course/databases-sql).
- **Clamp the limit** on both sides. A negative `LIMIT` in SQLite means "no limit", so `limit=-5` without clamping would return the whole table.
- **Validate the cursor** and answer `400` for anything that does not decode to the expected shape. An opaque cursor is still untrusted input.

:::warning Opaque is not secret
base64url is an encoding, not encryption. Anyone can decode the cursor and see `{"s":"2027-01-03T18:00:00Z","i":7}`. Never put anything sensitive in a cursor. If tampering matters, for example a cursor that encodes a filter the user is not allowed to change, sign it with an HMAC.
:::

## Linking pages with RFC 8288

`Link` headers (RFC 8288, Web Linking) let clients follow pages without building URLs:

```text
Link: </events?limit=7&cursor=eyJzIjoiMjAyNy0wMS0wMiIsImkiOjIwfQ>; rel="next"
```

`next`, `prev`, `first` and `last` are registered relation types in the IANA Link Relations registry. Many APIs also put `next` in the JSON body for clients that find headers awkward. Do both if you like, but make them agree.

## Filtering and sorting: allow-lists only

Filters and sort orders are where injection and performance problems sneak back in:

- **Never interpolate a sort field or direction into SQL.** `ORDER BY ${req.query.sort}` is SQL injection, and placeholders cannot bind identifiers. Map allowed values to fixed SQL fragments: `{ startsAt: "starts_at", title: "title" }`. Reject anything else with `400`.
- **Allow-list filter fields and values** where the set is small (the `CITIES` set above). Bind values as parameters where it is not.
- **Only offer sorts you can index.** Every sort the API offers is a promise that it will perform well. A sort on an unindexed column over a large table is a denial-of-service lever.
- **Combine filters with the cursor carefully.** A cursor is only valid for the filter and sort it was created with. Either encode the filter in the cursor and reject mismatches, or document that clients must keep sending the same filter, as this example does.

## Total counts

Clients often want "showing 1 to 20 of 4,312". An exact `COUNT(*)` on a large filtered table can cost more than the page itself. Offer it only when it is cheap, make it opt-in (`?include=total`), or return an estimate clearly labelled as one.
