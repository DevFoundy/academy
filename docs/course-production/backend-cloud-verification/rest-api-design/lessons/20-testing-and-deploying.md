An API is a promise to clients you cannot see. Tests are how you keep that promise while you change the code underneath it, and operational endpoints are how your platform keeps the service healthy. This lesson pulls the course together: test layers that fit APIs, a contract test against the OpenAPI document from Lesson 5, and the health checks, configuration and graceful shutdown a deployable Node.js API needs. Hosting, containers and CI/CD pipelines are covered in the planned Cloud Deployment course. Here the focus is what the *API process* must do.

## Test layers for an API

- **Unit tests for pure decisions.** Authorization rules, status-code choice, cursor encoding, precondition evaluation, rate-limit arithmetic. Most of this course's exercises are exactly these functions. They are fast and exhaustive, and they need no network.
- **Integration tests through real HTTP.** Start the server in-process on a real port, send real requests with `fetch`, and assert status codes, headers and bodies. This catches what unit tests miss: a missing `Location`, a `Content-Type` of `application/json` on an error, middleware in the wrong order. Every server example in this course was tested this way with `node:test`.
- **Contract tests.** Check that real responses match the published OpenAPI document. A field renamed in code but not in the contract fails the build.
- **Security regression tests.** Two-user BOLA tests, a `PATCH` with extra privileged fields, an expired token, an oversized body. Write one for every bug you fix.

## An integration test with node:test

The pattern used throughout the course: start the server on a fixed local port, run requests, stop it in `after`.

@@include events.test.mjs@@

Run it with `node --test`. Node.js has `fetch` built in, so there are no test dependencies at all.

## Contract tests against the OpenAPI document

This helper looks up the documented response for the actual status code, checks the media type and documented headers, and validates the body against the schema. It uses Ajv, a JSON Schema validator that supports Draft 2020-12, which OpenAPI 3.1 schemas build on.

@@include contract.mjs@@

Tested: a valid `201` and a `422` from a running server both passed. A response missing its `Location` header failed. A response with `status: "CONFIRMED"`, which is not in the enum, failed. A `415` that the contract does not mention failed with "status 415 is not in the contract". That last one is useful. It tells you either the contract is incomplete or the server does something nobody agreed to.

## Configuration from the environment

Read configuration once, validate it, and fail at startup rather than on the first request:

@@include config.mjs@@

## Health, readiness and graceful shutdown

Platforms such as Kubernetes distinguish **liveness** ("is the process stuck? restart it") from **readiness** ("should this instance receive traffic right now?"). A failing liveness probe restarts the container. A failing readiness probe only removes the instance from load balancing. Keep liveness trivial, because a liveness check that queries the database will restart every instance during a database blip. Put dependency checks in readiness.

@@include lifecycle.mjs@@

When the platform sends `SIGTERM` during a deploy, `shutdown()`:

1. Marks the instance as draining, so `/readyz` returns `503` and the load balancer stops routing new requests to it.
2. Waits a short drain period so the load balancer notices.
3. Calls `server.close()`, which stops accepting new connections and waits for in-flight requests to finish. `closeIdleConnections()` drops idle keep-alive sockets so they don't hold the process open.
4. Closes the database last, after the last request has used it.

The test started a slow request, triggered shutdown, and confirmed that `/readyz` answered `503` during the drain. The slow request still completed with `200`, the server stopped listening, and the database was closed afterwards.

:::note Node.js versions
Examples were run on Node.js 26.12 (December 2026). If you use an older release line, check the version history in the Node.js documentation for each API you rely on. `node:sqlite` naming differs by version (see Lesson 11).
:::

## Before you deploy

- Every required secret comes from the environment or a secret manager, and production refuses to start without it.
- Logs are structured, redacted and pseudonymised (Lessons 12 and 19).
- Rate limits use shared state if you run more than one instance.
- The OpenAPI document is published, and the contract tests run in CI.
- Deprecation headers and a migration guide are ready for anything you plan to retire.
