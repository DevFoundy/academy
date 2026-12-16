# Writer brief: Cybersecurity track (School C)

This brief is for anyone (person or agent) writing one of the four Cybersecurity track courses. Read it in full before writing, together with:

- `docs/CONTENT_SCHEMA.md`: the course schema, Markdown subset, question and exercise types, and quality bar. It is binding.
- `git show origin/main:content/courses/cybersecurity-fundamentals.js` (version 1, published): the course this track replaces. Use it as the model for tone, depth, callouts, question quality and defensive framing. Reuse its good material where your course owns the topic; rewrite rather than copy-paste whole lessons.
- The **coverage map** below. Teach the topics your course owns in depth; mention topics another course owns only briefly, with an in-app link.

## Catalogue decision (why this track exists)

Before this track, the catalogue had exactly one security course, `cybersecurity-fundamentals` v1 (17 lessons). It duplicated course 1 of this track and, in modules 3–5, overlapped the three new specialist courses (web weaknesses, cryptography, incident response). This track **replaces** it: `cybersecurity-fundamentals` is rewritten in place as version 2 (same id, so URLs, pathways and prerequisites keep working) and becomes an introduction that hands depth to the three specialist courses. Lesson ids from v1 are kept where the topic carries over, so saved progress survives.

## Hard rules

1. **Only touch your own course file**, `content/courses/<course-id>.js`. Do not run git. Do not edit `roster.js`, `pathways.js`, `drafts.js`, `catalog.generated.js`, scripts, src, tests or docs. The track lead registers and commits each course.
2. **`status: "draft"`.** The owner asked for these courses to stay in draft until reviewed. Everything else must meet the *published* bar: the track test validates each course as if it were published, so every lesson body needs 350+ words (aim 550–900).
3. **Validate only your own file:** `node scripts/validate-content.mjs content/courses/<course-id>.js`. Zero errors and zero warnings are required (the "not listed in roster.js" warning for a brand-new id is expected and is the only allowed one). Then also run `node scripts/cyber-track-lint.mjs content/courses/<course-id>.js` (strict published-bar check plus the answer-cue checks below) and fix everything it reports.
4. **Write in chunks.** Create the file with metadata and module 1 first, then add each module with a separate Edit. Do not attempt one enormous Write.
5. **Report when done:** the output of the check script, module and lesson titles, question-type counts, exercise-type counts, and every external URL you used.

## Required course fields

```js
export default {
  id: "<course-id>",
  version: 1,                // cybersecurity-fundamentals: 2
  status: "draft",
  track: "Cybersecurity",
  title: "...",              // exactly the title in the spec below
  subtitle: "...",           // ≤ 70 chars
  summary: "...",
  description: `...`,        // 2–4 paragraphs; the last paragraph MUST state the defensive/authorised-environment rule (see Safety)
  school: "cs",
  level: "...",
  audience: "...",
  updated: "2026-12",
  tags: [..., "cybersecurity"],
  skills: [3–8],
  objectives: [5–8 measurable, verb-led course outcomes],
  prerequisites: { courses: [...], knowledge: [...] },
  resources: [≥ 5, only from the verified list below],
  glossary: [≥ 15 terms],
  modules: [6 modules × 3 lessons = 18 lessons, see spec; 15–25 lessons is the hard limit],
  project: {...},
  final: { passMark: 0.7, questions: [12–15, covering every module] },
};
```

Do **not** set `code`: School C has no DFA catalogue codes and codes must never be invented.

## Lesson conventions (every lesson)

- Body 550–900 words of prose (validator minimum 350). Plain English, "you", short sentences, no emoji, no "In this lesson we will…" padding. Define jargon on first use.
- Teach the reasoning: *why* a defence works and what goes wrong without it. Include at least one `:::warning Misconception: …` callout with the correction, and at least one `:::example` worked example (fictional organisations and people, labelled as illustrative).
- Technical lessons include code blocks showing the **defensive** pattern (and, where instructive, the vulnerable pattern clearly labelled as what not to do, never a working attack payload against a real product).
- `objectives` 2–4, `keyTerms` 2–4, `takeaways` 2–4, `check` 2 questions (each with `feedback` for every option and `explain`).
- `exercise`: **every lesson has one.** Per course: at least 6 runnable `code` exercises (JavaScript or Python) whose `solution` passes its `tests` and whose `starter` fails them; the rest a mix of `classify`, `match`, `order`, `predict` and `reflect`. No single type above 40% of the course. Every `reflect` has substantive `guidance` written as a model answer (what a strong answer contains, with a worked example answer). Every `classify`/`match`/`order` has an `explain` that justifies the answer key. These are the "verified solutions".
- Code exercise constraints: JavaScript runs in a sandbox with no DOM, no `require`, no `crypto` global, no timers, synchronous only. Python runs in CPython locally and Pyodide in the browser: the standard library is fine (`hashlib.sha256`, `hmac`, `secrets`, `base64`, `json`, `re`, `datetime`), but do **not** use `hashlib.scrypt` or `hashlib.pbkdf2_hmac` (both depend on OpenSSL and are missing from the browser Pyodide runtime; verified 2026-12-16), third-party packages, files, network, threads or `input()`. Keep runtime well under one second. Give 3–6 tests per exercise with meaningful names, including at least one edge case. All data is synthetic and embedded in the exercise.
- Last lesson of the last module is a **review lesson**: course summary, a self-check list, and "where next" with in-app links (format `[Secure Software Development](#/course/secure-software-development)`). It still needs a full body, exercise and checks.

