// verify-token.mjs: validate a JWT access token with the jose library.
import { jwtVerify } from "jose";
import { HttpError } from "./http-helpers.mjs";

// Local development only. In production the authorization server signs with a
// private key and you verify with its public keys (createRemoteJWKSet).
const key = new TextEncoder().encode(process.env.JWT_SECRET || "dev-only-change-me");

export async function authenticate(req) {
  const header = req.headers.authorization || "";
  const [scheme, token] = header.split(" ");
  if (scheme !== "Bearer" || !token) {
    throw new HttpError(401, { title: "Unauthorized" }, { "WWW-Authenticate": 'Bearer realm="bookings"' });
  }
  try {
    const { payload } = await jwtVerify(token, key, {
      algorithms: ["HS256"], // never let the token's header choose
      issuer: "https://auth.example.test",
      audience: "https://api.example.test",
      typ: "at+jwt", // RFC 9068 access-token type
      requiredClaims: ["sub", "exp"],
      clockTolerance: 30, // seconds of allowed clock skew
    });
    return { userId: payload.sub, scopes: String(payload.scope || "").split(" ").filter(Boolean) };
  } catch {
    throw new HttpError(401, { title: "Unauthorized" }, {
      "WWW-Authenticate": 'Bearer realm="bookings", error="invalid_token"',
    });
  }
}
