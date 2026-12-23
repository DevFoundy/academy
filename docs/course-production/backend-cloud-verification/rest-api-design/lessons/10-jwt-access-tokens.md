Many authorization servers issue access tokens as JSON Web Tokens (JWT, RFC 7519). A JWT is three base64url parts, `header.payload.signature`. The payload carries *claims*, such as who the token is about and who it is for, and the signature lets your API check them without calling the authorization server. That convenience is also the danger. Most JWT vulnerabilities come from an API that decodes a token without checking it properly.

## What a JWT access token contains

RFC 9068 (October 2021) profiles JWTs for OAuth 2.0 access tokens. It requires these claims: `iss` (issuer), `exp` (expiry), `aud` (audience), `sub` (subject), `client_id`, `iat` (issued at) and `jti` (token ID). It also requires the header `typ` to be `at+jwt`. Scopes usually arrive in a space-separated `scope` claim.

```json
{ "alg": "RS256", "typ": "at+jwt", "kid": "2026-12" }
{ "iss": "https://auth.example.test", "aud": "https://api.example.test",
  "sub": "user_381", "client_id": "calendar-app", "scope": "bookings:read",
  "iat": 1797000000, "exp": 1797000600, "jti": "a1b2c3" }
```

## The checks, and the attacks they stop

RFC 8725, the JWT Best Current Practices (BCP 225, February 2020), and RFC 9068 section 4 give the validation rules. Every one of them maps to a real class of bug:

1. **Pin the algorithm.** The library must use the algorithm *you* configure, never whatever the token's `alg` header says. Two classic attacks exploit trusting the header. With `alg: "none"`, an unsigned token is accepted. In **algorithm confusion**, a token is signed with HS256 using the server's *public* RSA key as the HMAC secret, and a naive verifier that "uses the key it has" with the attacker's chosen algorithm accepts it.
2. **Verify the signature** with keys that belong to the expected issuer. In production, that means the issuer's published public keys (a JWKS document), selected by `kid`.
3. **Check `iss`** exactly against your authorization server's issuer identifier.
4. **Check `aud`** contains *your* API's identifier. Without it, a token issued for another API from the same issuer works on yours. RFC 9700 requires resource servers to reject tokens not intended for them.
5. **Check `exp`** (and `nbf` if present), with a small clock-skew allowance.
6. **Check `typ`** is `at+jwt`, so an OIDC ID token, which is also a signed JWT from the same issuer, cannot be replayed as an access token.

## Verifying with a library

:::note Library version
The code was run with jose 6.3 on Node.js 26.12. Option names such as `typ`, `requiredClaims` and `clockTolerance` are from jose's `jwtVerify` options. Check your library's documentation if you use another version or library.
:::

Do not write JWT verification by hand. This example uses `jose`, a widely used JavaScript library for JOSE and JWT with no runtime dependencies. The tests sign real tokens and check that wrong audience, wrong issuer, expired, `typ: "JWT"`, wrong key, `HS512` and `alg: "none"` tokens are all rejected with `401`.

@@include verify-token.mjs@@

Some details:

- `algorithms: ["HS256"]` is the pin. A token signed with HS512, even with the right key, is rejected.
- HS256 with a shared secret keeps the example self-contained and local. With a real identity provider you would verify asymmetric signatures (RS256, ES256 or EdDSA) against the provider's JWKS endpoint, using `createRemoteJWKSet`, so your API never holds a signing key.
- With no credentials at all, the `401` challenge has no `error` attribute. With a bad token, it says `error="invalid_token"`. That matches RFC 6750 section 3.
- The error response never says *which* check failed. Log that on the server, and tell the client only that the token is invalid.

## Revocation: the cost of self-contained tokens

Your API validates a JWT locally, so it cannot know the user logged out or an admin revoked access five minutes ago. Your options:

- **Short lifetimes.** Access tokens valid for minutes, not days, with refresh tokens to get new ones. RFC 9700 requires refresh tokens for public clients to be sender-constrained or rotated.
- **A deny-list of `jti` values** for emergency revocation, checked on each request. This is small because entries only need to live until the token's `exp`.
- **Token introspection** (RFC 7662), where the API asks the authorization server about each token, or about tokens for sensitive operations. It is stronger and slower.

:::warning Decoding is not verifying
`JSON.parse(atob(token.split(".")[1]))` tells you what a token *claims*. Anyone can create a token claiming anything. Never base an authorization decision on decoded but unverified claims, not even "just for logging which user it was".
:::

## Scopes are not object permissions

A token with `scope: "bookings:read"` says the *client* may read bookings on the user's behalf. It does not say *which* bookings. Your handler must still check that booking 981 belongs to `sub`. That is the next lesson.