## Assessments

- Module assessment: 6–7 questions, `passMark: 0.7`, at least 3 types, mostly auto-scored, at most one `short`.
- Final: 12–15 questions covering every module, mixing `scenario`, `single`, `multi`, `order`, `fill`, `code` or `debug`, and one or two `short` (with `modelAnswer` and ≥ 3 `keyPoints`).
- Across the course use at least 6 question types. Include `debug` questions on defensive code (find the vulnerable line; `fix` is the safe line).
- Questions test judgement in realistic situations, not recall. Wrong options must be plausible and **about the same length and specificity as the key**.
- `feedback` for every option of `single`, `scenario` and `multi`. Feedback and `explain` must **never name an option by letter or position** ("option B", "the first one"): options are shuffled on screen.
- `fill`: several accepted spellings in `accept`.

### Answer-cue rules (enforced by the check script and the track test)

Writers tend to make the correct option the longest, or (after correcting for that) the second longest. The check script measures each choice question's options by length rank (Markdown stripped). For every course:
- across all `single`/`scenario` questions in the course (checks, module assessments and final), each length rank 1–4 must hold between 10% and 40% of keys;
- no assessment (module or final) may be passable by always picking the option of one length rank;
- for `multi` questions, the correct set must not simply be "the longest options".
Practical method: write the key first, then write distractors that are as long and as specific as the key; vary whether the key is longest, middle or shortest; rerun the check.

## Safety, legality and ethics (non-negotiable)

- **Defensive only.** Explain how attacks work conceptually so learners can prevent, detect and respond. Never give step-by-step attack instructions, working exploit payloads for real software, malware, evasion techniques, credential-theft or phishing kits, or instructions for bypassing security controls.
- **No offensive tooling.** Do not name or teach scanners, exploitation frameworks or password-cracking tools. Security *testing* is taught as testing **your own code** in your own environment (unit tests, SAST/DAST concepts, dependency audit, fuzzing your own functions), or a deliberately vulnerable training app (OWASP Juice Shop / WebGoat) **run locally on your own machine**.
- **Authorised environments only.** Every practical exercise and capstone works on synthetic data embedded in the course, on code the learner writes, or on software running on the learner's own machine. No exercise may require or suggest probing, scanning or testing any real third-party system, website, network or account. State explicitly in the course description and capstone brief: only test systems you own or have written permission to test.
- **Law and authorisation:** say that unauthorised access to computer systems is a criminal offence in many jurisdictions, without citing specific statutes, penalties or thresholds as fact. Responsible disclosure: report privately through the organisation's published channel (security.txt, a vulnerability disclosure policy or bug bounty terms), stay within its scope, do not access or keep data beyond what proves the issue.
- **Privacy:** use data minimisation, purpose limitation, retention limits and access control as principles. The GDPR may be cited (Art. 5 principles, Art. 25 data protection by design and by default, Art. 32 security of processing, Art. 33 72-hour breach notification to the supervisory authority where feasible, Art. 34 communication to data subjects for high-risk breaches) with the caveat that obligations depend on jurisdiction and this is not legal advice.
- Do not invent statistics, breach costs, survey results, CVE numbers, dates or quotes. Fictional examples are labelled fictional. Real, widely documented events may be named only if you are certain of the facts and they add teaching value; prefer fictional cases.

## Technical accuracy notes (current as of 2026-12)

