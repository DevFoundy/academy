A status code is the first thing every piece of software in the path reads: the client library, the retry logic, the load balancer's health counters, your dashboards. Get it right and clients can react without parsing your error text. Get it wrong, for example `200 {"success": false}`, and every tool between you and the client misreports what happened.

## The classes carry most of the meaning

- **2xx**: it worked. **4xx**: the client should change something before trying again. **5xx**: the server failed, and the same request might succeed later.
- Retry logic usually keys on the class. Retrying a `422` will fail forever. Not retrying a `503` gives up too early.
- So the most important rule is: never report a client error as `5xx`, and never report a server failure as `4xx`.

## Success codes worth using precisely

**201 Created** (RFC 9110 §15.3.2): a new resource exists. The primary resource is identified by the `Location` header if present. Send `Location: /events/7`, and usually the new representation in the body, so the client does not need a second request.

**202 Accepted** (§15.3.3): accepted for processing, but not finished, and it might still fail. The RFC calls it "intentionally noncommittal". The body should describe the current status and point to a status monitor. Lesson 16 builds one.

**204 No Content** (§15.3.5): success with nothing to send back. It is typical for `DELETE`, or a `PUT` where echoing the body is pointless. A 204 has no body at all, so do not send `{}`.

## Client errors that clients can act on

| Code | Means | Example |
|---|---|---|
| 400 Bad Request | Cannot parse or process the request at all | Malformed JSON, invalid cursor |
| 401 Unauthorized | No valid credentials | Missing or expired token. MUST include `WWW-Authenticate` (§15.5.2) |
| 403 Forbidden | Authenticated, but not permitted | A member calling an admin-only function |
| 404 Not Found | No such resource, *or* the server won't disclose that one exists | Someone else's booking |
| 405 Method Not Allowed | Resource exists, method doesn't apply | `PUT /events`. MUST include `Allow` |
| 409 Conflict | Request conflicts with the current state | Publishing a cancelled event |
| 412 Precondition Failed | A conditional header such as `If-Match` evaluated false | Lost-update protection (Lesson 15) |
| 413 Content Too Large | Body exceeds your limit | A 2 MB "note" |
| 415 Unsupported Media Type | Body is in a format you don't accept | `text/plain` to a JSON endpoint |
| 422 Unprocessable Content | Syntax is fine, content is not acceptable | `seats: 0`, unknown field |
| 428 Precondition Required | You require a conditional request | `PATCH` without `If-Match` (RFC 6585) |
| 429 Too Many Requests | Rate limited | RFC 6585. `Retry-After` MAY be included |

**400 vs 422.** RFC 9110 §15.5.21 defines 422 for a request whose content type is understood and whose syntax is correct, but which "was unable to process the contained instructions". A practical, widely used split: unparseable JSON or a broken cursor gets `400`, and well-formed JSON that fails your schema or business rules gets `422`. Whichever you choose, document it and be consistent.

**401 vs 403 vs 404.** `401` means "I don't know who you are". `403` means "I know who you are, and you can't do this". For objects that belong to other users, RFC 9110 §15.5.4 lets a server that wishes to hide a resource's existence answer `404` instead of `403`. For a booking, that is usually right. Answering `403` to `GET /bookings/982` confirms that booking 982 exists, which leaks information. Keep `403` for *functions* the caller can see but may not use.

## A worked handler

This Node.js server, built with `node:http` and the shared helpers from Lesson 7, returns the codes above. Each code was checked with `node:test` against a running server.

@@include events-status.mjs@@

Things to notice:

- `readJson` (Lesson 7) throws `415`, `413` or `400` before any business logic runs.
- A blank title is well-formed JSON that breaks a rule, so the handler answers `422`, not `400`.
- `201` comes with `Location`, and `405` comes with `Allow`.
- `DELETE` returns `204` even when the event is already gone. Some APIs return `404` the second time. Both are defensible because the *state* is the same. Pick one and document it.

:::warning Do not invent codes
Custom codes like `460`, or reusing `418` as a joke, confuse every generic tool. If no specific code fits, use the class's generic code (`400` or `500`) and put the detail in a Problem Details body (Lesson 7).
:::
