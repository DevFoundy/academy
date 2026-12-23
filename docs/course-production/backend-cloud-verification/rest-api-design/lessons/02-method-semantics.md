HTTP methods are promises. When a client, a proxy or a retry library sees `GET` or `PUT`, it assumes certain things about what will happen on the server. If your handler breaks those promises, generic software will do the wrong thing on your behalf. The definitions live in RFC 9110, HTTP Semantics, section 9.

## Three properties

**Safe** (RFC 9110 §9.2.1): the method is essentially read-only. The client does not request, and does not expect, any state change. The safe methods are `GET`, `HEAD`, `OPTIONS` and `TRACE`. A server may still log the request or count it, but the *client* is not asking for a change and is not responsible for one. Crawlers, link prefetchers and caches rely on this. A `GET /bookings/9/cancel` link will eventually be "clicked" by something that is not a person.

**Idempotent** (§9.2.2): sending the same request once or ten times has the same *intended effect* on the server. `PUT`, `DELETE` and all safe methods are idempotent. This is what lets a client retry automatically after a timeout, when it cannot know whether the first attempt arrived. Note the wording: the *effect* is the same, not the response. Deleting an already-deleted resource may return `404` the second time. The server state, "it is gone", is identical.

**Cacheable** (§9.2.3): the specification defines caching for responses to `GET`, `HEAD` and `POST`. In practice most caches only store `GET` and `HEAD`. A `POST` response is only reusable with explicit freshness information and a matching `Content-Location`, which almost no API uses.

| Method | Safe | Idempotent | Typical use in an API |
|---|---|---|---|
| GET | yes | yes | Read a resource or collection |
| HEAD | yes | yes | Same as GET without a body |
| PUT | no | yes | Replace the resource's state with the one sent |
| DELETE | no | yes | Remove the resource |
| POST | no | no | Create a subordinate resource, or run a process |
| PATCH | no | no (not by definition) | Apply a partial modification |

`POST` is not idempotent, so a naive retry can create two bookings. Module 4 fixes this with idempotency keys.

## PUT is replacement, not "update"

A successful `PUT` means a later `GET` of the same URL should return an equivalent representation (§9.3.4). So `PUT /events/42` with `{"title": "Launch"}` *replaces* the event. A field the client left out is not "left alone". It is absent from the new state. Teams that treat `PUT` as a partial update end up with clients that wipe fields they did not know about. Two consequences follow:

- Use `PUT` when the client really holds the complete representation, such as a settings document.
- Never let `PUT` silently reset server-owned fields. Ignore or reject them, and say which in your contract.

## PATCH and JSON Merge Patch

`PATCH` applies a set of changes described by a *patch document*. Its format is identified by the media type. The simplest standard format is JSON Merge Patch, RFC 7396, with the media type `application/merge-patch+json`. Its rules:

- Members present in the patch replace the matching members in the target.
- A member set to `null` is *removed* from the target.
- Arrays are replaced whole. You cannot append one element.
- Nested objects merge recursively.

This is the algorithm from RFC 7396, section 2, written in JavaScript. It was run against the examples in the RFC's appendix.

@@include merge-patch.mjs@@

So `{"title": "Launch", "venue": null}` changes the title and removes `venue`. Because `null` means "remove", merge patch cannot set a field to JSON `null`. If your model needs explicit nulls, or you need to edit one element of a long array, use JSON Patch (RFC 6902) instead. That format is a list of operations such as `{"op": "add", "path": "/tags/-", "value": "music"}`.

:::warning PATCH is not automatically idempotent
A merge patch that sets `title` is idempotent in effect. A JSON Patch that *appends* to an array is not: apply it twice and you get two elements. Do not let clients blindly retry `PATCH`. Lesson 15 shows how `If-Match` makes a retried patch fail safely instead of applying twice.
:::

## Choosing a method for an action

When an operation is not CRUD, for example "cancel this booking", resist `GET /bookings/9/cancel`. It is unsafe behind a safe method. Choose based on the properties you need:

- `PATCH /bookings/9` with `{"status": "cancelled"}` works when cancelling is really just a state change the client may make.
- `POST /bookings/9/cancellation` works when cancelling has its own data (reason, refund amount) and side effects. It creates a "cancellation" resource.
- `DELETE /bookings/9` works only if a cancelled booking really disappears from the API.

The next lesson looks at modelling those resources and their URLs.
