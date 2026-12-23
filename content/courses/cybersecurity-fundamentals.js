export default {
  id: "cybersecurity-fundamentals",
  version: 2,
  status: "published",
  track: "Cybersecurity",
  title: "Cybersecurity Fundamentals",
  subtitle: "Think like a defender and protect people, data and systems",
  summary:
    "A practical, defensive introduction to security: risk and threat modelling, identity and passwords, phishing, devices and networks, the OWASP Top 10:2025, encryption concepts, privacy, logging and first-response basics.",
  description: `Most security failures are not exotic. A reused password, a convincing email, an admin page anyone can reach, a laptop that missed its updates, a backup that was never tested, customer data kept "just in case". This course teaches the defensive thinking and everyday practices that prevent those failures, and what to do in the first hour when one happens anyway.

You start with how defenders reason about risk and threats, then work outward: identity and passwords, people and devices, networks, the most common web application weaknesses in the OWASP Top 10:2025, the encryption concepts you need to use correctly, privacy and data protection, and secure operations: logging, backups, incident response and responsible disclosure. The course is an introduction, and each module points you to the specialist courses in this track when you want depth.

Every lesson explains *why* a defence works, corrects a common misconception and gives you something to practise: classifying, matching, ordering, short scenarios and small defensive coding exercises in JavaScript and Python with worked solutions. If you don't code, read each worked solution and explain in your own words what it checks. Each module ends with an assessment, and the course ends with a final assessment and a capstone in which you write a security baseline for a small fictional organisation.

The course is defensive throughout. It explains how attacks work only so that you can recognise, prevent and respond to them. All practical work uses synthetic data provided in the course, code you write yourself, or software on your own machine. Only ever test systems you own or have explicit written permission to test: unauthorised access to computer systems is a criminal offence in many jurisdictions.`,
  school: "cs",
  level: "beginner",
  audience: "Students, developers, small-business staff and anyone who wants a practical, defensive foundation in protecting people, data and systems.",
  updated: "2026-12",
  tags: ["security", "cybersecurity", "risk", "threat modelling", "stride", "authentication", "passwords", "mfa", "phishing", "owasp top 10", "encryption", "privacy", "incident response", "responsible disclosure"],
  skills: [
    "Assess and prioritise risk using assets, threats, vulnerabilities, likelihood and impact",
    "Build a basic threat model with data flows, trust boundaries and STRIDE",
    "Apply modern password, MFA and session practice based on NIST SP 800-63B-4",
    "Recognise, verify and report phishing and social engineering",
    "Explain the OWASP Top 10:2025 and the core defences against injection and broken access control",
    "Choose correctly between encoding, hashing and encryption, and check HTTPS configuration",
    "Apply privacy principles such as data minimisation, purpose limitation and retention limits",
    "Plan logging, backups, first-hour incident response and responsible disclosure",
  ],
  objectives: [
    "Explain the CIA triad and rank risks by likelihood and impact, choosing to reduce, avoid, transfer or accept each one",
    "Threat-model a small system by drawing data flows and trust boundaries and applying STRIDE",
    "Distinguish authentication from authorisation and recommend password, MFA and session controls that follow current NIST guidance",
    "Recognise social engineering patterns and verify unusual requests through an independent channel",
    "Describe device hardening, patching, network segmentation and the cloud shared responsibility model",
    "Identify the OWASP Top 10:2025 categories in realistic scenarios and apply parameterised queries, output encoding and deny-by-default access checks",
    "Select encoding, hashing or encryption for a given purpose and apply privacy-by-design principles to personal data",
    "Plan security logging, tested backups, first-hour incident response and responsible vulnerability disclosure",
  ],
  prerequisites: {
    courses: [],
    knowledge: [
      "Basic familiarity with websites: pages, forms, logging in and URLs",
      "Basic JavaScript and Python (functions, conditions, loops, lists and dictionaries) for the six coding exercises; you can follow the lessons and the capstone without it",
    ],
  },
  resources: [
    { title: "NIST Cybersecurity Framework (CSF 2.0)", url: "https://www.nist.gov/cyberframework", note: "NIST's framework for organising security work around six functions: Govern, Identify, Protect, Detect, Respond and Recover" },
    { title: "OWASP Top 10:2025", url: "https://owasp.org/Top10/2025/", note: "The current edition of OWASP's awareness list of the most critical web application security risks" },
    { title: "NIST SP 800-63B-4: Authentication and Authenticator Management", url: "https://pages.nist.gov/800-63-4/sp800-63b.html", note: "Readable edition of NIST's digital identity guidance on passwords, MFA and authenticators" },
    { title: "OWASP Cheat Sheet Series", url: "https://cheatsheetseries.owasp.org/", note: "Concise, practical guidance on specific defences, from password storage to logging" },
    { title: "Web security (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/Security", note: "MDN's explanations of browser security concepts and features" },
    { title: "UK NCSC: Incident management", url: "https://www.ncsc.gov.uk/collection/incident-management", note: "The UK National Cyber Security Centre's guidance on preparing for and handling incidents" },
    { title: "NIST Privacy Framework", url: "https://www.nist.gov/privacy-framework", note: "NIST's voluntary framework for managing privacy risk" },
  ],
  glossary: [
    { term: "Asset", definition: "Anything of value that needs protecting: data, systems, money, reputation or people's safety." },
    { term: "Threat", definition: "Something that could cause harm to an asset, such as a criminal, a mistake or a power cut." },
    { term: "Vulnerability", definition: "A weakness that a threat could exploit, such as missing input validation or an unpatched library." },
    { term: "Risk", definition: "The combination of how likely a harmful event is and how bad its impact would be." },
    { term: "CIA triad", definition: "The three core security goals: confidentiality, integrity and availability." },
    { term: "Threat model", definition: "A structured description of a system, what could go wrong with it, and what you will do about it." },
    { term: "STRIDE", definition: "A mnemonic for threat categories: spoofing, tampering, repudiation, information disclosure, denial of service and elevation of privilege." },
    { term: "Trust boundary", definition: "A point in a system where data or control passes between parts with different levels of trust." },
    { term: "Defence in depth", definition: "Using several independent layers of protection so that one failure does not lead to a breach." },
    { term: "Least privilege", definition: "Giving each person, service or process only the access it needs for its task, and no more." },
    { term: "Zero trust", definition: "A security model that grants no implicit trust based on network location and checks identity, device and context for every access request." },
    { term: "Authentication", definition: "Verifying who someone or something is." },
    { term: "Authorisation", definition: "Deciding what an authenticated identity is allowed to do." },
    { term: "Multi-factor authentication (MFA)", definition: "Login that requires two or more different kinds of evidence, such as a password plus a security key." },
    { term: "Passkey", definition: "A phishing-resistant credential based on the FIDO2/WebAuthn standards, bound to one website and unlocked on the user's device." },
    { term: "Password manager", definition: "Software that generates, stores and fills a unique strong password for every site." },
    { term: "Phishing", definition: "A deceptive message that tries to trick someone into revealing information, paying money or running malicious software." },
    { term: "Patch", definition: "An update that fixes a flaw in software; patch management is the process of applying patches promptly and safely." },
    { term: "Network segmentation", definition: "Dividing a network into separate zones so that a compromise in one zone cannot freely reach the others." },
    { term: "Shared responsibility model", definition: "The division of security duties between a cloud provider and its customer, which depends on the type of service." },
    { term: "Injection", definition: "A flaw where untrusted input is interpreted as code or commands, such as SQL injection." },
    { term: "Cross-site scripting (XSS)", definition: "A flaw where untrusted input is rendered into a page as active content that the browser runs." },
    { term: "Hash function", definition: "A one-way function that turns any input into a fixed-size digest; the same input always gives the same digest." },
    { term: "Encryption", definition: "Transforming data with a key so that only someone with the right key can read it." },
    { term: "Encoding", definition: "Representing data in another format, such as Base64, for transport or storage. It provides no secrecy." },
    { term: "Certificate", definition: "A signed document that binds a public key to an identity, such as a domain name." },
    { term: "Personal data", definition: "Any information relating to an identified or identifiable living person." },
    { term: "Data minimisation", definition: "Collecting and keeping only the personal data that is necessary for a stated purpose." },
    { term: "Secret", definition: "A credential used by software, such as an API key, database password or signing key." },
    { term: "Incident", definition: "An event that actually or potentially harms the confidentiality, integrity or availability of systems or data." },
    { term: "Responsible disclosure", definition: "Reporting a vulnerability privately to the organisation that can fix it, through its published channel, and giving it time to fix the issue before details are published." },
  ],
  modules: [
    {
      id: "security-thinking",
      title: "Thinking like a defender",
      summary: "The goals of security, how to reason about risk, how to threat-model a system, and the design principles that limit damage when something fails.",
      lessons: [
        {
          id: "cia-and-risk",
          title: "Security goals: the CIA triad and risk",
          objectives: [
            "Explain confidentiality, integrity and availability with concrete examples",
            "Distinguish assets, threats, vulnerabilities and risk",
            "Prioritise problems by likelihood and impact and choose a risk response",
          ],
          body: `Security is the practice of protecting things that matter from harm. That sounds vague until you ask two questions: *what* are we protecting, and *what kind of harm* are we worried about? Security professionals answer the second question with three goals, usually called the **CIA triad**.

## The three goals

- **Confidentiality:** only the right people can read the data. A leaked customer list is a confidentiality failure.
- **Integrity:** data and systems are accurate and haven't been changed without permission. Someone editing the price of an order before it is paid is an integrity failure.
- **Availability:** the system works when people need it. A shop that is offline on its busiest day, whether because of an attack or an expired domain name, has an availability failure.

The goals sometimes pull against each other. Encrypting a backup protects confidentiality, but if you lose the key, you have destroyed availability. Good security decisions balance all three instead of maximising one.

## Assets, threats, vulnerabilities and risk

Four words come up constantly, and mixing them up causes muddled thinking.

| Term | Meaning | Example for an online bakery |
|---|---|---|
| **Asset** | Something of value | Customer addresses and order history |
| **Threat** | Something that could cause harm | A criminal looking for personal data to resell |
| **Vulnerability** | A weakness the threat could use | The admin page has no login, just an unlisted URL |
| **Risk** | How likely the harm is, combined with how bad it would be | High: easy to find, and serious for customers |

A threat on its own is not something you can fix. Criminals exist whether or not you build anything. What you *can* change is the vulnerabilities, and how much damage results if one is exploited.

:::warning Misconception: "Is it secure, yes or no?"
No real system is perfectly secure, and treating security as a yes-or-no label leads to two bad outcomes: false confidence ("we use HTTPS, so we're secure") or paralysis ("nothing is ever secure, so why bother?"). The useful question is: *which risks matter most, and what reduces them enough for this situation?*
:::

## Ranking risks

:::example Worked example (fictional): the bakery's three problems
The bakery's developer lists three problems and gives each a rough rating for likelihood and impact.

1. **The admin page is protected only by an unlisted URL.** URLs leak through browser history, shared screenshots and server logs, so likelihood is high. Impact is high too: the page shows every customer's address. **Priority: fix first.**
2. **The server is missing last month's operating system updates.** Likelihood depends on whether any missing fix addresses a flaw that is being actively exploited, but unpatched software is a common way in. Impact could be complete takeover. **Priority: high; schedule patching now.**
3. **Someone could flood the site with traffic.** Possible, but a small bakery is an unlikely target and the impact is a few hours offline. **Priority: monitor and use the hosting provider's protections.**
:::

Notice what drove the ranking: not how frightening each problem sounds, but how easy it is to exploit and how much harm it would do. "Likelihood times impact" does not need precise numbers. A simple low, medium and high scale is enough to decide what to do first, and a **risk register** (a table of risks with their ratings, owners and chosen responses) keeps the decisions visible. NIST's guide to risk assessment, SP 800-30, describes the same reasoning in more formal terms.

## Responding to a risk

Once you have judged a risk, there are four broad responses:

- **Reduce it:** add a control, such as a real login for the admin page.
- **Avoid it:** stop doing the risky thing, such as not storing card numbers at all and letting a payment provider handle them.
- **Transfer it:** share it with someone better placed, such as an insurer or a specialist provider.
- **Accept it:** consciously decide the remaining risk is tolerable, name who accepted it, and write that decision down.

Avoidance is underrated. Data you never collect can't leak. Before asking "how do we protect this?", ask "do we need it at all?" You will meet the same idea again in the privacy module as **data minimisation**.

Whatever you choose, some risk always remains after controls are in place. That leftover is called **residual risk**, and it is the part someone must consciously accept.

## Writing it down: a small risk register

Here are two of the bakery's risks as register rows:

| Risk | Likelihood | Impact | Rating | Owner | Response |
|---|---|---|---|---|---|
| Customer addresses exposed through the admin page | High | High | High | Developer | Reduce: add a login with MFA |
| Site offline because of a traffic flood | Low | Medium | Low | Bakery owner | Accept: rely on the hosting provider's protections and review yearly |

There is no single rule for combining the two ratings. Choose one, write it down and use it for every row. Here, two highs or a high and a medium give high, two mediums give medium, and a low with a medium gives low.

Try the third row yourself, for the missing operating system updates, before reading on. A reasonable answer is likelihood medium (high if a missing fix is being actively exploited), impact high, rating high, owner developer, response "reduce: patch now and turn on automatic updates".

You can rate assets too, by asking how bad it would be to lose each goal. For the bakery's customer addresses: confidentiality high, integrity medium, availability medium. The capstone asks you for both a register and an asset list rated this way.`,
          keyTerms: [
            { term: "Confidentiality", definition: "Only authorised people can read the information." },
            { term: "Integrity", definition: "Information and systems are accurate and unchanged except by authorised actions." },
            { term: "Availability", definition: "Systems and data are usable when they are needed." },
            { term: "Residual risk", definition: "The risk that remains after controls are applied, which someone must consciously accept." },
          ],
          exercise: {
            type: "classify",
            title: "Which goal was harmed?",
            prompt: "Each incident below mainly harms one part of the CIA triad. Sort them into confidentiality, integrity or availability.",
            categories: ["Confidentiality", "Integrity", "Availability"],
            items: [
              { text: "A misconfigured storage bucket lets anyone download customer invoices", category: "Confidentiality" },
              { text: "An employee emails a spreadsheet of salaries to the wrong person", category: "Confidentiality" },
              { text: "A bug lets users change the price field of an order before paying", category: "Integrity" },
              { text: "Someone edits a published news article to add false quotes", category: "Integrity" },
              { text: "The company's domain name expires and the website stops loading", category: "Availability" },
              { text: "Ransomware encrypts the file server and nobody can open their documents", category: "Availability" },
            ],
            explain:
              "Ask what the harm is: unwanted reading (confidentiality), unwanted changing (integrity), or being unable to use the system (availability). Ransomware is mainly an availability attack, although many ransomware groups also copy data first, which harms confidentiality too.",
          },
          check: [
            {
              type: "single",
              prompt: "A web form does not check the length of a comment field, and a criminal group is known to target sites like yours. In this situation, what is the vulnerability?",
              options: [
                "The missing length check on the comment field",
                "The criminal group that targets sites like this one",
                "The customer records stored in the site's database",
                "The chance that the site is attacked this year",
              ],
              answer: 0,
              feedback: [
                "Correct: a vulnerability is a weakness that could be exploited, and the missing check is that weakness.",
                "The criminal group is the threat: the source of potential harm.",
                "The customer records are an asset: the thing of value you are protecting.",
                "That describes likelihood, which is one half of risk.",
              ],
              explain: "Assets are what you protect, threats are what could harm them, vulnerabilities are the weaknesses threats exploit, and risk combines likelihood and impact.",
            },
            {
              type: "scenario",
              scenario: "A small charity stores donors' dates of birth \"in case it's useful one day\". It has never used them for anything.",
              prompt: "Which response to this risk is most effective?",
              options: [
                "Reduce it: keep collecting, but encrypt the date-of-birth column first",
                "Avoid it: stop collecting dates of birth and delete the stored ones",
                "Accept it: the charity is small, so donors face little impact",
                "Transfer it: buy insurance that covers a donor data breach",
              ],
              answer: 1,
              feedback: [
                "Encryption reduces the risk but still leaves data the charity has no use for, and keys can be mishandled.",
                "Correct: data the charity doesn't hold can't leak, and it has no purpose for it.",
                "Being small doesn't make the impact on donors smaller, and acceptance should be a deliberate choice, not a default.",
                "Insurance transfers some financial cost but does nothing for the donors whose data leaks.",
              ],
              explain: "When an asset has no purpose, avoiding the risk entirely by not collecting it is usually the strongest and cheapest option.",
            },
          ],
          takeaways: [
            "Security protects confidentiality, integrity and availability, and decisions should balance all three.",
            "Assets are what you protect, threats could cause harm, vulnerabilities are the weaknesses, and risk combines likelihood and impact.",
            "Prioritise by risk, then reduce, avoid, transfer or consciously accept it; not collecting data avoids risk entirely.",
          ],
          resources: [
            { title: "NIST SP 800-30 Rev. 1: Guide for Conducting Risk Assessments", url: "https://csrc.nist.gov/pubs/sp/800/30/r1/final", note: "NIST's guidance on assessing likelihood and impact in a structured way" },
          ],
        },
        {
          id: "threat-modelling-stride",
          title: "Threat modelling with STRIDE",
          objectives: [
            "Describe a system as a simple data flow with trust boundaries",
            "Use the STRIDE categories to find threats systematically",
            "Turn threats into concrete, prioritised mitigations",
          ],
          body: `**Threat modelling** means thinking through what could go wrong with a system *before* an attacker does it for you. It is most valuable during design, when fixing a flaw costs a sentence in a document rather than a rewrite. A widely used framing asks four questions:

1. **What are we working on?**
2. **What can go wrong?**
3. **What are we going to do about it?**
4. **Did we do a good enough job?**

## Step 1: draw the system

You don't need special software. A box-and-arrow sketch called a **data flow diagram** is enough. Show:

- **External entities:** people or systems outside your control, such as users or a payment provider.
- **Processes:** your code that handles data, such as a web server.
- **Data stores:** databases, files and caches.
- **Data flows:** arrows showing what data moves where.
- **Trust boundaries:** lines where data crosses from less trusted to more trusted territory, such as from a user's browser to your server.

Trust boundaries are where most threats live. Anything arriving from across a boundary, including form fields, headers, cookies, uploaded files and webhook calls, may have been crafted by someone who wants to cause harm.

## Step 2: find threats with STRIDE

STRIDE, a mnemonic originally developed at Microsoft, gives you six categories to check against each part of the diagram. Each one is the opposite of a security property you want.

| Threat | What it means | Property violated |
|---|---|---|
| **S**poofing | Pretending to be someone or something else | Authentication |
| **T**ampering | Changing data or code without permission | Integrity |
| **R**epudiation | Denying you did something, with no way to prove otherwise | Non-repudiation (accountability) |
| **I**nformation disclosure | Exposing data to people who shouldn't see it | Confidentiality |
| **D**enial of service | Making the system unavailable | Availability |
| **E**levation of privilege | Gaining abilities you shouldn't have | Authorisation |

STRIDE isn't a checklist to complete once. It is a set of prompts that stops you from only thinking about the one attack you heard about recently.

:::example Worked example (fictional): a password reset feature
**What are we working on?** A user enters their email address. The server creates a reset link containing a token, stores the token and emails the link. The user clicks the link and sets a new password. There is a trust boundary between the browser and the server, and another between the server and the email provider. In this sketch, square brackets are external entities, round brackets are processes and double square brackets are data stores:

\`\`\`text
[Customer's browser]
   |  email address; later,
   |  token and new password
===|== trust boundary 1 =======
   v
(Web server) --token--> [[Database]]
   |
   |  reset link
===|== trust boundary 2 =======
   v
[Email provider]
   |  reset link
   v
[Customer's mailbox]
\`\`\`

**What can go wrong?** Walking through STRIDE:

- **Spoofing:** reset links never expire, so anyone who finds an old one in an archived email can take over the account.
- **Tampering:** the token is just the user's ID, so changing \`?user=41\` to \`?user=42\` resets someone else's password.
- **Repudiation:** a user claims they never changed their password, and there is no log to check.
- **Information disclosure:** the form says "No account with that email", which tells anyone which addresses are registered.
- **Denial of service:** a script requests thousands of resets and floods a user's inbox.
- **Elevation of privilege:** the reset page also accepts a \`role\` field from the request, so an ordinary user can make themselves an administrator.

**What are we going to do about it?** Use a long random token instead of a predictable ID; make it single-use and short-lived; accept only the token and the new password from the request; show the same message whether or not the account exists; rate-limit requests; log resets and email the user when the password changes.

**Did we do a good enough job?** Review the list with someone who didn't design the feature, and turn each mitigation into a test or a review item.
:::

## Try it yourself

Sketch a contact form that emails the shop and saves a copy of each message. Mark the external entities, the process, the data store and two trust boundaries, then name one STRIDE threat at each boundary. Finish your sketch before you read the answer below.

:::note One possible answer
**External entities:** the visitor's browser and the email provider. **Process:** the web server. **Data store:** the saved messages. **Boundary 1** is between the browser and the web server: a script submits thousands of messages (denial of service), so limit the rate. **Boundary 2** is between the web server and the email provider: messages sent without encryption could be read on the way (information disclosure), so connect over TLS.
:::

:::warning Misconception: "Threat modelling is a big document for security experts"
A useful threat model can take twenty minutes at a whiteboard. The people who built the feature usually know its weak points best; they just need a structured way to look. Small, frequent threat models that are kept up to date beat one large document that nobody reads again.
:::

## Prioritising what you find

You will usually find more threats than you can fix at once. Rank them with the risk thinking from the previous lesson: how easy is the threat to carry out, and how bad is the impact? The predictable token above is both easy and severe, so it comes first. The inbox flooding is annoying but lower impact, so it can follow. Record each threat, its rating and its mitigation in one list so nothing is quietly forgotten.

Free tools such as OWASP Threat Dragon let you draw diagrams and attach threats to them, but a whiteboard photo and a shared document work too. If you go on to build software, the [Secure Software Development](#/course/secure-software-development) course applies STRIDE to each element of a diagram in much more depth.`,
          keyTerms: [
            { term: "Data flow diagram", definition: "A sketch of external entities, processes, data stores and the data flowing between them." },
            { term: "Trust boundary", definition: "A line in a system where data passes between areas with different levels of trust, such as browser to server." },
            { term: "Mitigation", definition: "A control that reduces the likelihood or impact of a threat." },
          ],
          exercise: {
            type: "match",
            title: "Match each threat to STRIDE",
            prompt: "Match each example to the STRIDE category it belongs to.",
            pairs: [
              ["An email that appears to come from the CEO but was sent by an outsider", "Spoofing"],
              ["A user edits a hidden form field to change the order total", "Tampering"],
              ["An admin deletes records, and there is no log showing who did it", "Repudiation"],
              ["An error page shows a database connection string", "Information disclosure"],
              ["A script submits the sign-up form millions of times until the server stops responding", "Denial of service"],
              ["A regular user reaches an admin-only function by guessing its URL", "Elevation of privilege"],
            ],
            explain:
              "Each STRIDE category is the opposite of a property you want: authentication, integrity, accountability, confidentiality, availability and authorisation. Asking which property is broken tells you the category: a forged sender breaks authentication, an edited total breaks integrity, missing logs break accountability, a leaked connection string breaks confidentiality, flooding breaks availability, and reaching admin functions breaks authorisation.",
          },
          check: [
            {
              type: "single",
              prompt: "Where in a data flow diagram should you look hardest for threats?",
              options: [
                "Inside one trusted process that has no inputs",
                "Where data crosses a trust boundary",
                "Only at the database, where the data finally rests",
                "Only at the login page, where users enter passwords",
              ],
              answer: 1,
              feedback: [
                "Threats inside trusted code exist, but untrusted input first arrives at a boundary.",
                "Correct: data crossing a trust boundary may have been crafted by someone with bad intentions.",
                "The database matters, but threats often start much earlier, where input arrives.",
                "The login page is one boundary among many, including uploads, APIs, webhooks and admin tools.",
              ],
              explain: "Trust boundaries are where untrusted data enters more trusted parts of the system, so most threats are found there.",
            },
            {
              type: "scenario",
              scenario: "In a team's threat model, a reset link contains `?user=42`, and the server resets the password for whichever user ID appears in the link.",
              prompt: "Which mitigation addresses this threat most directly?",
              options: [
                "Send the user ID in a POST body instead of the link's query string",
                "Add a CAPTCHA to the reset form so that scripts cannot submit it",
                "Use a long, random, single-use token that expires quickly",
                "Add a warning to the terms of service forbidding link editing",
              ],
              answer: 2,
              feedback: [
                "Moving the value into the request body doesn't stop anyone from changing it.",
                "A CAPTCHA slows automated requests but doesn't stop someone changing one ID by hand.",
                "Correct: an unguessable, expiring token means only the mailbox owner can use the link.",
                "Policy text doesn't stop a technical attack.",
              ],
              explain: "The flaw is a predictable value that anyone can change. A random, single-use, expiring token removes the ability to guess or reuse it.",
            },
          ],
          takeaways: [
            "Threat modelling asks: what are we working on, what can go wrong, what will we do about it, and did we do a good job?",
            "Draw data flows and trust boundaries; most threats appear where untrusted data crosses a boundary.",
            "STRIDE (spoofing, tampering, repudiation, information disclosure, denial of service, elevation of privilege) helps you look systematically.",
          ],
          resources: [
            { title: "Threat Modeling Cheat Sheet (OWASP)", url: "https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html", note: "A practical overview of threat modelling methods" },
            { title: "OWASP Threat Dragon", url: "https://owasp.org/www-project-threat-dragon/", note: "A free tool for drawing data flow diagrams and recording threats" },
          ],
        },
        {
          id: "defence-in-depth",
          title: "Defence in depth, least privilege and zero trust",
          objectives: [
            "Explain why independent layers of protection beat a single strong control",
            "Apply least privilege to people, services and database accounts",
            "Describe secure defaults, failing closed and the idea behind zero trust",
          ],
          body: `Every control fails sometimes. Passwords get phished, software has bugs, and people misconfigure servers on a Friday afternoon. Good security design accepts this and asks a different question: *when this control fails, what stops the damage?*

## Defence in depth

**Defence in depth** means using several independent layers of protection, so that one failure does not become a breach. For a web application, layers might include:

1. **Network:** only the web server is reachable from the internet; the database is not.
2. **Application:** input is validated, queries are parameterised and output is encoded.
3. **Identity:** staff use multi-factor authentication, and accounts are reviewed regularly.
4. **Data:** sensitive fields are encrypted, and backups are kept separately.
5. **Detection:** unusual activity is logged and someone is alerted.

The layers must be *independent*. Two controls that fail for the same reason are really one control. If your firewall and your admin login both trust "any request from the office network", a single compromised office laptop defeats both.

:::warning Misconception: "We're behind a firewall, so we're safe"
A perimeter is one layer, not a strategy. Attackers get inside through phishing, stolen credentials, vulnerable software and trusted partners. Systems built on the idea that "everything inside is trusted" tend to fall all at once. Treat internal services as though someone hostile could reach them, and require authentication between them too.
:::

## Zero trust in one paragraph

That last point is the heart of **zero trust**, described in NIST SP 800-207. Zero trust does not mean "trust nobody"; it means **no implicit trust from network location**. Being on the office Wi-Fi or the company VPN is not, by itself, a reason to grant access. Each request is checked on its own merits: who is asking, from what device, in what state, for which resource. Access is granted per session and kept as narrow as possible. You do not need special products to start thinking this way: strong authentication everywhere, least privilege and logging already move you towards it.

## Least privilege

**Least privilege** means giving each person, service or process only the access it needs, and nothing more. When something is compromised, least privilege limits what the attacker inherits.

Consider a reporting dashboard that reads sales figures. If it connects to the database as an administrator, a flaw in the dashboard gives an attacker the power to delete every table. If it connects with a read-only account limited to the tables it needs, the same flaw exposes far less:

\`\`\`sql
-- A dedicated account for the reporting dashboard
CREATE ROLE reporting_app LOGIN;

-- It may read orders and products, and nothing else
GRANT SELECT ON orders, products TO reporting_app;
\`\`\`

The same idea applies everywhere: a support agent can view orders but can't change refund limits; temporary admin access expires; accounts of people who leave are disabled promptly; an API key for reading analytics can't make payments.

## Secure defaults and failing closed

- **Secure by default:** the safest setting is the one you get without doing anything. New accounts start with no admin rights, new storage is private, and debugging output is off in production.
- **Fail closed:** when something goes wrong, deny access rather than allow it.

:::example Worked example (fictional): an access check that fails open
A team's file-sharing tool decides who may delete files like this:

\`\`\`javascript
function canDelete(user) {
  try {
    return permissions.lookup(user.id).includes("delete");
  } catch (err) {
    return true; // BUG: if the lookup fails, everyone may delete
  }
}
\`\`\`

During a database outage, \`permissions.lookup\` throws, and every user suddenly has delete rights. The fix is to \`return false\` in the \`catch\` block and log the error so someone notices. A small choice decides whether an outage becomes a breach.
:::

## Putting it together

Layers mean one failure isn't fatal. Least privilege means a compromised layer gives an attacker little. Secure defaults mean the layers are actually switched on, and zero trust stops the network itself from being treated as proof of identity. When you review a design, ask of each component: *if this were compromised tomorrow, what could the attacker reach, and what would notice?*`,
          keyTerms: [
            { term: "Defence in depth", definition: "Several independent layers of protection, so one failure does not lead to a breach." },
            { term: "Least privilege", definition: "Granting only the access needed for a task, for only as long as it is needed." },
            { term: "Fail closed", definition: "Denying access when a security check cannot be completed." },
            { term: "Zero trust", definition: "Granting no implicit trust from network location and checking every access request." },
          ],
          exercise: {
            type: "reflect",
            title: "Layer the defences",
            prompt: `A small company runs an internal web tool that staff use to look up customer orders. Today it has one control: it is only reachable from the office network. There is no login, the tool connects to the database as an administrator, and nothing is logged.

Describe at least four independent layers you would add, and for each one, say what failure it protects against. Then name one place where you would apply least privilege, and explain how a zero-trust mindset changes the role of the office network.`,
            guidance: `A strong answer adds at least four layers that do not share a single point of failure, and links each to the failure it covers:

- **Authentication with MFA**, so that being on the office network is not enough on its own. Protects against a stolen or infected office laptop, or a visitor plugging into the network.
- **Authorisation**, for example most staff can view orders but only a few can edit them. Protects against a curious or compromised ordinary account doing damage.
- **A least-privilege database account** that can only read and update the tables the tool needs, instead of the admin account. Protects against a bug in the tool being used to drop or read every table.
- **Logging and alerting** of who looked up which customer, with an alert for unusual volumes. Protects against misuse going unnoticed.
- **Network controls** kept in place, and the database not reachable directly from staff machines.

On zero trust, a strong answer says the office network becomes one signal among many rather than proof of identity: each request must still pass the login and permission checks.

Example of a strong answer: "I would keep the office-only rule but add SSO with MFA so a stolen laptop on the network still cannot get in. I would add roles so support staff can only view. The tool would connect with an account that has SELECT and UPDATE on the orders table only, so a flaw cannot delete data. Every lookup would be logged with the user's name and alerts would fire above 200 lookups an hour. Under zero trust, being in the office no longer counts as being trusted."`,
          },
          check: [
            {
              type: "debug",
              language: "javascript",
              prompt: "This access check should deny access whenever the permission lookup fails. Click the line that makes it fail open.",
              code: `function canViewReport(user) {
  try {
    const perms = permissionService.get(user.id);
    return perms.includes("reports:view");
  } catch (err) {
    log.error("permission lookup failed", err);
    return true;
  }
}`,
              answerLine: 7,
              fix: "    return false;",
              explain: "When the lookup throws, the function returns true and grants access. Failing closed means returning false, while the log makes sure the failure is noticed.",
            },
            {
              type: "multi",
              prompt: "Which of these are examples of least privilege? Select all that apply.",
              options: [
                "A backup job's account can read the database but cannot drop tables",
                "Contractors share one team login so their access is simple to remove",
                "All developers keep standing production admin rights to avoid delays",
                "An analytics key can read reports but cannot issue refunds",
              ],
              answers: [0, 3],
              feedback: [
                "Yes: the backup job only needs to read.",
                "No: a shared login hides who did what and usually grants everyone the widest access any of them needs. Give each contractor their own account that expires with the contract.",
                "No: broad standing admin access is the opposite of least privilege. Grant elevated access when it is needed, and record it.",
                "Yes: the key's abilities match its purpose.",
              ],
              explain: "Least privilege limits access by scope and by time, so a compromised account or key can do as little harm as possible.",
            },
          ],
          takeaways: [
            "Assume each control can fail, and add independent layers so one failure is not a breach.",
            "Least privilege limits what an attacker inherits when an account, service or key is compromised.",
            "Make the safe option the default, fail closed, and do not treat network location as proof of trust.",
          ],
          resources: [
            { title: "NIST SP 800-207: Zero Trust Architecture", url: "https://csrc.nist.gov/pubs/sp/800/207/final", note: "NIST's description of zero trust principles and architectures" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A team lists three issues: (1) the public file upload accepts any file type and stores files where the web server will run them; (2) the marketing site's footer shows an outdated copyright year; (3) a rarely used internal report is slow on Mondays.",
            prompt: "Which issue should the team treat as the highest risk?",
            options: [
              "The slow report, because it affects staff every single week",
              "The copyright year, because every customer can see it",
              "The upload, as it is easy to abuse and could hand over the server",
              "All three equally, because every issue counts as a security issue",
            ],
            answer: 2,
            feedback: [
              "That's a performance annoyance with little impact on confidentiality, integrity or availability.",
              "Cosmetic issues have no meaningful security impact.",
              "Correct: high likelihood and severe impact make it the top priority.",
              "Treating everything equally means the most dangerous problem waits in the queue.",
            ],
            explain: "Risk combines likelihood and impact. An upload that lets anyone run code on the server is both likely to be found and severe.",
          },
          {
            type: "single",
            prompt: "An attacker changes the amount in a bank transfer while it is in transit. Which security goal is violated?",
            options: ["Confidentiality", "Integrity", "Availability", "Non-repudiation"],
            answer: 1,
            feedback: [
              "Confidentiality would be violated if someone read the transfer details. Here the data was changed.",
              "Correct: the data was changed without permission.",
              "The transfer still went through, so availability was not the problem.",
              "Repudiation concerns denying an action. Here the problem is unauthorised modification.",
            ],
            explain: "Unauthorised changes to data violate integrity.",
          },
          {
            type: "fill",
            prompt: "In STRIDE, the threat category that violates authorisation by letting someone gain abilities they should not have is called elevation of ____.",
            accept: ["privilege", "privileges"],
            explain: "Elevation of privilege means gaining permissions beyond those you were granted, such as a normal user reaching admin functions.",
          },
          {
            type: "order",
            prompt: "Put the four threat modelling questions in the order you would work through them.",
            items: [
              "What are we working on?",
              "What can go wrong?",
              "What are we going to do about it?",
              "Did we do a good enough job?",
            ],
            explain: "You describe the system first, then find threats, then plan mitigations, and finally check whether the analysis and fixes were good enough.",
          },
          {
            type: "multi",
            prompt: "A company's only protection for its admin panel is that it can be reached only from the office network. Which additions follow defence in depth and zero trust? Select all that apply.",
            options: [
              "Require MFA for every admin login",
              "Move the panel to an unusual, hard-to-guess URL",
              "Give the panel's database account only the permissions it needs",
              "Make the office Wi-Fi password longer and keep relying on the network alone",
            ],
            answers: [0, 2],
            feedback: [
              "Yes: an independent identity layer still protects the panel if the network is breached.",
              "No: an obscure URL leaks through history and logs, and anyone who finds it still faces no check. Secrecy is not a layer of access control.",
              "Yes: least privilege limits the damage if the panel itself is compromised.",
              "No: strengthening one layer still leaves a single point of failure, and treats network location as proof of trust.",
            ],
            explain: "Defence in depth adds independent layers, such as identity checks and limited privileges, rather than strengthening one control or relying on secrecy.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "This function decides whether a user may download an invoice. Click the line that makes it fail open.",
            code: `function canDownload(user, invoice) {
  if (!user) return false;
  const owner = lookupOwner(invoice.id);
  if (owner === undefined) return true;
  return owner === user.id;
}`,
            answerLine: 4,
            fix: "  if (owner === undefined) return false;",
            explain: "If the owner can't be determined, the safe answer is to deny access. Returning true lets anyone download invoices whose owner lookup fails.",
          },
          {
            type: "short",
            prompt: "Explain in two or three sentences why \"we use a firewall\" is not a complete security strategy.",
            modelAnswer:
              "A firewall is one layer, and attackers routinely get past perimeters through phishing, stolen credentials, vulnerable software or trusted partners. Once they are inside, a system that trusts everything on the internal network has no further protection. Defence in depth and zero trust add independent checks, such as authentication on every request, least privilege and monitoring, so one failure does not become a breach.",
            keyPoints: [
              "A perimeter is only one layer and can be bypassed",
              "Attackers get in through phishing, stolen credentials or vulnerable software",
              "Independent layers such as authentication, least privilege and monitoring limit the damage",
            ],
          },
        ],
      },
    },
    {
      id: "identity-and-people",
      title: "Identity, access and passwords",
      summary: "Proving who someone is, deciding what they may do, choosing and managing passwords well, and adding phishing-resistant MFA and safe sessions.",
      lessons: [
        {
          id: "authentication-vs-authorisation",
          title: "Authentication and authorisation",
          objectives: [
            "Distinguish authentication from authorisation",
            "Name the three kinds of authentication factor",
            "Explain why every request needs an authorisation check on the server",
          ],
          body: `Two words that sound alike cause a large share of real security bugs. **Authentication** answers *"who are you?"* **Authorisation** answers *"what are you allowed to do?"* A system can get the first one exactly right and still be wide open because it forgot the second.

## Authentication: proving identity

To authenticate, a person or system presents evidence. The evidence comes in three kinds, called **factors**:

- **Something you know:** a password or PIN.
- **Something you have:** a phone, a hardware security key, or a device holding a passkey.
- **Something you are:** a fingerprint or face, usually used to unlock a device rather than sent to a website.

Machines authenticate too. A service calling an API might present an API key, a signed token or a client certificate. The question is the same: *is this really who it claims to be?*

## Authorisation: deciding what is allowed

Once the system knows who you are, it decides what you may do. Common models include:

- **Role-based access control (RBAC):** permissions belong to roles such as "viewer", "editor" or "admin", and users are given roles.
- **Ownership rules:** you may edit a document because you created it.
- **Attribute-based rules:** you may approve expenses under a limit, for your own department, while you are employed.

Real systems often combine these. What matters is that the rules are written down, applied consistently, and default to *deny*.

## A useful signal from HTTP

HTTP status codes reflect the difference, despite a confusing name. **401 Unauthorized** really means *unauthenticated*: "I don't know who you are; please log in." **403 Forbidden** means *unauthorised*: "I know who you are, and you're not allowed to do this."

:::warning Misconception: "If they're logged in, they're allowed"
Being logged in proves identity, not permission. A very common flaw is an endpoint that checks *that* a user is logged in but not *which* user owns the data being requested. This is often called an **insecure direct object reference (IDOR)**, and it falls under **A01 Broken Access Control** in the OWASP Top 10:2025.
:::

:::example Worked example (fictional): an online shop's order page
Customers view their orders at \`/api/orders/1043\`. The first version of the handler, in an Express-style JavaScript server, looks like this:

\`\`\`javascript
app.get("/api/orders/:id", requireLogin, async (req, res) => {
  const order = await db.orders.findById(req.params.id);
  res.json(order);
});
\`\`\`

\`requireLogin\` handles authentication, so anonymous visitors are rejected. But any logged-in customer can change \`1043\` to \`1044\` and read a stranger's name, address and purchases. Authentication works; authorisation is missing.

The fix is an explicit ownership check on the server, for every request:

\`\`\`javascript
app.get("/api/orders/:id", requireLogin, async (req, res) => {
  const order = await db.orders.findById(req.params.id);
  if (!order || order.customerId !== req.user.id) {
    return res.status(404).end(); // don't reveal whether the order exists
  }
  res.json(order);
});
\`\`\`

Returning 404 rather than 403 is a deliberate choice: it avoids confirming that order 1044 exists. Either code is acceptable as long as the data is not returned.
:::

## Why the server must decide

Hiding a button in the user interface is not authorisation. Anyone can send requests directly with browser developer tools or a command-line client, skipping your interface entirely. Front-end checks improve the experience by not showing options people can't use, but **only checks on the server enforce anything**.

A reliable pattern is to centralise authorisation in one function or middleware that every handler calls, rather than repeating ad-hoc checks. Then you can test it thoroughly, and a reviewer can see at a glance which routes are protected. You will write one of these checks yourself in the web module.

## Identity for organisations

In a workplace, the same ideas apply to people and their accounts. **Single sign-on (SSO)** lets staff log in once with a central identity provider, which makes it easy to require MFA everywhere and to switch off every account at once when someone leaves. Regular **access reviews**, where a manager confirms who still needs what, stop permissions quietly piling up as people change roles. Joiners, movers and leavers are the three moments when access most often goes wrong.`,
          keyTerms: [
            { term: "Authentication factor", definition: "A category of evidence for identity: something you know, have or are." },
            { term: "Role-based access control (RBAC)", definition: "Granting permissions to roles, and roles to users." },
            { term: "Insecure direct object reference (IDOR)", definition: "Letting a user access an object by changing its identifier, without checking they are allowed to." },
            { term: "Single sign-on (SSO)", definition: "Logging in once with a central identity provider to reach many applications." },
          ],
          exercise: {
            type: "classify",
            title: "Who are you, or what may you do?",
            prompt: "Sort each control: does it mainly authenticate (verify identity) or authorise (decide what is allowed)?",
            categories: ["Authentication", "Authorisation"],
            items: [
              { text: "Checking a password against the stored hash", category: "Authentication" },
              { text: "Asking for a passkey at login", category: "Authentication" },
              { text: "Verifying a service's client certificate before accepting its connection", category: "Authentication" },
              { text: "Allowing only the document's owner to delete it", category: "Authorisation" },
              { text: "Letting users with the editor role publish articles", category: "Authorisation" },
              { text: "Limiting a support agent to refunds under a set amount", category: "Authorisation" },
              { text: "Returning 403 when a logged-in user opens the admin page", category: "Authorisation" },
            ],
            explain:
              "Authentication establishes identity: passwords, passkeys and certificates are all evidence of who is asking. Authorisation applies rules to that identity: ownership, roles and limits. A 403 response is an authorisation decision about a user who is already known.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A note-taking app hides the \"Delete\" button for notes you don't own. The server's delete endpoint checks only that the request comes from a logged-in user.",
              prompt: "What is the security problem?",
              options: [
                "Nothing serious, because the button is hidden from other users",
                "Any logged-in user can delete any note by sending the request directly",
                "The password policy is too weak to stop other users' accounts being guessed",
                "Logged-out visitors can delete notes by sending the request",
              ],
              answer: 1,
              feedback: [
                "Requests can be sent without the interface at all, for example from developer tools.",
                "Correct: authorisation must be enforced on the server; hiding a button only changes the interface.",
                "Password strength concerns authentication, but the flaw here is missing authorisation.",
                "The endpoint does check for a logged-in user, so logged-out visitors are refused. The gap is what logged-in users can do.",
              ],
              explain: "Interface checks are for convenience. Only a server-side check that the user owns the note prevents unauthorised deletion.",
            },
            {
              type: "single",
              prompt: "Which HTTP status code means \"I know who you are, but you are not allowed to do this\"?",
              options: ["401 Unauthorized", "404 Not Found", "403 Forbidden", "500 Internal Server Error"],
              answer: 2,
              feedback: [
                "Despite its name, 401 means the request is not authenticated.",
                "404 says the resource wasn't found. Servers sometimes use it to hide resources, but it doesn't mean \"forbidden\".",
                "Correct: 403 means the identity is known but lacks permission.",
                "500 signals a server failure, not a permission decision.",
              ],
              explain: "401 is about authentication (who are you?), and 403 is about authorisation (you may not do this).",
            },
          ],
          takeaways: [
            "Authentication verifies identity; authorisation decides what that identity may do.",
            "Being logged in is not permission: check ownership or role on every request, on the server.",
            "Central identity (SSO) and regular access reviews keep people's access matched to their current role.",
          ],
          resources: [
            { title: "Authorization Cheat Sheet (OWASP)", url: "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html", note: "Patterns for enforcing access control" },
          ],
        },
        {
          id: "storing-passwords",
          title: "Passwords and password managers",
          objectives: [
            "Apply current NIST SP 800-63B-4 password guidance: length, blocklists and no forced rotation",
            "Explain why password managers defeat credential stuffing and help against phishing",
            "Explain in outline why services must store passwords with a slow, salted password hash",
          ],
          body: `Passwords are still the most common way people log in, and most password advice people remember is out of date. Rules such as "one capital, one digit, one symbol" and "change it every 90 days" were once standard. Current guidance from NIST's **SP 800-63B-4** (the US National Institute of Standards and Technology's digital identity guidelines, widely used as a reference worldwide) says something quite different, and the reasons are worth understanding.

## What current guidance says

For services that check passwords, SP 800-63B-4 sets out these points:

- **Length is what matters.** A password used as the only factor must be at least **15 characters**. When it is one part of multi-factor authentication, the minimum is **8**. Services should allow passwords of at least **64 characters**, and accept spaces and any printable characters, so passphrases work.
- **No composition rules.** Services must not demand mixtures of character types. Those rules produce predictable patterns such as \`Password1!\`, which attackers try early.
- **Check against a blocklist.** New passwords are compared with lists of common, expected or previously breached passwords, and with context words such as the service name or the username. The whole password is compared with the list, not words inside it.
- **No forced periodic changes.** Rotation every few months leads to \`Spring2025!\` becoming \`Summer2025!\`. A password must be changed when there is **evidence of compromise**, such as appearing in a breach.
- **Allow paste and password managers.** Blocking paste mostly blocks password managers, which make passwords stronger.
- **No hints or security questions.** "Mother's maiden name" is often public, and hints help attackers as much as users.
- **Limit failed attempts.** Services must slow down or limit repeated wrong guesses against an account.

:::warning Misconception: "A complex 8-character password is stronger than a long simple phrase"
Symbols and digits feel strong, but people put them in predictable places, and short passwords have few possibilities to search. A 20-character passphrase of four unrelated words is far harder to guess and far easier to remember than \`Tr0ub4dor&3\`. Length beats complexity, which is exactly why the guidance changed.
:::

## The real problem: reuse

The biggest real-world password problem is reuse. When one site is breached, attackers try the leaked email and password pairs on other sites, an attack called **credential stuffing**. A strong password reused on ten sites is only as safe as the weakest of those ten.

A **password manager** solves this. It generates a unique random password for every site, remembers them all, and fills them in for you. You remember one strong passphrase for the manager itself, protected with MFA. Many managers also refuse to fill a password on a lookalike domain, which gives you an early warning about phishing.

:::example Worked example (fictional): a design studio's password practice
Hollin Design has nine staff who share a social media login written on a sticky note, reuse personal passwords at work, and are told to change passwords every quarter. A better practice: the studio adopts a team password manager with a shared vault for the social media account, turns on MFA for every account that supports it, drops the quarterly rotation, and changes a password only when the manager warns it appeared in a breach or when someone with access leaves. Staff report the change as *less* work, not more.
:::

## Why services hash passwords (briefly)

If you build a system that stores passwords, assume one day someone may copy your user database. Passwords must never be stored in plain text, and encryption is the wrong tool because anyone with the key gets every password back. Services store a **password hash** instead: a one-way value created by a deliberately **slow, salted** algorithm such as **Argon2id**, **scrypt**, **bcrypt**, or PBKDF2 where FIPS compliance requires it. A unique random **salt** per password means identical passwords produce different hashes. Fast general-purpose hashes like SHA-256 are the wrong choice, because their speed lets attackers test guesses very quickly. [Applied Cryptography Fundamentals](#/course/applied-cryptography-fundamentals) explains how these algorithms work, and [Secure Software Development](#/course/secure-software-development) shows how to use them in a login system.`,
          keyTerms: [
            { term: "Credential stuffing", definition: "Trying username and password pairs leaked from one site on other sites." },
            { term: "Blocklist", definition: "A list of common, expected or breached passwords that a service refuses to accept." },
            { term: "Password hash", definition: "A one-way value made by a slow, salted algorithm such as Argon2id, used to store passwords safely." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Implement an SP 800-63B-4 password policy",
            prompt: `Write \`validatePassword(password, username, usesMfa)\`. It returns an **array of problem codes**, or an empty array if the password is acceptable. The policy follows SP 800-63B-4, with no composition rules:

- \`"too_short"\` if the password has fewer than **15** characters, or fewer than **8** when \`usesMfa\` is \`true\`
- \`"too_long"\` if it has more than 128 characters (the team supports well over the 64 that the guidance asks for)
- \`"common"\` if it appears in \`BLOCKLIST\`, ignoring upper and lower case
- \`"is_username"\` if the whole password equals the username, ignoring case (a longer password that merely contains the username is fine)

Return the codes in the order listed above. Spaces and any other characters are allowed. Count characters, not bytes.`,
            starter: `const BLOCKLIST = ["password12345678", "qwertyuiop123456", "123456789012345", "letmeinletmein123", "iloveyou12345678"];

function validatePassword(password, username, usesMfa) {
  const problems = [];
  // Old-style rules: at least 8 characters and one digit. Replace with the policy above.
  if (password.length < 8) problems.push("too_short");
  if (!/[0-9]/.test(password)) problems.push("needs_digit");
  return problems;
}
`,
            solution: `const BLOCKLIST = ["password12345678", "qwertyuiop123456", "123456789012345", "letmeinletmein123", "iloveyou12345678"];

function validatePassword(password, username, usesMfa) {
  const problems = [];
  const length = [...password].length; // count characters (code points), not UTF-16 units
  const minimum = usesMfa ? 8 : 15;
  if (length < minimum) problems.push("too_short");
  if (length > 128) problems.push("too_long");
  const lower = password.toLowerCase();
  if (BLOCKLIST.includes(lower)) problems.push("common");
  if (username && lower === username.toLowerCase()) problems.push("is_username");
  return problems;
}
`,
            tests: [
              { name: "accepts a long passphrase with no digits or symbols", check: "validatePassword('purple elephants dance quietly', 'sam', false).length === 0" },
              { name: "rejects a short 'complex' single-factor password", check: "JSON.stringify(validatePassword('Tr0ub4dor&3xyz', 'sam', false)) === JSON.stringify(['too_short'])" },
              { name: "accepts exactly 15 characters without MFA", check: "validatePassword('purple elephant', 'sam', false).length === 0" },
              { name: "accepts exactly 8 characters with MFA, but not 7", check: "validatePassword('rivermap', 'sam', true).length === 0 && validatePassword('rivermp', 'sam', true).includes('too_short')" },
              { name: "counts characters, not UTF-16 units", check: "validatePassword('🔑'.repeat(8), 'sam', false).includes('too_short')" },
              { name: "blocklist check ignores case", check: "validatePassword('PASSWORD12345678', 'sam', false).includes('common')" },
              { name: "rejects a password that is the username, ignoring case", check: "JSON.stringify(validatePassword('SAMANTHA', 'Samantha', true)) === JSON.stringify(['is_username'])" },
              { name: "accepts a long password that only contains the username", check: "validatePassword('my name is samantha and I code', 'samantha', false).length === 0" },
              { name: "reports several problems in order", check: "JSON.stringify(validatePassword('samuel', 'samuel', false)) === JSON.stringify(['too_short', 'is_username'])" },
              { name: "rejects passwords over 128 characters", check: "JSON.stringify(validatePassword('a'.repeat(129), 'sam', false)) === JSON.stringify(['too_long'])" },
            ],
            hints: [
              "Work out the minimum first: const minimum = usesMfa ? 8 : 15;",
              "Compare lower-case versions: password.toLowerCase() and username.toLowerCase().",
              "BLOCKLIST.includes(...) checks the list; === compares the whole password with the username. For the length, [...password].length counts an emoji such as 🔑 as one character, but password.length counts it as two.",
            ],
          },
          check: [
            {
              type: "multi",
              prompt: "Which password rules reflect NIST SP 800-63B-4? Select all that apply.",
              options: [
                "Reject passwords found on lists of common or breached passwords",
                "Allow users to paste passwords so that password managers work",
                "Make every user change their password every 90 days",
                "Require at least one symbol, one digit and one capital letter",
              ],
              answers: [0, 1],
              feedback: [
                "Yes: blocklists stop the passwords attackers try first.",
                "Yes: blocking paste mainly blocks password managers, which make passwords stronger.",
                "No: forced rotation leads to predictable changes. Change passwords when there is evidence of compromise.",
                "No: composition rules create predictable patterns. Length is more effective.",
              ],
              explain: "Current guidance favours length, blocklists and password managers over complexity rules and forced rotation.",
            },
            {
              type: "scenario",
              scenario: "Priya uses the same long, unusual password for her email, her bank and a small hobby forum. The forum is breached and its password database is leaked.",
              prompt: "What is the main risk to Priya, and what would have prevented it?",
              options: [
                "Credential stuffing on her email and bank logins; unique passwords stop it",
                "Nothing, since a long and unusual password can never be guessed by anyone",
                "Only the forum is affected; she should choose a more complex forum password",
                "The bank will be breached next; she should stop banking online altogether",
              ],
              answer: 0,
              feedback: [
                "Correct: attackers try leaked pairs on other sites, and unique passwords make that useless.",
                "If the forum stored the password badly, it may be recovered whatever its length, and then reused elsewhere.",
                "Complexity doesn't help once the password itself has leaked and is reused on other sites.",
                "The bank's systems were not breached; the risk is her reused credentials.",
              ],
              explain: "Reuse turns one site's breach into many accounts taken over. A password manager gives every site its own password.",
            },
          ],
          takeaways: [
            "Length beats complexity: 15+ characters as a single factor (8+ with MFA), no composition rules, and support at least 64.",
            "Check new passwords against blocklists, change them on evidence of compromise, and never force periodic rotation.",
            "Password managers end reuse, the cause of credential stuffing; services store passwords only with slow, salted password hashes.",
          ],
          resources: [
            { title: "NIST SP 800-63B-4", url: "https://csrc.nist.gov/pubs/sp/800/63/b/4/final", note: "The official publication page for NIST's authentication guidelines" },
            { title: "Password Storage Cheat Sheet (OWASP)", url: "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html", note: "Current algorithm and parameter recommendations for storing passwords" },
          ],
        },
        {
          id: "mfa-and-sessions",
          title: "MFA, passkeys and sessions",
          objectives: [
            "Compare MFA methods and explain what makes a method phishing-resistant",
            "Plan account recovery so that MFA does not lock people out",
            "Explain why a session ID is a credential and name the basic protections for it",
          ],
          body: `A password alone is a single point of failure: anyone who learns it can log in. **Multi-factor authentication (MFA)** requires evidence of two or more *different* kinds, such as something you know and something you have. Two passwords are not MFA, because both are the same kind of factor.

## Not all MFA is equal

Any MFA is a large improvement over a password alone. But methods differ in what they protect against.

| Method | How it works | Main weakness |
|---|---|---|
| SMS or voice code | A code is sent to your phone number | Can be phished; numbers can be moved to another SIM by tricking a carrier. NIST treats it as a *restricted* authenticator |
| Authenticator app code (TOTP) | An app generates a code that changes every 30 seconds or so | Can be phished: a fake site asks for the code and uses it immediately |
| Push approval | Your phone asks "Is this you?" | People approve prompts they didn't start, especially after many repeated prompts. *Number matching*, where you type a number shown on the login screen into the app, makes this much less likely |
| Passkey or security key (FIDO2/WebAuthn) | A device proves it holds a private key for that specific website | Hardest to phish; you need a plan for lost devices |

TOTP (time-based one-time password, defined in RFC 6238) is better than SMS because the code never travels over the phone network. But both can be typed into the wrong website.

## What "phishing-resistant" means

Here is how a code gets phished. You receive a convincing email, click through to a fake login page, and type your password and your six-digit code. The attacker's server forwards both to the real site within seconds and logs in as you. The code was valid; it just went to the wrong place.

**Passkeys and security keys**, built on the open FIDO2 and WebAuthn standards, stop this because the browser tells the authenticator which website is asking, and the credential only works for the site it was created for. On a lookalike domain there is no matching credential, so there is nothing to steal or relay. This binding to the website's origin is what makes them **phishing-resistant**. A passkey is unlocked on your device with a fingerprint, face or PIN, and the private key never leaves the device or your synced password manager.

:::warning Misconception: "We have MFA, so phishing can't hurt us"
Codes and push approvals can be relayed or socially engineered. They block attackers who only have a stolen password, which is valuable, but they don't stop real-time phishing. For high-value accounts such as administrators, finance staff and developers with production access, prefer passkeys or hardware security keys.
:::

## Recovery is part of the design

MFA that locks people out gets switched off. Plan recovery before you need it: register **two** authenticators (for example a passkey on your phone and a security key in a drawer), store one-time backup codes in your password manager, and make sure the account recovery process is at least as strong as the login. A help desk that resets MFA for anyone who phones and sounds convincing has just become the weakest way in.

:::example Worked example (fictional): rolling out MFA at a charity
Brightwater Trust has 20 staff and one IT volunteer. It turns on MFA in its email and file-sharing service, issues two security keys to the three people who handle donations and payroll, and asks everyone else to use passkeys or an authenticator app. It turns on number matching for push prompts, writes a recovery procedure that requires a video call with a manager, and tells staff that the IT volunteer will never ask for a code. Within a week a phishing email arrives asking for "your six-digit verification code", and two staff report it straight away.
:::

## Sessions: staying logged in

After you authenticate, the site gives your browser a **session ID**, usually in a cookie, so you don't log in on every click. That makes the session ID a **bearer credential**: whoever holds it *is* you as far as the server is concerned, with no password or MFA needed. Well-built sites protect it:

\`\`\`http
Set-Cookie: session=k7Hq2...long-random-value...; Secure; HttpOnly; SameSite=Lax; Path=/; Max-Age=3600
\`\`\`

\`Secure\` sends it only over HTTPS, \`HttpOnly\` hides it from page scripts, \`SameSite\` limits cross-site sending, and \`Max-Age\` makes it expire. Sites should also issue a new session ID at login, expire idle sessions, end the session on the server at logout, and ask you to re-authenticate before sensitive changes such as a new email address. As a user, log out on shared computers and review "active sessions" pages when a service offers them. Building sessions correctly is covered in [Secure Software Development](#/course/secure-software-development).`,
          keyTerms: [
            { term: "Phishing-resistant MFA", definition: "An authentication method, such as a passkey or security key, whose credential only works for the genuine website, so it cannot be relayed from a fake site." },
            { term: "TOTP", definition: "Time-based one-time password: a short code generated by an app from a shared secret and the current time (RFC 6238)." },
            { term: "Session ID", definition: "A random value that identifies a logged-in session; whoever holds it is treated as that user." },
          ],
          exercise: {
            type: "order",
            title: "Rank sign-in methods by phishing protection",
            prompt: "Order these sign-in setups from **weakest** to **strongest** protection against account takeover by phishing and stolen passwords.",
            items: [
              "Password only",
              "Password plus a one-time code sent by SMS",
              "Password plus a code from an authenticator app (TOTP)",
              "A passkey or FIDO2 security key bound to the website",
            ],
            explain:
              "A password alone falls to any leak or phishing page. SMS codes add a second factor but can be phished and the phone number can be hijacked, which is why NIST treats SMS as restricted. Authenticator app codes avoid the phone network, so they are stronger than SMS, but can still be typed into a fake site. Passkeys and security keys are bound to the genuine website's origin, so a lookalike site gets nothing it can relay: they are phishing-resistant.",
          },
          check: [
            {
              type: "single",
              prompt: "Why does a passkey resist a fake login page that relays everything to the real site?",
              options: [
                "The passkey is much longer than any password a person could ever choose",
                "The credential is bound to the real site, so a lookalike gets nothing",
                "It sends the code by SMS, which attackers cannot intercept",
                "It changes every 30 seconds so a stolen one quickly expires",
              ],
              answer: 1,
              feedback: [
                "Length isn't the reason; a relayed password is useful however long it is.",
                "Correct: the browser tells the authenticator which origin is asking, and there is no credential for the fake one.",
                "Passkeys don't use SMS, and SMS codes can be phished.",
                "That describes TOTP codes, which can still be relayed within their time window.",
              ],
              explain: "Origin binding is what makes FIDO2/WebAuthn credentials phishing-resistant: nothing usable is ever typed into, or released to, the wrong site.",
            },
            {
              type: "scenario",
              scenario: "A user logs out of a web app. The app deletes the session cookie in the browser, but the server keeps the session record and would still accept the old ID.",
              prompt: "What is the risk?",
              options: [
                "There is no risk, because the cookie has gone from the browser",
                "The user will be unable to log in again until the old record finally expires",
                "The user's password is exposed in the session record",
                "Anyone who copied the session ID earlier can keep using the account",
              ],
              answer: 3,
              feedback: [
                "The cookie may have been copied before logout, for example on a shared computer.",
                "A new login creates a new session; nothing blocks it.",
                "The password isn't stored in the session, but the session still grants full access.",
                "Correct: the session ID is a bearer credential, and the server still honours it.",
              ],
              explain: "Logout must end the session on the server so that copies of the ID stop working.",
            },
          ],
          takeaways: [
            "Any MFA beats a password alone; TOTP beats SMS; only passkeys and security keys resist real-time phishing.",
            "Plan recovery: two authenticators, backup codes, and a recovery process as strong as the login.",
            "A session ID is a bearer credential: it must be random, protected by cookie attributes, expired and ended on the server at logout.",
          ],
          resources: [
            { title: "FIDO Alliance: Passkeys", url: "https://fidoalliance.org/passkeys/", note: "An overview of passkeys from the body that maintains the FIDO standards" },
            { title: "Multifactor Authentication Cheat Sheet (OWASP)", url: "https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html", note: "A comparison of MFA methods and their weaknesses" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A finance team's accounts use passwords plus SMS codes. The team has been targeted by convincing fake login pages that ask for both.",
            prompt: "Which change gives the strongest protection against this kind of attack?",
            options: [
              "Move the finance team to passkeys or FIDO2 security keys",
              "Switch the SMS codes to codes from an authenticator app instead",
              "Make passwords expire every 30 days so stolen ones go stale",
              "Add one more required symbol to every finance team password",
            ],
            answer: 0,
            feedback: [
              "Correct: origin-bound credentials give a fake page nothing it can relay.",
              "App codes are better than SMS, but they can still be typed into a fake page and relayed.",
              "A relayed password is used within seconds, and forced rotation goes against current guidance.",
              "Composition rules don't help when the whole password is typed into the attacker's page.",
            ],
            explain: "Real-time phishing defeats anything the user can type or approve. Phishing-resistant authenticators are the strongest answer.",
          },
          {
            type: "single",
            prompt: "Under SP 800-63B-4, what is the minimum length for a password that is the only factor protecting an account?",
            options: ["8 characters", "12 characters", "15 characters", "64 characters"],
            answer: 2,
            feedback: [
              "8 is the minimum only when the password is used as part of multi-factor authentication.",
              "12 was common in older policies but isn't the figure in SP 800-63B-4.",
              "Correct: single-factor passwords must be at least 15 characters.",
              "64 is the length services should at least allow, not the minimum.",
            ],
            explain: "SP 800-63B-4 sets a 15-character minimum for single-factor passwords, 8 when used with MFA, and asks services to support at least 64.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "This handler should let users view only their own profile. Click the line whose access rule is wrong.",
            code: `app.get("/api/profiles/:id", requireLogin, async (req, res) => {
  const profile = await db.profiles.findById(req.params.id);
  const allowed = Boolean(profile && req.user);
  if (!allowed) return res.status(404).end();
  return res.json(profile);
});`,
            answerLine: 3,
            fix: "  const allowed = Boolean(profile) && profile.userId === req.user.id;",
            explain: "The rule that sets `allowed` is true for any logged-in user, so it checks authentication only. It must compare the profile's owner with the authenticated user.",
          },
          {
            type: "fill",
            prompt: "Attackers trying username and password pairs leaked from one site on many other sites is called credential ____.",
            accept: ["stuffing", "stuffing attack"],
            explain: "Credential stuffing works because people reuse passwords. Unique passwords from a password manager defeat it.",
          },
          {
            type: "multi",
            prompt: "An organisation is rolling out MFA. Which steps make the rollout more robust? Select all that apply.",
            options: [
              "Register two authenticators per person in case one is lost",
              "Require identity checks for MFA resets as strong as the login itself",
              "Turn on number matching for push approval prompts",
              "Let the help desk remove MFA for any caller who knows the username",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes: a spare authenticator prevents lock-outs that push people to disable MFA.",
              "Yes: a weak reset process becomes the easiest way around MFA.",
              "Yes: number matching makes approving a prompt you didn't start much less likely.",
              "No: this makes the help desk the weakest link and undoes the MFA.",
            ],
            explain: "MFA is only as strong as its recovery process, and good rollouts plan for lost devices and prompt fatigue.",
          },
          {
            type: "order",
            prompt: "Order these from weakest to strongest as a way to protect a service's stored passwords.",
            items: [
              "Plain text in the database",
              "Encrypted with a key kept on the same server",
              "Hashed once with fast SHA-256",
              "Hashed with Argon2id and a unique salt per password",
            ],
            explain: "Plain text gives everything away. Encryption is reversible by anyone who gets the key. Fast hashes can't be reversed but can be guessed very quickly. A slow, salted password hash such as Argon2id makes guessing expensive and identical passwords look different.",
          },
          {
            type: "short",
            prompt: "A manager wants to force all staff to change passwords every 60 days. In two or three sentences, explain what you would recommend instead and why.",
            modelAnswer:
              "Forced periodic rotation leads people to make small predictable changes, so it adds little security and NIST SP 800-63B-4 says not to require it. Instead, require long passwords or passphrases, check them against breached-password lists, give staff a password manager and MFA, and force a change only when there is evidence a password has been compromised.",
            keyPoints: [
              "Periodic rotation produces predictable passwords and is not recommended by current guidance",
              "Recommend length, blocklists, password managers and MFA instead",
              "Change passwords on evidence of compromise",
            ],
          },
        ],
      },
    },
    {
      id: "people-devices-networks",
      title: "People, devices and networks",
      summary: "Resisting social engineering, keeping devices and servers patched and hardened, handling secrets, and the network concepts every defender needs.",
      lessons: [
        {
          id: "phishing-and-social-engineering",
          title: "Phishing and social engineering",
          objectives: [
            "Recognise the psychological patterns social engineering relies on",
            "Read a link's real domain and verify unusual requests through an independent channel",
            "Report suspected phishing quickly and without blame",
          ],
          body: `Many attacks never touch a software vulnerability. They target people instead. **Social engineering** means manipulating someone into doing something that helps an attacker: revealing a password, approving a payment, installing software or letting someone into a building. **Phishing** is social engineering by message: email, SMS (sometimes called *smishing*), phone calls (*vishing*), chat apps, QR codes or even a convincing voice or video call.

## The patterns behind the message

The details change constantly, but the levers stay the same. Learn the levers, and you'll recognise new variations.

- **Urgency:** "Your account will be closed in 2 hours." Pressure stops people from checking.
- **Authority:** the message claims to come from a manager, the IT department, a bank or a government agency.
- **Fear or reward:** a fine, a failed delivery, a refund, a prize.
- **Familiarity:** it mentions a real colleague, project or supplier, often found on social media or company websites.
- **An unusual request or channel:** a payment to new bank details, gift cards, a password or MFA code "for verification", or a move from email to a personal messaging app.

:::warning Misconception: "Only careless people fall for phishing, and you can spot it by the typos"
Well-crafted messages can be fluent, accurate and well-timed, and AI writing tools make polished text cheap. Voices can be imitated too. Clever, careful people get caught when they're busy, tired or expecting a similar message. Judge a message by **what it asks you to do**, not by how professional it looks.
:::

:::example Worked example (fictional): a change of bank details
You work in accounts at a small firm. This arrives:

> **From:** Dana Reyes, Northwind Supplies (\`accounts@northwind-supplies-billing.example\`)
> **Subject:** Updated bank details for invoice 2291
> Hi, we've moved banks, so please use the details attached for this month's payment. It's due today, so we'd appreciate prompt processing. Thanks, Dana

Northwind is a real supplier you pay every month, and invoice 2291 is genuine. Walk through the signals:

1. **A change to payment details.** This is one of the most common and costly frauds against businesses, often called **business email compromise**.
2. **Urgency:** "due today".
3. **The sender's domain** is close to, but not the same as, the address Northwind normally uses.

The right response isn't to reply, because a reply goes to the attacker. Instead, **verify through an independent channel**: phone Northwind using the number already in your supplier records, not a number in the email. If the supplier's own mailbox has been taken over, the message may come from their genuine address, which is exactly why the separate channel matters.
:::

## Reading links and domains

Before you click, look at where a link really goes; on a computer, hovering over it usually shows the address. The part that matters is the **registrable domain**: the name just before the ending such as \`.com\` or \`.co.uk\`. Read it from the right.

- \`https://login.northwind.example/account\` belongs to \`northwind.example\`.
- \`https://northwind.example.account-check.example/login\` belongs to \`account-check.example\`. The familiar name at the start is just a subdomain the attacker chose.
- \`https://n0rthwind.example\` swaps the letter *o* for the digit *0*.

Better still, don't navigate from messages at all for anything sensitive. Open the site from your own bookmark or by typing the address. A password manager that refuses to fill in your password is a useful warning sign that the domain is wrong, and a passkey simply won't work on a lookalike site.

QR codes hide the address until you scan them, so treat a QR code on a parking meter sticker or in an unexpected letter with the same suspicion as a link. Repeated MFA push prompts you didn't start are another pattern: someone has your password and is hoping you will tap "Approve" to make the prompts stop. Deny them and report it.

## Reporting: the part people skip

If something looks suspicious, **report it** through your organisation's process, such as a "report phishing" button or a security email address. If you've already clicked or entered a password, report it *immediately*. Minutes matter: the security team can reset credentials, end sessions and warn colleagues who received the same message.

Organisations get more reports when reporting is easy and nobody is blamed. A person who reports a mistake quickly is helping; punishing them teaches everyone to stay silent next time. Process controls help too: a rule that **any** change to supplier bank details is confirmed by phone with a known contact, whoever asks, protects people from having to judge each email alone.`,
          keyTerms: [
            { term: "Social engineering", definition: "Manipulating people into actions or disclosures that help an attacker." },
            { term: "Business email compromise", definition: "Fraud in which an attacker impersonates a colleague or supplier by email, often to redirect payments." },
            { term: "Out-of-band verification", definition: "Confirming a request through a separate, already-trusted channel, such as a known phone number." },
          ],
          exercise: {
            type: "reflect",
            title: "Handle a suspicious request",
            prompt: `You're a developer. On a Friday evening you receive a chat message from an account using your team lead's name and photo, but on a messaging app your team doesn't normally use:

"Hey, I'm locked out before a demo. Can you send me the production database password? Need it in 10 minutes, don't loop in IT, they're slow."

Write down what signals you notice, exactly what you would do next, and what you would report and to whom.`,
            guidance: `A strong answer covers three things: the signals, the safe action and the report.

**Signals:** urgency (10 minutes), authority (the team lead), an unusual channel (an app the team doesn't use), a request for a secret, and an instruction to avoid normal process ("don't loop in IT"). Any one is a warning; together they are a classic pattern.

**Safe action:** do not send the password or any other sensitive detail, and do not argue with the sender. Verify independently by contacting the team lead through a known channel, such as the usual work chat or a phone number from the company directory. Note that production credentials should never be shared over chat at all; genuine access goes through the normal access process, which a real team lead would accept.

**Report:** tell the security team or IT promptly, with a screenshot and the account details, even if it might be genuine, so colleagues who received the same message can be warned.

Example of a strong answer: "The message is urgent, claims authority, uses an unusual app, asks for a secret and tells me to skip IT. I wouldn't reply. I'd call my team lead on the number in the company directory. Whatever they say, I wouldn't share the password over chat; if they really need access, they can use the access request process. I'd forward a screenshot to the security mailbox straight away."`,
          },
          check: [
            {
              type: "single",
              prompt: "A link reads `https://yourbank.com.secure-login.example/verify`. Which organisation controls this website?",
              options: [
                "Your bank, because yourbank.com appears first in the address",
                "Your internet provider, which routes the request",
                "Whoever registered secure-login.example",
                "Nobody: addresses with this many dots are invalid",
              ],
              answer: 2,
              feedback: [
                "The familiar name is just a subdomain chosen to mislead you.",
                "Internet providers carry traffic but don't control domains they don't own.",
                "Correct: the registrable domain is secure-login.example; everything before it is a subdomain its owner chose.",
                "Multi-level subdomains are perfectly valid, which is why attackers use them.",
              ],
              explain: "Read the domain from the right: the name just before the ending (here secure-login.example) identifies the owner.",
            },
            {
              type: "scenario",
              scenario: "You clicked a link in an email and typed your work password into the page before realising the address looked wrong.",
              prompt: "What should you do first?",
              options: [
                "Wait a day or two to see whether anything unusual happens to the account",
                "Delete the email so that it does not cause any more trouble",
                "Report it to the security team at once and follow their advice",
                "Reply to the sender and ask whether the email was genuine",
              ],
              answer: 2,
              feedback: [
                "Attackers often use stolen credentials within minutes, so waiting gives them time.",
                "Deleting it removes the evidence the team needs and leaves the account at risk.",
                "Correct: fast reporting lets the team reset credentials, end sessions and warn others.",
                "A reply goes to the attacker and confirms your address is active.",
              ],
              explain: "Report immediately. Speed limits the damage, and a good security culture treats a prompt report as helpful, not as a failure.",
            },
          ],
          takeaways: [
            "Social engineering relies on urgency, authority, fear, reward and familiarity; judge a message by what it asks you to do.",
            "Read the registrable domain from the right, and verify payment or credential requests through an independent, known channel.",
            "Report suspected phishing quickly, including your own mistakes; speed limits the damage.",
          ],
        },
        {
          id: "secrets-and-updates",
          title: "Patching, hardening and secrets",
          objectives: [
            "Prioritise security updates using exposure and evidence of exploitation",
            "Harden laptops and servers by removing defaults and unnecessary features",
            "Handle shared passwords and software secrets safely, and respond when one leaks",
          ],
          body: `Systems that were secure on the day they were set up don't stay that way by themselves. New vulnerabilities are found in software you rely on, settings drift, and credentials leak. Three everyday habits keep this under control: **patching**, **hardening** and handling **secrets** properly.

## Patching: closing known holes

When a flaw is found in software, the vendor usually releases a fix, called a **patch**, and the flaw often gets a public **CVE** (Common Vulnerabilities and Exposures) identifier. From that moment, the flaw is public knowledge, and unpatched systems become easier targets.

Good update management looks like this:

1. **Know what you have.** You cannot patch a laptop, router or plugin you've forgotten about. Keep a simple inventory.
2. **Turn on automatic updates** for operating systems, browsers and apps wherever you can.
3. **Prioritise sensibly.** Severity scores such as CVSS describe how bad a flaw *could* be, not how likely it is to hit you. Also ask: is the system exposed to the internet, and is the flaw being **exploited in the wild**? CISA's Known Exploited Vulnerabilities (KEV) catalogue lists flaws confirmed to be under active attack, which makes it a strong signal for "patch this first".
4. **Replace end-of-life software.** When a vendor stops supporting a product, no more patches will come.
5. **Test and roll back.** For servers, apply updates to a test system first where you can, and know how to undo them.

:::warning Misconception: "If it isn't broken, don't update it"
Software can work perfectly and still contain a publicly known flaw that anyone can look up. "Working" is not the same as "safe". Delaying updates trades a small, visible risk of disruption for a larger, invisible risk of compromise. Plan updates so they are routine, not scary.
:::

## Hardening: fewer ways in

**Hardening** means reducing a system's attack surface: switching off what you don't need and changing what is unsafe by default.

- **Change default passwords** on routers, printers, cameras and admin panels.
- **Remove or disable** unused software, services, accounts and browser extensions.
- **Use standard (non-admin) accounts** for daily work, and an admin account only when needed.
- **Encrypt laptop disks** and set a short screen-lock timeout, so a lost laptop isn't a data breach.
- **Manage devices centrally** where possible, so settings and updates are applied consistently.
- **On servers**, expose only the ports you need, turn off debug features, and follow a published baseline for your platform.

## Passwords for teams

Teams often share some logins, such as a social media account. Store these in a **team password manager** with shared vaults and per-person access, never in a spreadsheet or chat message. When someone leaves, remove their access and change the shared passwords they knew.

## Secrets in software

A **secret** is a credential your software uses: a database password, API key or signing key. The most common mistake is writing secrets straight into source code:

\`\`\`javascript
// DON'T: anyone who can read the repository can use this key
const paymentKey = "sk_live_example_not_real";
\`\`\`

\`\`\`javascript
// DO: read it from the environment, set by the deployment platform or a secrets manager
const paymentKey = process.env.PAYMENT_API_KEY;
\`\`\`

Load secrets from the environment or a **secrets manager**, keep local \`.env\` files out of version control, never put secret keys in front-end code, give each key least privilege, and turn on **secret scanning** in your code host so leaks are caught quickly.

:::example Worked example (fictional): a leaked key
A developer at Fernway Tours pushes a commit containing a live API key to a public repository, notices ten minutes later, and deletes the commit. That is not enough: Git keeps history, and copies may already exist. The correct response is to **revoke or rotate the key with the provider immediately**, check the provider's logs for misuse in that window, then clean the history and add secret scanning so it doesn't happen again.
:::

Managing secrets and dependencies in depth, including software supply chains, is covered in [Secure Software Development](#/course/secure-software-development).`,
          keyTerms: [
            { term: "CVE", definition: "Common Vulnerabilities and Exposures: a public identifier for a specific known vulnerability." },
            { term: "Hardening", definition: "Reducing a system's attack surface by removing unneeded features and changing unsafe defaults." },
            { term: "Secrets manager", definition: "A service that stores credentials encrypted, controls who can read them and records access." },
          ],
          exercise: {
            type: "match",
            title: "Match the control to the problem it solves",
            prompt: "Match each everyday control to the problem it mainly addresses.",
            pairs: [
              ["Automatic operating system updates", "Publicly known flaws staying open on laptops"],
              ["Checking the CISA KEV catalogue", "Deciding which vulnerabilities to patch first"],
              ["Changing a router's default admin password", "Attackers logging in with widely published credentials"],
              ["Full-disk encryption with a screen lock", "A lost or stolen laptop exposing its files"],
              ["A team password manager with shared vaults", "Shared logins kept in spreadsheets and chat messages"],
              ["Rotating a key with the provider", "An API key that was pushed to a public repository"],
            ],
            explain:
              "Each control targets a specific failure. Updates close known flaws; KEV tells you which flaws attackers are actually using; changing defaults removes credentials anyone can look up; disk encryption protects data on lost devices; a team password manager replaces insecure sharing; and rotation is the only real fix for a leaked key, because deleting the commit does not make copies disappear.",
          },
          check: [
            {
              type: "scenario",
              scenario: "Two vulnerabilities are reported on the same day. One has a higher severity score but affects an internal tool with no internet access. The other has a lower score but affects the public website and is listed in CISA's KEV catalogue.",
              prompt: "Which should the team patch first, and why?",
              options: [
                "The higher score, because severity scores are the only reliable guide",
                "The website flaw, as it is exposed and known to be exploited",
                "Neither, until the vendor publishes a full incident report",
                "Both at the same moment, because order never matters for patches",
              ],
              answer: 1,
              feedback: [
                "Severity scores describe potential impact, not how likely you are to be hit.",
                "Correct: exposure plus evidence of active exploitation makes the risk much higher.",
                "Waiting leaves a known, exploited flaw open on a public system.",
                "Teams rarely have capacity to do everything at once; order is the whole point of prioritising.",
              ],
              explain: "Prioritise using severity, exposure and evidence of exploitation together. KEV listing on an internet-facing system is a strong signal to act first.",
            },
            {
              type: "single",
              prompt: "A developer accidentally pushed a live API key to a public repository and deleted the commit five minutes later. What is the essential next step?",
              options: [
                "Make the repository private so that no one else can see the key",
                "Revoke or rotate the key with the provider and check for misuse",
                "Ask everyone who has cloned the repository to delete their copy",
                "Nothing, because the commit has already been deleted",
              ],
              answer: 1,
              feedback: [
                "Copies may already exist outside the repository; hiding it doesn't invalidate the key.",
                "Correct: assume the key is compromised; only revocation makes stolen copies useless.",
                "You can't reach every copy, and some may be in an attacker's hands.",
                "Git history, forks and caches may still contain the key.",
              ],
              explain: "Treat any exposed secret as compromised. Rotate it, look for misuse, then clean up history and add secret scanning.",
            },
          ],
          takeaways: [
            "Patch promptly and prioritise with severity, exposure and evidence of exploitation such as the CISA KEV catalogue.",
            "Harden devices and servers: change defaults, remove what you don't need, encrypt disks and avoid daily admin accounts.",
            "Keep shared passwords in a team password manager and software secrets out of code; rotate anything that leaks.",
          ],
          resources: [
            { title: "CISA Known Exploited Vulnerabilities Catalog", url: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog", note: "Vulnerabilities confirmed to be exploited in the wild, useful for prioritising patches" },
            { title: "Secrets Management Cheat Sheet (OWASP)", url: "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html", note: "Guidance on storing, rotating and auditing software secrets" },
          ],
        },
        {
          id: "network-basics-for-defenders",
          title: "Network basics for defenders",
          objectives: [
            "Explain IP addresses, ports and DNS well enough to reason about exposure",
            "Describe how firewalls, segmentation and VPNs reduce risk, and their limits",
            "Apply the cloud shared responsibility model to a simple service",
          ],
          body: `You don't need to be a network engineer to make good security decisions, but you do need a mental model of how traffic moves. This lesson gives you that model at a conceptual level.

## Addresses, ports and names

Every device on a network has an **IP address**. IPv4 addresses look like \`203.0.113.25\`; IPv6 addresses look like \`2001:db8::25\`. (Both examples come from ranges reserved for documentation.) Some IPv4 ranges, such as \`10.0.0.0/8\` and \`192.168.0.0/16\`, are **private**: they are used inside homes and offices and are not reachable directly from the internet.

A single address can offer many services, each listening on a numbered **port**. Web servers use 443 for HTTPS. Remote administration uses ports such as 22 (SSH) and 3389 (Remote Desktop), and databases listen on ports like 5432 (PostgreSQL). Every open port is a door. A database port open to the whole internet is a common and serious mistake.

The **Domain Name System (DNS)** translates names like \`www.example.com\` into addresses. If someone can change your DNS records, for example by taking over your domain registrar account, they can send your visitors and email somewhere else. Protect registrar accounts with MFA, and renew domains before they expire.

## Firewalls and segmentation

A **firewall** decides which traffic may pass, using rules such as "allow HTTPS from anywhere to the web server". The safe pattern is **default deny**: block everything, then allow only what is needed. Rules are usually checked in order, and the first match wins, so order matters.

**Segmentation** divides a network into zones so that a problem in one zone can't spread freely. Guest Wi-Fi is kept apart from staff devices; smart TVs and cameras sit on their own network; databases sit in a zone that only the application servers can reach.

:::warning Misconception: "A VPN makes my connection secure, full stop"
A **VPN** (virtual private network) encrypts traffic between your device and the VPN's endpoint, which is useful on untrusted Wi-Fi and for reaching internal systems. It does not make a phishing site safe, remove malware or protect an account with a reused password. And under zero trust, being connected to the company VPN should not, by itself, grant access to everything behind it.
:::

## Wi-Fi at home and in small offices

Use WPA3, or WPA2 with a long passphrase if older devices need it. Change the router's default admin password, keep its firmware updated, turn off remote administration you don't use, and give guests a separate network.

## The cloud shared responsibility model

When you use cloud services, security duties are split between you and the provider. The split depends on the service type:

| Service type | Provider secures | You still secure |
|---|---|---|
| Infrastructure (virtual servers) | Physical data centres, hardware, the virtualisation layer | Operating system patches, firewall rules, applications, data, accounts |
| Platform (managed databases, app hosting) | Also the operating system and runtime | Your code, configuration, data and who has access |
| Software as a service (email, file sharing) | Almost the whole application | Your accounts, MFA, sharing settings and data |

You are always responsible for your **identities, access settings and data**. A storage bucket set to public is the customer's mistake, not the provider's.

:::example Worked example (fictional): a community bike co-op
Spokes Co-op has a booking website on a hosted platform, a router in the workshop, three shared laptops and a card reader. A defender's network review asks: which ports does the router expose to the internet (ideally none)? Is the guest Wi-Fi separate from the laptops and card reader? Is the router's admin password changed and is its firmware updated? Who can change the booking site's DNS, and does that account use MFA? For the hosted platform, the co-op is still responsible for staff accounts, MFA and the site's sharing and data settings.
:::

[Computer Networks](#/course/computer-networks) will cover these topics in depth.`,
          keyTerms: [
            { term: "Port", definition: "A numbered endpoint on a device where a particular service listens for connections." },
            { term: "Default deny", definition: "A firewall or access policy that blocks everything not explicitly allowed." },
            { term: "Network segmentation", definition: "Dividing a network into zones so a compromise in one zone cannot freely reach others." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Evaluate firewall rules with default deny",
            prompt: `Write \`decide(rules, source_ip, port)\` for a simple firewall. Each rule is a dictionary:

\`\`\`python
{"action": "allow", "source": "0.0.0.0/0", "port": 443}
\`\`\`

- \`source\` is a network in CIDR notation. Use \`ipaddress.ip_address(source_ip) in ipaddress.ip_network(rule["source"])\` to test whether the source matches.
- \`port\` is a number, or \`"*"\` meaning any port.
- Check rules **in order**; the **first** matching rule decides, and you return its action (\`"allow"\` or \`"deny"\`).
- If no rule matches, return \`"deny"\` (**default deny**).

All addresses here are from documentation and private ranges.`,
            starter: `import ipaddress

RULES = [
    {"action": "allow", "source": "0.0.0.0/0", "port": 443},
    {"action": "allow", "source": "10.0.0.0/8", "port": 22},
    {"action": "deny", "source": "0.0.0.0/0", "port": "*"},
]

def decide(rules, source_ip, port):
    # Current version: lets everything through.
    return "allow"

print(decide(RULES, "203.0.113.7", 5432))
`,
            solution: `import ipaddress

RULES = [
    {"action": "allow", "source": "0.0.0.0/0", "port": 443},
    {"action": "allow", "source": "10.0.0.0/8", "port": 22},
    {"action": "deny", "source": "0.0.0.0/0", "port": "*"},
]

def decide(rules, source_ip, port):
    address = ipaddress.ip_address(source_ip)
    for rule in rules:
        port_matches = rule["port"] == "*" or rule["port"] == port
        if port_matches and address in ipaddress.ip_network(rule["source"]):
            return rule["action"]
    return "deny"

print(decide(RULES, "203.0.113.7", 5432))
`,
            tests: [
              { name: "HTTPS from the internet is allowed", check: "decide(RULES, '203.0.113.7', 443) == 'allow'" },
              { name: "SSH from the internal network is allowed", check: "decide(RULES, '10.1.2.3', 22) == 'allow'" },
              { name: "SSH from the internet is denied", check: "decide(RULES, '198.51.100.20', 22) == 'deny'" },
              { name: "the database port is denied from the internet", check: "decide(RULES, '203.0.113.7', 5432) == 'deny'" },
              { name: "with no rules at all, traffic is denied by default", check: "decide([], '10.1.2.3', 443) == 'deny'" },
              { name: "the first matching rule wins", check: "decide([{'action': 'deny', 'source': '192.0.2.0/24', 'port': '*'}, {'action': 'allow', 'source': '0.0.0.0/0', 'port': 443}], '192.0.2.9', 443) == 'deny'" },
            ],
            hints: [
              "Convert source_ip once with ipaddress.ip_address before the loop.",
              "A rule matches when its port matches (or is \"*\") and the address is in its network.",
              "Return the action of the first match; after the loop, return \"deny\".",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A small company's PostgreSQL database accepts connections on port 5432 from any internet address. What is the best fix?",
              options: [
                "Move the database to a different port number so that it is harder to find",
                "Allow port 5432 only from the application servers that need it",
                "Keep it open, but give the admin account a longer password",
                "Rename the database so attackers cannot guess its name",
              ],
              answer: 1,
              feedback: [
                "Changing the port hides the door slightly; it doesn't lock it.",
                "Correct: default deny with a narrow allow rule removes the exposure.",
                "A strong password helps, but the database still faces the whole internet.",
                "Names are not access control.",
              ],
              explain: "Expose a service only to the systems that need it. Segmentation and default-deny rules shrink the attack surface far more than obscurity.",
            },
            {
              type: "scenario",
              scenario: "A team moves its file sharing to a software-as-a-service provider. A manager says: \"Security is the provider's job now.\"",
              prompt: "What does the shared responsibility model say?",
              options: [
                "The provider is responsible for everything, including who the files are shared with",
                "The team must still patch the provider's servers on its own each month",
                "The team still owns its accounts, MFA, sharing settings and data",
                "Responsibility is split exactly in half for every type of cloud service",
              ],
              answer: 2,
              feedback: [
                "Providers don't decide who you share files with or whether your staff use MFA.",
                "With SaaS, the provider patches its own servers; customers can't.",
                "Correct: identities, access settings and data always remain the customer's responsibility.",
                "The split depends on the service type: infrastructure, platform or software.",
              ],
              explain: "The provider's share grows as you move from infrastructure to platform to SaaS, but identity, access and data stay with the customer.",
            },
          ],
          takeaways: [
            "Every open port is a door: expose only what is needed, and protect DNS and registrar accounts.",
            "Use default-deny firewalls and segmentation; a VPN encrypts traffic but is not proof of trust.",
            "In the cloud you always remain responsible for identities, access settings and data.",
          ],
          resources: [
            { title: "NIST SP 800-207: Zero Trust Architecture", url: "https://csrc.nist.gov/pubs/sp/800/207/final", note: "Why network location should not imply trust" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "An email that looks like it comes from your CEO asks you to buy gift cards for a client event and send the codes by reply. It says the CEO is in meetings all day and can't take calls.",
            prompt: "What is the best response?",
            options: [
              "Buy the cards but keep the receipts in case it turns out to be fraud",
              "Reply asking the sender to confirm that the request is genuine",
              "Don't act; verify through a known channel and report the email",
              "Forward the email to colleagues and ask whether they got one too",
            ],
            answer: 2,
            feedback: [
              "Gift card codes are spent within minutes and can't be recovered.",
              "A reply goes to the attacker, who will happily confirm.",
              "Correct: verify independently and report, so others can be warned.",
              "Forwarding spreads the message; report it to the security team instead.",
            ],
            explain: "Authority, urgency, an unusual request and blocking verification are classic signals. Use an independent channel and report.",
          },
          {
            type: "single",
            prompt: "Which link belongs to the organisation that owns northwind.example?",
            options: [
              "`https://northwind.example.verify-account.example/login`",
              "`https://n0rthwind.example/login`",
              "`https://login.northwind.example/account`",
              "`https://northwind-example.login.example/`",
            ],
            answer: 2,
            feedback: [
              "The registrable domain is verify-account.example; northwind.example is just a subdomain label.",
              "The digit 0 replaces the letter o: a different domain.",
              "Correct: login is a subdomain of northwind.example.",
              "The registrable domain is login.example.",
            ],
            explain: "Read from the right. Only an address that ends in northwind.example, with nothing after it, belongs to that organisation.",
          },
          {
            type: "multi",
            prompt: "Which of these harden a small office's devices and network? Select all that apply.",
            options: [
              "Changing the router's default admin password",
              "Putting guest Wi-Fi on a separate network",
              "Sharing one administrator account across all the laptops",
              "Turning off automatic updates so nothing changes unexpectedly",
            ],
            answers: [0, 1],
            feedback: [
              "Yes: default credentials are published and easy to try.",
              "Yes: segmentation stops guests' devices reaching staff machines.",
              "No: a shared admin account means anything that runs on any laptop has full control, and nobody can tell who did what. Use standard per-person accounts for daily work.",
              "No: this leaves known flaws open for longer.",
            ],
            explain: "Hardening removes defaults and unnecessary access; updates close known flaws and should stay on.",
          },
          {
            type: "fill",
            prompt: "A firewall policy that blocks all traffic unless a rule explicitly allows it is called default ____.",
            accept: ["deny", "deny-all", "deny all"],
            explain: "Default deny means anything you didn't plan for is blocked, so mistakes fail safe.",
          },
          {
            type: "debug",
            language: "python",
            prompt: "This configuration loader should never contain a real credential. Click the line that should be changed.",
            code: `import os

DATABASE_HOST = os.environ.get("DATABASE_HOST", "localhost")
DATABASE_USER = os.environ.get("DATABASE_USER", "app")
DATABASE_PASSWORD = "Winter-Orchard-42!"
API_TIMEOUT_SECONDS = 10`,
            answerLine: 5,
            fix: "DATABASE_PASSWORD = os.environ[\"DATABASE_PASSWORD\"]",
            explain: "The password is hardcoded, so everyone who can read the repository has it. Read it from the environment or a secrets manager, and fail if it is missing.",
          },
          {
            type: "order",
            prompt: "A developer realises a production key was pushed to a public repository. Order the response steps.",
            items: [
              "Revoke or rotate the key with the provider",
              "Check the provider's logs for misuse during the exposure window",
              "Remove the key from the repository history",
              "Turn on secret scanning to catch future leaks",
            ],
            explain: "Rotation comes first because it makes every copy useless. Then check whether the key was misused, clean up history, and add prevention.",
          },
          {
            type: "short",
            prompt: "In two or three sentences, explain why \"we're on the company VPN\" should not be enough to reach every internal system.",
            modelAnswer:
              "A company VPN encrypts traffic and usually checks a login once, but that login may be stolen and the device may be infected. A phished password or an infected laptop on the VPN would then reach everything. Under zero trust, each system still checks identity, MFA and permissions, and segmentation limits how far a compromised device can reach.",
            keyPoints: [
              "One VPN login doesn't show that the person is genuine, the device is healthy or access to each system is justified",
              "A compromised account or device on the VPN would reach everything",
              "Each system should still authenticate and authorise, with segmentation limiting reach",
            ],
          },
        ],
      },
    },
    {
      id: "web-and-app-risks",
      title: "Web and application risks",
      summary: "The OWASP Top 10:2025 in plain language, how untrusted input becomes injection or cross-site scripting, and how access control and configuration go wrong.",
      lessons: [
        {
          id: "owasp-top-ten-overview",
          title: "The OWASP Top 10:2025 in plain language",
          objectives: [
            "Explain what the OWASP Top 10 is and is not",
            "Describe each 2025 category in one or two plain sentences",
            "Recognise which category a realistic weakness belongs to",
          ],
          body: `The **OWASP Top 10** is an awareness document listing the most critical security risks to web applications. It is published by OWASP, the Open Worldwide Application Security Project, a non-profit community, and it is built from data contributed by organisations that test applications, combined with a community survey. The current edition is **OWASP Top 10:2025**. You will meet it in job adverts, audits and code reviews, so it is worth knowing what each category means in plain language.

## The 2025 list

| ID | Category | In plain language |
|---|---|---|
| A01 | Broken Access Control | Users can see or do things they shouldn't, such as reading another customer's invoice by changing a number in the URL. |
| A02 | Security Misconfiguration | The software could be secure but isn't set up that way: default passwords, debug mode in production, public storage. |
| A03 | Software Supply Chain Failures | Problems in the code and tools you depend on: vulnerable or abandoned libraries, compromised packages, or a tampered build or update process. |
| A04 | Cryptographic Failures | Sensitive data isn't protected properly: sent without encryption, stored with weak algorithms, or passwords hashed with a fast hash. |
| A05 | Injection | Untrusted input is treated as code or commands, as in SQL injection and cross-site scripting. |
| A06 | Insecure Design | The flaw is in the design itself, such as a password reset with no rate limit, so perfect code can't fix it. |
| A07 | Authentication Failures | Weaknesses in proving identity: allowing weak or breached passwords, no protection against credential stuffing, or poor session handling. |
| A08 | Software or Data Integrity Failures | Trusting code or data without checking it hasn't been changed, such as installing unsigned updates or accepting tampered data. |
| A09 | Security Logging and Alerting Failures | Attacks aren't recorded, or nobody is alerted, so they go unnoticed. |
| A10 | Mishandling of Exceptional Conditions | The system behaves unsafely when something unexpected happens: errors that leak details, checks that fail open, or crashes on odd input. |

## How to use the list

The Top 10 is a starting point for conversations and training. Use it to ask good questions about a project: *Where do we check access? What happens when this service is down? Which libraries do we depend on, and who maintains them?*

:::warning Misconception: "If we've covered the Top 10, our application is secure"
The Top 10 is an awareness list, not a complete standard or a checklist. It groups many specific weaknesses into broad categories and leaves plenty out. For a fuller set of testable requirements, OWASP publishes the **Application Security Verification Standard (ASVS)**. Treat the Top 10 as a floor, not a ceiling.
:::

## Categories are connected

Real problems often touch several categories. A login page that accepts unlimited guesses is an authentication failure (A07); if nobody notices the millions of attempts, that is also a logging and alerting failure (A09); and if the design never considered guessing at all, insecure design (A06) is the root cause. Don't argue about the "right" box. Use the categories to make sure you have looked in every direction.

:::example Worked example (fictional): reviewing a sign-up feature
A volunteer reviews Spokes Co-op's new member sign-up page using the Top 10 as prompts. A01: can a member view another member's profile by changing the ID? A02: does an error show a stack trace? A03: when were the form library and its dependencies last updated? A04: is the site HTTPS-only, and are passwords hashed with a password-hashing algorithm? A05: is the search box using parameterised queries? A06: can someone create ten thousand accounts? A07: are breached passwords blocked? A08: are updates to the site installed from a trusted, verified source? A09: are failed logins logged? A10: if the email service is down, does sign-up fail safely? Ten prompts, twenty minutes, and three real issues found.
:::

## Where the depth lives

This course introduces A01, A02 and A05 in more detail in the next two lessons, and touches A04 and A09 in later modules. [Secure Software Development](#/course/secure-software-development) teaches the whole list from a builder's point of view, and [Applied Cryptography Fundamentals](#/course/applied-cryptography-fundamentals) covers A04 in depth. Two related references are worth knowing about: **CWE** (Common Weakness Enumeration), a catalogue of specific weakness types that the Top 10 categories map to, and the CWE Top 25 list of the most dangerous software weaknesses.`,
          keyTerms: [
            { term: "OWASP Top 10", definition: "OWASP's awareness list of the most critical web application security risks; the current edition is 2025." },
            { term: "ASVS", definition: "OWASP's Application Security Verification Standard: a detailed list of testable security requirements." },
            { term: "CWE", definition: "Common Weakness Enumeration: a catalogue of specific types of software and hardware weakness." },
          ],
          exercise: {
            type: "match",
            title: "Name the 2025 category",
            prompt: "Match each finding to its OWASP Top 10:2025 category.",
            pairs: [
              ["Changing an order number in the URL shows another customer's order", "A01 Broken Access Control"],
              ["The production server still uses the database installer's default password", "A02 Security Misconfiguration"],
              ["The app depends on an abandoned library with a published vulnerability", "A03 Software Supply Chain Failures"],
              ["A search box builds its SQL query by joining strings", "A05 Injection"],
              ["Thousands of failed logins overnight trigger no alert", "A09 Security Logging and Alerting Failures"],
              ["When the permission service times out, the code allows the request", "A10 Mishandling of Exceptional Conditions"],
            ],
            explain:
              "Look for the root cause in each finding. Changing an ID to reach someone else's data is access control. A default password is a setup mistake, so misconfiguration. An abandoned vulnerable dependency is a supply chain failure. String-built SQL is injection. Attacks that happen without anyone being told are a logging and alerting failure. A check that fails open when something unexpected happens is mishandling of an exceptional condition.",
          },
          check: [
            {
              type: "single",
              prompt: "Which statement best describes the OWASP Top 10?",
              options: [
                "A legal standard that every website must be certified against",
                "An awareness list of the most critical web application risks",
                "A complete checklist that guarantees an application is secure",
                "A ranking of the ten most damaging breaches of recent years",
              ],
              answer: 1,
              feedback: [
                "It isn't a law or a certification scheme.",
                "Correct: it raises awareness of broad risk categories, based on data and a community survey.",
                "It is deliberately broad and incomplete; ASVS provides detailed requirements.",
                "It ranks categories of weakness, not individual breaches.",
              ],
              explain: "The Top 10 is an awareness document. Use it as a starting point and use ASVS for detailed, testable requirements.",
            },
            {
              type: "scenario",
              scenario: "A password reset page lets anyone request unlimited reset codes and has no limit on how many codes can be guessed. The code itself has no bugs: it does exactly what the specification says.",
              prompt: "Which 2025 category best describes the root cause?",
              options: [
                "A06 Insecure Design: the specification never considered abuse",
                "A05 Injection: the codes are typed into a form",
                "A03 Software Supply Chain Failures: a library is outdated",
                "A04 Cryptographic Failures: the codes are not encrypted",
              ],
              answer: 0,
              feedback: [
                "Correct: when correct code faithfully implements an unsafe design, the flaw is in the design.",
                "Typing into a form isn't injection unless input is interpreted as code.",
                "Nothing in the scenario involves a dependency.",
                "Encryption wouldn't stop someone guessing codes without limit.",
              ],
              explain: "Insecure design means the missing control was never specified. Rate limits and attempt limits belong in the design.",
            },
          ],
          takeaways: [
            "The OWASP Top 10:2025 runs from A01 Broken Access Control to A10 Mishandling of Exceptional Conditions.",
            "It is an awareness list, not a complete standard: use ASVS for detailed requirements.",
            "Use the categories as prompts to look in every direction, not as boxes to argue about.",
          ],
          resources: [
            { title: "OWASP Top 10:2025", url: "https://owasp.org/Top10/2025/", note: "The full 2025 edition with descriptions, examples and prevention advice for each category" },
            { title: "OWASP ASVS", url: "https://owasp.org/www-project-application-security-verification-standard/", note: "Detailed, testable application security requirements" },
            { title: "CWE Top 25", url: "https://cwe.mitre.org/top25/", note: "The most dangerous software weaknesses, from MITRE's CWE programme" },
          ],
        },
        {
          id: "injection",
          title: "Untrusted input: injection and cross-site scripting",
          objectives: [
            "Explain why mixing untrusted input with code causes injection",
            "Recognise a parameterised query and an output-encoding defence",
            "Explain why filtering bad words is weaker than separating data from code",
          ],
          body: `**Injection** (A05 in the OWASP Top 10:2025) happens when untrusted input is combined with code, and an interpreter, such as a database, a shell or a web browser, can't tell which part is which. The input stops being treated as data and starts changing what the command *does*. SQL injection and cross-site scripting are the two forms you will hear about most, and they share one root cause.

## A harmless example that shows the problem

A staff directory looks people up by surname. The code builds the SQL query by joining strings:

\`\`\`javascript
// DON'T: the input becomes part of the SQL text
const sql = "SELECT * FROM staff WHERE last_name = '" + lastName + "'";
\`\`\`

It works for "Smith". Then someone searches for a colleague called **O'Brien**, and the query becomes \`... WHERE last_name = 'O'Brien'\`. The apostrophe *ends the string early*, and the database sees \`Brien'\` as stray SQL. The query fails. That is a bug, not an attack, but it reveals the real issue: **the input can change the structure of the query**. If an apostrophe can break it, deliberately crafted input can rewrite it, for example to return every row instead of one.

## The fix: parameterised queries

A **parameterised query** (also called a prepared statement) sends the query's structure and the values *separately*. You write the query with a marker where each value goes and pass the values alongside it. The database driver delivers them as pure data; they can never become SQL, whatever characters they contain.

\`\`\`javascript
// DO: $1 is a placeholder; the value travels separately
const result = await client.query(
  "SELECT * FROM staff WHERE last_name = $1",
  [lastName]
);
\`\`\`

Now "O'Brien" is just a surname. Parameter markers work for *values*, not for parts of the query's structure such as column names. If users choose a sort column, map their choice to a fixed **allowlist** so their input selects an option but never appears in the SQL.

## The same root cause in the browser: XSS

**Cross-site scripting (XSS)** is injection into a web page. Untrusted content is inserted into HTML in a way that lets the browser treat it as markup or script. Script that runs this way runs *as your site*: it can read what the user sees and act with their session.

\`\`\`javascript
// DON'T: the browser parses the review as HTML
reviewBox.innerHTML = review.text;

// DO: the review is always displayed as plain text
reviewBox.textContent = review.text;
\`\`\`

When text must be placed into HTML on the server, the defence is **output encoding**: replacing characters with special meaning, such as \`<\`, \`>\`, \`&\`, \`"\` and \`'\`, with harmless entities like \`&lt;\`, so the browser displays them instead of interpreting them. Modern frameworks and template engines encode by default; their escape hatches, such as React's \`dangerouslySetInnerHTML\`, deserve extra scrutiny in review. A **Content Security Policy** header adds a second layer by limiting which scripts a page may run.

:::warning Misconception: "We block words like DROP and <script>, so we're safe"
Blocklists try to guess every dangerous input, and attackers only need one gap. Script can run without a \`<script>\` tag, databases have different quoting rules, and blocking words breaks real data: someone called "Drop" or a product named "Select Blend". Separating data from code, with parameters and output encoding, removes the whole class of problem instead of chasing examples.
:::

:::example Worked example (fictional): a review feature
Kettle & Co.'s product page shows customer reviews with \`innerHTML\`. A tester on the team, working on their own local copy, submits a review containing \`<b>great</b>\` and sees bold text: proof that a stranger's text is being parsed as HTML. The fix is a one-line change to \`textContent\`, plus a CSP header as a backstop. The team also adds a unit test that a review containing angle brackets is displayed literally.
:::

## Input validation still helps

Checking that an age is a whole number between 0 and 130, or that a postcode has the right shape, catches mistakes and narrows what reaches your code. But validation is the second line of defence. The first line is never letting data be interpreted as code. [Secure Software Development](#/course/secure-software-development) covers command injection, ORMs and context-specific encoding in depth.`,
          keyTerms: [
            { term: "SQL injection", definition: "A flaw where input changes the structure of a SQL query because it was joined into the query text." },
            { term: "Parameterised query", definition: "A query whose values are sent separately from its structure, so they are always treated as data." },
            { term: "Output encoding", definition: "Converting special characters into safe representations for the context where data is displayed." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Build a parameterised, allowlisted query",
            prompt: `Write \`buildStaffSearch(lastName, sort)\`. It returns an object \`{ text, values }\` that a database driver would run, where \`text\` is the SQL and \`values\` holds the parameters.

- \`text\` must be exactly \`"SELECT id, first_name, last_name FROM staff WHERE last_name = $1 ORDER BY "\` followed by a column name.
- The surname must **never** appear in \`text\`; put it in \`values\` as the only element.
- \`sort\` chooses the column through the \`SORT_COLUMNS\` allowlist: \`"name"\` means \`last_name\` and \`"joined"\` means \`start_date\`. **Anything else**, including names inherited from \`Object.prototype\` such as \`"constructor"\`, falls back to \`last_name\`.`,
            starter: `const SORT_COLUMNS = { name: "last_name", joined: "start_date" };

function buildStaffSearch(lastName, sort) {
  // Vulnerable version: joins user input straight into the SQL text.
  const text = "SELECT id, first_name, last_name FROM staff WHERE last_name = '" + lastName + "' ORDER BY " + sort;
  return { text, values: [] };
}
`,
            solution: `const SORT_COLUMNS = { name: "last_name", joined: "start_date" };

function buildStaffSearch(lastName, sort) {
  const known = Object.prototype.hasOwnProperty.call(SORT_COLUMNS, sort);
  const column = known ? SORT_COLUMNS[sort] : "last_name";
  const text = "SELECT id, first_name, last_name FROM staff WHERE last_name = $1 ORDER BY " + column;
  return { text, values: [lastName] };
}
`,
            tests: [
              { name: "uses a $1 placeholder and the default column", check: "buildStaffSearch(\"O'Brien\", 'name').text === 'SELECT id, first_name, last_name FROM staff WHERE last_name = $1 ORDER BY last_name'" },
              { name: "passes the surname only as a value", check: "JSON.stringify(buildStaffSearch(\"O'Brien\", 'name').values) === JSON.stringify([\"O'Brien\"])" },
              { name: "the surname never appears in the SQL text", check: "!buildStaffSearch(\"Anne-Marie D'Souza\", 'joined').text.includes('Souza')" },
              { name: "maps 'joined' to start_date", check: "buildStaffSearch('Okafor', 'joined').text.endsWith('ORDER BY start_date')" },
              { name: "unknown sort values fall back to last_name", check: "buildStaffSearch('Okafor', 'salary DESC').text.endsWith('ORDER BY last_name')" },
              { name: "inherited property names are not on the allowlist", check: "buildStaffSearch('Okafor', 'constructor').text.endsWith('ORDER BY last_name')" },
            ],
            hints: [
              "Put lastName in the values array and write $1 in the SQL text instead.",
              "Look the sort key up in SORT_COLUMNS, and use \"last_name\" when it isn't there.",
              "SORT_COLUMNS[\"constructor\"] is not undefined, because plain objects inherit properties. Check with Object.prototype.hasOwnProperty.call(SORT_COLUMNS, sort).",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why does a parameterised query prevent SQL injection?",
              options: [
                "It encrypts the input before the database ever sees it",
                "It removes every quote character from the input value",
                "The value is sent apart from the SQL, so it is only ever data",
                "It rejects any input that contains SQL keywords such as DROP",
              ],
              answer: 2,
              feedback: [
                "Encryption isn't involved; the database receives the real value.",
                "Quotes are kept, so names like O'Brien work correctly.",
                "Correct: the structure of the query is fixed before the value arrives.",
                "No keyword filtering happens, and none is needed.",
              ],
              explain: "Parameterisation separates code from data, so no input, however crafted, can change the query's structure.",
            },
            {
              type: "scenario",
              scenario: "A comment feature uses `element.innerHTML = comment` to display comments. A teammate proposes rejecting any comment that contains the text `<script`.",
              prompt: "What is the better fix?",
              options: [
                "Serve the page over HTTPS so that no comment can be tampered with",
                "Store comments in a separate database from the rest of the site",
                "Display comments with textContent, or HTML-encode them first",
                "Extend the filter to reject every HTML tag name the team can find",
              ],
              answer: 2,
              feedback: [
                "HTTPS protects the connection, not how the page treats content.",
                "Where comments are stored doesn't change how the browser renders them.",
                "Correct: the text is then displayed rather than parsed as HTML.",
                "Script can run without tags you thought of, and filters miss variations.",
              ],
              explain: "XSS is fixed at output: render untrusted text as text, encoded for its context, and add CSP as a backstop.",
            },
          ],
          takeaways: [
            "Injection happens when untrusted input is mixed into code; SQL injection and XSS share this root cause.",
            "Use parameterised queries for values and allowlists for structural choices such as sort columns.",
            "Render untrusted text with textContent or output encoding; blocklists are not a defence.",
          ],
          resources: [
            { title: "Query Parameterization Cheat Sheet (OWASP)", url: "https://cheatsheetseries.owasp.org/cheatsheets/Query_Parameterization_Cheat_Sheet.html", note: "Parameterised query examples in many languages" },
            { title: "Cross Site Scripting Prevention Cheat Sheet (OWASP)", url: "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html", note: "Context-specific output encoding and other XSS defences" },
          ],
        },
        {
          id: "access-control-and-misconfiguration",
          title: "Broken access control and security misconfiguration",
          objectives: [
            "Recognise common ways access control breaks (A01)",
            "Enforce access on the server with deny-by-default rules",
            "Recognise common misconfigurations (A02) and how to prevent them",
          ],
          body: `The top two categories of the OWASP Top 10:2025 are **A01 Broken Access Control** and **A02 Security Misconfiguration**. Both are about decisions rather than clever attacks, which is good news: they are preventable with discipline.

## Broken access control

Access control is authorisation in practice: the rules that decide who can do what. It breaks in a few recurring ways:

- **Changing an identifier:** \`/invoices/1043\` becomes \`/invoices/1044\`, and the server returns someone else's invoice.
- **Reaching functions directly:** the admin menu is hidden, but \`/api/admin/users\` works for anyone logged in.
- **Trusting the client:** the request body includes \`"role": "admin"\` and the server copies every field into the user record. This is called *mass assignment*.
- **Relying on secrecy:** an export page is "protected" only by having an unusual URL.

:::warning Misconception: "Nobody will find that URL"
URLs leak through browser history, shared links, screenshots, server logs and analytics tools, and they can be discovered by systematic guessing. Hiding something is not the same as protecting it. Every request must be checked, whether or not you expect anyone to find the page.
:::

## Principles that prevent it

1. **Deny by default.** Access is refused unless a rule explicitly allows it. A new route with no rule should be inaccessible, not open.
2. **Enforce on the server, every time.** The front end can hide options, but only server-side checks count.
3. **Centralise the rules.** One well-tested authorisation function is easier to get right than checks scattered across fifty handlers.
4. **Check the object, not just the user.** Ask "may *this* user perform *this* action on *this* record?"
5. **Accept only the fields you expect.** Copy named fields from requests, never the whole body.
6. **Test with two accounts.** Log in as user A and try to read or change user B's data. Make it an automated test.

\`\`\`javascript
function canEditProject(user, project) {
  if (!user || !project) return false;   // deny by default
  if (user.role === "admin") return true;
  // owners may edit their own; a missing ID never counts as a match
  return user.id != null && project.ownerId === user.id;
}
\`\`\`

## Security misconfiguration

Misconfiguration means the software is capable of being secure but isn't set up that way. Common examples:

- **Default credentials** left unchanged on a database, router or admin dashboard.
- **Debug mode in production,** which shows stack traces, configuration values or an interactive console to anyone who triggers an error.
- **Publicly readable cloud storage** holding backups or customer files.
- **Unnecessary features left on:** sample apps, unused admin interfaces, directory listings or open ports.
- **Missing security headers,** such as Content-Security-Policy or Strict-Transport-Security.
- **Detailed error messages** that reveal internal paths, library versions or database queries.

The underlying cause is usually that configuration is done by hand, differs between environments, and is never reviewed.

:::example Worked example (fictional): a public backup
Larkfield Dental's website developer copies a nightly database backup to cloud storage so it can be downloaded easily, and sets the folder to "public" for convenience. Nobody notices for months. Nothing was "hacked"; the storage did exactly what it was told. The fixes are a private bucket with access granted to named accounts, a configuration check that flags public storage, and a review step for every infrastructure change.
:::

## Preventing misconfiguration

- **Make configuration repeatable.** Define servers and cloud resources in code (*infrastructure as code*) so every environment is built the same way and changes can be reviewed.
- **Harden the defaults.** Change default passwords, switch off debug mode, and remove features you don't use.
- **Separate environments.** Development conveniences such as verbose errors and test accounts must never reach production.
- **Show generic errors to users** ("Something went wrong, reference 7F3A") and keep the details in server logs.
- **Check automatically.** Configuration checks in your deployment pipeline and your cloud provider's security tools can flag public storage, open ports and missing headers before anyone else does.

[Secure Software Development](#/course/secure-software-development) goes further, with role and attribute-based models, object-level checks and how to test them.`,
          keyTerms: [
            { term: "Deny by default", definition: "Refusing access unless a rule explicitly allows it." },
            { term: "Mass assignment", definition: "Copying every field from a request into a stored object, letting clients set fields they should not control." },
            { term: "Security misconfiguration", definition: "Insecure settings, such as default passwords, debug mode in production or public storage." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Centralise an access check",
            prompt: `Write \`canViewInvoice(user, invoice)\` for an invoicing app. It must **deny by default** and allow access only when one of these rules applies:

- \`user.role === "admin"\`: may view any invoice
- \`user.role === "accountant"\`: may view invoices where \`invoice.companyId === user.companyId\`
- \`user.role === "customer"\`: may view invoices where \`invoice.customerId === user.id\`

Return \`false\` if \`user\` or \`invoice\` is missing, for any other role, and in every case not covered above. A missing ID never counts as a match, even when both sides are missing. Always return a boolean.`,
            starter: `function canViewInvoice(user, invoice) {
  // Current version: anyone logged in can see everything.
  return Boolean(user);
}
`,
            solution: `function canViewInvoice(user, invoice) {
  if (!user || !invoice) return false;
  if (user.role === "admin") return true;
  if (user.role === "accountant") return user.companyId != null && invoice.companyId === user.companyId;
  if (user.role === "customer") return user.id != null && invoice.customerId === user.id;
  return false;
}
`,
            tests: [
              { name: "admins can view any invoice", check: "canViewInvoice({ id: 1, role: 'admin' }, { customerId: 9, companyId: 5 }) === true" },
              { name: "customers can view their own invoices", check: "canViewInvoice({ id: 7, role: 'customer' }, { customerId: 7, companyId: 5 }) === true" },
              { name: "customers cannot view other customers' invoices", check: "canViewInvoice({ id: 7, role: 'customer' }, { customerId: 8, companyId: 5 }) === false" },
              { name: "accountants can view their company's invoices", check: "canViewInvoice({ id: 3, role: 'accountant', companyId: 5 }, { customerId: 8, companyId: 5 }) === true" },
              { name: "accountants cannot view other companies' invoices", check: "canViewInvoice({ id: 3, role: 'accountant', companyId: 6 }, { customerId: 8, companyId: 5 }) === false" },
              { name: "unknown roles are denied", check: "canViewInvoice({ id: 7, role: 'auditor' }, { customerId: 7, companyId: 5 }) === false" },
              { name: "missing user or invoice is denied", check: "canViewInvoice(null, { customerId: 7 }) === false && canViewInvoice({ id: 7, role: 'admin' }, null) === false" },
              { name: "missing IDs never match", check: "canViewInvoice({ role: 'customer' }, {}) === false && canViewInvoice({ role: 'accountant' }, {}) === false" },
            ],
            hints: [
              "Start with the guard clause: return false if either argument is missing.",
              "Handle each role explicitly, and finish with return false so anything unexpected is denied.",
              "Compare IDs with ===, so the result is always true or false. undefined === undefined is true, so first check that the user's ID exists: user.id != null.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A sign-up handler saves the user with `db.users.create(req.body)`. The form only has name, email and password fields.",
              prompt: "What is the risk?",
              options: [
                "Clients can add fields such as a role of admin, and the server saves them",
                "Passwords will be stored in plain text because of this line",
                "An attacker can make themselves an admin only by guessing a password",
                "None, because the form shows only three fields to the user",
              ],
              answer: 0,
              feedback: [
                "Correct: copying the whole body lets the client set fields it should never control (mass assignment).",
                "This line is about which fields are saved; password hashing is a separate concern.",
                "No password is needed: the attacker can add the role to their own sign-up request.",
                "The form doesn't limit what can be sent; anyone can craft a request directly.",
              ],
              explain: "Copy only the fields you expect, such as name and email, and set sensitive fields like role on the server.",
            },
            {
              type: "multi",
              prompt: "Which of these are security misconfigurations? Select all that apply.",
              options: [
                "Full stack traces shown to visitors in production",
                "A database still using its installer's default admin password",
                "Passwords stored as salted Argon2id hashes",
                "A login query built as a parameterised statement",
              ],
              answers: [0, 1],
              feedback: [
                "Yes: detailed errors leak internal information and should stay in server logs.",
                "Yes: default credentials are widely known and easy to try.",
                "No: that is the recommended way to store passwords, not a weakness.",
                "No: that is a correct defence against injection.",
              ],
              explain: "Misconfigurations are insecure settings rather than code flaws, such as verbose errors in production and unchanged default credentials. Argon2id hashing and parameterised queries are correct defences.",
            },
          ],
          takeaways: [
            "A01 Broken Access Control and A02 Security Misconfiguration top the 2025 list, and both are preventable with discipline.",
            "Enforce access control on the server, deny by default, centralise the rules and check the specific object.",
            "Prevent misconfiguration with repeatable, reviewed configuration, hardened defaults and generic error messages.",
          ],
          resources: [
            { title: "Authorization Cheat Sheet (OWASP)", url: "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html", note: "Patterns for enforcing access control" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "An internal export page at `/exports/x8k2q-all-customers` has no login check. The team says the URL is too obscure to guess.",
            prompt: "What is the best assessment?",
            options: [
              "Fine, because the URL contains random characters nobody could guess",
              "A misconfiguration that switching the site to HTTPS would fully fix",
              "Only a problem if the page is listed in the public sitemap",
              "Broken access control: URLs leak, so the server must check every request",
            ],
            answer: 3,
            feedback: [
              "Random-looking URLs still leak through history, logs and shared links.",
              "HTTPS encrypts traffic but doesn't decide who may view the page.",
              "Sitemaps are one way URLs leak among many.",
              "Correct: secrecy of a URL is not access control.",
            ],
            explain: "Every request for sensitive data needs a server-side authorisation check, whether or not the URL is hard to guess.",
          },
          {
            type: "code",
            language: "python",
            prompt: "Complete this sqlite3 call so the category is passed as a parameter rather than joined into the SQL.",
            code: `cur.execute("SELECT name FROM products WHERE category = ____", (category,))`,
            accept: ["?"],
            explain: "Python's sqlite3 module uses ? as its parameter marker. The value in the tuple is sent separately and is always treated as data.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "This search handler is vulnerable to SQL injection. Click the line that causes it.",
            code: `app.get("/search", async (req, res) => {
  const term = String(req.query.q || "");
  const sql = "SELECT name, price FROM products WHERE name LIKE '%" + term + "%'";
  const rows = await db.query(sql);
  res.json(rows);
});`,
            answerLine: 3,
            fix: "  const sql = \"SELECT name, price FROM products WHERE name LIKE $1\"; // then db.query(sql, [\"%\" + term + \"%\"])",
            explain: "Joining the search term into the SQL text lets input change the query's structure. Use a parameter marker and pass the value separately.",
          },
          {
            type: "single",
            prompt: "In the OWASP Top 10:2025, which category covers a vulnerable, unmaintained library or a tampered package in your build?",
            options: [
              "A02 Security Misconfiguration",
              "A03 Software Supply Chain Failures",
              "A06 Insecure Design",
              "A09 Security Logging and Alerting Failures",
            ],
            answer: 1,
            feedback: [
              "Misconfiguration is about your own settings, not the code you depend on.",
              "Correct: A03 covers the libraries, tools and build processes you depend on.",
              "Insecure design is a flaw in your own design.",
              "Logging failures are about detecting attacks, not dependencies.",
            ],
            explain: "A03 Software Supply Chain Failures broadens the older 'vulnerable components' idea to the whole chain of code and tools you rely on.",
          },
          {
            type: "multi",
            prompt: "Which changes reduce the risk of broken access control? Select all that apply.",
            options: [
              "Hide the admin link from users who are not admins",
              "Check on the server that the user may act on this specific record",
              "Write automated tests where user A tries to read user B's data",
              "Deny any route by default unless a rule explicitly allows it",
            ],
            answers: [1, 2, 3],
            feedback: [
              "Hiding links improves the interface but enforces nothing.",
              "Yes: object-level checks on the server are the core defence.",
              "Yes: tests with two accounts catch missing checks before release.",
              "Yes: new routes are safe until someone grants access.",
            ],
            explain: "Access control is enforced on the server, per object, by default, and verified by tests. Interface changes alone don't count.",
          },
          {
            type: "order",
            prompt: "Order the steps from first to last as a well-built web application handles a request to change a record.",
            items: [
              "The server identifies the user from their session (authentication)",
              "The server checks the user may perform this action on this record (authorisation)",
              "The change is written with a parameterised query",
              "The result is encoded for the context where the page displays it",
            ],
            explain: "The server must know who is asking before it can decide what they may do. The ownership check may itself need to read the record, but no change is made and no data is returned until it passes. Output encoding is applied last, as the result is placed into the page.",
          },
          {
            type: "short",
            prompt: "In two or three sentences, explain why parameterised queries are a better defence against SQL injection than blocking words like DROP or SELECT.",
            modelAnswer:
              "A blocklist tries to recognise every dangerous input, which is impossible because there are endless variations and encodings, and it also breaks legitimate data that happens to contain those words. Parameterised queries send the SQL structure and the values separately, so input can never become SQL at all. That removes the whole class of problem instead of chasing examples.",
            keyPoints: [
              "Blocklists miss variations and break legitimate data",
              "Parameters keep the query structure and values separate",
              "Input can then never be interpreted as SQL",
            ],
          },
        ],
      },
    },
    {
      id: "data-and-privacy",
      title: "Protecting data and privacy",
      summary: "Choosing correctly between encoding, hashing and encryption, what HTTPS and certificates really guarantee, and the privacy principles that decide what data you should hold at all.",
      lessons: [
        {
          id: "encoding-hashing-encryption",
          title: "Encoding, hashing and encryption",
          objectives: [
            "Distinguish encoding, hashing and encryption by purpose and reversibility",
            "Explain the properties of a cryptographic hash and where hashing is appropriate",
            "Recognise when hashing does not anonymise data",
          ],
          body: `Three tools are confused with each other constantly, sometimes in production code: **encoding**, **hashing** and **encryption**. They do completely different jobs, and picking the wrong one is a common source of serious vulnerabilities, grouped under **A04 Cryptographic Failures** in the OWASP Top 10:2025.

## Encoding: changing format, not hiding anything

**Encoding** represents data in a different format so it can be transported or stored safely. Base64, URL encoding (\`%20\` for a space) and hexadecimal are all encodings. Encoding has **no key** and **no secrecy**: anyone can reverse it.

\`\`\`python
import base64

encoded = base64.b64encode(b"admin:secret").decode()
print(encoded)                              # YWRtaW46c2VjcmV0
print(base64.b64decode(encoded).decode())   # admin:secret
\`\`\`

This exact pattern is how HTTP Basic authentication sends a username and password: Base64-encoded, not encrypted. That is why it must only ever be used over HTTPS.

:::warning Misconception: "It's Base64, so it's encrypted"
Strings like \`YWRtaW46c2VjcmV0\` look scrambled, but any developer tool decodes them instantly. If you find credentials or personal data "protected" by Base64 in a config file, a cookie or a URL, treat them as plain text.
:::

## Hashing: a one-way fingerprint

A **cryptographic hash function** turns input of any size into a fixed-size output called a **digest**. Good hash functions such as SHA-256 (from the SHA-2 family) and SHA-3 are:

- **Deterministic:** the same input always gives the same digest.
- **One-way:** given a digest, you can't feasibly work out the input, except by guessing inputs and comparing.
- **Collision-resistant:** it is infeasible to find two different inputs with the same digest.
- **Sensitive to change:** a tiny change to the input changes the digest completely.

\`\`\`python
import hashlib

print(hashlib.sha256(b"hello").hexdigest())
# 2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824
print(hashlib.sha256(b"hello!").hexdigest())
# ce06092fb948d9ffac7d1a376e404b26b7575bcc11ee05a4615fef4fec3a308b
\`\`\`

Hashes are ideal for **integrity**: checking that a downloaded file matches the published digest, detecting changes to files, and as a building block inside digital signatures. MD5 and SHA-1 are broken for collision resistance and shouldn't be used for security purposes. For passwords, only a deliberately slow, salted password hash such as Argon2id is acceptable, as you saw in the identity module.

There is one important trap. "One-way" only means you can't *reverse* the function. If the possible inputs are few, an attacker can simply hash them all.

:::example Worked example (fictional): "anonymised" phone numbers
A delivery start-up shares a list of hashed customer phone numbers with a marketing partner, describing it as anonymised. But phone numbers in one country follow a known pattern with a limited number of possibilities, so the partner could hash every possible number and match the list back to real numbers. **Hashing low-variety data does not anonymise it.** At best it is *pseudonymised*, which privacy law still treats as personal data.
:::

## Encryption: secrecy with a key

**Encryption** transforms readable data (*plaintext*) into unreadable data (*ciphertext*) using a **key**. Only someone with the right key can decrypt it. Encryption provides **confidentiality**, and it is designed to be reversed by the right people.

Use encryption when data must be read again later by someone authorised: files in a backup, data travelling over a network, a database field such as a bank account number that the business genuinely needs. The security then rests on protecting the key. Encryption alone doesn't always detect tampering, so choose *authenticated encryption*, such as AES-GCM, which protects integrity as well.

## Choosing between them

| Tool | Reversible? | Needs a key? | Use it for |
|---|---|---|---|
| Encoding | Yes, by anyone | No | Moving data safely through systems that expect text |
| Hashing | No | No | Integrity checks; passwords only with a slow, salted algorithm |
| Encryption | Yes, with the key | Yes | Keeping data confidential while still being able to read it |

A quick test: *does anyone need to get the original back?* If nobody does, as with passwords, hash. If an authorised party does, encrypt. If the goal is only to make the data fit a format, encode, and remember that encoding protects nothing. [Applied Cryptography Fundamentals](#/course/applied-cryptography-fundamentals) explains how each of these works inside.`,
          keyTerms: [
            { term: "Base64", definition: "An encoding that represents binary data as text; anyone can decode it." },
            { term: "Digest", definition: "The fixed-size output of a hash function." },
            { term: "Ciphertext", definition: "Encrypted data that can only be read by decrypting it with the right key." },
            { term: "Pseudonymisation", definition: "Replacing identifiers with other values in a way that can still be linked back to a person with extra information." },
          ],
          exercise: {
            type: "predict",
            title: "Is this token protected?",
            language: "python",
            code: `import base64

# Found in a shared configuration file, labelled "encrypted support login"
token = "c3VwcG9ydDpTcHJpbmctTWVhZG93LUxhbnRlcm4="
print(base64.b64decode(token).decode())`,
            prompt: "What does this program print? Don't decode it by hand: use any Base64 decoder, such as Python or `atob(\"...\")` in your browser's console, and type the result. Notice that you never need a key.",
            accept: ["support:Spring-Meadow-Lantern"],
            explain:
              "Base64 decoding needs no key, so the \"encrypted\" login is really a username and password in plain sight: support and Spring-Meadow-Lantern. Anyone who can read the configuration file has the credential. Treat it as exposed: rotate the password and move the secret into a secrets manager.",
          },
          check: [
            {
              type: "single",
              prompt: "A team wants to let users check that a downloaded installer hasn't been altered. Which tool fits?",
              options: [
                "Base64-encoding the installer before publishing it",
                "Encrypting the installer with a key that only the team holds",
                "Publishing the installer's SHA-256 digest on a trusted page",
                "Hashing the installer with MD5, because MD5 is quick to compute",
              ],
              answer: 2,
              feedback: [
                "Encoding changes format; it doesn't detect tampering.",
                "Users would need the key to install it, and encryption alone isn't an integrity check for them.",
                "Correct: users hash the download and compare it with the published digest.",
                "MD5 is broken for collision resistance and shouldn't be used for security.",
              ],
              explain: "Integrity checks are a job for a modern hash such as SHA-256, published somewhere the attacker can't also change. A digital signature is stronger still.",
            },
            {
              type: "scenario",
              scenario: "A developer proposes storing customers' bank account numbers hashed with SHA-256, because \"hashing is secure\". The payroll team needs to read the numbers to make payments.",
              prompt: "What is the right advice?",
              options: [
                "Hash them with a slow password hash such as Argon2id instead of SHA-256",
                "Encrypt them, because payroll needs the real numbers",
                "Base64-encode them so they are no longer readable in the database",
                "Store them as plain text, because payroll needs to read them",
              ],
              answer: 1,
              feedback: [
                "A slower hash is still one-way, so payroll still couldn't read the numbers.",
                "Correct: when authorised people need the original, encryption with good key management is the tool.",
                "Encoding provides no protection at all.",
                "Plain text exposes every number to anyone who reads the database.",
              ],
              explain: "Ask whether anyone needs the original back. Payroll does, so this is a job for encryption, not hashing.",
            },
          ],
          takeaways: [
            "Encoding changes format and protects nothing; Base64 is not encryption.",
            "Hashing is one-way and suits integrity checks; use SHA-256 or SHA-3, never MD5 or SHA-1, and hashing low-variety data does not anonymise it.",
            "Encryption is reversible with a key: use it when authorised people need the original.",
          ],
          resources: [
            { title: "Cryptographic Storage Cheat Sheet (OWASP)", url: "https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html", note: "When and how to encrypt stored data" },
            { title: "Python hashlib documentation", url: "https://docs.python.org/3/library/hashlib.html", note: "The standard library's hash functions" },
          ],
        },
        {
          id: "certificates-tls-and-safe-crypto",
          title: "HTTPS, certificates and using crypto safely",
          objectives: [
            "Explain what HTTPS protects and what it does not",
            "Describe how certificates and chains of trust let a browser authenticate a site",
            "Check a TLS configuration and recognise unsafe shortcuts such as disabling verification",
          ],
          body: `**HTTPS** is HTTP sent over **TLS** (Transport Layer Security). TLS gives a connection three properties: **confidentiality** (eavesdroppers can't read it), **integrity** (tampering is detected) and **server authentication** (you are talking to the site you asked for, not someone in between). The third property is the one people forget, and it depends entirely on certificates.

## What HTTPS does not do

HTTPS protects data *in transit*. It says nothing about whether the site is honest, whether its database is secure, or whether its code has injection flaws. A phishing site can have a perfectly valid certificate for its own lookalike domain. The padlock means "your connection to *this* domain is private", not "this site is safe". Some browsers, including Chrome, have replaced the padlock with a neutral settings icon, partly because people misread it as a sign of trust.

## Certificates and chains of trust

A **certificate** is a document that says, in effect, "this public key belongs to \`shop.example.com\`". It is digitally signed by a **certificate authority (CA)**, an organisation that checks the requester controls the domain before signing. Certificates follow the X.509 standard (RFC 5280).

Your operating system and browser ship with a list of trusted **root certificates**. Roots usually sign **intermediate** certificates, which in turn sign website certificates. When you connect, the browser checks that the chain leads to a trusted root with valid signatures, that the name matches the site you asked for, and that the certificate is within its validity dates. If any check fails, you get a full-page warning. Don't train yourself or your users to click through these warnings: they are exactly what stops someone in the middle of the connection.

Certificates expire, and expired certificates cause outages. Automate renewal: many CAs, including the free Let's Encrypt service, support the ACME protocol, which lets servers request and renew certificates automatically.

## A good TLS configuration

- **TLS 1.3** (RFC 9846, which replaced RFC 8446 in 2026) preferred; **TLS 1.2** acceptable with modern cipher suites.
- **SSL, TLS 1.0 and TLS 1.1 disabled.** They have known weaknesses.
- **HSTS** (HTTP Strict Transport Security, RFC 6797): a response header such as \`Strict-Transport-Security: max-age=31536000; includeSubDomains\` tells browsers to use only HTTPS for your site, so a user can't be quietly downgraded to plain HTTP.
- **Certificates renewed automatically**, with monitoring that warns well before expiry.

## The most dangerous shortcut

When a developer hits a certificate error in code, a search will quickly suggest switching verification off:

\`\`\`python
# DON'T: this accepts any certificate from anyone
requests.get("https://api.partner.example/orders", verify=False)
\`\`\`

With verification off, the connection is still encrypted, but you no longer know *who* you are encrypting to. Anyone who can intercept traffic can present their own certificate and read or change everything. Fix the real cause instead: an incomplete chain on the server, an expired certificate, the wrong hostname, or a private CA that needs to be trusted explicitly.

:::warning Misconception: "Our own encryption algorithm is secret, so it's extra secure"
**Kerckhoffs's principle** says a system should stay secure even if everything about it except the key is public. Standard algorithms have survived years of public scrutiny. A home-made scheme has had none, and secrets about *how* it works tend to leak. Cryptography also fails in ways that don't show up in tests: code that encrypts and decrypts correctly can still be insecure.
:::

## Using crypto safely

- **Use standard protocols and libraries:** TLS for data in transit, a password-hashing library for passwords, and a well-reviewed library such as libsodium or your platform's API for encrypting data, using authenticated encryption (for example AES-GCM).
- **Use a secure random generator** for tokens and keys: Python's \`secrets\` module, \`crypto.randomBytes()\` in Node.js or \`crypto.getRandomValues()\` in browsers, never \`Math.random()\`.
- **Protect the keys.** Encryption is only as strong as the key management behind it.

:::example Worked example (fictional): a quarterly TLS check
Spokes Co-op's volunteer reviews the booking site's settings each quarter. This time she finds TLS 1.0 still enabled for an old card reader that was replaced last year, no HSTS header, and a certificate renewed by hand that expires in nine days. She disables TLS 1.0, adds HSTS, and switches the site to automatic renewal. You will write a function that performs this kind of check.
:::`,
          keyTerms: [
            { term: "TLS", definition: "Transport Layer Security: the protocol that provides confidentiality, integrity and server authentication for HTTPS." },
            { term: "Certificate authority (CA)", definition: "An organisation trusted to sign certificates after checking that the requester controls the domain." },
            { term: "HSTS", definition: "HTTP Strict Transport Security: a header telling browsers to use only HTTPS for a site." },
            { term: "Kerckhoffs's principle", definition: "A system should remain secure even if everything about it except the key is public." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Review a TLS configuration",
            prompt: `Write \`check_tls(config, today)\`. \`config\` is a dictionary describing a web server; \`today\` is a \`datetime.date\`. Return a **list of problem codes**, in this order, or an empty list:

- \`"legacy_protocol"\` if \`config["protocols"]\` contains any of \`"SSLv3"\`, \`"TLSv1.0"\` or \`"TLSv1.1"\`
- \`"no_modern_protocol"\` if it contains neither \`"TLSv1.2"\` nor \`"TLSv1.3"\`
- \`"missing_hsts"\` if \`config.get("hsts_max_age", 0)\` is 0 or less
- \`"cert_expiring"\` if the certificate's expiry date \`config["cert_expires"]\` (an ISO date string such as \`"2027-03-01"\`) is **fewer than 30 days** after \`today\`, including dates already in the past
- \`"verification_disabled"\` if \`config.get("verify_upstream_certs", True)\` is \`False\``,
            starter: `import datetime

GOOD = {
    "protocols": ["TLSv1.2", "TLSv1.3"],
    "hsts_max_age": 31536000,
    "cert_expires": "2027-03-01",
    "verify_upstream_certs": True,
}

def check_tls(config, today):
    problems = []
    # Only looks for SSLv3. Add the other checks.
    if "SSLv3" in config["protocols"]:
        problems.append("legacy_protocol")
    return problems

print(check_tls(GOOD, datetime.date(2026, 12, 16)))
`,
            solution: `import datetime

GOOD = {
    "protocols": ["TLSv1.2", "TLSv1.3"],
    "hsts_max_age": 31536000,
    "cert_expires": "2027-03-01",
    "verify_upstream_certs": True,
}

LEGACY = {"SSLv3", "TLSv1.0", "TLSv1.1"}
MODERN = {"TLSv1.2", "TLSv1.3"}

def check_tls(config, today):
    problems = []
    protocols = set(config["protocols"])
    if protocols & LEGACY:
        problems.append("legacy_protocol")
    if not protocols & MODERN:
        problems.append("no_modern_protocol")
    if config.get("hsts_max_age", 0) <= 0:
        problems.append("missing_hsts")
    expires = datetime.date.fromisoformat(config["cert_expires"])
    if (expires - today).days < 30:
        problems.append("cert_expiring")
    if config.get("verify_upstream_certs", True) is False:
        problems.append("verification_disabled")
    return problems

print(check_tls(GOOD, datetime.date(2026, 12, 16)))
`,
            tests: [
              { name: "a good configuration has no problems", check: "check_tls(GOOD, datetime.date(2026, 12, 16)) == []" },
              { name: "TLS 1.0 is flagged as legacy", check: "check_tls(dict(GOOD, protocols=['TLSv1.0', 'TLSv1.2']), datetime.date(2026, 12, 16)) == ['legacy_protocol']" },
              { name: "only legacy protocols gives two problems in order", check: "check_tls(dict(GOOD, protocols=['TLSv1.1']), datetime.date(2026, 12, 16)) == ['legacy_protocol', 'no_modern_protocol']" },
              { name: "a missing HSTS setting is flagged", check: "check_tls({k: v for k, v in GOOD.items() if k != 'hsts_max_age'}, datetime.date(2026, 12, 16)) == ['missing_hsts']" },
              { name: "a certificate expiring in 29 days is flagged but 30 days is not", check: "check_tls(GOOD, datetime.date(2027, 1, 31)) == ['cert_expiring'] and check_tls(GOOD, datetime.date(2027, 1, 30)) == []" },
              { name: "an expired certificate, HSTS set to 0 and SSLv3 are all flagged", check: "check_tls(dict(GOOD, protocols=['SSLv3', 'TLSv1.2'], hsts_max_age=0), datetime.date(2027, 4, 1)) == ['legacy_protocol', 'missing_hsts', 'cert_expiring']" },
              { name: "disabled upstream verification is flagged", check: "check_tls(dict(GOOD, verify_upstream_certs=False), datetime.date(2026, 12, 16)) == ['verification_disabled']" },
            ],
            hints: [
              "Sets make the protocol checks short: protocols & LEGACY is non-empty when any legacy protocol is present.",
              "datetime.date.fromisoformat turns \"2027-03-01\" into a date; subtracting two dates gives a timedelta with a .days attribute.",
              "Append the codes in the order listed so the tests' expected lists match.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "Calls to a partner's API fail with a certificate verification error. A teammate's pull request adds `verify=False` to the request \"to unblock the release\".",
              prompt: "What should happen?",
              options: [
                "Approve it, because the traffic is still encrypted",
                "Reject it and fix the real cause of the verification error",
                "Approve it for production only, where the network is already trusted",
                "Approve it with a comment saying the change is temporary",
              ],
              answer: 1,
              feedback: [
                "Encryption to an unknown party is worthless: anyone in the middle can present their own certificate.",
                "Correct: verification is what proves who you are talking to, so fix why it fails.",
                "Production is exactly where an interception would do the most harm.",
                "Temporary security exceptions tend to become permanent.",
              ],
              explain: "Disabling verification removes server authentication. Diagnose the chain, hostname, expiry or trust store problem instead.",
            },
            {
              type: "single",
              prompt: "A shopping site shows a valid padlock. What does that tell you?",
              options: [
                "The connection to this domain is encrypted and its certificate checks out",
                "The shop has passed a security audit and is safe to buy from",
                "The shop's database is encrypted and protected from attackers",
                "The site cannot be a phishing site, because phishing sites lack certificates",
              ],
              answer: 0,
              feedback: [
                "Correct: HTTPS protects the connection and authenticates the domain, nothing more.",
                "Certificates don't involve any audit of the business.",
                "HTTPS says nothing about how data is stored on the server.",
                "Phishing sites can and do obtain valid certificates for their own domains.",
              ],
              explain: "The padlock is about the connection and the domain name. Whether the site is trustworthy is a separate question.",
            },
          ],
          takeaways: [
            "HTTPS gives confidentiality, integrity and server authentication in transit, not a guarantee the site is honest.",
            "Prefer TLS 1.3, allow TLS 1.2, disable older versions, send HSTS and automate certificate renewal.",
            "Never disable certificate verification; use standard libraries, a secure random generator and protect your keys.",
          ],
          resources: [
            { title: "RFC 9846: TLS 1.3", url: "https://www.rfc-editor.org/rfc/rfc9846", note: "The specification of TLS version 1.3" },
            { title: "Transport Layer Security Cheat Sheet (OWASP)", url: "https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html", note: "Practical guidance on configuring TLS" },
            { title: "Let's Encrypt documentation", url: "https://letsencrypt.org/docs/", note: "How a free, automated certificate authority issues and renews certificates" },
          ],
        },
        {
          id: "privacy-and-data-protection",
          title: "Privacy and data protection",
          objectives: [
            "Recognise personal data, including data that identifies someone indirectly",
            "Apply data minimisation, purpose limitation and retention limits to a real form",
            "Explain consent as one of several lawful bases and what privacy by design means",
          ],
          body: `Security and privacy overlap but are not the same. **Security** protects data from people who shouldn't have it. **Privacy** asks whether *you* should have it in the first place, what you may do with it, and for how long. A perfectly secured database of information you had no reason to collect is still a privacy problem.

This lesson uses the EU **General Data Protection Regulation (GDPR)** as a reference point because its principles are clear and widely copied. Obligations depend on your jurisdiction and circumstances, and this lesson is not legal advice.

## What counts as personal data

**Personal data** is any information relating to an identified or identifiable living person. That includes the obvious, such as names, email addresses and phone numbers, but also indirect identifiers: a device ID, an IP address, a customer number, or a combination such as postcode, date of birth and job title that together single someone out. Some kinds, such as health data, are treated as **special category** data and need extra protection.

## The core principles

Article 5 of the GDPR sets out principles that make good practice anywhere:

- **Lawfulness, fairness and transparency:** have a lawful reason, and tell people plainly what you do with their data.
- **Purpose limitation:** collect data for a specified purpose and don't quietly reuse it for something unrelated.
- **Data minimisation:** collect only what is necessary for that purpose.
- **Accuracy:** keep it correct and let people fix it.
- **Storage limitation (retention):** keep it no longer than needed, then delete or anonymise it.
- **Integrity and confidentiality:** protect it with appropriate security (Article 32 covers security of processing).
- **Accountability:** be able to show how you comply.

## Consent is one lawful basis, not the only one

Many people think every use of personal data needs consent. In fact the GDPR lists six lawful bases, including performing a contract with the person, meeting a legal obligation, and legitimate interests. Processing an order's delivery address is necessary for the contract; it doesn't need a consent checkbox. **Consent** fits optional extras, such as a marketing newsletter, and it must be freely given, specific, informed and unambiguous, and as easy to withdraw as to give.

:::warning Misconception: "If we encrypt it, we can collect anything"
Encryption reduces the harm if data leaks, but it doesn't make unnecessary collection lawful or fair, and encrypted data is still decrypted to be used. Minimisation comes first: data you never collect can't be leaked, misused, subpoenaed or mishandled.
:::

## Privacy by design and by default

Article 25 asks for **data protection by design and by default**: build privacy into systems from the start, and make the most private option the default. In practice:

- Optional fields are optional, and sharing settings start at "private".
- Analytics use aggregate or pseudonymised data where possible.
- Retention periods are written down and enforced automatically.
- Access to personal data follows least privilege, and is logged.

:::example Worked example (fictional): a booking form
Spokes Co-op's repair booking form asks for name, email, phone, home address, date of birth, gender and bike details, plus a pre-ticked box for the newsletter. Applying the principles: name, one contact method and bike details are needed to book and complete a repair. Date of birth and gender serve no purpose, so they go. The address is needed only for the optional collection service, so it appears only when that is chosen. The newsletter becomes an unticked, separate opt-in, because it is a different purpose. Bookings are deleted 18 months after the repair unless there is a warranty claim, and the retention rule is written into the privacy notice.
:::

## When things go wrong

Under the GDPR, a personal data breach must be reported to the supervisory authority within 72 hours of becoming aware of it where feasible, unless it is unlikely to put people at risk (Article 33), and people must be told directly when the risk to them is high (Article 34). That is one more reason to know what personal data you hold and where. [Digital Forensics and Incident Response](#/course/digital-forensics-incident-response) covers breach notification in more depth, and the [Privacy-Aware Learning Analytics](#/course/privacy-aware-learning-analytics) course applies these ideas to education data.`,
          keyTerms: [
            { term: "Personal data", definition: "Any information relating to an identified or identifiable living person, directly or indirectly." },
            { term: "Purpose limitation", definition: "Using personal data only for the specified purpose it was collected for." },
            { term: "Storage limitation", definition: "Keeping personal data no longer than necessary for its purpose." },
            { term: "Privacy by design and by default", definition: "Building privacy into systems from the start and making the most private settings the default." },
          ],
          exercise: {
            type: "classify",
            title: "Minimise a booking form",
            prompt: "A bike repair co-op's booking form exists so customers can book a repair and be contacted about it. Sort each field by how the co-op should treat it.",
            categories: ["Needed for the booking", "Different purpose: separate opt-in", "Not needed: don't collect"],
            items: [
              { text: "Customer's name", category: "Needed for the booking" },
              { text: "One contact method (email or phone)", category: "Needed for the booking" },
              { text: "Bike make and a description of the fault", category: "Needed for the booking" },
              { text: "Sign-up for the monthly newsletter", category: "Different purpose: separate opt-in" },
              { text: "Permission to post a photo of the repaired bike online", category: "Different purpose: separate opt-in" },
              { text: "Date of birth", category: "Not needed: don't collect" },
              { text: "Gender", category: "Not needed: don't collect" },
              { text: "Passport number \"for security\"", category: "Not needed: don't collect" },
            ],
            explain:
              "Data minimisation keeps only what the booking purpose needs: who the customer is, how to reach them and what to fix. Marketing and social media posts are different purposes, so purpose limitation says to ask separately with an unticked, optional choice. Date of birth, gender and identity documents serve no booking purpose, and collecting them only adds risk: a passport number would make a breach far more harmful without making the booking any safer.",
          },
          check: [
            {
              type: "multi",
              prompt: "Which of these can be personal data? Select all that apply.",
              options: [
                "A customer number linked to an account",
                "An IP address recorded in a web server log",
                "The total number of bookings made last month",
                "A postcode combined with a date of birth and job title",
              ],
              answers: [0, 1, 3],
              feedback: [
                "Yes: it relates to an identifiable person through the account.",
                "Yes: an IP address can identify a person, especially combined with other data.",
                "No: an aggregate count about no particular person is not personal data.",
                "Yes: together these can single out one individual.",
              ],
              explain: "Personal data includes indirect identifiers and combinations that single someone out, not just names.",
            },
            {
              type: "scenario",
              scenario: "A shop's checkout has a single pre-ticked box: \"I agree to the terms and to receive marketing emails\". The shop says this is consent for marketing.",
              prompt: "What is wrong with this approach?",
              options: [
                "Nothing, because the customer could have unticked the box if they wished",
                "Consent must be a separate, unticked, freely given choice",
                "Marketing emails never need any lawful basis at all",
                "The box is fine as long as the page links to the privacy notice",
              ],
              answer: 1,
              feedback: [
                "Pre-ticked boxes don't give clear, affirmative consent.",
                "Correct: bundling marketing with the terms and pre-ticking the box means consent isn't specific or freely given.",
                "Using personal data for marketing still needs a lawful basis.",
                "A privacy notice informs people, but it doesn't turn a bundled, pre-ticked box into consent.",
              ],
              explain: "Valid consent is specific, informed, unambiguous and freely given, so it can't be bundled into the terms or pre-ticked.",
            },
          ],
          takeaways: [
            "Privacy asks whether you should hold data at all; personal data includes indirect identifiers.",
            "Apply purpose limitation, data minimisation and retention limits; consent is one of several lawful bases.",
            "Build privacy in by design and by default, and know what you hold so you can respond to a breach.",
          ],
          resources: [
            { title: "GDPR official text (EUR-Lex)", url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj", note: "The full text of Regulation (EU) 2016/679, including Articles 5, 25, 32, 33 and 34" },
            { title: "NIST Privacy Framework", url: "https://www.nist.gov/privacy-framework", note: "A voluntary framework for managing privacy risk" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A configuration file contains `password: c2VjcmV0LXZhbHVl` with a comment saying the value is encrypted.",
            prompt: "How should you treat this value?",
            options: [
              "As safe, because the value no longer looks like the original password",
              "As plain text: it is Base64, which anyone can decode without a key",
              "As safely hashed, because it has a fixed length",
              "As encrypted, but rotate the key once a year to be careful",
            ],
            answer: 1,
            feedback: [
              "Looking scrambled is not protection.",
              "Correct: Base64 is an encoding with no key; the value is exposed.",
              "Base64 output length depends on the input, and it is reversible.",
              "There is no key involved: it is not encryption at all.",
            ],
            explain: "Encoding provides no secrecy. Rotate the credential and store it in a secrets manager.",
          },
          {
            type: "single",
            prompt: "Which configuration is the best current choice for a public website?",
            options: [
              "TLS 1.0, 1.1 and 1.2 enabled for the widest compatibility",
              "TLS 1.2 and 1.3 enabled, older versions off, HSTS sent",
              "TLS 1.2 and 1.3 on the login page, plain HTTP elsewhere",
              "TLS 1.3 only, with certificate verification switched off",
            ],
            answer: 1,
            feedback: [
              "TLS 1.0 and 1.1 have known weaknesses and should be disabled.",
              "Correct: modern versions only, plus HSTS to prevent downgrades.",
              "Every page needs HTTPS; session cookies travel on all of them.",
              "Clients must verify certificates; switching that off removes authentication.",
            ],
            explain: "Prefer TLS 1.3, allow 1.2 with modern suites, disable older versions and send HSTS.",
          },
          {
            type: "fill",
            prompt: "The privacy principle of collecting only the personal data necessary for a stated purpose is called data ____.",
            accept: ["minimisation", "minimization"],
            explain: "Data minimisation (Article 5 of the GDPR) means collecting and keeping only what the purpose needs.",
          },
          {
            type: "debug",
            language: "python",
            prompt: "This function generates password-reset tokens. Click the line that makes the tokens unsafe.",
            code: `import random
import secrets

def make_reset_token():
    return "".join(random.choice("abcdefghijklmnopqrstuvwxyz0123456789") for _ in range(32))`,
            answerLine: 5,
            fix: "    return secrets.token_urlsafe(32)",
            explain: "The random module is not designed to be unpredictable, so its output can be predicted. Security tokens must come from a cryptographically secure generator such as the secrets module.",
          },
          {
            type: "multi",
            prompt: "A team is designing a new customer feedback form with privacy by design and by default. Which choices fit? Select all that apply.",
            options: [
              "Make the name field optional, since feedback can be anonymous",
              "Set an automatic deletion date for feedback after a fixed period",
              "Leave the marketing opt-in box unticked by default",
              "Collect date of birth now in case it becomes useful later",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes: collect identifying data only where needed.",
              "Yes: retention limits enforced automatically are privacy by design.",
              "Yes: the most private option is the default.",
              "No: collecting data for a possible future use breaks minimisation and purpose limitation.",
            ],
            explain: "Privacy by design and default means minimal collection, automatic retention limits and private defaults.",
          },
          {
            type: "order",
            prompt: "Order these from least to most protection for a stored bank account number that payroll staff must read.",
            items: [
              "Stored Base64-encoded in a table that every employee can read",
              "Stored Base64-encoded in a table that only payroll staff can read",
              "Encrypted in that payroll-only table, with the key in the same table",
              "Encrypted, with the key in a separate key management service and access logged",
            ],
            explain: "Base64 hides nothing, so in the first two only the access rule protects the number. Encryption adds a little, but not much if the key sits next to the data. Keeping keys in a separate, access-controlled service is the strongest of these, because a database copy alone reveals nothing.",
          },
          {
            type: "short",
            prompt: "A marketing manager says hashed email addresses are anonymous, so they can be shared freely with partners. In two or three sentences, explain the problem.",
            modelAnswer:
              "Hashing is deterministic, so anyone who has a list of email addresses can hash them and match the hashes, which re-identifies the people. Hashed identifiers are therefore at best pseudonymised, and pseudonymised data is still personal data under laws such as the GDPR. Sharing it still needs a lawful basis, a clear purpose and minimisation.",
            keyPoints: [
              "The same input always produces the same hash, so hashes can be matched",
              "Hashed identifiers are pseudonymised, not anonymous",
              "Pseudonymised data is still personal data and needs a lawful basis to share",
            ],
          },
        ],
      },
    },
    {
      id: "secure-operations",
      title: "Secure operations and response",
      summary: "Logging what matters, monitoring and tested backups, the first hour of an incident, reporting vulnerabilities responsibly, and working ethically and lawfully in security.",
      lessons: [
        {
          id: "logging-monitoring-backups",
          title: "Logging, monitoring and backups",
          objectives: [
            "Decide which security events to log and what must never be logged",
            "Protect logs from tampering and log injection, and turn them into useful alerts",
            "Design backups with the 3-2-1 rule, an offline or immutable copy, and regular restore tests",
          ],
          body: `Prevention eventually fails somewhere. When it does, two things decide how bad the outcome is: whether you **notice** quickly, and whether you can **recover**. Logging and monitoring give you the first; backups give you the second. Missing either is serious enough that the OWASP Top 10:2025 lists **A09 Security Logging and Alerting Failures** as its own category.

## What to log

Security-relevant events deserve a log entry:

- Logins, both successful and failed, and logouts
- Password, email and MFA changes
- Access control failures, such as a user requesting someone else's record
- Administrative actions: creating users, changing roles, changing configuration
- Input that fails validation in suspicious ways, and unexpected server errors

Each entry should answer **who, what, when, where and with what result**: a timestamp, the user or service identity, the action, the target, the source address and the outcome. Synchronise every server's clock with a reliable time source and record times in UTC, or you won't be able to line up events from different systems later.

## What never to log

Logs are copied to many places and read by many people, so treat them as semi-public:

- **No passwords**, not even failed attempts, which are often a user's real password with a typo.
- **No session IDs, tokens or API keys.** A logged session ID is a stolen session waiting to happen.
- **No full card numbers or other highly sensitive personal data.** Log only what you need, masked where possible.

:::warning Misconception: "Log everything, just in case"
Logging everything creates a second, poorly protected copy of your most sensitive data and buries the events that matter in noise. Decide in advance which events you need for detection and investigation, and log those well.
:::

## Protecting the logs themselves

- **Neutralise line breaks.** If user input containing a carriage return or line feed is written into a text log, it can forge a fake entry. This is called **log injection**. Encode CR and LF characters, or use structured logging such as JSON fields.
- **Send logs off the machine** to a central store. An attacker who controls a server can edit its local logs.
- **Restrict access** and keep logs for a defined period that suits investigation needs and legal obligations. NIST SP 800-92 describes log management in detail.

:::example Worked example (fictional): a forged log line
An app logs failed logins as \`login_failed user=<username>\`. Someone submits a username containing a line break followed by the text \`login_ok user=admin\`. The plain-text log now appears to contain a successful admin login that never happened, and an investigator could be misled. Encoding the line break, so the entry stays on one line as \`user=mallory\\nlogin_ok user=admin\`, keeps the record honest. It has a limit, which the formatter you write in this lesson's exercise shares: a value containing spaces and \`=\` can still look like extra fields. Structured logging, such as one JSON object per line, avoids that too.
:::

## Monitoring: someone has to look

Logs that nobody reads only help after the damage is done. **Monitoring** turns logs into alerts: many failed logins for one account or from one address, a new administrator account, large data exports, access at unusual times, or a sudden spike in errors. Every alert needs an owner and a defined response. Too many noisy alerts train people to ignore them, so tune them over time.

## Backups: the 3-2-1 rule

Backups are your recovery from ransomware, deleted data, failed upgrades and hardware loss. A widely used rule of thumb is **3-2-1**: **3** copies of your data, on **2** different types of storage, with **1** copy off-site. Ransomware often targets backups it can reach, so keep at least one copy **offline or immutable**, meaning it cannot be changed or deleted for a set period, even by an administrator. Encrypt backups and keep the keys separately.

Two further traps catch many teams:

- **Sync is not backup.** A synced folder faithfully copies deletions and encrypted files too.
- **An untested backup is a hope, not a plan.** Restore on a schedule, measure how long it takes, and check the data is complete.

[Digital Forensics and Incident Response](#/course/digital-forensics-incident-response) shows how logs are used as evidence during an investigation.`,
          keyTerms: [
            { term: "Log injection", definition: "Forging or corrupting log entries by including line breaks or control characters in logged input." },
            { term: "Monitoring", definition: "Continuously analysing logs and metrics and alerting people when something needs attention." },
            { term: "Immutable backup", definition: "A backup that cannot be modified or deleted for a set period, even by administrators." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Write a safe log formatter",
            prompt: `Write \`format_log(event, fields)\`, which turns an event name and a dictionary of fields into one log line:

\`\`\`
event=login_failed ip=203.0.113.5 user=alice
\`\`\`

- Start with \`event=<event>\`, then add \` key=value\` for each field, with keys in **alphabetical order**.
- If a key, ignoring case, is in \`SENSITIVE\`, write the value as \`[REDACTED]\` instead.
- Convert each value with \`str()\`, then replace every carriage return with the two characters \`\\r\` and every line feed with the two characters \`\\n\`, so a value can never start a new line.
- Apply the same line-break encoding to \`event\`.`,
            starter: `SENSITIVE = {"password", "token", "session_id", "api_key", "card_number"}

def format_log(event, fields):
    # Writes everything as-is: secrets and line breaks included.
    parts = ["event=" + event]
    for key in sorted(fields):
        parts.append(key + "=" + str(fields[key]))
    return " ".join(parts)

print(format_log("login_failed", {"user": "alice", "ip": "203.0.113.5", "password": "hunter-hunter-2"}))
`,
            solution: `SENSITIVE = {"password", "token", "session_id", "api_key", "card_number"}

def clean(value):
    return str(value).replace("\\r", "\\\\r").replace("\\n", "\\\\n")

def format_log(event, fields):
    parts = ["event=" + clean(event)]
    for key in sorted(fields):
        if key.lower() in SENSITIVE:
            value = "[REDACTED]"
        else:
            value = clean(fields[key])
        parts.append(key + "=" + value)
    return " ".join(parts)

print(format_log("login_failed", {"user": "alice", "ip": "203.0.113.5", "password": "hunter-hunter-2"}))
`,
            tests: [
              { name: "formats fields in alphabetical order", check: "format_log('login_failed', {'user': 'alice', 'ip': '203.0.113.5'}) == 'event=login_failed ip=203.0.113.5 user=alice'" },
              { name: "redacts passwords", check: "format_log('login_failed', {'user': 'alice', 'password': 'hunter-hunter-2'}) == 'event=login_failed password=[REDACTED] user=alice'" },
              { name: "redaction ignores the key's case", check: "'abc123' not in format_log('api_call', {'Session_ID': 'abc123'})" },
              { name: "line breaks in values cannot start a new line", check: "'\\n' not in format_log('login_failed', {'user': 'mallory\\nlogin_ok user=admin'}) and 'mallory\\\\nlogin_ok' in format_log('login_failed', {'user': 'mallory\\nlogin_ok user=admin'})" },
              { name: "carriage returns are encoded too", check: "'\\r' not in format_log('note', {'text': 'a\\rb'})" },
              { name: "non-string values are converted", check: "format_log('export', {'rows': 250}) == 'event=export rows=250'" },
            ],
            hints: [
              "Write a small helper that applies str() and then two .replace() calls.",
              "In Python source, \"\\n\" is one line-feed character and \"\\\\n\" is a backslash followed by n.",
              "Compare key.lower() with the SENSITIVE set before deciding what to write.",
            ],
          },
          check: [
            {
              type: "multi",
              prompt: "Which of these should normally be written to a security log? Select all that apply.",
              options: [
                "A failed login, with the username, time, source address and outcome",
                "The password typed in a failed login, to help diagnose typos",
                "An administrator changing another user's role",
                "The full session cookie of every request, for later debugging",
              ],
              answers: [0, 2],
              feedback: [
                "Yes: failed logins are core security events; record who, when, where and the result.",
                "No: failed passwords are often real passwords with a typo. Never log them.",
                "Yes: administrative and permission changes must be logged.",
                "No: a logged session ID can be used to take over the session.",
              ],
              explain: "Log security events with who, what, when, where and outcome, but never passwords, tokens or session IDs.",
            },
            {
              type: "scenario",
              scenario: "A small company backs up its file server every night to a network drive in the same office. The drive is always connected and writable by the server's admin account. Nobody has ever tried a restore.",
              prompt: "Which improvement matters most?",
              options: [
                "Run the backup twice a night onto the same network drive",
                "Encrypt the network drive so that no one else can read the backups",
                "Add an off-site immutable copy and test restores on a schedule",
                "Replace the drive with a larger one so more history fits",
              ],
              answer: 2,
              feedback: [
                "More copies in the same reachable place fall to the same ransomware or fire.",
                "Encryption protects confidentiality, but ransomware can still delete or encrypt a reachable drive.",
                "Correct: an off-site, immutable copy survives ransomware and site loss, and restore tests prove it works.",
                "More capacity doesn't help if everything on it can be destroyed or doesn't restore.",
              ],
              explain: "A backup must survive the same event that destroys the original, and must be proven to restore. Apply 3-2-1 with one offline or immutable copy.",
            },
          ],
          takeaways: [
            "Log security events with who, what, when, where and outcome; never log passwords, tokens or session IDs.",
            "Protect logs from tampering and log injection, keep clocks in sync, and give every alert an owner.",
            "Follow 3-2-1 with an offline or immutable copy, and test restores regularly.",
          ],
          resources: [
            { title: "Logging Cheat Sheet (OWASP)", url: "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html", note: "What to log, what not to log and how to protect logs" },
            { title: "NIST SP 800-92: Guide to Computer Security Log Management", url: "https://csrc.nist.gov/pubs/sp/800/92/final", note: "NIST's guidance on managing security logs" },
          ],
        },
        {
          id: "incident-response-and-disclosure",
          title: "Incident response basics and responsible disclosure",
          objectives: [
            "Describe the incident response lifecycle and how NIST CSF 2.0 frames it",
            "Take sensible first-hour actions: report, preserve evidence and contain",
            "Report a vulnerability you find responsibly, through the organisation's published channel",
          ],
          body: `A **security incident** is an event that actually or potentially harms the confidentiality, integrity or availability of your systems or data. Incidents are stressful, and stress leads to rushed decisions that make things worse. A simple, rehearsed process keeps a response calm.

## The incident response lifecycle

For many years NIST's incident handling guide (SP 800-61 Rev. 2) taught a four-phase lifecycle that you will still see everywhere:

1. **Preparation:** contact lists, roles, runbooks, logging and backups, in place before anything happens.
2. **Detection and analysis:** confirm something is really wrong, work out what is affected and how severe it is, and start a timeline.
3. **Containment, eradication and recovery:** stop the spread, remove the cause, and restore normal service carefully.
4. **Post-incident activity:** a blameless review of what happened and what will change.

The current revision, **SP 800-61 Rev. 3** (2025), places incident response inside the six functions of the **NIST Cybersecurity Framework 2.0**: **Govern, Identify, Protect, Detect, Respond and Recover**. Preparation maps to Govern, Identify and Protect; detection to Detect; containment and eradication to Respond; restoration to Recover; and lessons learned feed back into all of them. The message is that incident response is part of everyday risk management, not a separate emergency plan.

## The first hour, for everyone

Most people will never lead an investigation, but anyone may be the first to notice something. In the first hour:

- **Report it** through your organisation's channel: a security mailbox, the IT help desk or an on-call number. Report even if you are unsure, and even if you made the mistake.
- **Write down what you saw**, when, and what you did. Times matter.
- **Don't investigate on your own**, delete things or try to "clean up". You may destroy evidence or alert an attacker.
- **Contain only as instructed**, for example disconnecting a laptop from the network rather than switching it off, which would lose what is in memory.

:::warning Misconception: "The first thing to do is wipe and rebuild"
Rebuilding immediately feels decisive, but it destroys the evidence you need to understand how the attacker got in and what they took. If you don't find the cause, a rebuilt system can be compromised again the same way. Contain first, preserve logs and evidence, then eradicate and rebuild.
:::

## Communication and obligations

Communication runs alongside every phase. Keep decision-makers informed, involve legal and data protection colleagues early if personal data might be affected, and use a channel the attacker can't read if email may be compromised. Some laws require notifying regulators or affected people within fixed deadlines; under the GDPR, for example, many personal data breaches must be reported to the supervisory authority within 72 hours of becoming aware where feasible.

:::example Worked example (fictional): an alert at a clinic
At 08:40 a receptionist at Larkfield Dental sees her email account has sent dozens of messages she didn't write. She phones the practice's IT provider using the number on the incident contact sheet, notes the time and what she saw, and leaves the laptop on but unplugs its network cable as instructed. The provider disables the account's sessions, resets the password, enforces MFA, preserves the mailbox logs and checks whether patient data was accessed. The practice manager starts a decision log in case a breach notification is needed.
:::

## Responsible disclosure: the finder's view

Sometimes *you* find a vulnerability in someone else's system, usually by accident: a page shows another customer's data, or a link works when it shouldn't. **Responsible disclosure**, also called *coordinated vulnerability disclosure*, is the ethical way to handle it:

- **Stop once you've seen the problem.** Don't access more data, change anything, or test further to "prove" it.
- **Find the official channel.** Many sites publish a security contact in a \`security.txt\` file at \`/.well-known/security.txt\` (standardised in RFC 9116), a vulnerability disclosure policy, or bug bounty terms. Stay within their scope.
- **Report privately and clearly**, with enough detail to reproduce it, and don't keep any personal data you saw.
- **Allow reasonable time for a fix** before discussing it publicly, and follow the organisation's policy.

If you can't find a contact, national bodies such as the UK NCSC and the US CISA publish guidance on reporting vulnerabilities. The vendor's side of disclosure is covered in [Secure Software Development](#/course/secure-software-development).`,
          keyTerms: [
            { term: "Containment", definition: "Actions that stop an incident from spreading or causing further harm." },
            { term: "Post-incident review", definition: "A blameless meeting after an incident to learn what happened and what to improve." },
            { term: "security.txt", definition: "A standard file at /.well-known/security.txt (RFC 9116) that tells people how to report vulnerabilities." },
          ],
          exercise: {
            type: "order",
            title: "Respond to a compromised account",
            prompt: "An administrator account was used to export customer data at 3 a.m. from an unfamiliar location. Put the response steps in a sensible order.",
            items: [
              "Confirm the alert is genuine and identify which data and systems are affected",
              "Disable the account and end its active sessions",
              "Find and close how the account was compromised, then reset credentials and enforce phishing-resistant MFA",
              "Restore normal access and monitor closely for further suspicious activity",
              "Hold a blameless review and update runbooks and controls",
            ],
            explain:
              "Analyse first so you act on facts, contain to stop further export, eradicate the cause so the attacker can't simply return, recover with monitoring, and finally learn from it. This follows the classic lifecycle: detection and analysis, then containment, eradication and recovery, then post-incident activity. Communication and evidence preservation run alongside every step.",
          },
          check: [
            {
              type: "scenario",
              scenario: "While using a supplier's customer portal for your normal work, you notice that the invoice page shows another company's invoice when you open a link from an old email.",
              prompt: "What should you do?",
              options: [
                "Open more invoice links to measure how much data is exposed",
                "Post the details publicly so the supplier is pressured to act",
                "Stop, note what you saw, and report it privately via their security contact",
                "Ignore it, because it is the supplier's system and not yours",
              ],
              answer: 2,
              feedback: [
                "Accessing more data harms the people affected and may be unlawful.",
                "Publishing before a fix exposes everyone whose data is at risk.",
                "Correct: stop, keep only what's needed to describe the issue, and report through the official channel.",
                "Other organisations' customers are at risk; a private report helps them.",
              ],
              explain: "Responsible disclosure means minimal access, a private report through the published channel, and time for a fix.",
            },
            {
              type: "single",
              prompt: "Which of the NIST CSF 2.0 functions is not one of its six?",
              options: ["Govern", "Recover", "Contain", "Detect"],
              answer: 2,
              feedback: [
                "Govern is one of the six functions, added in CSF 2.0.",
                "Recover is one of the six functions.",
                "Correct: containment is an activity within Respond, not a function of its own.",
                "Detect is one of the six functions.",
              ],
              explain: "CSF 2.0's six functions are Govern, Identify, Protect, Detect, Respond and Recover. Containment is part of Respond.",
            },
          ],
          takeaways: [
            "The classic lifecycle is preparation; detection and analysis; containment, eradication and recovery; post-incident activity. SP 800-61 Rev. 3 maps it to CSF 2.0's six functions.",
            "In the first hour: report, write down what you saw, don't clean up alone, and contain only as instructed.",
            "If you find a vulnerability, stop, report privately through the published channel (such as security.txt) and allow time for a fix.",
          ],
          resources: [
            { title: "NIST SP 800-61 Rev. 3", url: "https://csrc.nist.gov/pubs/sp/800/61/r3/final", note: "Incident response recommendations framed by CSF 2.0" },
            { title: "RFC 9116: security.txt", url: "https://www.rfc-editor.org/rfc/rfc9116", note: "The standard for publishing a security contact" },
            { title: "UK NCSC: Vulnerability reporting", url: "https://www.ncsc.gov.uk/information/vulnerability-reporting", note: "How to report a vulnerability, from the UK National Cyber Security Centre" },
          ],
        },
        {
          id: "ethics-law-and-next-steps",
          title: "Ethics, law and next steps (course review)",
          objectives: [
            "Explain why authorisation and scope come before any security testing",
            "Review the course's key ideas and check your own understanding",
            "Choose a next step: a specialist course or a career direction",
          ],
          body: `This final lesson does two jobs. It sets out the ethical and legal ground rules that every security practitioner works within, and it reviews the whole course so you can see how the pieces fit together.

## Authorisation comes first

Security knowledge can be used to protect or to harm, and the difference is usually **permission**. Unauthorised access to computer systems is a criminal offence in many jurisdictions, and good intentions are not a defence. The rules that professionals follow are simple:

- **Only test systems you own, or have explicit written permission to test.** Permission names the systems, the dates, the methods allowed and who to contact.
- **Stay in scope.** Permission to test a staging website is not permission to test the company's email or its staff.
- **Practise in safe places.** Your own code, your own machine, synthetic data, or deliberately vulnerable training applications such as OWASP Juice Shop and WebGoat running **locally on your own computer**.
- **If you stumble on a problem in someone else's system, stop and report it** through their published channel, as in the previous lesson.

:::warning Misconception: "If a system is publicly reachable, testing it is fair game"
Being able to reach a website is not permission to probe it. Public availability means the owner invites you to *use* the service as intended, not to test its defences. Authorisation must be explicit, and the safest assumption without it is "no".
:::

## Ethics beyond the law

Security work gives you access to other people's data and secrets. Ethical practice means seeing only what the task needs, never keeping or sharing data you come across, being honest about what you found and what you didn't check, and putting the people affected first. When something you find could embarrass a colleague, report the issue, not the person.

## Course review

- **Thinking like a defender:** security protects confidentiality, integrity and availability. Prioritise by risk (likelihood and impact), then reduce, avoid, transfer or accept. Threat-model with data flows, trust boundaries and STRIDE, and design with defence in depth, least privilege, fail-closed checks and zero trust.
- **Identity:** authentication proves who; authorisation decides what, on the server, every time. Passwords: length (15+ alone, 8+ with MFA), blocklists, no forced rotation, password managers. Phishing-resistant MFA (passkeys, security keys) beats codes.
- **People, devices and networks:** judge messages by what they ask; verify through a known channel; report fast. Patch with KEV in mind, harden defaults, keep secrets out of code, default-deny and segment networks, and remember the cloud customer always owns identity and data.
- **Web risks:** the OWASP Top 10:2025, parameterised queries and output encoding against injection, and deny-by-default access checks.
- **Data and privacy:** encoding is not encryption; hash for integrity; encrypt when authorised people need the original; HTTPS with valid certificates and HSTS; minimise, limit purpose and retention.
- **Operations:** log the right events without secrets, back up with 3-2-1 and test restores, report incidents early, and disclose vulnerabilities responsibly.

:::example Worked example (fictional): a self-check
Amara finishes the course and checks herself against the review list. She can explain STRIDE and residual risk, and she wrote the firewall and log formatter exercises without hints. She is less sure about the difference between pseudonymised and anonymised data, so she rereads that section of the encoding lesson before starting the capstone.
:::

## Self-check

Can you, without notes: rank three risks and justify the order? Draw a data flow with two trust boundaries? Explain why passkeys resist phishing? Read the real domain in a suspicious link? Say which OWASP category a finding belongs to? Choose between hashing and encryption for a field? List what a security log must never contain? Describe your first three actions if your account is compromised?

## Where next

- [Secure Software Development](#/course/secure-software-development): build applications that resist the weaknesses in this course.
- [Applied Cryptography Fundamentals](#/course/applied-cryptography-fundamentals): how hashing, encryption, signatures and TLS really work.
- [Digital Forensics and Incident Response](#/course/digital-forensics-incident-response): investigate and recover from incidents.

Security careers are broad: security operations analysts watch alerts and triage incidents; application security engineers help developers build safely; governance, risk and compliance roles turn frameworks into practice; incident responders and forensic analysts investigate; privacy specialists protect personal data. Every one of them starts with the foundations you have just covered.`,
          keyTerms: [
            { term: "Authorisation (for testing)", definition: "Explicit, usually written, permission from a system's owner that defines what may be tested, how and when." },
            { term: "Scope", definition: "The systems, methods and time window that a testing permission covers; anything outside it is not authorised." },
          ],
          exercise: {
            type: "reflect",
            title: "Your personal security baseline and next step",
            prompt: `Apply the course to yourself. Write a short personal security baseline covering:

1. Your three most important accounts and how each is now protected (password manager, MFA type, recovery).
2. One device you use and two hardening steps you have taken or will take.
3. Where your important files are backed up, and when you last tested a restore.
4. What you would do in the first ten minutes if you realised you had typed a password into a phishing page.
5. The rule you will follow before testing the security of any system, and which specialist course you will take next and why.`,
            guidance: `A strong answer is specific and honest about gaps. It names real controls rather than intentions, applies the course's guidance, and includes a clear rule on authorisation.

What it should contain:

- **Accounts:** email first (it resets everything else), then banking and work or study accounts. Each has a unique password from a password manager, MFA (ideally a passkey or security key; an app code if not; SMS only as a last resort), and a recovery method such as backup codes stored safely.
- **Device:** concrete hardening such as automatic updates on, full-disk encryption, a screen lock, a standard (non-admin) daily account, and removal of unused apps or extensions.
- **Backups:** a 3-2-1 approach, with one copy that ransomware can't reach, and an actual restore test with a date.
- **First ten minutes:** change the password from a trusted device, sign out other sessions, check MFA and recovery settings haven't changed, report it (to work IT if it is a work account), and watch for unusual activity.
- **Authorisation rule and next step:** only test systems you own or have explicit written permission to test, practise on your own machine or locally run training apps, and a reasoned choice of next course.

Example of a strong answer: "Email, bank and university accounts each use a unique password from my password manager. Email and the manager use a passkey plus a hardware key as backup; the bank uses its app approval. My laptop has automatic updates and disk encryption, and I removed three old browser extensions. Photos sync to the cloud, and I keep a monthly copy on an external drive kept unplugged; I restored one folder on 1 December. If phished, I'd change the password from my phone, sign out all sessions, check forwarding rules and MFA, and tell IT. I will only test my own projects or apps I run locally, and I'll take Secure Software Development next because I build web apps."`,
          },
          check: [
            {
              type: "scenario",
              scenario: "A classmate suggests practising what you've learned by probing a local business's booking website, \"just to see if it's vulnerable, not to do anything bad\".",
              prompt: "What is the right response?",
              options: [
                "Go ahead, provided you only look and never change anything",
                "Decline: without the owner's written permission, testing it is not authorised",
                "Test it, but only late at night when there is very little traffic",
                "Ask the classmate to do it so that you are not personally involved",
              ],
              answer: 1,
              feedback: [
                "Looking without permission is still unauthorised testing and may be an offence.",
                "Correct: practise on your own machine or a locally run training app instead.",
                "Timing doesn't create permission.",
                "Encouraging someone else to do it is no better ethically.",
              ],
              explain: "Authorisation must be explicit and written. Practise on systems you own or on deliberately vulnerable apps running locally.",
            },
            {
              type: "single",
              prompt: "Which practice environment is appropriate for learning about web vulnerabilities?",
              options: [
                "Any website that has a bug bounty, even outside its stated scope",
                "OWASP Juice Shop running on your own computer",
                "A friend's business site, with their verbal okay over a coffee",
                "A government website, because it is public and well protected",
              ],
              answer: 1,
              feedback: [
                "Bug bounties authorise only what their scope and rules allow.",
                "Correct: a deliberately vulnerable app on your own machine harms no one.",
                "Get clear written permission that defines scope; a casual okay invites misunderstanding.",
                "Public reachability is not permission.",
              ],
              explain: "Use environments you own or are explicitly authorised to test, such as training apps run locally.",
            },
          ],
          takeaways: [
            "Only test systems you own or have explicit written permission to test, and stay within scope.",
            "Ethical practice means minimal access, no keeping data, honesty and putting affected people first.",
            "Build on the foundations with the specialist courses: secure development, applied cryptography, and forensics and incident response.",
          ],
          resources: [
            { title: "OWASP Juice Shop", url: "https://owasp.org/www-project-juice-shop/", note: "A deliberately vulnerable training application; run it locally on your own machine only" },
            { title: "CISA Coordinated Vulnerability Disclosure process", url: "https://www.cisa.gov/coordinated-vulnerability-disclosure-process", note: "How CISA coordinates the disclosure of vulnerabilities" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "Monitoring shows the production database password was published in a public code repository two hours ago.",
            prompt: "What should the team do first?",
            options: [
              "Delete the commit from the repository and say nothing further",
              "Rebuild the database server from scratch straight away",
              "Wait for the weekly security meeting to discuss it properly",
              "Rotate the password, then check the logs for unfamiliar connections",
            ],
            answer: 3,
            feedback: [
              "Copies may already exist; deleting the commit doesn't invalidate the password.",
              "Rebuilding first destroys evidence and doesn't stop use of the leaked password.",
              "Two hours of exposure is already long; waiting makes it worse.",
              "Correct: containment by rotation, then analysis of whether it was used.",
            ],
            explain: "Contain by rotating the secret, then analyse the logs for misuse, then eradicate the cause and improve the process.",
          },
          {
            type: "order",
            prompt: "Order the phases of the classic incident response lifecycle (NIST SP 800-61 Rev. 2).",
            items: [
              "Preparation",
              "Detection and analysis",
              "Containment, eradication and recovery",
              "Post-incident activity",
            ],
            explain: "You prepare before incidents, detect and analyse when one happens, contain, eradicate and recover, then learn from it. Rev. 3 maps these activities onto CSF 2.0's six functions.",
          },
          {
            type: "fill",
            prompt: "Organisations publish a security contact for vulnerability reports in a file at /.well-known/____.",
            accept: ["security.txt", "security.txt file"],
            explain: "RFC 9116 standardises security.txt, which must include a Contact and an Expires field.",
          },
          {
            type: "debug",
            language: "python",
            prompt: "This login handler writes a security log entry. Click the line that creates a serious risk.",
            code: `def log_failed_login(log, username, password, ip):
    log.info("login_failed", extra={
        "user": username,
        "password": password,
        "ip": ip,
    })`,
            answerLine: 4,
            fix: "        \"outcome\": \"failure\",",
            explain: "Failed passwords are often real passwords with a typo, and logs are widely copied and read. Never log passwords; record the outcome instead.",
          },
          {
            type: "single",
            prompt: "A backup is synced continuously to a cloud folder. Ransomware encrypts the original files. What happens to the synced copy?",
            options: [
              "It keeps the clean files, because sync never overwrites anything",
              "It is likely to be overwritten with the encrypted files too",
              "It is automatically restored by the cloud provider within an hour",
              "It becomes read-only as soon as encryption is detected",
            ],
            answer: 1,
            feedback: [
              "Sync copies changes, including bad ones.",
              "Correct: sync faithfully copies encryption and deletion. That is why sync is not backup.",
              "Some services offer version history, but you can't rely on automatic restoration.",
              "Sync tools don't generally detect ransomware and lock themselves.",
            ],
            explain: "Keep at least one offline or immutable backup that changes on the original can't reach.",
          },
          {
            type: "multi",
            prompt: "You accidentally discover that a website shows other users' data. Which actions are part of responsible disclosure? Select all that apply.",
            options: [
              "Stop after seeing enough to describe the problem",
              "Report it privately through the site's published security contact",
              "Send the details to a journalist so the site is pushed to fix it",
              "Download a full sample of records as evidence",
            ],
            answers: [0, 1],
            feedback: [
              "Yes: minimal access protects the people affected and you.",
              "Yes: use the official channel, such as security.txt or a disclosure policy.",
              "No: going public before the organisation can fix it exposes everyone whose data is at risk. Report privately and allow time for a fix.",
              "No: collecting more data harms the people affected and goes beyond what is needed.",
            ],
            explain: "Responsible disclosure means minimal access, private reporting through the published channel and not keeping data.",
          },
          {
            type: "short",
            prompt: "In two or three sentences, explain why you should disconnect a suspected compromised laptop from the network rather than wiping it straight away.",
            modelAnswer:
              "Disconnecting contains the incident by stopping further communication or spread, while keeping the machine's evidence intact. Wiping destroys the evidence needed to find out how the attacker got in and what they accessed, so the same weakness could be exploited again and notification decisions would be guesswork. Eradication and rebuilding come after evidence has been preserved.",
            keyPoints: [
              "Disconnecting contains the incident",
              "Wiping destroys evidence of how the attacker got in and what was accessed",
              "Without the root cause the same weakness can be used again",
            ],
          },
        ],
      },
    },
  ],
  project: {
    title: "Security baseline for a small organisation",
    brief: `You are volunteering to help **Spokes Co-op**, a fictional community bike-repair co-operative, write its first security baseline. Everything about Spokes is invented for this project, and the work is entirely desk-based.

**About Spokes Co-op (fictional)**

- **People:** six staff: two mechanics, a workshop manager, a part-time bookkeeper, a volunteer coordinator and an office administrator who also looks after "IT". Volunteers help on Saturdays.
- **Devices:** three shared laptops in the workshop (one is also used by volunteers), staff's personal phones, a router supplied by the internet provider, a card reader, and a printer.
- **Services:** a booking website on a hosted website platform (customers book repairs and enter name, email, phone and bike details; an optional collection service asks for an address), a cloud email and file-sharing service, an online accounting service, a mailing-list service with about 1,200 subscribers, and a shared social media account.
- **Current habits:** the social media and booking-platform admin passwords are on a sticky note; laptops share one Windows account; MFA is on for nobody; backups are "whatever the cloud keeps"; nobody knows who to call if something goes wrong.

**Your task** is to produce a short security baseline pack that the co-op's members could adopt: an asset inventory, a data-flow sketch with trust boundaries, a STRIDE threat list, a risk register, a prioritised controls plan, a one-page incident response contact sheet, and a one-page staff security-awareness guide.

**Rules for this project.** This is a paper exercise. Do not scan, probe or test any real system, website or account, including any real organisation that resembles Spokes. Base your analysis only on the scenario above and on your own reasoning. If you want to practise hands-on, do it only on systems you own or have explicit written permission to test, such as your own laptop or a training app running locally. Use example domains such as \`spokes.example\` and documentation IP addresses such as \`192.0.2.10\` if you need placeholders.`,
    requirements: [
      "An asset inventory listing at least 10 assets across data, devices, services and people, each with an owner and a CIA rating (low, medium or high for confidentiality, integrity and availability)",
      "A data-flow sketch of the booking process that shows external entities, processes, data stores, data flows and at least two trust boundaries",
      "A STRIDE threat list with at least one threat for each of the six categories, each tied to a specific element of the data-flow sketch",
      "A risk register of at least 8 risks, each with likelihood, impact, an overall rating, an owner and a chosen response (reduce, avoid, transfer or accept), with residual risk noted for accepted risks",
      "A prioritised controls plan covering identity (passwords, password manager, MFA), devices (updates, hardening, encryption), backups (3-2-1 with an offline or immutable copy and restore tests), the website (platform settings, admin access, HTTPS) and privacy (minimisation, retention and consent for the mailing list)",
      "A one-page incident response contact sheet with who to call, first-hour actions, where logs and backups are, and when personal-data breach notification must be considered",
      "A one-page staff security-awareness guide written in plain language for non-technical readers, covering phishing, passwords, MFA, reporting and lost devices",
    ],
    milestones: [
      {
        id: "inventory-and-flows",
        title: "Inventory and data flows",
        description: "List Spokes Co-op's assets and draw how booking data moves from a customer's browser to the co-op's systems and staff.",
        checks: [
          "Every asset has an owner and a confidentiality, integrity and availability rating",
          "The sketch shows the customer, the booking platform, email notifications, the shared laptops and the mailing-list service",
          "At least two trust boundaries are marked and labelled",
        ],
      },
      {
        id: "threats-and-risks",
        title: "Threats and risk register",
        description: "Apply STRIDE to the data-flow sketch and turn the threats into a ranked risk register.",
        checks: [
          "All six STRIDE categories are represented by at least one plausible threat",
          "Each risk has likelihood, impact, an overall rating, an owner and a response",
          "The top three risks are justified in a sentence each using likelihood and impact",
        ],
      },
      {
        id: "controls-plan",
        title: "Prioritised controls plan",
        description: "Choose controls for the highest risks and order them into a realistic plan for a small, volunteer-run organisation.",
        checks: [
          "The plan is split into first week, first month and first quarter",
          "Identity, devices, backups, website and privacy are all covered",
          "Each control names the risk it reduces and a person responsible",
          "Controls follow current guidance, for example no forced password rotation and phishing-resistant MFA for admin accounts",
        ],
      },
      {
        id: "people-and-response",
        title: "Incident contact sheet and awareness guide",
        description: "Write the two one-page documents that staff will actually use.",
        checks: [
          "The contact sheet fits on one page and names who to call for the website, email, accounts and bank",
          "First-hour actions include reporting, noting times, preserving evidence and containing only as instructed",
          "The awareness guide uses plain language, avoids blame and tells staff exactly how to report a suspicious message or lost device",
        ],
      },
    ],
    testCases: [
      {
        name: "Phishing walk-through",
        steps: "Using only your documents, walk through this fictional scenario: the bookkeeper receives an email, apparently from the accounting service, asking her to re-enter her password, and she does so.",
        expected: "The awareness guide tells her to report immediately; the contact sheet says who to call; the controls plan has MFA (ideally phishing-resistant) on the accounting service and a password manager that would not fill on a lookalike domain.",
      },
      {
        name: "Lost laptop",
        steps: "Walk through the scenario that one of the shared laptops is left on a bus.",
        expected: "The asset inventory lists the laptop and its data; the controls plan includes full-disk encryption, separate user accounts and the ability to sign the device out of cloud services; the contact sheet covers the first actions.",
      },
      {
        name: "Ransomware on the file share",
        steps: "Walk through the scenario that the shared files are encrypted by ransomware on a Monday morning.",
        expected: "The backup plan includes an offline or immutable copy that sync cannot overwrite, a documented and tested restore procedure, and the contact sheet's first-hour actions avoid wiping evidence.",
      },
      {
        name: "Privacy review of the booking form",
        steps: "Compare the booking form's fields with your controls plan.",
        expected: "Only fields needed for booking are required, the address is asked for only when collection is chosen, mailing-list sign-up is a separate unticked opt-in, and a retention period is stated.",
      },
    ],
    rubric: [
      {
        criterion: "Risk reasoning",
        levels: {
          excellent: "Risks are specific to Spokes Co-op, consistently rated by likelihood and impact, and the top priorities are clearly justified; residual risk is stated for accepted risks.",
          proficient: "Risks are relevant and rated, with most priorities justified.",
          developing: "Risks are generic or unrated, or the ranking is not explained.",
        },
      },
      {
        criterion: "Threat model quality",
        levels: {
          excellent: "The data-flow sketch is accurate, trust boundaries are well placed, and every STRIDE threat is tied to a specific element with a matching mitigation.",
          proficient: "The sketch and STRIDE list are mostly complete, with minor gaps in coverage or mitigations.",
          developing: "The sketch is missing key elements or boundaries, or threats are not linked to the system.",
        },
      },
      {
        criterion: "Accuracy of controls",
        levels: {
          excellent: "Controls match current guidance (SP 800-63B-4 passwords, phishing-resistant MFA for admins, KEV-informed patching, 3-2-1 backups with restore tests, privacy minimisation) and are realistic for a small volunteer-run organisation.",
          proficient: "Controls are sound and mostly current, with a few generic or impractical items.",
          developing: "Controls are outdated (for example forced rotation or complexity rules), vague, or unrealistic for the organisation.",
        },
      },
      {
        criterion: "Usability for staff",
        levels: {
          excellent: "The contact sheet and awareness guide are one page each, plain-language, blame-free and immediately actionable.",
          proficient: "The documents are clear but slightly long or technical.",
          developing: "The documents are hard to follow, too technical, or missing key actions such as how to report.",
        },
      },
      {
        criterion: "Ethics and scope",
        levels: {
          excellent: "The work is entirely desk-based, uses only the fictional scenario and placeholder names, and the pack includes a short note on authorised testing and responsible disclosure.",
          proficient: "The work stays within the scenario, with the authorisation point implied rather than stated.",
          developing: "The work suggests testing real systems or uses real organisations' details.",
        },
      },
    ],
    estimatedMinutes: 360,
    stretch: [
      "Map your controls plan to the six NIST CSF 2.0 functions: Govern, Identify, Protect, Detect, Respond and Recover",
      "Write a short vulnerability disclosure policy and a sample security.txt file for spokes.example, following RFC 9116",
      "Design a 30-minute tabletop exercise for the co-op based on one of your test cases",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario: "Spokes Co-op's booking platform sends a \"payment received\" message to the co-op's server, which then marks the booking as paid. The server accepts any message sent to that address without checking where it came from.",
        prompt: "Which STRIDE threat does this mainly create?",
        options: [
          "Repudiation: the payment provider could later deny sending it",
          "Spoofing: anyone at all can pretend to be the payment provider",
          "Denial of service: the messages could arrive too quickly to handle",
          "Information disclosure: a booking reference could leak in the message",
        ],
        answer: 1,
        feedback: [
          "Repudiation is about denying an action; the bigger problem is that the sender isn't verified at all.",
          "Correct: with no check on the sender, a forged message can mark unpaid bookings as paid.",
          "Floods are possible, but the scenario's core flaw is the missing sender check.",
          "Leakage isn't the issue described; trusting an unverified sender is.",
        ],
        explain: "An unauthenticated message crossing a trust boundary invites spoofing. The fix is to verify the sender, for example with a signature the provider attaches.",
      },
      {
        type: "single",
        prompt: "Why must the layers in defence in depth be independent?",
        options: [
          "Independent layers are cheaper to buy and maintain",
          "Two layers that fail for the same reason act as one",
          "Auditors only accept layers sold by different vendors",
          "Independence means no layer needs to be patched",
        ],
        answer: 1,
        feedback: [
          "Cost isn't the reason, and independent layers may cost more.",
          "Correct: if one cause defeats both, you really have a single point of failure.",
          "Vendor choice isn't the point; independence of failure is.",
          "Every layer still needs maintenance and updates.",
        ],
        explain: "Defence in depth only works if one failure, such as a stolen laptop on the office network, doesn't defeat several layers at once.",
      },
      {
        type: "scenario",
        scenario: "A co-op wants a password policy for its booking-platform admin accounts, which will also use MFA. A volunteer proposes: minimum 8 characters, at least one symbol and one digit, and a forced change every 60 days.",
        prompt: "Which revision best follows NIST SP 800-63B-4?",
        options: [
          "Keep the policy but raise the forced change interval to every 30 days",
          "Keep the minimum, drop composition and rotation, add a blocklist and allow paste",
          "Raise the minimum to 12, keep the symbol rule and change passwords monthly",
          "Remove MFA and instead require a 20-character password with three symbols",
        ],
        answer: 1,
        feedback: [
          "More frequent rotation makes predictable passwords more likely, not less.",
          "Correct: with MFA, 8 characters is the minimum; composition rules and forced rotation go, blocklists and password managers come in.",
          "Symbol rules and monthly changes are exactly what current guidance removes.",
          "Removing MFA weakens the accounts; length helps but doesn't replace a second factor.",
        ],
        explain: "SP 800-63B-4: 8-character minimum with MFA (15 without), no composition rules, no periodic rotation, blocklist checks, and allow paste and password managers.",
      },
      {
        type: "multi",
        prompt: "Which authenticators are phishing-resistant? Select all that apply.",
        options: [
          "A passkey synced in the user's password manager",
          "A FIDO2 hardware security key",
          "A six-digit code from an authenticator app",
          "A one-time code sent by SMS",
        ],
        answers: [0, 1],
        feedback: [
          "Yes: passkeys are bound to the genuine website's origin.",
          "Yes: FIDO2 keys are bound to the genuine origin too.",
          "No: an app code can be typed into a fake site and relayed.",
          "No: SMS codes can be phished, and SIM swaps can intercept them.",
        ],
        explain: "Only origin-bound authenticators, such as passkeys and security keys, give a lookalike site nothing it can use.",
      },
      {
        type: "scenario",
        scenario: "The bookkeeper gets an email from the co-op's usual parts supplier, from its genuine address, asking for this month's payment to go to new bank details because of \"an audit\".",
        prompt: "What should she do?",
        options: [
          "Pay, because the email came from the supplier's genuine address",
          "Reply to the email asking the supplier to confirm the new details",
          "Call the supplier on the number already in the co-op's records",
          "Pay half now and the rest once the supplier has confirmed by email",
        ],
        answer: 2,
        feedback: [
          "A genuine address can still be sending fraud if the supplier's mailbox has been taken over.",
          "If the mailbox is compromised, the attacker will answer the reply.",
          "Correct: an independent, known channel is the reliable check.",
          "Any payment to unverified details may be lost, and email confirmation can come from the attacker.",
        ],
        explain: "Changes to payment details must be verified out of band, using contact details you already hold, whoever the request appears to come from.",
      },
      {
        type: "fill",
        prompt: "CISA's catalogue of vulnerabilities confirmed to be exploited in the wild is known by the abbreviation ____.",
        accept: ["KEV", "the KEV", "KEV catalog", "KEV catalogue"],
        explain: "The Known Exploited Vulnerabilities (KEV) catalogue helps teams decide which patches to apply first.",
      },
      {
        type: "single",
        prompt: "Spokes Co-op rents a virtual server from a cloud provider (infrastructure as a service). Who is responsible for patching the server's operating system?",
        options: [
          "The cloud provider, because it owns the physical hardware",
          "The internet provider that supplies the workshop's connection",
          "The co-op, as the customer running the virtual server",
          "Nobody, because cloud servers update themselves automatically",
        ],
        answer: 2,
        feedback: [
          "With infrastructure services, the provider secures the hardware and virtualisation, not your operating system.",
          "The connection provider has no access to the server.",
          "Correct: with IaaS, the operating system, applications, data and accounts are the customer's responsibility.",
          "Virtual servers need updates configured and applied like any other server.",
        ],
        explain: "Under the shared responsibility model, the customer's share is largest for infrastructure services and always includes identity, access and data.",
      },
      {
        type: "debug",
        language: "javascript",
        prompt: "This function shows a customer's review on a product page. Click the line that creates a cross-site scripting risk.",
        code: `function showReview(review) {
  const box = document.createElement("div");
  box.className = "review";
  box.innerHTML = review.text;
  document.querySelector("#reviews").append(box);
}`,
        answerLine: 4,
        fix: "  box.textContent = review.text;",
        explain: "innerHTML parses untrusted text as HTML, so a review could contain active content. textContent always displays it as plain text.",
      },
      {
        type: "code",
        language: "javascript",
        prompt: "Complete the query so the email address is sent as a separate parameter rather than joined into the SQL.",
        code: `const result = await client.query("SELECT id FROM members WHERE email = ____", [email]);`,
        accept: ["$1"],
        explain: "In the pg library for PostgreSQL, $1 marks the first parameter. The value in the array is sent separately and is always treated as data.",
      },
      {
        type: "scenario",
        scenario: "When the booking site's payment service times out, the code catches the error, shows the visitor a full stack trace, and marks the booking as paid so the customer isn't inconvenienced.",
        prompt: "Which OWASP Top 10:2025 category best describes this?",
        options: [
          "A10 Mishandling of Exceptional Conditions",
          "A03 Software Supply Chain Failures",
          "A07 Authentication Failures",
          "A05 Injection",
        ],
        answer: 0,
        feedback: [
          "Correct: the code fails open and leaks details when something unexpected happens.",
          "No dependency or build problem is described.",
          "Nobody's identity is being checked here.",
          "No input is being interpreted as code.",
        ],
        explain: "A10 covers unsafe behaviour under abnormal conditions: leaking error details and failing open instead of failing closed.",
      },
      {
        type: "single",
        prompt: "The co-op's booking platform needs to store staff login passwords. Which approach is correct?",
        options: [
          "Encrypt them with AES and keep the key on the server",
          "Hash them once with SHA-256 so they cannot be reversed",
          "Store a salted Argon2id hash of each password",
          "Base64-encode them so they don't appear in plain text",
        ],
        answer: 2,
        feedback: [
          "Encryption is reversible by anyone who obtains the key, which often leaks with the database.",
          "SHA-256 is fast, so stolen hashes can be guessed very quickly.",
          "Correct: a slow, salted password hash makes guessing expensive.",
          "Base64 is an encoding; anyone can decode it.",
        ],
        explain: "Passwords never need to be read back, so they are hashed, and only with a slow, salted password-hashing function such as Argon2id, scrypt or bcrypt.",
      },
      {
        type: "order",
        prompt: "You notice by accident that a website shows other customers' orders. Order the steps of responsible disclosure.",
        items: [
          "Stop once you have seen enough to describe the problem",
          "Find the organisation's published security contact, such as its security.txt file",
          "Report the issue privately with clear details, keeping no personal data",
          "Allow reasonable time for a fix before discussing it publicly",
        ],
        explain: "Minimal access comes first, then the right channel, then a clear private report, and only after a fix, or a reasonable time, any public discussion.",
      },
      {
        type: "short",
        prompt: "Spokes Co-op's mailing-list sign-up is a pre-ticked box on the booking form, and booking records are kept forever. In two or three sentences, explain what you would change and why.",
        modelAnswer:
          "The newsletter is a different purpose from booking a repair, so it should be a separate, unticked, optional choice; consent must be freely given, specific and unambiguous, and a pre-ticked box is none of those. Booking records should have a defined retention period, for example deleted after the warranty period ends, because storage limitation says personal data shouldn't be kept longer than needed and old data only adds breach risk.",
        keyPoints: [
          "Mailing-list sign-up is a separate purpose needing a separate, unticked opt-in",
          "Valid consent is freely given, specific and unambiguous, so not pre-ticked",
          "Set and enforce a retention period for booking records",
          "Data kept longer than needed only increases risk",
        ],
      },
      {
        type: "short",
        prompt: "A volunteer wipes and reinstalls a shared laptop the moment it starts showing ransom messages. In two or three sentences, explain what a better first hour would have looked like.",
        modelAnswer:
          "The volunteer should have disconnected the laptop from the network to contain the spread, left it powered on, noted the time and what was on screen, and reported it immediately using the incident contact sheet. Preserving evidence lets the team find how the ransomware got in, what data it reached and whether a breach notification is needed, before rebuilding from a known-good backup.",
        keyPoints: [
          "Contain by disconnecting from the network rather than wiping",
          "Record what was seen and when, and report through the contact sheet",
          "Preserve evidence to find the cause and scope",
          "Rebuild and restore from a clean backup only after that",
        ],
      },
    ],
  },
};
