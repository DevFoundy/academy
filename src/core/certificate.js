/*
 * Certificate records. Pure (uses Web Crypto, available in browsers and Node).
 *
 * Trust model (see docs/ACCOUNTS_AND_CERTIFICATES.md):
 *  - "account": issued to a signed-in learner. The record is stored under their
 *    account, and the Firestore rules accept it only when the account's saved
 *    progress shows the course finished. Progress is still reported by the
 *    learner's browser, so it is not independently verified.
 *  - "self-issued": the older kind, created entirely in the browser. No longer
 *    issued; existing ones stay valid and unchanged.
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

export function canonicalPayload(cert) {
  return JSON.stringify([cert.id, cert.courseId, cert.courseTitle, cert.name, cert.issuedAt, (cert.skills || []).join("|")]);
}

/** SHA-256 fingerprint of the record. Detects accidental edits, not forgery — it is not a signature. */
export async function fingerprint(cert) {
  const data = new TextEncoder().encode(canonicalPayload(cert));
  const hash = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

/** What a learner's account is asked to record. The server adds the date. */
export function awardDraft({ course, name, hours, randomBytes }) {
  return {
    id: makeCertificateId(randomBytes),
    courseId: course.id,
    courseTitle: course.title,
    name: String(name || "").trim().slice(0, 80),
    skills: (course.skills || []).slice(0, 8),
    hours: hours ?? null,
  };
}

/** The certificate for a recorded award. The same award gives the same certificate on every device. */
export async function certificateFromAward({ id, courseId, courseTitle, name, skills, hours, issuedAt }) {
  const cert = { id, courseId, courseTitle, name, issuedAt, skills, hours: hours ?? null, issuer: "DevFoundy Academy", kind: "account" };
  cert.fingerprint = await fingerprint(cert);
  return cert;
}

export async function checkFingerprint(cert) {
  return !!cert && typeof cert.fingerprint === "string" && cert.fingerprint === (await fingerprint(cert));
}
