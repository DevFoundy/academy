/*
 * Certificate records. Pure (uses Web Crypto, available in browsers and Node).
 *
 * Trust model (see docs/ACCOUNTS_AND_CERTIFICATES.md):
 *  - "self-issued": created in the learner's browser when completion criteria
 *    are met. Shown with a clear notice that it is not independently verified.
 *  - "verified": only ever written by a trusted server (Cloud Function with
 *    the Admin SDK) into Firestore `certificates/{id}`; clients cannot write it.
 */

const ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ"; // Crockford base32 (no I, L, O, U)

export function makeCertificateId(randomBytes) {
  const bytes = randomBytes || crypto.getRandomValues(new Uint8Array(10));
  let bits = "";
  for (const b of bytes) bits += b.toString(2).padStart(8, "0");
  let out = "";
  for (let i = 0; i + 5 <= bits.length; i += 5) out += ALPHABET[parseInt(bits.slice(i, i + 5), 2)];
  out = out.slice(0, 15);
  return `DFA-${out.slice(0, 5)}-${out.slice(5, 10)}-${out.slice(10, 15)}`;
}

export const CERT_ID_PATTERN = /^DFA-[0-9A-HJKMNP-TV-Z]{5}-[0-9A-HJKMNP-TV-Z]{5}-[0-9A-HJKMNP-TV-Z]{5}$/;

/**
 * Fields covered by the fingerprint. Version 2 records (from 2026-12) also cover
 * the evidence summary; records without `v` keep the original payload, so every
 * record issued before then still checks out.
 */
export function canonicalPayload(cert) {
  const base = [cert.id, cert.courseId, cert.courseTitle, cert.name, cert.issuedAt, (cert.skills || []).join("|")];
  if (cert.v === 2) base.push(2, JSON.stringify(Object.entries(cert.evidence || {}).sort(([a], [b]) => (a < b ? -1 : 1))));
  return JSON.stringify(base);
}

/** SHA-256 fingerprint of the record. Detects accidental edits, not forgery — it is not a signature. */
export async function fingerprint(cert) {
  const data = new TextEncoder().encode(canonicalPayload(cert));
  const hash = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function createCertificate({ course, name, hours, evidence = null, issuedAt = Date.now(), randomBytes }) {
  const cert = {
    ...(evidence ? { v: 2 } : {}),
    id: makeCertificateId(randomBytes),
    courseId: course.id,
    courseTitle: course.title,
    name: String(name || "").trim().slice(0, 80),
    issuedAt,
    skills: (course.skills || []).slice(0, 8),
    hours: hours ?? null,
    issuer: "DevFoundy Academy",
    kind: "self-issued",
    ...(evidence ? { evidence } : {}),
  };
  cert.fingerprint = await fingerprint(cert);
  return cert;
}

export async function checkFingerprint(cert) {
  return !!cert && typeof cert.fingerprint === "string" && cert.fingerprint === (await fingerprint(cert));
}
