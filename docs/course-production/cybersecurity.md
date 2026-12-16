# Cybersecurity track: production report

Branch `courses/cybersecurity-expansion`, based on `origin/main` 79f17d5. Report date 2026-12-16. **Status: all four courses are `status: "draft"`. Nothing is merged, pushed or deployed.**

Writer brief, coverage map and verified references: [`cybersecurity-writer-brief.md`](cybersecurity-writer-brief.md).

## 1. Catalogue inspection and duplicate replacement

Before this branch, the catalogue had 54 published courses and 19 draft outlines. Exactly one covered security: `cybersecurity-fundamentals` v1 (published, 17 lessons). It duplicated course 1 of this brief. Its modules 3–5 (web weaknesses, cryptography basics, operations and incident response) also overlapped the three new specialist courses. No draft outline covered security. `privacy-aware-learning-analytics` covers privacy for learning data only, so it is not a duplicate.

Decision: **replace v1 in place.**
- `cybersecurity-fundamentals` is rewritten as version 2 under the same id. Pathways, prerequisites and links therefore keep working.
- It becomes an introduction that hands depth to the specialist courses.
- The 14 v1 lesson ids whose topic carries over are kept, so saved progress survives.
- Three v1 lessons are retired: `cross-site-scripting`, `csrf-cookies-and-https` and `keys-and-signatures`. Their depth moves to Secure Software Development and Applied Cryptography.
- The track test checks both the kept ids and that no other catalogue entry duplicates a track subject.

## 2. Course coverage

| Course | Level | Prerequisites | Lessons | Words | Questions | Computed hours |
|---|---|---|---|---|---|---|
| Cybersecurity Fundamentals (v2) | Beginner | none | 18 | 12,256 | 92 | 11.5 |
| Secure Software Development | Intermediate | Fundamentals, JavaScript Fundamentals | 18 | 11,488 | 92 | 15.5 |
| Applied Cryptography Fundamentals | Intermediate | Fundamentals, Python for Beginners | 18 | 11,439 | 85 | 17 |
| Digital Forensics and Incident Response | Intermediate | Fundamentals | 18 | 12,623 | 86 | 14 |

Every course has:
- 6 modules of 3 lessons each.
- 7–8 course objectives, 21–31 glossary terms, and 7–8 resources from the verified list.
- In every lesson:
  - 2–4 objectives and key terms
  - a misconception callout and a worked example
  - two knowledge checks with per-option feedback
  - one exercise
- A review lesson to close the course.

**Cybersecurity Fundamentals (v2).** Modules: Thinking like a defender (CIA, risk, STRIDE, defence in depth, zero trust) · Identity, access and passwords (authn/authz, SP 800-63B-4 passwords, MFA, passkeys, sessions) · People, devices and networks (phishing, patching and hardening, network basics) · Web and application risks (OWASP Top 10:2025, injection and XSS, access control) · Protecting data and privacy (encoding/hashing/encryption, HTTPS, privacy principles) · Secure operations and response (logging, backups, incident first steps, responsible disclosure, ethics and law). Capstone: *Security baseline for a small organisation*, a desk-based exercise for a fictional co-op, 360 min.

**Secure Software Development.** Modules: Security across the lifecycle (SSDF, design-time threat modelling, secure design principles) · Handling untrusted input (validation, injection prevention, output encoding/CSP) · Authentication and sessions (implementation, sessions/JWT/OAuth per RFC 8725 and 9700, CSRF/SSRF) · Access control in code (central policy, object-level authorisation, authorisation-matrix testing) · Dependencies, secrets and configuration (supply chain, secrets, configuration and error handling) · Verification, logging and response (testing your own code, security logging, vendor-side vulnerability handling with security.txt, CVSS v4.0, KEV and EPSS). Capstone: *Harden a small notes API you build locally*. The starter is a standard-library Python API bound to 127.0.0.1 with marked weaknesses. 600 min.

