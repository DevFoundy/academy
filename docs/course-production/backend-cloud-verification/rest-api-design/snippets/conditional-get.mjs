// conditional-get.mjs: cache headers and 304 for a public event page.
import { createHash } from "node:crypto";
import { send } from "./http-helpers.mjs";

export function sendCacheable(req, res, body, { maxAge = 60, isPrivate = false } = {}) {
  const json = JSON.stringify(body);
  const etag = `"${createHash("sha256").update(json).digest("base64url").slice(0, 22)}"`;
  const headers = {
    ETag: etag,
    "Cache-Control": `${isPrivate ? "private" : "public"}, max-age=${maxAge}`,
    Vary: "Accept-Encoding, Accept-Language",
  };
  // If-None-Match uses weak comparison: ignore any W/ prefix on either side.
  const strip = (t) => t.trim().replace(/^W\//, "");
  const inm = req.headers["if-none-match"];
  if (inm && (inm.trim() === "*" || inm.split(",").map(strip).includes(strip(etag)))) {
    return send(res, 304, undefined, headers); // no body: the client reuses its copy
  }
  return send(res, 200, body, headers);
}