- **OWASP Top 10 is the 2025 edition:** A01 Broken Access Control, A02 Security Misconfiguration, A03 Software Supply Chain Failures, A04 Cryptographic Failures, A05 Injection, A06 Insecure Design, A07 Authentication Failures, A08 Software or Data Integrity Failures, A09 Security Logging and Alerting Failures, A10 Mishandling of Exceptional Conditions. Use these names and numbers exactly.
- **Passwords (NIST SP 800-63B-4, OWASP Password Storage Cheat Sheet):** length over composition rules, no forced periodic rotation (change on evidence of compromise), check against breached/common lists, allow paste and password managers, minimum 15 characters when a password is the only factor (8 with MFA), support at least 64. Store with a slow, salted password hash: Argon2id preferred, scrypt, bcrypt (72-byte input limit), or PBKDF2-HMAC-SHA256 with a high iteration count where FIPS compliance is needed. Never plain SHA-256, never encryption.
- **MFA:** phishing-resistant authenticators (passkeys/WebAuthn, FIDO2 security keys) are strongest; TOTP is better than SMS; SMS is a restricted authenticator.
- **Symmetric encryption:** use AEAD (AES-GCM, ChaCha20-Poly1305). GCM nonces are 96 bits and must never repeat under the same key. ECB leaks patterns. Unauthenticated CBC/CTR is not enough. Keys come from a CSPRNG or a KDF, never from `Math.random()` or a raw password.
- **Hashing:** SHA-256/SHA-3 for integrity; MD5 and SHA-1 are broken for collision resistance. HMAC for message authentication; compare MACs in constant time (`hmac.compare_digest`).
- **Public key:** RSA ≥ 2048-bit (3072 for longer-term), ECDSA/Ed25519 signatures, X25519/ECDH key exchange. Post-quantum: NIST finalised FIPS 203 (ML-KEM), FIPS 204 (ML-DSA) and FIPS 205 (SLH-DSA) in August 2024; hybrid key exchange (X25519 + ML-KEM) is being deployed in TLS; "harvest now, decrypt later" is the motivation for early migration of key exchange; crypto agility.
- **TLS:** TLS 1.3 (RFC 8446) preferred, TLS 1.2 acceptable with modern suites; disable SSL, TLS 1.0 and 1.1; HSTS (RFC 6797); certificates per X.509 (RFC 5280).
- **JWT:** RFC 7519, best practices RFC 8725: pin the expected algorithm, reject `none`, validate `iss`/`aud`/`exp`, keep lifetimes short. OAuth security BCP is RFC 9700 (PKCE for all clients, no implicit grant).
- **Disclosure:** security.txt is RFC 9116 (`/.well-known/security.txt`, `Contact:` and `Expires:` required). ISO/IEC 29147 (disclosure) and ISO/IEC 30111 (handling) may be named, not linked. CVSS v4.0 (FIRST) measures severity, not risk; combine with exploitation evidence such as CISA KEV and EPSS.
- **Incident response:** NIST SP 800-61 Rev. 3 (April 2025) frames IR within CSF 2.0's six functions: Govern, Identify, Protect, Detect, Respond, Recover. The earlier Rev. 2 lifecycle (preparation; detection and analysis; containment, eradication and recovery; post-incident activity) is still widely taught; present it as the classic lifecycle and map it to CSF 2.0.
- **Forensics:** NIST SP 800-86; RFC 3227 (evidence collection, order of volatility: registers and cache; routing table, ARP cache, process table, kernel statistics and memory (one group in the RFC); temporary file systems, disk, remote logging/monitoring data, physical configuration/topology, archival media). Hash evidence on acquisition (SHA-256), work on verified copies, record chain of custody, normalise time to UTC, note clock skew.
- **Logging:** NIST SP 800-92, OWASP Logging Cheat Sheet: log security events (auth success/failure, access-control failures, input validation failures, admin actions), never log secrets, passwords, full card numbers or session tokens, protect logs against tampering and log injection (neutralise CR/LF), synchronise clocks.
- **Secure development:** NIST SP 800-218 SSDF v1.1 (practice groups PO, PS, PW, RV), OWASP ASVS (current major version 5.0, May 2025) and SAMM, CISA Secure by Design, SLSA for build integrity, SBOMs.

## Verified references (HTTP 200 on 2026-12-16)

Use only these URLs in `resources` (course-level, ≥ 5) and lesson `resources`. Describe each accurately in `note`.