**Applied Cryptography Fundamentals.** Modules: What cryptography can and cannot do (goals, randomness, bytes/XOR) · Hashing and message authentication (hash functions, HMAC, password hashing and KDFs) · Symmetric encryption (modes, AEAD, using libraries) · Public-key cryptography (key exchange and hybrid encryption, signatures, post-quantum transition with FIPS 203/204/205) · Protocols and PKI (certificates, TLS 1.3, signed tokens and replay protection) · Key management and review (SP 800-57 lifecycle, common failures, design review). Capstone: *Design and review a secure file-sharing feature*: a design document, a local prototype using a vetted library, and review of a deliberately flawed snippet. 720 min.

**Digital Forensics and Incident Response.** Modules: Incident response foundations (SP 800-61 Rev. 3 and CSF 2.0, preparation and playbooks, authority/law/ethics) · Detection and triage (logs and telemetry, alert triage, indicators and scoping) · Evidence handling (RFC 3227 order of volatility, integrity hashing, chain of custody) · Analysis (UTC timelines, host artefacts at concept level, network, identity and cloud evidence) · Containment and recovery (containment, eradication and recovery, notification including GDPR Art. 33/34) · Learning and improvement (blameless review, tabletop exercises, review). Capstone: *Investigate a synthetic incident*: 41 embedded log lines across three sources, with timeline, evidence register, custody log, notification memo, post-incident review and a tabletop. 540 min.

### Required themes

The track test fails if any theme is missing.

| Theme | Primary owner | Also covered in |
|---|---|---|
| Threat modelling | Fundamentals (STRIDE), Secure Software Development (design-time, per element) | Crypto (threat model for crypto choices) |
| Authentication | Fundamentals (user practice), Secure Software Development (implementation) | Crypto (password hashing internals) |
| Access control | Secure Software Development | Fundamentals |
| Secure coding | Secure Software Development | Fundamentals (OWASP Top 10:2025 overview) |
| Encryption concepts | Applied Cryptography | Fundamentals, DFIR (evidence hashing) |
| Vulnerability prevention and management | Secure Software Development | Fundamentals (patching) |
| Logging | Secure Software Development (application logging), DFIR (logs as evidence) | Fundamentals |
| Incident response | DFIR | Fundamentals (first hour), Crypto (key compromise) |
| Privacy | Fundamentals | DFIR (breach notification), Secure Software Development (privacy by design) |
| Responsible disclosure | Fundamentals (finder's view), Secure Software Development (vendor's view) | |

## 3. Educational exercises

The courses contain 72 exercises, one per lesson.

| Type | Fundamentals | Secure Software Development | Applied Crypto | DFIR | Total |
|---|---|---|---|---|---|
| code (runnable JS/Python) | 6 | 7 | 7 | 7 | **27** |
| classify | 3 | 3 | 3 | 2 | 11 |
| match | 3 | 3 | 2 | 3 | 11 |
| reflect (model answer in `guidance`) | 3 | 2 | 2 | 3 | 10 |
| order | 2 | 1 | 2 | 2 | 7 |
| predict | 1 | 2 | 2 | 1 | 6 |

**All 27 code exercises are defensive builds**, for example:
- a password-policy validator following SP 800-63B-4
- a default-deny firewall evaluator
- a query builder that refuses string concatenation
- context-aware HTML escaping
- a JWT header and claim checker
- an authorisation policy tested per role
- a log formatter that neutralises CR/LF and redacts secrets
- security.txt checks and vulnerability triage ordering
- signed-webhook verification
- a nonce-reuse detector
- a toy certificate-chain validator
- failed-login burst detection
- evidence hash verification
- a chain-of-custody gap checker
- UTC timeline merging
- cloud-to-web log correlation
- response metrics

