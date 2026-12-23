Networks fail in the worst possible place: *after* the server did the work but *before* the client heard about it. The client sees a timeout and does not know whether the booking exists. If it retries a plain `POST /bookings`, the customer may be charged twice. If it does not retry, the booking may be lost. Idempotency keys let the client retry safely.

## The idea

The client generates a unique key for each *logical* operation, such as a random UUID, and sends it with the request:

```text
POST /bookings
Idempotency-Key: "6f1c6a1e-6c7e-4b8e-9a51-2a1e0f6f3b9d"
Content-Type: application/json

{"eventId": "42", "seats": 2}
```

The server remembers the key together with the outcome. A retry with the same key returns the *stored* outcome instead of running the operation again. A request with a new key is a new operation.

:::note Standards status, as of December 2026
The `Idempotency-Key` header is specified in an IETF Internet-Draft, *draft-ietf-httpapi-idempotency-key-header*. Its latest revision is -09, dated 21 November 2026, and it is a working-group document of the HTTPAPI WG. It is **not an RFC**, so details may change. The draft defines the value as a Structured Field String, which is why it is quoted above. The draft's implementation-status section lists APIs that already used the header, such as Stripe and Adyen, so expect variations, including unquoted values.
:::

## The behaviour the draft describes

- **Missing key** on an operation that requires one: `400 Bad Request`, with a problem body explaining what is needed.
- **Same key, same request, already completed**: return the result of the original request, as if it had just completed.
- **Same key, original still in progress**: `409 Conflict`. The client should retry later.
- **Same key, different request body**: `422 Unprocessable Content`. The client is reusing a key for a different operation, which is a client bug. Detecting this needs a *fingerprint* of the request, such as a hash of method, path and body.
- Keys are scoped by the server, typically per account or per API key, and expire after a documented period.

## An implementation on SQLite

@@include idempotency.mjs@@

The handler wraps the real work:

```javascript
const result = await withIdempotency(db,
  { userId: user.id, key: req.headers["idempotency-key"], print: fingerprint("POST", "/bookings", input) },
  async () => {
    const id = insertBooking(user.id, input);
    return { status: 201, body: { id, ...input }, headers: { Location: `/bookings/${id}` } };
  });
send(res, result.status, result.body, result.headers);
```

The tests ran this behind a real HTTP server and checked each rule:

- A retry with the same key returned an identical `201` body and `Location`, and the bookings table still had one row.
- The same key from a *different user* was independent.
- A missing key gave `400`, and a reused key with `seats: 3` instead of `2` gave `422`.
- A duplicate sent while the first request was held mid-operation got `409`, and the first request then completed normally.
- An operation that threw left no key row behind, so the client could retry.

## Why each design decision matters

**Claim the key atomically, before doing the work.** `INSERT … ON CONFLICT DO NOTHING` on a primary key means only one request can win the claim. Checking with `SELECT` and *then* inserting has a race window where two concurrent retries both see "no key" and both book. In PostgreSQL the same pattern works with `ON CONFLICT DO NOTHING` too. The [PostgreSQL course](#/course/postgresql-engineering) covers the transaction details.

**Store the response, not just "done".** A retry must get the same answer as the original, including the new resource's ID and `Location`, or the client cannot continue.

**Release the key on failure, before committing anything.** If the operation failed without side effects, the client should be able to retry with the same key. If it failed *after* side effects, such as a payment captured but the booking insert failed, you need a transaction or a recorded outcome. Deleting the key there would allow a double charge. Keep the operation and the key update in one database transaction when they share a database.

**Scope and expire keys.** Scope by user so two customers' UUIDs can never collide. Expire rows after a documented window, such as 24 hours. A periodic `DELETE … WHERE created_at < ?` keeps the table small.

**Fingerprint carefully.** Hash a *canonical* form of the request. The example hashes the parsed and validated input, so whitespace differences do not matter. Field order still does, so either sort keys or hash the parsed object consistently.

## The client side

- Generate the key **once per user intent**, such as one click of "Book", and reuse it for every retry of that intent.
- Retry only on network errors, `409`, `429` and `5xx`, with exponential backoff and jitter. Never retry `400` or `422` unchanged.
- Never reuse a key for a different request.

:::tip Prefer natural idempotency when you have it
If the client can choose the resource ID, `PUT /bookings/{clientGeneratedId}` is idempotent by HTTP semantics, with no extra table. Idempotency keys are for operations that must be `POST`.
:::
