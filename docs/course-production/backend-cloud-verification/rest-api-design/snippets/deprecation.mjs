// deprecation.mjs: announce a deprecation in-band, on every response.
const deprecatedAt = Date.UTC(2026, 11, 1); // 1 Dec 2026, when we deprecated it
const sunsetAt = Date.UTC(2027, 5, 30, 23, 59, 59); // planned shutdown

export function deprecationHeaders() {
  return {
    // RFC 9745: a Structured Field Date, "@" + Unix seconds.
    Deprecation: `@${Math.floor(deprecatedAt / 1000)}`,
    // RFC 8594: an HTTP-date. Must not be earlier than the deprecation date.
    Sunset: new Date(sunsetAt).toUTCString(),
    Link: '</docs/migrate-to-v2>; rel="deprecation"; type="text/html"',
  };
}