Standards and frameworks
- https://www.nist.gov/cyberframework — NIST Cybersecurity Framework (CSF 2.0)
- https://csrc.nist.gov/pubs/sp/800/63/b/4/final — NIST SP 800-63B-4, Authentication and Authenticator Management
- https://pages.nist.gov/800-63-4/sp800-63b.html — SP 800-63B-4, readable HTML edition
- https://csrc.nist.gov/pubs/sp/800/218/final — NIST SP 800-218, Secure Software Development Framework v1.1
- https://csrc.nist.gov/pubs/sp/800/61/r3/final — NIST SP 800-61 Rev. 3, Incident Response Recommendations (CSF 2.0 profile)
- https://csrc.nist.gov/pubs/sp/800/86/final — NIST SP 800-86, Integrating Forensic Techniques into Incident Response
- https://csrc.nist.gov/pubs/sp/800/92/final — NIST SP 800-92, Guide to Computer Security Log Management
- https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final — NIST SP 800-57 Part 1 Rev. 5, Key Management
- https://csrc.nist.gov/pubs/sp/800/38/d/final — NIST SP 800-38D, GCM and GMAC
- https://csrc.nist.gov/pubs/sp/800/132/final — NIST SP 800-132, Password-Based Key Derivation
- https://csrc.nist.gov/pubs/fips/197/final — FIPS 197, AES
- https://csrc.nist.gov/pubs/fips/180-4/upd1/final — FIPS 180-4, Secure Hash Standard
- https://csrc.nist.gov/pubs/fips/202/final — FIPS 202, SHA-3
- https://csrc.nist.gov/pubs/fips/203/final — FIPS 203, ML-KEM
- https://csrc.nist.gov/pubs/fips/204/final — FIPS 204, ML-DSA
- https://csrc.nist.gov/projects/post-quantum-cryptography — NIST Post-Quantum Cryptography project
- https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final — NIST SP 800-53 Rev. 5, Security and Privacy Controls
- https://csrc.nist.gov/pubs/sp/800/207/final — NIST SP 800-207, Zero Trust Architecture
- https://csrc.nist.gov/pubs/sp/800/30/r1/final — NIST SP 800-30 Rev. 1, Guide for Conducting Risk Assessments
- https://www.nist.gov/privacy-framework — NIST Privacy Framework
- https://www.cisa.gov/securebydesign — CISA Secure by Design
- https://www.cisa.gov/known-exploited-vulnerabilities-catalog — CISA Known Exploited Vulnerabilities Catalog
- https://www.cisa.gov/coordinated-vulnerability-disclosure-process — CISA Coordinated Vulnerability Disclosure process
- https://www.ncsc.gov.uk/collection/incident-management — UK NCSC Incident management collection
- https://www.ncsc.gov.uk/collection/developers-collection — UK NCSC Secure development and deployment guidance
- https://www.ncsc.gov.uk/information/vulnerability-reporting — UK NCSC vulnerability reporting
- https://eur-lex.europa.eu/eli/reg/2016/679/oj — GDPR, official text (EUR-Lex)

RFCs
- https://www.rfc-editor.org/rfc/rfc8446 — TLS 1.3
- https://www.rfc-editor.org/rfc/rfc9116 — security.txt
- https://www.rfc-editor.org/rfc/rfc3227 — Guidelines for Evidence Collection and Archiving
- https://www.rfc-editor.org/rfc/rfc9106 — Argon2
- https://www.rfc-editor.org/rfc/rfc2104 — HMAC
- https://www.rfc-editor.org/rfc/rfc5869 — HKDF
- https://www.rfc-editor.org/rfc/rfc7519 — JSON Web Token
- https://www.rfc-editor.org/rfc/rfc8725 — JWT Best Current Practices
- https://www.rfc-editor.org/rfc/rfc6749 — OAuth 2.0
- https://www.rfc-editor.org/rfc/rfc9700 — OAuth 2.0 Security Best Current Practice
- https://www.rfc-editor.org/rfc/rfc6238 — TOTP
- https://www.rfc-editor.org/rfc/rfc5280 — X.509 certificate and CRL profile
- https://www.rfc-editor.org/rfc/rfc6797 — HTTP Strict Transport Security
- https://www.rfc-editor.org/rfc/rfc5424 — The Syslog Protocol

