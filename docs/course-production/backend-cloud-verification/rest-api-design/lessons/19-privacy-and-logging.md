APIs move personal data: names, emails, phone numbers, locations, payment references, and the behavioural trail of who booked what and when. Privacy is not a policy page you add later. It is a set of design choices about what you collect, what you return, what you log and how long you keep it. Those choices are much cheaper to make in the contract than to retrofit after a breach or a regulator's letter.

## Data minimisation in the contract

- **Collect only what the feature needs.** A booking needs a contact email. It probably does not need a date of birth. Every field you accept is a field you must protect, retain correctly and eventually delete.
- **Return only what the caller needs.** A public event page can show "42 attendees", not the attendee list. An organiser's attendee list may need names, but not home addresses. Design separate representations per audience rather than one "full" object with fields hidden in the UI. Hidden fields are still in the JSON, which is API3:2023 again.
- **Avoid personal data in URLs.** `/users/by-email/alice@example.test` puts an email address into access logs, proxy logs, browser history and analytics. Use opaque IDs in paths. If you must search by email, use a `POST` search endpoint or a query parameter that you deliberately strip from logs.
- **Separate identifiers from identity.** Internal IDs, pseudonymous IDs in analytics, and real names in one tightly controlled table mean that most systems never touch the real identity at all.

## Logging without leaking

Logs are essential for debugging, security monitoring and audits, and they are a classic leak. They are copied to log platforms, shared in tickets, and often kept longer and guarded less carefully than the database. The OWASP Logging Cheat Sheet lists data that should usually be removed, masked, hashed or encrypted rather than logged directly. The list includes session identifiers, access tokens, passwords, connection strings, encryption keys, sensitive personal data, and sensitive query-string values.

A safer request log records the route *template*, not the raw URL, and a *pseudonym* for the user:

@@include request-log.mjs@@

Tested: the line contains `"/bookings/:id"`, the status and a rounded duration. The user field is 16 hex characters, the same for the same user, and the string `alice` appears nowhere in the output. Why a *keyed* hash (HMAC) rather than plain SHA-256? Emails and user IDs are guessable. Anyone with a list of customer emails could hash them all and reverse an unkeyed hash. With a secret key, only systems holding that key can link the pseudonym back.

More rules:

- **Structured logs** (one JSON object per line) rather than concatenated strings. The OWASP cheat sheet notes that unstructured text logs are vulnerable to CR/LF injection, where a user-supplied value containing a newline forges extra log entries.
- **Redact at the source**, in the logging helper, not by asking every developer to remember. Combine this with `redactHeaders` from Lesson 12.
- **Audit logs are different.** Security-relevant events, such as login, permission changes, data exports and admin deletions, need a reliable, tamper-resistant record of *who did what*. Keep them separate, with stricter access control and their own retention.

## Retention

Keep data only as long as you need it for a stated purpose, then delete or anonymise it. Concretely:

- Give every store a retention period: request logs 30 days, idempotency keys 24 hours, audit logs as long as your obligations require, bookings for a defined period after the event.
- Automate deletion with scheduled jobs. A retention policy nobody enforces is a document, not a control.
- Remember backups and replicas. Deleted data that lives on in a nightly backup for a year is still retained.

## Deletion and access requests, conceptually

Privacy laws such as the EU GDPR give people rights over their data, including access to it and, in many circumstances, erasure. The legal details, deadlines and exceptions are for your legal and privacy team. This course does not give legal advice. As an API designer, though, you will be asked to *support* those rights. That works far better if the design anticipates them:

- **Know where personal data lives.** You cannot delete what you cannot find. Keep an inventory of which tables, logs, caches, search indexes and third parties hold which fields.
- **Model deletion as an operation with a status.** "Delete my account" touches many systems and may be partly blocked by legal holds, such as accounting records. A `POST /me/deletion-requests` returning `202` and a status resource (Lesson 16) is more honest than a `DELETE /me` that pretends to finish instantly.
- **Decide what "deleted" means per field**: hard delete, anonymise (replace the name with "Deleted user" and keep the booking counts), or retain under a documented legal basis.
- **Export in a machine-readable format** for access requests, built from the same representations your API already defines.
- **Authenticate these operations strongly** and log them in the audit log. Account deletion is an attractive target for account takeover.

:::tip A privacy review question for every new endpoint
Which personal fields does this endpoint accept, return, log and cache, and for how long does each copy live? If the answer needs more than a minute to work out, the design needs more work.
:::
