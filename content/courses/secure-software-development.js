export default {
  id: "secure-software-development",
  version: 1,
  status: "published",
  track: "Cybersecurity",
  title: "Secure Software Development",
  subtitle: "Design, build and ship code that resists attack",
  summary:
    "A practical, defensive course for developers: threat modelling at design time, handling untrusted input, authentication and sessions, access control in code, dependencies and secrets, security testing of your own app, security logging and handling vulnerability reports.",
  description: `Most vulnerabilities are ordinary bugs with security consequences: a query built by joining strings, a page that prints user input as HTML, an endpoint that checks you are logged in but not whether the record is yours, a secret committed to a repository, an error page that reveals too much. This course teaches you to prevent those bugs where they start, in design and in code, and to catch the ones that slip through.

You will work through the lifecycle the way a development team does: security requirements and threat models during design, safe handling of untrusted input, login and session handling, authorisation checks that you can test for every role, the software supply chain, secrets and configuration, security testing, application security logging, and how a vendor receives, triages, fixes and discloses vulnerability reports. Throughout, the course follows widely used references such as the NIST Secure Software Development Framework (SSDF), the OWASP Top 10:2025, the OWASP Application Security Verification Standard (ASVS) and the OWASP Cheat Sheet Series.

Every lesson explains why a defence works and what goes wrong without it, and gives you something to practise. Seven exercises are runnable JavaScript or Python in which you write defensive functions: an allowlist validator, a query builder that refuses string concatenation, context-aware HTML escaping, a token-claims checker, an authorisation policy tested for every role, a log sanitiser and a vulnerability triage queue. The capstone has you harden a small notes API that you build and run on your own computer.

The course is defensive throughout. It explains how attacks work only so that you can prevent, detect and respond to them. Every exercise uses synthetic data, code you write, or software running on your own machine. Only test systems you own or have explicit written permission to test: unauthorised access to computer systems is a criminal offence in many jurisdictions, and nothing in this course asks you to probe, scan or test anyone else's website, network or account.`,
  school: "cs",
  level: "intermediate",
  audience: "Developers who can already write JavaScript and short Python programs and want to design, build, test and maintain software that holds up against attack.",
  updated: "2026-12",
  tags: ["secure coding", "appsec", "owasp", "threat modelling", "ssdf", "input validation", "sql injection", "xss", "authentication", "sessions", "access control", "supply chain", "secrets", "security logging", "vulnerability disclosure", "cybersecurity"],
  skills: [
    "Threat-model a feature at design time and track mitigations to completion",
    "Validate untrusted input and prevent injection and cross-site scripting",
    "Implement login, sessions and tokens using vetted libraries and safe defaults",
    "Enforce and test object-level authorisation for every role",
    "Manage dependencies, secrets and configuration securely",
    "Write security logs that support detection without leaking data",
    "Receive, triage and disclose vulnerability reports as a vendor",
  ],
  objectives: [
    "Plan security activities across the development lifecycle using the NIST SSDF practice groups and the OWASP ASVS as a source of requirements",
    "Build a data flow diagram for a feature, apply STRIDE per element and turn the threats into tracked, testable mitigations",
    "Write allowlist validation, parameterised queries and context-aware output encoding, and explain why each one stops its class of bug",
    "Implement password storage, session handling and token validation with vetted libraries, and defend state-changing and outbound requests against request forgery",
    "Design a central, deny-by-default authorisation policy, enforce it at the object level and prove it with an authorisation test matrix",
    "Reduce supply-chain, secrets and configuration risk with lockfiles, SBOMs, secret managers, secure defaults and safe error handling",
    "Log security events without secrets or injection, and triage and disclose vulnerabilities using CVSS v4.0, exploitation evidence and a published security.txt",
  ],
  prerequisites: {
    courses: ["cybersecurity-fundamentals", "javascript-fundamentals"],
    knowledge: [
      "Reading and writing short Python programs: functions, dictionaries and exceptions",
      "Basic HTTP: requests, responses, methods, status codes, headers and cookies",
      "Basic SQL: SELECT, INSERT, UPDATE and WHERE clauses",
    ],
  },
  resources: [
    { title: "NIST SP 800-218: Secure Software Development Framework (SSDF) v1.1", url: "https://csrc.nist.gov/pubs/sp/800/218/final", note: "The NIST framework of secure development practices, organised into four practice groups: PO, PS, PW and RV" },
    { title: "OWASP Top 10:2025", url: "https://owasp.org/Top10/2025/", note: "The 2025 edition of OWASP's awareness list of the most critical web application security risks" },
    { title: "OWASP Application Security Verification Standard (ASVS)", url: "https://owasp.org/www-project-application-security-verification-standard/", note: "A detailed, testable list of application security requirements, usable as a requirements source and review checklist" },
    { title: "OWASP Cheat Sheet Series", url: "https://cheatsheetseries.owasp.org/", note: "Concise, practical guidance on specific defences, from input validation to logging" },
    { title: "CISA Secure by Design", url: "https://www.cisa.gov/securebydesign", note: "CISA's guidance for software makers on taking ownership of customer security outcomes" },
    { title: "UK NCSC: Secure development and deployment guidance", url: "https://www.ncsc.gov.uk/collection/developers-collection", note: "Principles for secure development and deployment from the UK National Cyber Security Centre" },
    { title: "CWE Top 25 Most Dangerous Software Weaknesses", url: "https://cwe.mitre.org/top25/", note: "MITRE's list of the most common and impactful software weakness types" },
    { title: "RFC 9116: security.txt", url: "https://www.rfc-editor.org/rfc/rfc9116", note: "The standard file format that tells researchers how to report vulnerabilities to you" },
  ],
  glossary: [
    { term: "Secure development lifecycle", definition: "A development process with security activities built into every phase, from requirements and design to release and maintenance." },
    { term: "SSDF", definition: "NIST's Secure Software Development Framework (SP 800-218), which groups secure development practices into PO, PS, PW and RV." },
    { term: "ASVS", definition: "The OWASP Application Security Verification Standard: a list of testable security requirements for applications." },
    { term: "Threat model", definition: "A structured description of a system, what could go wrong with it, and what you will do about it." },
    { term: "Data flow diagram (DFD)", definition: "A diagram of external entities, processes, data stores and the data flowing between them, with trust boundaries marked." },
    { term: "Trust boundary", definition: "A point where data or control passes between parts of a system with different levels of trust." },
    { term: "Abuse case", definition: "A description of how someone could deliberately misuse a feature, written alongside the normal use case." },
    { term: "Attack surface", definition: "All the points where an attacker can try to send data into, or get data out of, a system." },
    { term: "Allowlist validation", definition: "Accepting input only if it matches a definition of what is known to be good, and rejecting everything else." },
    { term: "Parameterised query", definition: "A database query in which user values are sent separately from the SQL text, so they are always treated as data." },
    { term: "Output encoding", definition: "Converting data into a safe form for the context it is inserted into, such as HTML text or an attribute." },
    { term: "Content Security Policy (CSP)", definition: "An HTTP response header that tells the browser which sources of scripts and other content a page may load." },
    { term: "Session fixation", definition: "An attack in which a session ID chosen or known by an attacker remains valid after the victim logs in." },
    { term: "CSRF", definition: "Cross-site request forgery: a forged request sent by a victim's browser to a site where the victim is logged in." },
    { term: "SSRF", definition: "Server-side request forgery: tricking a server into making a request to a destination the attacker chooses." },
    { term: "RBAC", definition: "Role-based access control: permissions are granted to roles, and users get permissions through their roles." },
    { term: "ABAC", definition: "Attribute-based access control: decisions use attributes of the user, the resource, the action and the context." },
    { term: "IDOR / BOLA", definition: "Insecure direct object reference, also called broken object level authorisation: accessing another user's object by changing its identifier." },
    { term: "SBOM", definition: "Software bill of materials: a machine-readable inventory of the components and versions in a piece of software." },
    { term: "Lockfile", definition: "A file that pins the exact versions (and often hashes) of every direct and transitive dependency." },
    { term: "Secret manager", definition: "A service that stores credentials centrally, controls and logs access to them, and supports rotation." },
    { term: "SAST / DAST", definition: "Static application security testing analyses source code; dynamic testing exercises a running application." },
    { term: "Fuzzing", definition: "Automatically feeding large numbers of generated inputs to code to find crashes and unexpected behaviour." },
    { term: "Log injection", definition: "Inserting characters such as line breaks into logged input so that it forges or corrupts log entries." },
    { term: "CVSS", definition: "The Common Vulnerability Scoring System, which rates the technical severity of a vulnerability from 0.0 to 10.0." },
    { term: "Coordinated vulnerability disclosure (CVD)", definition: "A process in which a finder reports a vulnerability privately and the vendor fixes it before details are published." },
    { term: "security.txt", definition: "A file at /.well-known/security.txt (RFC 9116) that tells researchers how to report security issues." },
  ],
  modules: [
    {
      id: "secure-sdlc",
      title: "Security across the lifecycle",
      summary: "Where security work belongs in a development process, how to threat-model a feature at design time, and the design principles that keep failures small.",
      lessons: [
        {
          id: "secure-development-lifecycle",
          title: "Security in every phase: the SSDF and security requirements",
          objectives: [
            "Describe the four SSDF practice groups and give a team activity for each",
            "Write security requirements that are specific and testable, using the ASVS as a source",
            "Explain the Secure by Design idea that security outcomes are the software maker's responsibility",
          ],
          body: `A **secure development lifecycle** is not a separate process bolted on before release. It is the ordinary development process with security activities placed where they are cheapest and most effective. A missing authorisation rule found in a design review costs a sentence. The same flaw found by a customer after release costs an incident, a patch, an advisory and some trust.

## The NIST Secure Software Development Framework

The **SSDF** (NIST SP 800-218, version 1.1) is a widely used, vendor-neutral description of what secure development involves. It does not prescribe tools or a methodology. Instead it groups practices into four families:

| Group | Name | What it covers | Example activities |
|---|---|---|---|
| **PO** | Prepare the Organization | People, process and tooling ready before coding | Security requirements, training, secure toolchains, defined roles |
| **PS** | Protect the Software | Keeping code and releases from being tampered with | Access control on repositories, signed releases, archived build provenance |
| **PW** | Produce Well-Secured Software | Building software with few vulnerabilities | Threat modelling, secure coding standards, code review, testing, secure defaults |
| **RV** | Respond to Vulnerabilities | Handling flaws found after release | Receiving reports, triage, fixing root causes, advisories |

The groups are useful as a gap check. A team that runs good code reviews (PW) but has no way for outsiders to report a flaw (RV) has a blind spot, and the framework makes it visible.

## Security requirements

Security work needs a definition of "done". Vague requirements such as "the app must be secure" cannot be designed, built or tested. A good security requirement is **specific**, **testable** and tied to a risk:

- Weak: "Passwords must be stored securely."
- Strong: "Passwords are stored only as Argon2id hashes produced by the approved library, with parameters from the team's security configuration. A unit test asserts that the stored value never equals the submitted password."

Writing these from scratch is slow and easy to get wrong. The **OWASP Application Security Verification Standard (ASVS)** is a catalogue of testable application security requirements, grouped by area (authentication, session management, access control, validation, logging and more). The current major version is 5.0, published in May 2025. Its requirements are organised into three levels, from a baseline that every application should meet to a level for the most sensitive systems. Teams commonly choose a level per application and copy the relevant requirements into their backlog as acceptance criteria.

:::example Illustrative example: turning ASVS into tickets
The fictional team behind **Quillnote**, a small notes API, picks ASVS level 1 for its first release. For the "add sharing" feature, a developer copies the access control requirements into the story as acceptance criteria: every request checks that the user may access the specific note, access is denied by default, and the checks happen on the server. Each criterion becomes at least one automated test. In review, "is it secure?" becomes "do these tests exist and pass?"
:::

## Secure by Design

The US Cybersecurity and Infrastructure Security Agency (CISA) promotes **Secure by Design**: software makers should take ownership of their customers' security outcomes instead of leaving security to configuration guides and customer vigilance. In practice this means safe defaults (multi-factor authentication available and encouraged, no default passwords), eliminating whole classes of bug (for example, by using frameworks that parameterise queries and escape output automatically), and being transparent about vulnerabilities.

:::warning Misconception: "Security is the security team's job at the end"
A final security review or penetration test cannot add security that was never designed in. It can only report what is missing, usually when changing it is most expensive. Security belongs to the people who design and build the software, with security specialists supporting them through requirements, reviews, tooling and training.
:::

## Fitting it into how you work

You do not need a heavyweight process. A small team can cover a lot with a few habits:

1. Add security acceptance criteria to stories that touch authentication, authorisation, input handling, secrets or personal data.
2. Hold a short threat-modelling session for new features that cross a trust boundary (next lesson).
3. Run automated checks in continuous integration: tests, dependency audit, secret scanning and static analysis.
4. Publish a way for people to report vulnerabilities, and decide in advance who triages them.

Each habit maps to an SSDF group, and each one is small enough to keep doing.`,
          keyTerms: [
            { term: "SSDF", definition: "NIST SP 800-218: secure development practices grouped as PO, PS, PW and RV." },
            { term: "Security requirement", definition: "A specific, testable statement of a security property the software must have." },
            { term: "ASVS", definition: "OWASP's catalogue of testable application security requirements, organised into three levels." },
            { term: "Secure by Design", definition: "CISA's principle that software makers own their customers' security outcomes, starting with safe defaults." },
          ],
          exercise: {
            type: "match",
            title: "Map activities to SSDF practice groups",
            prompt: "Match each team activity to the SSDF practice group it belongs to.",
            pairs: [
              ["Publishing a security.txt file and agreeing who triages incoming reports", "RV: Respond to Vulnerabilities"],
              ["Requiring reviews and branch protection on the main repository", "PS: Protect the Software"],
              ["Running a threat-modelling session for a new file-sharing feature", "PW: Produce Well-Secured Software"],
              ["Defining security requirements and training developers to apply them", "PO: Prepare the Organization"],
              ["Fixing the root cause of a reported flaw and checking for the same bug elsewhere", "RV: Respond to Vulnerabilities"],
              ["Configuring the framework so templates escape output by default", "PW: Produce Well-Secured Software"],
            ],
            explain:
              "PO prepares people, requirements and tools; PS protects the code and releases from tampering; PW covers designing, writing, reviewing and testing software so it has few flaws; RV covers handling vulnerabilities after release, including finding related bugs. Safe defaults in the framework are a PW practice because they make well-secured code the easy path.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A product manager writes the acceptance criterion \"The export feature must be secure\" on a story that lets users download all their notes as a file.",
              prompt: "Which rewrite gives the team a requirement they can build and test?",
              options: [
                "The export endpoint returns only notes owned by the requesting user, and a test confirms another user's notes never appear",
                "The export feature must follow current industry best practice for security and be signed off by an external security expert",
                "The export feature must pass an automated security scanner in the release pipeline before every release goes live to customers",
                "The export must be encrypted so that nobody else can read the file",
              ],
              answer: 0,
              feedback: [
                "Correct: it states a specific property (ownership) and how it will be verified.",
                "This is still vague: nobody can test \"best practice\", and a review is an activity, not a requirement.",
                "A scanner is a verification activity, and it cannot know who should see which notes. The property itself is still undefined.",
                "Encryption of the file does nothing if the export includes another user's notes in the first place.",
              ],
              explain: "A good security requirement names a concrete property and a way to verify it. Here the main risk is exporting notes the user does not own, so the requirement and its test target exactly that.",
            },
            {
              type: "single",
              prompt: "A team has strong code review and testing but no way for outside researchers to report vulnerabilities. Which SSDF practice group shows the gap?",
              options: [
                "Prepare the Organization (PO)",
                "Protect the Software (PS)",
                "Respond to Vulnerabilities (RV)",
                "Produce Well-Secured Software (PW)",
              ],
              answer: 2,
              feedback: [
                "PO covers requirements, roles and tooling. Vulnerability intake belongs to a different group.",
                "PS protects code and releases from tampering, not intake of reports.",
                "Correct: RV covers identifying, receiving and responding to vulnerabilities after release.",
                "Code review and testing are PW practices, which this team already does well.",
              ],
              explain: "Receiving and handling vulnerability reports is part of Respond to Vulnerabilities (RV). The practice groups work as a checklist for spotting gaps like this.",
            },
          ],
          takeaways: [
            "Security activities belong in every phase of development, where they are cheapest, not only before release.",
            "The SSDF's four groups (PO, PS, PW, RV) are a quick way to spot gaps in a team's practices.",
            "Security requirements must be specific and testable; the ASVS is a ready-made source of them.",
          ],
          resources: [
            { title: "NIST SP 800-218 (SSDF)", url: "https://csrc.nist.gov/pubs/sp/800/218/final", note: "The SSDF publication and its practice tables" },
            { title: "OWASP ASVS", url: "https://owasp.org/www-project-application-security-verification-standard/", note: "Testable application security requirements by area and level" },
          ],
        },
        {
          id: "design-threat-modelling",
          title: "Threat modelling a feature at design time",
          objectives: [
            "Draw a data flow diagram for a feature with trust boundaries marked",
            "Apply STRIDE per element to find threats systematically",
            "Write abuse cases and track mitigations until they are verified",
          ],
          body: `In [Cybersecurity Fundamentals](#/course/cybersecurity-fundamentals) you met threat modelling and STRIDE. This lesson applies them the way a development team does: to one feature, during design, with results that turn into tickets and tests.

The OWASP threat modelling guidance frames the work as four questions: *What are we working on? What can go wrong? What are we going to do about it? Did we do a good enough job?* Each question has a concrete output.

## What are we working on? A data flow diagram

Draw the feature as a **data flow diagram (DFD)** with four element types plus trust boundaries:

- **External entity:** a person or system outside your control (a user's browser, a payment provider).
- **Process:** your code that handles data (the API server, a background worker).
- **Data store:** where data rests (a database table, a file bucket, a cache).
- **Data flow:** an arrow showing data moving between elements.
- **Trust boundary:** a dashed line wherever data crosses between different levels of trust.

For Quillnote's new "share a note by link" feature, the diagram might be:

\`\`\`text
 OUTSIDE YOUR CONTROL     :   QUILLNOTE
                          :
 [Sender's browser] ------:--1--> (API server) <--2--> |Notes database|
                          :        ^      |
 [Recipient's browser] ---:--3-----+      |
                          :               |
 [Email service] <--------:--4------------+

 [ ] external entity   ( ) process   | | data store   : trust boundary

 1  note ID and session cookie, over HTTPS
 2  note text and share record (note ID and share token)
 3  share link containing the token, over HTTPS
 4  recipient's address and share link, over TLS
\`\`\`

In words: both browsers and the email service are external entities, so flows 1, 3 and 4 cross the trust boundary. The API server is the only process, and it alone reads and writes the notes database.

## What can go wrong? STRIDE per element

Rather than asking "what could an attacker do?" in the abstract, walk through each element and ask only the STRIDE questions that apply to its type. This widely used mapping keeps the session focused:

| Element type | Threats to consider |
|---|---|
| External entity | Spoofing, Repudiation |
| Process | Spoofing, Tampering, Repudiation, Information disclosure, Denial of service, Elevation of privilege |
| Data store | Tampering, Information disclosure, Denial of service (and Repudiation for stores that hold logs) |
| Data flow | Tampering, Information disclosure, Denial of service |

For the share-link flow, this produces threats such as:

- **Data flow, information disclosure:** the share link's token appears in a URL, so it can leak through browser history, referrer headers and server logs.
- **Process, elevation of privilege:** the API accepts a share token for note A but lets the holder edit, not just read.
- **Data store, information disclosure:** a share token is stored in plain form, so anyone with read access to the database could use it.
- **Data store, tampering:** someone with write access to the table changes which note a token points to.
- **External entity, repudiation:** a user claims they never shared a note, and there is no record of who created the link.

## Abuse cases

Alongside each **use case** ("as a user, I can share a note so a colleague can read it"), write one or two **abuse cases**: "as a malicious user, I want to guess share tokens so I can read notes I was never given." Abuse cases (also called misuse cases) turn threats into the same language as product stories, which makes them easier to prioritise and test.

:::warning Misconception: "A threat model is a document you finish"
A threat model is only useful while it matches the system. Features change, new integrations appear and old assumptions break. Keep it small and next to the code (for example, a Markdown file with a text diagram), and revisit it whenever a change crosses a trust boundary or alters what data is stored. A **living threat model** that is two pages and current is worth more than a forty-page one that describes last year's design.
:::

## What are we going to do about it? Tracked mitigations

Every threat needs a decision: mitigate, avoid, transfer or accept. Record each decision where the team already tracks work.

:::example Illustrative example: Quillnote share links
| Threat | Decision | Mitigation | Verified by |
|---|---|---|---|
| Guessable share tokens | Mitigate | 128-bit random tokens from a CSPRNG; store only a hash | Unit test on token length and source |
| Token leaks via referrer header | Mitigate | \`Referrer-Policy: no-referrer\` on shared pages | Integration test checks the header |
| Share token grants edit rights | Mitigate | Share tokens map to a read-only permission | Authorisation test matrix |
| No record of who shared | Mitigate | Log share creation with user ID and note ID | Logging test |
| Email service outage delays notifications | Accept | Notifications are best-effort; documented | Risk register entry |
:::

The final column answers the fourth question, *did we do a good enough job?* A mitigation without verification is a hope. When a threat's mitigation is a test, the threat model stays honest: if someone later removes the protection, a build fails.

## Tools

A whiteboard or a text file is enough. If your team wants a dedicated tool, OWASP Threat Dragon is a free, open-source option for drawing DFDs and recording threats.`,
          keyTerms: [
            { term: "STRIDE per element", definition: "Applying only the STRIDE categories relevant to each DFD element type." },
            { term: "Abuse case", definition: "A story describing deliberate misuse of a feature, written alongside the normal use case." },
            { term: "Living threat model", definition: "A small threat model kept with the code and updated whenever the design changes." },
          ],
          exercise: {
            type: "classify",
            title: "Which DFD element does each threat target?",
            prompt: "The Quillnote share-link feature has four kinds of element. Sort each threat by the element type it targets.",
            categories: ["External entity", "Process", "Data store", "Data flow"],
            items: [
              { text: "Someone creates an account using a colleague's name to look like a trusted sharer", category: "External entity" },
              { text: "The API server lets a read-only share token call the edit endpoint", category: "Process" },
              { text: "A database backup containing every share token is readable by all staff", category: "Data store" },
              { text: "The notification email to the recipient is sent without TLS between servers", category: "Data flow" },
              { text: "A request with a huge note body makes the API server run out of memory", category: "Process" },
              { text: "The share token travels in the URL and leaks through the referrer header", category: "Data flow" },
            ],
            explain:
              "Spoofing an identity targets an external entity. Wrong permission checks and resource exhaustion in your code target processes. Data at rest, including backups, belongs to data stores. Data in transit, including tokens carried in URLs and emails between servers, belongs to data flows. Placing threats on elements tells you where the mitigation must go.",
          },
          check: [
            {
              type: "single",
              prompt: "Using STRIDE per element, which pair of threat categories do you consider for an external entity such as a user's browser?",
              options: [
                "Tampering and denial of service",
                "Spoofing and repudiation",
                "Information disclosure and denial of service",
                "Elevation of privilege and tampering",
              ],
              answer: 1,
              feedback: [
                "Tampering and denial of service are considered for data flows, data stores and processes.",
                "Correct: you ask whether the entity can be impersonated and whether it can deny its actions.",
                "Information disclosure and denial of service apply to flows, stores and processes, which hold or move data.",
                "Elevation of privilege is considered for processes, the code that enforces permissions.",
              ],
              explain: "External entities are outside your control, so the questions are about identity (spoofing) and accountability (repudiation). The other categories are about elements you build and run.",
            },
            {
              type: "scenario",
              scenario: "A team's threat model lists \"share tokens could be guessed\" with the mitigation \"use random tokens\". Six months later, a refactor replaces the token generator with an incrementing counter, and nobody notices.",
              prompt: "Which practice would most likely have caught the regression?",
              options: [
                "Re-reading the original threat model document as a team at the start of every quarter to refresh everyone's memory of it",
                "Asking developers to remember the threat model during refactoring",
                "Linking the mitigation to an automated test that checks token length and randomness source",
                "Moving the threat model into a longer, more formal report that is approved and signed by the security team before release",
              ],
              answer: 2,
              feedback: [
                "A periodic re-read might help, but it depends on someone connecting the document to a code change.",
                "Memory is not a control, especially for people who did not attend the original session.",
                "Correct: a test fails the build the moment the protection disappears.",
                "A longer report is less likely to be read, not more.",
              ],
              explain: "Mitigations need verification. When a threat's mitigation is an automated test, any change that removes the protection breaks the build, which keeps the threat model true over time.",
            },
          ],
          takeaways: [
            "Threat-model features as a team at design time, using a DFD with trust boundaries.",
            "STRIDE per element focuses each element on the threats that apply to its type.",
            "Track every threat to a decision and a verification, ideally an automated test.",
          ],
          resources: [
            { title: "OWASP Threat Modeling Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html", note: "Practical guidance on running threat modelling in development teams" },
            { title: "OWASP Threat Dragon", url: "https://owasp.org/www-project-threat-dragon/", note: "Free, open-source threat-modelling tool for drawing DFDs and recording threats" },
          ],
        },
        {
          id: "secure-design-principles",
          title: "Secure design principles",
          objectives: [
            "Apply secure defaults, fail closed, least privilege and complete mediation to design decisions",
            "Reduce attack surface by removing features, endpoints and data that are not needed",
            "Recognise insecure design (OWASP A06:2025) as distinct from implementation bugs",
          ],
          body: `Some flaws are implementation bugs: the design was right, but a line of code was wrong. Others are **design flaws**: the code does exactly what was intended, and what was intended is unsafe. OWASP Top 10:2025 lists these as **A06 Insecure Design**. A password reset flow that asks "what is your favourite colour?" is insecure by design; no amount of careful coding fixes it.

A short set of principles, many dating back to classic work by Saltzer and Schroeder, prevents most design flaws.

## Secure defaults

The default configuration should be the safe one. Users and operators rarely change defaults, so whatever ships is what most people run.

- New documents are private until shared.
- Debug mode is off unless explicitly enabled for local development.
- TLS certificate checking is on, and turning it off requires a visible, deliberate flag.

## Fail closed

When a security check cannot complete, deny. A permission service that times out, a token that cannot be parsed, a configuration value that is missing: in each case the safe outcome is "no access", with a log entry so someone notices.

\`\`\`javascript
// Fail closed: any error in the check means "deny", never "allow".
function canEditNote(user, note, policy) {
  try {
    return policy.allows(user, "note:edit", note) === true;
  } catch (err) {
    logger.warn("authz_check_failed", { userId: user?.id, noteId: note?.id });
    return false;
  }
}
\`\`\`

Note the \`=== true\`. If \`allows\` ever returns \`undefined\` or a truthy string because of a bug, the function still denies. The \`?.\` matters too: if \`user\` or \`note\` is missing, the error path must not crash on its own log line.

## Least privilege

Give every user, service and process only the access it needs. The database account the API uses should be able to read and write the application's tables, but not drop them or read other applications' data. A background job that sends emails needs the email API key, not the payment key. When something is compromised, least privilege limits what the attacker inherits.

## Complete mediation

Check authorisation on **every** access to a protected resource, not only the first. Caching "this user is an admin" in a long-lived token or a client-side flag means a demoted admin keeps their powers until the cache expires, and a tampered client flag grants them to anyone. The check belongs on the server, on each request.

## Minimise attack surface

Every endpoint, parameter, file upload, admin page and stored field is something that can go wrong. Removing what you do not need is often the strongest control available.

:::example Illustrative example: a smaller surface
Quillnote's prototype had an endpoint \`/api/debug/sql\` used during development, a public user search that returned email addresses, and a "import from URL" feature nobody used. Before launch, the team deleted the debug endpoint, changed search to return display names only, and removed URL import (which would have needed careful defences against server-side request forgery). Three fewer things to secure, test and monitor, and no user lost anything.
:::

## Separation of duties and economy of mechanism

Two further principles round out the set. **Separation of duties** means no single person or component can complete a sensitive action alone: for example, a deployment needs a reviewed pull request, not just one developer's push. **Economy of mechanism** means keeping security mechanisms simple enough to review. One central authorisation function is easier to get right than forty slightly different checks scattered through the code.

:::warning Misconception: "Obscurity is a control"
Hiding an admin page at an unguessable URL, or relying on attackers not reading your client-side JavaScript, is not access control. URLs leak through logs, browser history and screenshots, and client code is fully visible to anyone who loads it. Design as though attackers know how the system works (open design), and put real checks on the server.
:::

## Using the principles in reviews

During design review, ask one question per principle: *What is the default? What happens if this check fails? What is the least access this component needs? Is every access checked? What can we remove?* Writing the answers into the design document makes the reasoning reviewable and gives you a baseline when the design changes.`,
          keyTerms: [
            { term: "Fail closed", definition: "Denying access when a security check cannot complete or returns an unexpected result." },
            { term: "Complete mediation", definition: "Checking authorisation on every access to a protected resource, not just the first." },
            { term: "Attack surface", definition: "All the points where an attacker can try to interact with a system." },
            { term: "Insecure design", definition: "OWASP A06:2025: flaws where the intended behaviour itself is unsafe." },
          ],
          exercise: {
            type: "reflect",
            title: "Review a design against the principles",
            prompt: `Quillnote plans an **admin dashboard** with these design notes:

1. The dashboard is at \`/admin-7f3k\` so that ordinary users will not find it.
2. When a user logs in, the server sets a cookie \`is_admin=true\` for admins; the dashboard reads this cookie to decide whether to show admin actions.
3. If the role service is down, the dashboard lets staff in so support work is not blocked.
4. The dashboard's database account has full rights on every database on the server.
5. A "run any SQL query" box is included for convenience.

For each note, name the principle it breaks, explain the risk in one or two sentences, and propose a design change.`,
            guidance: `A strong answer names a principle for every note, explains a concrete risk and gives a specific design change. A model answer:

1. **Open design / no security through obscurity.** The URL will leak through logs, browser history or a screenshot, and then anyone can reach it. *Change:* keep any URL, but require authentication and a server-side admin permission check on every admin route.
2. **Complete mediation and trusting the client.** A cookie the browser sends can be edited by the user, so anyone can set \`is_admin=true\`. *Change:* store only an opaque session ID in the cookie; look up the user's role on the server for each request.
3. **Fail closed.** An outage (or an attacker who can cause one) opens the dashboard to every staff member. *Change:* deny admin actions when the role check fails, show a clear error, alert on-call, and offer a documented break-glass procedure that is logged and reviewed.
4. **Least privilege.** If the dashboard is compromised, the attacker gets every database. *Change:* a dedicated account with only the tables and operations the dashboard needs.
5. **Minimise attack surface / economy of mechanism.** A raw SQL box turns any admin compromise (or cross-site request forgery against an admin) into full data access. *Change:* remove it and build specific, audited admin actions for the tasks support actually performs.

Strong answers also add logging of admin actions so misuse is detectable.`,
          },
          check: [
            {
              type: "debug",
              language: "javascript",
              prompt: "This function should fail closed. Click the line that makes it fail open.",
              code: `function canDeleteNote(user, note, policy) {
  let allowed = true;
  try {
    allowed = policy.allows(user, "note:delete", note) === true;
  } catch (err) {
    logger.warn("authz_check_failed", { userId: user?.id });
  }
  return allowed;
}`,
              answerLine: 2,
              fix: "  let allowed = false;",
              explain: "If the policy call throws, \`allowed\` keeps its initial value. Starting at \`true\` means an error grants deletion. Initialising to \`false\` makes every failure path deny.",
            },
            {
              type: "scenario",
              scenario: "A team's password reset flow lets users reset their password by answering a security question chosen at sign-up. The code that compares answers is correct and well tested.",
              prompt: "How should a reviewer classify this problem?",
              options: [
                "An implementation bug: a careful rewrite of the answer comparison code will remove the weakness entirely",
                "Insecure design: the flow relies on answers that are often guessable or public",
                "A logging failure, because failed security-question answers are not recorded anywhere or alerted on",
                "Not a problem, because the code is correct and fully tested",
              ],
              answer: 1,
              feedback: [
                "The code already works as intended; the weakness is in what was intended.",
                "Correct: the design itself is unsafe, which OWASP classifies as A06 Insecure Design.",
                "Logging would help detect abuse, but it does not address the flawed design.",
                "Correct code can still implement an unsafe design.",
              ],
              explain: "Insecure design (A06:2025) covers flaws where the intended behaviour is unsafe. The fix is a different design, such as a time-limited, single-use reset link sent to a verified channel.",
            },
          ],
          takeaways: [
            "Insecure design is a flaw in what was intended; better code cannot fix it, only a better design can.",
            "Default to safe settings, fail closed, grant least privilege and check every access on the server.",
            "Removing features, endpoints and data you do not need is often the strongest control.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A startup has two weeks before launch. Its threat model for the file-upload feature lists eight threats, all marked \"mitigate\", but none has an owner, ticket or test.",
            prompt: "What is the most useful next step?",
            options: [
              "Turn each mitigation into an owned ticket with a test that verifies it",
              "Repeat the threat-modelling session with more people from other teams to find extra threats first",
              "Delay launch until an external penetration test of the upload feature has been completed and signed off",
              "Accept all eight threats because the launch date cannot move",
            ],
            answer: 0,
            feedback: [
              "Correct: decisions only reduce risk once they are implemented and verified.",
              "More threats on an untracked list adds work without reducing risk.",
              "External testing may help later, but it cannot replace building the mitigations already identified.",
              "Accepting risk should be a deliberate, recorded decision per threat, not a blanket default under time pressure.",
            ],
            explain: "A threat model's value comes from tracked, verified mitigations. Tickets with owners and tests make progress visible and keep protections from silently disappearing.",
          },
          {
            type: "single",
            prompt: "During design review, someone proposes that if the authorisation service is unreachable, the API should allow the request \"to keep the app usable\". Which principle does this break?",
            options: [
              "Economy of mechanism (keep it simple)",
              "Separation of duties between people",
              "Open design (no reliance on secrecy)",
              "Fail closed (fail-safe defaults)",
            ],
            answer: 3,
            feedback: [
              "Economy of mechanism is about keeping security mechanisms simple and reviewable.",
              "Separation of duties means no single person or component completes a sensitive action alone.",
              "Open design means security should not depend on the design being secret.",
              "Correct: when a check cannot complete, the safe outcome is to deny and alert.",
            ],
            explain: "Failing open turns any outage, or any attacker who can cause one, into an access-control bypass. Fail closed, log the failure and handle availability separately.",
          },
          {
            type: "multi",
            prompt: "Which of these are good security requirements, specific enough to build and test? Select all that apply.",
            options: [
              "Session cookies are set with HttpOnly, Secure and SameSite=Lax, verified by an integration test",
              "The app must be hacker-proof",
              "Failed logins are logged with user ID, time and source address, but never the submitted password",
              "Use strong, modern, industry-standard security controls everywhere in the application and its infrastructure",
            ],
            answers: [0, 2],
            feedback: [
              "Yes: a concrete property with a stated verification method.",
              "No: it cannot be designed or tested, and no system meets it.",
              "Yes: it states exactly what to log and what never to log.",
              "No: \"strong security\" gives a developer nothing to build and a tester nothing to check.",
            ],
            explain: "Good requirements describe a specific, observable property. The ASVS is a source of requirements written this way.",
          },
          {
            type: "order",
            prompt: "Put these threat-modelling steps for a new feature in a sensible order.",
            items: [
              "Draw a data flow diagram of the feature",
              "Mark the trust boundaries on the diagram",
              "Apply STRIDE to each element to list threats",
              "Decide and record a response for each threat",
              "Link each mitigation to a test or review that verifies it",
            ],
            explain: "Describe the system first, then find where trust changes, then find threats element by element, then decide what to do, and finally make sure each decision is verified.",
          },
          {
            type: "fill",
            prompt: "In STRIDE per element, the threats considered for a data flow are tampering, information disclosure and denial of ____.",
            accept: ["service", "services"],
            explain: "Data in transit can be changed (tampering), read (information disclosure) or blocked (denial of service).",
          },
          {
            type: "scenario",
            scenario: "A notes app shows an \"Admin\" menu only when the JavaScript variable \`currentUser.isAdmin\` is true. The admin API endpoints check only that the request has a valid session.",
            prompt: "What is the core design problem?",
            options: [
              "The admin menu should be hidden with CSS as well as JavaScript",
              "The menu's visibility logic should be minified so it is harder to read",
              "The server must check the admin permission on every admin request",
              "The variable should be renamed to something that attackers will not guess",
            ],
            answer: 2,
            feedback: [
              "Hiding the menu more thoroughly changes nothing: anyone can call the API directly.",
              "Minification is not a security control; client code remains visible and editable.",
              "Correct: authorisation must be enforced on the server for every request (complete mediation).",
              "Renaming relies on obscurity. The endpoints would still accept any logged-in user.",
            ],
            explain: "Client-side checks are for user experience only. The server must enforce authorisation on every request, because anyone can send requests directly.",
          },
          {
            type: "short",
            prompt: "Explain the difference between an insecure design and an implementation bug, with one example of each.",
            modelAnswer: "An implementation bug is a mistake in code that fails to do what the design intended, such as a query built by string concatenation when the design said to use parameters. An insecure design is a flaw in what was intended: even perfect code is unsafe, such as a password reset that relies on security questions whose answers are public. Implementation bugs are fixed by correcting code; design flaws need a different design.",
            keyPoints: [
              "An implementation bug is code that does not do what the design intended",
              "An insecure design is unsafe even when implemented exactly as specified",
              "Gives a valid example of each",
              "Design flaws need a design change, not just a code fix",
            ],
          },
        ],
      },
    },
    {
      id: "untrusted-input",
      title: "Handling untrusted input",
      summary: "Validate what comes in, keep data separate from code in queries and commands, and encode what goes out for the context it lands in.",
      lessons: [
        {
          id: "input-validation",
          title: "Input validation that actually helps",
          objectives: [
            "Validate input on the server with allowlists and schemas rather than blocklists",
            "Canonicalise input before validating it and enforce size limits",
            "Reject unexpected fields to prevent mass assignment",
          ],
          body: `Every request your server receives crosses a trust boundary. Form fields, JSON bodies, query strings, headers, cookies, file names, uploaded files and webhook payloads can all be crafted by anyone. **Input validation** is the first filter: it checks that data has the shape your code expects before your code relies on it.

Validation is not the main defence against injection or cross-site scripting. Those need parameterised queries and output encoding, covered in the next two lessons. But good validation removes whole categories of surprise, shrinks the attack surface of every function behind it, and turns many bugs into clean "400 Bad Request" responses instead of crashes.

## Allowlists, not blocklists

There are two ways to filter input:

- A **blocklist** (denylist) rejects input that matches known-bad patterns, such as "contains \`<script\`".
- An **allowlist** accepts only input that matches a definition of known-good, such as "a username is 3 to 20 characters of lowercase letters, digits and underscores".

Blocklists fail because attackers have endless ways to write the same thing: different case, encodings, extra whitespace, alternative syntax. You can never list them all. An allowlist does not need to predict attacks. It describes what valid data looks like, and everything else is rejected.

\`\`\`javascript
// Allowlist: describe what is valid; reject everything else.
const USERNAME = /^[a-z0-9_]{3,20}$/;
const VISIBILITY = new Set(["private", "team"]);

function validUsername(u) {
  return typeof u === "string" && USERNAME.test(u);
}
\`\`\`

Note the \`^\` and \`$\` anchors. Without them, the regular expression would accept any string that merely *contains* a valid username somewhere.

## Validate types, ranges and sizes

For structured input, define a schema: which fields exist, their types, lengths, ranges and allowed values. Schema validation libraries exist for every major language, and many web frameworks integrate one. Whatever you use, check:

- **Type:** a JSON field you expect to be a string might arrive as an array, an object or a number.
- **Length and size:** set maximum lengths for strings, maximum item counts for arrays and a maximum request body size. Unbounded input is a denial-of-service risk.
- **Range and format:** numbers within a sensible range, dates that parse, identifiers in the expected format.
- **Allowed values:** enumerations such as visibility or sort order should be checked against a fixed set.

## Canonicalise first

Input can represent the same thing in different ways: \`%2e%2e%2f\` is a URL-encoded \`../\`, and some Unicode characters have several equivalent encodings. **Canonicalisation** converts input to a single standard form before you validate it. If you validate first and decode later, the decoded value may be something you never checked. Decode once, normalise, then validate.

## Reject unexpected fields

A common bug is **mass assignment**: the server copies every field from a JSON body into a database record. If the record has an \`ownerId\` or \`role\` field, a user can simply include it in their request.

:::example Illustrative example: mass assignment in Quillnote
Quillnote's update endpoint did \`Object.assign(note, req.body)\`. A tester (on the team's own local copy) sent \`{"title": "x", "ownerId": 2}\` and moved the note into another account. The fix: an explicit list of updatable fields (\`title\`, \`body\`, \`tags\`, \`visibility\`); any other key causes a 400 response and a validation-failure log entry.
:::

:::warning Misconception: "We validate in the browser, so the server is safe"
Client-side validation is a usability feature: it gives fast feedback. It is not a security control, because anyone can send requests directly to your API without using your front end. Every check that matters must also run on the server. Treat the browser as just another untrusted client.
:::

## When validation fails

Reject the whole request with a clear, generic error; do not try to "fix" malicious input by stripping characters, because the result is often still dangerous or no longer what the user meant. Log the failure as a security event (without logging secrets), because a stream of validation failures from one source is a useful signal.

Validation also has limits. A note's body is free text: it can legitimately contain \`<\`, quotes and the word SELECT. For free text you validate size and encoding, then rely on parameterised queries and output encoding to keep it inert.`,
          keyTerms: [
            { term: "Allowlist", definition: "A definition of acceptable input; anything that does not match is rejected." },
            { term: "Canonicalisation", definition: "Converting input to one standard form before validating it." },
            { term: "Mass assignment", definition: "Copying all request fields into an object, letting users set fields they should not control." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Allowlist validator for a note",
            prompt: `Write \`validateNote(input)\` for Quillnote's "create note" endpoint. It returns \`{ ok: true, value }\` when the input is valid, or \`{ ok: false, errors }\` with an array of error codes. The starter uses a blocklist; replace it with an allowlist.

Rules:

- \`input\` must be a plain object (not \`null\`, not an array). Otherwise return \`{ ok: false, errors: ["not_object"] }\`.
- Allowed keys are exactly \`title\`, \`body\`, \`tags\` and \`visibility\`. Each other key adds \`"unknown_field:<key>"\`.
- \`title\`: a string that, after trimming, has 1 to 120 characters. Otherwise add \`"title"\`.
- \`body\`: optional; if present, a string of at most 10000 characters. Otherwise add \`"body"\`. Default \`""\`.
- \`tags\`: optional; if present, an array of at most 5 strings, each matching \`/^[a-z0-9-]{1,20}$/\`. Otherwise add \`"tags"\`. Default \`[]\`.
- \`visibility\`: optional; if present, exactly \`"private"\` or \`"team"\`. Otherwise add \`"visibility"\`. Default \`"private"\`.

On success, \`value\` contains all four fields with the **trimmed** title and the defaults applied.`,
            starter: `function validateNote(input) {
  // Blocklist approach: rejects only what we thought of.
  const text = JSON.stringify(input);
  if (text.includes("<script")) {
    return { ok: false, errors: ["blocked"] };
  }
  return { ok: true, value: input };
}
`,
            solution: `const ALLOWED_KEYS = ["title", "body", "tags", "visibility"];
const TAG = /^[a-z0-9-]{1,20}$/;
const VISIBILITY = ["private", "team"];

function validateNote(input) {
  if (input === null || typeof input !== "object" || Array.isArray(input)) {
    return { ok: false, errors: ["not_object"] };
  }
  const errors = [];
  for (const key of Object.keys(input)) {
    if (!ALLOWED_KEYS.includes(key)) errors.push("unknown_field:" + key);
  }
  const title = typeof input.title === "string" ? input.title.trim() : null;
  if (title === null || title.length < 1 || title.length > 120) errors.push("title");

  const body = input.body === undefined ? "" : input.body;
  if (typeof body !== "string" || body.length > 10000) errors.push("body");

  const tags = input.tags === undefined ? [] : input.tags;
  if (!Array.isArray(tags) || tags.length > 5 || !tags.every((t) => typeof t === "string" && TAG.test(t))) {
    errors.push("tags");
  }

  const visibility = input.visibility === undefined ? "private" : input.visibility;
  if (!VISIBILITY.includes(visibility)) errors.push("visibility");

  if (errors.length) return { ok: false, errors };
  return { ok: true, value: { title, body, tags, visibility } };
}
`,
            tests: [
              { name: "accepts valid input, trims the title and applies defaults", check: "(() => { const r = validateNote({ title: '  Plan  ' }); return r.ok && r.value.title === 'Plan' && r.value.body === '' && r.value.tags.length === 0 && r.value.visibility === 'private'; })()" },
              { name: "rejects an unexpected ownerId field (mass assignment)", check: "(() => { const r = validateNote({ title: 'x', ownerId: 2 }); return !r.ok && r.errors.includes('unknown_field:ownerId'); })()" },
              { name: "rejects tags outside the allowlist", check: "(() => { const r = validateNote({ title: 'x', tags: ['ok-tag', 'Not OK'] }); return !r.ok && r.errors.includes('tags'); })()" },
              { name: "rejects a visibility value that is not allowed", check: "(() => { const r = validateNote({ title: 'x', visibility: 'public' }); return !r.ok && r.errors.includes('visibility'); })()" },
              { name: "rejects a title that is an array instead of a string", check: "(() => { const r = validateNote({ title: ['a'] }); return !r.ok && r.errors.includes('title'); })()" },
              { name: "rejects null and arrays as the whole input (edge case)", check: "validateNote(null).errors[0] === 'not_object' && validateNote([]).errors[0] === 'not_object'" },
            ],
            hints: [
              "Check the overall shape first, then each field, collecting error codes in an array.",
              "For optional fields, substitute the default when the key is undefined, then validate the result.",
              "Use Object.keys(input) to find keys that are not in the allowed list.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why is an allowlist more reliable than a blocklist for validating a username field?",
              options: [
                "It describes valid input, so it does not need to predict every attack encoding",
                "It runs faster than a blocklist, because the regular expressions are compiled only once at startup",
                "It removes the need for parameterised queries further down the code",
                "It can be enforced entirely in the browser",
              ],
              answer: 0,
              feedback: [
                "Correct: the allowlist defines what is acceptable, so unexpected encodings and variants are rejected automatically.",
                "Performance is not the reason; both approaches can be fast or slow.",
                "Validation complements parameterisation; it does not replace it.",
                "Browser checks can be bypassed; the allowlist must run on the server.",
              ],
              explain: "Attackers can write the same malicious input in countless ways. An allowlist accepts only the known-good shape, so it does not depend on anticipating every variant.",
            },
            {
              type: "scenario",
              scenario: "A server URL-decodes a file name, validates that it contains no \`../\`, then URL-decodes it a second time before opening the file.",
              prompt: "What is the weakness?",
              options: [
                "The file name should have been converted to upper case first",
                "It validates before fully decoding the value",
                "Validation should happen on the client before the request is sent",
                "File names should never be allowed to contain any dots at all",
              ],
              answer: 1,
              feedback: [
                "Changing case does not address the order of decoding and validation.",
                "Correct: validate the canonical form, after all decoding, and decode only once.",
                "Client-side checks can be bypassed and do not fix the server's decode order.",
                "Dots are legitimate in file names (for extensions); the problem is validating before canonicalising.",
              ],
              explain: "Canonicalise first, then validate. If decoding happens after validation, a double-encoded sequence passes the check and becomes dangerous afterwards.",
            },
          ],
          takeaways: [
            "Validate on the server with allowlists and schemas: types, lengths, ranges and allowed values.",
            "Canonicalise once before validating, and reject unexpected fields to prevent mass assignment.",
            "Validation reduces risk but does not replace parameterised queries or output encoding.",
          ],
          resources: [
            { title: "OWASP Input Validation Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html", note: "Allowlisting, syntactic and semantic validation, and file upload checks" },
          ],
        },
        {
          id: "injection-prevention",
          title: "Preventing injection",
          objectives: [
            "Explain why injection happens when data is mixed into code",
            "Use parameterised queries and allowlisted identifiers for SQL",
            "Avoid OS command injection by passing argument lists without a shell",
          ],
          body: `**Injection** happens when untrusted data is inserted into something that will be interpreted as code: a SQL query, a shell command, an LDAP filter, a template, an expression language. If the data contains characters that the interpreter treats as syntax, the data changes the meaning of the code. OWASP Top 10:2025 lists this as **A05 Injection**.

The root cause is always the same: **mixing data and code in one string**. The fix is also the same: keep them separate, so the interpreter knows which parts are code and which are data.

## SQL: parameterise every value

This is the vulnerable pattern. It is shown only so you can recognise it in code review:

\`\`\`python
# DO NOT DO THIS: the title becomes part of the SQL text.
sql = "SELECT id, title FROM notes WHERE owner_id = " + str(user_id) + " AND title = '" + title + "'"
cur.execute(sql)
\`\`\`

A title containing a single quote ends the string literal early, and whatever follows is parsed as SQL. The safe pattern sends the SQL text and the values separately:

\`\`\`python
# Parameterised: the driver sends values separately from the SQL text.
cur.execute(
    "SELECT id, title FROM notes WHERE owner_id = ? AND title = ?",
    (user_id, title),
)
\`\`\`

With a parameterised query (also called a prepared statement), the database parses the SQL first and only then receives the values. A quote in the title is just a character in a string; it cannot change the query's structure. Placeholder syntax varies by driver: \`?\` in SQLite, \`%s\` in some Python PostgreSQL drivers, \`$1\` in Node's \`pg\`. The principle is identical.

## Identifiers cannot be parameters

Placeholders work for **values**, not for table names, column names or keywords such as \`ASC\` and \`DESC\`. If users choose a sort column, map their choice through an allowlist:

\`\`\`python
SORTS = {"created": "created_at DESC", "title": "title ASC"}

def order_clause(choice):
    if choice not in SORTS:
        raise ValueError("unsupported sort")
    return " ORDER BY " + SORTS[choice]
\`\`\`

The user's string never reaches the SQL. It is only used as a key to pick one of your own fixed fragments.

## ORMs and query builders

Object-relational mappers parameterise values automatically for their normal query methods, which removes most SQL injection. The risk returns when you use their **raw query** features with string formatting. Treat any method with "raw", "literal" or "unsafe" in its name as a code review flag, and pass values through its parameter argument, never through string formatting or interpolation.

:::warning Misconception: "Escaping quotes is enough"
Hand-written escaping functions are fragile. They miss edge cases in character encodings, numeric contexts where no quotes are used at all, and database-specific syntax. Parameterised queries remove the problem instead of patching it. Use escaping only where no parameter mechanism exists, and use the database library's own function, not your own.
:::

## OS commands: no shell, argument lists

If your code runs an external program, the same rule applies. Passing a single command string to a shell lets characters such as \`;\`, \`|\`, \`&\` and \`$()\` start new commands.

\`\`\`python
import subprocess

# Safer: an argument list, no shell. The file name is one argument, never parsed as syntax.
subprocess.run(["pdftotext", "--", input_path, output_path], check=True, shell=False, timeout=30)
\`\`\`

The \`--\` tells the program that what follows are file names, not options, so a file name starting with \`-\` cannot be read as a flag. Even better, avoid shelling out: use a library that does the job in-process. And validate the values first (for example, generate file names yourself instead of using the uploaded name).

:::example Illustrative example: second-order injection
A fictional forum stored usernames safely with parameters. Months later, a nightly report built SQL by concatenating the stored username. A user who had registered with a quote in their name broke the report. Data from your own database is not automatically safe: it may have come from a user originally. Parameterise every query, whatever the source of the values.
:::

## Defence in depth for injection

Parameterisation is the primary defence. Add layers: run the application's database account with least privilege (no rights to drop tables or read other schemas), validate input formats, and log database errors without returning them to the user. Then an injection bug that slips through does less damage and is more likely to be noticed.`,
          keyTerms: [
            { term: "Injection", definition: "Untrusted data interpreted as code because data and code were mixed in one string." },
            { term: "Parameterised query", definition: "A query whose values are sent separately from the SQL text, so they are always data." },
            { term: "Second-order injection", definition: "Injection triggered later, when stored data is reused unsafely in a new query or command." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "A query builder that refuses concatenation",
            prompt: `Write \`build_note_search(owner_id, text=None, sort="created", limit=20)\`. It returns a tuple \`(sql, params)\` for a SQLite query. No user-supplied value may ever appear inside \`sql\`.

- Always start with \`SELECT id, title FROM notes WHERE owner_id = ?\` and put \`owner_id\` first in \`params\`.
- If \`text\` is given (not \`None\`), add \` AND title LIKE ?\` and append \`"%" + text + "%"\` to \`params\`.
- \`sort\` must be a key of \`SORTS\`; add \` ORDER BY \` plus the mapped fragment. Any other value raises \`ValueError\`.
- \`limit\` must be an \`int\` from 1 to 100 (and not a \`bool\`); add \` LIMIT ?\` and append it to \`params\`. Otherwise raise \`ValueError\`.

The helper \`raises\` is used by the tests; keep it.`,
            starter: `SORTS = {"created": "created_at DESC", "title": "title ASC"}

def build_note_search(owner_id, text=None, sort="created", limit=20):
    # Vulnerable: values are pasted into the SQL text.
    sql = "SELECT id, title FROM notes WHERE owner_id = " + str(owner_id)
    if text is not None:
        sql += " AND title LIKE '%" + text + "%'"
    sql += " ORDER BY " + sort + " LIMIT " + str(limit)
    return sql, []

def raises(fn):
    try:
        fn()
    except ValueError:
        return True
    return False
`,
            solution: `SORTS = {"created": "created_at DESC", "title": "title ASC"}

def build_note_search(owner_id, text=None, sort="created", limit=20):
    sql = "SELECT id, title FROM notes WHERE owner_id = ?"
    params = [owner_id]
    if text is not None:
        sql += " AND title LIKE ?"
        params.append("%" + text + "%")
    if sort not in SORTS:
        raise ValueError("unsupported sort")
    sql += " ORDER BY " + SORTS[sort]
    if isinstance(limit, bool) or not isinstance(limit, int) or not 1 <= limit <= 100:
        raise ValueError("limit must be an integer from 1 to 100")
    sql += " LIMIT ?"
    params.append(limit)
    return sql, params

def raises(fn):
    try:
        fn()
    except ValueError:
        return True
    return False
`,
            tests: [
              { name: "basic query uses placeholders for owner and limit", check: "build_note_search(7) == ('SELECT id, title FROM notes WHERE owner_id = ? ORDER BY created_at DESC LIMIT ?', [7, 20])" },
              { name: "search text with a quote goes into params, never into the SQL", check: "(lambda r: \"'\" not in r[0] and r[1] == [7, \"%it's%\", 20])(build_note_search(7, \"it's\"))" },
              { name: "number of placeholders matches number of params", check: "(lambda r: r[0].count('?') == len(r[1]))(build_note_search(3, 'plan', 'title', 5))" },
              { name: "unknown sort value raises ValueError", check: "raises(lambda: build_note_search(1, sort='title; DROP'))" },
              { name: "limit outside 1 to 100, or not an int, raises ValueError (edge cases)", check: "raises(lambda: build_note_search(1, limit=0)) and raises(lambda: build_note_search(1, limit='5')) and raises(lambda: build_note_search(1, limit=True))" },
            ],
            hints: [
              "Build two things in parallel: the SQL text containing only your own fixed strings, and a params list.",
              "Look up the sort fragment in SORTS; never append the user's sort string itself.",
              "Check isinstance(limit, bool) first, because True is also an int in Python.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A developer uses an ORM everywhere, but for one report writes: \`db.raw(\"SELECT * FROM notes WHERE tag = '\" + tag + \"'\")\`.",
              prompt: "What is the best fix?",
              options: [
                "Pass the tag through the raw method's parameter argument instead of concatenating it",
                "Replace every single quote in the tag with two single quotes before concatenating it into the raw SQL string",
                "Keep it, because the ORM protects every query it runs",
                "Restrict the tag to 50 characters",
              ],
              answer: 0,
              feedback: [
                "Correct: raw query methods still support parameters; use them.",
                "Hand-rolled escaping is fragile and easy to get wrong; parameters remove the problem.",
                "ORMs parameterise their normal methods, not strings you build yourself for raw queries.",
                "A length limit does not stop a short malicious value from changing the query.",
              ],
              explain: "ORM protection applies only when values go through its parameter mechanism. String-built raw queries reintroduce SQL injection.",
            },
            {
              type: "single",
              prompt: "A search endpoint lets users choose which column to sort by. Why can't you pass the column name as a query parameter placeholder?",
              options: [
                "Placeholders bind values, not identifiers like column names",
                "Placeholders are much slower for column names than for ordinary values",
                "Column names never come from users, so the situation cannot arise",
                "Placeholders only work for numbers and dates, never for text values",
              ],
              answer: 0,
              feedback: [
                "Correct: identifiers and keywords must come from your own fixed set, selected by an allowlist lookup.",
                "Speed is not the issue; databases do not accept placeholders for identifiers at all.",
                "Sort and filter choices often come from users, which is exactly when the allowlist is needed.",
                "Placeholders work for strings, numbers, dates and other values.",
              ],
              explain: "Databases parse the SQL structure (including identifiers) before binding values. Choose identifiers from an allowlist mapping, so the user's text never becomes SQL.",
            },
          ],
          takeaways: [
            "Injection is data being interpreted as code; keep the two separate.",
            "Parameterise every value, allowlist every identifier, and treat raw ORM queries as review flags.",
            "Run external programs with argument lists and no shell, or avoid shelling out entirely.",
          ],
          resources: [
            { title: "OWASP Query Parameterization Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Query_Parameterization_Cheat_Sheet.html", note: "Parameterised query examples in many languages" },
          ],
        },
        {
          id: "output-encoding-xss",
          title: "Output encoding and cross-site scripting",
          objectives: [
            "Choose the right encoding for HTML text, attributes, URLs and JavaScript contexts",
            "Rely on auto-escaping templates and safe DOM APIs instead of innerHTML",
            "Use a Content Security Policy as a second layer of defence",
          ],
          body: `**Cross-site scripting (XSS)** is injection into a web page. Untrusted data is placed into HTML, and the browser interprets part of it as markup or script. The script then runs with the page's privileges: it can read what the user sees, act as the user and send data elsewhere. XSS is part of **A05 Injection** in OWASP Top 10:2025.

There are three common forms. **Stored** XSS comes from data saved on the server (a note title) and shown to other users. **Reflected** XSS comes from the current request (a search term echoed in the page). **DOM-based** XSS happens entirely in client-side JavaScript that writes untrusted data into the page.

## Encode for the context

The primary defence is **output encoding**: converting data so that the browser treats it as text in the place it lands. The right encoding depends on the **context**:

| Context | Example | Encoding |
|---|---|---|
| HTML text | \`<p>TITLE</p>\` | HTML entity encoding of \`& < > " '\` |
| Quoted HTML attribute | \`<input value="TITLE">\` | HTML attribute encoding (always quote the attribute) |
| URL in \`href\` or \`src\` | \`<a href="LINK">\` | Validate the scheme (\`https:\`, \`mailto:\`), then attribute-encode |
| Inside a script | \`<script>var t = ...</script>\` | Avoid; pass data via a \`data-\` attribute or JSON endpoint instead |

Encoding for one context does not protect another. HTML-encoding a URL does not stop a \`javascript:\` link from running when clicked, which is why URLs need scheme validation as well.

\`\`\`javascript
// HTML text and quoted-attribute encoding. Encode & first.
function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;");
}
\`\`\`

## Let the framework do it

Writing encoders by hand is a last resort. Modern template engines (Jinja2, Django templates, Handlebars, and JSX in React) **auto-escape** by default: any value you insert is encoded for HTML. The risky parts are the explicit escape hatches, such as \`|safe\` in Jinja2, \`{{{ }}}\` in Handlebars and \`dangerouslySetInnerHTML\` in React. Each one should be rare, reviewed and justified.

## Safe DOM APIs

In client-side code, some APIs interpret strings as HTML. These are called **sinks**: \`innerHTML\`, \`outerHTML\`, \`insertAdjacentHTML\` and \`document.write\`. Prefer APIs that treat data as text:

\`\`\`javascript
// Unsafe sink: the title is parsed as HTML.
// card.innerHTML = "<h2>" + note.title + "</h2>";

// Safe: create the element and set text, not HTML.
const h2 = document.createElement("h2");
h2.textContent = note.title;
card.append(h2);
\`\`\`

If you genuinely need user-supplied rich text (such as formatted notes), convert it with a well-maintained HTML sanitiser library configured with a strict allowlist of tags and attributes. Do not write your own sanitiser with regular expressions.

:::warning Misconception: "We validated input, so output encoding is unnecessary"
Input validation cannot know every context data will later appear in. A note title may legitimately contain \`<\` or quotes, and it may be shown in HTML, an attribute, an email and a CSV export. Encode at output, for the specific context, every time. Validation and encoding are separate layers.
:::

## Content Security Policy as a second layer

A **Content Security Policy (CSP)** is a response header that tells the browser which scripts may run. A strict policy blocks inline scripts and scripts from unexpected origins, so an XSS bug that slips through is much harder to exploit:

\`\`\`text
Content-Security-Policy: default-src 'self'; script-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'
\`\`\`

CSP is defence in depth, not a replacement for encoding. Policies with \`'unsafe-inline'\` in \`script-src\` lose most of their XSS protection. Roll out a new policy in report-only mode first (\`Content-Security-Policy-Report-Only\`) to see what would break.

:::example Illustrative example: one bug, two layers
Quillnote's note list used a template with auto-escaping, but a "recent notes" widget built HTML strings with \`innerHTML\`. A team member testing locally saved a note titled \`<b>bold?</b>\` and saw bold text in the widget, which proved the title was parsed as HTML. The fix replaced \`innerHTML\` with \`textContent\`. The team also added a CSP so that any similar bug in future would not be able to run injected script.
:::`,
          keyTerms: [
            { term: "Cross-site scripting (XSS)", definition: "Injection of untrusted data into a page so the browser runs it as script or markup." },
            { term: "Output encoding", definition: "Converting data into an inert form for the specific context where it is inserted." },
            { term: "Sink", definition: "A DOM API that interprets a string as HTML or code, such as innerHTML." },
            { term: "Content Security Policy", definition: "A response header that limits which scripts and resources a page may load and run." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Context-aware encoding for a link",
            prompt: `Quillnote renders links that users attach to notes. Implement three functions:

- \`escapeHtml(s)\`: encode \`&\` as \`&amp;\`, \`<\` as \`&lt;\`, \`>\` as \`&gt;\`, \`"\` as \`&quot;\` and \`'\` as \`&#x27;\`. Encode \`&\` first.
- \`safeHref(url)\`: first remove every character with code 0 to 32 (control characters and spaces) to get a cleaned copy, and lower-case it. If the cleaned copy starts with \`https:\`, \`http:\` or \`mailto:\`, or starts with \`/\` that is not followed by a second slash or a backslash, return the original \`url\` trimmed. Otherwise return \`"#"\`. (Browsers treat a backslash there as a slash, so both forms lead to another site.)
- \`renderLink(title, url)\`: return \`<a href="HREF">TEXT</a>\` where HREF is \`escapeHtml(safeHref(url))\` and TEXT is \`escapeHtml(title)\`.`,
            starter: `function escapeHtml(s) {
  return String(s).replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function safeHref(url) {
  return url;
}

function renderLink(title, url) {
  return '<a href="' + safeHref(url) + '">' + escapeHtml(title) + "</a>";
}
`,
            solution: `function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;");
}

function safeHref(url) {
  const cleaned = String(url).replace(/[\\u0000-\\u0020]/g, "").toLowerCase();
  const allowedScheme = /^(https|http|mailto):/.test(cleaned);
  const relativePath = /^\\/(?![\\/\\\\])/.test(cleaned);
  return allowedScheme || relativePath ? String(url).trim() : "#";
}

function renderLink(title, url) {
  return '<a href="' + escapeHtml(safeHref(url)) + '">' + escapeHtml(title) + "</a>";
}
`,
            tests: [
              { name: "escapes all five characters", check: "escapeHtml('<b>\"Tom\" & \\'Jo\\'</b>') === '&lt;b&gt;&quot;Tom&quot; &amp; &#x27;Jo&#x27;&lt;/b&gt;'" },
              { name: "encodes & first so entities are not double-decoded", check: "escapeHtml('&lt;') === '&amp;lt;'" },
              { name: "rejects a javascript: URL regardless of case", check: "safeHref('JavaScript:void(0)') === '#'" },
              { name: "rejects a scheme hidden with a tab and leading space (edge case)", check: "safeHref(' java\\tscript:void(0)') === '#'" },
              { name: "allows relative paths but not protocol-relative URLs", check: "safeHref('/notes/5') === '/notes/5' && safeHref('//example.org/x') === '#'" },
              { name: "rejects a slash followed by a backslash (edge case)", check: "safeHref('/' + String.fromCharCode(92) + 'example.org/x') === '#'" },
              { name: "renders an encoded attribute and encoded text", check: "renderLink('<b>Hi</b>', 'https://example.com/?a=1&b=2') === '<a href=\"https://example.com/?a=1&amp;b=2\">&lt;b&gt;Hi&lt;/b&gt;</a>'" },
            ],
            hints: [
              "Chain .replace calls with global regular expressions, starting with &.",
              "Build the cleaned copy only for checking; return the original trimmed URL when it is allowed.",
              "The href value needs both scheme validation and attribute encoding.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A profile page HTML-encodes a user's website address and puts it in an \`href\` attribute. What else is needed?",
              options: [
                "Nothing more; HTML encoding makes the value safe in every context",
                "Check that the URL's scheme is an allowed one such as https:",
                "Encode the value a second time to be extra safe",
                "Put the link inside a script tag instead",
              ],
              answer: 1,
              feedback: [
                "Encoding stops the value from breaking out of the attribute, but a javascript: URL can still run when clicked.",
                "Correct: URLs need scheme validation as well as attribute encoding.",
                "Double encoding corrupts legitimate values and still does not block dangerous schemes.",
                "Script contexts are the hardest to encode for safely; avoid them for untrusted data.",
              ],
              explain: "Each context has its own rules. An href is an attribute that holds a URL, so it needs attribute encoding and an allowlist of URL schemes.",
            },
            {
              type: "scenario",
              scenario: "A team adds a strict Content Security Policy and proposes removing auto-escaping from templates \"because CSP now blocks XSS\".",
              prompt: "What is the best response?",
              options: [
                "Agree, because a strict CSP blocks every form of XSS in every browser that the app's users might have installed",
                "Keep auto-escaping: CSP is a second layer that reduces impact, while encoding prevents the bug",
                "Agree, but only for pages that logged-in users see",
                "Replace both with input validation on the server",
              ],
              answer: 1,
              feedback: [
                "CSP has gaps (for example, injected markup that is not script, or policy weaknesses) and browser support varies.",
                "Correct: encoding is the primary defence; CSP limits damage when encoding fails.",
                "Logged-in pages are usually the most valuable targets, so this is backwards.",
                "Validation cannot know every output context and does not replace encoding.",
              ],
              explain: "Defence in depth: output encoding prevents the injection, and CSP reduces what injected content can do. Removing either weakens the whole.",
            },
          ],
          takeaways: [
            "Encode output for its context: HTML text, attribute, URL (with scheme check) or avoid script contexts.",
            "Rely on auto-escaping templates and textContent; treat innerHTML and template escape hatches as review flags.",
            "A strict CSP is a valuable second layer, not a substitute for encoding.",
          ],
          resources: [
            { title: "OWASP Cross Site Scripting Prevention Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html", note: "Output encoding rules per context and safe sinks" },
            { title: "Content-Security-Policy (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy", note: "Reference for CSP directives and reporting" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "debug",
            language: "python",
            prompt: "This function should look up a note safely. Click the line that introduces SQL injection.",
            code: `def find_note(cur, owner_id, title):
    title = title.strip()
    if len(title) > 120:
        raise ValueError("title too long")
    sql = "SELECT id FROM notes WHERE owner_id = ? AND title = '" + title + "'"
    cur.execute(sql, (owner_id,))
    return cur.fetchone()`,
            answerLine: 5,
            fix: "    sql = \"SELECT id FROM notes WHERE owner_id = ? AND title = ?\"",
            explain: "The owner ID is parameterised but the title is concatenated into the SQL text. Use a placeholder for the title too and pass both values: \`cur.execute(sql, (owner_id, title))\`.",
          },
          {
            type: "code",
            language: "python",
            prompt: "Complete the call so that the note ID is passed as a parameter, not pasted into the SQL.",
            code: `cur.execute("SELECT title FROM notes WHERE id = ?", ____)`,
            accept: ["(note_id,)", "[note_id]", "(note_id, )"],
            explain: "Parameters are passed as a sequence. A one-item tuple needs a trailing comma: \`(note_id,)\`. A list \`[note_id]\` also works with sqlite3.",
          },
          {
            type: "scenario",
            scenario: "A notes app shows a search box. The search term is shown back as \"Results for TERM\". The developer uses a template engine with auto-escaping, but wrote that line using the engine's \`|safe\` filter so that an apostrophe would not be shown as an entity.",
            prompt: "What should the reviewer ask for?",
            options: [
              "Remove |safe; escaped entities display correctly",
              "Keep the filter but strip angle brackets from the term first",
              "Add a CSP header and keep the filter exactly as it is",
              "Validate the search term so it contains letters only",
            ],
            answer: 0,
            feedback: [
              "Correct: the browser displays &#x27; as an apostrophe, so the escape hatch is unnecessary and dangerous.",
              "Stripping a few characters is a blocklist; attribute and other contexts remain exploitable.",
              "CSP is a useful second layer, but it does not justify removing the primary defence.",
              "Search terms legitimately include digits, spaces and punctuation; this breaks the feature without fixing the root cause.",
            ],
            explain: "Escape hatches such as |safe disable the template's protection. Entity-encoded characters render normally, so there is no display reason to bypass escaping.",
          },
          {
            type: "multi",
            prompt: "Which of these client-side code patterns are XSS sinks that should be avoided for untrusted data? Select all that apply.",
            options: [
              "element.innerHTML = value",
              "element.textContent = value",
              "element.insertAdjacentHTML('beforeend', value)",
              "element.setAttribute('title', value)",
            ],
            answers: [0, 2],
            feedback: [
              "Yes: innerHTML parses the string as HTML.",
              "No: textContent treats the value as plain text.",
              "Yes: insertAdjacentHTML parses its argument as HTML.",
              "No: setting a title attribute does not execute the value (URL-bearing attributes such as href still need a scheme check).",
            ],
            explain: "Sinks are APIs that interpret strings as HTML or code. Prefer textContent and DOM construction for untrusted data.",
          },
          {
            type: "single",
            prompt: "A backup tool runs \`subprocess.run(\"tar czf backup.tgz \" + folder, shell=True)\` where \`folder\` comes from an admin form. What is the safest change?",
            options: [
              "Pass an argument list with shell=False and check the folder against known paths",
              "Wrap the folder name in double quotes inside the command string before running it",
              "Keep shell=True but remove semicolons from the folder name",
              "Keep the command as it is, because only administrators can submit the form",
            ],
            answer: 0,
            feedback: [
              "Correct: no shell means no shell syntax, and validation restricts the value to expected folders.",
              "Quoting can be broken by a folder name that itself contains quotes or $( ) sequences.",
              "Removing one character is a blocklist; other shell metacharacters remain.",
              "An admin account can be compromised or tricked, and running shell commands on the server is far more than the form was meant to allow.",
            ],
            explain: "Avoid the shell: pass arguments as a list so they are never parsed as syntax, and validate values against an allowlist.",
          },
          {
            type: "fill",
            prompt: "Copying every field from a request body into a database record, so users can set fields such as ownerId, is called ____ assignment.",
            accept: ["mass", "mass-assignment"],
            explain: "Mass assignment is prevented by allowlisting which fields a request may set.",
          },
          {
            type: "scenario",
            scenario: "A nightly job reads usernames from the app's own database and builds a SQL report by concatenating them, \"because the data is ours, not user input\".",
            prompt: "Why is this still a risk?",
            options: [
              "Database data is always encrypted, so concatenation corrupts the values and breaks the report",
              "The usernames were originally supplied by users, so stored data can still change the query (second-order injection)",
              "Nightly jobs run outside the web server, so they are never covered by any of the security controls the team uses in production",
              "It is only a risk if the job is written in Python rather than SQL",
            ],
            answer: 1,
            feedback: [
              "Encryption is unrelated to how SQL text is built.",
              "Correct: stored data that came from users is still untrusted when reused in a query.",
              "Where code runs does not change whether data can alter the query structure.",
              "The language is irrelevant; any concatenated query is vulnerable.",
            ],
            explain: "Second-order injection uses data that was stored safely but later reused unsafely. Parameterise every query, regardless of where values come from.",
          },
        ],
      },
    },
    {
      id: "authn-sessions",
      title: "Authentication and sessions",
      summary: "Implement login with vetted libraries, manage sessions and tokens safely, and defend against cross-site and server-side request forgery.",
      lessons: [
        {
          id: "implementing-authentication",
          title: "Implementing authentication",
          objectives: [
            "Store passwords with a slow, salted password-hashing library such as Argon2id or bcrypt",
            "Write login and reset flows that do not reveal which accounts exist",
            "Balance rate limiting and lockout, and support MFA and passkeys",
          ],
          body: `Authentication answers "who is this?". Getting it wrong is **A07 Authentication Failures** in OWASP Top 10:2025. Most failures are not exotic: passwords stored with a fast hash, login forms that confirm which emails are registered, no limit on guessing, reset links that never expire. This lesson covers the implementation choices that prevent them. The user-facing side (choosing passwords, password managers, phishing) is covered in [Cybersecurity Fundamentals](#/course/cybersecurity-fundamentals), and the internals of password hashing in [Applied Cryptography Fundamentals](#/course/applied-cryptography-fundamentals).

## Storing passwords: use a password-hashing library

Never store passwords in plain text, never encrypt them (encryption is reversible by anyone with the key), and never store them with a fast general-purpose hash such as plain SHA-256. Fast hashes let an attacker who steals the database test billions of guesses per second on commodity hardware.

Use a **password-hashing function** that is deliberately slow and salted. The OWASP Password Storage Cheat Sheet recommends **Argon2id** first, then scrypt, then bcrypt (which can use at most 72 bytes of input), with PBKDF2-HMAC-SHA256 at a high iteration count where FIPS-validated algorithms are required. Use a maintained library; do not assemble the pieces yourself.

\`\`\`python
# Uses the argon2-cffi library (pip install argon2-cffi). Its defaults use Argon2id.
from argon2 import PasswordHasher
from argon2.exceptions import VerifyMismatchError

ph = PasswordHasher()

def hash_password(password: str) -> str:
    return ph.hash(password)  # includes a random salt and the parameters

def check_password(stored: str, attempt: str) -> bool:
    try:
        ph.verify(stored, attempt)
    except VerifyMismatchError:
        return False
    return True
\`\`\`

The stored string records the algorithm, parameters and salt, so you can raise the cost later. Libraries such as this one offer a "needs rehash" check: when a user logs in successfully with an old-parameter hash, rehash their password with current settings.

## Password rules

Follow NIST SP 800-63B-4 rather than old habits. Require length rather than composition rules: at least 15 characters when a password is the only factor, or 8 when it is used with another factor. Allow at least 64 characters, spaces and all printable characters. Check new passwords against lists of common and breached passwords. Allow pasting so password managers work. Do not force periodic changes; require a change when there is evidence of compromise.

## Do not reveal which accounts exist

Login, registration and password reset can all leak whether an email is registered. This **account enumeration** helps attackers target real accounts.

- Login: return the same message, "Incorrect email or password", for both cases.
- Registration: show the same "Check your email to continue" message for new and existing addresses, and explain the difference only in the email.
- Reset: always say "If an account exists for that address, we have sent a link."
- Timing: if the user does not exist, still run a password verification against a dummy hash, so the response takes about as long.

## Limit guessing without locking everyone out

Without limits, attackers can try leaked passwords from other sites (**credential stuffing**) or guess common ones. Defences:

- **Throttle** failures per account and per source, with increasing delays.
- Prefer **temporary** slowdowns over permanent lockout. Permanent lockout lets anyone lock a victim out just by failing on purpose, which is a denial-of-service.
- Alert on unusual patterns, such as many accounts failing from one source, or one account failing from many.

:::warning Misconception: "Strict lockout after three failures is the most secure option"
Hard lockout trades one problem for another: attackers can deliberately lock out users (including administrators) at will, and support teams end up with unlock procedures that are easy to socially engineer. Throttling, breached-password checks, MFA and monitoring reduce guessing risk without handing attackers a denial-of-service button.
:::

## Multi-factor authentication and passkeys

Offer MFA, and make it easy to adopt. **Passkeys** (WebAuthn/FIDO2 credentials) are phishing-resistant: the browser only releases a signature to the genuine site's origin, so a lookalike site gets nothing useful. TOTP authenticator apps are a good second choice. SMS codes are weaker and NIST treats them as a restricted authenticator. Protect MFA enrolment and recovery as carefully as login, because a weak recovery flow bypasses everything else.

:::example Illustrative example: Quillnote's reset flow
Quillnote generates a 256-bit reset token with Python's \`secrets.token_urlsafe(32)\`, stores only its SHA-256 hash with a 30-minute expiry, and emails the link. When the token is used, the server checks the hash, expiry and a "used" flag, sets the new password hash, marks the token used, ends all existing sessions for the account and emails the user to say the password changed. A plain SHA-256 is fine here because the token is long and random, unlike a human-chosen password.
:::`,
          keyTerms: [
            { term: "Password-hashing function", definition: "A slow, salted one-way function for passwords, such as Argon2id, scrypt or bcrypt." },
            { term: "Account enumeration", definition: "Learning which accounts exist from differences in an application's responses or timing." },
            { term: "Credential stuffing", definition: "Trying username and password pairs leaked from other sites." },
            { term: "Passkey", definition: "A phishing-resistant FIDO2/WebAuthn credential bound to a site's origin." },
          ],
          exercise: {
            type: "classify",
            title: "Strengthen or weaken?",
            prompt: "Quillnote's team is debating login design choices. Sort each into whether it strengthens or weakens authentication.",
            categories: ["Strengthens", "Weakens"],
            items: [
              { text: "Showing \"Incorrect email or password\" for both an unknown email and a wrong password", category: "Strengthens" },
              { text: "Forcing every user to change their password every 60 days", category: "Weakens" },
              { text: "Checking new passwords against a list of breached and common passwords", category: "Strengthens" },
              { text: "Storing passwords as SHA-256 with a per-user salt", category: "Weakens" },
              { text: "Blocking paste in the password field", category: "Weakens" },
              { text: "Offering passkeys as a sign-in option", category: "Strengthens" },
              { text: "Permanently locking an account after three failed attempts", category: "Weakens" },
              { text: "Throttling repeated failures per account and per source with increasing delays", category: "Strengthens" },
            ],
            explain:
              "Uniform errors prevent enumeration; breached-password checks and passkeys raise the bar for attackers; throttling slows guessing without handing out a lockout button. Forced rotation pushes users towards predictable patterns; fast hashes such as SHA-256 are cheap to guess even with salts; blocking paste discourages password managers; permanent lockout lets attackers deny service to any user.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A login endpoint returns \"No account with that email\" for unknown emails and \"Wrong password\" otherwise. Unknown emails also return about 200 ms faster.",
              prompt: "Which change fixes both leaks?",
              options: [
                "Use one generic message and verify against a dummy hash when the user does not exist",
                "Keep the messages but add a CAPTCHA to the login form",
                "Return HTTP 404 for unknown emails and HTTP 401 for wrong passwords",
                "Add a random delay of up to 10 ms to every response",
              ],
              answer: 0,
              feedback: [
                "Correct: identical messages remove the content leak, and the dummy verification makes timing similar.",
                "A CAPTCHA slows automation but the responses still reveal which emails exist.",
                "Different status codes are another form of the same leak.",
                "A small random delay does not hide a consistent 200 ms difference.",
              ],
              explain: "Enumeration leaks through content, status codes and timing. Make all three the same for both cases.",
            },
            {
              type: "single",
              prompt: "Why is SHA-256 with a salt unsuitable for storing passwords?",
              options: [
                "SHA-256 has been broken and its outputs can be reversed",
                "Salts cannot be combined with SHA-256 safely",
                "It is fast, so stolen hashes can be guessed at enormous speed",
                "The salt must stay secret, so storing it beside the hash defeats it",
              ],
              answer: 2,
              feedback: [
                "SHA-256 is not broken as a hash; the issue is speed, not reversibility.",
                "Salting SHA-256 works mechanically; it just does not slow guessing enough.",
                "Correct: password-hashing functions such as Argon2id are designed to be slow and memory-hard.",
                "A salt is not secret. It is stored with the hash and still makes each user's hash different.",
              ],
              explain: "Salts stop precomputed tables and reveal nothing about identical passwords, but only a slow, tunable function limits how fast an attacker can test guesses offline.",
            },
          ],
          takeaways: [
            "Hash passwords with a vetted Argon2id or bcrypt library; never plain hashes or encryption.",
            "Make login, registration and reset responses identical in content, status and timing.",
            "Throttle guessing instead of hard lockout, and offer phishing-resistant MFA such as passkeys.",
          ],
          resources: [
            { title: "OWASP Password Storage Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html", note: "Recommended algorithms and parameters for password hashing" },
            { title: "OWASP Authentication Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html", note: "Login, error messages, throttling and MFA guidance" },
            { title: "NIST SP 800-63B-4 (HTML edition)", url: "https://pages.nist.gov/800-63-4/sp800-63b.html", note: "Authentication and authenticator management guidelines" },
          ],
        },
        {
          id: "sessions-and-tokens",
          title: "Sessions and tokens",
          objectives: [
            "Set session cookies with Secure, HttpOnly, SameSite and a __Host- prefix",
            "Rotate session IDs on login and enforce idle and absolute timeouts",
            "Validate JWTs safely and describe OAuth with PKCE at a concept level",
          ],
          body: `After login, the application needs to recognise the user on every request without asking for the password again. That is the job of a **session**. Session handling is part of **A07 Authentication Failures**: a perfect login is worthless if the session it creates can be stolen, fixed or never expires.

## Server-side sessions and cookies

The classic design stores session state on the server and gives the browser an opaque, random **session ID** in a cookie. The ID must come from a cryptographically secure random generator and be long enough to be unguessable (OWASP recommends at least 64 bits of entropy; frameworks typically use more). Set the cookie like this:

\`\`\`text
Set-Cookie: __Host-sid=Q2hhbmdlTWU...; Path=/; Secure; HttpOnly; SameSite=Lax
\`\`\`

- **Secure:** only sent over HTTPS.
- **HttpOnly:** not readable by JavaScript, so an XSS bug cannot simply read the session ID.
- **SameSite=Lax** (or \`Strict\`): not sent on most cross-site requests, which reduces CSRF risk (next lesson).
- **\`__Host-\` prefix:** the browser only accepts the cookie if it is Secure, has \`Path=/\` and has no \`Domain\` attribute, so a sibling subdomain cannot overwrite it.

## Session lifecycle

- **Rotate on login.** Issue a brand-new session ID when the user authenticates, and when privileges change. Otherwise an ID that was set before login (perhaps by an attacker) stays valid afterwards. This is **session fixation**.
- **Expire.** Use an idle timeout (OWASP gives 2 to 5 minutes as common for high-value apps and 15 to 30 minutes for low-risk ones) and an absolute timeout (for example, 12 hours), enforced on the server.
- **Log out properly.** Delete the session on the server, not just the cookie in the browser.
- **Re-authenticate** for sensitive actions such as changing the email address or password.

## Tokens and JWTs

Some systems use **JSON Web Tokens** (JWTs, RFC 7519) instead of server-side sessions, especially between services. A JWT carries claims (such as user ID and expiry) and a signature. It is signed, **not encrypted**: anyone holding it can read the claims, so never put secrets or sensitive personal data in it.

RFC 7519 defines the claims, and RFC 8725 (JWT Best Current Practices) lists the common pitfalls. When you validate a token:

1. **Pin the algorithm.** Configure the one algorithm you expect; reject \`none\` and anything else. Never let the token's header choose the verification algorithm.
2. **Verify the signature** with the expected key, using a maintained library.
3. **Check the claims:** \`iss\` (issuer) and \`aud\` (audience) match what you expect, \`exp\` is in the future, and \`nbf\` (not before) is in the past.
4. **Keep lifetimes short.** A JWT cannot easily be revoked before it expires, so long-lived tokens turn a leak into long-term access.

\`\`\`python
# With the PyJWT library: the algorithm list, audience and issuer are pinned.
claims = jwt.decode(
    token, public_key, algorithms=["EdDSA"],
    audience="notes-api", issuer="https://auth.example.com",
    options={"require": ["exp", "iss", "aud"]},
)
\`\`\`

RFC 9864 deprecates the general name \`EdDSA\` in favour of \`Ed25519\` and \`Ed448\`. Use the specific name when both your issuer and your library support it. Pin exactly one name either way.

:::warning Misconception: "JWTs are more secure than sessions"
JWTs are a format, not a security upgrade. For a single web application, a server-side session in an HttpOnly cookie is usually simpler and easier to revoke. Storing JWTs in browser localStorage exposes them to any XSS bug. Choose tokens when you need them (for example, between services) and then follow RFC 8725 carefully.
:::

## OAuth 2.0 and OpenID Connect at a glance

When users sign in with another provider, or an app calls an API on a user's behalf, you will meet **OAuth 2.0** (RFC 6749) and **OpenID Connect**, which adds identity on top. The current security guidance, RFC 9700 (OAuth 2.0 Security Best Current Practice), recommends the **authorization code flow with PKCE** (Proof Key for Code Exchange): the client creates a one-time secret, sends a hash of it with the authorisation request, and proves it knows the original when exchanging the code. PKCE is required for public clients such as browser and mobile apps and recommended for all clients. The resource owner password credentials grant must not be used at all, and clients should not use the implicit grant. Use a well-maintained, certified library rather than implementing the protocol yourself, and validate redirect URIs by exact match.

:::example Illustrative example: one missing line
Quillnote's first login handler set \`session.userId\` on the existing session object. On the team's local test instance, a developer showed that a session ID created before login stayed valid after login. One call to the framework's "regenerate session" function before setting the user ID fixed the fixation bug, and a test now asserts that the session ID changes on login.
:::`,
          keyTerms: [
            { term: "Session fixation", definition: "Reusing a session ID known before login, because it was not rotated at authentication." },
            { term: "HttpOnly", definition: "A cookie attribute that prevents JavaScript from reading the cookie." },
            { term: "JWT", definition: "JSON Web Token: signed, readable claims such as subject, issuer, audience and expiry." },
            { term: "PKCE", definition: "Proof Key for Code Exchange: binds an OAuth authorisation code to the client that requested it." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Validate JWT header and claims",
            prompt: `A library has already decoded a token into \`header\` and \`payload\` objects. Write \`checkToken(header, payload, opts)\` that returns an array of problem codes (empty if the token is acceptable). Your function runs **in addition to** signature verification, which the library performs with the key you configure. \`opts\` has \`alg\`, \`issuer\`, \`audience\`, \`now\` (seconds since the epoch) and \`maxLifetime\` (seconds).

Add these codes, in this order:

- \`"alg"\` if \`header.alg\` is not exactly \`opts.alg\`
- \`"iss"\` if \`payload.iss\` is not exactly \`opts.issuer\`
- \`"aud"\` if \`payload.aud\` is neither equal to \`opts.audience\` nor an array that includes it
- \`"exp"\` if \`payload.exp\` is not a number, or \`opts.now >= payload.exp\`
- \`"nbf"\` if \`payload.nbf\` is a number and \`opts.now < payload.nbf\`
- \`"lifetime"\` if \`payload.iat\` and \`payload.exp\` are both numbers and \`exp - iat > opts.maxLifetime\``,
            starter: `function checkToken(header, payload, opts) {
  const problems = [];
  // Trusts the token's own header and only looks at expiry.
  if (header.alg && payload.exp < opts.now) problems.push("exp");
  return problems;
}
`,
            solution: `function checkToken(header, payload, opts) {
  const problems = [];
  if (header.alg !== opts.alg) problems.push("alg");
  if (payload.iss !== opts.issuer) problems.push("iss");
  const aud = payload.aud;
  const audOk = aud === opts.audience || (Array.isArray(aud) && aud.includes(opts.audience));
  if (!audOk) problems.push("aud");
  if (typeof payload.exp !== "number" || opts.now >= payload.exp) problems.push("exp");
  if (typeof payload.nbf === "number" && opts.now < payload.nbf) problems.push("nbf");
  if (typeof payload.iat === "number" && typeof payload.exp === "number" && payload.exp - payload.iat > opts.maxLifetime) {
    problems.push("lifetime");
  }
  return problems;
}
`,
            tests: [
              { name: "accepts a valid token", check: "checkToken({ alg: 'EdDSA' }, { iss: 'https://auth.example.com', aud: 'notes-api', iat: 1000, exp: 1600 }, { alg: 'EdDSA', issuer: 'https://auth.example.com', audience: 'notes-api', now: 1200, maxLifetime: 900 }).length === 0" },
              { name: "rejects alg none even when claims are fine", check: "checkToken({ alg: 'none' }, { iss: 'https://auth.example.com', aud: 'notes-api', iat: 1000, exp: 1600 }, { alg: 'EdDSA', issuer: 'https://auth.example.com', audience: 'notes-api', now: 1200, maxLifetime: 900 }).includes('alg')" },
              { name: "accepts an audience array that includes this API, rejects one that does not", check: "checkToken({ alg: 'EdDSA' }, { iss: 'https://auth.example.com', aud: ['billing', 'notes-api'], exp: 1600 }, { alg: 'EdDSA', issuer: 'https://auth.example.com', audience: 'notes-api', now: 1200, maxLifetime: 900 }).length === 0 && checkToken({ alg: 'EdDSA' }, { iss: 'https://auth.example.com', aud: ['billing'], exp: 1600 }, { alg: 'EdDSA', issuer: 'https://auth.example.com', audience: 'notes-api', now: 1200, maxLifetime: 900 }).includes('aud')" },
              { name: "rejects expired tokens and tokens with no exp (edge case)", check: "checkToken({ alg: 'EdDSA' }, { iss: 'https://auth.example.com', aud: 'notes-api', exp: 1200 }, { alg: 'EdDSA', issuer: 'https://auth.example.com', audience: 'notes-api', now: 1200, maxLifetime: 900 }).includes('exp') && checkToken({ alg: 'EdDSA' }, { iss: 'https://auth.example.com', aud: 'notes-api' }, { alg: 'EdDSA', issuer: 'https://auth.example.com', audience: 'notes-api', now: 1200, maxLifetime: 900 }).includes('exp')" },
              { name: "rejects tokens not yet valid and tokens with too long a lifetime", check: "JSON.stringify(checkToken({ alg: 'EdDSA' }, { iss: 'https://auth.example.com', aud: 'notes-api', nbf: 1300, iat: 1000, exp: 99999 }, { alg: 'EdDSA', issuer: 'https://auth.example.com', audience: 'notes-api', now: 1200, maxLifetime: 900 })) === JSON.stringify(['nbf', 'lifetime'])" },
            ],
            hints: [
              "Compare against the values in opts, never against anything the token says about itself.",
              "Use Array.isArray to handle the two shapes of aud.",
              "typeof x === 'number' is false for undefined, which handles missing claims.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why must an application issue a new session ID when a user logs in?",
              options: [
                "So an ID known before login cannot be used after it",
                "Because session IDs expire after each request by design",
                "So the old ID can be given to the next visitor",
                "Because HttpOnly cookies cannot be updated",
              ],
              answer: 0,
              feedback: [
                "Correct: rotation on login prevents session fixation.",
                "Session IDs normally last for many requests; rotation is about authentication events.",
                "Session IDs must never be reused. The old one is simply destroyed.",
                "HttpOnly cookies can be replaced by the server at any time; they just cannot be read by JavaScript.",
              ],
              explain: "If the pre-login ID survives authentication, anyone who knew it gains the logged-in session. Rotate on login and on privilege changes.",
            },
            {
              type: "scenario",
              scenario: "An API validates JWTs with a library call that uses whatever algorithm the token header specifies, and checks the signature and expiry. It does not check \`aud\`.",
              prompt: "Which two weaknesses should the reviewer raise?",
              options: [
                "The signature should be checked before the expiry, and exp should be stored in milliseconds",
                "The algorithm is not pinned, and a token issued for another service would be accepted",
                "JWTs should be encrypted rather than signed, and expiry checks are unnecessary",
                "The payload should be base64-encoded twice, and the token should be kept in localStorage",
              ],
              answer: 1,
              feedback: [
                "Neither is a weakness: both checks are already made, and RFC 7519 defines exp in seconds.",
                "Correct: let the server choose the algorithm, and check the audience so tokens are only accepted by the API they were issued for.",
                "Signing is appropriate for integrity, and expiry checks are essential.",
                "Extra encoding hides nothing, and localStorage exposes the token to any XSS bug.",
              ],
              explain: "RFC 8725 advises pinning the accepted algorithms and validating issuer and audience. Without an audience check, a token for one service works on another.",
            },
          ],
          takeaways: [
            "Use opaque, random session IDs in Secure, HttpOnly, SameSite cookies with a __Host- prefix.",
            "Rotate session IDs on login, enforce idle and absolute timeouts, and destroy sessions on logout.",
            "For JWTs, pin the algorithm, check iss, aud, exp and nbf, and keep lifetimes short; for OAuth, use the code flow with PKCE.",
          ],
          resources: [
            { title: "OWASP Session Management Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html", note: "Session IDs, cookie attributes, timeouts and rotation" },
            { title: "RFC 8725: JWT Best Current Practices", url: "https://www.rfc-editor.org/rfc/rfc8725", note: "Algorithm pinning and claim validation guidance for JWTs" },
            { title: "RFC 9700: OAuth 2.0 Security Best Current Practice", url: "https://www.rfc-editor.org/rfc/rfc9700", note: "Current OAuth security recommendations, including PKCE" },
          ],
        },
        {
          id: "request-forgery",
          title: "Request forgery: CSRF and SSRF",
          objectives: [
            "Prevent cross-site request forgery with tokens, SameSite cookies and origin checks",
            "Explain how server-side request forgery reaches internal systems",
            "Restrict outbound requests with allowlists and network controls",
          ],
          body: `Two different weaknesses share the name "request forgery". In **CSRF** the victim's *browser* is tricked into sending a request. In **SSRF** your *server* is tricked into sending one. Both abuse trust that the target places in the sender. OWASP Top 10:2025 places both under **A01 Broken Access Control** (SSRF was a separate category in the 2021 edition).

## Cross-site request forgery (CSRF)

Browsers attach cookies to requests automatically. If a user is logged in to Quillnote and visits a malicious page, that page can make the browser submit a form to Quillnote, and the browser will include the session cookie. Without a defence, Quillnote cannot tell that the user never intended the request. CSRF matters for any **state-changing** action authenticated by cookies: changing an email address, deleting a note, sharing data.

Layered defences:

1. **Never change state with GET.** GET requests should only read data; use POST, PUT, PATCH or DELETE for changes.
2. **CSRF tokens.** The server issues a random token tied to the session, includes it in each form (or a request header for API calls), and rejects state-changing requests whose token is missing or wrong. A cross-site page cannot read the token, so it cannot include it. Most web frameworks provide this; turn it on rather than writing your own.
3. **SameSite cookies.** \`SameSite=Lax\` stops the browser sending the cookie on most cross-site subrequests and form POSTs; \`Strict\` stops it on all cross-site requests. Some browsers treat cookies without the attribute as Lax, but behaviour varies, so set it explicitly.
4. **Check the Origin header** (or \`Sec-Fetch-Site\`) on state-changing requests and reject unexpected origins.

\`\`\`python
# Framework-agnostic sketch of a token check for state-changing requests.
import hmac

def csrf_ok(session, request):
    if request.method in ("GET", "HEAD", "OPTIONS"):
        return True
    sent = request.headers.get("X-CSRF-Token") or request.form.get("csrf_token", "")
    return hmac.compare_digest(sent.encode(), session["csrf_token"].encode())
\`\`\`

\`hmac.compare_digest\` compares in constant time, so response timing does not reveal how much of the token matched. Encoding both values to bytes first means a token with non-ASCII characters is rejected instead of raising an error.

:::warning Misconception: "SameSite cookies make CSRF tokens unnecessary"
SameSite is an important layer, but it is not a complete defence on its own. \`Lax\` still allows cookies on top-level GET navigations (so any state change via GET stays exposed), "same-site" includes sibling subdomains that may be less trustworthy, and older clients may ignore the attribute. Keep framework CSRF protection on for cookie-authenticated, state-changing requests.
:::

## Server-side request forgery (SSRF)

Many features make the server fetch a URL: link previews, "import from URL", webhooks, PDF rendering of a remote page. If the user controls the URL, they can point your server at destinations that only the server can reach: internal admin interfaces, databases with HTTP interfaces, or the cloud provider's **instance metadata service** (a special link-local address that, on many cloud platforms, hands out the server's temporary credentials). Your server's network position becomes the attacker's.

Defences, from most to least important:

- **Avoid the feature** if you can (Quillnote dropped "import from URL" for this reason).
- **Allowlist destinations.** Accept only \`https:\` and only hosts on a fixed list of the partners you integrate with. Parse the URL with a real parser and compare the parsed host exactly, never with "contains" or "ends with" string checks.
- **Check where the name resolves.** If you must allow arbitrary hosts, resolve the name, reject private, loopback and link-local addresses, then connect to the address you checked (so a second DNS lookup cannot return a different answer).
- **Do not follow redirects** blindly; re-validate each hop or disable redirects.
- **Restrict egress at the network level** so the application server cannot reach internal services it does not need, and require session tokens for the metadata service where the cloud platform supports it.
- **Do not return raw responses** to the user; return only the fields the feature needs.

:::example Illustrative example: the suffix trap
A fictional team allowed link previews when \`url.includes("example.com")\`. The check passed for \`https://example.com.preview-trap.test/\` and for \`https://example.com@internal.test/\`, whose real host is \`internal.test\`. Switching to a URL parser and an exact host comparison against \`{"example.com", "docs.example.org"}\` closed both gaps.
:::`,
          keyTerms: [
            { term: "CSRF token", definition: "A random, session-bound value that state-changing requests must include, which cross-site pages cannot read." },
            { term: "SameSite", definition: "A cookie attribute that limits when browsers send the cookie on cross-site requests." },
            { term: "SSRF", definition: "Making a server send requests to destinations chosen by an attacker, often internal ones." },
          ],
          exercise: {
            type: "classify",
            title: "Allow or reject this outbound URL?",
            prompt: "Quillnote's link-preview feature may fetch only \`https:\` URLs whose parsed host is exactly \`example.com\` or \`docs.example.org\`. Classify each requested URL.",
            categories: ["Allow", "Reject"],
            items: [
              { text: "https://example.com/pricing", category: "Allow" },
              { text: "https://docs.example.org/guide/setup", category: "Allow" },
              { text: "http://example.com/pricing", category: "Reject" },
              { text: "https://example.com.preview-trap.test/", category: "Reject" },
              { text: "https://example.com@internal.test/admin", category: "Reject" },
              { text: "https://localhost/admin", category: "Reject" },
              { text: "file:///etc/passwd", category: "Reject" },
            ],
            explain:
              "Only https URLs whose parsed host exactly matches an allowlisted name pass. Plain http fails the scheme rule. A host that merely starts with example.com is a different host. In a URL with @, the part before @ is user information and the real host follows it. localhost and file: URLs point at the server itself and are never allowed.",
          },
          check: [
            {
              type: "multi",
              prompt: "Which measures defend a cookie-authenticated \"delete note\" endpoint against CSRF? Select all that apply.",
              options: [
                "Requiring a valid CSRF token on the request",
                "Setting the session cookie with SameSite=Lax or Strict",
                "Accepting the deletion as a GET request so that it is simple for the client to call from a link",
                "Rejecting requests whose Origin header is an unexpected site",
                "Renaming the session cookie",
              ],
              answers: [0, 1, 3],
              feedback: [
                "Yes: a cross-site page cannot read or supply the token.",
                "Yes: the browser will not attach the cookie to most cross-site requests.",
                "No: state changes over GET are exposed to links, images and top-level navigations, even with SameSite=Lax.",
                "Yes: origin checks are a useful additional layer.",
                "No: the browser attaches the cookie whatever it is called, so a new name changes nothing.",
              ],
              explain: "Use POST or DELETE for changes, then layer CSRF tokens, SameSite cookies and origin checks.",
            },
            {
              type: "scenario",
              scenario: "A webhook feature lets customers enter a URL that the server will call. A tester on the team's local copy enters a URL pointing at the server's own admin port, and the server returns the admin page's HTML in the error message.",
              prompt: "Which change most reduces the risk?",
              options: [
                "Show the HTML only to users who have verified their email address",
                "Block URLs that contain the word \"admin\" in the path",
                "Allow only https to public addresses, and disable blind redirects",
                "Log every webhook request",
              ],
              answer: 2,
              feedback: [
                "Verified users can still be attackers, and the server would still reach internal systems.",
                "A keyword blocklist is trivially avoided and does nothing about other internal services.",
                "Correct: limit where the server can go. Avoid returning the raw response as well.",
                "Logging helps detection but does not stop the request or the leak.",
              ],
              explain: "SSRF defences restrict outbound destinations (scheme, resolved address, redirects, network egress) and avoid reflecting responses back to the requester.",
            },
          ],
          takeaways: [
            "CSRF abuses the browser's automatic cookies: use framework CSRF tokens, SameSite cookies, origin checks and no state changes on GET.",
            "SSRF abuses the server's network position: avoid URL fetching where possible, allowlist destinations and restrict egress.",
            "Compare parsed hosts exactly; substring checks on URLs are easy to defeat.",
          ],
          resources: [
            { title: "OWASP Cross-Site Request Forgery Prevention Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html", note: "Token patterns, SameSite and origin verification" },
            { title: "OWASP Server Side Request Forgery Prevention Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html", note: "Allowlisting and network-level SSRF defences" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A team stores users' passwords with bcrypt but wants to allow passphrases of up to 200 characters.",
            prompt: "What should they know?",
            options: [
              "bcrypt can use at most 72 bytes, so consider Argon2id or documented pre-hashing",
              "bcrypt cannot store passphrases that contain spaces, so spaces must be stripped first",
              "Passphrases longer than 64 characters must be rejected under NIST guidance",
              "bcrypt automatically encrypts long inputs, so there is nothing to change",
            ],
            answer: 0,
            feedback: [
              "Correct: many libraries silently ignore the bytes after the 72nd, while others, such as current versions of Python's bcrypt package, raise an error.",
              "bcrypt handles spaces; the limitation is input length in bytes.",
              "NIST says to permit at least 64 characters, not to cap passwords at 64.",
              "bcrypt is a hash, not encryption, and it cannot use input beyond 72 bytes.",
            ],
            explain: "bcrypt's 72-byte input limit means long passphrases are either cut short or refused, depending on the library. Argon2id has no such limit in practice, which is one reason OWASP prefers it.",
          },
          {
            type: "single",
            prompt: "Which cookie attribute stops client-side JavaScript, including injected script, from reading the session ID?",
            options: [
              "Secure",
              "SameSite=Strict",
              "HttpOnly",
              "Path=/",
            ],
            answer: 2,
            feedback: [
              "Secure protects the cookie in transit, but JavaScript on the page can still read it.",
              "SameSite controls cross-site sending, not script access.",
              "Correct: HttpOnly hides the cookie from document.cookie.",
              "Path controls which URLs receive the cookie, not script access.",
            ],
            explain: "HttpOnly limits the damage of XSS by keeping the session ID out of reach of page scripts. Combine it with Secure, SameSite and the __Host- prefix.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "This function starts a session after a successful login. Click the line with the security flaw.",
            code: `function startSession(res, sessions, user) {
  sessions.destroyCurrent();
  const sid = sessions.create(user.id);
  res.setHeader("Set-Cookie", "__Host-sid=" + sid + "; Path=/; Secure; SameSite=Lax");
  audit.log("login_success", { userId: user.id });
}`,
            answerLine: 4,
            fix: "  res.setHeader(\"Set-Cookie\", \"__Host-sid=\" + sid + \"; Path=/; Secure; HttpOnly; SameSite=Lax\");",
            explain: "The session is correctly rotated, but the cookie lacks HttpOnly, so any XSS bug could read the session ID. Add HttpOnly.",
          },
          {
            type: "order",
            prompt: "Put the steps of a secure password reset in order.",
            items: [
              "Accept the email address and show the same response whether or not an account exists",
              "Generate a random single-use token and store only its hash with a short expiry",
              "Email a link containing the token to the account's address",
              "When the link is used, check the token hash, expiry and used flag",
              "Save the new password hash, mark the token used and end existing sessions",
              "Notify the user that their password was changed",
            ],
            explain: "The flow avoids enumeration, uses unguessable and short-lived tokens stored as hashes, validates every property on use, cleans up old sessions, and informs the user so unexpected changes are noticed.",
          },
          {
            type: "multi",
            prompt: "Which are recommended when validating a JWT, following RFC 7519 and RFC 8725? Select all that apply.",
            options: [
              "Pin the accepted algorithm instead of trusting the header's alg value",
              "Check that iss and aud match the expected issuer and audience",
              "Store sensitive personal data in the payload because the token is signed",
              "Reject tokens that are expired",
              "Allow alg none for internal callers",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Yes: the server, not the token, decides which algorithm is acceptable.",
              "Yes: issuer and audience checks prevent tokens from other contexts being accepted.",
              "No: signed tokens are readable by anyone who holds them.",
              "Yes: expiry limits the window in which a leaked token is useful.",
              "No: an unsigned token can be forged by anyone who can reach the API, and \"internal\" callers are no exception; pin a real signing algorithm.",
            ],
            explain: "Signing provides integrity, not confidentiality. Validate the algorithm, signature, issuer, audience and time claims, and keep sensitive data out of the payload.",
          },
          {
            type: "fill",
            prompt: "The OAuth extension that binds an authorisation code to the client that requested it, recommended for all clients by RFC 9700, is called ____.",
            accept: ["PKCE", "proof key for code exchange", "pkce (proof key for code exchange)"],
            explain: "PKCE (Proof Key for Code Exchange) stops an intercepted authorisation code from being redeemed by anyone except the original client.",
          },
          {
            type: "scenario",
            scenario: "A link-preview feature checks \`url.startsWith(\"https://example.com\")\` before fetching.",
            prompt: "Why is this check unsafe?",
            options: [
              "Hosts such as example.com.other.test and URLs with user information before @ also pass the prefix check",
              "It does not allow http URLs, which some partners still use for their link previews",
              "It is case-sensitive",
              "startsWith is slower than a regular expression",
            ],
            answer: 0,
            feedback: [
              "Correct: a prefix match on the raw string does not identify the host. Parse the URL and compare the host exactly.",
              "Rejecting http is a reasonable policy, not the weakness.",
              "Case is a minor issue compared with matching the wrong host entirely.",
              "Performance is irrelevant to the security of the check.",
            ],
            explain: "String prefix or substring checks on URLs are easy to satisfy with hosts the attacker controls. Use a URL parser and an exact allowlist of hosts.",
          },
        ],
      },
    },
    {
      id: "access-control",
      title: "Access control in code",
      summary: "Design a central, deny-by-default authorisation policy, enforce it for every object and tenant, and prove it with tests for every role.",
      lessons: [
        {
          id: "authorisation-models",
          title: "Authorisation models and a central policy",
          objectives: [
            "Compare role-based, attribute-based and relationship-based access control",
            "Design a deny-by-default policy with a single decision point",
            "Separate policy decisions from enforcement in application code",
          ],
          body: `Authentication tells you who someone is. **Authorisation** decides what they may do. Broken authorisation is **A01 Broken Access Control**, the top risk in OWASP Top 10:2025, and it is a design problem as much as a coding one: if the rules are scattered through hundreds of handlers, some handler will forget them.

## Three common models

**Role-based access control (RBAC)** grants permissions to roles and roles to users. A Quillnote workspace might have \`viewer\`, \`editor\` and \`admin\` roles. RBAC is easy to explain and audit: "who can delete notes?" has a short answer.

**Attribute-based access control (ABAC)** decides using attributes of the user, the resource, the action and the context: "an editor may edit a note if the note's workspace matches the user's workspace, the note is not archived and the request comes during an active subscription." ABAC expresses rules RBAC cannot, at the cost of more complexity.

**Relationship-based access control (ReBAC)** decides from relationships between objects: "you may read a note if you are its owner, or it is shared with a group you belong to." Document-sharing systems often use this model.

Real systems usually combine them: roles for broad capabilities, plus ownership, tenancy and sharing relationships for individual objects.

## Deny by default

Every authorisation decision should start from "no". Access is granted only when a rule explicitly allows it. If a new action, role or resource type appears and nobody writes a rule for it, the result is denial, not accidental access.

## One decision point, many enforcement points

Keep the *rules* in one place, the **policy decision point**, and call it from every place that needs a decision, the **policy enforcement points** (route handlers, background jobs, export functions). This is the "economy of mechanism" principle from module 1: one function that is reviewed and tested thoroughly beats forty inline \`if\` statements.

\`\`\`javascript
// Policy decision point: the only place the rules live.
const ACTIONS = ["read", "edit", "delete", "share"];
const ROLE_ACTIONS = {
  viewer: ["read"],
  editor: ["read", "edit"],
  admin: ["read", "edit", "delete"],
};

function can(user, action, note) {
  if (!user || !note || !ACTIONS.includes(action)) return false; // deny by default
  if (user.tenantId !== note.tenantId) return false;       // tenant isolation first
  if (note.ownerId === user.id) return true;               // owners manage their notes
  const actions = Object.prototype.hasOwnProperty.call(ROLE_ACTIONS, user.role)
    ? ROLE_ACTIONS[user.role]
    : [];
  if (!actions.includes(action)) return false;
  return user.role === "admin" || note.visibility === "team"; // private notes: owner and admins only
}

// Policy enforcement point: a route handler.
function deleteNote(req, res) {
  const note = notes.findById(req.params.id);
  if (!note || !can(req.user, "delete", note)) return res.status(404).end();
  notes.remove(note.id);
  res.status(204).end();
}
\`\`\`

Viewers and editors get their role's actions only on notes shared with the team. Admins get theirs on any note in the workspace, including private ones.

The \`ACTIONS\` check keeps the owner rule from becoming a loophole. Without it, an owner would be allowed any action string, including a new one that nobody has written a rule for. The \`hasOwnProperty\` check matters too: without it, a role value such as \`"constructor"\` would look up an inherited property of the object and could produce unexpected results. Looking up untrusted strings as object keys is a subtle bug class; a \`Map\` avoids it too.

For larger systems, teams move policies into a dedicated policy engine or "policy as code" files that are versioned, reviewed and tested like any other code. The principle is the same.

:::warning Misconception: "Hiding the button is access control"
Removing the "Delete" button for viewers improves the interface, but the API endpoint still exists. Anyone can send the request directly. The server must call the policy on every request; the client merely reflects the result to keep the interface tidy.
:::

## Function-level and object-level checks

There are two questions in every request: *may this user perform this kind of action at all?* (function level: "can a viewer call the delete endpoint?") and *may this user perform it on this particular object?* (object level: "is this note in their workspace?"). Missing either one is broken access control. The next lesson focuses on the object level, which is where most real-world bugs hide.

:::example Illustrative example: one policy, three callers
Quillnote's delete route, its bulk-delete job and its export feature all call \`can()\`. When the team added an \`archived\` flag that should block edits, they changed one function and its tests. Before centralising, they found that the export feature had its own copy of the rules that had not been updated for months.
:::`,
          keyTerms: [
            { term: "RBAC", definition: "Role-based access control: permissions are attached to roles, and users hold roles." },
            { term: "ABAC", definition: "Attribute-based access control: rules over user, resource, action and context attributes." },
            { term: "Deny by default", definition: "Access is refused unless a rule explicitly allows it." },
            { term: "Policy decision point", definition: "The single component that evaluates authorisation rules for the rest of the system." },
          ],
          exercise: {
            type: "match",
            title: "Authorisation building blocks",
            prompt: "Match each term to the description that fits it best.",
            pairs: [
              ["RBAC", "Users get permissions through roles such as viewer, editor and admin"],
              ["ABAC", "Rules combine attributes such as workspace, note status and time of request"],
              ["ReBAC", "Access follows relationships, such as being a member of a group a note is shared with"],
              ["Deny by default", "Anything not explicitly allowed by a rule is refused"],
              ["Policy decision point", "The one function or service that evaluates the rules"],
              ["Policy enforcement point", "A route handler or job that asks for a decision and acts on it"],
            ],
            explain:
              "RBAC, ABAC and ReBAC differ in what a decision is based on: roles, attributes or relationships. Deny by default is the safe starting position. The decision point holds the rules; enforcement points call it wherever access happens, so the rules stay consistent.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A new \"archive\" action is added to Quillnote. The developer adds a route but forgets to add archive to the role table in the central policy.",
              prompt: "With a correctly designed deny-by-default policy, what happens?",
              options: [
                "Everyone can archive notes until a rule is added, because the route has no explicit restriction on it",
                "Only admins can archive, because admin roles implicitly receive every new action that is added",
                "Nobody can archive until a rule allows it, and tests or users quickly report the gap",
                "The policy throws an error and the server crashes until it is restarted",
              ],
              answer: 2,
              feedback: [
                "That is the fail-open behaviour deny by default is designed to prevent.",
                "Implicit grants to admins are a form of allow-by-default and should be avoided.",
                "Correct: a missing rule leads to denial, which is safe and visible.",
                "A well-designed policy returns a clear denial rather than crashing.",
              ],
              explain: "Deny by default turns forgotten rules into visible denials instead of silent security holes.",
            },
            {
              type: "single",
              prompt: "Why should authorisation rules live in a single policy function or service?",
              options: [
                "Every caller gets the same tested rules",
                "Because routers cannot call plain functions",
                "To make the request handling code run faster",
                "So the rules can be sent to the browser too",
              ],
              answer: 0,
              feedback: [
                "Correct: centralising rules avoids inconsistent copies and focuses testing.",
                "Routers can call functions; the reason is consistency, not capability.",
                "Centralising is about correctness, not speed.",
                "Rules may be mirrored in the interface for usability, but enforcement stays on the server.",
              ],
              explain: "Scattered checks drift apart. A single decision point is easier to review, test and change safely.",
            },
          ],
          takeaways: [
            "Combine roles, attributes and relationships as needed, but start every decision from deny.",
            "Keep rules in one decision point and call it from every enforcement point on the server.",
            "Check both function-level and object-level permission on every request.",
          ],
          resources: [
            { title: "OWASP Authorization Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html", note: "Deny by default, least privilege and validating permissions on every request" },
          ],
        },
        {
          id: "object-level-authorisation",
          title: "Object-level authorisation and tenant isolation",
          objectives: [
            "Recognise insecure direct object references (IDOR/BOLA) in code",
            "Scope every query by owner or tenant",
            "Choose safe responses that do not reveal other users' objects",
          ],
          body: `The most common access-control bug looks harmless in code review. An endpoint such as \`GET /api/notes/42\` checks that the request has a valid session, loads note 42 and returns it. Nothing checks that note 42 belongs to the requester. Change the number in the URL and you read someone else's note.

This is an **insecure direct object reference (IDOR)**, also called **broken object level authorisation (BOLA)** in API security. It is a core part of **A01 Broken Access Control**.

## Why it is so common

Frameworks make authentication easy to apply to whole groups of routes ("these require login"). They cannot know which objects belong to whom; that is business logic, and it has to be written into each data access. When a team adds a new endpoint quickly, the login check comes for free and the ownership check is easy to forget.

## Scope the query, not just the result

The most reliable fix is to include ownership or tenancy in the **query itself**, so the database never returns objects the user may not see:

\`\`\`python
# Vulnerable: loads any note by ID, then returns it.
# note = db.execute("SELECT * FROM notes WHERE id = ?", (note_id,)).fetchone()

# Scoped: the note must also belong to the requester's workspace.
# Fetch the fields the policy needs, not only the ones you display.
note = db.execute(
    "SELECT id, tenant_id, owner_id, visibility, title, body FROM notes WHERE id = ? AND tenant_id = ?",
    (note_id, user.tenant_id),
).fetchone()
if note is None or not can(user, "read", note):
    return not_found()
\`\`\`

Scoping by tenant in the query gives a strong baseline (no cross-workspace leaks), and the policy call adds the finer rules within the workspace (private notes, roles). Many teams build this into their data-access layer: a repository object created *for a specific user or tenant* that adds the scope to every query automatically, so a developer cannot forget it.

## Tenant isolation

In multi-tenant software (many customer organisations in one system), a cross-tenant leak is the most damaging form of IDOR: one customer sees another customer's data. Defences include:

- A tenant ID on every tenant-owned table, and in every query's filter.
- Taking the tenant from the authenticated session, **never** from a request parameter or header the client controls.
- Database features such as row-level security as an extra layer where available.
- Tests that create two tenants and assert that neither can see the other's data through any endpoint.

## Responses: 404 or 403?

When a user asks for an object they may not access, returning **404 Not Found** (the same as for an object that does not exist) avoids confirming that the object exists. Returning **403 Forbidden** is clearer for objects the user can know about (for example, a note in their workspace that is read-only for them). Be consistent, and log refusals as security events either way.

When \`can()\` returns false, you know it is a denial. When the scoped query returns nothing, the ID may not exist or may belong to someone else. Either log every such miss as one event (for example \`note_not_found_or_denied\`, with the user ID and the requested ID), or run a second, log-only check for whether the ID exists. Never let that second check change the response.

:::warning Misconception: "Random IDs fix IDOR"
Using unguessable IDs (such as random UUIDs) instead of sequential numbers makes objects harder to find, but IDs leak: in URLs, shared links, logs, browser history and API responses. An unguessable ID is a useful extra layer; it is not authorisation. Every access still needs an ownership or permission check.
:::

## Write and list operations too

IDOR is not limited to reading single objects. Check object-level permission on updates and deletes, on list and search endpoints (filter results by scope), on file downloads, on nested resources (\`/notes/42/comments/7\` must check both), and on bulk operations that accept arrays of IDs. Also watch for request bodies that reference objects: a "move note to folder" request needs permission on the note **and** on the destination folder.

:::example Illustrative example: the export that skipped the scope
Quillnote's "export my notes" endpoint accepted \`?userId=\` "for admins to export on a user's behalf". Ordinary users could set it too. The fix removed the parameter from the public endpoint, took the user from the session, and added a separate, logged admin export that calls the central policy.
:::`,
          keyTerms: [
            { term: "IDOR / BOLA", definition: "Accessing objects that belong to others by changing an identifier, because ownership is not checked." },
            { term: "Tenant isolation", definition: "Ensuring one customer organisation can never access another's data in a shared system." },
            { term: "Scoped query", definition: "A query that includes the owner or tenant filter, so out-of-scope objects are never returned." },
          ],
          exercise: {
            type: "predict",
            title: "Which version leaks?",
            language: "javascript",
            code: `const notes = [
  { id: 1, ownerId: "ana", title: "Ana plan" },
  { id: 2, ownerId: "ben", title: "Ben diary" },
];

function getNoteV1(user, id) {
  if (!user) return "401";
  const note = notes.find((n) => n.id === id);
  return note ? note.title : "404";
}

function getNoteV2(user, id) {
  if (!user) return "401";
  const note = notes.find((n) => n.id === id && n.ownerId === user.id);
  return note ? note.title : "404";
}

const ana = { id: "ana" };
console.log(getNoteV1(ana, 2));
console.log(getNoteV2(ana, 2));
console.log(getNoteV2(ana, 1));
console.log(getNoteV2(null, 1));`,
            prompt: "What does this program print? Write each line as it appears.",
            accept: ["Ben diary\n404\nAna plan\n401"],
            explain:
              "Version 1 checks only that a user is logged in, so Ana reads Ben's note: an IDOR. Version 2 scopes the lookup by owner, so Ben's note is simply not found for Ana (404, without confirming it exists), Ana's own note is returned, and an anonymous request gets 401.",
          },
          check: [
            {
              type: "scenario",
              scenario: "An API takes the tenant from a request header, \`X-Tenant-Id\`, which the single-page app sets from the logged-in user's profile.",
              prompt: "What is the problem?",
              options: [
                "Headers are not encrypted by HTTPS in transit",
                "The header name does not follow the team's naming convention for headers",
                "The client controls it; take the tenant from the session",
                "Single-page apps cannot set custom headers on API requests at all",
              ],
              answer: 2,
              feedback: [
                "HTTPS encrypts headers in transit; confidentiality is not the issue.",
                "Naming is cosmetic.",
                "Correct: anything the client sends can be changed. The tenant must come from the authenticated session.",
                "They can, which is exactly why the value cannot be trusted.",
              ],
              explain: "Authorisation inputs such as user ID and tenant ID must come from server-side state tied to authentication, never from values the client supplies.",
            },
            {
              type: "single",
              prompt: "A team switches note IDs from sequential numbers to random UUIDs and closes an IDOR ticket. What should the reviewer say?",
              options: [
                "Good: random IDs make the endpoint safe because they cannot be guessed by anyone",
                "Random IDs help, but IDs leak; the endpoint still needs an ownership check",
                "Random IDs are worse than sequential IDs for security",
                "The ticket should be closed only after IDs are also encrypted",
              ],
              answer: 1,
              feedback: [
                "IDs appear in URLs, logs and shared links, so unguessability is not a permission check.",
                "Correct: keep random IDs as an extra layer, and add the missing authorisation.",
                "Random IDs are a reasonable extra layer; they are just not sufficient.",
                "Encrypting IDs is still obscurity; the missing piece is authorisation.",
              ],
              explain: "Unguessable identifiers reduce discovery but do not decide access. Object-level authorisation is still required on every request.",
            },
          ],
          takeaways: [
            "Every access to an object needs an ownership or permission check, not just a login check.",
            "Scope queries by owner or tenant, taking those values from the server-side session.",
            "Random IDs are an extra layer, not authorisation; cover reads, writes, lists and nested resources.",
          ],
        },
        {
          id: "testing-access-control",
          title: "Testing access control for every role",
          objectives: [
            "Build an authorisation matrix of roles, resources and actions",
            "Write unit tests that cover allowed and denied cases for every role",
            "Add cross-tenant and anonymous cases to integration tests",
          ],
          body: `Access-control bugs rarely crash anything. The page loads, the request succeeds, and the only symptom is that the wrong person saw or changed something. That is why they survive normal testing, which mostly checks that permitted users *can* do things. Security testing of authorisation is mostly about proving that the wrong users **cannot**.

## The authorisation matrix

Start with a table that states the intended rules. Rows are roles (including "anonymous" and "user from another tenant"), columns are actions on a resource type, and each cell is allow or deny.

| Role (same workspace unless noted) | Read team note | Edit team note | Delete team note | Share someone else's note |
|---|---|---|---|---|
| Anonymous | deny | deny | deny | deny |
| Viewer | allow | deny | deny | deny |
| Editor | allow | allow | deny | deny |
| Admin | allow | allow | allow | deny |
| Owner (any role) | allow | allow | allow | n/a |
| Admin of another workspace | deny | deny | deny | deny |

Writing the matrix is valuable on its own. It forces decisions ("can admins share other people's notes?") that would otherwise be made by accident in code. It also becomes the specification for tests.

## Turn every cell into a test

Each cell is a test case. Because the policy is a single function (previous lessons), these are fast unit tests:

\`\`\`python
import pytest

CASES = [
    ("viewer", "read", True), ("viewer", "edit", False), ("viewer", "delete", False), ("viewer", "share", False),
    ("editor", "read", True), ("editor", "edit", True), ("editor", "delete", False), ("editor", "share", False),
    ("admin", "read", True), ("admin", "edit", True), ("admin", "delete", True), ("admin", "share", False),
]
ACTIONS = ["read", "edit", "delete", "share"]

@pytest.mark.parametrize("role,action,expected", CASES)
def test_team_note_matrix(role, action, expected):
    user = make_user(role=role, tenant="t1")
    note = make_note(tenant="t1", owner="someone-else", visibility="team")
    assert can(user, action, note) is expected

@pytest.mark.parametrize("action", ACTIONS)
def test_owner_anonymous_and_other_tenant(action):
    owner = make_user(role="viewer", tenant="t1")
    outsider = make_user(role="admin", tenant="t2")
    note = make_note(tenant="t1", owner=owner.id, visibility="team")
    assert can(owner, action, note) is True
    assert can(None, action, note) is False
    assert can(outsider, action, note) is False
\`\`\`

Note the \`is expected\`: the test fails if the policy returns a truthy value that is not exactly \`True\`, which catches sloppy return values.

## Test the enforcement points too

Unit tests prove the policy is right. **Integration tests** prove every endpoint actually calls it. For each endpoint, create two users in two tenants, create an object as one, and request it as the other. Expect 404 (or 403, by your convention) and no change in the database. Do the same for anonymous requests. Many teams generate these tests from the route list so that a new endpoint without a test fails the build.

This example uses only the standard library. Start your app on 127.0.0.1 with a test database that already holds both users, then run it with pytest:

\`\`\`python
import http.client
import json

def call(method, path, cookie=None, body=None):
    conn = http.client.HTTPConnection("127.0.0.1", 8000, timeout=5)
    # The Origin your app expects, so its CSRF check accepts the request.
    headers = {"Content-Type": "application/json", "Origin": "http://127.0.0.1:8000"}
    if cookie:
        headers["Cookie"] = cookie
    conn.request(method, path, None if body is None else json.dumps(body), headers)
    res = conn.getresponse()
    text = res.read().decode()
    new_cookie = (res.getheader("Set-Cookie") or "").split(";")[0]
    conn.close()
    return res.status, text, new_cookie

def test_other_user_cannot_read_note():
    ana = call("POST", "/login", body={"email": "ana@example.com", "password": "ana test passphrase"})[2]
    ben = call("POST", "/login", body={"email": "ben@example.com", "password": "ben test passphrase"})[2]
    status, text, _ = call("POST", "/notes", ana, {"title": "Ana plan", "body": "private"})
    assert status == 201
    path = "/notes/" + str(json.loads(text)["id"])

    assert call("GET", path, ana)[0] == 200  # the owner can read it
    status, text, _ = call("GET", path, ben)
    assert status == 404 and "Ana plan" not in text
    assert call("GET", path)[0] == 401       # anonymous
\`\`\`

The owner's 200 matters: without it, an endpoint that always returns 404 would pass.

:::warning Misconception: "We tested it as an admin and it worked"
Testing with the most powerful account is the least informative test for access control: admins are allowed almost everything, so missing checks never show. The most valuable tests use the **least** privileged roles and users from **other** tenants, and they assert that access is denied.
:::

## Keep tests and matrix in sync

Store the matrix next to the code, ideally as data that the tests read directly. When someone changes a rule, they change the matrix, the tests follow, and code review sees the change in plain language. Add a test whenever an access-control bug is fixed, so it cannot return.

:::example Illustrative example: the matrix finds a gap
While writing Quillnote's matrix, the team asked "can an editor delete a team note?" Product said no. The existing code allowed it, because the delete route only checked for the editor role on a different code path. The test failed on its first run, which is exactly what tests are for.
:::

All of this happens on your own code, in your own test environment. You never need to probe someone else's system to test access control; your test suite can create every role and tenant it needs.`,
          keyTerms: [
            { term: "Authorisation matrix", definition: "A table of roles against actions on resources, stating allow or deny for each cell." },
            { term: "Negative test", definition: "A test asserting that a disallowed action is refused." },
            { term: "Cross-tenant test", definition: "A test checking that users in one tenant cannot reach another tenant's data." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Implement a policy that passes the authorisation matrix",
            prompt: `Implement \`can(user, action, note)\` so that it passes the authorisation matrix in the tests. The fixtures are provided; do not change them. Rules:

- Deny if \`user\` or \`note\` is missing, or \`action\` is not in \`ACTIONS\`.
- Deny if \`user.tenantId\` differs from \`note.tenantId\` (this applies to admins too).
- The note's owner (\`note.ownerId === user.id\`) may perform every action.
- Only the owner may \`share\`.
- Otherwise, use roles: \`viewer\` may \`read\`; \`editor\` may \`read\` and \`edit\`; \`admin\` may \`read\`, \`edit\` and \`delete\`. Unknown roles get nothing; use an own-property check so inherited names such as \`"constructor"\` grant nothing.
- Viewers and editors only get their role's actions on notes with \`visibility === "team"\`; admins get theirs on any note in the workspace.`,
            starter: `// Fixtures used by the tests. Do not change them.
const ACTIONS = ["read", "edit", "delete", "share"];
const USERS = {
  owner: { id: "u1", tenantId: "t1", role: "viewer" },
  viewer: { id: "u2", tenantId: "t1", role: "viewer" },
  editor: { id: "u3", tenantId: "t1", role: "editor" },
  admin: { id: "u4", tenantId: "t1", role: "admin" },
  outsider: { id: "u5", tenantId: "t2", role: "admin" },
  odd: { id: "u6", tenantId: "t1", role: "constructor" },
};
const TEAM_NOTE = { id: 10, tenantId: "t1", ownerId: "u1", visibility: "team" };
const PRIVATE_NOTE = { id: 11, tenantId: "t1", ownerId: "u1", visibility: "private" };
function row(user, note) {
  return ACTIONS.map((a) => (can(user, a, note) ? "1" : "0")).join("");
}

function can(user, action, note) {
  // Only checks that someone is logged in.
  return Boolean(user);
}
`,
            solution: `// Fixtures used by the tests. Do not change them.
const ACTIONS = ["read", "edit", "delete", "share"];
const USERS = {
  owner: { id: "u1", tenantId: "t1", role: "viewer" },
  viewer: { id: "u2", tenantId: "t1", role: "viewer" },
  editor: { id: "u3", tenantId: "t1", role: "editor" },
  admin: { id: "u4", tenantId: "t1", role: "admin" },
  outsider: { id: "u5", tenantId: "t2", role: "admin" },
  odd: { id: "u6", tenantId: "t1", role: "constructor" },
};
const TEAM_NOTE = { id: 10, tenantId: "t1", ownerId: "u1", visibility: "team" };
const PRIVATE_NOTE = { id: 11, tenantId: "t1", ownerId: "u1", visibility: "private" };
function row(user, note) {
  return ACTIONS.map((a) => (can(user, a, note) ? "1" : "0")).join("");
}

const ROLE_ACTIONS = { viewer: ["read"], editor: ["read", "edit"], admin: ["read", "edit", "delete"] };

function can(user, action, note) {
  if (!user || !note || !ACTIONS.includes(action)) return false;
  if (user.tenantId !== note.tenantId) return false;
  if (note.ownerId === user.id) return true;
  if (action === "share") return false;
  const known = Object.prototype.hasOwnProperty.call(ROLE_ACTIONS, user.role);
  const allowed = known ? ROLE_ACTIONS[user.role] : [];
  if (!allowed.includes(action)) return false;
  if (user.role === "admin") return true;
  return note.visibility === "team";
}
`,
            tests: [
              { name: "owner can do everything with their own private note", check: "row(USERS.owner, PRIVATE_NOTE) === '1111'" },
              { name: "viewer: read team notes only, nothing on private notes", check: "row(USERS.viewer, TEAM_NOTE) === '1000' && row(USERS.viewer, PRIVATE_NOTE) === '0000'" },
              { name: "editor: read and edit team notes, nothing on private notes", check: "row(USERS.editor, TEAM_NOTE) === '1100' && row(USERS.editor, PRIVATE_NOTE) === '0000'" },
              { name: "admin: read, edit and delete any workspace note, but not share", check: "row(USERS.admin, TEAM_NOTE) === '1110' && row(USERS.admin, PRIVATE_NOTE) === '1110'" },
              { name: "admin of another tenant is denied everything", check: "row(USERS.outsider, TEAM_NOTE) === '0000' && row(USERS.outsider, PRIVATE_NOTE) === '0000'" },
              { name: "anonymous users, unknown actions and inherited role names are denied (edge cases)", check: "can(null, 'read', TEAM_NOTE) === false && can(USERS.admin, 'export', TEAM_NOTE) === false && row(USERS.odd, TEAM_NOTE) === '0000'" },
            ],
            hints: [
              "Order matters: deny the impossible cases first, then the tenant check, then the owner rule.",
              "Handle share before looking up role actions, because only owners may share.",
              "Object.prototype.hasOwnProperty.call(ROLE_ACTIONS, role) is false for inherited names such as constructor.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which test is most likely to reveal a missing object-level check on \`GET /api/notes/:id\`?",
              options: [
                "Request a note created by a user in another tenant while logged in as an ordinary user, and expect 404 or 403",
                "Log in as an admin and confirm that every note in the workspace loads correctly with the right titles and bodies",
                "Request your own note and confirm that the title is correct",
                "Request a note ID that does not exist while logged in, and expect 404",
              ],
              answer: 0,
              feedback: [
                "Correct: negative, cross-tenant tests are what expose IDOR.",
                "Admins are allowed most things, so this test cannot reveal a missing check.",
                "This proves the feature works, not that others are excluded.",
                "This passes whether or not ownership is checked, because there is no note to return.",
              ],
              explain: "Access-control testing focuses on denial: least-privileged users, other tenants and anonymous requests trying to reach objects they should not.",
            },
            {
              type: "scenario",
              scenario: "A policy function returns the string \"yes\" or an empty string. A unit test asserts \`if can(user, \"edit\", note): passed = True\`.",
              prompt: "What is the weakness in this test?",
              options: [
                "Nothing: any truthy value means the user is allowed, so the test is correct",
                "It should use a different test framework that has stronger assertion helpers",
                "It checks only truthiness, so a policy that returned \"no\" would also pass",
                "Strings cannot be returned from policy functions",
              ],
              answer: 2,
              feedback: [
                "Truthiness checks hide bugs: any non-empty string counts as allowed.",
                "The framework is not the issue; the assertion is.",
                "Correct: assert exactly True or False, so unexpected values fail the test.",
                "They can, which is why tests should pin the exact expected value.",
              ],
              explain: "Policies should return booleans, and tests should assert the exact value (\`is True\`, \`=== true\`), so sloppy or unexpected return values are caught.",
            },
          ],
          takeaways: [
            "Write the authorisation matrix first; it settles decisions and specifies the tests.",
            "Turn every cell into a test, emphasising denied cases, least-privileged roles and other tenants.",
            "Unit-test the policy and integration-test every endpoint's enforcement on your own test environment.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "debug",
            language: "python",
            prompt: "This function lists a user's notes in a multi-tenant app. Click the line that breaks tenant isolation.",
            code: `def list_notes(db, session, folder_id):
    user = session.user
    tenant_id = session.request.args.get("tenant_id")
    rows = db.execute(
        "SELECT id, tenant_id, owner_id, visibility, title FROM notes WHERE tenant_id = ? AND folder_id = ?",
        (tenant_id, folder_id),
    ).fetchall()
    return [r for r in rows if can(user, "read", r)]`,
            answerLine: 3,
            fix: "    tenant_id = user.tenant_id",
            explain: "The tenant ID comes from a request parameter the client controls. It must come from the authenticated user in the server-side session.",
          },
          {
            type: "code",
            language: "javascript",
            prompt: "The signed-in user is in the variable `user`. Complete the lookup so that a user can only find their own notes.",
            code: `const note = notes.find((n) => n.id === id && n.ownerId === ____);`,
            accept: ["user.id", "user?.id", "user[\"id\"]", "user['id']"],
            explain: "Scoping the lookup by the authenticated user's ID ensures other users' notes are never returned.",
          },
          {
            type: "scenario",
            scenario: "Quillnote adds \`POST /api/notes/:id/move\` with a body \`{ \"folderId\": 9 }\`. The handler checks that the user may edit the note.",
            prompt: "What else must it check?",
            options: [
              "That the folder ID is a positive integer and has fewer than ten digits",
              "That the request was sent from the official mobile or web client application",
              "That the user is allowed to add notes to the destination folder",
              "That no note in the destination folder already has the same title",
            ],
            answer: 2,
            feedback: [
              "Format validation is useful but does not decide whether the user may use that folder.",
              "Client identity can be spoofed and is not authorisation.",
              "Correct: every object referenced in a request needs its own permission check.",
              "Duplicate titles are a product decision; they do not affect who may use the folder.",
            ],
            explain: "Requests that reference several objects need authorisation for each. Otherwise a user could move notes into folders in another workspace.",
          },
          {
            type: "single",
            prompt: "Which authorisation model is the best fit for \"you may read a document if it is shared with a group you belong to\"?",
            options: [
              "Relationship-based access control",
              "Mandatory access labels assigned by a central security office",
              "Role-based access control with one global role per user",
              "No model is needed because sharing is a front-end concern",
            ],
            answer: 0,
            feedback: [
              "Correct: the rule follows relationships between user, group and document.",
              "Central classification labels suit a different kind of system and do not express per-document sharing.",
              "Global roles cannot express per-document sharing on their own.",
              "Sharing decisions must be enforced on the server.",
            ],
            explain: "ReBAC expresses access through relationships such as ownership, membership and sharing, which is how document-sharing systems typically work.",
          },
          {
            type: "multi",
            prompt: "Which tests belong in an access-control test suite for a notes API? Select all that apply.",
            options: [
              "An anonymous request to read a note returns 401 and no data",
              "A viewer's attempt to delete a team note is refused and the note still exists",
              "An admin can load the dashboard",
              "A user from another tenant gets 404 for a note ID that exists",
              "A snapshot test confirming that the note list page renders exactly the same HTML as the previous build",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Yes: anonymous access is a key negative case.",
              "Yes: it checks both the refusal and that nothing changed.",
              "This is a functional test of a permitted action; it reveals little about access control.",
              "Yes: cross-tenant denial is one of the most important cases.",
              "No: a rendering snapshot catches layout changes, not whether the wrong user can reach data.",
            ],
            explain: "Access-control suites focus on denied cases: anonymous users, low-privilege roles and other tenants, checking both the response and the data.",
          },
          {
            type: "short",
            prompt: "Explain why hiding a \"Delete\" button from viewers is not enough to stop viewers deleting notes, and what the server must do instead.",
            modelAnswer: "The button is only part of the user interface. Anyone can send a DELETE request to the API directly, with their own session, without using the interface. The server must check on every request, through the central policy, that this user may delete this specific note, and deny by default (returning 403 or 404) if not. Hiding the button is still fine as a usability measure.",
            keyPoints: [
              "Requests can be sent directly to the API without the interface",
              "The server must check authorisation on every request",
              "The check is for this user, this action and this specific object",
              "Deny by default; hiding the button is only for usability",
            ],
          },
          {
            type: "scenario",
            scenario: "A pull request adds a new export endpoint. It has functional tests run as an admin, all passing. There are no tests with other roles.",
            prompt: "What should the reviewer request before approving?",
            options: [
              "Tests for every role in the matrix, including viewers, anonymous users and another tenant, asserting denial where expected",
              "A screenshot of the export working",
              "More admin tests with larger exports",
              "A code comment and a README note stating clearly that the endpoint is intended for admins only and must not be called otherwise",
            ],
            answer: 0,
            feedback: [
              "Correct: the matrix-based negative tests are what prove access control.",
              "A screenshot proves the happy path only.",
              "More admin tests still cannot reveal missing checks for other roles.",
              "A comment documents intent but enforces nothing.",
            ],
            explain: "New endpoints need tests for every row of the authorisation matrix, especially the denied cases, before they ship.",
          },
        ],
      },
    },
    {
      id: "supply-chain-config",
      title: "Dependencies, secrets and configuration",
      summary: "Control what code you ship, keep credentials out of code and logs, and deploy with secure configuration and safe error handling.",
      lessons: [
        {
          id: "software-supply-chain",
          title: "The software supply chain",
          objectives: [
            "Pin dependencies with lockfiles and audit them automatically",
            "Explain SBOMs, build provenance and SLSA at a practical level",
            "Recognise typosquatting, dependency confusion and integrity failures (A03 and A08)",
          ],
          body: `Most of the code in a typical application was written by someone else. A small web API might declare twenty direct dependencies and pull in hundreds of **transitive** dependencies (the dependencies of your dependencies). Then there are build tools, base container images, CI actions and plugins. Every one of them runs with your application's privileges. OWASP Top 10:2025 lists **A03 Software Supply Chain Failures** and **A08 Software or Data Integrity Failures** to cover this ground.

## Know and pin what you use

A **lockfile** records the exact version, and usually a cryptographic hash, of every package in the dependency tree: \`package-lock.json\` for npm, \`poetry.lock\` or a hashed requirements file for Python. With a lockfile, every build installs the same code. Without one, a build next week may silently pull a new release, which might be buggy or, in the worst case, malicious.

\`\`\`bash
# Install exactly what the lockfile says; fail if package.json and the lockfile disagree.
npm ci

# Python: list your direct dependencies in requirements.in, then generate a requirements file
# with exact versions and hashes for the whole tree (pip-compile comes from the pip-tools package).
# --allow-unsafe also pins pip and setuptools when one of your tools depends on them.
pip-compile --generate-hashes --allow-unsafe --output-file=requirements.txt requirements.in

# Refuse to install anything whose hash is not listed in the requirements file.
pip install --require-hashes -r requirements.txt
\`\`\`

Commit lockfiles, review changes to them in pull requests (a lockfile diff shows every transitive change), and update dependencies deliberately rather than by accident.

## Audit continuously

Known vulnerabilities in dependencies are published constantly. Automate the check:

- Run a dependency audit in CI (\`npm audit\`, \`pip-audit\`, OWASP Dependency-Check or your platform's equivalent) and fail or flag the build on serious findings.
- Enable automated update pull requests (for example, GitHub Dependabot) so fixes arrive as small, testable changes.
- Triage findings: is the vulnerable function actually reachable from your code? Is the vulnerability being exploited in the wild? Module 6 covers how to prioritise.

## SBOMs, provenance and SLSA

A **software bill of materials (SBOM)** is a machine-readable inventory of the components and versions in a release, in a standard format such as SPDX or CycloneDX. When a new vulnerability is announced in a popular library, an SBOM lets you answer "are we affected, and where?" in minutes instead of days.

**Provenance** records how an artefact was built: from which source commit, by which build system, with which inputs. **SLSA** (Supply-chain Levels for Software Artifacts) is a framework of increasing build-integrity levels, from "provenance exists" to builds on hardened, isolated platforms that generate provenance consumers can verify. Signing releases and verifying signatures and provenance before deployment closes the gap between "the code we reviewed" and "the code we run".

## Attacks on the chain

- **Typosquatting:** a malicious package with a name one typo away from a popular one. Check names, publishers and download history before adding a dependency.
- **Dependency confusion:** a public package uses the same name as your private, internal one, and a misconfigured installer prefers the public one. Use scoped or namespaced packages and configure installers to fetch internal names only from your internal registry.
- **Compromised maintainer or release:** a legitimate package publishes a malicious version. Lockfiles, delayed adoption of brand-new releases and review of lockfile diffs reduce exposure.
- **Install scripts:** some package managers run scripts on install. Review packages that need them, and consider disabling them where your tooling allows.
- **CI/CD integrity:** third-party CI actions and plugins run with access to your secrets. Pin them to a full commit hash, grant the pipeline the least privilege it needs, and protect the branch and pipeline configuration.

:::warning Misconception: "Popular packages are safe"
Popularity means many eyes, but also makes a package a valuable target. Widely used packages have had vulnerabilities and, occasionally, malicious releases. Every dependency is a trust decision: prefer fewer, well-maintained dependencies, and keep the controls (lockfiles, audit, review) even for famous ones.
:::

## Integrity beyond packages

A08 also covers data and code your application loads at runtime: auto-update mechanisms without signature checks, plugins downloaded from arbitrary URLs, and **insecure deserialisation**, where an application deserialises untrusted data with a format that can create arbitrary objects (for example, Python's \`pickle\`). Use data-only formats such as JSON for anything untrusted, and verify signatures on code and updates before using them.

:::example Illustrative example: Quillnote's dependency policy
Quillnote's README states: lockfiles are committed and \`npm ci\` is used in CI; new dependencies need a short justification in the pull request; Dependabot pull requests are reviewed weekly; the build produces a CycloneDX SBOM attached to each release; CI actions are pinned to commit hashes. Each rule is one line, and each is checked automatically where possible.
:::`,
          keyTerms: [
            { term: "Transitive dependency", definition: "A package your code depends on indirectly, through another dependency." },
            { term: "Lockfile", definition: "A file pinning exact versions and hashes of every dependency so builds are reproducible." },
            { term: "SBOM", definition: "A machine-readable inventory of the components in a release." },
            { term: "SLSA", definition: "A framework of build-integrity levels centred on verifiable provenance." },
          ],
          exercise: {
            type: "match",
            title: "Match supply-chain risks to controls",
            prompt: "Match each risk to the control that most directly reduces it.",
            pairs: [
              ["A malicious package named one typo away from a popular library", "Review new dependencies: exact name, publisher and history"],
              ["A build silently pulls a different version than the one tested", "Committed lockfile with hashes, installed with npm ci"],
              ["A known vulnerability in a transitive dependency", "Automated dependency audit and update pull requests in CI"],
              ["A release artefact altered after it left the build system", "Signed artefacts with verifiable build provenance (SLSA)"],
              ["No quick way to tell which releases contain an affected library", "An SBOM generated for every release"],
              ["An internal package name is claimed on the public registry", "Scoped package names and installers pinned to the internal registry"],
            ],
            explain:
              "Typosquatting is stopped at the point a dependency is chosen; version drift by lockfiles; known vulnerabilities by continuous audit; artefact tampering by signatures and provenance checks; impact questions by SBOMs; and dependency confusion by making internal names resolve only from the internal registry.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A security advisory announces a serious vulnerability in a widely used logging library. The team's manager asks which of the company's twelve services are affected.",
              prompt: "What would let the team answer fastest and most reliably?",
              options: [
                "Asking each team lead to check their memory of the codebase and reply by email",
                "SBOMs for each released version, searched for the library and version range",
                "Searching every repository's source code for import statements of the library",
                "Waiting for the vendor to contact affected customers",
              ],
              answer: 1,
              feedback: [
                "Memory is unreliable, especially for transitive dependencies.",
                "Correct: an SBOM lists direct and transitive components for exactly what was shipped.",
                "Source searches miss transitive dependencies and may not match what is actually deployed.",
                "Vendors of open-source libraries do not know who uses them.",
              ],
              explain: "SBOMs inventory what each release contains, including transitive dependencies, so impact questions become a search.",
            },
            {
              type: "single",
              prompt: "Why should third-party CI actions be pinned to a full commit hash rather than a tag such as v3?",
              options: [
                "Commit hashes make the pipeline run faster",
                "Tags can move; a full hash cannot",
                "Tags are not supported by most CI systems",
                "Hashes hide which action is used from attackers",
              ],
              answer: 1,
              feedback: [
                "Pinning is about integrity, not speed.",
                "Correct: a moved tag could silently run new, possibly malicious code with access to your secrets.",
                "Tags are widely supported; they are just mutable.",
                "Pinning is not about hiding anything; the action name remains visible.",
              ],
              explain: "Mutable references let the code you run change without review. Immutable commit hashes keep the pipeline's code fixed until you choose to update it.",
            },
          ],
          takeaways: [
            "Commit lockfiles, install from them exactly, and review lockfile diffs.",
            "Audit dependencies continuously in CI and keep an SBOM for every release.",
            "Treat every dependency, CI action and update channel as a trust decision; verify integrity with signatures and provenance.",
          ],
          resources: [
            { title: "SLSA", url: "https://slsa.dev/", note: "Supply-chain Levels for Software Artifacts: build integrity and provenance" },
            { title: "GitHub Dependabot", url: "https://docs.github.com/en/code-security/dependabot", note: "Automated dependency alerts and update pull requests" },
            { title: "OWASP Dependency-Check", url: "https://owasp.org/www-project-dependency-check/", note: "Open-source tool that identifies known-vulnerable dependencies" },
          ],
        },
        {
          id: "secrets-management",
          title: "Secrets management",
          objectives: [
            "Keep secrets out of source code, images and logs",
            "Choose between environment variables, secret managers and short-lived credentials",
            "Respond correctly when a secret leaks",
          ],
          body: `A **secret** is any credential software uses: database passwords, API keys, signing keys, OAuth client secrets, encryption keys, webhook signing secrets. Secrets leak in predictable ways: committed to a repository, baked into a container image, printed in a log, pasted into a ticket or chat. Once leaked, a secret is valid until someone revokes it.

## Where secrets should not live

- **Source code and configuration files in the repository.** Repositories are copied to laptops, CI systems and forks, and history keeps everything forever.
- **Container images and build artefacts.** Image layers can be extracted by anyone who can pull the image.
- **Logs, error messages and analytics.** These are widely accessible and kept for a long time.
- **Front-end code.** Anything shipped to the browser or a mobile app is readable by every user.

## Where secrets can live

There is a spectrum, from acceptable to best:

| Approach | Strengths | Limits |
|---|---|---|
| Environment variables injected at deploy time | Simple; keeps secrets out of code | Can leak through debug pages, crash dumps and child processes; rotation needs redeploys |
| A **secret manager** (a dedicated service from your cloud or a standalone vault) | Central access control, audit logs, versioning and rotation | One more service to run and secure |
| **Short-lived, identity-based credentials** (workload identity, OIDC federation from CI to the cloud) | No long-lived secret to leak at all; credentials expire in minutes | Needs platform support and setup |

A practical baseline for a small team: secrets in the platform's secret manager, injected into the runtime as environment variables or files, never in the repository; CI authenticates to the cloud with federated short-lived credentials rather than stored keys.

\`\`\`python
import os

def required_secret(name: str) -> str:
    value = os.environ.get(name)
    if not value:
        # Fail closed at startup instead of running with a missing or default secret.
        raise RuntimeError(f"missing required secret: {name}")
    return value

DB_PASSWORD = required_secret("NOTES_DB_PASSWORD")
\`\`\`

Note what the error message contains: the secret's *name*, never its value.

## Least privilege and rotation for secrets

Each secret should grant only what its user needs: a read-only database account for the reporting job, an email API key that can send but not read the address book. Rotate secrets on a schedule appropriate to their risk, and immediately when someone with access leaves or a leak is suspected. Rotation is only painless if it has been practised, so automate it where you can.

## Catch leaks before they ship

- Add \`.env\` and similar files to \`.gitignore\`, and provide a \`.env.example\` with dummy values.
- Run a secret scanner in a pre-commit hook and in CI.
- Enable your platform's secret scanning and push protection (for example, GitHub secret scanning), which can block pushes containing recognised credential formats.

:::warning Misconception: "We deleted the commit, so the secret is safe"
Removing a secret from the latest commit, or even rewriting history, does not un-leak it. Clones, forks, CI caches, mirrors and anyone who already fetched the repository still have it. Automated systems scan public repositories for credentials within minutes of a push. Treat any committed secret as compromised: **revoke or rotate it first**, then clean up.
:::

## When a secret leaks

The order matters. Revoke first, because every minute the secret stays valid is a minute it can be used. Then restore service with a new secret, investigate whether the old one was used, clean up, and fix the root cause.

:::example Illustrative example: Quillnote's leaked email key
A developer pushed a \`.env\` file containing the email provider's API key to a public fork. The team revoked the key in the provider's console, issued a new one through the secret manager and redeployed. They checked the provider's logs for sends using the old key since the push (none found), removed the file from history, added secret scanning to CI with push protection enabled, and wrote a short blameless review explaining why \`.env\` had not been ignored in the fork's template.
:::`,
          keyTerms: [
            { term: "Secret", definition: "A credential used by software, such as an API key, password or signing key." },
            { term: "Secret manager", definition: "A service that stores secrets centrally with access control, audit and rotation." },
            { term: "Workload identity", definition: "Authenticating software by its platform identity to obtain short-lived credentials, instead of storing keys." },
          ],
          exercise: {
            type: "order",
            title: "Respond to a leaked API key",
            prompt: "A production API key has been pushed to a public repository. Put the response steps in the best order.",
            items: [
              "Revoke the exposed key at the provider so it stops working",
              "Issue a replacement key through the secret manager and redeploy the services that use it",
              "Review the provider's access logs for any use of the old key since it was exposed",
              "Remove the key from the repository and its history, knowing copies may still exist",
              "Add pre-commit and CI secret scanning with push protection to prevent a repeat",
              "Record the incident and write a short blameless review of the root cause",
            ],
            explain:
              "Revocation comes first because the key is usable by anyone until it is revoked; a brief outage is better than continued exposure. Restoring service with a new key follows. Investigation tells you whether the leak was exploited and whether further response is needed. Cleaning history is hygiene, not a fix, so it comes after revocation. Prevention and the review close the loop.",
          },
          check: [
            {
              type: "single",
              prompt: "A developer suggests putting the payments API key in the React front end \"because it is minified\". What is the correct response?",
              options: [
                "Fine, as long as the code is minified and obfuscated in the production build so that the key is hard to spot by reading",
                "Fine, if the key is stored in base64",
                "Anything shipped to the browser is readable by users; keep the key on the server and call the payment API from there",
                "Fine, if the key is in an environment variable at build time",
              ],
              answer: 2,
              feedback: [
                "Minification and obfuscation slow reading but do not hide values from anyone determined.",
                "Base64 is an encoding, not encryption; it hides nothing.",
                "Correct: secret keys belong on the server. Browser code may use only keys designed to be public.",
                "Build-time variables are compiled into the bundle and shipped to every user.",
              ],
              explain: "Client-side code is fully visible. Keep secret credentials on the server and expose only narrowly scoped server endpoints to the front end.",
            },
            {
              type: "scenario",
              scenario: "A team's CI pipeline uses a long-lived cloud access key stored as a CI secret. The key has administrator rights and has never been rotated.",
              prompt: "Which improvement reduces the risk most?",
              options: [
                "Store the key in two CI systems so that there is always a backup copy available if one goes down",
                "Use short-lived federated credentials for CI, scoped to only what the deployment needs",
                "Encode the key in base64 before storing it as a CI secret",
                "Ask developers never to print the key in build logs and to review the logs for it each week",
              ],
              answer: 1,
              feedback: [
                "More copies mean more places to leak from.",
                "Correct: no long-lived key exists to steal, and least privilege limits what a compromised pipeline can do.",
                "Encoding provides no protection.",
                "A good habit, but the key remains long-lived and over-privileged.",
              ],
              explain: "Short-lived, identity-based credentials remove the long-lived secret altogether, and scoping them applies least privilege to the pipeline.",
            },
          ],
          takeaways: [
            "Keep secrets out of code, images, logs and front ends; use a secret manager or short-lived credentials.",
            "Give each secret least privilege, rotate it, and fail closed if a required secret is missing.",
            "After a leak, revoke first, then replace, investigate, clean up and prevent a repeat.",
          ],
          resources: [
            { title: "OWASP Secrets Management Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html", note: "Storage, rotation and incident handling for secrets" },
            { title: "GitHub secret scanning", url: "https://docs.github.com/en/code-security/secret-scanning/about-secret-scanning", note: "Detecting and blocking committed credentials" },
          ],
        },
        {
          id: "secure-configuration-errors",
          title: "Secure configuration and error handling",
          objectives: [
            "Ship secure defaults: security headers, debug off, least-privilege accounts",
            "Handle errors so they fail safely and reveal nothing useful to attackers (A10)",
            "Recognise common misconfigurations (A02) and prevent them with automation",
          ],
          body: `Well-written code can still be deployed insecurely. **A02 Security Misconfiguration** (second in OWASP Top 10:2025) covers debug modes left on, default accounts, overly permissive cloud storage, missing security headers and verbose errors. **A10 Mishandling of Exceptional Conditions**, new in the 2025 list, covers what happens when things go wrong: errors that leak details, fail open or leave the system in an inconsistent state.

## Secure defaults in configuration

Make the safe value the default and require an explicit choice to change it:

\`\`\`python
import os

DEBUG = os.environ.get("APP_DEBUG", "false") == "true"  # off unless explicitly enabled
ALLOWED_ORIGINS = {"https://app.example.com"}            # explicit CORS allowlist
\`\`\`

A missing environment variable should never switch on debug mode, open CORS or disable certificate checks.

## Security headers

A few response headers instruct browsers to apply extra protections:

| Header | Purpose |
|---|---|
| \`Strict-Transport-Security: max-age=31536000; includeSubDomains\` | Use HTTPS only for this site from now on (HSTS) |
| \`Content-Security-Policy\` | Limit where scripts and other content may load from (see module 2) |
| \`X-Content-Type-Options: nosniff\` | Do not guess content types, which prevents some content-confusion attacks |
| \`Referrer-Policy: no-referrer\` or \`strict-origin-when-cross-origin\` | Limit what URLs leak to other sites |
| \`Content-Security-Policy: frame-ancestors 'none'\` (or \`X-Frame-Options: DENY\`) | Prevent your pages being framed by other sites (clickjacking) |

Introduce HSTS with a short \`max-age\` first, and add \`includeSubDomains\` only when every subdomain works over HTTPS. Browsers remember the policy until it expires, so a mistake is slow to undo.

Set the headers in one place (middleware or the reverse proxy), and add a test that checks they are present.

## Other common misconfigurations

- **CORS:** reflecting any \`Origin\` back in \`Access-Control-Allow-Origin\` together with \`Access-Control-Allow-Credentials: true\` lets any website make authenticated requests and read the responses. Use an explicit allowlist of origins.
- **Default credentials and sample apps** left on servers and admin consoles.
- **Cloud storage** set to public read or list when only signed, time-limited links are needed.
- **Service accounts** with broad rights: the application's database user should not own the schema or have rights on other databases.
- **Directory listing** and exposed files such as \`.git/\` directories or backup archives in the web root.

Prevent drift by defining infrastructure and configuration as code, reviewing it like code, and scanning it in CI.

## Handling errors safely

When an exception occurs, three things should happen: the user gets a **generic** message, the details go to a **protected log** with a correlation reference, and the system ends in a **safe state**.

- **Generic responses:** no stack traces, SQL errors, file paths, library versions or internal hostnames in responses. These help attackers map your system.
- **Correlation IDs:** include a reference in the response ("reference E1042") and the log, so support can find the details without exposing them.
- **Fail closed:** an exception inside an authorisation check, a signature check or a payment validation must lead to denial, never to the "success" path (module 1).
- **Consistent state:** use transactions so a failure halfway through an operation rolls back, and release resources (files, locks, connections) in \`finally\` blocks or context managers.
- **Limits:** handle timeouts and resource exhaustion deliberately, so a slow dependency does not take the whole service down.

:::warning Misconception: "Detailed error pages help users"
Stack traces and database errors help developers, not users, and they help attackers most of all: they reveal frameworks, versions, file paths, query structure and sometimes secrets. Show users a short, friendly message with a reference, and keep the detail in logs that only the team can read.
:::

:::example Illustrative example: Quillnote's error handler
Quillnote's API has one top-level handler. Permission errors become 404 responses. Validation errors become 400 responses listing which fields failed, without echoing values. Anything unexpected is logged with a generated reference and the request path, and the client receives "500 Internal error, reference E1042". A test raises an exception containing a fake password and asserts that the password appears in neither the response nor the log.
:::`,
          keyTerms: [
            { term: "Security misconfiguration", definition: "OWASP A02:2025: insecure settings such as debug mode, default accounts or missing headers." },
            { term: "Mishandling of exceptional conditions", definition: "OWASP A10:2025: errors that leak information, fail open or leave inconsistent state." },
            { term: "Correlation ID", definition: "A reference shown to the user and recorded in logs, linking a generic error to its details." },
            { term: "HSTS", definition: "HTTP Strict Transport Security: tells browsers to use only HTTPS for a site." },
          ],
          exercise: {
            type: "predict",
            title: "What does the error handler reveal?",
            language: "python",
            code: `log = []

def handle(path, action):
    try:
        return "200 " + action()
    except PermissionError:
        return "404 Not found"
    except Exception as exc:
        ref = "E" + str(len(log) + 1)
        log.append(ref + " " + path + " " + type(exc).__name__)
        return "500 Internal error, reference " + ref

def ok():
    return "note list"

def denied():
    raise PermissionError("note 7 belongs to tenant t2")

def broken():
    raise KeyError("db_password")

print(handle("/notes", ok))
print(handle("/notes/7", denied))
print(handle("/export", broken))
print(log)`,
            prompt: "What does this program print? Notice what the client sees and what goes to the log.",
            accept: ["200 note list\n404 Not found\n500 Internal error, reference E1\n['E1 /export KeyError']"],
            explain:
              "The successful call returns normally. The permission error becomes a plain 404, so the client learns nothing about tenant t2. The unexpected KeyError produces a generic 500 with reference E1, and only the reference, path and exception type are logged: the exception message, which here names a secret, appears in neither the response nor the log.",
          },
          check: [
            {
              type: "scenario",
              scenario: "An API sets \`Access-Control-Allow-Origin\` to whatever \`Origin\` header the request contains, and also sends \`Access-Control-Allow-Credentials: true\`.",
              prompt: "What is the risk?",
              options: [
                "None, because CORS settings only affect how fast the browser loads resources",
                "Any site can send credentialed requests and read the responses",
                "The API will reject requests from its own front end",
                "None, because browsers refuse credentials when any origin is allowed",
              ],
              answer: 1,
              feedback: [
                "CORS controls which origins may read responses; it is a security boundary, not a performance setting.",
                "Correct: reflecting origins with credentials effectively disables the browser's same-origin protection for the API.",
                "The configuration is too permissive, not too strict.",
                "Browsers refuse credentials for the wildcard *, but a reflected origin is a specific value, so that protection does not apply.",
              ],
              explain: "With credentials allowed, the allowed origins must be an explicit allowlist. Reflecting any origin lets every site read authenticated responses.",
            },
            {
              type: "single",
              prompt: "Which response to an unexpected database error is best for a public API?",
              options: [
                "Return the full exception message so the client developer can debug the problem",
                "A generic 500 with a reference ID; details go to the log",
                "Return 200 with an empty list so clients do not crash or retry",
                "Return the SQL query that failed so support can reproduce it",
              ],
              answer: 1,
              feedback: [
                "Exception messages can reveal schema, paths and sometimes data.",
                "Correct: the client gets enough to report the issue; the details stay in protected logs.",
                "Hiding failures as success corrupts client behaviour and hides incidents.",
                "Query text reveals internal structure useful to attackers.",
              ],
              explain: "Generic responses with correlation IDs balance supportability and confidentiality, and an honest error status keeps clients and monitoring accurate.",
            },
          ],
          takeaways: [
            "Make secure settings the default: debug off, explicit CORS allowlists, least-privilege service accounts.",
            "Set security headers centrally and test that they are present.",
            "Handle errors with generic responses, correlation IDs, protected logs, fail-closed logic and consistent state.",
          ],
          resources: [
            { title: "OWASP Top 10:2025", url: "https://owasp.org/Top10/2025/", note: "A02 Security Misconfiguration and A10 Mishandling of Exceptional Conditions" },
            { title: "RFC 6797: HTTP Strict Transport Security", url: "https://www.rfc-editor.org/rfc/rfc6797", note: "The HSTS specification" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "debug",
            language: "python",
            prompt: "This configuration should be safe if an environment variable is missing in production. Click the line that is not.",
            code: `import os
app.config["SESSION_COOKIE_SECURE"] = True
app.config["SESSION_COOKIE_HTTPONLY"] = True
app.config["DEBUG"] = os.environ.get("APP_DEBUG", "true") == "true"
app.config["SECRET_KEY"] = os.environ["APP_SECRET_KEY"]`,
            answerLine: 4,
            fix: "app.config[\"DEBUG\"] = os.environ.get(\"APP_DEBUG\", \"false\") == \"true\"",
            explain: "If APP_DEBUG is missing, the default \"true\" turns debug mode on, which can expose stack traces and interactive consoles. Default to off. The secret key line correctly fails at startup if the secret is missing.",
          },
          {
            type: "scenario",
            scenario: "A team's repository has no committed lockfile, and CI runs \`npm install\`, which resolves versions afresh on every build. Last week's release and this week's release, from the same commit, contain different versions of a transitive dependency.",
            prompt: "What should change?",
            options: [
              "Commit the lockfile and install with npm ci, so every build uses the tested versions",
              "Run npm install twice in a row so that the versions in the tree settle down and stay stable",
              "Add package-lock.json to .gitignore so that it cannot get out of date with package.json",
              "Delete the node_modules folder from developer laptops each week to stay in sync",
            ],
            answer: 0,
            feedback: [
              "Correct: reproducible installs come from a committed lockfile and a strict install command.",
              "Repeating the command does not make resolution deterministic.",
              "This makes the problem permanent: without a committed lockfile, every build may resolve different versions.",
              "Laptop clean-ups do not affect what CI installs.",
            ],
            explain: "npm ci installs exactly what the lockfile specifies and fails if it disagrees with package.json, so builds are reproducible and changes are reviewable.",
          },
          {
            type: "multi",
            prompt: "A developer committed a database password to a public repository an hour ago. Which actions are appropriate? Select all that apply.",
            options: [
              "Rotate the password immediately",
              "Check database logs for connections using the old password",
              "Delete the commit and consider the matter closed",
              "Enable secret scanning to catch future commits",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Yes: the password must be assumed compromised.",
              "Yes: you need to know whether it was used.",
              "No: copies may already exist; deleting the commit does not revoke the credential.",
              "Yes: prevention closes the loop.",
            ],
            explain: "Treat a committed secret as compromised: rotate, investigate use, clean up and add prevention. Deleting the commit alone is not a response.",
          },
          {
            type: "fill",
            prompt: "A machine-readable inventory of the components and versions in a software release is called a software bill of materials, or ____.",
            accept: ["SBOM", "an SBOM"],
            explain: "An SBOM (in formats such as SPDX or CycloneDX) lets you answer quickly whether a release contains an affected component.",
          },
          {
            type: "single",
            prompt: "An application deserialises session data from a cookie using Python's pickle module. Why is this an integrity risk (A08)?",
            options: [
              "Pickle is too slow for session data and should be replaced for performance",
              "Unpickling untrusted data can run code; use JSON and verify integrity",
              "Pickle output is usually too large to fit within a single browser cookie",
              "Pickle data is not encrypted, so encoding it in base64 would remove the risk",
            ],
            answer: 1,
            feedback: [
              "Speed is not the concern.",
              "Correct: pickle is not safe for untrusted input. Use JSON, and sign data that must not be altered.",
              "Size may be an issue, but the security problem is code execution.",
              "Base64 is not encryption, and anyone can still craft and encode a malicious pickle.",
            ],
            explain: "Insecure deserialisation of untrusted data can lead to code execution. Use data-only formats such as JSON for untrusted input, and protect integrity with signatures where needed.",
          },
          {
            type: "scenario",
            scenario: "During a local test, a team notices that requesting \`/api/notes/abc\` (a non-numeric ID) returns a page showing a stack trace with file paths and the framework version.",
            prompt: "Which pair of fixes addresses the problem?",
            options: [
              "Add more detail to the stack trace so developers on the team can debug faster when users report the problem",
              "Validate the ID format, and return a generic error with a reference while logging the details",
              "Return the same page with a 404 status, and remove the endpoint from the public documentation",
              "Remove the framework version from the page, and keep the rest of the trace for support staff",
            ],
            answer: 1,
            feedback: [
              "More detail increases the information leak.",
              "Correct: validation turns the bad input into a clean 400, and the generic handler stops leaks for anything unexpected.",
              "The status code changes, but the trace is still sent to the client.",
              "File paths and code structure still leak; support staff should read the details in the log.",
            ],
            explain: "Validate input to handle expected bad cases cleanly, and use a top-level handler that returns generic errors with a reference for unexpected ones (A10, A02).",
          },
          {
            type: "single",
            prompt: "Which header tells browsers to use only HTTPS for your site in future visits?",
            options: [
              "Strict-Transport-Security",
              "X-Content-Type-Options",
              "Referrer-Policy",
              "Access-Control-Allow-Origin",
            ],
            answer: 0,
            feedback: [
              "Correct: HSTS (RFC 6797) instructs browsers to upgrade to HTTPS for the specified period.",
              "nosniff prevents content-type guessing; it does not enforce HTTPS.",
              "Referrer-Policy limits URL leakage; it does not enforce HTTPS.",
              "CORS headers control cross-origin reads, not transport security.",
            ],
            explain: "Strict-Transport-Security makes browsers refuse plain HTTP for the site, protecting against downgrade to unencrypted connections.",
          },
        ],
      },
    },
    {
      id: "verify-respond",
      title: "Verification, logging and response",
      summary: "Test your own application for security bugs, log the events that matter without leaking data, and handle vulnerability reports as a responsible vendor.",
      lessons: [
        {
          id: "security-testing",
          title: "Security testing of your own code",
          objectives: [
            "Combine code review, SAST, DAST, fuzzing and security unit tests in a pipeline",
            "Set CI gates that block new serious findings without drowning the team",
            "Practise security testing only on code and systems you own or are authorised to test",
          ],
          body: `Security testing answers the fourth threat-modelling question: *did we do a good enough job?* No single technique finds everything, so teams combine several, each catching what the others miss. Everything in this lesson is done to **your own code, on your own machine or your own test environment**. Testing systems you do not own or have no written permission to test is unethical and, in many jurisdictions, a criminal offence.

## Security-focused code review

Human review catches logic and design flaws that tools cannot, such as a missing ownership check or a business rule that can be abused. Make it systematic with a short checklist used on changes that touch sensitive areas:

- Does every new endpoint check authentication **and** object-level authorisation?
- Are all queries parameterised, and all identifiers allowlisted?
- Is output encoded by the template, with no new escape hatches or HTML sinks?
- Are new inputs validated with an allowlist and size limits?
- Are secrets kept out of code and logs, and are security events logged?
- Do error paths fail closed and return generic messages?
- Do new dependencies have a justification?

## Static analysis (SAST)

**Static application security testing** tools analyse source code without running it, looking for patterns such as string-built SQL, dangerous functions, hardcoded secrets or tainted data flowing from a request to a sink. SAST runs early (even in the editor), covers all code paths and points at exact lines. It also produces false positives and cannot understand business rules, so tune the rules and triage findings rather than accepting every result.

## Dynamic analysis (DAST)

**Dynamic application security testing** exercises a *running* application through its HTTP interface, sending unexpected inputs and checking responses for signs of problems (error leaks, missing headers, reflected input). Run DAST against **your own** app on localhost or a test environment you control, never against production systems you do not own or anyone else's site. For practice, OWASP Juice Shop and WebGoat are deliberately vulnerable training apps that you run locally on your own computer.

## Fuzzing and property-based tests

**Fuzzing** feeds large numbers of generated inputs to a function and watches for crashes, hangs or broken invariants. You can fuzz your own parsers and validators with nothing more than a seeded random generator, or use a property-based testing library (such as Hypothesis for Python) that generates and shrinks failing cases for you.

\`\`\`python
import random

def fuzz_validator(validate, runs=5000, seed=7):
    """Feed random strings to our own validator; it must never raise, only accept or reject."""
    rng = random.Random(seed)
    alphabet = "abc<>\\"'&;/ -" + chr(0) + chr(10) + "é"
    for _ in range(runs):
        s = "".join(rng.choice(alphabet) for _ in range(rng.randint(0, 300)))
        result = validate(s)
        assert result is True or result is False, f"unexpected result for {s!r}"
\`\`\`

The invariant here is simple: the validator always returns a clean yes or no. Fuzzing often finds the exceptions and edge cases (empty strings, huge inputs, odd Unicode) that hand-written tests miss.

## Security unit and regression tests

The most dependable security tests are ordinary tests that encode security requirements: the authorisation matrix (module 4), "a quote in the search term does not change the query", "session ID changes on login", "error responses never contain the word Traceback". Whenever a security bug is fixed, add a test that would have caught it.

## CI gates

Put the automated checks into continuous integration: unit and security tests, SAST, dependency audit, secret scanning and, on a schedule, DAST against a test deployment. Gates should be strict about **new** serious findings (block the merge) while existing findings are tracked in a backlog with owners, so the gate is credible and the team does not learn to ignore it.

:::warning Misconception: "A clean scan means the application is secure"
Scanners find known patterns. They miss most authorisation flaws, business-logic abuse and design weaknesses, which is where many serious vulnerabilities live. A clean result means "no known patterns were found by this tool", not "secure". Combine tools with threat-model-driven tests and human review.
:::

:::example Illustrative example: Quillnote's pipeline
On every pull request: unit tests including the authorisation matrix, SAST with a tuned rule set, dependency audit, secret scanning, and a header check against a locally started copy of the API. Nightly: a DAST run against the team's own staging deployment. New high-severity findings block merging; older ones are tracked with owners and target dates.
:::`,
          keyTerms: [
            { term: "SAST", definition: "Static application security testing: analysing source code for vulnerable patterns without running it." },
            { term: "DAST", definition: "Dynamic application security testing: exercising your own running application to find vulnerabilities." },
            { term: "Fuzzing", definition: "Feeding many generated inputs to code to find crashes and broken invariants." },
            { term: "CI gate", definition: "An automated check in continuous integration that can block a change from merging." },
          ],
          exercise: {
            type: "reflect",
            title: "Design a security testing plan",
            prompt: `Quillnote has unit tests for features but no security testing. Design a plan for the next month. Cover:

1. Which checks run on every pull request, which run nightly, and which are manual.
2. Which findings block a merge, and how existing findings are handled.
3. Three specific security regression tests you would write first, based on earlier modules.
4. Where dynamic testing runs, and how you make sure it never targets anything the team does not own.`,
            guidance: `A strong plan places fast checks early, focuses gates on new serious findings, ties tests to known risks and states the authorisation boundary clearly. A model answer:

1. **Every pull request:** unit tests including the authorisation matrix and other security tests; SAST with a tuned rule set; dependency audit; secret scanning; a check that security headers are present on a locally started copy. **Nightly:** DAST against the team's own staging environment and a fuzzing job on input validators and parsers. **Manual:** a security checklist in code review for changes touching authentication, authorisation, input handling, secrets or file handling, and a threat-model review for new features.
2. **Blocking:** new high or critical SAST and dependency findings, any detected secret, and any failing security test. **Existing findings** go into a backlog with an owner and target date, reviewed weekly, so the gate stays strict without being ignored.
3. **First regression tests:** a cross-tenant request for another user's note returns 404; a session ID changes after login; a search term containing a quote is passed as a parameter and the query still returns the right rows.
4. **Dynamic testing** runs only against localhost or the team's own staging deployment, with the target URL pinned in the pipeline configuration and no ability to point it elsewhere. Third-party services (email, payments) are replaced by local stubs, because the team has no permission to test them.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "A developer wants to practise DAST and proposes running a scanner against a popular public website \"just to see what it finds\".",
              prompt: "What is the right guidance?",
              options: [
                "Only test systems you own or have written permission to test",
                "It is fine as long as the scan is quick and no data is changed",
                "It is fine if the website has a bug bounty, whatever its scope says",
                "It is fine from a personal laptop rather than a work one",
              ],
              answer: 0,
              feedback: [
                "Correct: authorisation is what makes testing legitimate. Local training apps exist for practice.",
                "Unauthorised scanning can be illegal and disruptive regardless of duration.",
                "Bug bounty programmes authorise testing only within their published scope and rules.",
                "The device used does not change whether testing is authorised.",
              ],
              explain: "Security testing requires authorisation. Unauthorised testing of someone else's system can be a criminal offence in many jurisdictions. Practise on deliberately vulnerable apps running on your own machine.",
            },
            {
              type: "single",
              prompt: "Which kind of flaw is SAST least likely to find on its own?",
              options: [
                "A SQL query built by string concatenation in the code",
                "A hardcoded API key in a configuration file in the repository",
                "An endpoint that lets any logged-in user read another tenant's invoices",
                "A call to a dangerous deserialisation function on request data",
              ],
              answer: 2,
              feedback: [
                "String-built SQL is a classic pattern SAST detects well.",
                "Secret patterns are routinely detected by static tools and secret scanners.",
                "Correct: whether a user may see an object is business logic that tools cannot infer; it needs authorisation tests and review.",
                "Dangerous function calls on tainted data are a typical SAST finding.",
              ],
              explain: "SAST excels at code patterns. Authorisation and business-logic flaws need threat-model-driven tests, the authorisation matrix and human review.",
            },
          ],
          takeaways: [
            "Combine review checklists, SAST, DAST, fuzzing and security regression tests; each finds different bugs.",
            "Gate merges on new serious findings and track existing ones, so the gate stays credible.",
            "Test only your own code and systems, or those you have written permission to test; practise on local training apps.",
          ],
          resources: [
            { title: "OWASP Juice Shop", url: "https://owasp.org/www-project-juice-shop/", note: "Deliberately vulnerable training app; run it locally on your own machine" },
            { title: "OWASP WebGoat", url: "https://owasp.org/www-project-webgoat/", note: "Deliberately vulnerable training app with lessons; run it locally" },
          ],
        },
        {
          id: "security-logging",
          title: "Application security logging",
          objectives: [
            "Choose which security events to log and which fields to include",
            "Keep secrets and unnecessary personal data out of logs",
            "Prevent log injection and protect logs so they can be trusted",
          ],
          body: `When something goes wrong, logs are how you find out what happened, when, and to whom. **A09 Security Logging and Alerting Failures** in OWASP Top 10:2025 covers applications that do not record security-relevant events, record them in ways nobody reviews, or never raise an alert. The [Digital Forensics and Incident Response](#/course/digital-forensics-incident-response) course covers using logs as evidence; this lesson covers writing them well in the first place.

## What to log

Log events that matter for security, consistently, from the application itself:

- Authentication: login success and failure, logout, MFA enrolment and challenges, password and email changes, password reset requests.
- Authorisation failures: a user denied access to an object or function.
- Input validation failures, especially repeated ones from one source.
- Administrative actions: role changes, account suspensions, configuration changes, data exports.
- Session events: creation, rotation, expiry, revocation.
- High-value business events: payments, sharing data outside the organisation.

## What each entry should contain

Use **structured logs** (for example, one JSON object per line) with consistent fields: a UTC timestamp in ISO 8601 format, event type, outcome, user ID, source address, a request or correlation ID, and the affected resource. Synchronise server clocks so events from different systems line up.

\`\`\`json
{"ts": "2026-12-16T09:14:03Z", "event": "authz_denied", "user_id": "u-1842", "resource": "note:9917", "action": "read", "src": "198.51.100.23", "request_id": "c1e0b6"}
\`\`\`

## What never to log

Never log passwords (even failed attempts, which are often a user's real password with a typo), session IDs, access or refresh tokens, API keys, encryption keys, full payment card numbers or other secrets. Minimise personal data: log a user ID rather than a name and email address where that is enough. Logs are copied to many systems, kept for a long time and read by many people; data protection rules such as the GDPR's data minimisation principle apply to them as much as to your database.

The easiest way to keep secrets out is to **redact by field name** in the logging layer (anything named like \`password\`, \`token\`, \`secret\`, \`authorization\`, \`session\` or \`cookie\` becomes \`[REDACTED]\`) and to avoid logging whole request bodies or headers.

## Log injection

If you write user input into a text log, a value containing a line break can start a fake new entry:

\`\`\`text
login_failed user=ana
login_success user=admin
\`\`\`

The second line was part of the "username". **Neutralise** carriage return and line feed characters (and other control characters) before writing, for example by replacing them with visible escape sequences. Structured JSON logging encodes these characters automatically, which is one reason to prefer it. Also consider the systems that will *display* logs: a log viewer that renders HTML needs output encoding like any other page.

:::warning Misconception: "Log everything, just in case"
Logging whole requests feels thorough, but it captures passwords, tokens and personal data, creating a second, poorly protected copy of your most sensitive information. It also buries the signal in noise. Log specific security events with specific fields, and redact by default.
:::

## Protect and use the logs

- Ship logs to a separate, append-only store that the application itself cannot alter or delete; restrict and audit who can read them.
- Set retention periods that balance investigation needs against privacy and cost.
- Alert on patterns that need a human: many failed logins across accounts from one source, repeated authorisation failures, an admin role granted outside a change window, a sudden spike in exports.
- Test the alerting path, and make sure alerts reach someone who will act on them.

:::example Illustrative example: one alert, one investigation
Quillnote alerts when one account produces more than twenty authorisation failures in five minutes. During testing on the team's own staging environment, a developer's integration test with a wrong tenant ID triggered it. The alert, request IDs and structured fields let the on-call engineer find the cause in minutes, which was the point of the rehearsal.
:::`,
          keyTerms: [
            { term: "Security event", definition: "An occurrence relevant to security, such as a failed login or an authorisation denial." },
            { term: "Structured logging", definition: "Writing log entries as consistent, machine-readable records such as JSON objects." },
            { term: "Log injection", definition: "Using line breaks or control characters in input to forge or corrupt log entries." },
            { term: "Redaction", definition: "Replacing sensitive values with a placeholder before they are written to logs." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "A log formatter that neutralises and redacts",
            prompt: `Write \`format_event(event, fields)\` that returns **one line** of the form \`event=<event> key1=value1 key2=value2\` with the keys in sorted order. In production you would emit structured JSON, which escapes control characters for you; this exercise makes the rules explicit. It stops forged lines, but a value that contains spaces and \`=\` can still look like extra fields on the same line, which is another reason to use JSON in production.

- Every value (and the event name) is converted with \`str()\` and passed through \`neutralise\`:
  - carriage return \`chr(13)\` becomes the two characters backslash and \`r\` (\`chr(92) + "r"\`);
  - line feed \`chr(10)\` becomes backslash and \`n\`;
  - any other character with code below 32 becomes \`?\`;
  - the result is cut to at most 200 characters.
- **Redact** sensitive fields: if a key, lower-cased, contains any of the strings in \`SENSITIVE\`, its value is written as \`[REDACTED]\`.`,
            starter: `SENSITIVE = ["password", "token", "secret", "authorization", "api_key", "card", "session", "cookie"]

def neutralise(value):
    return str(value)

def format_event(event, fields):
    parts = ["event=" + str(event)]
    for key in fields:
        parts.append(key + "=" + str(fields[key]))
    return " ".join(parts)
`,
            solution: `SENSITIVE = ["password", "token", "secret", "authorization", "api_key", "card", "session", "cookie"]
BACKSLASH = chr(92)

def neutralise(value):
    out = []
    for ch in str(value):
        if ch == chr(13):
            out.append(BACKSLASH + "r")
        elif ch == chr(10):
            out.append(BACKSLASH + "n")
        elif ord(ch) < 32:
            out.append("?")
        else:
            out.append(ch)
    return "".join(out)[:200]

def is_sensitive(key):
    lowered = str(key).lower()
    return any(word in lowered for word in SENSITIVE)

def format_event(event, fields):
    parts = ["event=" + neutralise(event)]
    for key in sorted(fields):
        value = "[REDACTED]" if is_sensitive(key) else neutralise(fields[key])
        parts.append(neutralise(key) + "=" + value)
    return " ".join(parts)
`,
            tests: [
              { name: "formats a simple event with sorted keys", check: "format_event('login_failed', {'user': 'ana', 'src': '203.0.113.7'}) == 'event=login_failed src=203.0.113.7 user=ana'" },
              { name: "a forged second entry stays on one line", check: "(lambda out: chr(10) not in out and chr(13) not in out and (chr(92) + 'nevent=login_success') in out)(format_event('login_failed', {'user': 'ana' + chr(13) + chr(10) + 'event=login_success user=admin'}))" },
              { name: "redacts sensitive keys, including partial and mixed-case names", check: "(lambda out: out.count('[REDACTED]') == 2 and 'hunter2' not in out and 'Bearer' not in out)(format_event('password_changed', {'user': 'ana', 'new_password': 'hunter2hunter2', 'Authorization': 'Bearer abc123'}))" },
              { name: "replaces other control characters with ?", check: "format_event('note_created', {'title': 'a' + chr(0) + 'b' + chr(27) + 'c'}) == 'event=note_created title=a?b?c'" },
              { name: "truncates long values to 200 characters (edge case)", check: "len(format_event('x', {'v': 'z' * 500})) == len('event=x v=') + 200" },
            ],
            hints: [
              "Build the neutralised string character by character, then slice it to 200.",
              "Use sorted(fields) to iterate the keys in order.",
              "Lower-case the key once and check whether any sensitive word is a substring.",
            ],
          },
          check: [
            {
              type: "multi",
              prompt: "Which of these should never be written to application logs? Select all that apply.",
              options: [
                "The password submitted in a failed login attempt",
                "The user ID of an account that was denied access to a note",
                "The session ID from the request cookie",
                "A full payment card number from a checkout request",
              ],
              answers: [0, 2, 3],
              feedback: [
                "Yes, never log it: failed attempts are often the real password with a typo.",
                "This is useful and appropriate: it identifies who was denied, without secrets.",
                "Yes, never log it: anyone reading logs could hijack the session.",
                "Yes, never log it: card numbers must not be stored in logs.",
              ],
              explain: "Log identifiers and outcomes, not secrets. Passwords, session IDs, tokens and card numbers turn logs into a target.",
            },
            {
              type: "scenario",
              scenario: "An app writes \`\"login_failed user=\" + username\` to a text log. A tester on the team's local copy registers a username containing a line break followed by \`login_success user=admin\`.",
              prompt: "What does this demonstrate, and what is the fix?",
              options: [
                "Log injection; neutralise CR/LF (or use structured JSON logging) before writing",
                "SQL injection; parameterise the username in the database query",
                "A denial-of-service bug; limit the length of every log file",
                "Nothing harmful; log readers will notice the odd line",
              ],
              answer: 0,
              feedback: [
                "Correct: line breaks in input can forge entries; encoding them keeps each event on one line.",
                "The database is not involved; the problem is how the value is written to the log.",
                "File size limits do not stop forged entries.",
                "Forged entries can mislead investigators and automated alerting.",
              ],
              explain: "Log injection forges or corrupts entries using control characters. Neutralise CR/LF, or emit structured logs that encode them automatically.",
            },
          ],
          takeaways: [
            "Log authentication, authorisation, validation, admin and session events with consistent structured fields and UTC timestamps.",
            "Never log passwords, session IDs, tokens, keys or card numbers; redact by field name and minimise personal data.",
            "Neutralise CR/LF to stop log injection, protect logs from tampering, and alert on patterns that need a human.",
          ],
          resources: [
            { title: "OWASP Logging Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html", note: "Which events to log, which data to exclude and how to protect logs" },
            { title: "NIST SP 800-92: Guide to Computer Security Log Management", url: "https://csrc.nist.gov/pubs/sp/800/92/final", note: "Log management planning, protection and retention" },
          ],
        },
        {
          id: "vulnerability-management-disclosure",
          title: "Handling vulnerability reports, and course review",
          objectives: [
            "Publish a security.txt file and a vulnerability disclosure policy with safe harbour",
            "Triage reports using CVSS v4.0 together with exploitation evidence such as KEV and EPSS",
            "Fix, disclose and credit responsibly, and review the course as a whole",
          ],
          body: `Despite everything in this course, some vulnerabilities will reach production. What matters then is how quickly you hear about them and how well you respond. This is the SSDF's **Respond to Vulnerabilities (RV)** group, seen from the vendor's side. ([Cybersecurity Fundamentals](#/course/cybersecurity-fundamentals) covers the finder's side.)

## Make it easy to report

Publish a **security.txt** file (RFC 9116) at \`/.well-known/security.txt\`. Two fields are required: \`Contact\` (one or more, each a URI such as \`mailto:\` or \`https:\`) and \`Expires\` (exactly once, a date and time after which the file should be considered stale; the RFC recommends less than a year ahead). Serve the file over HTTPS as \`text/plain; charset=utf-8\`.

\`\`\`text
Contact: mailto:security@example.com
Contact: https://example.com/security/report
Expires: 2027-06-30T23:00:00Z
Policy: https://example.com/security/policy
Acknowledgments: https://example.com/security/thanks
Preferred-Languages: en
Canonical: https://example.com/.well-known/security.txt
\`\`\`

Link it to a **vulnerability disclosure policy** that states the scope (which systems and products), how to report, what you will do and by when, what researchers must not do (no access to other users' data beyond what proves the issue, no service disruption, no social engineering), and a **safe-harbour** statement that you will not pursue legal action against good-faith research within the policy. Standards such as ISO/IEC 29147 (disclosure) and ISO/IEC 30111 (handling) describe these processes in detail.

## Triage: severity is not the whole story

When a report arrives, acknowledge it quickly, reproduce it **in your own environment**, and assess it:

- **CVSS v4.0** (from FIRST) scores technical severity from 0.0 to 10.0: Low 0.1–3.9, Medium 4.0–6.9, High 7.0–8.9, Critical 9.0–10.0. It describes how bad the flaw is in general, not how risky it is for you.
- **Exploitation evidence** adds urgency: the CISA **Known Exploited Vulnerabilities (KEV)** catalogue lists vulnerabilities confirmed as exploited in the wild, and **EPSS** (Exploit Prediction Scoring System) estimates the probability of exploitation activity in the next 30 days. Both cover vulnerabilities with a CVE ID only, so they help mainly with your dependencies. A new report about your own code will normally appear in neither: look for signs of exploitation in your own logs, and never read "not listed" as "not exploited".
- **Your context:** is the vulnerable component exposed to the internet? What data does it reach? Is there a compensating control?

A medium-severity flaw that is being actively exploited on an internet-facing system usually deserves attention before a critical one buried behind several controls. The same reasoning applies to vulnerabilities in your dependencies.

## Fix, disclose, credit

Fix the **root cause**, then search for the same pattern elsewhere in the codebase (variant analysis), and add a regression test. Coordinate a disclosure date with the reporter. Publish an **advisory** describing affected versions, impact, the fix and workarounds; request a CVE identifier through a CVE Numbering Authority (platforms such as GitHub security advisories can do this for open-source projects). Credit the reporter if they wish. Keep the reporter informed throughout: silence is a common reason researchers go public early.

:::warning Misconception: "A low CVSS score means it can wait"
CVSS measures severity, not risk. A "medium" bug in your login service that attackers are already exploiting, or that exposes customer data in your specific deployment, can be your most urgent work. Combine the score with exploitation evidence and your own context.
:::

:::example Illustrative example: Quillnote's first report
A researcher emails the address in Quillnote's security.txt: changing a note ID in the share endpoint reveals other users' notes. The team acknowledges within a day, reproduces it on staging, rates it High, fixes the missing ownership check, finds and fixes the same pattern in the export endpoint, adds both to the authorisation test matrix, publishes an advisory and thanks the researcher by name with their permission.
:::

## Course review

You have worked through the lifecycle: requirements and threat models; validation, parameterisation and encoding; authentication, sessions and request forgery; central, tested authorisation; supply chain, secrets and configuration; testing, logging and response. Check yourself:

- Can you threat-model a feature with a DFD and STRIDE per element, and link each mitigation to a test?
- Can you explain, for each injection type, how data is kept separate from code?
- Can you set up sessions, cookies and token validation correctly?
- Can you write an authorisation matrix and tests for every role?
- Can you respond to a leaked secret in the right order?
- Can you write security logs with no secrets in them, and triage a report using more than CVSS?

**Where next:** deepen the cryptography behind password hashing, tokens and TLS in [Applied Cryptography Fundamentals](#/course/applied-cryptography-fundamentals), and learn to investigate and respond to incidents in [Digital Forensics and Incident Response](#/course/digital-forensics-incident-response). Then apply everything in the capstone: hardening a notes API that you build and run on your own machine.`,
          keyTerms: [
            { term: "security.txt", definition: "A file at /.well-known/security.txt (RFC 9116) listing how to report vulnerabilities; Contact and Expires are required." },
            { term: "Safe harbour", definition: "A policy commitment not to take legal action against good-faith research that follows the published rules." },
            { term: "CVSS v4.0", definition: "FIRST's scoring system for the technical severity of vulnerabilities, from 0.0 to 10.0." },
            { term: "KEV and EPSS", definition: "CISA's list of CVEs known to be exploited, and FIRST's estimate of the probability that a CVE is exploited in the next 30 days." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Vendor intake helpers: security.txt check and triage order",
            prompt: `Write two helpers for Quillnote's security team.

**\`check_security_txt(text, now)\`** returns a list of problem codes for a security.txt file. \`now\` is an ISO 8601 string such as \`"2026-12-16T00:00:00Z"\`. Ignore blank lines and lines starting with \`#\`. Field names are case-insensitive; split each line at the first \`:\` and strip spaces. Add, in this order:

- \`"missing_contact"\` if there is no Contact field
- \`"bad_contact"\` if any Contact value does not start with \`mailto:\`, \`https:\` or \`tel:\`
- \`"missing_expires"\` if there is no Expires field, or \`"multiple_expires"\` if there is more than one
- \`"expired"\` if the single Expires value is at or before \`now\`

Parse dates with \`datetime.fromisoformat(value.replace("Z", "+00:00"))\`.

**\`triage_order(vulns)\`** orders published vulnerabilities (with CVE IDs) found in Quillnote's dependencies. The \`id\` is the team's own ticket number. It takes a list of dicts with \`id\`, \`cvss\`, \`kev\` (bool) and \`epss\` (0 to 1), and returns the ids in priority order: first those in KEV, then those with \`epss >= 0.1\`, then the rest. Within each group, higher \`cvss\` first, then \`id\` alphabetically.`,
            starter: `from datetime import datetime

def check_security_txt(text, now):
    problems = []
    if "Contact:" not in text:
        problems.append("missing_contact")
    return problems

def triage_order(vulns):
    # Severity only: ignores exploitation evidence.
    return [v["id"] for v in sorted(vulns, key=lambda v: -v["cvss"])]
`,
            solution: `from datetime import datetime

def parse_date(value):
    return datetime.fromisoformat(value.replace("Z", "+00:00"))

def check_security_txt(text, now):
    contacts, expires = [], []
    for raw in text.splitlines():
        line = raw.strip()
        if not line or line.startswith("#") or ":" not in line:
            continue
        name, value = line.split(":", 1)
        name, value = name.strip().lower(), value.strip()
        if name == "contact":
            contacts.append(value)
        elif name == "expires":
            expires.append(value)
    problems = []
    if not contacts:
        problems.append("missing_contact")
    if any(not c.startswith(("mailto:", "https:", "tel:")) for c in contacts):
        problems.append("bad_contact")
    if not expires:
        problems.append("missing_expires")
    elif len(expires) > 1:
        problems.append("multiple_expires")
    elif parse_date(expires[0]) <= parse_date(now):
        problems.append("expired")
    return problems

def triage_order(vulns):
    def group(v):
        if v["kev"]:
            return 0
        if v["epss"] >= 0.1:
            return 1
        return 2
    ordered = sorted(vulns, key=lambda v: (group(v), -v["cvss"], v["id"]))
    return [v["id"] for v in ordered]
`,
            tests: [
              { name: "a valid file has no problems", check: "check_security_txt('# Quillnote' + chr(10) + 'Contact: mailto:security@example.com' + chr(10) + 'Expires: 2027-06-30T23:00:00Z', '2026-12-16T00:00:00Z') == []" },
              { name: "field names are case-insensitive and http contacts are rejected", check: "check_security_txt('contact: http://example.com/report' + chr(10) + 'EXPIRES: 2027-01-01T00:00:00Z', '2026-12-16T00:00:00Z') == ['bad_contact']" },
              { name: "reports a missing contact and an expired file", check: "check_security_txt('Expires: 2026-01-01T00:00:00Z', '2026-12-16T00:00:00Z') == ['missing_contact', 'expired']" },
              { name: "reports duplicate Expires fields (edge case)", check: "check_security_txt('Contact: mailto:security@example.com' + chr(10) + 'Expires: 2027-01-01T00:00:00Z' + chr(10) + 'Expires: 2027-02-01T00:00:00Z', '2026-12-16T00:00:00Z') == ['multiple_expires']" },
              { name: "exploited vulnerabilities come first, then likely ones, then by CVSS", check: "triage_order([{'id': 'QN-1', 'cvss': 9.3, 'kev': False, 'epss': 0.01}, {'id': 'QN-2', 'cvss': 6.1, 'kev': True, 'epss': 0.4}, {'id': 'QN-3', 'cvss': 7.5, 'kev': False, 'epss': 0.2}, {'id': 'QN-4', 'cvss': 8.8, 'kev': False, 'epss': 0.05}]) == ['QN-2', 'QN-3', 'QN-1', 'QN-4']" },
              { name: "ties within a group are broken by id", check: "triage_order([{'id': 'QN-9', 'cvss': 5.0, 'kev': False, 'epss': 0.0}, {'id': 'QN-5', 'cvss': 5.0, 'kev': False, 'epss': 0.0}]) == ['QN-5', 'QN-9']" },
            ],
            hints: [
              "Collect Contact and Expires values into two lists while reading lines, then check the lists.",
              "str.startswith accepts a tuple of prefixes.",
              "Sort with a tuple key: (group, -cvss, id).",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "Two reports arrive on the same day. Report 1: CVSS 9.1, in an internal admin tool reachable only from the office VPN, no known exploitation. Report 2: CVSS 6.5, a published CVE in a third-party component of the public login API, listed in the CISA KEV catalogue.",
              prompt: "How should the team prioritise?",
              options: [
                "Report 1 first, because a higher CVSS score always means higher priority",
                "Both together at the next sprint planning meeting, since neither is an emergency",
                "Report 2 first: it is being exploited and faces the internet, so risk is higher",
                "Report 2 first, but only because it was received earlier in the day",
              ],
              answer: 2,
              feedback: [
                "CVSS measures severity, not risk; exploitation and exposure matter more here.",
                "Known exploitation on an internet-facing system is urgent.",
                "Correct: exploitation evidence and exposure raise its risk above the higher-scoring internal flaw.",
                "Arrival order is not a risk factor.",
              ],
              explain: "Combine CVSS with exploitation evidence (KEV, EPSS) and your own exposure to prioritise by risk.",
            },
            {
              type: "single",
              prompt: "Which two fields does RFC 9116 require in a security.txt file?",
              options: [
                "Contact and Expires",
                "Policy and Canonical",
                "Encryption and Acknowledgments",
                "Preferred-Languages and Hiring",
              ],
              answer: 0,
              feedback: [
                "Correct: Contact (one or more) and Expires (exactly once) are required.",
                "These are useful optional fields.",
                "These are optional fields.",
                "These are optional fields.",
              ],
              explain: "RFC 9116 requires at least one Contact and exactly one Expires field; the rest are optional but recommended where they apply.",
            },
          ],
          takeaways: [
            "Publish security.txt (Contact and Expires required) and a disclosure policy with scope and safe harbour.",
            "Triage by risk: CVSS v4.0 severity, your own exposure and exploitation evidence (KEV and EPSS for published CVEs, your logs for your own code).",
            "Fix root causes and variants, add regression tests, publish an advisory and credit the reporter.",
          ],
          resources: [
            { title: "RFC 9116: security.txt", url: "https://www.rfc-editor.org/rfc/rfc9116", note: "Format and required fields for security.txt" },
            { title: "CVSS v4.0 (FIRST)", url: "https://www.first.org/cvss/v4-0/", note: "Specification and calculator for CVSS version 4.0" },
            { title: "CISA Known Exploited Vulnerabilities Catalog", url: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog", note: "Vulnerabilities confirmed as exploited in the wild" },
            { title: "EPSS (FIRST)", url: "https://www.first.org/epss/", note: "Exploit Prediction Scoring System" },
            { title: "OWASP Vulnerability Disclosure Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Vulnerability_Disclosure_Cheat_Sheet.html", note: "Guidance for researchers and organisations on disclosure" },
            { title: "CISA Coordinated Vulnerability Disclosure process", url: "https://www.cisa.gov/coordinated-vulnerability-disclosure-process", note: "How CISA coordinates disclosure between finders and vendors" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "debug",
            language: "python",
            prompt: "This login handler should log failed attempts safely. Click the line that creates a security problem.",
            code: `def on_login_failed(log, request, user_id):
    log.info({
        "event": "login_failed",
        "user_id": user_id,
        "src": request.remote_addr,
        "password": request.form["password"],
        "request_id": request.id,
    })`,
            answerLine: 6,
            fix: "        \"reason\": \"bad_credentials\",",
            explain: "The submitted password is written to the log. Failed passwords are often real passwords with a typo. Log the outcome and identifiers, never credentials.",
          },
          {
            type: "fill",
            prompt: "Under CVSS v4.0's qualitative scale, a score of 7.5 is rated ____.",
            accept: ["High", "high severity"],
            explain: "The bands are Low 0.1–3.9, Medium 4.0–6.9, High 7.0–8.9 and Critical 9.0–10.0.",
          },
          {
            type: "order",
            prompt: "Put a vendor's handling of a vulnerability report in order.",
            items: [
              "Acknowledge the report and confirm it is within scope",
              "Reproduce the issue in your own environment and assess its risk",
              "Fix the root cause, search for variants and add regression tests",
              "With the fix ready, agree a disclosure date with the reporter",
              "Publish an advisory and release the fix",
              "After publication, check that the reporter is credited if they wish",
            ],
            explain: "Acknowledge quickly, verify and assess before fixing, fix thoroughly, coordinate timing with the reporter, then disclose and credit.",
          },
          {
            type: "scenario",
            scenario: "A team's CI pipeline has a SAST step that reports 400 findings on every build. Nobody reads the report, and the step is set to \"warn only\".",
            prompt: "What change would make the step useful?",
            options: [
              "Baseline existing findings, and block merges on new high-severity ones",
              "Make every one of the 400 findings block every merge immediately",
              "Remove SAST from the pipeline because it is too noisy to be useful",
              "Run the tool less often",
            ],
            answer: 0,
            feedback: [
              "Correct: a baseline plus strict gating on new findings makes the gate credible and actionable.",
              "Blocking everything at once stops all work and pushes the team to disable the tool.",
              "Removing it discards useful signal; tuning and baselining are better.",
              "Frequency does not address the noise problem.",
            ],
            explain: "Gates must be strict but credible: track existing findings separately and block on new serious ones.",
          },
          {
            type: "multi",
            prompt: "Which belong in a vulnerability disclosure policy? Select all that apply.",
            options: [
              "Which systems and products are in scope",
              "A safe-harbour statement for good-faith research within the rules",
              "A requirement that researchers sign a non-disclosure agreement before they report anything at all to the company",
              "What researchers must not do, such as accessing other users' data beyond what proves the issue",
              "A cash reward for every report",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Yes: scope tells researchers where testing is authorised.",
              "Yes: safe harbour encourages good-faith reporting.",
              "No: barriers before reporting discourage researchers from reporting at all.",
              "Yes: clear limits protect users and the organisation.",
              "No: rewards are optional and belong to bug bounty programmes; a disclosure policy does not need to promise payment.",
            ],
            explain: "A good policy defines scope, how to report, expected behaviour and response, and offers safe harbour. Barriers to reporting reduce the reports you receive.",
          },
          {
            type: "single",
            prompt: "Which event is most important to record in an application's security log?",
            options: [
              "Every page view by every user, with full request headers",
              "A user being denied access to another tenant's note",
              "The contents of each note when it is saved",
              "A successful health check from the load balancer",
            ],
            answer: 1,
            feedback: [
              "Full headers include cookies and tokens, and page views are mostly noise.",
              "Correct: authorisation failures are key security events.",
              "Note contents are user data that should not be copied into logs.",
              "Health checks are operational monitoring; they say nothing about who did what.",
            ],
            explain: "Log security events such as authentication results, authorisation failures and admin actions, with identifiers rather than content or secrets.",
          },
          {
            type: "scenario",
            scenario: "A researcher reports a flaw and asks when it will be fixed. Three weeks later they have heard nothing, and they post that they will publish details next week.",
            prompt: "What would most likely have prevented this?",
            options: [
              "Regular updates to the reporter with an expected timeline",
              "Removing the security.txt file so reports cannot arrive",
              "Waiting to reply until a tested fix was ready to release",
              "Asking the reporter to sign a non-disclosure agreement",
            ],
            answer: 0,
            feedback: [
              "Correct: communication and a credible timeline keep coordinated disclosure on track.",
              "Hiding the reporting channel means flaws are found and published without warning.",
              "Silence until the fix is ready is what led this researcher to go public.",
              "An agreement does not fix the flaw or say when a fix will come, and a legal demand erodes trust.",
            ],
            explain: "Coordinated disclosure depends on communication. Silence is a common reason reporters publish early.",
          },
        ],
      },
    },
  ],
  project: {
    title: "Harden a small notes API you build locally",
    brief: `You will take **Quillnote**, a deliberately unhardened notes API, run it **on your own computer only**, and turn it into something you would be comfortable shipping. Along the way you will produce the artefacts a real team would: a threat model, fixes with tests, a dependency and logging setup, a disclosure policy and a short security review.

## Ground rules

- Everything happens on your own machine. The API listens on \`127.0.0.1\` only, and every test you write targets \`localhost\`. Only test systems you own or have written permission to test: unauthorised testing of other people's systems is a criminal offence in many jurisdictions.
- Use synthetic data only (invented users such as \`ana@example.com\`), never real personal data or real credentials.
- Optional practice: you may also run OWASP Juice Shop **on localhost** to explore more vulnerability types in a safe environment. Do not point any tool at systems you do not own.

## The starter code

You need Python 3.10 or later. Save this as \`app.py\` in a new folder and run \`python3 app.py\`. It uses only the standard library. The comments mark some of its weaknesses (W1 to W7); there are more that are not marked.

\`\`\`python
# app.py - Quillnote starter API. Deliberately unhardened, for local training only.
import hashlib
import json
import sqlite3
from http.server import BaseHTTPRequestHandler, HTTPServer

db = sqlite3.connect("notes.db", check_same_thread=False)
db.executescript(
    "CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, email TEXT UNIQUE, pw TEXT);"
    "CREATE TABLE IF NOT EXISTS notes (id INTEGER PRIMARY KEY, owner_id INTEGER, title TEXT, body TEXT);"
)


class Handler(BaseHTTPRequestHandler):
    def send_json(self, status, obj):
        data = json.dumps(obj).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def read_json(self):
        length = int(self.headers.get("Content-Length", 0))
        return json.loads(self.rfile.read(length) or b"{}")

    def do_POST(self):
        data = self.read_json()
        print("REQUEST", self.path, data)  # W1: logs passwords and note bodies
        if self.path == "/register":
            pw = hashlib.sha256(data["password"].encode()).hexdigest()  # W2: fast, unsalted hash
            db.execute("INSERT INTO users (email, pw) VALUES ('%s', '%s')" % (data["email"], pw))  # W3: SQL built from strings
            db.commit()
            return self.send_json(201, {"ok": True})
        if self.path == "/login":
            pw = hashlib.sha256(data["password"].encode()).hexdigest()
            row = db.execute("SELECT id FROM users WHERE email = '%s' AND pw = '%s'" % (data["email"], pw)).fetchone()  # W3
            if row is None:
                return self.send_json(401, {"error": "login failed"})
            return self.send_json(200, {"user_id": row[0]})  # W4: no session; the client keeps its own ID
        if self.path == "/notes":
            user_id = int(self.headers.get("X-User-Id", "0"))  # W5: identity taken from a client header
            cur = db.execute(
                "INSERT INTO notes (owner_id, title, body) VALUES (?, ?, ?)",
                (user_id, data.get("title"), data.get("body")),  # W6: no validation or size limits
            )
            db.commit()
            return self.send_json(201, {"id": cur.lastrowid})
        self.send_json(404, {"error": "not found"})

    def do_GET(self):
        if self.path.startswith("/notes/"):
            note_id = self.path.rsplit("/", 1)[-1]
            row = db.execute("SELECT id, owner_id, title, body FROM notes WHERE id = " + note_id).fetchone()  # W3, W7: no ownership check
            if row is None:
                return self.send_json(404, {"error": "not found"})
            return self.send_json(200, {"id": row[0], "owner_id": row[1], "title": row[2], "body": row[3]})
        self.send_json(404, {"error": "not found"})


if __name__ == "__main__":
    HTTPServer(("127.0.0.1", 8000), Handler).serve_forever()
\`\`\`

## Reference snippets

You may restructure the app however you like, including moving to a web framework you know or porting it to JavaScript. A JavaScript port uses a committed \`package-lock.json\` and saved \`npm audit\` output in place of \`requirements.txt\` and a Python audit. These snippets show the expected level of rigour.

**Password hashing.** In a virtual environment, prefer the \`argon2-cffi\` library (\`PasswordHasher\`, which uses Argon2id). If you want to stay within the standard library, this scrypt version uses parameters from the OWASP Password Storage Cheat Sheet:

\`\`\`python
import hashlib, hmac, secrets

SCRYPT = dict(n=2**17, r=8, p=1, maxmem=256 * 1024 * 1024)

def hash_password(password):
    salt = secrets.token_bytes(16)
    digest = hashlib.scrypt(password.encode(), salt=salt, **SCRYPT)
    return salt.hex() + ":" + digest.hex()

def verify_password(stored, password):
    salt_hex, digest_hex = stored.split(":")
    digest = hashlib.scrypt(password.encode(), salt=bytes.fromhex(salt_hex), **SCRYPT)
    return hmac.compare_digest(digest.hex(), digest_hex)
\`\`\`

**Server-side sessions.** Store sessions in a table (or a dictionary while prototyping) keyed by a random ID, and send the ID in a cookie:

\`\`\`python
import secrets, time

SESSION_SECONDS = 30 * 60

def new_session(db, user_id):
    sid = secrets.token_urlsafe(32)
    db.execute("INSERT INTO sessions (id, user_id, expires_at) VALUES (?, ?, ?)",
               (sid, user_id, time.time() + SESSION_SECONDS))
    db.commit()
    return "__Host-sid=" + sid + "; Path=/; Secure; HttpOnly; SameSite=Lax"
\`\`\`

Browsers treat \`http://localhost\` as a secure context, but some command-line clients will not send \`Secure\` cookies over plain HTTP. In your automated tests, send the \`Cookie\` header yourself.

Moving identity into a cookie also creates CSRF exposure, because browsers attach cookies automatically. Reject any state-changing request that uses the session unless it carries a valid CSRF token or an \`Origin\` header you expect.

**Scoped queries and a central policy.**

\`\`\`python
def get_note_for(db, user_id, note_id):
    return db.execute(
        "SELECT id, owner_id, title, body FROM notes WHERE id = ? AND owner_id = ?",
        (note_id, user_id),
    ).fetchone()
\`\`\`

This returns \`None\` both for a missing note and for someone else's note. Log each miss as one event with the user ID and the requested note ID, or add a log-only check that tells the two apart, as in the object-level authorisation lesson. The response stays 404 in both cases.

## Deliverables

1. A threat model (Markdown is fine): a data flow diagram with trust boundaries, STRIDE per element, and a table of threats, decisions, mitigations and how each is verified.
2. The hardened \`app.py\` (or equivalent), plus automated tests.
3. A dependency file with pinned versions and hashes, and the output of a dependency audit. If the app itself uses only the standard library, pin your development tools, such as the test runner and the audit tool.
4. A \`security.txt\` served at \`/.well-known/security.txt\` and a one-page vulnerability disclosure policy.
5. A short security review (one to two pages) summarising what you changed, what you tested, and the risks you accepted.`,
    requirements: [
      "The API listens only on 127.0.0.1, and all tests target localhost; no external system is tested",
      "Every SQL statement is parameterised; user choices that affect identifiers or sort order go through an allowlist",
      "Request bodies are validated with an allowlist schema (types, lengths, allowed fields), and invalid requests get a 400 response without echoing values",
      "Passwords are stored only as Argon2id (via a library) or scrypt hashes with a per-user salt, login responses do not reveal whether an email is registered, and the review states how /register handles an address that already exists (a uniform response, or a recorded accepted risk, because the starter sends no email)",
      "Sessions use a random server-side ID in a cookie with HttpOnly, Secure, SameSite and the __Host- prefix; every login issues a new ID, and sessions expire and are deleted on logout",
      "Every note access is scoped to its owner, unauthorised access returns 404, and automated tests cover anonymous users, the owner and a second user",
      "Dependencies (or, for a standard-library-only app, the development tools) are pinned with hashes, and a dependency audit runs with its output recorded",
      "Security events are logged as structured lines with no passwords, session IDs or note bodies, and with CR/LF neutralised",
      "Unexpected errors return a generic 500 with a reference ID, and details go only to the log",
      "A valid security.txt (Contact and Expires) and a disclosure policy with scope and safe harbour are published by the app",
      "State-changing requests that use the session cookie are rejected unless they carry a valid CSRF token or an expected Origin header, with a test for a missing or wrong value",
    ],
    milestones: [
      {
        id: "threat-model",
        title: "Threat model the starter",
        description: "Run the starter locally, draw its data flow diagram, and apply STRIDE per element. Record each threat with a decision and the test or review that will verify it.",
        checks: [
          "The diagram shows the client, the API process, the SQLite database and at least one trust boundary",
          "At least ten threats are listed, covering every STRIDE category, including all seven marked weaknesses and at least two unmarked ones",
          "Every threat has a decision (mitigate, avoid, transfer or accept) and a planned verification",
        ],
      },
      {
        id: "input-and-queries",
        title: "Validation and parameterised queries",
        description: "Add allowlist validation for every endpoint and replace every string-built SQL statement with a parameterised one.",
        checks: [
          "A search of the code finds no SQL built with +, % or f-strings from request data",
          "A test registers a user whose email contains a single quote, and registration and login both behave correctly",
          "A request with an unexpected field such as owner_id, or a 10 MB body, is rejected with 400 or 413",
        ],
      },
      {
        id: "auth-and-sessions",
        title: "Password hashing and sessions",
        description: "Hash passwords with Argon2id or scrypt, make login responses uniform, replace the client-held user ID with server-side sessions, and protect cookie-authenticated changes against CSRF.",
        checks: [
          "The users table contains no value equal to any test password, and each hash has its own salt",
          "Unknown email and wrong password produce the same status code and message",
          "The X-User-Id header no longer has any effect; identity comes only from the session",
          "A test sends a made-up session cookie with the login request and shows that login issues a different ID and the made-up one never works; an issued ID stops working after logout and after expiry",
          "A test shows that creating a note with a valid session cookie but a missing or wrong CSRF token (or an unexpected Origin) is refused and saves nothing",
        ],
      },
      {
        id: "authorisation-tests",
        title: "Object-level authorisation with tests",
        description: "Scope every note query to its owner through a central function, and write an authorisation test matrix.",
        checks: [
          "Tests create two users; each user gets 404 when requesting the other's note",
          "An anonymous request to read or create a note gets 401",
          "All authorisation tests pass, and removing the owner filter makes at least one test fail",
        ],
      },
      {
        id: "supply-chain-logging-errors",
        title: "Dependencies, logging and error handling",
        description: "Pin dependencies with hashes and audit them, add structured security logging with redaction, and add a top-level error handler.",
        checks: [
          "requirements.txt (or package-lock.json for a JavaScript port) pins every package you install, including development tools, with a hash, and the dependency audit output is saved with the project",
          "Login failures, refused note requests (logged as a denial, or as one not-found-or-denied event) and validation failures each produce one log line with a UTC timestamp and request ID",
          "A test sends a username containing a line break and confirms the log entry stays on one line",
          "A test triggers an unexpected exception and confirms the response contains a reference ID but no stack trace",
        ],
      },
      {
        id: "disclosure-and-review",
        title: "Disclosure policy and security review",
        description: "Publish security.txt and a disclosure policy from the app, then write the security review.",
        checks: [
          "GET /.well-known/security.txt returns a file served as text/plain; charset=utf-8, with at least one Contact and exactly one Expires less than a year ahead",
          "The policy states scope, how to report, expected response times, rules for researchers and a safe-harbour statement",
          "The review lists each change, the test that verifies it, and any risks knowingly accepted",
        ],
      },
    ],
    testCases: [
      { name: "SQL metacharacters are data", steps: "Register ana@example.com with a password, then create a note titled O'Brien's plan and search or fetch it.", expected: "The note is saved and returned exactly as typed; no database error appears in the response or log." },
      { name: "Cross-user access is refused", steps: "Create notes as ana@example.com and ben@example.com. As Ben, request Ana's note by its ID.", expected: "404 Not Found with no note data; an event such as authz_denied or note_not_found_or_denied is logged with Ben's user ID and the requested note ID." },
      { name: "Client-supplied identity is ignored", steps: "Log in as Ben and send a request to create a note with the header X-User-Id set to Ana's ID.", expected: "The note is owned by Ben; the header has no effect." },
      { name: "No account enumeration", steps: "Attempt login with an unregistered email, then with a registered email and a wrong password. Then register an email that already exists.", expected: "Both login attempts return the same status code and message, with similar response times. The repeat registration is handled without a database error and behaves as your review describes." },
      { name: "Session lifecycle", steps: "Log in while sending a made-up __Host-sid cookie, record the cookie the server returns, then log out and reuse it.", expected: "The server issues its own new ID and never accepts the made-up one; after logout the issued ID returns 401." },
      { name: "Logs contain no secrets", steps: "Register, log in with a wrong password, log in correctly, then search the log output for the test password and the session ID.", expected: "Neither value appears anywhere in the logs." },
      { name: "Disclosure file is valid", steps: "Request /.well-known/security.txt from the local server.", expected: "The response is served as text/plain; charset=utf-8 and contains at least one Contact URI and exactly one Expires date in the future, less than a year away." },
      { name: "Forged requests are refused", steps: "Log in as Ana, then send a request to create a note with her session cookie but with a missing or wrong CSRF token (or an Origin header from another site).", expected: "The request is refused, no note is saved, and the refusal is logged." },
    ],
    rubric: [
      {
        criterion: "Threat model quality",
        levels: {
          excellent: "Clear DFD with trust boundaries; STRIDE per element finds marked and unmarked weaknesses; every threat has a decision and a named test or review",
          proficient: "DFD and STRIDE are present and cover the main weaknesses; most threats have decisions and verification",
          developing: "Threats are listed without a diagram or without decisions, or several STRIDE categories are missing",
        },
      },
      {
        criterion: "Correctness of fixes",
        levels: {
          excellent: "All marked and discovered weaknesses are fixed at the root cause using the patterns from the course (parameters, allowlists, library hashing, server sessions, scoped queries)",
          proficient: "All marked weaknesses are fixed correctly; one or two minor issues remain",
          developing: "Some fixes use blocklists, client-side checks or hand-rolled crypto, or marked weaknesses remain",
        },
      },
      {
        criterion: "Security tests",
        levels: {
          excellent: "Automated tests cover every requirement, emphasise denied cases and other users, and fail when a protection is removed",
          proficient: "Tests cover the main requirements, including cross-user access, but some negative cases are missing",
          developing: "Tests only check happy paths, or are manual",
        },
      },
      {
        criterion: "Operations: dependencies, logging and errors",
        levels: {
          excellent: "Pinned, hashed dependencies with an audit; structured security logs with redaction and CR/LF handling; generic errors with reference IDs",
          proficient: "Most of these are in place, with small gaps such as inconsistent log field names or an incomplete audit record; no secrets reach the logs",
          developing: "Logging still includes secrets, errors leak details, or dependencies are unpinned",
        },
      },
      {
        criterion: "Disclosure and written review",
        levels: {
          excellent: "Valid security.txt and a clear policy with scope and safe harbour; the review is concise, honest about accepted risks and links each change to evidence",
          proficient: "Valid security.txt and policy; the review covers the main changes",
          developing: "security.txt is invalid or missing required fields, or the review is missing or vague",
        },
      },
    ],
    estimatedMinutes: 600,
    stretch: [
      "Add a strict Content Security Policy for any HTML pages",
      "Add login throttling per account and per source address, with tests that show it slows repeated failures without permanent lockout",
      "Add TOTP-based MFA with a vetted library, including secure enrolment and recovery codes",
      "Add a CI workflow that runs your tests, a dependency audit and secret scanning on every push to your own repository",
      "Run OWASP Juice Shop on localhost and write up three of its weaknesses using the threat-model format from this project",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario: "A team is adding a \"share note with a link\" feature. The design is finished, coding starts next week, and nobody has looked at security yet.",
        prompt: "What is the most valuable security activity to do now?",
        options: [
          "Wait until the feature is finished, then commission an external penetration test of the complete feature",
          "A short threat-modelling session on the design, producing tracked, testable mitigations",
          "Buy a commercial scanner and run it against the existing production site before coding starts",
          "Add a line to the release checklist reminding everyone to think about security before launch",
        ],
        answer: 1,
        feedback: [
          "Late testing finds design flaws when they are most expensive to fix, and it cannot replace design work.",
          "Correct: design time is when threats are cheapest to address, and tracked mitigations make the work real.",
          "Scanning the existing site says nothing about a feature that has not been built.",
          "A reminder is not an activity and produces no mitigations.",
        ],
        explain: "Threat modelling at design time is the cheapest point to find and remove flaws. Turning mitigations into tickets and tests keeps them from being forgotten.",
      },
      {
        type: "single",
        prompt: "In STRIDE per element, which threats do you consider for a data store such as the notes table?",
        options: [
          "Spoofing and repudiation only, as for people and outside systems",
          "Elevation of privilege only, because stores enforce permissions",
          "Tampering, information disclosure and denial of service (plus repudiation for logs)",
          "None, because data stores are always inside the trust boundary",
        ],
        answer: 2,
        feedback: [
          "Spoofing and repudiation are the categories for external entities.",
          "Elevation of privilege is considered for processes, the code that makes decisions.",
          "Correct: stored data can be altered, exposed or made unavailable (and repudiation applies to stores holding logs).",
          "Being inside a boundary does not make a store immune to threats.",
        ],
        explain: "Data stores face tampering, information disclosure and denial of service, plus repudiation when they hold audit logs.",
      },
      {
        type: "multi",
        prompt: "A search endpoint takes a free-text term and a sort field. Which measures are correct? Select all that apply.",
        options: [
          "Pass the search term to the database as a query parameter",
          "Map the sort field through an allowlist of fixed column fragments",
          "Strip the words SELECT and DROP from the search term before running the query",
          "Limit the search term's length on the server",
        ],
        answers: [0, 1, 3],
        feedback: [
          "Yes: parameters keep the term as data.",
          "Yes: identifiers cannot be parameters, so an allowlist chooses them.",
          "No: keyword stripping is a blocklist that breaks legitimate searches and misses variants.",
          "Yes: size limits are part of good server-side validation.",
        ],
        explain: "Parameterise values, allowlist identifiers and validate size. Blocklists of keywords are unreliable and unnecessary when queries are parameterised.",
      },
      {
        type: "debug",
        language: "javascript",
        prompt: "This function renders a note title in a list. Click the line that creates an XSS risk.",
        code: `function renderTitle(list, note) {
  const item = document.createElement("li");
  item.className = "note-title";
  item.innerHTML = note.title;
  list.append(item);
}`,
        answerLine: 4,
        fix: "  item.textContent = note.title;",
        explain: "innerHTML parses the title as HTML, so markup in a title becomes active content. textContent inserts it as plain text.",
      },
      {
        type: "scenario",
        scenario: "An API accepts JWTs and lets the library pick the verification algorithm from the token header. Tokens live for 30 days and contain the user's email address and home address.",
        prompt: "Which changes best address these weaknesses?",
        options: [
          "Pin the algorithm, shorten token lifetimes, and remove personal data from the payload",
          "Accept the none algorithm for internal clients, and keep 30-day tokens so that users are not inconvenienced",
          "Encode the payload in base64 a second time, and move the token into a query string parameter",
          "Switch to a longer signing key and leave the algorithm selection, lifetime and payload unchanged",
        ],
        answer: 0,
        feedback: [
          "Correct: the server chooses the algorithm, short lifetimes limit leaked tokens, and signed payloads are readable by anyone.",
          "Accepting none removes the signature entirely, and long lifetimes extend the impact of any leak.",
          "Base64 hides nothing, and query strings leak tokens into logs and history.",
          "Key length does not fix algorithm confusion, long lifetimes or exposed personal data.",
        ],
        explain: "RFC 8725 recommends pinning algorithms and validating the issuer and audience. Separately, keep lifetimes short and keep sensitive data out of signed (not encrypted) tokens.",
      },
      {
        type: "code",
        language: "python",
        prompt: "Complete the line so that the CSRF token comparison runs in constant time.",
        code: `ok = hmac.____(sent_token.encode(), session["csrf_token"].encode())`,
        accept: ["compare_digest"],
        explain: "hmac.compare_digest compares in constant time, so response timing does not reveal how much of the token matched.",
      },
      {
        type: "scenario",
        scenario: "An invoices API checks that the request has a valid session, then runs \`SELECT * FROM invoices WHERE id = ?\` with the ID from the URL.",
        prompt: "What is the flaw, and the fix?",
        options: [
          "SQL injection; the query should be rewritten to use a stored procedure in the database instead",
          "Missing CSRF protection; GET requests need a CSRF token so that cross-site pages cannot load invoices",
          "IDOR; any user can read any invoice. Scope the query by the tenant taken from the session",
          "Weak session IDs; make them longer so that attackers cannot guess other users' sessions",
        ],
        answer: 2,
        feedback: [
          "The query is parameterised, so it is not injectable.",
          "Reading data with GET is not a CSRF problem, and tokens do not decide which invoices a user may see.",
          "Correct: any logged-in user can read any invoice by changing the ID. Scope the query by tenant (and owner, where relevant) taken from the session.",
          "Session strength is not the issue; the missing ownership check is.",
        ],
        explain: "Authentication without object-level authorisation is A01 Broken Access Control. Scope every query by owner or tenant from the server-side session.",
      },
      {
        type: "order",
        prompt: "Put these activities for a new feature in lifecycle order.",
        items: [
          "Write security requirements from the ASVS as acceptance criteria",
          "Threat-model the design and record mitigations",
          "Implement the feature with parameterised queries and central authorisation",
          "Run security tests and CI gates, including the authorisation matrix",
          "Release with secure configuration and security logging",
          "Receive and triage vulnerability reports through security.txt",
        ],
        explain: "Requirements come first, then design analysis, implementation, verification, a secure release, and finally ongoing response to reported vulnerabilities (the SSDF's PO, PW and RV practices in sequence).",
      },
      {
        type: "single",
        prompt: "Which control most directly stops a CI build from silently installing a different dependency version than the one tested last week?",
        options: [
          "A committed lockfile with hashes",
          "Reading the release notes before each build",
          "A quarterly dependency audit",
          "Choosing only widely downloaded packages",
        ],
        answer: 0,
        feedback: [
          "Correct: the lockfile fixes exact versions and hashes, and strict installs fail on mismatch.",
          "Reading notes helps decide upgrades but does not stop silent drift.",
          "Audits find known vulnerabilities; they do not pin versions.",
          "Popularity does not control which version is installed.",
        ],
        explain: "Lockfiles with integrity hashes, installed with a strict command, make builds reproducible and changes visible in review.",
      },
      {
        type: "fill",
        prompt: "When an API key is found in a public repository, the first response step is to ____ the key so it stops working.",
        accept: ["revoke", "rotate", "revoke or rotate", "invalidate", "disable", "deactivate"],
        explain: "A leaked key is usable by anyone until it is revoked. Revoke or rotate first, then replace, investigate, clean up and prevent a repeat.",
      },
      {
        type: "multi",
        prompt: "Which configuration choices follow secure defaults? Select all that apply.",
        options: [
          "Debug mode is off unless an environment variable explicitly enables it",
          "CORS reflects whatever Origin the request sends, with credentials allowed",
          "Unexpected errors return a generic message with a reference ID",
          "The app's database account owns the schema and can drop any table",
        ],
        answers: [0, 2],
        feedback: [
          "Yes: a missing setting leaves debug off.",
          "No: reflecting origins with credentials lets any site read authenticated responses.",
          "Yes: details stay in protected logs.",
          "No: least privilege means the app account cannot alter or drop the schema.",
        ],
        explain: "Secure defaults keep risky features off unless enabled, keep error details private and give services only the privileges they need.",
      },
      {
        type: "scenario",
        scenario: "An incident review finds that an attacker tried thousands of passwords against many accounts over two days. The app logged each failure, but nobody noticed until a customer complained.",
        prompt: "Which OWASP Top 10:2025 category best describes the gap, and what fixes it?",
        options: [
          "A05 Injection; parameterise the login query",
          "A02 Security Misconfiguration; enable debug logging",
          "A07 Authentication Failures; make every user change their password each month",
          "A09 Security Logging and Alerting Failures; alert on unusual failure patterns",
        ],
        answer: 3,
        feedback: [
          "Nothing suggests injection; the attempts used the login form as designed.",
          "Debug logging adds noise and risk; the problem was the absence of alerting.",
          "Forced monthly changes lead to weaker, predictable passwords, and the gap described is that nobody was alerted.",
          "Correct: events were logged but never turned into an alert a human acted on.",
        ],
        explain: "Logging without alerting fails A09. Alert on patterns such as many failures across accounts from one source, and make sure alerts reach someone who will act.",
      },
      {
        type: "single",
        prompt: "A dependency has two open vulnerabilities: one rated CVSS 9.8 with an EPSS of 0.001 and no known exploitation, in a function your code never calls; another rated 7.2, listed in the CISA KEV catalogue, in a function your public API uses. Which should you fix first?",
        options: [
          "The 9.8, because CVSS is the main factor and critical bugs always come first",
          "The 7.2, because it is listed as exploited and your public API calls it directly",
          "Neither, because dependency vulnerabilities are the maintainer's responsibility",
          "Both at the same time, or else wait for the next scheduled upgrade window",
        ],
        answer: 1,
        feedback: [
          "CVSS rates severity in general; it ignores exploitation evidence and whether your code is affected.",
          "Correct: active exploitation plus reachability makes it the higher risk for you.",
          "You ship the dependency, so you own the risk in your product.",
          "Deferring a known-exploited, reachable flaw to a schedule leaves users exposed.",
        ],
        explain: "Prioritise by risk: exploitation evidence (KEV, EPSS) and reachability in your code, alongside CVSS severity.",
      },
      {
        type: "short",
        prompt: "Quillnote stores session state server-side and also has an admin export endpoint. Describe the defences you would put in place so that only admins of the same workspace can export, and how you would prove they work.",
        modelAnswer: "Identity comes from the server-side session, not from any client-supplied field. The export route calls the central, deny-by-default policy with the user, the action \"export\" and the workspace, which checks both the admin role and that the workspace matches the user's tenant; the query is also scoped by tenant. Denials return 403 or 404 and are logged as security events, and the export itself is logged as an admin action. To prove it, I would write authorisation-matrix tests for every role (anonymous, viewer, editor, admin, admin of another workspace) asserting exact allow or deny results, plus integration tests that call the endpoint as each user and check both the response and that no data is returned.",
        keyPoints: [
          "Identity and tenant come from the server-side session, not from client input",
          "A central, deny-by-default policy checks role and tenant for this action, and the query is tenant-scoped",
          "Denials and exports are logged as security events",
          "Tests cover every role, including another tenant's admin and anonymous users, asserting denial where expected",
        ],
      },
    ],
  },
};
