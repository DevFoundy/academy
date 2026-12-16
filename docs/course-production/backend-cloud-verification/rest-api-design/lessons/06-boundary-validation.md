Every request body is untrusted input from a program you did not write. It might be an old client version, a buggy integration, a fuzzing tool or an attacker. Validate it once, at the boundary, and turn it into a value your business logic can trust. Then nothing further in can be surprised.

## Parse, don't just check

There are two styles of validation:

- **Checking** looks at the raw object and says yes or no, then passes the *same raw object* on. Any field you forgot to check travels along with it.
- **Parsing** builds a *new* value that contains only the fields you declared, with the types you declared. Anything else is dropped or rejected.

Prefer parsing. It makes "what can reach the database?" a question about one schema, not about every line of every handler.

## Mass assignment, now part of API3:2023

The OWASP API Security Top 10 (2023 edition) lists **API3:2023 Broken Object Property Level Authorization**. It merges two 2019 categories: *Excessive Data Exposure* (returning properties the caller should not read) and *Mass Assignment* (accepting properties the caller should not write).

Mass assignment looks like this:

```javascript
// Vulnerable: the client controls every column it can name.
app.post("/bookings", async (req, res) => {
  const booking = await db.bookings.insert({ ...req.body, userId: req.user.id });
  res.status(201).json(booking);
});
```

The form only sends `eventId` and `seats`. But anyone can add `"status": "confirmed", "priceCents": 0` to the JSON, and the spread copies them straight into the row. Note that putting `userId` *last* happens to protect that one field. A similar line with the spread last would let the client book in somebody else's name. OWASP's advice is to allow changes only to the properties the client should update, and to avoid generic serialisation in both directions.

## A strict schema with Zod

Zod is a widely used TypeScript-first validation library that also works in plain JavaScript. Here it parses the create-booking request, and `z.strictObject` rejects unknown keys.

:::note Library version
This example was run with Zod 4 (4.6). `z.strictObject` and `z.int()` are Zod 4 APIs. If your project uses an older major version, check its documentation for the equivalents.
:::

@@include booking-validation.mjs@@

And the handler uses it like this:

```javascript
const input = parseCreateBooking(await readJson(req)); // throws 422 on any problem
const booking = createBooking({ ...input, userId: user.id, status: "confirmed" });
```

Tested against a running server, a request with `"status": "confirmed", "priceCents": 0` gets this response:

```json
{
  "type": "about:blank",
  "status": 422,
  "title": "Unprocessable Content",
  "detail": "The booking request has invalid or unexpected fields.",
  "errors": [{ "pointer": "", "code": "unrecognized_keys", "keys": ["status", "priceCents"] }]
}
```

`{"eventId": 7, "seats": 11}` gives two errors, with pointers `/eventId` (a number instead of a string) and `/seats` (above the maximum). Each pointer is a JSON Pointer (RFC 6901), so a client can highlight the right form field.

## Reject or strip unknown fields?

There are two defensible policies:

- **Reject (422)**, as above. Clients learn immediately that a field is ignored. A typo like `"seat": 2` fails loudly instead of silently booking the default. It is the safer default for write endpoints.
- **Strip silently** (Zod's default `z.object`). This is more tolerant of clients sending extra data, such as a whole object they just read. It is still safe against mass assignment, because the stripped fields never reach your code.

What is never acceptable is the third option: *passing unknown fields through*. Whichever you choose, write it in the contract (`additionalProperties: false` for reject).

## Beyond shape: limits and semantics

Schema validation is the first layer, not the only one.

- **Size limits before parsing.** The `readJson` helper (Lesson 7) refuses bodies over 16 KB with `413` *before* calling `JSON.parse`, so a 500 MB body cannot exhaust memory. That is OWASP API4:2023, Unrestricted Resource Consumption.
- **Media type.** Accept only the types you document, and answer `415` otherwise.
- **Bounded strings and arrays.** Every string needs a `max`, and every array needs a `max` length. Unbounded fields become storage-cost and denial-of-service problems.
- **Business rules after shape.** "Seats must not exceed remaining capacity" needs the database, so check it after parsing and answer `409 Conflict` if it fails.
- **Output filtering too.** Build response objects from an explicit list of fields (`{ id, eventId, seats, status }`), never by serialising the database row. That closes the *read* half of API3.

:::warning Client-side validation is a convenience
Validation in the browser or mobile app improves the user experience. It protects nothing, because any HTTP client can skip it. The server-side schema is the security control.
:::
