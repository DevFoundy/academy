Some operations take longer than any client should wait on an open connection: exporting a year of bookings, generating 5,000 tickets, running a refund through a payment provider. Holding a request open for minutes ties up connections, collides with proxy timeouts, and leaves the client unsure what happened when the connection drops. Model the work as a resource instead, and tell the client when it is done.

## 202 Accepted plus a status resource

RFC 9110 §15.3.3 defines `202 Accepted` for exactly this: the request was accepted for processing, but processing has not completed and might still fail. The response should describe the current status and point to a status monitor.

@@include exports-async.mjs@@

The flow, as tested against the running server:

```text
POST /exports                 -> 202  Location: /exports/0b7c…   {"state":"pending"}
GET  /exports/0b7c…           -> 200  Retry-After: 5             {"state":"pending"}
   ... a worker finishes ...
GET  /exports/0b7c…           -> 200                             {"state":"succeeded","result":{"href":"/files/export-1.csv"}}
```

Design notes:

- **The job is a real resource** with an ID, a state machine (`pending`, `running`, `succeeded`, `failed`), timestamps and, on failure, a Problem Details object explaining why.
- **Link to the result** rather than embedding it. The status resource stays small, and the file can have its own caching and authorization.
- **`Retry-After` on the status response** tells polling clients how long to wait. RFC 9110 defines `Retry-After` for `503` and redirects. Using it on `202` and `200` as a polling hint is a widespread convention, not something RFC 9110 specifies for those codes, so document it.
- **Make the `POST` idempotent** with an Idempotency-Key (Lesson 14). Otherwise a retried request starts a second export.
- **Authorize the status resource like any other.** `/exports/{id}` is an object ID, so the BOLA rules apply.

## Webhooks: let the server call the client

Polling is simple but wasteful. **Webhooks** reverse the direction: the client registers an HTTPS URL, and your API sends a `POST` there when something happens (`booking.confirmed`, `export.succeeded`). That makes *you* a client of somebody else's server, and the receiver must treat every incoming webhook as untrusted until proven otherwise.

### Signing and verifying

The sender computes an HMAC over the delivery ID, a timestamp and the exact raw body, using a secret shared with that subscriber. The receiver recomputes it and compares.

@@include webhooks.mjs@@

Each line defends against something, and each defence was tested:

- **HMAC over the raw bytes.** Verify *before* parsing JSON, against the body exactly as received. Re-serialising parsed JSON can change whitespace or key order and break the signature. A tampered body fails.
- **A timestamp in the signed data, plus a tolerance window** (5 minutes here). A captured delivery replayed an hour later fails, even though its signature is genuine.
- **The delivery ID in the signed data, plus a store of seen IDs.** This blocks replays *inside* the window. The seen-ID store only needs to remember IDs for slightly longer than the tolerance, because older deliveries are rejected by timestamp anyway.
- **Constant-time comparison** with `crypto.timingSafeEqual`, so response timing does not reveal how many bytes of a forged signature were right. It throws if the two buffers have different lengths, so check the length first. A truncated signature returns `false` instead of crashing the receiver.
- **Wrong secret, wrong ID, malformed header** all return `false`.

### Delivery semantics

- **At-least-once, not exactly-once.** Networks fail, so senders retry. Receivers must be idempotent, keyed on the delivery or event ID. The seen-ID check above doubles as deduplication.
- **Retry with backoff** on timeouts and `5xx`, for a bounded period, then mark the subscription unhealthy and tell its owner.
- **Acknowledge fast.** Receivers should verify, store the event, return `2xx`, and do the slow work asynchronously. A receiver that takes 30 seconds to answer will be retried while it is still working.
- **Order is not guaranteed.** `booking.cancelled` can arrive before `booking.confirmed`. Include a timestamp or version so receivers can ignore stale events, or send "thin" events that tell the receiver to `GET` the current state.

:::warning Webhook URLs are an SSRF surface
A subscriber chooses the URL, and your servers call it. An attacker can register `http://169.254.169.254/…` or an internal hostname and make your infrastructure call it. That is **API7:2023 Server Side Request Forgery** in the OWASP API Top 10. Require HTTPS, resolve the host and refuse private, loopback and link-local addresses, and send webhooks from an isolated network egress.
:::
