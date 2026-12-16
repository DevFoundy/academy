Authentication answers one question: *who* is making this request? For an API, "who" might be a person using your web app, a partner's backend server, a mobile app acting for a user, or one of your own services. Each calls for a different credential. The [Cybersecurity Fundamentals](#/course/cybersecurity-fundamentals) course covers password hashing, MFA and session hygiene. This lesson is about choosing the right credential *for an API*.

## Three families of credential

**API keys.** A long random string that identifies a *client application or account*, sent in a header such as `X-API-Key` on every request.

- Simple for server-to-server integrations, CLIs and scripts.
- Usually long-lived and not tied to a user's login, so a leaked key works until someone revokes it.
- The OWASP REST Security Cheat Sheet warns: do not rely exclusively on API keys to protect sensitive, critical or high-value resources. Pair them with per-key scopes, rate limits, IP restrictions where practical, and good revocation.

**Session cookies.** After a user logs in, the server sets an `HttpOnly`, `Secure`, `SameSite` cookie with a session ID, and looks the session up on each request.

- The best fit when *your own* browser front end calls *your own* API on the same site. The browser handles storage, and JavaScript never sees the credential.
- Cookies are sent automatically, so you inherit the CSRF concerns covered in Cybersecurity Fundamentals.
- Not suitable for third-party clients or for APIs called from other origins.

**OAuth 2.0 access tokens.** A token issued by an *authorization server* to a *client* so it can call a *resource server* (your API) on behalf of a user, or on its own behalf, with limited scopes.

- The right choice when third-party applications act for your users ("Let this calendar app read my bookings"), or when many services must share one sign-in system.
- The client never sees the user's password. Tokens are short-lived, scoped and revocable at the authorization server.
- More moving parts: you will usually adopt an existing identity provider rather than build an authorization server yourself.

## OAuth 2.0 in 2026: follow the Security BCP

The core framework is RFC 6749 (2012). The rules have tightened since then. **RFC 9700**, *Best Current Practice for OAuth 2.0 Security* (BCP 240, January 2025), updates RFC 6749 and RFC 6750. Its headline requirements:

- **Use the authorization code grant with PKCE.** PKCE (RFC 7636) binds the authorization code to a secret the client generated, so a stolen code is useless on its own. Public clients (mobile apps, single-page apps) MUST use it. It is recommended for confidential clients too. Use the `S256` challenge method.
- **Do not use the implicit grant** (`response_type=token`), which returns access tokens in the browser redirect. RFC 9700 says clients SHOULD NOT use it unless they mitigate token injection and leakage.
- **Do not use the resource owner password credentials grant**, where the client collects the user's password. RFC 9700 says it MUST NOT be used.
- **Exact redirect URI matching** at the authorization server, because pattern matching has led to real attacks.
- **Audience-restricted access tokens**: a token should be usable only at the resource server it was issued for, and that server must reject tokens meant for others.

For machine-to-machine calls with no user involved, the **client credentials grant** gives a service a token for its own identity.

## Where OpenID Connect fits

OAuth 2.0 is about *delegated authorization*. It does not, by itself, tell a client who the user is. **OpenID Connect (OIDC)** adds an identity layer: the client requests the `openid` scope and receives an **ID token**, a JWT that describes the authentication event. The ID token's audience is the *client*. It is proof of login for the app, not a credential for your API. Your API should accept *access tokens* whose audience is the API. Lesson 10 shows how to enforce that.

## Choosing, by scenario

| Scenario | Good fit |
|---|---|
| Your SPA at `app.example.test` calls your API on the same site | Session cookie (or a backend-for-frontend that holds tokens server-side) |
| A partner's nightly job pulls bookings | API key with narrow scope, or OAuth client credentials |
| A third-party app books on behalf of your users | OAuth 2.0 authorization code + PKCE |
| Your mobile app calls your API | OAuth 2.0 authorization code + PKCE via the system browser |
| Service-to-service inside your platform | Client credentials, or mutual TLS issued by your platform |

## Transport rules that apply to all of them

- Credentials go in **headers**, never in URLs. RFC 6750 says bearer tokens SHOULD NOT be passed in page URLs. The OWASP cheat sheet says passwords, tokens and API keys should not appear in URLs, because URLs are logged everywhere.
- Use HTTPS everywhere. A bearer credential is usable by *anyone* who holds it.
- Return `401` with a `WWW-Authenticate` challenge when credentials are missing or invalid, and `403` when they are valid but insufficient.
