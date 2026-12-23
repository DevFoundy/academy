#!/usr/bin/env node
/*
 * Cybersecurity track lint: the published quality bar, answer-cue checks and the
 * track's safety rules. Published on 2026-12-17 with the owner's approval.
 *
 *   node scripts/cyber-track-lint.mjs                                  # all four track courses
 *   node scripts/cyber-track-lint.mjs content/courses/<course-id>.js   # one course
 *
 * Pure analysis: never edits content. Used by tests/cybersecurity.test.mjs.
 * Brief: docs/course-production/cybersecurity-writer-brief.md
 */
import { pathToFileURL } from "node:url";
import { validateCourse } from "../src/core/schema.js";
import { DRAFTS } from "../content/drafts.js";
import { ROSTER } from "../content/roster.js";
import { loadCourses, checkExercise } from "./validate-content.mjs";

export const TRACK_IDS = [
  "cybersecurity-fundamentals",
  "secure-software-development",
  "applied-cryptography-fundamentals",
  "digital-forensics-incident-response",
];

// Every external URL a track course may cite (HTTP 200 on 2026-12-16). See the brief.
const CHEATSHEETS = [
  "Password_Storage", "Authentication", "Authorization", "Session_Management", "Input_Validation", "Query_Parameterization",
  "Cross_Site_Scripting_Prevention", "Logging", "Secrets_Management", "Cryptographic_Storage", "Key_Management", "Threat_Modeling",
  "Vulnerability_Disclosure", "Server_Side_Request_Forgery_Prevention", "Cross-Site_Request_Forgery_Prevention",
  "Transport_Layer_Security", "Multifactor_Authentication", "Deserialization",
].map((n) => `https://cheatsheetseries.owasp.org/cheatsheets/${n}_Cheat_Sheet.html`);
export const ALLOWED_URLS = new Set([
  ...CHEATSHEETS,
  "https://cheatsheetseries.owasp.org/",
  "https://www.nist.gov/cyberframework",
  "https://csrc.nist.gov/pubs/sp/800/63/b/4/final",
  "https://pages.nist.gov/800-63-4/sp800-63b.html",
  "https://csrc.nist.gov/pubs/sp/800/218/final",
  "https://csrc.nist.gov/pubs/sp/800/61/r3/final",
  "https://csrc.nist.gov/pubs/sp/800/86/final",
  "https://csrc.nist.gov/pubs/sp/800/92/final",
  "https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final",
  "https://csrc.nist.gov/pubs/sp/800/38/d/final",
  "https://csrc.nist.gov/pubs/sp/800/132/final",
  "https://csrc.nist.gov/pubs/fips/197/final",
  "https://csrc.nist.gov/pubs/fips/180-4/upd1/final",
  "https://csrc.nist.gov/pubs/fips/202/final",
  "https://csrc.nist.gov/pubs/fips/203/final",
  "https://csrc.nist.gov/pubs/fips/204/final",
  "https://csrc.nist.gov/pubs/ir/8547/final",
  "https://github.com/cabforum/servercert/blob/main/docs/BR.md",
  "https://csrc.nist.gov/projects/post-quantum-cryptography",
  "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final",
  "https://csrc.nist.gov/pubs/sp/800/207/final",
  "https://csrc.nist.gov/pubs/sp/800/30/r1/final",
  "https://www.nist.gov/privacy-framework",
  "https://www.cisa.gov/securebydesign",
  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
  "https://www.cisa.gov/coordinated-vulnerability-disclosure-process",
  "https://www.ncsc.gov.uk/collection/incident-management",
  "https://www.ncsc.gov.uk/collection/developers-collection",
  "https://www.ncsc.gov.uk/information/vulnerability-reporting",
  "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
  ...["9846", "8446", "9116", "3227", "9106", "2104", "5869", "7519", "8725", "6749", "9700", "6238", "5280", "6797", "5424"].map((n) => `https://www.rfc-editor.org/rfc/rfc${n}`),
  "https://owasp.org/Top10/2025/",
  "https://owasp.org/www-project-top-ten/",
  "https://owasp.org/www-project-application-security-verification-standard/",
  "https://owasp.org/www-project-samm/",
  "https://owasp.org/www-community/Threat_Modeling",
  "https://owasp.org/www-project-threat-dragon/",
  "https://owasp.org/www-project-juice-shop/",
  "https://owasp.org/www-project-webgoat/",
  "https://owasp.org/www-project-dependency-check/",
  "https://cwe.mitre.org/",
  "https://cwe.mitre.org/top25/",
  "https://www.cve.org/",
  "https://www.first.org/cvss/",
  "https://www.first.org/cvss/v4-0/",
  "https://www.first.org/epss/",
  "https://attack.mitre.org/",
  "https://d3fend.mitre.org/",
  "https://slsa.dev/",
  "https://openssf.org/",
  "https://docs.github.com/en/code-security/secret-scanning/about-secret-scanning",
  "https://docs.github.com/en/code-security/dependabot",
  "https://docs.github.com/en/code-security/security-advisories",
  "https://www.sans.org/posters/hunt-evil/",
  "https://cryptopals.com/",
  "https://developer.mozilla.org/en-US/docs/Web/Security",
  "https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API",
  "https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy",
  "https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies",
  "https://docs.python.org/3/library/secrets.html",
  "https://docs.python.org/3/library/hashlib.html",
  "https://docs.python.org/3/library/hmac.html",
  "https://nodejs.org/api/crypto.html",
  "https://www.w3.org/TR/webauthn-3/",
  "https://fidoalliance.org/passkeys/",
  "https://letsencrypt.org/docs/",
  "https://en.wikipedia.org/wiki/Kerckhoffs%27s_principle",
  "https://en.wikipedia.org/wiki/Chain_of_custody",
]);
// Hosts that may appear in examples (RFC 2606 / RFC 6761 names and local development).
const EXAMPLE_HOST = /^(?:[a-z0-9-]+\.)*(?:example\.(?:com|org|net)|example|test|invalid|localhost)$|^(?:localhost|127\.0\.0\.1|\[::1\])$/i;

