// event-concurrency.mjs: optimistic concurrency with ETag and If-Match.
import { createServer } from "node:http";
import { send, problem, readJson, withErrors, HttpError } from "./http-helpers.mjs";
import { applyMergePatch } from "./merge-patch.mjs";

const etagOf = (row) => `"v${row.version}"`; // strong validator: changes on every write

function ifMatchSatisfied(header, current) {
  if (header.trim() === "*") return true;
  // Strong comparison: weak tags (W/"...") never match for If-Match.
  return header.split(",").map((t) => t.trim()).includes(current);
}

export function createEventsServer(db) {
  const get = db.prepare("SELECT id, title, capacity, version FROM events WHERE id = ?");
  const update = db.prepare(
    "UPDATE events SET title = ?, capacity = ?, version = version + 1 WHERE id = ? AND version = ?",
  );

  return createServer(withErrors(async (req, res) => {
    const m = new URL(req.url, "http://localhost").pathname.match(/^\/events\/(\d+)$/);
    const row = m && get.get(m[1]);
    if (!row) return problem(res, 404, { title: "Not Found" });
    const { version, ...event } = row;

    if (req.method === "GET") return send(res, 200, event, { ETag: etagOf(row) });
    if (req.method !== "PATCH") return problem(res, 405, { title: "Method Not Allowed" }, { Allow: "GET, PATCH" });

    const ifMatch = req.headers["if-match"];
    if (!ifMatch) throw new HttpError(428, { title: "Precondition Required", detail: "Send If-Match with the ETag you last saw." });
    if (!ifMatchSatisfied(ifMatch, etagOf(row))) throw new HttpError(412, { title: "Precondition Failed" });

    const patched = applyMergePatch(event, await readJson(req));
    if (typeof patched.title !== "string" || !Number.isInteger(patched.capacity) || patched.capacity < 0) {
      throw new HttpError(422, { title: "Unprocessable Content" });
    }
    // Compare-and-set: if someone else wrote since our read, zero rows change.
    if (update.run(patched.title, patched.capacity, row.id, version).changes === 0) {
      throw new HttpError(412, { title: "Precondition Failed" });
    }
    const fresh = get.get(row.id);
    return send(res, 200, { id: fresh.id, title: fresh.title, capacity: fresh.capacity }, { ETag: etagOf(fresh) });
  }));
}
