// http-helpers.mjs: small helpers shared by every handler in this course.
export function send(res, status, body, headers = {}) {
  const hasBody = body !== undefined && status !== 204 && status !== 304;
  res.writeHead(status, {
    ...(hasBody ? { "Content-Type": "application/json" } : {}),
    ...headers,
  });
  res.end(hasBody ? JSON.stringify(body) : undefined);
}

// RFC 9457 Problem Details. "type" defaults to about:blank, whose
// title should be the standard reason phrase for the status code.
export function problem(res, status, fields = {}, headers = {}) {
  const body = { type: "about:blank", status, ...fields };
  res.writeHead(status, { "Content-Type": "application/problem+json", ...headers });
  res.end(JSON.stringify(body));
}

export class HttpError extends Error {
  constructor(status, fields = {}, headers = {}) {
    super(fields.title || `HTTP ${status}`);
    this.status = status;
    this.fields = fields;
    this.headers = headers;
  }
}

// Read and parse a JSON body, enforcing a media type and a size limit.
export async function readJson(req, { limit = 16 * 1024 } = {}) {
  const type = (req.headers["content-type"] || "").split(";")[0].trim();
  if (type !== "application/json" && type !== "application/merge-patch+json") {
    throw new HttpError(415, { title: "Unsupported Media Type" });
  }
  let size = 0;
  const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > limit) throw new HttpError(413, { title: "Content Too Large" });
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    throw new HttpError(400, { title: "Bad Request", detail: "Body is not valid JSON." });
  }
}

// Wrap a handler so thrown HttpErrors become Problem Details and
// anything unexpected becomes a generic 500 with no internals leaked.
export function withErrors(handler, log = console.error) {
  return async (req, res) => {
    try {
      await handler(req, res);
    } catch (err) {
      if (err instanceof HttpError) return problem(res, err.status, err.fields, err.headers);
      log(err);
      problem(res, 500, { title: "Internal Server Error" });
    }
  };
}
