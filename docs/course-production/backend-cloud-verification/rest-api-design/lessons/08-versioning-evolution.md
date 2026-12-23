Once an API has clients you do not control, such as mobile apps that update slowly, partner integrations or scripts somebody wrote two years ago, every change is a negotiation. Good API teams make most changes *without* a new version, and make the rare breaking change slowly and loudly.

## Breaking vs non-breaking

A change is breaking if a correctly written existing client can fail because of it. The usual classification:

| Usually safe (additive) | Breaking |
|---|---|
| Adding a new endpoint | Removing or renaming an endpoint or field |
| Adding an *optional* request field | Adding a *required* request field or parameter |
| Adding a response field | Changing a field's type (`"42"` to `42`) |
| Adding a new optional query parameter | Tightening validation (`max` 280 to 140) |
| Adding a new problem `type` for a new situation | Changing the meaning of a status code or a field |
| Relaxing validation | Changing the default sort order or page size clients rely on |

Two rows hide a trap.

**Adding a response field** is only safe if clients ignore unknown fields. That is the "tolerant reader" principle. Problem Details requires it for extensions, and you should state it in your API guidelines for all responses. Clients that validate responses with `additionalProperties: false` break on every additive change.

**Adding an enum value** is breaking for clients that `switch` over the values without a default branch. If a client's code assumes `status` is `confirmed` or `cancelled`, a new `waitlisted` value can crash it. Say in the contract that enums are open ("clients must handle unknown values"), or treat new values as breaking.

## Evolve without versions where you can

- Add new fields rather than changing old ones. Use `startsAt` (ISO 8601) next to the old `date`, and deprecate `date`.
- Make new request fields optional, with a default that preserves old behaviour.
- Use content negotiation or a new resource for a genuinely different representation, rather than mutating the old one.
- Run contract tests (Lesson 20) against the *previous* version of your OpenAPI document. A tool that diffs two contracts can flag removed fields and new required parameters in code review.

## When you must break: versioning schemes

| Scheme | Example | Trade-off |
|---|---|---|
| URL path | `/v2/bookings` | Very visible, easy to route and cache. It encourages big-bang versions of everything |
| Header | `Api-Version: 2026-12-01` | Keeps URLs stable and allows fine-grained, date-based versions. Easy for clients to forget |
| Media type | `Accept: application/vnd.example.booking.v2+json` | Most "pure" HTTP. Hardest for clients and tools |

No scheme is standard. Path versions are the most common in public APIs because they are obvious in logs and documentation. Whatever you choose, keep version numbers coarse and rare, and never break within a version.

## Deprecating in-band

Documentation and emails reach the humans. HTTP headers reach the *code*, and the monitoring and client libraries that can warn developers automatically. Two IETF specifications cover this:

- **`Deprecation`**, RFC 9745 (Proposed Standard, March 2025). Its value is a Structured Field Date: `@` followed by Unix seconds. It says when the resource was, or will be, deprecated. A deprecated resource still works, but clients should migrate.
- **`Sunset`**, RFC 8594 (Informational, May 2019). Its value is an HTTP-date. It says when the resource is expected to become unresponsive. RFC 9745 says the sunset must not be earlier than the deprecation date.

You can also send a `Link` with `rel="deprecation"` (registered by RFC 9745) to point at migration documentation. This helper sets all three. It was tested on a running server, including a check that the sunset is not before the deprecation date.

@@include deprecation.mjs@@

Notice the two different date formats: `Deprecation: @1796083200` and `Sunset: Wed, 30 Jun 2027 23:59:59 GMT`. RFC 9745 acknowledges this difference and attributes it to history.

## A deprecation playbook

1. Ship the replacement. Make sure it is documented and has had time to settle.
2. Start sending `Deprecation`, `Sunset` and `Link` on the old endpoint. Announce the dates through your usual channels.
3. **Measure.** Log which API keys still call the deprecated endpoint, and contact them directly.
4. As the sunset approaches, consider short planned "brownouts" that return errors for a few minutes, so forgotten clients surface while there is still time.
5. After the sunset, return `410 Gone` with a Problem Details body pointing at the migration guide, rather than a confusing `404`.

:::note Draft vs standard
Before RFC 9745 was published, many APIs sent `Deprecation: true` from earlier Internet-Drafts. The published RFC uses the `@<seconds>` date form. If you consume third-party APIs, expect to see both.
:::