OWASP
- https://owasp.org/Top10/2025/ — OWASP Top 10:2025
- https://owasp.org/www-project-top-ten/ — OWASP Top 10 project page
- https://owasp.org/www-project-application-security-verification-standard/ — OWASP ASVS
- https://owasp.org/www-project-samm/ — OWASP SAMM
- https://owasp.org/www-community/Threat_Modeling — OWASP threat modelling overview
- https://owasp.org/www-project-threat-dragon/ — OWASP Threat Dragon (threat-modelling tool)
- https://owasp.org/www-project-juice-shop/ — OWASP Juice Shop (deliberately vulnerable training app; run locally only)
- https://owasp.org/www-project-webgoat/ — OWASP WebGoat (deliberately vulnerable training app; run locally only)
- https://owasp.org/www-project-dependency-check/ — OWASP Dependency-Check
- https://cheatsheetseries.owasp.org/ — OWASP Cheat Sheet Series (index)
- https://cheatsheetseries.owasp.org/cheatsheets/<Name>.html for: Password_Storage_Cheat_Sheet, Authentication_Cheat_Sheet, Authorization_Cheat_Sheet, Session_Management_Cheat_Sheet, Input_Validation_Cheat_Sheet, Query_Parameterization_Cheat_Sheet, Cross_Site_Scripting_Prevention_Cheat_Sheet, Logging_Cheat_Sheet, Secrets_Management_Cheat_Sheet, Cryptographic_Storage_Cheat_Sheet, Key_Management_Cheat_Sheet, Threat_Modeling_Cheat_Sheet, Vulnerability_Disclosure_Cheat_Sheet, Server_Side_Request_Forgery_Prevention_Cheat_Sheet, Cross-Site_Request_Forgery_Prevention_Cheat_Sheet, Transport_Layer_Security_Cheat_Sheet, Multifactor_Authentication_Cheat_Sheet, Deserialization_Cheat_Sheet

Vulnerability data and community
- https://cwe.mitre.org/ — CWE
- https://cwe.mitre.org/top25/ — CWE Top 25 Most Dangerous Software Weaknesses
- https://www.cve.org/ — CVE Program
- https://www.first.org/cvss/ and https://www.first.org/cvss/v4-0/ — CVSS (v4.0)
- https://www.first.org/epss/ — EPSS
- https://attack.mitre.org/ — MITRE ATT&CK
- https://d3fend.mitre.org/ — MITRE D3FEND
- https://slsa.dev/ — SLSA supply-chain levels
- https://openssf.org/ — Open Source Security Foundation
- https://docs.github.com/en/code-security/secret-scanning/about-secret-scanning — GitHub secret scanning
- https://docs.github.com/en/code-security/dependabot — GitHub Dependabot
- https://docs.github.com/en/code-security/security-advisories — GitHub security advisories
- https://www.sans.org/posters/hunt-evil/ — SANS "Hunt Evil" poster (normal Windows process reference)
- https://cryptopals.com/ — Cryptopals challenges (offline exercises in breaking toy crypto you implement yourself)

Web platform and language docs
- https://developer.mozilla.org/en-US/docs/Web/Security — MDN Web security
- https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API — MDN Web Crypto API
- https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy — MDN CSP
- https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies — MDN HTTP cookies
- https://docs.python.org/3/library/secrets.html, https://docs.python.org/3/library/hashlib.html, https://docs.python.org/3/library/hmac.html — Python docs
- https://nodejs.org/api/crypto.html — Node.js crypto
- https://www.w3.org/TR/webauthn-3/ — W3C Web Authentication Level 3
- https://fidoalliance.org/passkeys/ — FIDO Alliance: passkeys
- https://letsencrypt.org/docs/ — Let's Encrypt documentation
- https://en.wikipedia.org/wiki/Kerckhoffs%27s_principle — Kerckhoffs's principle
- https://en.wikipedia.org/wiki/Chain_of_custody — Chain of custody

## In-app course links you may use

Track: `cybersecurity-fundamentals`, `secure-software-development`, `applied-cryptography-fundamentals`, `digital-forensics-incident-response`.
Published: `javascript-fundamentals`, `python-for-beginners`, `programming-fundamentals`, `databases-sql`, `git-and-github`, `html-css-foundations`, `technical-documentation`, `privacy-aware-learning-analytics`, `ai-assisted-development`.
Planned (draft outlines): `backend-apis`, `computer-networks`, `cloud-deployment`, `testing-debugging`.

## Coverage map (who owns what)

