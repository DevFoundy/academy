"REST" is one of the most overloaded words in software. Some teams use it to mean "JSON over HTTP". Others treat it as a purity test that almost no real API passes. Neither view helps you design a good API. This lesson goes back to the source, then keeps only the parts that change how you build things.

## Where REST comes from

Roy Fielding described Representational State Transfer in Chapter 5 of his 2000 doctoral dissertation. He did not present it as a list of URL rules. It is an *architectural style*: a set of constraints that, applied together, give a networked system useful properties such as scalability, independent evolution of client and server, and visibility to intermediaries. The constraints are:

| Constraint | What it requires | What you get |
|---|---|---|
| Client-server | UI concerns separated from data storage | Clients and servers evolve independently |
| Stateless | Each request carries everything needed to understand it | Any server instance can handle any request |
| Cache | Responses say whether they may be reused | Less latency and load |
| Uniform interface | One generic interface for every resource | Generic tools (caches, proxies, clients) work everywhere |
| Layered system | A component only sees the next layer | Load balancers, gateways and CDNs can be inserted |
| Code-on-demand (optional) | Clients may download code | Rarely relevant to APIs |

The uniform interface has four sub-constraints: identification of resources (URIs), manipulation of resources through representations (you send and receive JSON documents, not database rows), self-descriptive messages (method, status code and headers carry meaning), and hypermedia as the engine of application state, usually shortened to HATEOAS.

## What actually matters day to day

You do not need to follow every constraint to the letter to build a good API. But four of them pay off on every project.

**Statelessness at the request level.** A request must not depend on server memory from a previous request. "Call `/start-checkout`, then `/add-card`, then `/confirm` on the same server" breaks as soon as a load balancer sends the second call to another instance. Authentication still works: the client sends a token or key on *every* request. Data stored in a database is fine. What breaks the constraint is hidden conversational state.

**Self-descriptive messages.** HTTP already has a vocabulary. `GET` means "read without side effects". `412` means "your precondition failed". `Cache-Control` tells caches what to do. If you tunnel everything through `POST /api` with `{"action": "getUser"}` and always reply `200 {"error": true}`, every generic tool loses its meaning. Caches cannot cache, retries cannot be automatic, and monitoring cannot count errors.

**Resources with stable identifiers.** Give each thing clients care about a URL: `/events/42`, `/bookings/981`. Stable identifiers make links, logs, caching and authorization checks straightforward.

**Cacheability.** Responses should say whether they can be reused. You will spend a whole lesson on this in Module 5.

:::note A common misconception
"Our API is RESTful because it uses JSON and nice URLs." URLs and JSON are not constraints at all. An API with beautiful paths that stores session state between calls and returns 200 for every error ignores more of REST than a plain one that uses methods and status codes correctly.
:::

## What about hypermedia?

HATEOAS means clients discover what they can do next from links in responses, rather than from hard-coded URL templates. Fully hypermedia-driven JSON APIs are rare, and most public APIs document their URL structure instead. Do not throw the idea away, though. You will use small, high-value pieces of it in this course: the `Location` header pointing at a newly created resource, `Link` headers with `rel="next"` for pagination, and status resources that link to their results. These let clients follow links instead of building URLs, which keeps you free to change URL structure later.

## A worked comparison

Here is the same feature designed two ways.

```text
RPC-style                              Resource-oriented
POST /api {"op":"createBooking",...}   POST /bookings            -> 201 + Location: /bookings/981
POST /api {"op":"getBooking","id":9}   GET  /bookings/981        -> 200 (cacheable, ETag)
POST /api {"op":"cancelBooking",...}   POST /bookings/981/cancellation -> 201
always 200 {"ok":false,"err":"nope"}   404 / 409 / 422 application/problem+json
```

The right-hand side is not better because it looks tidier. It is better because a cache can store the `GET`, a client library can retry the safe read automatically, a gateway can count `4xx` against `5xx`, and an authorization check can be written once per resource type.

## How to use this course

You already know what an HTTP request is. This course is about the *contract* you offer and the production concerns behind it: method semantics, validation, error formats, authentication and authorization, pagination, retries, concurrency, caching, rate limiting and operations. Every complete server example in the lesson bodies was run with Node.js and `node:test`. Short fragments and deliberately insecure "before" examples are marked as such. The in-app exercises model requests and responses as plain objects, because the runner has no network.
