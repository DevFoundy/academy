Every API eventually returns errors. Without a standard shape, each endpoint invents its own: `{"error": "bad"}` here, `{"message": ..., "code": 17}` there, an HTML error page from the proxy somewhere else. Clients end up with a special case per endpoint. RFC 9457, *Problem Details for HTTP APIs*, published in July 2023 and obsoleting RFC 7807, gives you one shape for all of them.

## The format

A problem details response uses the media type `application/problem+json` (there is also `application/problem+xml`). The body is a JSON object with five standard members, all optional:

| Member | Meaning |
|---|---|
| `type` | A URI reference identifying the *kind* of problem. Clients use it as the primary identifier. If absent, it is assumed to be `"about:blank"` |
| `title` | A short, human-readable summary of the problem type. It should not change between occurrences, except for localisation |
| `status` | The HTTP status code, as a number. It is advisory, so it must match the real status line |
| `detail` | A human-readable explanation of *this* occurrence, focused on helping the client fix the problem |
| `instance` | A URI reference identifying this specific occurrence, such as a support or log reference |

When `type` is `about:blank`, the problem has no meaning beyond the status code, and the `title` should be the standard reason phrase ("Not Found", "Unprocessable Content").

For errors that clients need to handle specifically, define your own problem types with a URI you control:

```json
{
  "type": "https://api.example.test/problems/event-full",
  "title": "Event is full",
  "status": 409,
  "detail": "Only 3 seats remain for event 42; you asked for 4.",
  "instance": "/bookings/requests/7f3c",
  "remainingSeats": 3
}
```

`remainingSeats` is an **extension member**. The RFC allows problem types to add members, and clients MUST ignore extensions they do not recognise. That is what lets you add fields later without breaking anyone. The `errors` array of field pointers from Lesson 6 is another extension.

:::tip Make the type URI resolve
The `type` URI does not have to be fetchable, but it is good practice if it leads to human-readable documentation. Treat type URIs as part of your contract: once published, they are identifiers that clients `switch` on.
:::

## What not to put in a problem

RFC 9457's security considerations warn against exposing implementation details such as a stack dump through the HTTP interface. `detail` is for the client's next step, not for your debugging. Compare:

- Leaky: `"detail": "SQLITE_CONSTRAINT: UNIQUE failed: bookings.user_id, bookings.event_id at /srv/app/db.js:42"`. It reveals your database engine, schema and file layout.
- Helpful: `"detail": "You already have a booking for this event."` with `type` `.../problems/duplicate-booking` and `status` `409`.

Keep the full error, with stack and query, in your server logs, correlated with the `instance` value or a request ID.

## The shared helpers

Every server example in this course uses these helpers. They were executed in every module's test suite.

@@include http-helpers.mjs@@

How it fits together:

- Handlers **throw** `HttpError` for expected failures, such as a validation problem, a missing precondition or a rate limit. They never format error bodies themselves, so every error has the same shape.
- `withErrors` turns an `HttpError` into a Problem Details response, including any extra headers such as `Retry-After` or `WWW-Authenticate`.
- Anything *else* thrown is a bug or an outage. The client gets a bare `500` with `title: "Internal Server Error"` and nothing more. The real error goes to the log function. A test checks that a thrown `SQLITE_CONSTRAINT …` message reaches the log and not the response.
- `readJson` enforces the media type (`415`), a size limit (`413`) and JSON syntax (`400`) in that order, before any business logic sees the body.

## Errors from other layers

Your Node process is not the only thing that can answer. A reverse proxy might return an HTML `502`, and a gateway might return its own `429`. Clients should therefore check the `Content-Type` before parsing an error body as Problem Details, and fall back to the status code alone. When you control the gateway, configure it to emit `application/problem+json` too. One error format end to end is worth the configuration effort.

:::note Status in two places
The `status` member duplicates the status line on purpose. It survives when a body is logged or forwarded without its headers. The RFC notes that generic HTTP software will not look at it, so the real status line is what counts. Always make them match.
:::