| Topic | Fundamentals | Secure Software Dev | Applied Crypto | DFIR |
|---|---|---|---|---|
| CIA, risk, risk response | **owns** | – | – | – |
| Threat modelling | **owns** (STRIDE intro) | **owns** (design-time, per-element, abuse cases) | threat model for crypto choices | – |
| Authentication | **owns** (user-level: passwords, MFA, phishing) | **owns** (implementing login, sessions, tokens) | password hashing internals | – |
| Access control | intro (authn vs authz, least privilege) | **owns** (RBAC/ABAC, object-level, testing) | – | – |
| Secure coding / OWASP Top 10 | overview of the 2025 list | **owns** | A04 detail | – |
| Encryption concepts | **owns** (encoding vs hashing vs encryption, HTTPS) | use, don't build | **owns** | evidence hashing |
| Vulnerability prevention and management | patching basics | **owns** (supply chain, CVSS, triage) | – | – |
| Logging | basics, what to keep | **owns** (application security logging) | – | **owns** (as evidence, analysis) |
| Incident response | **owns** basics (who to call, first steps) | security bug response | key compromise response | **owns** |
| Privacy | **owns** (principles, personal data) | privacy by design in code | data protection via crypto | breach notification, evidence privacy |
| Responsible disclosure | **owns** (finder's view) | **owns** (vendor's view: security.txt, CVD, advisories) | – | – |

## Course specifications

All four: 6 modules × 3 lessons. Lesson ids are fixed below; titles may be polished. Module ids are fixed.