// Offensive tooling the track never names (it teaches defence and testing your own code only).
const BANNED = [/\bnmap\b/i, /\bsqlmap\b/i, /\bmetasploit\b/i, /\bhashcat\b/i, /john the ripper/i, /\bburp\b/i, /\bmimikatz\b/i, /cobalt strike/i, /\baircrack/i, /\bnikto\b/i, /\bshodan\b/i, /\bkali linux\b/i, /\bhydra\b/i, /reverse shell/i];

const isChoice = (q) => q.type === "single" || q.type === "scenario";
const len = (s) => String(s).replace(/[`*_]/g, "").trim().length;
const words = (s) => String(s || "").split(/\s+/).filter(Boolean).length;
const LETTER_REF = /\b(?:option|answer|choice)\s+[A-E]\b|\b(?:first|second|third|fourth|fifth|last|top|bottom)\s+(?:option|choice|answer)\b|\([A-E]\)/;

/** Chance that always picking the option of length-rank r (1 = longest) picks the key; ties split evenly. */
export function rankHit(q, r) {
  const L = q.options.map(len);
  const target = [...L].sort((a, b) => b - a)[r - 1];
  if (target === undefined) return 0;
  const tied = L.flatMap((x, i) => (x === target ? [i] : []));
  return tied.includes(q.answer) ? 1 / tied.length : 0;
}

/** True when a multi-select's correct set is exactly its k longest options. */
function multiIsLongest(q) {
  const k = q.answers.length;
  const order = q.options.map((o, i) => [len(o), i]).sort((a, b) => b[0] - a[0]);
  if (k < order.length && order[k - 1][0] === order[k][0]) return false; // tie at the boundary: not a clean cue
  const top = new Set(order.slice(0, k).map(([, i]) => i));
  return q.answers.every((i) => top.has(i));
}

function allQuestions(c) {
  const out = [];
  for (const m of c.modules || []) {
    for (const l of m.lessons || []) (l.check || []).forEach((q, i) => out.push({ q, where: `${l.id} check ${i + 1}` }));
    (m.assessment?.questions || []).forEach((q, i) => out.push({ q, where: `${m.id} assessment ${i + 1}` }));
  }
  (c.final?.questions || []).forEach((q, i) => out.push({ q, where: `final ${i + 1}` }));
  return out;
}

function ipAllowed(ip) {
  const p = ip.split(".").map(Number);
  if (p.some((n) => n > 255)) return true; // not an address (e.g. a version string)
  const [a, b, c] = p;
  return (
    (a === 192 && b === 0 && c === 2) || (a === 198 && b === 51 && c === 100) || (a === 203 && b === 0 && c === 113) || // RFC 5737
    a === 10 || a === 127 || a === 0 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || a === 255 // private, loopback, masks
  );
}

/** Lint one course object. Returns { errors: string[], stats }. Async because code exercises are executed. */
export async function lintCyberCourse(c, { knownCourseIds } = {}) {
  const errors = [];
  const known = knownCourseIds || new Set([...ROSTER, ...TRACK_IDS, ...DRAFTS.map((d) => d.id)]);

  // 1. Draft status, track metadata, and the full published bar.
  if (c.status !== "published") errors.push(`status must be "published" (the owner approved publication on 2026-12-17; is "${c.status}")`);
  if (c.track !== "Cybersecurity") errors.push(`track must be "Cybersecurity"`);
  if (c.school !== "cs") errors.push(`school must be "cs"`);
  if (c.code) errors.push(`do not set a catalogue code (School C has none)`);
  const asPublished = validateCourse({ ...c, status: "published" }, { knownCourseIds: known });
  asPublished.errors.forEach((e) => errors.push(`published bar: ${e}`));
  const problems = { errors: [], warnings: [] };
  for (const m of c.modules || []) for (const l of m.lessons || []) if (l.exercise) await checkExercise(c, l, l.exercise, problems);
  problems.errors.forEach((e) => errors.push(`exercise: ${e}`));
  problems.warnings.forEach((w) => errors.push(`exercise: ${w}`));

  // 2. Shape: 15–25 lessons, every lesson with an exercise, checks and key terms.
  const lessons = (c.modules || []).flatMap((m) => m.lessons || []);
  if (lessons.length < 15 || lessons.length > 25) errors.push(`needs 15–25 lessons (has ${lessons.length})`);
  if ((c.objectives || []).length < 5) errors.push(`needs at least 5 course objectives`);
  if ((c.glossary || []).length < 15) errors.push(`needs at least 15 glossary terms`);
  if ((c.resources || []).length < 5) errors.push(`needs at least 5 course resources`);
  const exTypes = {};
  for (const l of lessons) {
    if (!l.exercise) errors.push(`${l.id}: every lesson needs an exercise`);
    else {
      const ex = l.exercise;
      exTypes[ex.type] = (exTypes[ex.type] || 0) + 1;
      if (ex.type === "reflect" && words(ex.guidance) < 80) errors.push(`${l.id}: reflect guidance must be a substantive model answer (80+ words, has ${words(ex.guidance)})`);
      if (["classify", "match", "order", "predict"].includes(ex.type) && words(ex.explain) < 15) errors.push(`${l.id}: ${ex.type} exercise needs an explain that justifies the key`);
      if (ex.type === "code" && (ex.tests || []).length < 3) errors.push(`${l.id}: code exercise needs at least 3 tests`);
    }
    if ((l.check || []).length < 2) errors.push(`${l.id}: needs 2 knowledge-check questions`);
    if (words(l.body) < 450) errors.push(`${l.id}: body has ${words(l.body)} words (track minimum 450)`);
    if (!/:::warning/.test(l.body || "")) errors.push(`${l.id}: needs a :::warning misconception callout`);
  }
  if ((exTypes.code || 0) < 6) errors.push(`needs at least 6 runnable code exercises (has ${exTypes.code || 0})`);
  for (const [t, n] of Object.entries(exTypes)) if (n / lessons.length > 0.4) errors.push(`exercise type "${t}" is ${n}/${lessons.length} lessons (max 40%)`);

  // 3. Assessments: sizes, variety, feedback, no letter references.
  for (const m of c.modules || []) {
    const qs = m.assessment?.questions || [];
    if (qs.length < 6 || qs.length > 8) errors.push(`${m.id}: module assessment needs 6–8 questions (has ${qs.length})`);
    if (new Set(qs.map((q) => q.type)).size < 3) errors.push(`${m.id}: module assessment needs at least 3 question types`);
    if (qs.filter((q) => q.type === "short").length > 1) errors.push(`${m.id}: at most one short-answer question per module assessment`);
  }
  const fq = c.final?.questions || [];
  if (fq.length < 12 || fq.length > 15) errors.push(`final needs 12–15 questions (has ${fq.length})`);
  const all = allQuestions(c);
  const types = new Set(all.map(({ q }) => q.type));
  if (types.size < 6) errors.push(`course uses ${types.size} question types (needs 6+)`);
  if (!types.has("debug")) errors.push(`course needs at least one debug question`);
  for (const { q, where } of all) {
    if ((isChoice(q) || q.type === "multi") && (!Array.isArray(q.feedback) || q.feedback.length !== q.options.length || q.feedback.some((f) => !String(f).trim())))
      errors.push(`${where}: every option needs feedback`);
    for (const text of [q.explain, ...(q.feedback || [])]) if (text && LETTER_REF.test(text)) errors.push(`${where}: feedback/explain names an option by letter or position ("${String(text).match(LETTER_REF)[0]}")`);
  }

  // 4. Answer-length cues.
  const choice = all.map((x) => x.q).filter(isChoice);
  const shares = [1, 2, 3, 4].map((r) => choice.reduce((s, q) => s + rankHit(q, r), 0) / (choice.length || 1));
  shares.forEach((s, i) => { if (s > 0.4 || s < 0.1) errors.push(`length cue: the key is length-rank ${i + 1} in ${Math.round(s * 100)}% of ${choice.length} choice questions (allowed 10–40%)`); });
  for (const [id, a] of [...(c.modules || []).map((m) => [m.id, m.assessment]), ["final", c.final]]) {
    if (!a) continue;
    const scored = a.questions.filter((q) => q.type !== "short").length;
    for (let r = 1; r <= 5; r++) {
      const hits = a.questions.filter(isChoice).reduce((s, q) => s + rankHit(q, r), 0);
      if (hits / scored >= (a.passMark ?? 0.7)) errors.push(`length cue: always picking length-rank ${r} passes ${id} (${hits.toFixed(1)}/${scored})`);
    }
  }
  const multis = all.map((x) => x.q).filter((q) => q.type === "multi");
  const longestMulti = multis.filter(multiIsLongest).length;
  if (multis.length >= 4 && longestMulti / multis.length > 0.4) errors.push(`length cue: ${longestMulti}/${multis.length} multi-selects are answered by "pick the longest options"`);
  // Same thresholds as the academy audit's assessment lint (A-03 and the multi-exclusion cue).
  const oneWrong = multis.filter((q) => q.options.length - q.answers.length === 1).length;
  if (multis.length && oneWrong / multis.length > 0.4) errors.push(`multi cue: ${oneWrong}/${multis.length} multi-selects have exactly one wrong option (max 40%)`);
  if (multis.length >= 5) {
    const raw = (o) => String(o).length;
    const excl = (q, dir) => {
      const w = q.options.length - q.answers.length;
      const pick = new Set(q.options.map((_, i) => i).sort((a, b) => dir * (raw(q.options[b]) - raw(q.options[a]))).slice(0, w));
      return q.options.every((_, i) => q.answers.includes(i) || pick.has(i));
    };
    for (const [dir, name] of [[1, "longest"], [-1, "shortest"]]) {
      const n = multis.filter((q) => excl(q, dir)).length;
      if (n / multis.length > 0.3) errors.push(`multi cue: the wrong options are exactly the ${name} ones in ${n}/${multis.length} multi-selects (max 30%)`);
    }
  }
  for (const { q, where } of all) if ((q.options || []).some((o) => /^\s*(all|none|both|neither) of (the )?(above|these|them)\b/i.test(o))) errors.push(`${where}: avoid "all/none of the above" options`);

  // 5. Safety: URLs, offensive tooling, IP addresses, authorisation statements.
  const json = JSON.stringify(c);
  for (const u of new Set(json.match(/https?:\/\/[^\s"'`)\]<>\\]+/g) || [])) {
    const clean = u.replace(/[.,;:]+$/, "");
    if (/^https?:\/\/$/.test(clean)) continue; // the bare scheme, mentioned in prose
    let host = "";
    try { host = new URL(clean).hostname; } catch { errors.push(`unparseable URL ${clean}`); continue; }
    if (!ALLOWED_URLS.has(clean) && !EXAMPLE_HOST.test(host)) errors.push(`URL not on the verified list (and not an example host): ${clean}`);
  }
  for (const re of BANNED) if (re.test(json)) errors.push(`names offensive tooling or techniques the track excludes: ${re}`);
  for (const ip of new Set(json.match(/\b\d{1,3}(?:\.\d{1,3}){3}\b/g) || [])) if (!ipAllowed(ip)) errors.push(`IP address ${ip} is not in a documentation (RFC 5737), private or loopback range`);
  const authorised = /authori[sz]|permission|you own/i;
  if (!authorised.test(c.description || "")) errors.push(`description must state the authorised-environment rule`);
  if (!authorised.test(c.project?.brief || "")) errors.push(`capstone brief must state the authorised-environment rule`);

  return {
    errors,
    stats: { lessons: lessons.length, exerciseTypes: exTypes, questionTypes: [...types].sort(), choiceKeys: choice.length, lengthRankShares: shares.map((s) => +s.toFixed(2)), multiLongest: `${longestMulti}/${multis.length}` },
  };
}

async function main() {
  const args = process.argv.slice(2);
  const loaded = args.length ? await loadCourses(args) : (await loadCourses()).filter(({ course }) => course && TRACK_IDS.includes(course.id));
  let failed = false;
  for (const { file, course, loadError } of loaded) {
    if (loadError) { failed = true; console.log(`✗ ${file}: ${loadError}`); continue; }
    const { errors, stats } = await lintCyberCourse(course);
    if (errors.length) failed = true;
    console.log(`${errors.length ? "✗" : "✓"} ${file}  ${JSON.stringify(stats)}`);
    errors.forEach((e) => console.log("   error:", e));
  }
  process.exit(failed ? 1 : 0);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
