// exports-async.mjs: a long-running operation as a status resource.
import { createServer } from "node:http";
import { randomUUID } from "node:crypto";
import { send, problem, withErrors } from "./http-helpers.mjs";

export const jobs = new Map();

export const server = createServer(withErrors(async (req, res) => {
  const { pathname } = new URL(req.url, "http://localhost");
  if (pathname === "/exports" && req.method === "POST") {
    const id = randomUUID();
    jobs.set(id, { id, state: "pending", createdAt: new Date().toISOString() });
    // Real code: put { id } on a queue. A worker does the export, then calls finishExport.
    return send(res, 202, jobs.get(id), { Location: `/exports/${id}`, "Retry-After": "5" });
  }
  const m = pathname.match(/^\/exports\/([0-9a-f-]{36})$/);
  if (m && req.method === "GET") {
    const job = jobs.get(m[1]);
    if (!job) return problem(res, 404, { title: "Not Found" });
    const retry = job.state === "pending" ? { "Retry-After": "5" } : {};
    return send(res, 200, job, retry);
  }
  return problem(res, 404, { title: "Not Found" });
}));

export function finishExport(id, fileUrl) {
  Object.assign(jobs.get(id), { state: "succeeded", result: { href: fileUrl } });
}