### 1. Cybersecurity Fundamentals (`cybersecurity-fundamentals`, version 2, beginner)
Prerequisites: courses none; knowledge as v1. Replaces v1; keep v1 lesson ids marked (kept).
1. `security-thinking` — Thinking like a defender: `cia-and-risk` (kept), `threat-modelling-stride` (kept), `defence-in-depth` (kept; add zero-trust idea briefly)
2. `identity-and-people` — Identity, access and people: `authentication-vs-authorisation` (kept), `storing-passwords` (kept; reframe as "Passwords and password managers": user and organisational practice per SP 800-63B-4, with only a short why-hash explanation linking to Applied Crypto), `mfa-and-sessions` (kept; passkeys and phishing resistance). (`phishing-and-social-engineering` moves to module 3.)
3. `people-devices-networks` — People, devices and networks: `phishing-and-social-engineering` (kept), `secrets-and-updates` (kept id; "Patching, hardening and secrets": device and server hardening, update management, password managers for teams, secrets basics), `network-basics-for-defenders` (new: IP, ports, DNS, firewalls, segmentation, VPN, Wi-Fi, cloud shared responsibility — conceptual).
4. `web-and-app-risks` — Web and application risks: `owasp-top-ten-overview` (new: the 2025 list in plain language), `injection` (kept id; "Untrusted input: injection and cross-site scripting" at concept level with one parameterised-query and one output-encoding example), `access-control-and-misconfiguration` (kept).
5. `data-and-privacy` — Protecting data and privacy: `encoding-hashing-encryption` (kept), `certificates-tls-and-safe-crypto` (kept id; "HTTPS, certificates and using crypto safely"), `privacy-and-data-protection` (new: personal data, minimisation, purpose limitation, retention, consent vs other lawful bases at concept level, privacy by design).
6. `secure-operations` — Secure operations and response: `logging-monitoring-backups` (kept), `incident-response-and-disclosure` (kept; first-hour basics and the finder's view of responsible disclosure), `ethics-law-and-next-steps` (new review lesson: authorisation and law, ethics of security work, careers, course review, where next).
v1 lessons retired (their depth moves to specialist courses): `cross-site-scripting`, `csrf-cookies-and-https`, `keys-and-signatures`.
Capstone: **Security baseline for a small organisation** — a fictional small business (provided in the brief: e.g. a community bike-repair co-op with a booking website, 6 staff, shared laptops, a mailing list). Deliverables: asset inventory, data-flow sketch with trust boundaries, STRIDE threat list, risk register with likelihood/impact and response, prioritised controls plan (identity, devices, backups, web, privacy), a one-page incident response contact sheet, and a staff security-awareness one-pager. Desk-based; no testing of any system.

### 2. Secure Software Development (`secure-software-development`, intermediate)
Prerequisites: courses `cybersecurity-fundamentals`, `javascript-fundamentals`; knowledge: reading Python, basic HTTP and SQL.
1. `secure-sdlc` — Security across the lifecycle: `secure-development-lifecycle` (SSDF practice groups, security requirements, ASVS as requirements source, Secure by Design), `design-threat-modelling` (DFD, STRIDE per element, abuse/misuse cases, living threat model, tracking mitigations), `secure-design-principles` (secure defaults, fail closed, least privilege, minimise attack surface, complete mediation, A06 Insecure Design).
2. `untrusted-input` — Handling untrusted input: `input-validation` (allowlist, schema validation, canonicalisation, size limits, server-side), `injection-prevention` (SQL parameterisation, OS command injection, ORM raw-query pitfalls, A05), `output-encoding-xss` (context-aware encoding, templating auto-escape, CSP, DOM sinks).
3. `authn-sessions` — Authentication and sessions: `implementing-authentication` (password hashing with Argon2id/bcrypt via libraries, enumeration-safe errors, rate limiting/lockout trade-offs, MFA and passkeys, A07), `sessions-and-tokens` (cookie flags, rotation on login, expiry, JWT pitfalls RFC 8725, OAuth/OIDC with PKCE RFC 9700 at concept level), `request-forgery` (CSRF tokens and SameSite; SSRF and allowlisting outbound requests).
4. `access-control` — Access control in code: `authorisation-models` (RBAC, ABAC, deny by default, central policy point), `object-level-authorisation` (IDOR/BOLA, tenant isolation, A01), `testing-access-control` (authorisation matrix, unit tests for every role and resource).
5. `supply-chain-config` — Dependencies, secrets and configuration: `software-supply-chain` (lockfiles, SBOM, provenance, SLSA, typosquatting, A03, A08), `secrets-management` (env vs secret managers, rotation, secret scanning, what to do after a leak), `secure-configuration-errors` (security headers, debug off, least-privilege service accounts, safe error handling and A10, A02).
6. `verify-respond` — Verification, logging and response: `security-testing` (code review checklists, SAST, DAST and fuzzing **of your own app locally**, security unit tests, CI gates), `security-logging` (A09, events to log, no secrets in logs, log injection, alerting), `vulnerability-management-disclosure` (review lesson + vendor-side CVD: intake via security.txt, triage with CVSS v4.0 + KEV/EPSS, fix, advisory, credit; safe-harbour policy; course review and where next).
Capstone: **Harden a small notes API you build locally** — the learner builds (or is given in the brief as code listings) a tiny notes API on their own machine, writes a threat model, implements validation, parameterised queries, password hashing via a library, sessions, object-level authorisation with tests, dependency audit, security logging and a `security.txt` plus disclosure policy, and writes a short security review. Optional: practise on OWASP Juice Shop **running on localhost only**.

### 3. Applied Cryptography Fundamentals (`applied-cryptography-fundamentals`, intermediate)
Prerequisites: courses `cybersecurity-fundamentals`, `python-for-beginners`; knowledge: comfortable with bytes/hex or willing to learn.
1. `crypto-foundations` — What cryptography can and cannot do: `crypto-goals-and-limits` (confidentiality, integrity, authenticity, non-repudiation; Kerckhoffs; don't roll your own; crypto doesn't fix bad access control), `randomness-and-keys` (CSPRNG vs PRNG, `secrets`, key length, entropy of passwords vs keys), `bytes-encoding-xor` (bits, bytes, hex, Base64 is not encryption, XOR and the one-time pad, why key reuse breaks it).
2. `hashing-and-macs` — Hashing and message authentication: `hash-functions` (properties, SHA-2/SHA-3, avalanche, MD5/SHA-1 broken, integrity checks and download verification), `hmac-and-integrity` (MACs vs hashes, HMAC, constant-time compare, signed webhooks/cookies), `password-hashing-kdfs` (Argon2id, scrypt, bcrypt, PBKDF2; salts and peppers; HKDF vs password KDFs).
3. `symmetric-encryption` — Symmetric encryption: `block-ciphers-and-modes` (AES, why ECB leaks, IVs, CBC/CTR at concept level), `authenticated-encryption` (AEAD, AES-GCM, ChaCha20-Poly1305, nonces, AAD, nonce reuse consequences), `symmetric-encryption-in-practice` (library choice: libsodium, Web Crypto, Python `cryptography`, Node `crypto`; envelope encryption; encrypting at rest vs in transit).
4. `public-key-crypto` — Public-key cryptography: `key-exchange-asymmetric` (Diffie–Hellman/ECDH intuition, RSA/ECC at concept level, hybrid encryption), `digital-signatures` (what a signature proves, Ed25519/ECDSA/RSA-PSS, code signing, signatures vs MACs), `post-quantum-transition` (FIPS 203/204/205, harvest-now-decrypt-later, hybrid key exchange, crypto agility and inventory).
5. `protocols-pki` — Protocols and PKI: `certificates-and-pki` (X.509, chains of trust, CAs, validation, revocation, Certificate Transparency at concept level), `tls-in-practice` (TLS 1.3 handshake at concept level, configuration, HSTS, certificate automation), `tokens-and-signed-data` (JWT/JWS, alg pinning, HMAC-signed URLs and webhooks, replay protection with timestamps and nonces).
6. `keys-and-review` — Key management and review: `key-management-lifecycle` (SP 800-57 lifecycle: generation, distribution, storage in KMS/HSM, rotation, revocation, destruction; key-compromise response), `common-crypto-failures` (A04 catalogue: hardcoded keys, ECB, nonce reuse, weak randomness, homemade crypto, `==` MAC compare, disabled cert validation), `crypto-design-review` (review lesson: reviewing a design, course summary, where next).
Capstone: **Design and review a secure file-sharing feature** — a design document for encrypting files at rest and sharing them between users of a fictional app (key hierarchy, algorithms with justification, nonce strategy, key rotation and compromise plan, threat model), a small Python prototype on the learner's own machine using only the standard library for the parts it supports (HMAC-authenticated manifest, PBKDF2-derived key-wrapping demo clearly labelled as teaching-only) **or** a vetted library (`cryptography`'s AESGCM / libsodium) for real encryption, known-answer tests, and a review of a provided flawed snippet.

