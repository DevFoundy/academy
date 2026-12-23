// Pure functions: the same shapes the course exercises use.
export const SLUG_RE = /^[a-z0-9](?:[a-z0-9-]{1,30}[a-z0-9])$/;

export function validateLink(input) {
  const errors = [];
  if (typeof input?.target !== "string") errors.push("target is required");
  else {
    let u;
    try { u = new URL(input.target); } catch { errors.push("target must be an absolute URL"); }
    if (u && u.protocol !== "https:") errors.push("target must use https");
  }
  if (input?.slug !== undefined && !SLUG_RE.test(String(input.slug))) errors.push("slug must be 3-32 chars of a-z, 0-9 and -");
  if (input?.ttlDays !== undefined && !(Number.isInteger(input.ttlDays) && input.ttlDays >= 1 && input.ttlDays <= 365)) errors.push("ttlDays must be 1-365");
  return errors;
}

export function randomSlug(bytes) {
  const alphabet = "abcdefghijkmnpqrstuvwxyz23456789";
  return [...bytes].map((b) => alphabet[b % alphabet.length]).join("");
}
