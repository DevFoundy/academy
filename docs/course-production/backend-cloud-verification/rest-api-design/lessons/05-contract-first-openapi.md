An API's contract is everything a client may rely on: paths, methods, parameters, request and response shapes, status codes, headers and authentication. Most API breakages are contract breakages that nobody noticed, such as a renamed field, a new required parameter or a `200` that became `204`. Writing the contract down in a machine-readable form, before or alongside the code, is how you notice.

## OpenAPI in one paragraph

The OpenAPI Specification (OAS) is a vendor-neutral format, in YAML or JSON, for describing HTTP APIs. From one document, tools can generate reference docs, client SDKs and server stubs, validate requests, and run contract tests. Since version 3.1, OpenAPI Schema Objects are aligned with JSON Schema Draft 2020-12. That means the same schema language you use for validation describes your payloads.

:::note Versions as of December 2026
The OpenAPI Initiative publishes the specs at spec.openapis.org. The 3.2 line is the newest (3.2.0 was published on 19 September 2025, and a 3.2.1 patch is listed). It adds features such as a `query` operation for the HTTP QUERY method and `additionalOperations` for other methods. This course writes 3.1.x documents (`openapi: 3.1.1`, published 24 October 2024) because support for 3.2 still varies between tools. Check that your validator, docs generator and SDK generator support 3.2 before you switch the `openapi` field.
:::

## Contract-first vs code-first

- **Code-first**: write handlers, then generate the document from annotations or route metadata. It is fast to start, but the contract becomes whatever the code happens to do. Accidental changes ship silently.
- **Contract-first**: write or change the OpenAPI document first, review it like code (often with the client teams), then implement against it and test the implementation against it.

Contract-first costs a little more up front. It pays back because API design discussions happen in a small YAML diff, not after a release. Many teams mix the two: they generate validators *from* the contract, so the document and the runtime checks cannot disagree.

## A contract for creating and reading bookings

This is a trimmed version of the capstone contract. It was parsed with the `yaml` package and validated as OpenAPI 3.1 with `@readme/openapi-parser`.

@@include openapi.yaml yaml@@

Read it top-down:

- `paths` maps each URL template to its operations. Path parameters such as `{bookingId}` must be declared with `in: path` and `required: true`.
- `requestBody` declares the media type and schema of what the client sends. Note `additionalProperties: false`, which says unknown fields are not allowed. Lesson 6 enforces it at runtime.
- `responses` lists each status code the operation can return, including the errors, with their media types. `application/problem+json` comes from Lesson 7.
- `components/schemas` holds reusable schemas, and `$ref` points at them. `components/securitySchemes` declares how clients authenticate. Here it is an API key in the `X-API-Key` header, and each operation opts in with `security`.
- `operationId` gives each operation a stable name that code generators use for method names. Renaming it breaks generated SDKs, even though the HTTP traffic is unchanged.

## Writing contracts that help clients

- **Document the errors, not just the happy path.** A client that knows `POST /bookings` can return `409` when an event is full can show a useful message. One that only knows `201` will show "something went wrong".
- **Separate input and output schemas.** `CreateBooking` has no `id` or `status` because the server owns those. Reusing one `Booking` schema for both directions is the documentation version of mass assignment.
- **Constrain everything you can**: string patterns and lengths, integer ranges, enums. Every constraint you document is one you can validate automatically, and one fewer surprise for clients.
- **Put examples in the document.** Examples are the part humans read first.
- **Lint the document in CI.** A validator catches structural errors, such as a security scheme with `in: body` (only `query`, `header` and `cookie` are allowed). A linter with house rules catches style drift, such as a missing `operationId` or a non-plural collection.

:::tip The contract is also a test oracle
In Lesson 20 you will check real responses from a running server against this exact document, so a handler that drifts from the contract fails the build.
:::