**Solutions are verified in three ways:**
1. **Node and CPython:** `validate-content.mjs` runs each solution against its tests under Node or CPython 3.15. All pass, and no starter passes.
2. **In-browser runners:** I rendered every lesson headlessly with Playwright in a scratch copy, with the courses set to published and Firebase in its documented guest mode. The branch was not changed. The starter and the solution of all 27 code exercises then ran in the app's own runners: the JS Web Worker, and Pyodide for 15 Python exercises. All solutions pass and all starters fail.
3. **Non-code answer keys:** every classify, match, order and predict exercise has an `explain` that justifies the key. The writers ran each predict snippet to confirm the accepted output. Every reflect exercise has a model answer of at least 80 words.

The browser run caught one real defect. Pyodide's `hashlib` has no `pbkdf2_hmac`, so the Applied Crypto PBKDF2 exercise passed in CPython but failed in the browser. The fix:
- The exercise now provides a helper that calls `hashlib.pbkdf2_hmac` where it exists and otherwise computes the same RFC 8018 algorithm with `hmac`.
- The known-answer test value comes from CPython's `pbkdf2_hmac`, and the fallback was checked to produce identical output.
- The brief now forbids `pbkdf2_hmac` in exercises.

**Safety:**
- Every exercise and capstone works on embedded synthetic data, on code the learner writes, or on software running on the learner's own machine. OWASP Juice Shop and WebGoat are mentioned only as "run on localhost".
- No exercise touches a third-party system.
- Each course description and capstone brief states the authorised-testing rule.
- The track lint enforces:
  - a verified-URL allowlist
  - no offensive tool names
  - IPv4 addresses only in RFC 5737, private or loopback ranges
  - reserved example domains only, such as `.example` and `.invalid`

## 4. Assessment validation

| | Fundamentals | Secure Software Development | Applied Crypto | DFIR |
|---|---|---|---|---|
| Module assessments | 6 × 7 q | 6 × 7 q | 6 × 6 q | 6 × 6 q |
| Final | 14 q | 14 q | 13 q | 14 q |
| Question types used | 8 | 8 | 8 | 8 |
| Single/scenario keys at length rank 1/2/3/4 (each allowed 10–40%) | 23/29/17/32% | 31/24/20/25% | 29/23/27/21% | 29/17/20/34% |
| Multi-selects answered by "pick the longest" | 2/12 | 0/10 | 1/10 | 0/8 |

The 8 question types are single, scenario, multi, fill, order, debug, code and short.

Checks applied to all four courses (all pass):
- **Content validator** (`npm run validate`): zero errors and zero warnings, and every code exercise is executed.
- **Track lint** (`node scripts/cyber-track-lint.mjs`), which validates each course *as if published*:
  - lessons of at least 450 words
  - 15–25 lessons, an exercise in every lesson, at least 6 code exercises, no exercise type above 40%
  - assessment sizes and variety
  - feedback on every option, and no option named by letter or position
  - length-rank balance, including that no assessment can be passed by always picking one length rank
  - multi-select cues: at most 40% with exactly one wrong option, at most 30% whose wrong options are exactly the longest or shortest, no "all/none of the above"
  - the safety rules in section 3
- **Independent audit lint:** the academy's `assessment-lint.mjs` from the unmerged `fix/audit-remediation` branch, run read-only on the courses treated as published, reports **0 failing checks for all four**. It first flagged multi-select cues in three courses. Those were fixed, and the lint's thresholds were ported into the track lint.
- **Test suite** (`npm run check`: catalogue sync, validator and node tests): **114/114 pass**. That is the 106 existing tests plus 8 new ones in `tests/cybersecurity.test.mjs`. The existing test that forbids passing by always picking one letter also covers these courses.
- **Headless UI smoke test:** the four course pages render as "In development" with no console errors. All 72 lessons render with the correct title and no raw Markdown in the scratch copy set to published.

## 5. Outstanding limitations

1. **Human expert review has not happened.**
   - All content was written by AI agents and checked by AI and automated tests only.
   - Before publication, a qualified security practitioner and an instructional reviewer should read every lesson and assessment.
   - In particular, they should check the accuracy points in item 2.
