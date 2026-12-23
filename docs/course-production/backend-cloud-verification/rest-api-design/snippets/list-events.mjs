// list-events.mjs: keyset (cursor) pagination with an allow-listed filter.
import { HttpError } from "./http-helpers.mjs";

const encodeCursor = (row) =>
  Buffer.from(JSON.stringify({ s: row.startsAt, i: row.id })).toString("base64url");

function decodeCursor(cursor) {
  try {
    const { s, i } = JSON.parse(Buffer.from(cursor, "base64url").toString("utf8"));
    if (typeof s !== "string" || !Number.isInteger(i)) throw new Error();
    return { s, i };
  } catch {
    throw new HttpError(400, { title: "Bad Request", detail: "Invalid cursor." });
  }
}

const CITIES = new Set(["lisbon", "osaka", "nairobi"]); // allow-list, not free text into SQL

export function listEvents(db, searchParams) {
  const requested = Number.parseInt(searchParams.get("limit") ?? "20", 10);
  const limit = Math.min(Math.max(Number.isNaN(requested) ? 20 : requested, 1), 100);
  const city = searchParams.get("city");
  if (city !== null && !CITIES.has(city)) {
    throw new HttpError(400, { title: "Bad Request", detail: "Unknown city filter." });
  }
  const after = searchParams.get("cursor") ? decodeCursor(searchParams.get("cursor")) : null;

  const rows = db.prepare(`
    SELECT id, title, city, starts_at AS startsAt FROM events
    WHERE (:city IS NULL OR city = :city)
      AND (:s IS NULL OR (starts_at, id) > (:s, :i))
    ORDER BY starts_at, id
    LIMIT :n`).all({ city, s: after?.s ?? null, i: after?.i ?? null, n: limit + 1 });

  const hasMore = rows.length > limit; // fetched one extra row to find out
  const items = rows.slice(0, limit);
  const next = hasMore ? encodeCursor(items.at(-1)) : null;
  return { items, next };
}

export function linkHeader(path, searchParams, next) {
  if (!next) return {};
  const params = new URLSearchParams(searchParams);
  params.set("cursor", next);
  return { Link: `<${path}?${params}>; rel="next"` };
}
