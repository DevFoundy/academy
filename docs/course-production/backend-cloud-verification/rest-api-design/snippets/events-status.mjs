// events-status.mjs: status codes that say exactly what happened.
import { createServer } from "node:http";
import { send, problem, readJson, withErrors } from "./http-helpers.mjs";

const events = new Map();
let nextId = 1;

async function handler(req, res) {
  const url = new URL(req.url, "http://localhost");
  const match = url.pathname.match(/^\/events(?:\/(\d+))?$/);
  if (!match) return problem(res, 404, { title: "Not Found" });
  const id = match[1];

  if (!id) {
    if (req.method === "GET") return send(res, 200, { items: [...events.values()] });
    if (req.method === "POST") {
      const body = await readJson(req); // 415, 413 or 400 if the body is unusable
      if (typeof body.title !== "string" || body.title.trim() === "") {
        return problem(res, 422, {
          title: "Unprocessable Content",
          detail: "title must be a non-empty string.",
        });
      }
      const event = { id: String(nextId++), title: body.title.trim() };
      events.set(event.id, event);
      return send(res, 201, event, { Location: `/events/${event.id}` });
    }
    return problem(res, 405, { title: "Method Not Allowed" }, { Allow: "GET, POST" });
  }

  const event = events.get(id);
  if (req.method === "GET") {
    return event ? send(res, 200, event) : problem(res, 404, { title: "Not Found" });
  }
  if (req.method === "DELETE") {
    events.delete(id); // deleting twice still ends in the same state
    return send(res, 204);
  }
  return problem(res, 405, { title: "Method Not Allowed" }, { Allow: "GET, DELETE" });
}

export const server = createServer(withErrors(handler));
