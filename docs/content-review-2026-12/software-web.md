# Content review, December 2026: software, web and security courses

**This is an AI review.** An AI agent read every module, question, exercise and project in the ten courses below, ran code where possible and checked selected claims against primary sources. No human subject expert has reviewed the courses or these edits.

Severity: **high** = teaches or grades something wrong; **medium** = factual error or contradiction a learner could rely on; **low** = clarity, attribution or a missing accepted answer.

| Course | High | Medium | Low |
|---|---|---|---|
| advanced-react-state-management | 0 | 1 | 2 |
| typescript-professional-development | 0 | 1 | 0 |
| uiux-design-systems | 1 | 1 | 1 |
| web-accessibility-performance | 0 | 4 | 1 |
| clean-architecture-maintainable-code | 0 | 0 | 0 |
| object-oriented-design-patterns | 0 | 0 | 0 |
| refactoring-legacy-code | 0 | 0 | 0 |
| software-architecture-system-design | 0 | 0 | 2 |
| secure-software-development | 0 | 1 | 4 |
| digital-forensics-incident-response | 0 | 1 | 0 |
| **Total** | **1** | **9** | **10** |

No wrong answer key was found. No ids, answer indexes or option orders changed.

## Defects fixed

"M2 L5" means module 2, lesson 5.

### advanced-react-state-management
- **M1 L1, medium.** Reconciliation was described as part of the commit phase, which contradicts the later question that places it before the commit. The comparison is now in the render step; the commit applies the differences.
- **M1 L2, low.** Elements passed as `children` were said to be created by "the parent's parent". They are created by the component that renders the wrapper.
- **M3 L1, low.** An effect that sets derived state "always" shows a stale frame. Now "can".

### typescript-professional-development
- **M5 assessment Q2 (debug), medium.** The model fix returned `ToolSchema.parse(body)`, but this course's own `parse` returns a `Result`, not a `Tool`, so the fix would not compile. The fix is now the `unknown` annotation, and the explanation says to validate before returning.

