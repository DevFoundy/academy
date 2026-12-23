Authentication tells you *who* is calling. Authorization decides *what they may do*, and in APIs that decision has to be made for every object, in every handler. It is the most common serious API flaw: the OWASP API Security Top 10 (2023) puts **API1:2023 Broken Object Level Authorization (BOLA)** first, and **API5:2023 Broken Function Level Authorization (BFLA)** fifth.

## BOLA: the right function, the wrong object

APIs pass object IDs around constantly: `/bookings/981`, `?invoiceId=77`, `{"cardId": "c_19"}`. BOLA happens when the handler loads the object by ID and returns or modifies it *without checking that the caller may access that particular object*:

```javascript
// Vulnerable: any logged-in user can read any booking by changing the number.
const booking = db.prepare("SELECT * FROM bookings WHERE id = ?").get(id);
if (!booking) return problem(res, 404, { title: "Not Found" });
return send(res, 200, booking);
```

Why is this so common?

- **Authentication feels like authorization.** "The route requires a valid token" is true and irrelevant. The attacker *has* a valid token, for their own account.
- **IDs feel secret.** They are not. They appear in URLs, logs, shared links, browser history and other API responses. Random IDs make guessing harder. They do not make access correct.
- **The check lives somewhere else.** The UI only shows your own bookings, so the API "doesn't need" to check. But the API is the boundary, and anyone can call it directly.

OWASP's guidance is that every function that accesses a data source using an ID from the client must check that the logged-in user is allowed to perform the action on that record.

## Put the check where it cannot be forgotten

The most robust pattern scopes the *query* by the caller's identity, so there is no code path that loads an object without the owner constraint:

@@include bookings-authz.mjs@@

This was run against a real SQLite database (`node:sqlite`) behind a real HTTP server:

- Alice reading her own booking gets `200`.
- Alice reading Bob's booking gets `404`, and the response body is byte-for-byte identical to reading a booking that does not exist. That is deliberate. A `403` would confirm that booking 11 exists. RFC 9110 explicitly allows `404` for a server that does not want to disclose existence.
- A member calling the admin delete route gets `403`, and the event survives. The admin gets `204`.

:::note node:sqlite naming
The examples use `Database` from `node:sqlite`. In Node.js 26.11 the class was renamed from `DatabaseSync`, which remains as a documentation-deprecated alias. On Node.js versions before 26.11 (from 22.13 onwards), import `DatabaseSync` instead. As of December 2026 the module has stability 1.2, Release candidate, and needs no flag.
:::

## BFLA: the wrong function

BFLA is the same mistake one level up: a regular user can call an *administrative function*. OWASP notes it often comes from complex role hierarchies and an unclear line between admin and regular endpoints. Typical shapes:

- `DELETE /admin/events/42` checks for a valid token but not for the admin role.
- `PATCH /users/me` accepts `{"role": "admin"}`. That is a mass-assignment route to BFLA, and Lesson 6's strict schema stops it.
- The admin UI is hidden, but the endpoints behind it are not protected.

Protect functions with **deny-by-default**: every route declares the permission it needs, and the router refuses a route that declares none.

## Scopes, roles and ownership together

Real decisions usually combine three questions:

1. **Does the client have the scope?** A token with `bookings:read` must not be able to cancel. If not, answer `403` with `error="insufficient_scope"` (RFC 6750).
2. **Does the user's role allow this function?** A member versus an organiser versus an admin. If not, answer `403`.
3. **Does the user have a relationship to this object?** They own the booking, or they organise the event it belongs to. If not, answer `404`, so existence stays hidden.

Write that decision as one small, pure function per resource type, such as `canReadBooking(user, booking)`, and test it exhaustively. It is the cheapest high-value test you will ever write. This lesson's exercise builds one.

## Checklist for every handler that takes an ID

- Is the ID from the client (path, query, body or header)? Then an object-level check is needed.
- Is the check in the query or immediately after the load, *before* any data is returned or changed?
- Do list endpoints filter by the caller too? `GET /bookings` must not return everyone's bookings.
- Do nested IDs get checked? `POST /bookings` with `{"eventId": "42"}` must check that event 42 is bookable *by this user*.
- Are there tests where user A tries to use user B's IDs? Automated "two users" tests catch most BOLA regressions.