### 4. Digital Forensics and Incident Response (`digital-forensics-incident-response`, intermediate)
Prerequisites: courses `cybersecurity-fundamentals`; knowledge: reading Python, basic command-line and log formats helpful.
1. `ir-foundations` — Incident response foundations: `incident-response-lifecycle` (SP 800-61r3 and CSF 2.0 functions; classic lifecycle mapped), `preparation-and-playbooks` (IR plan, roles, RACI, contact lists, playbooks, jump kit, out-of-band comms), `authority-law-and-ethics` (authorisation and scope, privacy of evidence, legal counsel, law enforcement contact, employee monitoring caveats, not legal advice).
2. `detection-triage` — Detection and triage: `logs-and-telemetry` (sources: auth, application, web server, DNS, proxy, EDR, cloud audit; time sync; retention; SP 800-92), `alert-triage` (true/false positives, severity and priority, enrichment, ATT&CK mapping for describing behaviour), `indicators-and-scoping` (IOCs vs behaviours, pivoting, pyramid of pain at concept level, scoping questions).
3. `evidence-handling` — Evidence handling: `forensic-principles` (RFC 3227 order of volatility, minimise change, document everything, live vs dead acquisition at concept level), `evidence-integrity-hashing` (SHA-256 on acquisition and verification, working copies, write-blocking concept), `chain-of-custody-notes` (custody records, contemporaneous notes, evidence labelling, storage).
4. `analysis` — Analysis: `timeline-analysis` (normalising to UTC, clock skew, merging sources, building a timeline), `host-artifacts` (conceptual: processes, persistence locations, scheduled tasks, filesystem MACB timestamps and their caveats, user activity artefacts; no tool tutorials), `network-cloud-evidence` (flow logs, DNS, proxy, email headers, cloud control-plane audit logs, identity provider logs).
5. `contain-recover` — Containment and recovery: `containment-strategies` (short vs long term, isolate vs observe trade-off, preserving evidence while containing, account and token revocation), `eradication-recovery` (root cause, rebuild vs clean, credential and key rotation, restore validation, monitoring for return), `communication-notification` (internal updates, executives, customers, regulators, GDPR Art. 33/34 at concept level, holding statements, coordination).
6. `learn-improve` — Learning and improvement: `post-incident-review` (blameless review, root cause vs contributing factors, action items, metrics such as time to detect/contain), `tabletop-exercises` (designing and facilitating a tabletop, injects, evaluating), `dfir-review` (review lesson: course summary, careers, where next).
Capstone: **Investigate a synthetic incident** — the brief embeds a small synthetic dataset (≈ 30–50 lines across auth log, web access log and cloud audit log, fictional company, documentation IP ranges 192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24 and example.com/example.org domains only) for a credential-stuffing-then-data-access incident. Deliverables: triage notes, evidence register with SHA-256 hashes of the provided files and a custody log, a UTC timeline, scope and impact assessment, containment and recovery plan, notification decision memo, blameless post-incident review and a 45-minute tabletop based on it. Learners write Python on their own machine to parse and correlate the provided logs.

Lookalike or malicious-looking domains in phishing and incident examples must use a reserved name so they can never resolve to a real site: for example `examp1e-billing.example`, `login-check.invalid` or `bad-actor.test` (RFC 2606/6761). The lint rejects any other unlisted host.

Use documentation IP ranges (RFC 5737: 192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24; IPv6 2001:db8::/32) and `example.com`/`example.org`/`example.net` for every IP address and domain in every course.
