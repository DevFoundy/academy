Two organisers open the same event in their dashboards. Alice changes the title, and Bob changes the capacity. Each client sends the whole edited event. Whoever saves second silently overwrites the other's change. This is the **lost update** problem. Nothing errors, nothing is logged, and the data is simply wrong. HTTP has had a standard fix for decades: entity tags and conditional requests.

## ETags in one paragraph

An `ETag` response header is a *validator*: an opaque string that changes whenever the representation changes (RFC 9110 §8.8.3). It can be **strong** (`"v7"`), meaning byte-for-byte identical content, or **weak** (`W/"v7"`), meaning semantically equivalent content. How you compute it is up to you. A version counter, an update timestamp or a content hash all work, as long as it changes on every write.

## Conditional writes with If-Match

The client sends back the ETag it last saw:

```text
GET /events/1                      ->  200  ETag: "v1"
PATCH /events/1  If-Match: "v1"    ->  200  ETag: "v2"     (Alice wins)
PATCH /events/1  If-Match: "v1"    ->  412 Precondition Failed   (Bob's view is stale)
```

RFC 9110 §13.1.1 says a server MUST use the **strong comparison** for `If-Match`. A weak tag never matches, and `If-Match: *` matches any current representation. When the condition is false, the server can answer `412 Precondition Failed`. Bob's client then re-reads the event, shows him Alice's change, and lets him reapply his own. Nobody's work disappears silently.

What if a client does not send `If-Match` at all? Then you are back to last-write-wins. RFC 6585 defines **`428 Precondition Required`** for servers that insist on conditional requests. Its purpose is to avoid exactly this lost-update problem.

## An implementation

This server uses a `version` column as the ETag source and JSON Merge Patch from Lesson 2 as the patch format.

@@include event-concurrency.mjs@@

The test played the Alice-and-Bob story against a running server. A `PATCH` with no `If-Match` got `428`. Alice's patch with `"v1"` got `200` and the new ETag `"v2"`. Bob's patch with the stale `"v1"` got `412`. A weak `W/"v2"` also got `412` because of strong comparison. A list `"v9", "v2"` matched, `*` passed the precondition, and the final state contained Alice's title and the later capacity, with no lost update.

## Check-then-act is not enough on its own

Look closely at the handler. It compares the ETag *and then* runs:

```sql
UPDATE events SET title = ?, capacity = ?, version = version + 1
WHERE id = ? AND version = ?
```

Why both? Between reading the row and writing it, another request could commit. If the `UPDATE` only said `WHERE id = ?`, two requests that both passed the `If-Match` check could both write, which is the lost update again in a smaller window. Putting the version in the `WHERE` clause makes the write a **compare-and-set**. Zero changed rows means someone else won, so we answer `412`. The header check gives a fast, clear answer. The `WHERE` clause gives correctness.

This is **optimistic** concurrency: no locks are held while the user thinks, and conflicts are detected at write time. It suits APIs well, because HTTP requests are independent and a user may take minutes between read and write. Pessimistic locking (`SELECT … FOR UPDATE`) holds a database lock and only makes sense *within* a single short request. Locking and isolation levels are covered in the [PostgreSQL course](#/course/postgresql-engineering).

## Precondition order and other conditionals

RFC 9110 §13.2.2 fixes the order in which a server evaluates preconditions: `If-Match`, then `If-Unmodified-Since`, then `If-None-Match`, then `If-Modified-Since`, then `If-Range`. For write APIs, `If-Match` is the one that matters. `If-None-Match: *` on a `PUT` means "create only if it does not already exist", which is handy for client-chosen IDs. `If-None-Match` on `GET` powers caching, as Lesson 17 shows.

## Design notes

- **Return the ETag on every read and every successful write**, so the client always holds a fresh one.
- **Make the 412 actionable**: say in the Problem Details `detail` that the resource changed, and consider including the current ETag in the response.
- **Expose the ETag to browsers.** For cross-origin browser clients, list `ETag` in `Access-Control-Expose-Headers`, or the client's JavaScript cannot read it.
- **Unknown fields in a merge patch.** This example ignores fields it does not store. A production API should reject them with `422`, using the strict schema from Lesson 6.
