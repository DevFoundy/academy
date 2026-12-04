export default {
  id: "cybersecurity-fundamentals",
  version: 1,
  status: "published",
  title: "Cybersecurity Fundamentals",
  subtitle: "Think like a defender and build software that resists attack",
  summary:
    "Learn how common attacks work at a conceptual level so you can prevent, spot and respond to them: risk and threat modelling, identity, phishing, web application security, cryptography basics and secure operations.",
  description: `Most security failures are not exotic. A password stored the wrong way, a page that trusts user input, an admin screen anyone can reach, a secret pasted into a repository, a backup that was never tested. This course teaches the defensive thinking and everyday practices that prevent those failures.

You will start with how security professionals reason about risk, then work through identity and access, social engineering, the most common web application weaknesses, the cryptography you need to use correctly (without inventing your own), and how teams keep systems safe in operation: secrets, patching, logging, backups and incident response.

Every lesson explains *why* a defence works, corrects a common misconception and gives you something to practise: classifying, matching, short scenarios and small defensive coding exercises in JavaScript and Python. The course ends with a capstone in which you threat-model and review a small web application and write a prioritised security checklist.

The course is defensive throughout. It explains how attacks work so that you can recognise and stop them, never how to carry them out.`,
  school: "cs",
  level: "beginner",
  audience: "Developers, students and technical team members who want a practical foundation in protecting software, data and people.",
  updated: "2026-12",
  tags: ["security", "cybersecurity", "owasp", "threat modelling", "stride", "authentication", "phishing", "xss", "sql injection", "csrf", "cryptography", "incident response"],
  skills: [
    "Assess risk using assets, threats, vulnerabilities and impact",
    "Build a basic threat model with data flows and STRIDE",
    "Store passwords safely and choose strong authentication methods",
    "Recognise and report phishing and social engineering",
    "Prevent injection, XSS, broken access control and CSRF in web applications",
    "Choose between hashing, encryption, encoding and signatures correctly",
    "Manage secrets, patching, logging and backups, and respond to incidents",
  ],
  objectives: [
    "Explain the CIA triad and reason about risk as likelihood and impact rather than as secure versus insecure",
    "Threat-model a small system using data flows, trust boundaries and STRIDE, and prioritise mitigations",
    "Distinguish authentication from authorisation and apply safe password storage, MFA and session practices",
    "Recognise social engineering patterns and verify unusual requests through a separate channel",
    "Prevent common web weaknesses with parameterised queries, output encoding, server-side access checks and SameSite cookies",
    "Use cryptographic tools for their intended purpose and avoid building your own",
    "Plan secrets management, updates, logging, backups and a basic incident response",
  ],
  prerequisites: {
    courses: [],
    knowledge: [
      "Basic familiarity with websites: pages, forms, logging in and URLs",
      "Helpful but not required: reading short snippets of JavaScript or Python",
    ],
  },
  resources: [
    { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/", note: "The widely used awareness list of the most critical web application security risks" },
    { title: "OWASP Cheat Sheet Series", url: "https://cheatsheetseries.owasp.org/", note: "Concise, practical guidance on specific defences" },
    { title: "Web security (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/Security", note: "Browser security concepts and features explained by MDN" },
    { title: "NIST Cybersecurity Framework", url: "https://www.nist.gov/cyberframework", note: "A widely used framework for organising security work" },
    { title: "Known Exploited Vulnerabilities Catalog (CISA)", url: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog", note: "Vulnerabilities confirmed to be exploited in the wild; useful for prioritising patches" },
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
    { term: "Authentication", definition: "Verifying who someone or something is." },
    { term: "Authorisation", definition: "Deciding what an authenticated identity is allowed to do." },
    { term: "Salt", definition: "A unique random value combined with each password before hashing, so identical passwords produce different hashes." },
    { term: "Multi-factor authentication (MFA)", definition: "Login that requires two or more different kinds of evidence, such as a password plus a security key." },
    { term: "Phishing", definition: "A deceptive message that tries to trick someone into revealing information, paying money or running malicious software." },
    { term: "Injection", definition: "A flaw where untrusted input is interpreted as code or commands, such as SQL injection." },
    { term: "Cross-site scripting (XSS)", definition: "A flaw where untrusted input is rendered into a page as active content that the browser runs." },
    { term: "Cross-site request forgery (CSRF)", definition: "An attack that causes a logged-in user's browser to send an unwanted request to a site that trusts it." },
    { term: "Hash function", definition: "A one-way function that turns any input into a fixed-size digest; the same input always gives the same digest." },
    { term: "Encryption", definition: "Transforming data with a key so that only someone with the right key can read it." },
    { term: "Encoding", definition: "Representing data in another format, such as Base64, for transport or storage. It provides no secrecy." },
    { term: "Digital signature", definition: "A value created with a private key that lets anyone with the matching public key verify who signed data and that it has not changed." },
    { term: "Certificate", definition: "A signed document that binds a public key to an identity, such as a domain name." },
    { term: "Secret", definition: "A credential used by software, such as an API key, database password or signing key." },
    { term: "Incident", definition: "An event that actually or potentially harms the confidentiality, integrity or availability of systems or data." },
    { term: "Responsible disclosure", definition: "Reporting a vulnerability privately to the organisation that can fix it, and giving it time to do so before details are published." },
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
            "Prioritise problems by likelihood and impact instead of treating security as all-or-nothing",
          ],
          body: `Security is the practice of protecting things that matter from harm. That sounds vague until you ask two questions: *what* are we protecting, and *what kind of harm* are we worried about? Security professionals answer the second question with three goals, usually called the **CIA triad**.

## The three goals

- **Confidentiality:** only the right people can read the data. A leaked customer list is a confidentiality failure.
- **Integrity:** data and systems are accurate and haven't been changed without permission. Someone editing the price of an order before it is paid is an integrity failure.
- **Availability:** the system works when people need it. A shop that is offline on its busiest day, whether because of an attack or an expired domain, has an availability failure.

The goals sometimes pull against each other. Encrypting a backup protects confidentiality, but if you lose the key, you've destroyed availability. Good security decisions balance all three instead of maximising one.

## Assets, threats, vulnerabilities and risk

Four words come up constantly, and mixing them up causes muddled thinking.

| Term | Meaning | Example for an online bakery |
|---|---|---|
| **Asset** | Something of value | Customer addresses and order history |
| **Threat** | Something that could cause harm | A criminal looking for personal data to resell |
| **Vulnerability** | A weakness the threat could use | The admin page has no login, just a hidden URL |
| **Risk** | How likely the harm is, combined with how bad it would be | High: easy to find, and the impact on customers is serious |

A threat on its own is not a problem you can fix. Criminals exist whether or not you build anything. What you *can* change is the vulnerabilities, and how much damage results if one is exploited.

:::warning Misconception: "Is it secure, yes or no?"
No real system is perfectly secure, and treating security as a yes-or-no label leads to two bad outcomes: false confidence ("we use HTTPS, so we're secure") or paralysis ("nothing is ever secure, so why bother?"). The useful question is: *which risks matter most, and what reduces them enough for this situation?*
:::

## A worked example: ranking risks

The bakery's developer lists three problems. Each one gets a rough rating for likelihood and impact.

1. **The admin page is protected only by an unlisted URL.** URLs leak through browser history, shared screenshots and server logs, so the likelihood is high. The impact is high too: the page shows every customer's address. **Priority: fix first.**
2. **The server's operating system is missing last month's updates.** The likelihood depends on whether any of the missing fixes address actively exploited flaws, but unpatched software is a common way in. The impact could be complete takeover. **Priority: high; schedule patching now.**
3. **A determined attacker could flood the site with traffic.** That's possible, but a small bakery is an unlikely target, and the impact is a few hours offline. **Priority: monitor; use the hosting provider's protections.**

Notice what drove the ranking: not how frightening each problem sounds, but how easy it is to exploit and how much harm it would do. "Likelihood times impact" doesn't need precise numbers. A simple low, medium and high scale is enough to decide what to do first.

## Responding to a risk

Once you've judged a risk, there are four broad responses:

- **Reduce it:** add a control, such as a real login for the admin page.
- **Avoid it:** stop doing the risky thing, such as not storing card numbers at all and letting a payment provider handle them.
- **Transfer it:** share it with someone better placed, such as an insurer or a specialist provider.
- **Accept it:** consciously decide the remaining risk is tolerable, and write that decision down.

Avoidance is underrated. Data you never collect can't leak. Before asking "how do we protect this?", ask "do we need it at all?"`,
          keyTerms: [
            { term: "Confidentiality", definition: "Only authorised people can read the information." },
            { term: "Integrity", definition: "Information and systems are accurate and unchanged except by authorised actions." },
            { term: "Availability", definition: "Systems and data are usable when they are needed." },
            { term: "Risk", definition: "The likelihood of a harmful event combined with the severity of its impact." },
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
              "Ask what the harm is: unwanted reading (confidentiality), unwanted changing (integrity), or being unable to use the system (availability). Ransomware is mainly an availability attack, although many ransomware groups also steal data first, which harms confidentiality too.",
          },
          check: [
            {
              type: "single",
              prompt: "A web form does not check the length of a comment field, and a criminal group is known to target sites like yours. In this situation, what is the vulnerability?",
              options: [
                "The missing length check on the comment field",
                "The criminal group",
                "The customer data in the database",
                "The chance that the site will be attacked this year",
              ],
              answer: 0,
              feedback: [
                "Correct: a vulnerability is a weakness that could be exploited, and the missing check is that weakness.",
                "The criminal group is the threat: the source of potential harm.",
                "The customer data is an asset: the thing of value you are protecting.",
                "That describes likelihood, which is one half of risk.",
              ],
              explain: "Assets are what you protect, threats are what could harm them, vulnerabilities are the weaknesses threats exploit, and risk combines likelihood and impact.",
            },
            {
              type: "scenario",
              scenario: "A small charity stores donors' dates of birth \"in case it's useful one day\". It has never used them for anything.",
              prompt: "Which response to this risk is most effective?",
              options: [
                "Avoid the risk: stop collecting dates of birth and delete the ones already stored",
                "Encrypt the column and keep collecting the data",
                "Accept the risk because the charity is small",
                "Buy insurance to cover a possible data breach",
              ],
              answer: 0,
              feedback: [
                "Correct: data the charity doesn't hold can't leak, and it has no use for it.",
                "Encryption reduces the risk, but it still leaves data the charity doesn't need, and keys can be mishandled.",
                "Being small doesn't make the impact on donors smaller, and acceptance should be a deliberate choice, not a default.",
                "Insurance transfers some financial cost but does nothing for the donors whose data leaks.",
              ],
              explain: "When an asset has no purpose, avoiding the risk entirely by not collecting it is usually the strongest and cheapest option.",
            },
          ],
          takeaways: [
            "Security protects confidentiality, integrity and availability, and decisions should balance all three.",
            "Assets are what you protect, threats could cause harm, vulnerabilities are the weaknesses, and risk combines likelihood and impact.",
            "Prioritise by risk, not by how alarming a problem sounds; and remember that not collecting data avoids risk entirely.",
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

STRIDE isn't a checklist to complete once. It is a set of prompts that stops you from only thinking about the one attack you've heard of recently.

## A worked example: a password reset feature

**What are we working on?** A user enters their email address. The server creates a reset link containing a token, stores the token and emails the link. The user clicks the link and sets a new password. There is a trust boundary between the browser and the server, and another between the server and the email provider.

**What can go wrong?** Walking through STRIDE:

- **Spoofing:** someone requests a reset for another person's email address. That alone is harmless *if* only the mailbox owner can use the link.
- **Tampering:** the token is just the user's ID, so changing \`?user=41\` to \`?user=42\` resets someone else's password.
- **Repudiation:** a user claims they never changed their password, and there's no log to check.
- **Information disclosure:** the form says "No account with that email", which tells anyone which addresses are registered.
- **Denial of service:** a script requests thousands of resets and floods a user's inbox.
- **Elevation of privilege:** reset links never expire, so an old link found in an archived email still works years later.

**What are we going to do about it?** Each threat suggests a mitigation:

- Use a long random token, not a predictable ID, and store only its hash.
- Make tokens single-use and expire them after a short time.
- Show the same message whether or not the account exists.
- Rate-limit reset requests per account and per network address.
- Log reset requests and password changes, and notify the user by email when the password changes.

**Did we do a good enough job?** Review the list with someone who didn't design the feature, and turn each mitigation into a test or a review item.

:::tip Misconception: "Threat modelling is a big document for security experts"
A useful threat model can take twenty minutes at a whiteboard. The people who built the feature usually know its weak points best; they just need a structured way to look. Small, frequent threat models beat one large document that nobody updates.
:::

## Prioritising what you find

You'll usually find more threats than you can fix at once. Rank them with the risk thinking from the previous lesson: how easy is the threat to carry out, and how bad is the impact? The predictable token above is both easy and severe, so it comes first. The inbox flooding is annoying but lower impact, so it can follow.`,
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
              "Each STRIDE category is the opposite of a property you want: authentication, integrity, accountability, confidentiality, availability and authorisation. Asking which property is broken helps you pick the category.",
          },
          check: [
            {
              type: "single",
              prompt: "Where in a data flow diagram should you look hardest for threats?",
              options: [
                "Where data crosses a trust boundary",
                "Inside a single trusted process",
                "Only at the database",
                "Only at the login page",
              ],
              answer: 0,
              feedback: [
                "Correct: data crossing a trust boundary may have been crafted by someone with bad intentions.",
                "Threats inside trusted code exist, but the boundary is where untrusted input first arrives.",
                "The database is important, but threats often start much earlier, where input arrives.",
                "The login page is one boundary among many, including uploads, APIs, webhooks and admin tools.",
              ],
              explain: "Trust boundaries are where untrusted data enters more trusted parts of the system, so most threats are found there.",
            },
            {
              type: "scenario",
              scenario: "In a team's threat model, a reset link contains `?user=42`, and the server resets the password for whichever user ID appears in the link.",
              prompt: "Which mitigation addresses this threat most directly?",
              options: [
                "Replace the ID with a long, random, single-use token that expires",
                "Hide the parameter by using a POST request",
                "Add a CAPTCHA to the reset form",
                "Write a warning in the terms of service",
              ],
              answer: 0,
              feedback: [
                "Correct: an unguessable, expiring token means only the mailbox owner can use the link.",
                "Moving the value into the request body doesn't stop anyone from changing it.",
                "A CAPTCHA slows automated requests but doesn't stop someone changing one ID by hand.",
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
          ],
        },
        {
          id: "defence-in-depth",
          title: "Defence in depth and least privilege",
          objectives: [
            "Explain why independent layers of protection beat a single strong control",
            "Apply least privilege to people, services and database accounts",
            "Recognise secure defaults and failing safely",
          ],
          body: `Every control fails sometimes. Passwords get phished, software has bugs, and people misconfigure servers on a Friday afternoon. Good security design accepts this and asks a different question: *when this control fails, what stops the damage?*

## Defence in depth

**Defence in depth** means using several independent layers of protection, so that one failure doesn't become a breach. A castle doesn't rely on its wall alone. It has a moat, a gate, guards and a keep.

For a web application, layers might include:

1. **Network:** only the web server is reachable from the internet; the database is not.
2. **Application:** input is validated, queries are parameterised, and output is encoded.
3. **Identity:** staff use multi-factor authentication, and accounts are reviewed regularly.
4. **Data:** sensitive fields are encrypted, and backups are kept separately.
5. **Detection:** unusual activity is logged and someone is alerted.

The layers must be *independent*. Two controls that fail for the same reason are really one control. If your firewall and your admin login both trust "any request from the office network", a single compromised office laptop defeats both.

:::warning Misconception: "We're behind a firewall, so we're safe"
A perimeter is one layer, not a strategy. Attackers get inside through phishing, stolen credentials, vulnerable software and trusted partners. Systems built on the idea that "everything inside is trusted" tend to fall all at once. Treat internal services as though they could be reached by someone hostile, and require authentication between them too.
:::

## Least privilege

**Least privilege** means giving each person, service or process only the access it needs to do its job, and nothing more. When something is compromised, least privilege limits what the attacker inherits.

Consider a reporting dashboard that reads sales figures. If it connects to the database as an administrator, a flaw in the dashboard gives an attacker the power to delete every table. If it connects with a read-only account limited to the tables it needs, the same flaw exposes far less. In PostgreSQL, that might look like this:

\`\`\`sql
-- A dedicated account for the reporting dashboard
CREATE ROLE reporting_app LOGIN;

-- It may read orders and products, and nothing else
GRANT SELECT ON orders, products TO reporting_app;
\`\`\`

The same idea applies everywhere:

- **People:** a support agent can view orders but can't change refund limits.
- **Cloud services:** a function that writes thumbnails can write to one storage folder, not to the whole account.
- **Access over time:** temporary admin access expires, and accounts of people who leave are disabled promptly.
- **Tokens:** an API key for reading analytics can't make payments.

Least privilege also applies to *data*. A service that only needs a customer's first name for a greeting shouldn't receive their full profile.

## Secure defaults and failing safely

Two related principles make layers more reliable:

- **Secure by default:** the safest setting is the one you get without doing anything. New user accounts start with no admin rights, new storage is private, and debugging output is off in production.
- **Fail safely (fail closed):** when something goes wrong, deny access rather than allow it. If the permission service is unreachable, an access check should return "no", not "yes".

Here's a check that fails *open* by accident, written in JavaScript:

\`\`\`javascript
function canDelete(user) {
  try {
    return permissions.lookup(user.id).includes("delete");
  } catch (err) {
    return true; // BUG: if the lookup fails, everyone may delete
  }
}
\`\`\`

The fix is one word, \`return false\`, together with logging the error so someone notices. Small choices like this decide whether an outage becomes a breach.

## Putting it together

Defence in depth, least privilege and secure defaults reinforce each other. Layers mean one failure isn't fatal. Least privilege means a compromised layer gives an attacker little. Secure defaults mean the layers are actually switched on. When you review a design, ask of each component: *if this were compromised tomorrow, what could the attacker reach, and what would notice?*`,
          keyTerms: [
            { term: "Defence in depth", definition: "Several independent layers of protection, so one failure does not lead to a breach." },
            { term: "Least privilege", definition: "Granting only the access needed for a task." },
            { term: "Fail closed", definition: "Denying access when a security check cannot be completed." },
          ],
          exercise: {
            type: "reflect",
            title: "Layer the defences",
            prompt: `A small company runs an internal web tool that staff use to look up customer orders. Today it has one control: it is only reachable from the office network. There is no login, the tool connects to the database as an administrator, and nothing is logged.

Describe at least four independent layers you would add, and for each one, say what failure it protects against. Then name one place where you would apply least privilege.`,
            guidance: `A strong answer:

- Adds **authentication**, ideally with MFA, so that being on the network is not enough on its own
- Adds **authorisation**, for example letting most staff view orders but only some edit them
- Replaces the admin database account with a **least-privilege** account that can only read and update the tables the tool needs
- Adds **logging** of who looked up which customer, with alerts for unusual volumes
- Considers the **network** layer: keep the internal-only rule, and also make sure the database is not reachable directly
- Explains *independence*: for example, a stolen laptop on the office network still faces the login, the permission checks and the logs`,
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
                "A backup job's account can read the database but cannot delete tables",
                "A contractor's access expires automatically when the contract ends",
                "Every developer has production admin rights so nobody is ever blocked",
                "An analytics API key can read reports but cannot issue refunds",
              ],
              answers: [0, 1, 3],
              feedback: [
                "Yes: the backup job only needs to read.",
                "Yes: access is limited in time as well as scope.",
                "No: broad standing admin access is the opposite of least privilege. Grant elevated access when it is needed, and record it.",
                "Yes: the key's abilities match its purpose.",
              ],
              explain: "Least privilege limits access by scope and by time, so a compromised account or key can do as little harm as possible.",
            },
          ],
          takeaways: [
            "Assume each control can fail, and add independent layers so one failure is not a breach.",
            "Least privilege limits what an attacker inherits when an account, service or key is compromised.",
            "Make the safe option the default, and fail closed when a security check cannot complete.",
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
              "The file upload, because it is easy to exploit and the impact could be a full server compromise",
              "The copyright year, because customers notice it",
              "The slow report, because it affects staff every week",
              "All three equally, because any issue is a security issue",
            ],
            answer: 0,
            feedback: [
              "Correct: high likelihood and severe impact make it the top priority.",
              "Cosmetic issues have no meaningful security impact.",
              "That's a performance annoyance with low impact on confidentiality, integrity or availability.",
              "Treating everything equally means the most dangerous problem waits in the queue.",
            ],
            explain: "Risk combines likelihood and impact. An upload that lets anyone run code on the server is both likely to be found and severe.",
          },
          {
            type: "single",
            prompt: "An attacker changes the amount in a bank transfer while it is in transit. Which security goal is violated?",
            options: ["Integrity", "Confidentiality", "Availability", "Non-repudiation"],
            answer: 0,
            feedback: [
              "Correct: the data was changed without permission.",
              "Confidentiality would be violated if someone read the transfer details. Here the problem is that the data was changed.",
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
            prompt: "A company's only protection for its admin panel is that it can be reached only from the office network. Which additions follow defence in depth? Select all that apply.",
            options: [
              "Require each admin to log in with MFA",
              "Log admin actions and alert on unusual ones",
              "Give the admin panel's database account only the permissions it needs",
              "Make the office network password longer and rely on it alone",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes: an independent identity layer still protects the panel if the network is breached.",
              "Yes: detection is a separate layer that catches what prevention misses.",
              "Yes: least privilege limits the damage if the panel itself is compromised.",
              "No: strengthening one layer still leaves a single point of failure.",
            ],
            explain: "Defence in depth adds independent layers for identity, detection and limited privileges, rather than strengthening one control and relying on it.",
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
              "A firewall is one layer, and attackers routinely get past perimeters through phishing, stolen credentials, vulnerable software or trusted partners. Once they are inside, a system that trusts everything on the internal network has no further protection. Defence in depth adds independent layers, such as authentication, least privilege and monitoring, so one failure does not become a breach.",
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
      title: "Identity, access and people",
      summary: "Proving who someone is, deciding what they may do, storing passwords safely, choosing strong MFA, managing sessions and resisting social engineering.",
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
- **Attribute-based rules:** you may approve expenses under a limit, for your own department, during your employment.

Real systems often combine these. The important part is that the rules are written down, applied consistently, and default to *deny*.

## A useful signal from HTTP

HTTP status codes reflect the difference, despite a confusing name. **401 Unauthorized** really means *unauthenticated*: "I don't know who you are; please log in." **403 Forbidden** means *unauthorised*: "I know who you are, and you're not allowed to do this."

:::warning Misconception: "If they're logged in, they're allowed"
Being logged in proves identity, not permission. A very common flaw is an endpoint that checks *that* a user is logged in but not *which* user owns the data being requested. This is often called an **insecure direct object reference (IDOR)**, and it falls under the broader category of broken access control.
:::

## A worked example

An online shop lets customers view their orders at \`/api/orders/1043\`. The first version of the handler looks like this, in an Express-style JavaScript server:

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

Returning 404 rather than 403 here is a deliberate choice: it avoids confirming to a curious user that order 1044 exists. Either code is acceptable as long as the data is not returned.

## Why the server must decide

Hiding a button in the user interface is not authorisation. Anyone can send requests directly with browser developer tools or a command-line client, skipping your interface entirely. Front-end checks improve the experience by not showing options people can't use, but **only checks on the server enforce anything**.

A reliable pattern is to centralise authorisation in one function or middleware that every handler calls, rather than repeating ad-hoc checks. Then you can test it thoroughly, and a reviewer can see at a glance which routes are protected.`,
          keyTerms: [
            { term: "Authentication factor", definition: "A category of evidence for identity: something you know, have or are." },
            { term: "Role-based access control (RBAC)", definition: "Granting permissions to roles, and roles to users." },
            { term: "Insecure direct object reference (IDOR)", definition: "Letting a user access an object by changing its identifier, without checking they are allowed to." },
          ],
          exercise: {
            type: "classify",
            title: "Who are you, or what may you do?",
            prompt: "Sort each control: does it mainly authenticate (verify identity) or authorise (decide what is allowed)?",
            categories: ["Authentication", "Authorisation"],
            items: [
              { text: "Checking a password against the stored hash", category: "Authentication" },
              { text: "Asking for a code from a security key at login", category: "Authentication" },
              { text: "Verifying a service's client certificate before accepting its connection", category: "Authentication" },
              { text: "Allowing only the document's owner to delete it", category: "Authorisation" },
              { text: "Letting users with the editor role publish articles", category: "Authorisation" },
              { text: "Limiting a support agent to refunds under a set amount", category: "Authorisation" },
              { text: "Returning 403 when a logged-in user opens the admin page", category: "Authorisation" },
            ],
            explain:
              "Authentication establishes identity: passwords, security keys and certificates. Authorisation applies rules to that identity: ownership, roles and limits. A 403 response is an authorisation decision about a user who is already known.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A note-taking app hides the \"Delete\" button for notes you don't own. The server's delete endpoint checks only that the request comes from a logged-in user.",
              prompt: "What is the security problem?",
              options: [
                "Any logged-in user can delete anyone's notes by sending the request directly",
                "There is no problem, because the button is hidden",
                "Users can't log in without the button",
                "The app needs a stronger password policy",
              ],
              answer: 0,
              feedback: [
                "Correct: authorisation must be enforced on the server; hiding a button only changes the interface.",
                "Requests can be sent without the interface at all, for example from developer tools.",
                "The login is unrelated: the problem is what logged-in users can do.",
                "Password strength concerns authentication, but the flaw here is missing authorisation.",
              ],
              explain: "Interface checks are for convenience. Only a server-side check that the user owns the note prevents unauthorised deletion.",
            },
            {
              type: "single",
              prompt: "Which HTTP status code means \"I know who you are, but you are not allowed to do this\"?",
              options: ["403 Forbidden", "401 Unauthorized", "404 Not Found", "500 Internal Server Error"],
              answer: 0,
              feedback: [
                "Correct: 403 means the identity is known but lacks permission.",
                "Despite its name, 401 means the request is not authenticated.",
                "404 says the resource wasn't found. Servers sometimes use it to hide resources, but it doesn't mean \"forbidden\".",
                "500 signals a server failure, not a permission decision.",
              ],
              explain: "401 is about authentication (who are you?), and 403 is about authorisation (you may not do this).",
            },
          ],
          takeaways: [
            "Authentication verifies identity; authorisation decides what that identity may do.",
            "Being logged in is not permission: check ownership or role on every request.",
            "Only server-side checks enforce access; hidden buttons do not.",
          ],
          resources: [
            { title: "Authorization Cheat Sheet (OWASP)", url: "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html", note: "Patterns for enforcing access control" },
          ],
        },
        {
          id: "storing-passwords",
          title: "Passwords: storing them and choosing them",
          objectives: [
            "Explain why passwords must be stored with a slow, salted password-hashing function",
            "Recognise unsafe storage: plain text, reversible encryption and fast hashes",
            "Apply modern password policy: length, blocklists and password managers",
          ],
          body: `If your application has passwords, assume that one day someone may copy your user database. Breaches happen through vulnerable software, leaked backups and stolen admin accounts. The question that decides how bad that day is: *what can an attacker do with what they copied?*

## The ladder of password storage

**Plain text.** The attacker has every password immediately, and because people reuse passwords, many of your users' email and bank accounts are now at risk too.

**Encryption.** Encryption is reversible by design: anyone with the key gets every password back. The key usually sits on the same servers as the database, so it tends to leak with it. Your application never needs to *read* a password back, so there's no reason for reversibility.

**A fast hash such as SHA-256.** A hash is one-way: you can't run it backwards. When a user logs in, you hash what they typed and compare it with the stored hash. That sounds ideal, but general-purpose hashes like MD5, SHA-1 and SHA-256 are designed to be *fast*. An attacker with stolen hashes simply guesses: hash "password1", compare, hash "summer2024", compare. Modern graphics cards can try an enormous number of guesses per second against fast hashes, so most human-chosen passwords fall quickly.

**A slow, salted password-hashing function.** This is the right answer. Algorithms designed for passwords, namely **Argon2id**, **scrypt** and **bcrypt** (or PBKDF2 where a standard requires it), are deliberately expensive to compute, and their cost can be tuned upwards as hardware improves. One login taking a fraction of a second is unnoticeable to a user, but it makes mass guessing far slower.

:::warning Misconception: "SHA-256 is secure, so it's fine for passwords"
SHA-256 is an excellent hash function for checking file integrity and building signatures. Its speed is a feature there and a flaw for passwords. "Secure algorithm" always means "secure *for a particular purpose*".
:::

## What the salt does

A **salt** is a unique random value generated for each password and stored alongside the hash. It has two effects:

- Two users with the same password get different hashes, so cracking one doesn't reveal the other.
- Precomputed tables of hash values (sometimes called rainbow tables) become useless, because the attacker would need a separate table for every salt.

Modern password-hashing libraries generate the salt for you and store it, along with the algorithm and cost settings, inside the output string. You don't manage salts by hand. In Python, the \`argon2-cffi\` library looks like this:

\`\`\`python
from argon2 import PasswordHasher

ph = PasswordHasher()                  # sensible defaults, random salt per hash
stored = ph.hash("correct horse battery staple")
# stored looks like "$argon2id$v=19$m=...,t=...,p=...$<salt>$<hash>"

ph.verify(stored, "correct horse battery staple")   # returns True
# A wrong password raises argon2.exceptions.VerifyMismatchError
\`\`\`

Use a maintained library like this rather than combining hash functions yourself. For current recommended cost settings, follow the Password Storage Cheat Sheet from OWASP (the Open Worldwide Application Security Project, a non-profit security community), because sensible values change as hardware gets faster.

## Choosing good passwords

Guidance on password rules has changed over the last decade. NIST's digital identity guidelines, widely used as a reference, favour:

- **Length over complexity.** Rules like "one capital, one digit, one symbol" produce predictable patterns such as \`Password1!\`. A long passphrase is both stronger and easier to remember.
- **Blocklists.** Reject passwords that are known to be common or that have appeared in breaches.
- **No forced periodic changes.** Requiring a new password every 90 days leads to \`Spring2025!\` becoming \`Summer2025!\`. Change passwords when there's evidence of compromise.
- **Allowing long passwords, spaces, pasting and password managers.** Blocking paste mostly blocks password managers.

## Why password managers matter

The biggest real-world password problem is reuse. When one site is breached, attackers try the leaked email and password pairs on other sites, an attack called **credential stuffing**. A **password manager** generates and remembers a unique, random password for every site, which makes credential stuffing useless. Many also refuse to fill a password on a lookalike domain, which helps against phishing. Encourage users to use one, and design your login forms so they work well with them.`,
          keyTerms: [
            { term: "Password-hashing function", definition: "A deliberately slow, salted one-way function designed for storing passwords, such as Argon2id, scrypt or bcrypt." },
            { term: "Salt", definition: "A unique random value combined with each password before hashing." },
            { term: "Credential stuffing", definition: "Trying username and password pairs leaked from one site on other sites." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Implement a modern password policy",
            prompt: `Write \`validatePassword(password, username)\`. It returns an **array of problem codes**, or an empty array if the password is acceptable. The team's policy follows modern guidance: no composition rules (no "must contain a symbol"), just these checks:

- \`"too_short"\` if the password has fewer than 12 characters
- \`"too_long"\` if it has more than 128 characters
- \`"common"\` if it appears in \`COMMON_PASSWORDS\`, ignoring upper and lower case
- \`"contains_username"\` if it contains the username, ignoring case (only check usernames of 3 or more characters)

Return the codes in the order listed above. Spaces and any other characters are allowed.`,
            starter: `const COMMON_PASSWORDS = ["password1234", "qwerty123456", "123456789012", "letmein12345", "iloveyou1234"];

function validatePassword(password, username) {
  const problems = [];
  // Old-style rule: needs a digit. Replace this with the policy described above.
  if (!/[0-9]/.test(password)) problems.push("needs_digit");
  return problems;
}
`,
            solution: `const COMMON_PASSWORDS = ["password1234", "qwerty123456", "123456789012", "letmein12345", "iloveyou1234"];

function validatePassword(password, username) {
  const problems = [];
  if (password.length < 12) problems.push("too_short");
  if (password.length > 128) problems.push("too_long");
  const lower = password.toLowerCase();
  if (COMMON_PASSWORDS.includes(lower)) problems.push("common");
  if (username && username.length >= 3 && lower.includes(username.toLowerCase())) {
    problems.push("contains_username");
  }
  return problems;
}
`,
            tests: [
              { name: "accepts a long passphrase with no digits or symbols", check: "validatePassword('purple elephants dance quietly', 'sam').length === 0" },
              { name: "rejects a short 'complex' password", check: "JSON.stringify(validatePassword('Tr0ub4dor&3', 'sam')) === JSON.stringify(['too_short'])" },
              { name: "rejects a common password", check: "validatePassword('password1234', 'sam').includes('common')" },
              { name: "common check ignores case", check: "validatePassword('PASSWORD1234', 'sam').includes('common')" },
              { name: "rejects a password containing the username, ignoring case", check: "validatePassword('my name is SAMANTHA ok', 'samantha').includes('contains_username')" },
              { name: "ignores usernames shorter than 3 characters", check: "validatePassword('a long phrase with jo in it', 'jo').length === 0" },
              { name: "rejects passwords over 128 characters", check: "JSON.stringify(validatePassword('a'.repeat(129), 'sam')) === JSON.stringify(['too_long'])" },
              { name: "reports several problems in order", check: "JSON.stringify(validatePassword('samuel', 'samuel')) === JSON.stringify(['too_short', 'contains_username'])" },
            ],
            hints: [
              "Use password.length for the length checks.",
              "Compare lower-case versions: password.toLowerCase() and username.toLowerCase().",
              "Array.prototype.includes checks the common list; String.prototype.includes checks for the username.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why is SHA-256 on its own a poor choice for storing passwords?",
              options: [
                "It is fast, so an attacker with stolen hashes can test guesses very quickly",
                "It is reversible if you know the key",
                "It produces different output for the same input",
                "It has been banned by every standards body",
              ],
              answer: 0,
              feedback: [
                "Correct: speed helps attackers guess. Password hashing should be deliberately slow and salted.",
                "SHA-256 is a hash, not encryption: there is no key and it isn't reversible.",
                "Hashes are deterministic: the same input always gives the same output.",
                "SHA-256 is widely recommended for other purposes, such as integrity checks and signatures.",
              ],
              explain: "General-purpose hashes are designed for speed. Password storage needs a slow, salted algorithm such as Argon2id, scrypt or bcrypt.",
            },
            {
              type: "multi",
              prompt: "Which password-policy rules reflect current guidance? Select all that apply.",
              options: [
                "Reject passwords found in lists of common or breached passwords",
                "Allow users to paste passwords so password managers work",
                "Force every user to change their password every 90 days",
                "Require at least one symbol, one digit and one capital letter",
              ],
              answers: [0, 1],
              feedback: [
                "Yes: blocklists stop the passwords attackers try first.",
                "Yes: blocking paste mainly blocks password managers, which make passwords stronger.",
                "No: forced rotation leads to predictable changes. Change passwords when there's evidence of compromise.",
                "No: composition rules create predictable patterns. Length is more effective.",
              ],
              explain: "Modern guidance favours length, blocklists and password managers over complexity rules and forced rotation.",
            },
          ],
          takeaways: [
            "Store passwords only with a slow, salted password-hashing function: Argon2id, scrypt or bcrypt.",
            "Plain text, encryption and fast hashes such as SHA-256 are all unsafe for password storage.",
            "Favour length and blocklists over complexity rules, and encourage password managers to stop reuse.",
          ],
          resources: [
            { title: "Password Storage Cheat Sheet (OWASP)", url: "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html", note: "Current algorithm and parameter recommendations" },
          ],
        },
        {
          id: "mfa-and-sessions",
          title: "Multi-factor authentication and sessions",
          objectives: [
            "Compare MFA methods and explain what makes a method phishing-resistant",
            "Describe how session cookies work and why a session ID is a credential",
            "Apply secure session settings: cookie attributes, regeneration and expiry",
          ],
          body: `A password alone is a single point of failure: anyone who learns it can log in. **Multi-factor authentication (MFA)** requires evidence of two or more *different* kinds, such as something you know and something you have. Two passwords are not MFA, because both are the same kind of factor.

## Not all MFA is equal

Any MFA is a large improvement over a password alone. But methods differ in what they protect against.

| Method | How it works | Main weakness |
|---|---|---|
| SMS code | A code is texted to your phone | Can be phished; phone numbers can be hijacked by persuading a carrier to move them |
| Authenticator app code (TOTP, a time-based one-time password) | An app generates a code that changes at a fixed interval, commonly every 30 seconds | Can be phished: a fake site asks for the code and uses it immediately |
| Push approval | Your phone asks "Is this you?" | People approve prompts they didn't start, especially after repeated prompts |
| Security key or passkey (FIDO2/WebAuthn) | A device proves possession of a private key, for a specific website | Hardest to phish; you need a plan for lost devices |

## What "phishing-resistant" means

Here's how a code gets phished. You receive a convincing email, click through to a fake login page and type your password and your six-digit code. The attacker's server forwards both to the real site within seconds and logs in as you. The code was valid; it just went to the wrong place.

**Security keys and passkeys**, which are built on the open FIDO2 and WebAuthn standards, stop this because the browser tells the authenticator which website is asking, and the credential only works for the website it was created for. On a lookalike domain there is simply no matching credential to use, so there's nothing to steal. This binding to the site's origin is what makes these methods **phishing-resistant**.

:::warning Misconception: "We have MFA, so phishing can't hurt us"
Codes and push approvals can be relayed or socially engineered. They block attackers who only have a stolen password, which is valuable, but they don't stop real-time phishing. For high-value accounts such as administrators, finance staff and developers with production access, prefer passkeys or hardware security keys.
:::

## Sessions: staying logged in

After you authenticate, the server doesn't ask for your password on every click. Instead it creates a **session** and gives your browser a **session ID**, usually in a cookie. Every later request includes the cookie, and the server looks up who you are.

That makes the session ID a **bearer credential**: whoever holds it *is* you, as far as the server is concerned, with no password or MFA needed. Protecting it matters as much as protecting the password. A well-configured session cookie looks like this:

\`\`\`http
Set-Cookie: session=k7Hq2...long-random-value...; Secure; HttpOnly; SameSite=Lax; Path=/; Max-Age=3600
\`\`\`

- **A long random value** from a cryptographically secure generator, so it can't be guessed. Never use something predictable, like a user ID or a timestamp.
- **\`Secure\`**: the cookie is only sent over HTTPS, so it can't be read on the network.
- **\`HttpOnly\`**: JavaScript on the page can't read it, which limits the damage if an XSS flaw exists.
- **\`SameSite\`**: limits when the browser sends the cookie on requests from other sites, which helps against cross-site request forgery. (More in the web module.)
- **\`Max-Age\`** or **\`Expires\`**: the cookie doesn't live forever.

## Session lifecycle rules

- **Issue a new session ID at login.** If you keep the ID from before login, an attacker who planted a known ID in the victim's browser inherits the logged-in session. This flaw is called **session fixation**.
- **Expire sessions:** after a period of inactivity (an idle timeout) and after a maximum lifetime (an absolute timeout).
- **Invalidate on the server at logout.** Deleting the cookie in the browser isn't enough if the server would still accept the old ID.
- **Re-authenticate for sensitive actions,** such as changing the email address, password or payout details.

These rules are cheap to implement and close off some of the most common ways that accounts get taken over after login.`,
          keyTerms: [
            { term: "Phishing-resistant MFA", definition: "An authentication method, such as a passkey or security key, whose credential only works for the genuine website, so it cannot be relayed from a fake site." },
            { term: "Session ID", definition: "A random value that identifies a logged-in session; whoever holds it is treated as that user." },
            { term: "Session fixation", definition: "A flaw where a session ID set before login stays valid after login, letting an attacker who knows it take over the session." },
          ],
          exercise: {
            type: "classify",
            title: "Phishing-resistant or not?",
            prompt: "Sort each login method by whether it resists a fake login page that relays everything you type to the real site.",
            categories: ["Phishing-resistant", "Can be phished"],
            items: [
              { text: "A passkey stored on your phone", category: "Phishing-resistant" },
              { text: "A FIDO2 hardware security key", category: "Phishing-resistant" },
              { text: "A six-digit code sent by SMS", category: "Can be phished" },
              { text: "A code from an authenticator app", category: "Can be phished" },
              { text: "A push notification asking you to approve the login", category: "Can be phished" },
              { text: "A password, however long", category: "Can be phished" },
            ],
            explain:
              "Passkeys and FIDO2 security keys are tied to the genuine website, so a lookalike site gets nothing it can use. Anything you can type or approve, including codes and push prompts, can be relayed by an attacker in real time.",
          },
          check: [
            {
              type: "single",
              prompt: "Why should an application issue a new session ID when a user logs in?",
              options: [
                "To prevent session fixation, where an attacker already knows the pre-login ID",
                "To make the cookie shorter",
                "Because cookies can only be set once per page",
                "To make the user log in twice",
              ],
              answer: 0,
              feedback: [
                "Correct: a fresh ID at login means any ID an attacker planted earlier becomes useless.",
                "Length isn't the point; the ID should be long and random either way.",
                "Servers can set and replace cookies at any time.",
                "Regenerating the ID is invisible to the user.",
              ],
              explain: "Regenerating the session ID at the privilege change (logging in) closes the session fixation hole.",
            },
            {
              type: "scenario",
              scenario: "A user logs out of a web app. The app deletes the session cookie in the browser, but the server keeps the session record and would still accept the old ID.",
              prompt: "What is the risk?",
              options: [
                "Anyone who copied the session ID earlier can keep using the account",
                "There is no risk, because the cookie is gone",
                "The user will be unable to log in again",
                "The password is exposed",
              ],
              answer: 0,
              feedback: [
                "Correct: the session ID is a bearer credential, and the server still honours it.",
                "The cookie may have been copied before logout, for example from a shared computer or a logged request.",
                "A new login creates a new session; nothing blocks it.",
                "The password isn't involved, but the session still grants full access.",
              ],
              explain: "Logout must invalidate the session on the server so that copies of the ID stop working.",
            },
          ],
          takeaways: [
            "Any MFA beats a password alone, but only passkeys and security keys resist real-time phishing.",
            "A session ID is a bearer credential: make it random, and set Secure, HttpOnly, SameSite and an expiry.",
            "Issue a new session ID at login, expire sessions, invalidate them on the server at logout and re-authenticate for sensitive changes.",
          ],
          resources: [
            { title: "Session Management Cheat Sheet (OWASP)", url: "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html", note: "Detailed guidance on session IDs, cookies and timeouts" },
            { title: "Multifactor Authentication Cheat Sheet (OWASP)", url: "https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html", note: "Comparison of MFA methods" },
          ],
        },
        {
          id: "phishing-and-social-engineering",
          title: "Phishing and social engineering",
          objectives: [
            "Recognise the psychological patterns social engineering relies on",
            "Verify unusual requests through an independent channel",
            "Report suspected phishing quickly and without blame",
          ],
          body: `Many attacks never touch a software vulnerability. They target people instead. **Social engineering** means manipulating someone into doing something that helps an attacker: revealing a password, approving a payment, installing software or letting someone into a building. **Phishing** is social engineering by message: email, SMS (sometimes called *smishing*), phone calls (*vishing*), chat apps or even QR codes.

## The patterns behind the message

The details change constantly, but the levers stay the same. Learn the levers, and you'll recognise new variations.

- **Urgency:** "Your account will be closed in 2 hours." Pressure stops people from checking.
- **Authority:** the message claims to come from a manager, the IT department, a bank or a government agency.
- **Fear or reward:** a fine, a failed delivery, a refund, a prize.
- **Familiarity:** it mentions a real colleague, project or supplier, often found on social media or company websites.
- **An unusual request or channel:** a payment to new bank details, gift cards, a password "for verification", or a move from email to a personal messaging app.

:::warning Misconception: "Only careless people fall for phishing, and you can spot it by the typos"
Well-crafted messages can be fluent, accurate and well-timed, and AI writing tools make polished text cheap. Clever, careful people get caught when they're busy, tired or expecting a similar message. Judge a message by **what it asks you to do**, not by how professional it looks.
:::

## A worked example

You work in accounts at a small firm. This arrives:

> **From:** Dana Reyes, Northwind Supplies (\`accounts@northwind-supplies-billing.example\`)
> **Subject:** Updated bank details for invoice 2291
> Hi, we've moved banks, so please use the details attached for this month's payment. It's due today, so we'd appreciate prompt processing. Thanks, Dana

Northwind is a real supplier you pay every month, and invoice 2291 is genuine. Walk through the signals:

1. **A change to payment details.** This is one of the most common and costly frauds against businesses, often called **business email compromise**.
2. **Urgency:** "due today".
3. **The sender's domain** is close to, but not the same as, the address Northwind normally uses.

The right response isn't to reply to the email, because a reply goes to the attacker. Instead, **verify through an independent channel**: phone Northwind using the number already in your supplier records, not a number in the email. If a supplier's account really has been compromised, the attacker may even control their email, which is why the separate channel matters.

## Reading links and domains

Before you click, look at where a link really goes; on a computer, hovering over it usually shows the address. The part that matters is the **registrable domain**: the name just before the ending such as \`.com\` or \`.co.uk\`.

- \`https://login.example.com/account\` belongs to \`example.com\`.
- \`https://example.com.account-check.example/login\` belongs to \`account-check.example\`. The familiar name at the start is just a subdomain the attacker chose.
- \`https://examp1e.com\` swaps a letter *l* for the digit *1*.

Better still, don't navigate from messages at all for anything sensitive. Open the site from your own bookmark or by typing the address. A password manager that refuses to fill in your password is also a useful warning sign that the domain is wrong.

## Reporting: the part people skip

If something looks suspicious, **report it** through your organisation's process, such as a "report phishing" button or a security email address. If you've already clicked or entered a password, report it *immediately*. Minutes matter: the security team can reset credentials, end sessions and warn colleagues who received the same message.

Organisations get more reports when reporting is easy and nobody is blamed. A person who reports a mistake quickly is helping; punishing them teaches everyone to stay silent next time.`,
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
            guidance: `A strong answer:

- Names the signals: **urgency** (10 minutes), **authority** (team lead), an **unusual channel**, a request for a **secret**, and an instruction to **avoid normal process** ("don't loop in IT")
- Does **not** send the password, and does not reply with any sensitive detail
- **Verifies independently**: contacts the team lead through a known channel, such as the usual work chat or a phone number from the company directory
- Notes that production credentials shouldn't be shared over chat at all; legitimate access goes through the normal access process
- **Reports** the message to the security team or IT promptly, with a screenshot, even if it turns out to be genuine, so others can be warned`,
          },
          check: [
            {
              type: "single",
              prompt: "A link reads `https://yourbank.com.secure-login.example/verify`. Which organisation controls this website?",
              options: [
                "Whoever owns secure-login.example",
                "Your bank, because yourbank.com appears first",
                "Nobody: links with several dots are invalid",
                "Your internet provider",
              ],
              answer: 0,
              feedback: [
                "Correct: the registrable domain is secure-login.example; everything before it is a subdomain its owner chose.",
                "The familiar name is just a subdomain chosen to mislead you.",
                "Multi-level subdomains are perfectly valid, which is why attackers use them.",
                "Internet providers don't control the content of domains they don't own.",
              ],
              explain: "Read the domain from the right: the name just before the ending (here secure-login.example) identifies the owner.",
            },
            {
              type: "scenario",
              scenario: "You clicked a link in an email and typed your work password into the page before realising the address looked wrong.",
              prompt: "What should you do first?",
              options: [
                "Report it to your security team immediately and change the password as they advise",
                "Wait to see whether anything bad happens",
                "Delete the email so nobody knows",
                "Reply to the sender asking whether the email was genuine",
              ],
              answer: 0,
              feedback: [
                "Correct: fast reporting lets the team reset credentials, end sessions and warn others.",
                "Attackers often use stolen credentials within minutes, so waiting gives them time.",
                "Hiding it removes the evidence the team needs and leaves the account at risk.",
                "A reply goes to the attacker and confirms your address is active.",
              ],
              explain: "Report immediately. Speed limits the damage, and a good security culture treats a prompt report as helpful, not as a failure.",
            },
          ],
          takeaways: [
            "Social engineering relies on urgency, authority, fear, reward and familiarity; judge a message by what it asks you to do.",
            "Verify unusual requests, especially payment or credential requests, through an independent, already-known channel.",
            "Report suspected phishing quickly, including your own mistakes; speed limits the damage.",
          ],
          resources: [
            { title: "Recognize and Report Phishing (CISA)", url: "https://www.cisa.gov/secure-our-world/recognize-and-report-phishing", note: "Public guidance on spotting and reporting phishing" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A developer proposes storing passwords encrypted with AES, \"so we can email users their password if they forget it\".",
            prompt: "What is the best response?",
            options: [
              "Use a slow, salted password-hashing function such as Argon2id, and offer a password reset instead of recovery",
              "Use AES, but keep the key in the same database for convenience",
              "Store SHA-256 hashes, because they can't be reversed",
              "Store passwords in plain text but restrict database access",
            ],
            answer: 0,
            feedback: [
              "Correct: the application never needs to read passwords back, so reversibility is only a risk. Resets replace recovery.",
              "A key stored with the data is likely to be stolen with it, and every password then becomes readable.",
              "SHA-256 is one-way but fast, so stolen hashes can be guessed quickly.",
              "Access restrictions fail; plain-text passwords then expose users on every site where they reuse them.",
            ],
            explain: "Passwords should be stored only as slow, salted hashes. Users who forget a password should reset it, never receive it.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "This registration function stores a password unsafely. Click the line that should be changed.",
            code: `async function register(email, password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.createHash("sha256").update(salt + password).digest("hex");
  await db.users.insert({ email, salt, hash });
}`,
            answerLine: 3,
            fix: "  const hash = await argon2.hash(password); // slow, salted password hash",
            explain: "A salted SHA-256 hash is still fast to compute, so stolen hashes can be guessed at high speed. A dedicated password-hashing function such as Argon2id, scrypt or bcrypt is designed to be slow, and its library manages the salt.",
          },
          {
            type: "fill",
            prompt: "A unique random value stored with each password hash, so that identical passwords produce different hashes, is called a ____.",
            accept: ["salt"],
            explain: "A salt makes every hash unique and defeats precomputed tables of hash values.",
          },
          {
            type: "single",
            prompt: "A logged-in user changes the URL from /invoices/500 to /invoices/501 and sees another customer's invoice. Which kind of control is missing?",
            options: ["Authorisation", "Authentication", "Encryption in transit", "Password complexity"],
            answer: 0,
            feedback: [
              "Correct: the server knows who the user is but doesn't check whether they may see this invoice.",
              "The user is already authenticated, so identity isn't the problem.",
              "HTTPS protects data on the network but doesn't decide who may access it.",
              "Password rules affect logging in, not what a logged-in user may access.",
            ],
            explain: "This is a classic insecure direct object reference: a missing server-side ownership check, which is an authorisation failure.",
          },
          {
            type: "multi",
            prompt: "Which session cookie settings help protect a session? Select all that apply.",
            options: [
              "HttpOnly, so page scripts can't read the cookie",
              "Secure, so the cookie is only sent over HTTPS",
              "A session ID based on the user's ID and the login time",
              "An expiry time, plus invalidation on the server at logout",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Yes: it limits what a cross-site scripting flaw can steal.",
              "Yes: the cookie never travels unencrypted.",
              "No: predictable values can be guessed. Session IDs must come from a secure random generator.",
              "Yes: sessions shouldn't live forever, and logout must end them on the server.",
            ],
            explain: "Session IDs are bearer credentials: random, sent only over HTTPS, hidden from scripts and limited in lifetime.",
          },
          {
            type: "scenario",
            scenario: "Your company's administrators currently use SMS codes as their second factor. A recent phishing campaign used fake login pages that relayed codes in real time.",
            prompt: "Which change most directly addresses this campaign?",
            options: [
              "Move administrators to passkeys or FIDO2 security keys",
              "Switch the SMS codes to eight digits",
              "Require administrators to change their passwords monthly",
              "Remove MFA, since it can be phished anyway",
            ],
            answer: 0,
            feedback: [
              "Correct: these credentials only work on the genuine site, so a relay page gets nothing usable.",
              "A longer code can be relayed just as easily.",
              "Forced rotation doesn't stop a relayed login, and it tends to weaken passwords.",
              "Weaker MFA still blocks attackers who only have a password; removing it makes things worse.",
            ],
            explain: "Real-time relay defeats typed codes. Phishing-resistant methods bind the credential to the genuine website's origin.",
          },
          {
            type: "short",
            prompt: "An email from a known supplier asks you to send this month's payment to new bank details. Describe how you would verify it, and why replying to the email is not enough.",
            modelAnswer:
              "I would phone the supplier using the contact number already held in our records, not any number in the email, and confirm the change with someone I know before updating anything. Replying is not enough because the sender may be an attacker, or the supplier's real mailbox may be compromised, so the reply could go to the attacker and be confirmed by them.",
            keyPoints: [
              "Verify through an independent, already-known channel such as a phone number from existing records",
              "Do not use contact details provided in the suspicious message",
              "A reply may reach the attacker, because the address may be spoofed or the mailbox compromised",
            ],
          },
        ],
      },
    },
    {
      id: "web-app-security",
      title: "Web application security",
      summary: "The most common web weaknesses and their defences: injection, cross-site scripting, broken access control, misconfiguration, cross-site request forgery and HTTPS.",
      lessons: [
        {
          id: "injection",
          title: "Injection and parameterised queries",
          objectives: [
            "Explain why building commands by joining strings with user input causes injection",
            "Use parameterised queries to keep data separate from code",
            "Recognise why escaping and blocklists are weaker defences",
          ],
          body: `**Injection** happens when untrusted input is combined with code, and an interpreter, such as a database, a shell or a template engine, can't tell which part is which. The input stops being treated as data and starts changing what the command *does*.

## A harmless example that shows the problem

A staff directory looks people up by surname. The code builds the SQL query by joining strings:

\`\`\`javascript
const sql = "SELECT * FROM staff WHERE last_name = '" + lastName + "'";
\`\`\`

It works for "Smith". Then someone searches for a colleague called **O'Brien**, and the query becomes:

\`\`\`sql
SELECT * FROM staff WHERE last_name = 'O'Brien'
\`\`\`

The apostrophe in the name *ends the string early*, and the database sees \`Brien'\` as stray SQL. The query fails with a syntax error. That is a bug, not an attack, but it reveals the real issue: **the input can change the structure of the query**. If an apostrophe can break it, carefully crafted input can rewrite it, for example to return every row instead of one, or to skip a password check. That is SQL injection, and it has been one of the most damaging and well-understood web flaws for decades.

## The fix: parameterised queries

A **parameterised query** (also called a prepared statement) sends the query's structure and the values *separately*. You write the query with a parameter marker where each value goes, and pass the values alongside it. The database driver delivers the values as pure data; they can never become SQL, whatever characters they contain.

In Node.js with the \`pg\` library for PostgreSQL, the marker is \`$1\`, \`$2\` and so on:

\`\`\`javascript
const result = await client.query(
  "SELECT * FROM staff WHERE last_name = $1",
  [lastName]
);
\`\`\`

In Python with the built-in \`sqlite3\` module, the marker is \`?\`:

\`\`\`python
cur.execute("SELECT * FROM staff WHERE last_name = ?", (last_name,))
\`\`\`

Now "O'Brien" is just a surname. The fix is also *simpler* than the vulnerable version, because there's no string-building at all.

:::warning Misconception: "We escape quotes and block words like DROP, so we're safe"
Hand-written escaping and blocklists try to guess every dangerous input, and attackers only need one gap. Different databases have different quoting rules, character encodings add surprises, and blocking words breaks legitimate data (someone called "Drop" or a product called "Select Blend"). Parameterisation removes the whole class of problem instead of chasing examples.
:::

## Where parameters don't reach

Parameter markers work for *values*, not for parts of the query's structure such as table names, column names or sort direction. If users choose a sort column, map their choice to a fixed **allowlist**:

\`\`\`javascript
const SORT_COLUMNS = { name: "last_name", joined: "start_date" };
const column = SORT_COLUMNS[req.query.sort] || "last_name";
const sql = "SELECT * FROM staff ORDER BY " + column; // only ever a known value
\`\`\`

The user's input selects an option; it never appears in the query itself.

## The same idea beyond SQL

Injection is a pattern, not just a database problem:

- **Operating system commands:** don't build a shell command string from user input. Call the program directly with an argument list, which most languages support, so no shell interprets the input.
- **Other query languages and templates:** use the library's parameter or variable mechanism instead of string concatenation.
- **Object-relational mappers (ORMs):** these usually parameterise for you, but most offer a "raw query" escape hatch that brings the risk straight back.

**Input validation**, such as checking that an age is a number between 0 and 130, is still worthwhile as an extra layer. It catches mistakes and narrows what reaches your code. But it is the second line of defence. The first line is never letting data be interpreted as code.`,
          keyTerms: [
            { term: "SQL injection", definition: "A flaw where input changes the structure of a SQL query because it was joined into the query text." },
            { term: "Parameterised query", definition: "A query whose values are sent separately from its structure, so they are always treated as data." },
            { term: "Allowlist", definition: "A fixed list of permitted values; anything not on it is rejected." },
          ],
          exercise: {
            type: "predict",
            title: "Watch the quote break the query",
            language: "javascript",
            code: `const lastName = "O'Brien";
const sql = "SELECT * FROM staff WHERE last_name = '" + lastName + "'";
console.log(sql);`,
            prompt: "What exactly does this code print? Then look at where the string literal in the SQL now ends.",
            accept: ["SELECT * FROM staff WHERE last_name = 'O'Brien'"],
            explain:
              "The apostrophe in O'Brien closes the SQL string after the O, leaving Brien' as stray SQL. Because input can change the query's structure, string-building is unsafe. A parameterised query sends O'Brien separately as data, so the query is always well-formed.",
          },
          check: [
            {
              type: "single",
              prompt: "Why does a parameterised query prevent SQL injection?",
              options: [
                "The values are sent separately from the query text, so they are never interpreted as SQL",
                "It removes all quote characters from the input",
                "It encrypts the input before sending it to the database",
                "It rejects any input containing SQL keywords",
              ],
              answer: 0,
              feedback: [
                "Correct: structure and data travel separately, so data can't change the structure.",
                "Nothing is removed: O'Brien is stored exactly as typed.",
                "Encryption is unrelated; the database still receives the real value.",
                "No keyword filtering is involved, which is why legitimate data containing those words still works.",
              ],
              explain: "Parameterisation keeps code and data in separate channels, so no input can be mistaken for SQL.",
            },
            {
              type: "scenario",
              scenario: "Users can sort a product list by clicking a column heading. The chosen column name arrives as `?sort=price` and is placed in an ORDER BY clause.",
              prompt: "What is the safest approach?",
              options: [
                "Map the value to an allowlist of known column names and use a default for anything else",
                "Pass the column name as a query parameter like any other value",
                "Remove spaces from the input before adding it to the query",
                "Trust it, because users only click the headings you provide",
              ],
              answer: 0,
              feedback: [
                "Correct: the user picks an option, and only known column names ever reach the query.",
                "Parameter markers can't stand in for column names; they only work for values.",
                "Removing characters is a blocklist approach and still lets input into the query.",
                "Anyone can edit the URL; the headings don't limit what is sent.",
              ],
              explain: "Identifiers such as column names can't be parameterised, so choose them from a fixed allowlist.",
            },
          ],
          takeaways: [
            "Injection happens when input is joined into code and an interpreter can't tell data from instructions.",
            "Use parameterised queries for values, and allowlists for identifiers such as column names.",
            "Escaping and keyword blocklists are fragile; input validation helps, but as a second layer.",
          ],
          resources: [
            { title: "SQL Injection Prevention Cheat Sheet (OWASP)", url: "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html", note: "Primary and additional defences against SQL injection" },
          ],
        },
        {
          id: "cross-site-scripting",
          title: "Cross-site scripting and output encoding",
          objectives: [
            "Explain how cross-site scripting lets untrusted content run in other users' browsers",
            "Encode output for the HTML context, or use textContent instead of innerHTML",
            "Describe supporting defences: framework escaping, sanitisers and Content Security Policy",
          ],
          body: `**Cross-site scripting (XSS)** is injection into a web page. Untrusted content is inserted into HTML in a way that lets the browser treat it as markup or script. Any script that runs this way runs *as your site*: it can read what the user sees, act with their session and change the page. It's the same root cause as SQL injection, with data being interpreted as code, but the interpreter is the victim's browser.

## How it happens

A product page shows customer reviews. The code inserts each review into the page like this:

\`\`\`javascript
reviewBox.innerHTML = review.text;
\`\`\`

\`innerHTML\` tells the browser: *parse this string as HTML*. Imagine a reviewer types:

\`\`\`html
Great kettle, <b>highly</b> recommended
\`\`\`

The word "highly" appears in bold for every visitor. That looks harmless, but it proves something serious: **a stranger's text is being parsed as HTML on your page**. If bold tags work, so do elements and attributes that run script. Every visitor who views the review would run whatever the reviewer chose.

XSS comes in three common forms:

- **Stored:** the content is saved, like the review above, and served to everyone who views it.
- **Reflected:** the content comes from the current request, such as a search term echoed back in "Results for …".
- **DOM-based:** the page's own JavaScript takes data from the URL or another source and writes it into the page unsafely.

## The fix: encode output for its context

The core defence is **output encoding**: converting characters that have special meaning in HTML into harmless representations called *entities*, so the browser displays them as text.

| Character | Entity |
|---|---|
| \`&\` | \`&amp;\` |
| \`<\` | \`&lt;\` |
| \`>\` | \`&gt;\` |
| \`"\` | \`&quot;\` |
| \`'\` | \`&#39;\` |

After encoding, the review displays literally as \`Great kettle, <b>highly</b> recommended\`, tags and all, exactly as the reviewer typed it.

In browser code, the simplest fix avoids parsing entirely:

\`\`\`javascript
reviewBox.textContent = review.text; // always treated as plain text
\`\`\`

\`textContent\` never interprets HTML, so nothing needs encoding. Modern frameworks help too: React, Vue, Angular and most server-side template engines encode values by default when you insert them as text. The danger is in their escape hatches, such as React's \`dangerouslySetInnerHTML\`, which you should treat as a red flag in code review.

:::warning Misconception: "We filter out <script> tags, so we're safe from XSS"
Script can run without any \`<script>\` tag, for example through event-handler attributes or \`javascript:\` URLs, and filters can be confused by unusual spellings and encodings. Filtering input tries to recognise every dangerous pattern. Encoding output makes *all* text inert in the context where it is used, which is why it works.
:::

## Context matters

HTML encoding is right for text between tags. Other places need different handling:

- **Inside attributes:** always quote attribute values and encode them. Better still, set them through DOM properties such as \`element.title = value\`.
- **In URLs:** check that user-supplied links start with \`https://\` or \`http://\` before using them in \`href\`, so a \`javascript:\` URL can't run.
- **Inside JavaScript code:** avoid placing untrusted data inside scripts; pass it as data, for example via JSON in a data attribute.

When users genuinely need formatting, such as rich text in a comment, don't write your own filter. Use a maintained **HTML sanitiser** library (DOMPurify is a widely used one) that keeps safe tags and removes the rest.

## Defence in depth

Two extra layers reduce the damage if an XSS flaw slips through:

- A **Content Security Policy (CSP)** response header tells the browser which script sources are allowed, so injected inline script can be blocked.
- **HttpOnly** cookies can't be read by script, so a session ID isn't trivially stolen.

Neither replaces encoding. They limit the damage when encoding is missed.`,
          keyTerms: [
            { term: "Output encoding", definition: "Converting special characters into safe representations for the context where data is displayed." },
            { term: "HTML entity", definition: "A text representation of a character, such as &lt; for <, that the browser displays rather than parses." },
            { term: "Content Security Policy (CSP)", definition: "A response header that limits which sources of script and other content a page may load or run." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Write escapeHtml",
            prompt: `Write \`escapeHtml(text)\` so that untrusted text can be safely placed **between HTML tags**. Replace these five characters with their entities:

| Character | Replace with |
|---|---|
| \`&\` | \`&amp;\` |
| \`<\` | \`&lt;\` |
| \`>\` | \`&gt;\` |
| \`"\` | \`&quot;\` |
| \`'\` | \`&#39;\` |

If the input is not a string (for example \`null\` or a number), convert it with \`String(...)\` first. Watch out: the order of replacements matters.`,
            starter: `function escapeHtml(text) {
  // Currently only handles < and >, and in an order that will cause trouble later.
  return String(text).split("<").join("&lt;").split(">").join("&gt;");
}
`,
            solution: `function escapeHtml(text) {
  return String(text)
    .split("&").join("&amp;")
    .split("<").join("&lt;")
    .split(">").join("&gt;")
    .split('"').join("&quot;")
    .split("'").join("&#39;");
}
`,
            tests: [
              { name: "escapes angle brackets", check: "escapeHtml('<b>hi</b>') === '&lt;b&gt;hi&lt;/b&gt;'" },
              { name: "escapes ampersands", check: "escapeHtml('Fish & Chips') === 'Fish &amp; Chips'" },
              { name: "escapes double and single quotes", check: "escapeHtml('He said \"it\\'s fine\"') === 'He said &quot;it&#39;s fine&quot;'" },
              { name: "does not double-encode the entities it creates", check: "escapeHtml('<') === '&lt;'" },
              { name: "escapes existing entity text so it displays literally", check: "escapeHtml('&lt;') === '&amp;lt;'" },
              { name: "leaves ordinary text unchanged", check: "escapeHtml('Great kettle') === 'Great kettle'" },
              { name: "converts non-strings", check: "escapeHtml(42) === '42' && escapeHtml(null) === 'null'" },
            ],
            hints: [
              "If you replace < with &lt; first and & with &amp; afterwards, the & you just added gets encoded again.",
              "Replace & first, then the other four characters.",
              "split(x).join(y) replaces every occurrence without needing a regular expression.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A page displays a user's display name with `nameEl.innerHTML = user.displayName`. What is the simplest safe change?",
              options: [
                "Use nameEl.textContent = user.displayName",
                "Remove the word \"script\" from display names",
                "Limit display names to 50 characters",
                "Store display names encrypted in the database",
              ],
              answer: 0,
              feedback: [
                "Correct: textContent never parses HTML, so the name is always shown as text.",
                "Script can run without that word, and filters miss variations.",
                "Short strings can still contain dangerous markup.",
                "Encryption at rest doesn't change how the browser interprets the text when it is displayed.",
              ],
              explain: "Avoiding HTML parsing with textContent, or encoding output, makes the text inert.",
            },
            {
              type: "multi",
              prompt: "Which measures reduce the impact of an XSS flaw even if encoding is missed somewhere? Select all that apply.",
              options: [
                "A Content Security Policy that restricts script sources",
                "Marking the session cookie HttpOnly",
                "Using HTTPS",
                "Hiding the page's source code",
              ],
              answers: [0, 1],
              feedback: [
                "Yes: CSP can stop injected script from running.",
                "Yes: script can't read an HttpOnly cookie, so the session isn't trivially stolen.",
                "No: HTTPS protects data in transit, but injected script runs inside the secure page.",
                "No: page source is always visible to the browser and its user.",
              ],
              explain: "CSP and HttpOnly are defence-in-depth layers. HTTPS and obscurity don't affect script that runs inside the page.",
            },
          ],
          takeaways: [
            "XSS is injection into a web page: untrusted content gets parsed as HTML or script in other users' browsers.",
            "Encode output for its context, prefer textContent to innerHTML, and rely on framework escaping without its escape hatches.",
            "Use a maintained sanitiser for rich text, and add CSP and HttpOnly cookies as extra layers.",
          ],
          resources: [
            { title: "Cross Site Scripting Prevention Cheat Sheet (OWASP)", url: "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html", note: "Context-by-context encoding rules" },
            { title: "Node.textContent (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent", note: "Why textContent is safer than innerHTML for text" },
          ],
        },
        {
          id: "access-control-and-misconfiguration",
          title: "Broken access control and security misconfiguration",
          objectives: [
            "Use the OWASP Top 10 as an awareness list of common web risks",
            "Enforce access control on the server with deny-by-default rules",
            "Recognise common misconfigurations and how to prevent them",
          ],
          body: `The **OWASP Top 10** is a widely used awareness list of the most critical security risks to web applications, published by the Open Worldwide Application Security Project (OWASP), a non-profit community. It is updated every few years, and category names and rankings change between editions, so refer to the current edition rather than memorising numbers. Two categories that appear prominently are **broken access control** and **security misconfiguration**, and both are about decisions rather than clever attacks.

## Broken access control

Access control is authorisation in practice: the rules that decide who can do what. It breaks in a few recurring ways:

- **Changing an identifier:** \`/invoices/1043\` becomes \`/invoices/1044\`, and the server returns someone else's invoice.
- **Reaching functions directly:** the admin menu is hidden, but \`/api/admin/users\` works for anyone logged in.
- **Trusting the client:** the request body includes \`"role": "admin"\` and the server copies every field into the user record. This is sometimes called *mass assignment*.
- **Relying on secrecy:** an export page is "protected" only by having an unusual URL.

:::warning Misconception: "Nobody will find that URL"
URLs leak through browser history, shared links, screenshots, server logs and analytics tools, and they can be discovered by systematic guessing. Hiding something is not the same as protecting it. Every request must be checked, whether or not you expect anyone to find the page.
:::

## Principles that prevent it

1. **Deny by default.** Access is refused unless a rule explicitly allows it. A new route with no rule should be inaccessible, not open.
2. **Enforce on the server, every time.** The front end can hide options, but only server-side checks count.
3. **Centralise the rules.** One well-tested authorisation function is easier to get right than checks scattered across fifty handlers.
4. **Check the object, not just the user.** "Is this user logged in?" isn't enough. Ask "may *this* user perform *this* action on *this* record?"
5. **Accept only the fields you expect.** Copy named fields from requests, never the whole body.
6. **Test with two accounts.** Log in as user A and try to read or change user B's data. Make it an automated test.

Here is a small, centralised check written in that style:

\`\`\`javascript
function canEditProject(user, project) {
  if (!user || !project) return false;            // deny by default
  if (user.role === "admin") return true;
  return project.ownerId === user.id;             // owners may edit their own
}
\`\`\`

## Security misconfiguration

Misconfiguration means the software is capable of being secure, but it isn't set up that way. Common examples:

- **Default credentials** left unchanged on a database, router or admin dashboard.
- **Debug mode in production,** which shows stack traces, configuration values or an interactive console to anyone who triggers an error.
- **Publicly readable cloud storage** holding backups or customer files.
- **Unnecessary features left on:** sample apps, unused admin interfaces, directory listings or open ports.
- **Missing security headers,** such as Content Security Policy or Strict-Transport-Security.
- **Detailed error messages** that reveal internal paths, library versions or database queries.

The underlying cause is usually that configuration is done by hand, differs between environments and is never reviewed.

## Preventing misconfiguration

- **Make configuration repeatable.** Define servers and cloud resources in code (often called *infrastructure as code*) so every environment is built the same way and changes can be reviewed like code.
- **Harden the defaults.** Change default passwords, switch off debug mode and remove features you don't use.
- **Separate environments.** Development conveniences such as verbose errors and test accounts must never reach production.
- **Show generic errors to users** ("Something went wrong, reference 7F3A") and keep the details in server logs.
- **Check automatically.** Configuration scanners and cloud security tools can flag public storage, open ports and missing headers before an attacker does.

A closely related risk is running **outdated or vulnerable components**: libraries, frameworks and server software with known flaws. You'll handle that in the operations module, with dependency updates and patching.`,
          keyTerms: [
            { term: "OWASP Top 10", definition: "A regularly updated awareness list of the most critical web application security risks." },
            { term: "Deny by default", definition: "Refusing access unless a rule explicitly allows it." },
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

Return \`false\` if \`user\` or \`invoice\` is missing, for any other role, and in every case not covered above. Always return a boolean.`,
            starter: `function canViewInvoice(user, invoice) {
  // Current version: anyone logged in can see everything.
  return Boolean(user);
}
`,
            solution: `function canViewInvoice(user, invoice) {
  if (!user || !invoice) return false;
  if (user.role === "admin") return true;
  if (user.role === "accountant") return invoice.companyId === user.companyId;
  if (user.role === "customer") return invoice.customerId === user.id;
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
            ],
            hints: [
              "Start with the guard clause: return false if either argument is missing.",
              "Handle each role explicitly, and finish with return false so anything unexpected is denied.",
              "Compare IDs with ===, so the result is always true or false.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A sign-up handler saves the user with `db.users.create(req.body)`. The form only has name, email and password fields.",
              prompt: "What is the risk?",
              options: [
                "Someone can add extra fields, such as a role of admin, to the request and the server will save them",
                "The form is too short to be secure",
                "Passwords will be stored in plain text because of this line",
                "There is no risk, because the form only shows three fields",
              ],
              answer: 0,
              feedback: [
                "Correct: copying the whole body lets the client set fields it should never control (mass assignment).",
                "The number of fields isn't the issue; what the server accepts is.",
                "This line is about which fields are saved; password hashing is a separate concern.",
                "The form doesn't limit what can be sent; anyone can craft a request directly.",
              ],
              explain: "Copy only the fields you expect, such as name and email, and set sensitive fields like role on the server.",
            },
            {
              type: "multi",
              prompt: "Which of these are security misconfigurations? Select all that apply.",
              options: [
                "A production server that shows full stack traces to visitors",
                "A database still using its installer's default admin password",
                "A storage bucket of customer uploads that anyone on the internet can list",
                "A login form that uses a parameterised query",
              ],
              answers: [0, 1, 2],
              feedback: [
                "Yes: detailed errors leak internal information and should stay in server logs.",
                "Yes: default credentials are widely known and easy to try.",
                "Yes: storage should be private by default.",
                "No: that is a correct defence against injection.",
              ],
              explain: "Misconfigurations are insecure settings rather than code flaws: verbose errors, default credentials and public storage.",
            },
          ],
          takeaways: [
            "The OWASP Top 10 is an awareness list that changes between editions; broken access control and misconfiguration feature prominently.",
            "Enforce access control on the server, deny by default, centralise the rules and check the specific object.",
            "Prevent misconfiguration with repeatable, reviewed configuration, hardened defaults and generic error messages.",
          ],
          resources: [
            { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/", note: "The current edition and its categories" },
          ],
        },
        {
          id: "csrf-cookies-and-https",
          title: "CSRF, SameSite cookies and HTTPS",
          objectives: [
            "Explain the same-origin policy and what counts as an origin",
            "Describe how cross-site request forgery works and how SameSite cookies and tokens prevent it",
            "Explain what HTTPS protects and what it does not",
          ],
          body: `Browsers do a lot of security work for you, but only if you understand the rules they follow. This lesson covers three connected ideas: origins, cross-site request forgery and HTTPS.

## Origins and the same-origin policy

An **origin** is the combination of **scheme**, **host** and **port** in a URL. Two URLs have the same origin only if all three match.

| URL | Same origin as \`https://shop.example.com\`? | Why |
|---|---|---|
| \`https://shop.example.com/cart\` | Yes | The path doesn't matter |
| \`http://shop.example.com\` | No | Different scheme |
| \`https://shop.example.com:8443\` | No | Different port (HTTPS defaults to 443) |
| \`https://api.example.com\` | No | Different host, even though it's a sibling subdomain |

The **same-origin policy** stops a page from one origin from *reading* responses from another. A random website can't fetch your webmail and read your inbox, even though your browser is logged in. But the policy mostly limits **reading**. It does not stop a page from *sending* certain requests to another site, such as an ordinary form submission. That gap is where CSRF comes from.

## Cross-site request forgery (CSRF)

Browsers have traditionally attached a site's cookies to *every* request to that site, whichever page started the request. Suppose you're logged in to your bank, then visit an unrelated malicious page. That page could contain a hidden form that submits to the bank's "transfer money" address. Your browser sends the request *with your bank session cookie*, and if the bank only checks the cookie, it carries out the transfer as though you asked.

The attacker never sees your cookie or the response. They just borrow your logged-in browser to perform an action. That's **cross-site request forgery**.

## Defences against CSRF

- **SameSite cookies.** The \`SameSite\` cookie attribute controls whether the browser sends the cookie on requests that come from other sites. \`SameSite=Lax\` withholds it from cross-site form posts and background requests, while still sending it when someone follows a normal link to your site. \`SameSite=Strict\` withholds it from all cross-site requests, which is safer but can make users appear logged out when they arrive from a link. Some browsers now treat cookies without the attribute as \`Lax\` by default, but behaviour differs, so **always set it explicitly**.
- **Anti-CSRF tokens.** The server puts a random, per-session token in its own forms and rejects state-changing requests that don't include it. A different site can't read the token, so it can't forge a valid request. Most web frameworks include this; switch it on rather than writing your own.
- **Check the \`Origin\` header** on state-changing requests and reject origins you don't expect.
- **Never change state with GET.** Links, images and prefetching trigger GET requests freely. Deleting, paying and updating should use POST, PUT, PATCH or DELETE, protected by the measures above.

Use these together: SameSite cookies as a strong default, plus tokens or origin checks for important actions.

## HTTPS: what the padlock means

**HTTPS** is HTTP sent over **TLS** (Transport Layer Security). TLS gives you three things on the network between the browser and the server:

- **Confidentiality:** others on the network, such as on public Wi-Fi, can't read the traffic.
- **Integrity:** the traffic can't be modified in transit without detection.
- **Server authentication:** the browser checks the server's certificate, so it knows it is talking to the genuine domain.

To stop browsers ever falling back to plain HTTP, sites send the **Strict-Transport-Security (HSTS)** header, which tells the browser to use HTTPS for that domain in future.

:::warning Misconception: "The padlock means the site is safe"
The padlock means your connection to *that domain* is encrypted and authenticated. It says nothing about whether the domain belongs to someone honest. Phishing sites routinely use HTTPS, because certificates for a domain are easy to obtain. HTTPS also doesn't protect against flaws in the application itself, such as XSS or broken access control.
:::`,
          keyTerms: [
            { term: "Origin", definition: "The scheme, host and port of a URL; two URLs share an origin only if all three match." },
            { term: "Same-origin policy", definition: "A browser rule that stops a page from reading responses from a different origin." },
            { term: "SameSite", definition: "A cookie attribute that controls whether the cookie is sent on requests initiated by other sites." },
            { term: "HSTS", definition: "Strict-Transport-Security, a header telling browsers to use only HTTPS for a domain." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Check whether two URLs share an origin",
            prompt: `A server checks the \`Origin\` of incoming requests against its own origin. Write \`isSameOrigin(a, b)\`, where each argument is an object shaped like a parsed URL:

\`\`\`javascript
{ protocol: "https:", hostname: "shop.example.com", port: "" }
\`\`\`

Return \`true\` only if the scheme, host and port all match, following these rules:

- Compare \`protocol\` and \`hostname\` **ignoring case**.
- An empty \`port\` means the default port for the protocol: \`"80"\` for \`"http:"\` and \`"443"\` for \`"https:"\`.
- So \`{ protocol: "https:", port: "" }\` and \`{ protocol: "https:", port: "443" }\` have the same port.

(In a browser, \`new URL(...)\` normalises case and default ports for you. Writing the rules yourself shows exactly what an origin is.)`,
            starter: `function isSameOrigin(a, b) {
  // Compares only the host name. Not enough!
  return a.hostname === b.hostname;
}
`,
            solution: `const DEFAULT_PORTS = { "http:": "80", "https:": "443" };

function effectivePort(u) {
  const protocol = u.protocol.toLowerCase();
  return u.port === "" ? DEFAULT_PORTS[protocol] : u.port;
}

function isSameOrigin(a, b) {
  return (
    a.protocol.toLowerCase() === b.protocol.toLowerCase() &&
    a.hostname.toLowerCase() === b.hostname.toLowerCase() &&
    effectivePort(a) === effectivePort(b)
  );
}
`,
            tests: [
              { name: "identical origins match", check: "isSameOrigin({ protocol: 'https:', hostname: 'shop.example.com', port: '' }, { protocol: 'https:', hostname: 'shop.example.com', port: '' }) === true" },
              { name: "different schemes do not match", check: "isSameOrigin({ protocol: 'https:', hostname: 'shop.example.com', port: '' }, { protocol: 'http:', hostname: 'shop.example.com', port: '' }) === false" },
              { name: "different ports do not match", check: "isSameOrigin({ protocol: 'https:', hostname: 'shop.example.com', port: '' }, { protocol: 'https:', hostname: 'shop.example.com', port: '8443' }) === false" },
              { name: "sibling subdomains do not match", check: "isSameOrigin({ protocol: 'https:', hostname: 'shop.example.com', port: '' }, { protocol: 'https:', hostname: 'api.example.com', port: '' }) === false" },
              { name: "an explicit default port matches an empty port", check: "isSameOrigin({ protocol: 'https:', hostname: 'shop.example.com', port: '' }, { protocol: 'https:', hostname: 'shop.example.com', port: '443' }) === true" },
              { name: "http default port is 80", check: "isSameOrigin({ protocol: 'http:', hostname: 'localhost', port: '80' }, { protocol: 'http:', hostname: 'localhost', port: '' }) === true" },
              { name: "443 is not the default for http", check: "isSameOrigin({ protocol: 'http:', hostname: 'localhost', port: '443' }, { protocol: 'http:', hostname: 'localhost', port: '' }) === false" },
              { name: "scheme and host comparison ignores case", check: "isSameOrigin({ protocol: 'HTTPS:', hostname: 'Shop.Example.com', port: '' }, { protocol: 'https:', hostname: 'shop.example.com', port: '' }) === true" },
            ],
            hints: [
              "An origin is scheme + host + port; the path is irrelevant.",
              "Write a helper that returns the effective port: the given port, or the default for the protocol when the port is empty.",
              "Lower-case protocol and hostname before comparing.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which cookie attribute most directly reduces the risk of cross-site request forgery?",
              options: ["SameSite", "HttpOnly", "Path", "Max-Age"],
              answer: 0,
              feedback: [
                "Correct: SameSite controls whether the cookie is attached to requests started by other sites.",
                "HttpOnly hides the cookie from page scripts, which helps against XSS, not CSRF.",
                "Path limits which paths receive the cookie, but cross-site requests to that path still get it.",
                "Max-Age limits lifetime; a valid cookie would still be attached to a forged request.",
              ],
              explain: "CSRF relies on the browser attaching cookies to cross-site requests. SameSite stops that.",
            },
            {
              type: "scenario",
              scenario: "A user says a login page must be genuine because it shows a padlock and its address starts with https://.",
              prompt: "What is the most accurate reply?",
              options: [
                "The padlock only shows the connection to that domain is encrypted; the domain itself may belong to an attacker",
                "Correct: only genuine organisations can get certificates",
                "The padlock proves the site has no vulnerabilities",
                "HTTPS sites can't be used for phishing",
              ],
              answer: 0,
              feedback: [
                "Correct: check *which* domain you're connected to; HTTPS just protects the connection to it.",
                "Certificates for a domain are easy to obtain, including for lookalike domains.",
                "HTTPS protects data in transit, not the application's code.",
                "Phishing sites commonly use HTTPS.",
              ],
              explain: "TLS authenticates the domain name and protects traffic. Whether that domain is trustworthy is a separate question.",
            },
          ],
          takeaways: [
            "An origin is scheme, host and port; the same-origin policy blocks reading across origins, not all sending.",
            "Prevent CSRF with explicit SameSite cookies, anti-CSRF tokens or origin checks, and never change state with GET.",
            "HTTPS gives confidentiality, integrity and server authentication in transit; it doesn't make a site trustworthy.",
          ],
          resources: [
            { title: "Cross-Site Request Forgery Prevention Cheat Sheet (OWASP)", url: "https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html", note: "Tokens, SameSite and origin checks in detail" },
            { title: "Same-origin policy (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Same-origin_policy", note: "What counts as an origin and what the policy restricts" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "debug",
            language: "javascript",
            prompt: "This search endpoint is vulnerable to SQL injection. Click the line that introduces the vulnerability.",
            code: `app.get("/search", async (req, res) => {
  const term = req.query.q;
  const sql = "SELECT name, price FROM products WHERE name LIKE '%" + term + "%'";
  const rows = await db.query(sql);
  res.json(rows);
});`,
            answerLine: 3,
            fix: "  const sql = \"SELECT name, price FROM products WHERE name LIKE $1\"; // then db.query(sql, [\"%\" + term + \"%\"])",
            explain: "Joining the search term into the SQL text lets input change the query's structure. Use a parameter marker and pass the value separately.",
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
            type: "single",
            prompt: "A comment feature uses innerHTML to display comments. Which change fixes the underlying XSS problem?",
            options: [
              "Insert the comment with textContent, or HTML-encode it before inserting",
              "Reject comments containing the text \"<script\"",
              "Serve the page over HTTPS",
              "Store comments in a separate database",
            ],
            answer: 0,
            feedback: [
              "Correct: the text is then displayed rather than parsed as HTML.",
              "Script can run without a script tag, and filters miss variations.",
              "HTTPS protects transport, not how the page treats content.",
              "Where comments are stored doesn't affect how the browser renders them.",
            ],
            explain: "XSS is fixed at output: render untrusted text as text, encoded for its context.",
          },
          {
            type: "scenario",
            scenario: "An internal export page at `/exports/x8k2q-all-customers` has no login check. The team says the URL is too obscure to guess.",
            prompt: "What is the best assessment?",
            options: [
              "It is broken access control: the URL can leak through history, logs and shared links, so the server must check authorisation",
              "It is acceptable, because the URL contains random characters",
              "It is a misconfiguration that HTTPS would fix",
              "It is only a problem if the page is listed in a sitemap",
            ],
            answer: 0,
            feedback: [
              "Correct: secrecy of a URL is not access control.",
              "Random-looking URLs still leak, and the page has no protection once they do.",
              "HTTPS encrypts traffic but doesn't decide who may view the page.",
              "URLs leak in many ways besides sitemaps.",
            ],
            explain: "Every sensitive page needs a server-side authorisation check, whatever its URL looks like.",
          },
          {
            type: "multi",
            prompt: "Which measures help prevent cross-site request forgery? Select all that apply.",
            options: [
              "Setting SameSite=Lax or Strict on the session cookie",
              "Requiring an anti-CSRF token on state-changing requests",
              "Changing account settings through GET links",
              "Rejecting state-changing requests whose Origin header is unexpected",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Yes: the browser withholds the cookie from cross-site form posts and background requests.",
              "Yes: another site can't read the token, so it can't forge a valid request.",
              "No: GET requests are triggered freely by links and images, which makes forgery easier.",
              "Yes: an origin check confirms the request came from your own pages.",
            ],
            explain: "SameSite cookies, tokens and origin checks each stop a forged cross-site request; state changes should never use GET.",
          },
          {
            type: "fill",
            prompt: "Two URLs have the same origin only if their scheme, host and ____ all match.",
            accept: ["port", "port number"],
            explain: "An origin is the combination of scheme, host and port. The path is not part of it.",
          },
          {
            type: "short",
            prompt: "Explain why encoding output is a more reliable defence against XSS than filtering dangerous input.",
            modelAnswer:
              "Filtering tries to recognise every dangerous pattern, and attackers only need one the filter misses, such as an event-handler attribute, an unusual spelling or an encoding trick. Output encoding converts special characters so that all text is displayed rather than parsed in the context where it is used, so it works whatever the input contains.",
            keyPoints: [
              "Filters must anticipate every dangerous pattern and miss variations",
              "Script can run without a script tag",
              "Encoding makes all text inert in its output context, regardless of content",
            ],
          },
        ],
      },
    },
    {
      id: "cryptography-basics",
      title: "Cryptography basics",
      summary: "What encoding, hashing, encryption and signatures each do, how certificates make HTTPS trustworthy, and why you should use proven libraries instead of inventing your own.",
      lessons: [
        {
          id: "encoding-hashing-encryption",
          title: "Encoding, hashing and encryption",
          objectives: [
            "Distinguish encoding, hashing and encryption by purpose and reversibility",
            "Describe the properties of a cryptographic hash function",
            "Choose the right tool for storing, transmitting or checking data",
          ],
          body: `Three tools are confused with each other constantly, sometimes in production code: **encoding**, **hashing** and **encryption**. They do completely different jobs. Picking the wrong one is a common source of serious vulnerabilities.

## Encoding: changing format, not hiding anything

**Encoding** represents data in a different format so it can be transported or stored safely. Base64, URL encoding (\`%20\` for a space) and hexadecimal are all encodings. Encoding has **no key** and **no secrecy**: anyone can reverse it.

\`\`\`python
import base64

encoded = base64.b64encode(b"admin:secret").decode()
print(encoded)                                  # YWRtaW46c2VjcmV0
print(base64.b64decode(encoded).decode())       # admin:secret
\`\`\`

This exact pattern is how HTTP Basic authentication sends a username and password: they are Base64-encoded, not encrypted. That's why Basic authentication must only ever be used over HTTPS.

:::warning Misconception: "It's Base64, so it's encrypted"
Strings like \`YWRtaW46c2VjcmV0\` look scrambled, but any developer tool decodes them instantly. If you find credentials or personal data "protected" by Base64 in a config file, a cookie or a URL, treat them as being in plain text.
:::

## Hashing: a one-way fingerprint

A **cryptographic hash function** turns input of any size into a fixed-size output called a **digest**. Good hash functions such as SHA-256 have these properties:

- **Deterministic:** the same input always gives the same digest.
- **One-way:** given a digest, you can't feasibly work out the input, except by guessing inputs and comparing.
- **Collision-resistant:** it is infeasible to find two different inputs with the same digest.
- **Avalanche effect:** a tiny change to the input changes the digest completely.

\`\`\`python
import hashlib

print(hashlib.sha256(b"hello").hexdigest())
# 2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824
print(hashlib.sha256(b"hello!").hexdigest())
# ce06092fb948d9ffac7d1a376e404b26b7575bcc11ee05a4615fef4fec3a308b
\`\`\`

Hashes are ideal for **integrity**: checking that a downloaded file matches the published digest, detecting changes to files, and as a building block inside digital signatures. Older functions such as MD5 and SHA-1 are broken for collision resistance and shouldn't be used for security purposes.

There is one important trap. "One-way" only means you can't *reverse* the function. If the possible inputs are few, an attacker can simply hash them all. A phone number has a limited number of possible values, so a list of hashed phone numbers can be reversed by hashing every possible number. **Hashing low-variety data does not anonymise it.** The same reasoning is why passwords need the slow, salted hashing you met in the identity module.

## Encryption: secrecy with a key

**Encryption** transforms readable data (*plaintext*) into unreadable data (*ciphertext*) using a **key**. Only someone with the right key can decrypt it. Encryption provides **confidentiality**, and it is designed to be reversed, by the right people.

Use encryption when data must be read again later by someone authorised: files in a backup, data travelling over a network, a database field such as a bank account number that the business genuinely needs to read. The security then rests entirely on protecting the key, which is a topic in itself.

## Choosing between them

| Tool | Reversible? | Needs a key? | Use it for |
|---|---|---|---|
| Encoding | Yes, by anyone | No | Moving data safely through systems that expect text |
| Hashing | No | No | Integrity checks; passwords only with a slow, salted algorithm |
| Encryption | Yes, with the key | Yes | Keeping data confidential while still being able to read it |

A quick test for any situation is to ask: *does anyone need to get the original back?* If nobody does, as with passwords, hash. If an authorised party does, encrypt. If the goal is only to make the data fit a format, encode, and remember that encoding protects nothing.`,
          keyTerms: [
            { term: "Base64", definition: "An encoding that represents binary data as text; anyone can decode it." },
            { term: "Digest", definition: "The fixed-size output of a hash function." },
            { term: "Ciphertext", definition: "Encrypted data that can only be read by decrypting it with the right key." },
          ],
          exercise: {
            type: "classify",
            title: "Encoding, hashing or encryption?",
            prompt: "Sort each description or use into the technique it describes or should use.",
            categories: ["Encoding", "Hashing", "Encryption"],
            items: [
              { text: "Turning an image into Base64 text so it can be embedded in JSON", category: "Encoding" },
              { text: "Replacing spaces in a URL with %20", category: "Encoding" },
              { text: "Publishing a SHA-256 digest so users can check a download wasn't altered", category: "Hashing" },
              { text: "Storing user passwords with Argon2id", category: "Hashing" },
              { text: "Protecting a laptop's disk so a thief can't read the files", category: "Encryption" },
              { text: "Storing bank account numbers that the payroll team needs to read", category: "Encryption" },
              { text: "Reversible by anyone, with no key involved", category: "Encoding" },
              { text: "Reversible only by someone who holds the right key", category: "Encryption" },
            ],
            explain:
              "Encoding changes format and protects nothing. Hashing is one-way and suits integrity checks and (slow, salted) password storage. Encryption is reversible with a key and protects confidentiality when authorised people still need the original.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A mobile app stores the user's API token in a settings file as `dG9rLTlmMmE4YzE=`. A developer says it's safe because the token \"is encoded\".",
              prompt: "What is the most accurate response?",
              options: [
                "Base64 offers no protection; anyone who reads the file can decode the token, so store it in the platform's secure storage instead",
                "It is safe, because encoded data can't be read",
                "It would be safe if they used Base64 twice",
                "It is safe as long as the file name is hidden",
              ],
              answer: 0,
              feedback: [
                "Correct: encoding is reversible by anyone. Use the operating system's secure credential storage.",
                "Encoded data can be read by anyone who decodes it, which takes seconds.",
                "Encoding twice is still just encoding; it adds no secrecy.",
                "Hiding a file name is obscurity, not protection.",
              ],
              explain: "Encoding is not security. Secrets need real protection, such as platform keychains or encryption with a well-protected key.",
            },
            {
              type: "single",
              prompt: "A company publishes SHA-256 hashes of customers' phone numbers and calls the data anonymous. What is the flaw?",
              options: [
                "The number of possible phone numbers is small enough that an attacker can hash them all and match the results",
                "SHA-256 can be decrypted with the right key",
                "SHA-256 gives different digests for the same input",
                "There is no flaw: hashes are one-way",
              ],
              answer: 0,
              feedback: [
                "Correct: when inputs have little variety, guessing every input reverses the hash in practice.",
                "Hashes have no key and aren't decrypted; the attack is guessing inputs.",
                "Hash functions are deterministic, which is exactly what makes matching possible.",
                "One-way means not mathematically reversible. It doesn't protect inputs that can be guessed.",
              ],
              explain: "Hashing doesn't anonymise data with a small set of possible values, because every possible input can be hashed and compared.",
            },
          ],
          takeaways: [
            "Encoding changes format and protects nothing; Base64 is not encryption.",
            "Hashing is a deterministic, one-way fingerprint for integrity; it doesn't hide data that can be guessed.",
            "Encryption keeps data confidential while letting key holders read it, so protecting the key is everything.",
          ],
        },
        {
          id: "keys-and-signatures",
          title: "Symmetric keys, key pairs and digital signatures",
          objectives: [
            "Compare symmetric and asymmetric cryptography and say where each is used",
            "Explain how digital signatures provide authenticity and integrity",
            "Recognise message authentication codes (HMACs) and when to use them",
          ],
          body: `Encryption needs keys, and *how* keys are shared shapes everything else. There are two families.

## Symmetric cryptography: one shared key

In **symmetric** cryptography, the same key encrypts and decrypts. **AES** (the Advanced Encryption Standard) is the standard example, and it is very fast, so it's used for bulk data: disk encryption, encrypted backups and the data inside every HTTPS connection.

The hard part is **key distribution**. Both sides need the same secret key, and you can't safely send it over the network you're trying to protect. If a hundred people must talk privately in pairs, you need a separate key for every pair.

## Asymmetric cryptography: key pairs

In **asymmetric** (or *public-key*) cryptography, each party has a **key pair**:

- A **public key**, which you can share with anyone.
- A **private key**, which you never share.

The two keys are mathematically linked, but you can't work out the private key from the public one. Common algorithms include RSA and elliptic-curve schemes. Key pairs solve the distribution problem: anyone can encrypt a message to your public key, and only your private key can decrypt it.

Asymmetric operations are much slower than symmetric ones, so real systems combine them. When your browser connects over HTTPS, asymmetric cryptography is used to authenticate the server and agree on fresh symmetric keys; then fast symmetric encryption protects the actual data. This combination is often called *hybrid* encryption.

## Digital signatures: proving who and proving unchanged

A key pair can also be used the other way round. A **digital signature** is created with the **private key** and checked with the **public key**:

1. The signer hashes the message and uses their private key to produce a signature over that hash.
2. They publish the message and the signature.
3. Anyone with the signer's public key can verify that the signature matches this exact message.

A valid signature shows two things: **authenticity** (it was made by the holder of the private key) and **integrity** (the message hasn't changed since it was signed, because even a one-character change breaks verification).

Signatures are everywhere in software. Operating systems and app stores check that updates are signed by the vendor. Package managers and code repositories can verify signed releases and commits. HTTPS certificates are themselves signed documents.

:::warning Misconception: "A signed message is a secret message"
Signing does not hide anything. A signed software update is still readable by everyone; the signature only proves who released it and that it hasn't been tampered with. If you need secrecy too, you must also encrypt.
:::

## A worked example: verifying a webhook

Sometimes both sides already share a secret, and you only need integrity and authenticity, not secrecy. A **message authentication code (MAC)** does this with a symmetric key. The most common construction is **HMAC**.

Suppose a payment provider sends your server a webhook notification when a payment succeeds. Anyone on the internet could send a fake "payment succeeded" request to that URL, so the provider includes an HMAC of the request body, computed with a secret you both know. Your server recomputes it and compares:

\`\`\`python
import hmac
import hashlib

def is_genuine(body: bytes, received_sig: str, secret: bytes) -> bool:
    expected = hmac.new(secret, body, hashlib.sha256).hexdigest()
    # compare_digest takes the same time whether or not the values match
    return hmac.compare_digest(expected, received_sig)
\`\`\`

If anyone alters the body or invents a request, they can't produce a matching code without the secret. Always follow the provider's documentation for the exact format, and use the library's comparison function rather than \`==\`.

## Choosing the right tool

- **Bulk confidentiality with a key you control:** symmetric encryption.
- **Letting others send data only you can read:** encrypt to your public key (in practice, through a protocol such as TLS that does this for you).
- **Proving who published something to anyone:** a digital signature.
- **Proving a message came from a party you share a secret with:** an HMAC.`,
          keyTerms: [
            { term: "Symmetric encryption", definition: "Encryption where the same key encrypts and decrypts, such as AES." },
            { term: "Key pair", definition: "A linked public key, which can be shared, and private key, which must be kept secret." },
            { term: "HMAC", definition: "A message authentication code built from a hash function and a shared secret key, proving integrity and origin." },
          ],
          exercise: {
            type: "match",
            title: "Pick the right key for the job",
            prompt: "Match each goal to the cryptographic tool or key that achieves it.",
            pairs: [
              ["Encrypt a large backup quickly with a key only your team holds", "Symmetric encryption, such as AES"],
              ["Let anyone send you data that only you can decrypt", "Encrypt with your public key"],
              ["Prove to everyone that a software update came from you", "Sign with your private key"],
              ["Check that a downloaded update really came from the vendor", "Verify with the vendor's public key"],
              ["Confirm a webhook came from a partner you share a secret with", "An HMAC using the shared secret"],
            ],
            explain:
              "Symmetric keys are fast for bulk data. Public keys let anyone encrypt to you or verify your signatures; private keys decrypt and sign. An HMAC proves integrity and origin when both sides already share a secret.",
          },
          check: [
            {
              type: "single",
              prompt: "Which key does a software vendor use to sign an update?",
              options: [
                "The vendor's private key",
                "The vendor's public key",
                "Each customer's public key",
                "A key included inside the update itself",
              ],
              answer: 0,
              feedback: [
                "Correct: only the vendor holds the private key, so only the vendor can produce a valid signature.",
                "The public key verifies signatures. If it could sign, anyone could forge one.",
                "Customers' keys play no part in the vendor's signature.",
                "A key shipped inside the update would let an attacker replace both the update and the key.",
              ],
              explain: "Sign with the private key, verify with the public key. That's what makes signatures unforgeable by others.",
            },
            {
              type: "multi",
              prompt: "A document has a valid digital signature from your manager's key pair. What does that tell you? Select all that apply.",
              options: [
                "It was signed by whoever holds your manager's private key",
                "It has not been changed since it was signed",
                "Nobody else has been able to read it",
                "Its content is accurate and true",
              ],
              answers: [0, 1],
              feedback: [
                "Yes: only the private key can produce a signature that verifies with the matching public key.",
                "Yes: any change to the document makes verification fail.",
                "No: signatures don't encrypt; the document may be readable by anyone.",
                "No: a signature proves origin and integrity, not that the statements are true.",
              ],
              explain: "Signatures provide authenticity and integrity, not confidentiality or truthfulness.",
            },
          ],
          takeaways: [
            "Symmetric cryptography is fast but needs a shared secret; asymmetric key pairs solve key distribution but are slower, so real protocols combine them.",
            "Digital signatures are made with a private key and checked with the public key, proving who signed and that nothing changed.",
            "Signatures don't hide data; use an HMAC when both sides share a secret and need integrity.",
          ],
        },
        {
          id: "certificates-tls-and-safe-crypto",
          title: "Certificates, TLS and using crypto safely",
          objectives: [
            "Explain how certificates and certificate authorities let browsers trust a server's public key",
            "Recognise dangerous shortcuts such as disabling certificate verification",
            "Explain why you should use vetted libraries instead of writing your own cryptography",
          ],
          body: `Public-key cryptography has a gap. When your browser receives a public key from \`shop.example.com\`, how does it know the key really belongs to that shop and not to someone sitting on the same Wi-Fi network? **Certificates** fill that gap.

## Certificates and certificate authorities

A **certificate** is a document that says, in effect, "this public key belongs to \`shop.example.com\`". It is digitally signed by a **certificate authority (CA)**: an organisation that checks the requester controls the domain before signing.

Your operating system and browser ship with a list of trusted **root certificates**. Roots usually sign **intermediate** certificates, which in turn sign website certificates. This **chain of trust** runs from the site's certificate up to a root your device already trusts.

When you connect to an HTTPS site, the browser checks, among other things, that:

- the chain leads to a trusted root and every signature is valid;
- the name in the certificate matches the site you asked for;
- the certificate is within its validity dates.

If any check fails, you get a full-page warning. Don't train yourself, or your users, to click through these warnings. They are exactly what stops someone in the middle of the connection from presenting their own key.

Certificates expire, and expired certificates cause outages. Automate renewal. Many certificate authorities support the ACME protocol, which lets servers request and renew certificates automatically.

## The most dangerous shortcut

When a developer hits a certificate error in code, a search will quickly suggest switching verification off:

\`\`\`python
# DON'T: this accepts any certificate from anyone
requests.get("https://api.partner.example/orders", verify=False)
\`\`\`

\`\`\`javascript
// DON'T: the Node.js equivalent for an HTTPS agent
const agent = new https.Agent({ rejectUnauthorized: false });
\`\`\`

With verification off, the connection is still encrypted, but you no longer know *who* you're encrypting to. Anyone who can intercept traffic can present their own certificate and read or change everything. Fix the real cause instead: an incomplete certificate chain on the server, an expired certificate, the wrong hostname, or a private CA that needs to be added to the trusted list explicitly.

## Don't roll your own crypto

Cryptography fails in ways that don't show up in testing. Code that encrypts and decrypts correctly can still be completely insecure. Real-world mistakes include:

- **Weak randomness:** using \`Math.random()\` for tokens or keys. It isn't designed to be unpredictable. Use \`crypto.getRandomValues()\` in browsers, \`crypto.randomBytes()\` in Node.js, or Python's \`secrets\` module.
- **Reusing values that must be unique,** such as a *nonce* (a "number used once") with the same key, which can let an attacker recover data.
- **Choosing an insecure mode,** such as AES in ECB (electronic codebook) mode, which encrypts identical blocks of data identically and so leaks patterns.
- **Comparing secrets with \`==\`,** which can leak timing information; use a constant-time comparison such as \`hmac.compare_digest\`.
- **Encrypting without integrity protection,** so an attacker can alter ciphertext undetected.

:::warning Misconception: "Our custom algorithm is secret, so it's extra secure"
A long-standing design rule, known as **Kerckhoffs's principle**, says a system should stay secure even if everything about it except the key is public. Standard algorithms have survived years of public scrutiny by specialists. A secret home-made scheme has had no scrutiny, and secrets about *how* it works tend to leak or be reverse-engineered.
:::

## What to use instead

- **For data in transit:** TLS, using your platform's standard HTTPS client with verification on.
- **For passwords:** a password-hashing library (Argon2id, scrypt or bcrypt).
- **For encrypting data:** a high-level, well-reviewed library such as libsodium, or your platform's API (the Web Crypto API in browsers), using authenticated encryption that protects both secrecy and integrity.
- **For random tokens:** the platform's cryptographically secure generator.

High-level libraries choose safe modes, nonces and comparisons for you. Your job is to use them for the right purpose and to protect the keys.`,
          keyTerms: [
            { term: "Certificate authority (CA)", definition: "An organisation trusted to sign certificates after checking that the requester controls the domain." },
            { term: "Chain of trust", definition: "The sequence of signed certificates linking a website's certificate to a trusted root." },
            { term: "Kerckhoffs's principle", definition: "A system should remain secure even if everything about it except the key is public." },
          ],
          exercise: {
            type: "match",
            title: "Certificates and safe crypto",
            prompt: "Match each term to its description.",
            pairs: [
              ["Certificate authority", "Signs certificates after checking the requester controls the domain"],
              ["Root certificate", "A certificate already trusted by your browser or operating system"],
              ["Hostname check", "Confirms the certificate was issued for the site you asked for"],
              ["verify=False", "Disables certificate checks, so you can't tell who you're talking to"],
              ["secrets module", "Python's source of cryptographically secure random values"],
              ["Kerckhoffs's principle", "Security should depend only on keeping the key secret"],
            ],
            explain:
              "Certificates link public keys to names through a chain of trust ending at a trusted root. Turning off verification removes that link. Secure randomness and public, well-studied designs are basic requirements for using cryptography safely.",
          },
          check: [
            {
              type: "scenario",
              scenario: "Calls to a partner's API fail with a certificate verification error. A teammate's pull request adds `verify=False` to the request \"to unblock the release\".",
              prompt: "What should happen?",
              options: [
                "Reject the change and fix the actual cause, such as a missing intermediate certificate or a private CA that needs to be trusted explicitly",
                "Approve it, because the traffic is still encrypted",
                "Approve it for production only",
                "Approve it and add a comment saying it is temporary",
              ],
              answer: 0,
              feedback: [
                "Correct: verification is what proves you're talking to the partner and not an interceptor.",
                "Encryption to an unknown party protects nothing; an interceptor can read and alter the data.",
                "Production is exactly where an interception would do the most harm.",
                "\"Temporary\" security exceptions tend to become permanent, and the risk is immediate.",
              ],
              explain: "Disabling certificate verification removes server authentication. Diagnose and fix the certificate problem instead.",
            },
            {
              type: "single",
              prompt: "Which is the right way to generate a password-reset token in Node.js?",
              options: [
                "crypto.randomBytes(32).toString(\"hex\")",
                "Math.random().toString(36)",
                "Date.now().toString()",
                "The user's ID encoded in Base64",
              ],
              answer: 0,
              feedback: [
                "Correct: randomBytes uses a cryptographically secure random number generator.",
                "Math.random isn't designed to be unpredictable, so its output can sometimes be predicted.",
                "Timestamps are easy to guess.",
                "Base64 is reversible encoding of a predictable value.",
              ],
              explain: "Security tokens must come from a cryptographically secure random source.",
            },
          ],
          takeaways: [
            "Certificates bind a public key to a name and are trusted through a chain leading to a root your device trusts.",
            "Never disable certificate verification; fix the underlying certificate problem.",
            "Don't build your own cryptography: use TLS, password-hashing libraries, high-level crypto libraries and secure random generators.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "A config file contains `password: c3VwZXJzZWNyZXQ=`. How should you treat this value?",
            options: [
              "As plain text: it's Base64-encoded, which anyone can decode",
              "As safely encrypted",
              "As a one-way hash that can't be reversed",
              "As harmless, because it doesn't look like a password",
            ],
            answer: 0,
            feedback: [
              "Correct: Base64 is an encoding with no key; decoding takes seconds.",
              "There is no key involved, so it isn't encrypted.",
              "Base64 is fully reversible, unlike a hash.",
              "Scrambled-looking text is not protected text.",
            ],
            explain: "Encoding provides no confidentiality. Treat Base64-encoded secrets as exposed.",
          },
          {
            type: "order",
            prompt: "Put the steps of signing and verifying a software release in order.",
            items: [
              "The vendor hashes the release file",
              "The vendor signs the hash with its private key",
              "The vendor publishes the file and the signature",
              "A user downloads both and checks the signature with the vendor's public key",
            ],
            explain: "Signing works on a hash of the data using the private key; anyone can then verify it with the matching public key.",
          },
          {
            type: "fill",
            prompt: "In public-key cryptography, you can share your ____ key with anyone, but you must keep the other key of the pair secret.",
            accept: ["public"],
            explain: "The public key is meant to be shared; the private key must never be disclosed.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "This function generates password-reset tokens. Click the line that makes the tokens unsafe.",
            code: `function createResetToken() {
  let token = "";
  for (let i = 0; i < 32; i++) {
    token += Math.floor(Math.random() * 16).toString(16);
  }
  return token;
}`,
            answerLine: 4,
            fix: "  // replace the loop with: return crypto.randomBytes(16).toString(\"hex\");",
            explain: "Math.random is not a cryptographically secure generator, so tokens may be predictable. Use crypto.randomBytes in Node.js or crypto.getRandomValues in browsers.",
          },
          {
            type: "multi",
            prompt: "Which statements about TLS (HTTPS) are true? Select all that apply.",
            options: [
              "It uses asymmetric cryptography to authenticate the server and agree on keys",
              "It uses fast symmetric encryption for the bulk of the data",
              "The browser checks that the certificate's name matches the site you requested",
              "A valid certificate proves the website's owner is honest",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes: key pairs handle authentication and key agreement.",
              "Yes: symmetric encryption is much faster for the data itself.",
              "Yes: the name check stops a valid certificate for another site from being accepted.",
              "No: a certificate shows control of a domain, not the owner's honesty.",
            ],
            explain: "TLS combines asymmetric and symmetric cryptography and authenticates the domain name, not the trustworthiness of its owner.",
          },
          {
            type: "scenario",
            scenario: "A developer proposes protecting customer files with a clever custom cipher of their own design, arguing that \"nobody can attack an algorithm they don't know\".",
            prompt: "What is the best response?",
            options: [
              "Use a vetted library with standard authenticated encryption; security should rest on the key, not on keeping the design secret",
              "Accept it if the developer is experienced",
              "Accept it, but run the custom cipher twice for extra strength",
              "Accept it, but only for files that aren't sensitive",
            ],
            answer: 0,
            feedback: [
              "Correct: this is Kerckhoffs's principle, and vetted libraries avoid subtle mistakes.",
              "Even experts have their designs publicly reviewed for years before trusting them.",
              "Repeating a weak scheme doesn't make it strong.",
              "If files aren't sensitive, they don't need a custom cipher; if they are, they need a proven one.",
            ],
            explain: "Use standard, publicly analysed algorithms through high-level libraries. Secret designs give false confidence.",
          },
          {
            type: "short",
            prompt: "In two or three sentences, explain the difference between hashing and encryption, with one appropriate use for each.",
            modelAnswer:
              "Hashing is a one-way function that produces a fixed-size digest with no key, so the original can't be recovered from it; it suits integrity checks such as verifying a download, and passwords when a slow, salted algorithm is used. Encryption is reversible by someone with the right key and protects confidentiality, for example a backup that must be restored later.",
            keyPoints: [
              "Hashing is one-way and uses no key",
              "Encryption is reversible with a key",
              "An appropriate use for each, such as integrity checks for hashing and confidential storage or transport for encryption",
            ],
          },
        ],
      },
    },
    {
      id: "secure-operations",
      title: "Secure development and operations",
      summary: "Keeping systems safe after launch: managing secrets, updating dependencies, logging and monitoring, backups, incident response and vulnerability disclosure.",
      lessons: [
        {
          id: "secrets-and-updates",
          title: "Secrets, dependencies and patching",
          objectives: [
            "Keep secrets out of source code and respond correctly when one leaks",
            "Manage third-party dependencies and prioritise security updates",
            "Verify the integrity of downloaded software",
          ],
          body: `Software that was secure on launch day doesn't stay that way by itself. Credentials leak, and new vulnerabilities are found in code you didn't write. This lesson covers two everyday operational habits: handling **secrets** properly and keeping **dependencies** up to date.

## Secrets don't belong in code

A **secret** is any credential your software uses: database passwords, API keys, signing keys, tokens for cloud services. The most common mistake is writing them straight into source code:

\`\`\`javascript
// DON'T: anyone who can read the repository can use this key
const stripeKey = "sk_live_...";
\`\`\`

Once a secret is committed, it spreads: to every clone of the repository, to backups, to the logs of automated build systems (often called continuous integration, or CI) and sometimes to public mirrors. Automated tools scan public code hosting sites for exposed credentials continuously, so a key pushed to a public repository can be found very quickly.

Instead:

- **Load secrets from the environment** at runtime, for example from environment variables, and keep local \`.env\` files out of version control with \`.gitignore\`.
- **Use a secrets manager** in production, such as a cloud provider's secret store or a dedicated vault, so secrets are encrypted, access-controlled and audited.
- **Never put secrets in front-end code.** Everything sent to a browser or bundled into a mobile app can be extracted by users. Keep secret keys on the server.
- **Give each secret least privilege:** a key that only reads analytics can't issue refunds.
- **Turn on secret scanning** in your repository host or CI pipeline so leaks are caught before or soon after they're pushed.

:::warning Misconception: "I deleted the commit, so the leak is fixed"
Git keeps history, and copies may already exist in forks, clones, caches and other people's machines. Assume a leaked secret is compromised. The fix is to **revoke or rotate it** with the provider straight away, then check the provider's logs for misuse. Cleaning history is a tidy-up afterwards, not the remedy.
:::

## Dependencies: most of your code isn't yours

A typical web application pulls in many open-source packages, and each of those has dependencies of its own. When a vulnerability is found in one of them, it's usually published with a **CVE** (Common Vulnerabilities and Exposures) identifier and a severity score, and fixed in a newer version.

Good dependency hygiene looks like this:

1. **Know what you use.** Commit your lock file (\`package-lock.json\`, \`poetry.lock\` and similar) so builds are repeatable and auditable.
2. **Scan automatically.** Tools such as \`npm audit\`, \`pip-audit\` and dependency-update bots in code hosting platforms report known vulnerabilities and propose upgrades.
3. **Update regularly,** in small steps with tests, rather than in one painful jump every two years.
4. **Prioritise sensibly.** A severity score doesn't tell you everything. Ask whether the vulnerable code is reachable in your app, whether the system is exposed to the internet, and whether the flaw is being exploited in the wild. CISA's Known Exploited Vulnerabilities catalogue lists flaws confirmed to be under active attack, which makes it a useful input for deciding what to patch first.
5. **Remove what you don't use.** Every dependency is code you're trusting.
6. **Be careful what you add.** Check that a package is the one you meant (attackers publish lookalike names) and that it is maintained.

The same applies to operating systems, databases, container images and network devices: apply security updates promptly, and have a way to know when they're needed.

## Verifying what you download

When you download software or a release artefact, check that it's exactly what the publisher released. Publishers often provide a **checksum** (a SHA-256 digest) and, better, a **digital signature**. A checksum detects corruption or tampering *if* you got the checksum from a trustworthy place. A signature also proves who published the file, because only the publisher's private key could have produced it. Package managers do much of this checking for you, which is another reason to install through them rather than copying files around by hand.`,
          keyTerms: [
            { term: "Secrets manager", definition: "A service that stores credentials encrypted, controls who can read them and records access." },
            { term: "CVE", definition: "Common Vulnerabilities and Exposures: a public identifier for a specific known vulnerability." },
            { term: "Lock file", definition: "A file recording the exact versions of every dependency, so builds are repeatable." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Verify a download's checksum",
            prompt: `A publisher lists a SHA-256 checksum for each release. Write \`verify_download(data, expected_hex)\`, where \`data\` is the downloaded file's bytes and \`expected_hex\` is the published checksum as text.

- Compute the SHA-256 digest of \`data\` as a hexadecimal string with \`hashlib\`.
- Published checksums are sometimes copied with surrounding spaces or in upper case, so **strip whitespace and lower-case** \`expected_hex\` before comparing.
- Return \`True\` only if they match, otherwise \`False\`.

\`RELEASE\` and \`PUBLISHED_SHA256\` are provided so you can try your function.

(SHA-256 is the right tool here because integrity checks *should* be fast. It would be the wrong tool for storing passwords.)`,
            starter: `import hashlib

RELEASE = b"DevFoundy release 1.4.2"
PUBLISHED_SHA256 = "054c2d708fd7f7f5965a4019a00113e86bb720fdbdf5aa9591747d64f2e97604"

def verify_download(data, expected_hex):
    # Only checks that something was downloaded. Compare the digest instead.
    return len(data) > 0

print(verify_download(RELEASE, PUBLISHED_SHA256))
`,
            solution: `import hashlib

RELEASE = b"DevFoundy release 1.4.2"
PUBLISHED_SHA256 = "054c2d708fd7f7f5965a4019a00113e86bb720fdbdf5aa9591747d64f2e97604"

def verify_download(data, expected_hex):
    actual = hashlib.sha256(data).hexdigest()
    return actual == expected_hex.strip().lower()

print(verify_download(RELEASE, PUBLISHED_SHA256))
`,
            tests: [
              { name: "accepts the genuine release", check: "verify_download(RELEASE, PUBLISHED_SHA256) is True" },
              { name: "rejects a modified file", check: "verify_download(b'DevFoundy release 1.4.3', PUBLISHED_SHA256) is False" },
              { name: "accepts an upper-case checksum", check: "verify_download(RELEASE, PUBLISHED_SHA256.upper()) is True" },
              { name: "ignores surrounding whitespace", check: "verify_download(RELEASE, '  ' + PUBLISHED_SHA256 + '  ') is True" },
              { name: "rejects an empty checksum", check: "verify_download(RELEASE, '') is False" },
            ],
            hints: [
              "hashlib.sha256(data).hexdigest() returns the digest as lower-case hexadecimal text.",
              "Normalise the published value with expected_hex.strip().lower().",
              "Return the result of the comparison directly; it's already True or False.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A developer notices they pushed a live cloud API key to a public repository an hour ago. They have already removed it in a new commit.",
              prompt: "What is the most important next step?",
              options: [
                "Revoke or rotate the key with the provider immediately, then check its logs for misuse",
                "Nothing more: the key is no longer in the latest version",
                "Make the repository private",
                "Rewrite the git history to remove the key, then carry on using it",
              ],
              answer: 0,
              feedback: [
                "Correct: assume the key is compromised. Only revoking it makes copies useless.",
                "The key remains in history, and copies may already exist elsewhere.",
                "Making the repository private doesn't affect copies that were already taken.",
                "Cleaning history is good housekeeping, but the exposed key must still be replaced.",
              ],
              explain: "A leaked secret must be treated as compromised: revoke or rotate it first, then investigate and tidy up.",
            },
            {
              type: "single",
              prompt: "Your dependency scanner reports 40 vulnerabilities. Which one should usually be fixed first?",
              options: [
                "One that is being actively exploited and affects an internet-facing service",
                "The one in the package with the longest name",
                "One in a development-only tool that never runs in production",
                "Whichever was reported most recently",
              ],
              answer: 0,
              feedback: [
                "Correct: active exploitation plus exposure means high likelihood and high impact.",
                "The package name says nothing about risk.",
                "Development-only tools still matter, but they're usually less exposed than production services.",
                "Recency alone doesn't measure risk.",
              ],
              explain: "Prioritise by risk: known exploitation, exposure and reachability, not just the order of the report.",
            },
          ],
          takeaways: [
            "Keep secrets out of code and front ends; load them at runtime from the environment or a secrets manager.",
            "If a secret leaks, revoke or rotate it immediately; removing it from history is not enough.",
            "Scan and update dependencies regularly, prioritise actively exploited and exposed flaws, and verify downloads.",
          ],
          resources: [
            { title: "Secrets Management Cheat Sheet (OWASP)", url: "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html", note: "Storing, rotating and auditing secrets" },
            { title: "Known Exploited Vulnerabilities Catalog (CISA)", url: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog", note: "Vulnerabilities confirmed to be exploited in the wild" },
          ],
        },
        {
          id: "logging-monitoring-backups",
          title: "Logging, monitoring and backups",
          objectives: [
            "Decide which security events to log and which data must never be logged",
            "Explain why logs need monitoring and alerts to be useful",
            "Apply the 3-2-1 backup rule and test restores",
          ],
          body: `Prevention eventually fails somewhere. When it does, two things decide how bad the outcome is: whether you **notice** quickly, and whether you can **recover**. Logging and monitoring give you the first; backups give you the second.

## What to log

Security-relevant events deserve a log entry:

- Logins, both successful and failed, and logouts
- Password, email and MFA changes
- Access control failures, such as a user requesting someone else's record
- Administrative actions: creating users, changing roles, changing configuration
- Input that fails validation in suspicious ways, and unexpected server errors

Each entry should answer **who, what, when, where and with what result**: a timestamp, the user or service identity, the action, the target, the source address and the outcome. A request ID that also appears in other services' logs makes it much easier to trace one action through a system.

## What never to log

Logs are copied to many places and read by many people, so treat them as semi-public:

- **No passwords**, not even failed attempts, which are often a user's real password with a typo.
- **No session IDs, tokens or API keys.** A logged session ID is a stolen session waiting to happen.
- **No full card numbers or other highly sensitive personal data.** Log only what you need, masked where possible.

:::warning Misconception: "Log everything, just in case"
Logging everything creates a second, poorly protected copy of your most sensitive data, and buries the events that matter in noise. Decide in advance which events you need for detection and investigation, and log those well.
:::

## Protecting the logs themselves

- **Structure your logs,** for example as JSON fields, rather than gluing user input into a line of text. Otherwise input containing line breaks can forge fake log entries.
- **Send logs off the machine** to a central store. An attacker who controls a server can edit its local logs.
- **Restrict access** and keep logs for a defined period that suits your investigation needs and legal obligations.

## Monitoring: someone has to look

Logs that nobody reads only help after the damage is done. **Monitoring** turns logs into alerts:

- Many failed logins for one account, or one address trying many accounts
- A new administrator account, or an unusual permission change
- Large data exports, or access at unusual times or from unusual places
- Error rates or traffic suddenly spiking

Every alert needs an owner and a defined response, and alerts should be tested. Too many noisy alerts train people to ignore them, so tune them over time.

## Backups: the 3-2-1 rule

Backups are your recovery from ransomware, deleted data, failed upgrades and hardware loss. A widely used rule of thumb is **3-2-1**:

- **3** copies of your data (the original plus two backups)
- on **2** different types of storage
- with **1** copy off-site

Ransomware often targets backups it can reach, so keep at least one copy **offline or immutable**, meaning it cannot be changed or deleted for a set period, even by an administrator account. Encrypt backups, and protect the keys separately from the backups.

Two further traps catch many teams:

- **Sync is not backup.** A synced folder faithfully copies deletions and encrypted files too.
- **An untested backup is a hope, not a plan.** Restore from backup on a schedule, measure how long it takes, and check the data is complete.`,
          keyTerms: [
            { term: "Structured logging", definition: "Recording log entries as separate named fields, such as JSON, instead of free text." },
            { term: "Monitoring", definition: "Continuously analysing logs and metrics and alerting people when something needs attention." },
            { term: "Immutable backup", definition: "A backup that cannot be modified or deleted for a set period, even by administrators." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Redact secrets from log lines",
            prompt: `Some older code writes log lines made of space-separated \`key=value\` fields, like:

\`user=sam action=login password=hunter2 ip=203.0.113.5\`

The real fix is to stop logging secrets, but as a safety net, write \`redactSecrets(line)\`. It returns the line with the **value** of every sensitive field replaced by \`[REDACTED]\`.

- The sensitive keys are listed in \`SENSITIVE_KEYS\`. Match keys **ignoring case**, but keep the key's original spelling in the output.
- Split each field at the **first** \`=\` only, because values such as tokens may contain \`=\` themselves.
- Leave fields without an \`=\` and all other fields unchanged, and keep single spaces between fields.`,
            starter: `const SENSITIVE_KEYS = ["password", "token", "api_key", "secret", "session"];

function redactSecrets(line) {
  // Only catches lower-case "password". Extend it.
  return line
    .split(" ")
    .map((field) => (field.startsWith("password=") ? "password=[REDACTED]" : field))
    .join(" ");
}
`,
            solution: `const SENSITIVE_KEYS = ["password", "token", "api_key", "secret", "session"];

function redactSecrets(line) {
  return line
    .split(" ")
    .map((field) => {
      const eq = field.indexOf("=");
      if (eq === -1) return field;
      const key = field.slice(0, eq);
      if (SENSITIVE_KEYS.includes(key.toLowerCase())) return key + "=[REDACTED]";
      return field;
    })
    .join(" ");
}
`,
            tests: [
              { name: "redacts a password", check: "redactSecrets('user=sam action=login password=hunter2 ip=203.0.113.5') === 'user=sam action=login password=[REDACTED] ip=203.0.113.5'" },
              { name: "redacts a token whose value contains =", check: "redactSecrets('event=api token=abc123== status=200') === 'event=api token=[REDACTED] status=200'" },
              { name: "matches keys ignoring case but keeps their spelling", check: "redactSecrets('API_KEY=k9 Session=xyz') === 'API_KEY=[REDACTED] Session=[REDACTED]'" },
              { name: "leaves ordinary fields alone", check: "redactSecrets('user=sam action=logout') === 'user=sam action=logout'" },
              { name: "leaves fields without = unchanged", check: "redactSecrets('login ok user=sam secret=s3') === 'login ok user=sam secret=[REDACTED]'" },
              { name: "does not redact keys that only contain a sensitive word", check: "redactSecrets('password_changed=true') === 'password_changed=true'" },
            ],
            hints: [
              "Split the line on spaces, transform each field with map, then join with a single space.",
              "Use field.indexOf(\"=\") to find the first equals sign; slice before it for the key.",
              "Compare key.toLowerCase() against SENSITIVE_KEYS, but rebuild the field with the original key.",
            ],
          },
          check: [
            {
              type: "multi",
              prompt: "Which of these should never be written to application logs? Select all that apply.",
              options: [
                "The password a user typed in a failed login",
                "A user's session ID",
                "The user ID and timestamp of a failed login",
                "An API key sent in a request header",
              ],
              answers: [0, 1, 3],
              feedback: [
                "Correct to exclude: failed passwords are often real passwords with a typo.",
                "Correct to exclude: a session ID lets anyone who reads the log act as that user.",
                "This should be logged: it's exactly what you need to detect password-guessing attacks.",
                "Correct to exclude: a logged key is a leaked key.",
              ],
              explain: "Log who did what and when, but never credentials or session identifiers.",
            },
            {
              type: "scenario",
              scenario: "A small firm's only backup is a cloud folder that syncs continuously with the office file server. Ransomware encrypts the file server.",
              prompt: "What is the likely outcome, and what would have prevented it?",
              options: [
                "The encrypted files sync to the cloud folder too; an offline or immutable copy kept per the 3-2-1 rule would have survived",
                "The cloud copy is safe, because cloud storage can't be affected by ransomware",
                "Nothing is lost, because sync folders keep the original files automatically",
                "The firm can decrypt the files using the sync software",
              ],
              answer: 0,
              feedback: [
                "Correct: sync faithfully copies the damage. An offline or immutable copy can't be overwritten.",
                "Synced storage receives whatever changes the source makes, including encrypted files.",
                "Some services keep previous versions for a while, but relying on that without testing is a gamble, not a backup plan.",
                "Sync software has no way to undo ransomware encryption.",
              ],
              explain: "Sync is not backup. Keep 3 copies on 2 types of storage with 1 off-site, and make at least one offline or immutable.",
            },
          ],
          takeaways: [
            "Log security events with who, what, when, where and outcome, but never passwords, tokens or session IDs.",
            "Logs only help if they are protected, centralised and monitored, with alerts that someone acts on.",
            "Follow 3-2-1 with an offline or immutable copy, remember that sync isn't backup, and test your restores.",
          ],
          resources: [
            { title: "Logging Cheat Sheet (OWASP)", url: "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html", note: "Which events to log and how to protect logs" },
          ],
        },
        {
          id: "incident-response-and-disclosure",
          title: "Incident response and responsible disclosure",
          objectives: [
            "Describe the phases of incident response and why their order matters",
            "Respond to a common incident, such as a leaked credential, in a structured way",
            "Report a vulnerability responsibly, and receive reports well as an organisation",
          ],
          body: `A **security incident** is an event that actually or potentially harms the confidentiality, integrity or availability of your systems or data. Incidents are stressful, and stress leads to rushed decisions that make things worse. A simple, rehearsed process is what keeps a response calm.

## The phases of incident response

One common way to describe incident response uses six phases:

1. **Prepare.** Before anything happens: know who to call, who can make decisions, where logs and backups are, and how to reach your hosting and software providers. Write short runbooks for likely incidents and rehearse them.
2. **Detect and analyse.** Confirm something is really wrong, work out what is affected, and judge how severe it is. Start a timeline and record what you find.
3. **Contain.** Stop the damage from spreading: disable a compromised account, isolate an affected server from the network, revoke a leaked key.
4. **Eradicate.** Remove the cause: patch the vulnerability, remove malicious code, close the hole that let the attacker in.
5. **Recover.** Restore normal service carefully, from clean backups where needed, and watch closely for signs of the attacker returning.
6. **Learn.** Hold a post-incident review: what happened, what helped, what slowed you down, and what will change.

NIST's incident handling guidance has grouped these activities in slightly different ways over the years, for example combining containment, eradication and recovery into one phase. The ideas are the same: prepare, understand, stop the spread, fix the cause, restore and improve.

:::warning Misconception: "The first thing to do is wipe and rebuild the server"
Rebuilding immediately feels decisive, but it destroys the evidence you need to understand how the attacker got in and what they took. If you don't find the cause, a rebuilt server can be compromised again the same way. Contain first, for example by isolating the machine, preserve logs and evidence, and then eradicate and rebuild.
:::

## A worked example: a leaked database password

Monitoring alerts you that the production database password appears in a public code repository.

- **Detect and analyse:** confirm the credential is real and current, find out when it was published, and check the database logs for connections from unfamiliar addresses since then.
- **Contain:** rotate the password immediately and update the application's secret. If the database is reachable from the internet, restrict it to the application's network.
- **Eradicate:** remove the secret from code, add secret scanning to the pipeline, and move the credential into a secrets manager.
- **Recover:** confirm the application works with the new credential, and keep watching the database logs.
- **Learn:** ask why it was possible to commit a production password, and fix the process, not the person.

Communication runs alongside every phase. Keep stakeholders informed, involve legal or data protection colleagues early if personal data might be affected, and remember that some laws require notifying regulators or affected people within fixed deadlines. The EU's GDPR, for example, sets a deadline measured in hours for notifying the supervisory authority about many personal data breaches.

## Responsible disclosure

Sometimes *you* find a vulnerability in someone else's system. **Responsible disclosure** (often called *coordinated vulnerability disclosure*) is the ethical way to handle it:

- **Stop once you've confirmed the problem.** Don't access other people's data, change anything or test further than needed.
- **Report privately** to the organisation, using its published security contact. Many sites publish one in a \`security.txt\` file at \`/.well-known/security.txt\`, a format standardised in RFC 9116, an internet standards document.
- **Give clear details** so they can reproduce it, and allow reasonable time for a fix before discussing it publicly.
- **Follow the rules** of any bug bounty or disclosure policy, which define what testing is permitted.

If you run a service, make reporting easy: publish a security contact and a disclosure policy, acknowledge reports quickly, keep reporters informed and thank them. Threatening people who report problems in good faith discourages exactly the help you need.`,
          keyTerms: [
            { term: "Containment", definition: "Actions that stop an incident from spreading or causing further harm." },
            { term: "Post-incident review", definition: "A blameless meeting after an incident to learn what happened and what to improve." },
            { term: "security.txt", definition: "A standard file at /.well-known/security.txt that tells researchers how to report vulnerabilities." },
          ],
          exercise: {
            type: "order",
            title: "Respond to a compromised account",
            prompt: "An administrator account was used to export customer data at 3 a.m. from an unfamiliar country. Put the response steps in a sensible order.",
            items: [
              "Confirm the alert is genuine and identify which data and systems are affected",
              "Disable the account and end its active sessions",
              "Find and close how the account was compromised, then reset credentials and enforce phishing-resistant MFA",
              "Restore normal access and monitor closely for further suspicious activity",
              "Hold a blameless review and update runbooks and controls",
            ],
            explain:
              "Analyse first so you act on facts, contain to stop further export, eradicate the cause so the attacker can't simply return, recover with monitoring, and finally learn from it. Communication and evidence preservation run alongside every step.",
          },
          check: [
            {
              type: "single",
              prompt: "While testing your own app, you notice that changing an ID in a partner company's public API returns other customers' records. What should you do?",
              options: [
                "Stop, record only what's needed to show the issue, and report it privately through the partner's security contact",
                "Download all the records to prove how serious it is",
                "Post the details publicly so the partner is pressured to fix it",
                "Ignore it, since it's not your system",
              ],
              answer: 0,
              feedback: [
                "Correct: confirm minimally, avoid accessing more data, and report privately.",
                "Accessing more data harms the people affected and may be unlawful.",
                "Publishing before a fix exposes everyone whose data is at risk.",
                "Customers' data remains exposed; a private report helps get it fixed.",
              ],
              explain: "Responsible disclosure means minimal testing, a private report and time for the organisation to fix the problem.",
            },
            {
              type: "scenario",
              scenario: "Your team discovers malware on a web server. A colleague wants to wipe the disk and reinstall straight away.",
              prompt: "What is the better first move?",
              options: [
                "Isolate the server from the network and preserve logs and evidence before rebuilding",
                "Wipe immediately; speed is all that matters",
                "Leave the server running normally to see what the malware does",
                "Restore last night's backup over the running server",
              ],
              answer: 0,
              feedback: [
                "Correct: containment stops the spread while keeping the evidence you need to find the cause.",
                "Wiping destroys evidence, and without the cause the server may be compromised again.",
                "Leaving it connected lets the damage continue.",
                "Restoring without knowing the cause can reintroduce the same weakness, and the backup may also be affected.",
              ],
              explain: "Contain first and preserve evidence; eradication and recovery come once you understand what happened.",
            },
          ],
          takeaways: [
            "Incident response follows prepare, detect and analyse, contain, eradicate, recover and learn, with communication throughout.",
            "Contain and preserve evidence before rebuilding, and fix the root cause so the attacker can't return.",
            "Report vulnerabilities privately and minimally; as an organisation, publish a contact and welcome reports.",
          ],
          resources: [
            { title: "Vulnerability Disclosure Cheat Sheet (OWASP)", url: "https://cheatsheetseries.owasp.org/cheatsheets/Vulnerability_Disclosure_Cheat_Sheet.html", note: "Guidance for researchers and organisations" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "order",
            prompt: "Put these incident response phases in order.",
            items: ["Prepare", "Detect and analyse", "Contain", "Eradicate", "Recover", "Learn from the incident"],
            explain: "Preparation comes before any incident. Then you understand the incident, stop it spreading, remove the cause, restore service and improve.",
          },
          {
            type: "debug",
            language: "python",
            prompt: "This login handler leaks sensitive data. Click the line that should be changed.",
            code: `def login(username, password):
    user = find_user(username)
    logger.info("login attempt user=%s password=%s", username, password)
    if user and verify_password(user.password_hash, password):
        return start_session(user)
    return None`,
            answerLine: 3,
            fix: "    logger.info(\"login attempt user=%s\", username)",
            explain: "Passwords must never be logged, including failed attempts, which are often a real password with a typo.",
          },
          {
            type: "fill",
            prompt: "The 3-2-1 backup rule says to keep 3 copies of your data, on 2 different types of storage, with 1 copy kept ____.",
            accept: ["off-site", "offsite", "off site"],
            explain: "An off-site copy survives fire, theft and incidents that affect your main location. Make at least one copy offline or immutable too.",
          },
          {
            type: "scenario",
            scenario: "A front-end developer puts the company's payment provider secret key into the JavaScript bundle so the browser can create charges directly.",
            prompt: "What is wrong with this?",
            options: [
              "Anything shipped to the browser can be read by users, so the secret key is effectively public; charges must be created on the server",
              "Nothing, as long as the bundle is minified",
              "It's fine if the site uses HTTPS",
              "It's only a problem if the key is in a comment",
            ],
            answer: 0,
            feedback: [
              "Correct: users can read all front-end code, so secret keys must stay on the server.",
              "Minification makes code harder to read, not secret.",
              "HTTPS protects the code in transit, but the browser and its user still receive it.",
              "The key is readable wherever it appears in the bundle.",
            ],
            explain: "Front-end code is public. Secret credentials belong only on servers, loaded from the environment or a secrets manager.",
          },
          {
            type: "multi",
            prompt: "Which actions are part of responsible disclosure when you find a vulnerability in someone else's website? Select all that apply.",
            options: [
              "Report it privately using the organisation's security contact",
              "Avoid accessing more data than needed to confirm the issue",
              "Allow reasonable time for a fix before discussing it publicly",
              "Demonstrate impact by changing other users' data",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes: a private report lets them fix it before others exploit it.",
              "Yes: minimal testing protects the people whose data is at risk.",
              "Yes: coordination gives users a chance to be protected first.",
              "No: altering data causes harm and goes far beyond confirming the problem.",
            ],
            explain: "Report privately, test minimally and coordinate the timing of any publication.",
          },
          {
            type: "single",
            prompt: "Why should application logs be sent to a central store rather than only kept on each server?",
            options: [
              "An attacker who controls a server can alter or delete its local logs",
              "Central storage makes logs encrypted automatically",
              "It removes the need to monitor them",
              "Local logs can't record timestamps",
            ],
            answer: 0,
            feedback: [
              "Correct: off-machine logs survive the compromise of the machine they describe.",
              "Encryption depends on configuration, not on location.",
              "Central logs still need monitoring and alerts to be useful.",
              "Local logs can record timestamps; the issue is their integrity after a compromise.",
            ],
            explain: "Centralising logs protects their integrity and makes correlation across systems possible.",
          },
          {
            type: "short",
            prompt: "A teammate says, \"We have backups, so ransomware isn't a concern.\" Give two questions you would ask to check whether that's true, and explain why each matters.",
            modelAnswer:
              "First, is at least one copy offline or immutable? Ransomware often encrypts or deletes any backups it can reach, so connected or synced copies may be destroyed too. Second, when did we last test a full restore, and how long did it take? An untested backup may be incomplete or corrupt, or take far too long to restore to keep the business running.",
            keyPoints: [
              "Whether a copy is offline, immutable or otherwise out of the attacker's reach",
              "Whether restores have been tested recently and successfully",
              "How long recovery takes, or whether the 3-2-1 rule is followed",
            ],
          },
        ],
      },
    },
  ],
  project: {
    title: "Threat model and security review of a small web app",
    brief: `You've been asked to review **Shelfmate**, a small, fictional web app that lets neighbours lend books to each other. It was built quickly by volunteers and is about to open to the public. Your job is to produce a **threat model and security review** that the volunteers can act on: what they are protecting, how data flows, what could go wrong, which fixes matter most, and a checklist they can use before each release.

## How Shelfmate works

- **Accounts:** people sign up with an email address and password, then log in. Sessions use a cookie.
- **Profiles:** each member has a public profile at \`/users/<id>\` showing their name, neighbourhood and a profile photo. Photos are uploaded through the app and stored in a cloud storage bucket.
- **Books and swaps:** members list books, request to borrow a book, and send messages to arrange the swap. Messages support simple formatting (bold, italics and links).
- **Email notifications:** the server sends emails through a third-party email provider's API.
- **Donations:** a "Support us" button sends members to a payment provider's hosted checkout page. Shelfmate never sees card details.
- **Moderation:** three volunteers use an admin panel at \`/admin\` to hide abusive listings and suspend accounts.
- **Architecture:** a single-page front end calls a JSON API on one server. The server uses a PostgreSQL database. The app is deployed to a cloud host from a public code repository.

## Design notes from the volunteers

These notes describe how things work today. Some of them are security problems; part of your job is to find out which, and why.

1. The admin panel is protected by one shared password that the three moderators all know.
2. Passwords are stored as SHA-256 hashes "so they're not in plain text".
3. Messages are converted from the formatting syntax to HTML and inserted into the page with \`innerHTML\`.
4. The email provider's API key is in \`config.js\` in the repository, "because the repository is only read by us".
5. To help debugging, the server logs the full body of every request.
6. The API endpoint \`GET /api/messages/<id>\` returns a message if the requester is logged in.
7. The storage bucket for profile photos is set to "public read and list", "so images load quickly".
8. Database backups are taken nightly to the same cloud account, and nobody has tried restoring one.

## What to produce

A single document (in any format you like) with these sections: scope and assets, data flow diagram, STRIDE threats, risk ratings and prioritised mitigations, a review of every design note above, a short incident response plan for one scenario, and a pre-release security checklist. Write for the volunteers: clear, specific and actionable. You do not need to build or attack anything. This is a design review.`,
    requirements: [
      "List at least six assets, and for each say which part of the CIA triad matters most and why",
      "Draw a data flow diagram (sketched or text-based) showing external entities, processes, data stores, data flows and at least three labelled trust boundaries",
      "Identify at least 12 threats covering every STRIDE category, each tied to a specific component or data flow",
      "Rate each threat's likelihood and impact (low, medium or high) and justify the ratings in a sentence",
      "Review all eight design notes: say whether each is a problem, name the weakness, and give a specific fix",
      "Produce a prioritised list of at least eight mitigations, ordered by risk, with the threats each one addresses",
      "Write an incident response plan for a leaked email-provider API key, organised by the incident response phases",
      "Write a pre-release security checklist of 12 to 20 items, each answerable with yes or no and grouped by area",
    ],
    milestones: [
      {
        id: "scope-and-assets",
        title: "Scope and assets",
        description: "Describe what Shelfmate does, what is in and out of scope for the review, and list the assets worth protecting.",
        checks: [
          "At least six assets are listed, including data (such as passwords, messages and email addresses) and capabilities (such as the admin panel and the email-sending key)",
          "Each asset names the CIA property that matters most and explains why",
          "Assumptions and out-of-scope items (for example, the payment provider's internal security) are written down",
        ],
      },
      {
        id: "data-flows",
        title: "Data flow diagram",
        description: "Draw how data moves between members' browsers, the API server, the database, the storage bucket, the email provider, the payment provider and the admin panel.",
        checks: [
          "Every component in the brief appears as an external entity, process or data store",
          "Arrows are labelled with the data that flows, such as \"login credentials\" or \"photo upload\"",
          "At least three trust boundaries are marked, including browser to server and server to third-party services",
        ],
      },
      {
        id: "stride-threats",
        title: "STRIDE threats and risk ratings",
        description: "Walk through the diagram with STRIDE, especially at each trust boundary, and rate each threat.",
        checks: [
          "There are at least 12 threats, and every STRIDE category has at least one",
          "Each threat names the component or flow it affects",
          "Each threat has a likelihood and impact rating with a one-sentence justification",
        ],
      },
      {
        id: "design-review-and-mitigations",
        title: "Design note review and prioritised mitigations",
        description: "Assess each design note, then combine your findings into a single prioritised list of mitigations.",
        checks: [
          "All eight design notes are assessed, with the weakness named in course terms (for example, broken access control or stored XSS)",
          "Each fix is specific enough to implement, such as \"individual admin accounts with phishing-resistant MFA and an audit log\"",
          "At least eight mitigations are ordered by risk, and each one lists the threats it addresses",
        ],
      },
      {
        id: "response-and-checklist",
        title: "Incident plan and security checklist",
        description: "Plan the response to a leaked email-provider API key, and write the checklist the volunteers will use before each release.",
        checks: [
          "The incident plan covers preparation, detection and analysis, containment, eradication, recovery and lessons learned",
          "Revoking or rotating the key is the first containment step",
          "The checklist has 12 to 20 yes-or-no items grouped by area (identity, web, data, secrets, operations)",
        ],
      },
    ],
    testCases: [
      {
        name: "Trust boundary coverage",
        steps: "Take each arrow in your diagram that crosses a trust boundary, and look it up in your threat list.",
        expected: "Every boundary-crossing flow has at least one threat and at least one mitigation recorded against it.",
      },
      {
        name: "Admin panel walk-through",
        steps: "Using only your document, explain how someone outside the moderator team could misuse the admin panel, and how you would know who suspended an account.",
        expected: "Your model identifies the shared password as a spoofing and repudiation problem and proposes individual accounts, MFA (ideally phishing-resistant) and audit logging of admin actions.",
      },
      {
        name: "Message rendering path",
        steps: "Trace a message from the sender's browser to the recipient's screen, following design note 3.",
        expected: "Your review identifies stored cross-site scripting and recommends a maintained HTML sanitiser or text-only rendering, with a Content Security Policy as an extra layer.",
      },
      {
        name: "Message access check",
        steps: "Consider a logged-in member who changes the ID in GET /api/messages/<id>.",
        expected: "Your review identifies broken access control (an insecure direct object reference) and requires a server-side check that the requester is the sender or recipient.",
      },
      {
        name: "Leaked key drill",
        steps: "Read your incident plan aloud as if the email-provider key had just been found in a public repository.",
        expected: "The plan rotates or revokes the key first, checks the provider's logs for misuse, moves the new key into a secrets manager and adds secret scanning.",
      },
      {
        name: "Checklist verifiability",
        steps: "Give your checklist to someone else and ask them to answer each item for a hypothetical release.",
        expected: "Every item can be answered yes or no with evidence, such as a configuration setting, a test result or a log entry, without asking you what it means.",
      },
    ],
    rubric: [
      {
        criterion: "Threat identification",
        levels: {
          excellent: "Threats cover every STRIDE category and every trust boundary, are tied to specific components, and include non-obvious issues such as logged credentials, public bucket listing and untested backups.",
          proficient: "Threats cover every STRIDE category and the main boundaries, with a few generic or loosely tied entries.",
          developing: "Threats are generic (\"hackers could attack the site\"), miss categories, or aren't linked to the system's components.",
        },
      },
      {
        criterion: "Risk reasoning and prioritisation",
        levels: {
          excellent: "Ratings are justified by likelihood and impact, and the mitigation order clearly follows from them; easy, high-impact issues come first.",
          proficient: "Ratings are mostly sensible and the order broadly follows risk, with some unexplained choices.",
          developing: "Ratings are missing or unjustified, or the list is ordered by how alarming items sound rather than by risk.",
        },
      },
      {
        criterion: "Quality and accuracy of mitigations",
        levels: {
          excellent: "Fixes are specific, correct and proportionate (for example, Argon2id with a maintained library, server-side ownership checks, rotation plus a secrets manager), and use defence in depth where sensible.",
          proficient: "Fixes are correct but sometimes vague, such as \"improve security of the admin panel\".",
          developing: "Some fixes are incorrect, such as encrypting passwords, filtering \"<script>\" or hiding URLs, or they don't address the named threat.",
        },
      },
      {
        criterion: "Operational readiness",
        levels: {
          excellent: "The incident plan follows the phases in a sensible order with concrete actions, and the checklist is verifiable, grouped and covers secrets, updates, logging and backups.",
          proficient: "The incident plan and checklist are usable but miss a phase or include a few items that can't be verified.",
          developing: "The incident plan starts with rebuilding or wiping, or the checklist is a list of vague goals.",
        },
      },
      {
        criterion: "Clarity for the audience",
        levels: {
          excellent: "Volunteers could act on the document without help: plain language, defined terms and a clear summary of the top priorities.",
          proficient: "Mostly clear, with some unexplained jargon or a missing summary.",
          developing: "Hard to follow or act on; findings are scattered and priorities are unclear.",
        },
      },
    ],
    estimatedMinutes: 240,
    stretch: [
      "Map your top five risks to categories in the current edition of the OWASP Top 10",
      "Write a security.txt file and a one-paragraph vulnerability disclosure policy for Shelfmate",
      "Turn three checklist items into automated tests, such as a test that user A cannot read user B's messages",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "fill",
        prompt: "The CIA triad stands for confidentiality, integrity and ____.",
        accept: ["availability"],
        explain: "Availability means systems and data are usable when needed, alongside confidentiality (only authorised reading) and integrity (no unauthorised changes).",
      },
      {
        type: "scenario",
        scenario: "A threat-modelling session for a file-sharing feature finds: (A) any logged-in user can download any file by changing its ID; (B) the upload button looks slightly different in one browser; (C) uploads of very large files could slow the server for a few minutes.",
        prompt: "How should these be prioritised?",
        options: [
          "A first, then C, with B not a security issue",
          "C first, because performance affects everyone",
          "B first, because users notice it",
          "All equal, because each was found in the threat model",
        ],
        answer: 0,
        feedback: [
          "Correct: A is easy to exploit and exposes every user's files; C is a lower-impact availability issue; B is cosmetic.",
          "C is real but limited in impact compared with exposing every file.",
          "A cosmetic difference has no security impact.",
          "Risk-based prioritisation means fixing the most likely and most harmful issue first.",
        ],
        explain: "Rank by likelihood and impact. Broken access control exposing all files outranks a temporary slowdown.",
      },
      {
        type: "single",
        prompt: "Which is an appropriate way to store user passwords?",
        options: [
          "Argon2id through a maintained password-hashing library",
          "AES encryption with the key stored in the application config",
          "SHA-256 with a salt",
          "Base64 encoding",
        ],
        answer: 0,
        feedback: [
          "Correct: Argon2id is a slow, salted password-hashing function designed for this.",
          "Encryption is reversible; if the key leaks, every password is exposed.",
          "A salt helps, but SHA-256 is fast, so stolen hashes can be guessed quickly.",
          "Base64 is an encoding that anyone can reverse.",
        ],
        explain: "Passwords need a slow, salted password-hashing algorithm such as Argon2id, scrypt or bcrypt.",
      },
      {
        type: "scenario",
        scenario: "Late at night, your phone shows five login approval prompts for your work account in a row. You aren't trying to log in.",
        prompt: "What should you do?",
        options: [
          "Deny the prompts, report it to your security team and change your password, because someone likely has it",
          "Approve one so the prompts stop",
          "Ignore them and check again in the morning",
          "Turn off notifications on your phone",
        ],
        answer: 0,
        feedback: [
          "Correct: prompts you didn't start mean someone has your password and is trying to wear you down.",
          "Approving gives the attacker access, which is exactly what repeated prompts aim for.",
          "Waiting gives the attacker time to keep trying or find another route.",
          "Hiding the prompts doesn't stop the attack or protect the account.",
        ],
        explain: "Unexpected MFA prompts signal a compromised password. Deny, report and reset; phishing-resistant MFA prevents this pattern.",
      },
      {
        type: "multi",
        prompt: "An email asks you to update a supplier's bank details today. Which are warning signs of social engineering? Select all that apply.",
        options: [
          "A deadline that leaves no time to check",
          "A request to change where money is sent",
          "A sender domain that differs slightly from the usual one",
          "The email mentions an invoice number you recognise",
        ],
        answers: [0, 1, 2],
        feedback: [
          "Yes: urgency stops people from verifying.",
          "Yes: payment detail changes are a classic business email compromise pattern.",
          "Yes: lookalike domains impersonate real organisations.",
          "Not on its own: genuine details can be stolen or guessed, so familiar details don't prove the message is genuine. Verify independently either way.",
        ],
        explain: "Urgency, payment changes and lookalike domains are warning signs. Familiar details don't prove authenticity, so verify through a known channel.",
      },
      {
        type: "debug",
        language: "javascript",
        prompt: "This function shows a greeting using a name that users choose themselves. Click the line that creates an XSS risk.",
        code: `function showGreeting(name) {
  const el = document.getElementById("greeting");
  el.innerHTML = "Welcome back, " + name;
}`,
        answerLine: 3,
        fix: "  el.textContent = \"Welcome back, \" + name;",
        explain: "innerHTML parses the user-chosen name as HTML. textContent displays it as plain text.",
      },
      {
        type: "code",
        language: "javascript",
        prompt: "Complete the line so the comment is displayed as plain text and never parsed as HTML.",
        code: `commentEl.____ = comment.text;`,
        accept: ["textContent", "innerText"],
        explain: "textContent (and innerText) set the text of an element without interpreting any HTML in it. textContent is the usual choice.",
      },
      {
        type: "scenario",
        scenario: "A web app's front end hides the \"Admin\" menu from normal users, but the API route `/api/admin/users` returns the full user list to any logged-in account.",
        prompt: "Which category of weakness is this, and where must the fix go?",
        options: [
          "Broken access control; add an authorisation check on the server for that route",
          "Security misconfiguration; hide the menu more thoroughly",
          "Injection; parameterise the query behind the route",
          "Cryptographic failure; encrypt the user list",
        ],
        answer: 0,
        feedback: [
          "Correct: the server must check the caller's role on every request.",
          "Hiding the menu is already done and doesn't stop direct requests.",
          "Nothing suggests input is being interpreted as code.",
          "Encryption doesn't help when the server hands the data to anyone who asks.",
        ],
        explain: "Access control must be enforced on the server. Interface changes don't stop direct API requests.",
      },
      {
        type: "single",
        prompt: "Payroll staff need to read employees' bank account numbers, which are stored in a database. Which technique protects them at rest?",
        options: [
          "Encryption, with the key kept separately and access limited to payroll",
          "Hashing with SHA-256",
          "Base64 encoding",
          "Storing them in a column with an obscure name",
        ],
        answer: 0,
        feedback: [
          "Correct: encryption keeps data confidential while letting authorised people read it.",
          "A hash can't be reversed, so payroll couldn't read the numbers, and account numbers are guessable anyway.",
          "Encoding provides no secrecy.",
          "Obscurity isn't protection.",
        ],
        explain: "When authorised people need the original data, use encryption and protect the key.",
      },
      {
        type: "multi",
        prompt: "When your browser connects to a site over HTTPS, which of these does it check about the certificate? Select all that apply.",
        options: [
          "That it chains to a trusted root certificate",
          "That the name in it matches the site you requested",
          "That it is within its validity dates",
          "That the site's owner is trustworthy",
        ],
        answers: [0, 1, 2],
        feedback: [
          "Yes: the chain of trust must end at a root your device trusts.",
          "Yes: a certificate for a different name is rejected.",
          "Yes: expired or not-yet-valid certificates are rejected.",
          "No: certificates prove control of a domain, not honesty.",
        ],
        explain: "Certificate validation checks the chain, the name and the dates. It doesn't judge the owner's intentions.",
      },
      {
        type: "order",
        prompt: "An API key has been found in a public repository. Put the response steps in order.",
        items: [
          "Revoke or rotate the key with the provider",
          "Check the provider's logs for misuse since the leak",
          "Store the new key in a secrets manager instead of the code",
          "In the post-incident review, agree process changes such as secret scanning to stop a repeat",
        ],
        explain: "Contain first by making the leaked key useless, then investigate, then remove the cause, and finally learn from the incident to prevent a repeat.",
      },
      {
        type: "fill",
        prompt: "A public identifier for a specific known vulnerability, such as one in a library you depend on, is called a ____ ID.",
        accept: ["CVE", "CVEs", "Common Vulnerabilities and Exposures"],
        explain: "CVE (Common Vulnerabilities and Exposures) identifiers let tools and advisories refer to the same vulnerability.",
      },
      {
        type: "scenario",
        scenario: "A laptop belonging to a developer with production access is showing signs of malware. It is still connected to the company network.",
        prompt: "What is the best first containment step?",
        options: [
          "Disconnect the laptop from the network and revoke or suspend the developer's active sessions and credentials",
          "Reinstall the operating system immediately",
          "Ask the developer to keep working while IT investigates remotely",
          "Restore yesterday's backup onto the laptop",
        ],
        answer: 0,
        feedback: [
          "Correct: isolating the device and cutting off its access stops the spread while preserving evidence.",
          "Reinstalling destroys evidence before you know what was accessed.",
          "Continued use lets the malware keep acting with production access.",
          "Restoring without understanding the cause may reintroduce it and destroys evidence.",
        ],
        explain: "Containment comes before eradication: isolate the device, cut off its credentials and preserve evidence.",
      },
      {
        type: "short",
        prompt: "Using one example from identity or web security and one from operations, explain what defence in depth means and why it matters.",
        modelAnswer:
          "Defence in depth means using several independent layers of protection so one failure doesn't become a breach. For example, even if a user's password is phished, phishing-resistant MFA stops the attacker logging in; and if an attacker does get in, centralised logging and alerts on unusual activity let the team detect and contain them quickly, while tested offline backups allow recovery.",
        keyPoints: [
          "Several independent layers, so one failure is not a breach",
          "A preventive example such as MFA, server-side access checks or output encoding",
          "An operational example such as monitoring and alerts, least privilege or tested backups",
        ],
      },
    ],
  },
};