### uiux-design-systems
- **M2 L5 exercise and body, high.** The exercise ranked a group's `$type` above the alias target's type. The [Design Tokens Format Module 2025.10](https://www.designtokens.org/TR/2025.10/format/) says a reference takes the type of the token it references, and group inheritance applies only otherwise. Prompt, solution, hint and body corrected; one test added. The former solution now fails and the corrected one passes. A learner's saved answer to this exercise may fail if it is run again.
- **M2 L3, and the project's tokens milestone and zoom test case, medium.** Learners were told text "really doubles" at 200% zoom, which the lesson's own `clamp()` example does not do (about 1.56 times at a 1280px window). Reworded around reaching 200%.
- **M3 L3 ordering exercise, low.** "Find the content width" could sit in more than one position. It now depends on the new container.

### web-accessibility-performance
- **M1 L1, medium.** NSAccessibility was given as the iOS API. iOS uses UIAccessibility.
- **M3 L2 worked review, medium.** A 280px card was said to overflow a 320px viewport. The card is now 380px.
- **M3 L3, low.** "24×24 of padding" now reads as padding the button out to at least 24×24.
- **M5 L2, medium.** The text promised that yielding makes INP end at the next painted frame. Yielding only gives the browser a chance to paint; the text now says so and names the stricter approach.
- **M5 L5, medium.** The axe example omitted the WCAG 2.1 rule tags, so it skipped those checks. `wcag21a` and `wcag21aa` added.

### software-architecture-system-design
- **M6 L3, low.** The JavaScript seat model was called "the same logic" as the SQL, but it lets a buyer renew a hold that the SQL refuses. The difference is now stated.
- **Final Q9 (code), low.** `toReversed` is also correct and is now accepted.

### secure-software-development
- **M3 L2, M3 assessment Q5 and final Q5, low.** Expiry and lifetime advice was attributed to RFC 8725, whose text does not mention `exp`, `nbf` or lifetimes. The claims are defined in RFC 7519. Attribution corrected.
- **M4 assessment Q2 (code), low.** The blank needed a variable name the prompt never gave. The prompt now names `user`.
- **M6 assessment Q3 (order), low.** The disclosure-date and credit steps had more than one defensible position. The wording now fixes the order.
- **Project, "Cross-user access is refused", medium.** It expected a log with both user IDs, but the owner-scoped lookup the course teaches never learns the owner. It now expects the requester's ID and the note ID.
- **Final Q10 (fill), low.** "deactivate" is now accepted.

### digital-forensics-incident-response
- **M5 L3 example answer, medium.** Exposure "1–9 November" contradicted the folder being secured on 11 November. Now 3–11 November, which keeps the stated nine days.

## Links and references, all 73 courses (by script)

- All prerequisites, course links and lesson links resolve. Five course links lead to planned courses, which open an "In development" page: testing-debugging, computer-networks, open-source-collaboration, cloud-deployment and ai-safety-ethics. No course links to a lab. Lesson titles mentioned in plain text were not checked by script.
- **Nine links open an empty catalogue.** "Teaching & Facilitation" is not a track of any course. The files belong to other lanes. In each, replace `[Teaching & Facilitation](#/courses?track=Teaching%20%26%20Facilitation)` with `[Education & Learning Design](#/courses?school=education)`:
  - `learning-transfer-research.js:4554`
  - `motivation-and-learner-agency.js:2293`
  - `designing-practice-activities.js:3414`
  - `design-an-evidence-informed-lesson.js:4559`
  - `evaluating-learning-interventions.js:4581`
  - `misconception-diagnosis.js:3341` (also change the following word "track" to "courses")
  - `memory-and-retrieval-basics.js:2339`
  - `feedback-that-improves-learning.js:3423`
  - `spaced-practice-planning.js:3403`
- **External URLs:** 1,173 unique addresses checked, and no confirmed dead link. These could not be confirmed by script:
  - 80 answered 403: doi.org 67, docs.moodle.org 9, ico.org.uk 2, educationendowmentfoundation.org.uk 1, blog.cathy-moore.com 1.
  - The FTC COPPA FAQ in `privacy-aware-learning-analytics` answered 404, but so does the FTC home page for the same tool, and search still lists the address. It needs a click in a browser.
  - `journals.sagepub.com/doi/10.1177/1529100612453266` in `adaptive-learning-prototype-design` timed out twice.

## Claims checked against primary sources

React 19.3 changelog; TypeScript 7.0 announcement; WCAG 3 draft date; CrUX release notes; Baseline status of the CSS features cited; OWASP Top 10:2025 names; OWASP password storage parameters; NIST SP 800-61r3 and SP 800-218 (version 1.1 is still final, 1.2 is a draft); SP 800-63B-4 password rules; MITRE ATT&CK technique names; RFC 3227 order of volatility.

## Open items for a human expert

- **Popover Baseline date.** MDN and the web-features data disagree on whether it is widely available. Text left as it is.
- **GDPR and incident-notification advice** (digital forensics M5 L3) needs a privacy lawyer. It was checked for internal consistency only.
- **Not checked against the source:** ASVS 5.0 requirement numbers, RFC 9116 details and CVSS wording in secure software development.
- **React and TypeScript lesson code** was read but not compiled in this review, because those packages are not installed here.
- **Screen-reader and browser behaviour** described in the accessibility course was not tested with real assistive technology.

## Verification

- All 91 code exercises in the ten courses: every solution passes its tests and every starter fails (74 JavaScript, 9 HTML in a headless browser, 8 Python).
- 14 of the 22 predict-the-output exercises were run and match their accepted answers. The other eight (three React, four TypeScript types, one CSS) were checked by reading only.
- All 120 lesson samples that state their output produce it. Samples without a stated output were read, not run.
- `tests/content.test.mjs`, `tests/assessment-cues.test.mjs` and `tests/frontend-design.test.mjs`: 24 of 24 pass. `tests/content-software-web.test.mjs` (new): 2 of 2 pass.
- `scripts/validate-content.mjs` **exited 1**, with no error in these ten courses. Two solutions in `adaptive-learning-prototype-design` (`heuristic-failure-modes`, `bkt-mastery-and-plausibility`) hit the 2-second limit while the machine was heavily overloaded. Both pass all their tests with a longer limit. The validator also skipped Python exercises under that load, so it should be run again on a quiet machine.
