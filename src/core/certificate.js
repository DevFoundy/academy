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

/**
 * The certificate for a recorded award: same ID, name and date on every device.
 * `evidence` is the summary of what was completed (see completionEvidence()),
 * taken from the learner's own progress. The server doesn't check it.
 */
export async function certificateFromAward({ id, courseId, courseTitle, name, skills, hours, issuedAt }, { evidence = null } = {}) {
  const cert = { ...(evidence ? { v: 2 } : {}), id, courseId, courseTitle, name, issuedAt, skills, hours: hours ?? null, issuer: "DevFoundy Academy", kind: "account", ...(evidence ? { evidence } : {}) };
  cert.fingerprint = await fingerprint(cert);
  return cert;
}

export async function checkFingerprint(cert) {
  return !!cert && typeof cert.fingerprint === "string" && cert.fingerprint === (await fingerprint(cert));
}

/**
 * What a certificate asks for, item by item, with a link to each thing left.
 * Mirrors certificateStatus() in progress.js, which decides whether one can be
 * issued. `basis` says how each part is judged, because they aren't equal.
 */
export function certificateChecklist(course, cstate) {
  const c = cstate || {};
  const base = `#/learn/${course.id}`;
  const lessons = (course.modules || []).flatMap((m) => m.lessons || []);
  const assessed = (course.modules || []).filter((m) => m.assessment);
  const milestones = course.project?.milestones || [];
  const passed = (id) => !!c.assessments?.[id]?.passed;
  const best = (id) => (c.assessments?.[id]?.attempts ? `best so far ${c.assessments[id].best}%` : "");
  const items = [
    { key: "lessons", title: "Mark every lesson complete", basis: "You mark each lesson yourself, after trying its exercise or questions", total: lessons.length, left: lessons.filter((l) => !c.lessons?.[l.id]).map((l) => ({ title: l.title, href: `${base}/${l.id}` })) },
    { key: "assessments", title: "Pass every module assessment", basis: "Marked automatically", total: assessed.length, left: assessed.filter((m) => !passed(m.id)).map((m) => ({ title: m.title, href: `${base}/assessment/${m.id}`, note: best(m.id) })) },
    { key: "final", title: "Pass the final assessment", basis: "Marked automatically. Opens once the module assessments are passed", total: course.final ? 1 : 0, left: course.final && !passed("final") ? [{ title: "Final assessment", href: `${base}/assessment/final`, note: best("final") }] : [] },
    { key: "capstone", title: "Check off every capstone milestone", basis: "Self-assessed. Nobody at the Academy reviews your project", total: milestones.length, left: milestones.filter((m) => !c.project?.milestones?.[m.id]?.done).map((m) => ({ title: m.title || "Milestone", href: `${base}/project` })) },
  ];
  return items.filter((i) => i.total > 0).map((i) => ({ ...i, done: i.total - i.left.length }));
}

/** Tidy an ID typed or pasted by hand: spaces, lower case, missing dashes, and the letters people read for 0 and 1. */
export function tidyCertificateId(text) {
  const raw = String(text || "").toUpperCase().replace(/[^0-9A-Z]/g, "");
  const body = (raw.startsWith("DFA") ? raw.slice(3) : raw).replace(/O/g, "0").replace(/[IL]/g, "1");
  return body.length === 15 ? `DFA-${body.slice(0, 5)}-${body.slice(5, 10)}-${body.slice(10)}` : String(text || "").trim().toUpperCase();
}
