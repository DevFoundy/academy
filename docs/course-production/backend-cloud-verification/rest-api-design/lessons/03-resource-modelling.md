A resource is anything a client needs to name, read or change: an event, a booking, a refund, a monthly report, an export job. A good resource model makes the API predictable. Once a client has seen `/events/42`, it can guess how `/bookings/981` behaves. A poor model leaks your database tables, or your internal function names, into a public contract that you then cannot change.

## Model the domain, not the tables

The most common mistake is to expose one resource per table and one field per column. Your schema is an implementation detail. It will change as you normalise, denormalise, split services or add caching. Ask instead: what does a *client* need to do?

For an event-booking service, the client's view might be:

| Resource | URL | Notes |
|---|---|---|
| Event collection | `/events` | Public, filterable list |
| Event | `/events/{eventId}` | Title, venue, capacity, start time |
| A user's bookings | `/bookings` | Implicitly "mine": scoped by the caller's identity |
| Booking | `/bookings/{bookingId}` | Seats, status |
| Cancellation | `/bookings/{bookingId}/cancellation` | Created once; has a reason and a refund |
| Export job | `/exports/{exportId}` | Long-running; see Lesson 16 |

Notice that `/bookings` is not `/users/{userId}/bookings`. If the caller can only ever see their own bookings, putting a user ID in the path invites a client to try somebody else's. The identity comes from the credential, not from the URL. Admin tooling can have a separate, separately-authorized route.

## URL conventions that age well

- **Plural nouns for collections**, then an identifier: `/events/42`. Verbs belong in methods, not paths. `POST /createEvent` duplicates what `POST /events` already says.
- **Lowercase, hyphenated path segments**: `/gift-cards`, not `/giftCards` or `/gift_cards`. Paths are case-sensitive, so pick one style and keep it.
- **Shallow nesting.** Nest only to express real containment, and stop at one level: `/events/42/sessions` is fine. `/venues/3/events/42/sessions/7/speakers/2` forces clients to know four IDs to address one speaker. Once a child has a globally unique ID, give it a top-level URL (`/speakers/2`) and link to it.
- **Opaque, non-guessable identifiers for anything private.** Sequential integers are convenient, but they reveal volume ("we are booking 981") and make enumeration trivial. Random IDs do *not* replace authorization (Lesson 11), but they remove an easy reconnaissance step. Many teams use UUIDs or prefixed random strings, such as `bkg_7Q2x…`, for private resources.
- **Query strings for filtering, sorting and pagination**, not for identity: `/events?city=osaka&sort=startsAt`. Never put secrets in the query string. URLs end up in logs, browser history and `Referer` headers.

## Actions that are not CRUD

Real domains have verbs: *cancel*, *refund*, *publish*, *check in*. Three patterns cover almost all of them:

1. **A state field changed with PATCH**, when the action is a simple transition the client is allowed to make: `PATCH /events/42` with `{"status": "published"}`. Validate the transition on the server (draft → published is allowed; cancelled → published is not), and answer `409 Conflict` when the current state forbids it.
2. **A sub-resource created with POST**, when the action has its own data or history: `POST /bookings/981/cancellation` with `{"reason": "illness"}`. You can later `GET` the cancellation to see when it happened and the refund issued.
3. **A controller resource**, when the action spans resources and fits neither pattern: `POST /bookings/981/transfer` with `{"toEventId": "57"}`. Use this sparingly. It is honest RPC, and it is better than pretending.

## A router that knows "not found" from "not allowed"

Your router is where resource modelling meets HTTP. If the *path* matches no resource, the answer is `404 Not Found`. If the path matches but the *method* is not supported, the answer is `405 Method Not Allowed`. RFC 9110 §15.5.6 says the server MUST send an `Allow` header listing the methods the resource does support. Clients and tools use it to discover what they can do.

```javascript
const routes = [
  { method: "GET", pattern: "/events/:eventId" },
  { method: "PATCH", pattern: "/events/:eventId" },
];
// GET    /events/42  -> matched, params { eventId: "42" }
// DELETE /events/42  -> 405, Allow: GET, PATCH
// GET    /venues/1   -> 404
```

In this lesson's exercise you write that matcher as a pure function over plain objects.

:::tip Design review question
For every URL in your design, ask: "Could a client guess another valid URL from this one, and what would stop them using it?" If the honest answer is "nothing", you have found an authorization requirement, not a naming problem.
:::