2. **Accuracy points.**
   - **Checked against the primary source on 2026-12-16; the course text matches:**
     - RFC 9700 §2.4: the password grant "MUST NOT be used". One sentence in Secure Software Development was corrected from "should not" to match.
     - RFC 9700: public clients MUST use PKCE; clients SHOULD NOT use the implicit grant.
     - RFC 3227 §2.1: memory sits in the same group as the routing table, ARP cache and process table. The brief was corrected to match.
     - SP 800-63B-4 (HTML edition):
       - no password hints, and no knowledge-based or security questions (SHALL NOT)
       - failed attempts must be rate-limited (SHALL)
       - minimum 15 characters for single-factor use and 8 with MFA
       - a maximum length of at least 64 SHOULD be permitted
     - SP 800-38D §8.3: with random IVs, total invocations "shall not exceed 2^32".
     - OWASP Session Management Cheat Sheet: session IDs need at least 64 bits of entropy.
     - OWASP Password Storage Cheat Sheet: PBKDF2-HMAC-SHA256 at 600,000 iterations; scrypt at N=2^17, r=8, p=1.
     - MITRE ATT&CK page titles:
       - T1110.004 Credential Stuffing
       - T1078 Valid Accounts
       - T1098 Account Manipulation
       - T1530 Data from Cloud Storage
     - OWASP Top 10:2025: category names and numbers checked against owasp.org/Top10/2025.
   - **Still flagged for expert review:**
     - **Paraphrases:** the plain-language Top 10 summaries are not OWASP's wording.
     - **Illustrative mapping:** the classic incident-response lifecycle mapped to CSF 2.0 functions is not quoted from SP 800-61 Rev. 3.
     - **ASVS 5.0 levels:** "ASVS 5.0 keeps three levels" was not confirmed, because the project page does not state it.
     - **Unrun API sketches:** `cryptography`'s AESGCM, PyJWT `decode` and the `argon2-cffi` defaults. The packages are not installed here.
     - **Pyramid of Pain:** the attribution was not checked.
     - **GDPR:** articles beyond the brief, each with a not-legal-advice caveat: Art. 4(12), 6, 33(2), 33(4), 33(5) and 34(3).
     - **Undated general claims:** MD5 and SHA-1 collisions, hybrid post-quantum deployment in TLS, AES-128 against Grover's algorithm, and cloud data-access logging often off by default.
3. **The branch is not mergeable as-is.** Because the brief requires draft status, merging would turn the live v1 Cybersecurity Fundamentals into "In development". The "Learn Full-Stack Web Development" and "Foundations of Computer Science" pathways list it, so it would drop out of learning there too. Publish all four together by setting `status: "published"`, running `npm run build:catalog && npm run check`, and then merging.
4. **Saved progress:** learners who completed the retired v1 lessons `cross-site-scripting`, `csrf-cookies-and-https` or `keys-and-signatures` will have orphaned progress entries. No migration was written. Course completion for v2 needs the four new lessons too. How existing v1 completions and certificates behave after the swap has not been tested.
5. **Not done (out of scope):**
   - No new pathway was added. A "Security" pathway would be a natural follow-up.
   - No catalogue codes were assigned, because School C has none and codes must not be invented.
   - No Thai or Japanese versions exist.
   - No accessibility audit was run beyond the existing app's rendering.
6. **References:** about 85 URLs returned HTTP 200 on 2026-12-16. Some were deliberately left out because they blocked automated checks or failed: ISO pages (403), EDPB (502), securityheaders.com (403) and one Wikipedia page (404). ISO/IEC 29147 and 30111 are named in the text but not linked. Links can rot, and no scheduled link check exists.
7. **Time estimates** are computed by the platform (11.5–17 h). Their realism, especially for the capstones (6–12 h), has not been tested with learners.

## Reproduce

```bash
npm run build:catalog && npm run check      # catalogue sync, validator, 114 tests
node scripts/cyber-track-lint.mjs           # track lint, all four courses
```
