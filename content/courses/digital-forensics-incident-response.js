export default {
  id: "digital-forensics-incident-response",
  version: 1,
  status: "published",
  track: "Cybersecurity",
  title: "Digital Forensics and Incident Response",
  subtitle: "Detect, investigate, contain and learn from security incidents",
  summary:
    "Learn how defenders handle security incidents from the first alert to the lessons-learned review: preparation, log analysis and triage, evidence handling and hashing, timeline building, containment, recovery, notification and tabletop exercises.",
  description: `Every organisation eventually has a security incident. What separates a contained, well-understood incident from a chaotic one is rarely luck. It is preparation, clear roles, good logs, careful handling of evidence and the discipline to write things down. This course teaches the defensive practice of digital forensics and incident response (DFIR): how responders notice that something is wrong, work out what happened, stop it, recover, tell the right people and improve afterwards.

You will work through the incident response guidance in NIST SP 800-61 Rev. 3 and the Cybersecurity Framework 2.0, the classic incident lifecycle, log sources and alert triage, the order of volatility from RFC 3227, evidence hashing and chain of custody, timeline analysis in UTC, host, network and cloud evidence at a conceptual level, containment and recovery trade-offs, breach notification, post-incident reviews and tabletop exercises.

Each lesson corrects a common misconception and gives you something to practise. Several exercises are small Python and JavaScript programs that work on synthetic logs and evidence registers: flagging bursts of failed logins, normalising timestamps to UTC, verifying SHA-256 hashes, checking a custody record for gaps and correlating log sources. The capstone is a complete investigation of a synthetic credential-stuffing incident at a fictional company, from triage notes to a tabletop exercise. The focus is on log and cloud evidence: host forensics gets one lesson, and the capstone has no host records.

The course is defensive throughout. Every exercise uses synthetic data embedded in the course or code you write on your own machine. Only ever investigate, collect from or test systems you own or have written permission to work on; collecting evidence from systems you are not authorised to access can itself be a criminal offence in many jurisdictions. Legal points in this course are general information, not legal advice.`,
  school: "cs",
  level: "intermediate",
  audience: "Developers, IT staff, analysts and students who want to respond to security incidents methodically and handle digital evidence correctly.",
  updated: "2026-12",
  tags: ["incident response", "digital forensics", "dfir", "logging", "log analysis", "evidence", "chain of custody", "timeline", "containment", "breach notification", "tabletop exercise", "cybersecurity"],
  skills: [
    "Run an incident through preparation, detection, analysis, containment, recovery and review",
    "Triage alerts and scope an incident by pivoting across log sources",
    "Collect and preserve digital evidence in order of volatility with SHA-256 hashes and chain of custody",
    "Build a UTC timeline that merges authentication, web and cloud audit logs",
    "Choose containment and recovery actions that balance evidence, business impact and attacker awareness",
    "Prepare notification decisions, post-incident reviews and tabletop exercises",
  ],
  objectives: [
    "Map incident response activities to the classic lifecycle and to the CSF 2.0 functions used by NIST SP 800-61 Rev. 3",
    "Prepare an incident response plan, playbooks, contact lists and out-of-band communication before an incident happens",
    "Triage alerts using severity, enrichment and behaviour descriptions, and scope an incident by pivoting on indicators",
    "Collect evidence in order of volatility, verify its integrity with SHA-256 and maintain an unbroken chain of custody",
    "Write Python and JavaScript that parses, normalises and correlates synthetic logs into a single UTC timeline",
    "Plan containment, eradication and recovery, and draft a caveated notification decision for a personal data breach",
    "Lead a blameless post-incident review and design a tabletop exercise that tests the plan",
  ],
  prerequisites: {
    courses: ["cybersecurity-fundamentals"],
    knowledge: [
      "Reading short Python programs: loops, dictionaries, functions and string methods",
      "Helpful: basic command-line use and familiarity with log formats such as web server access logs",
    ],
  },
  resources: [
    { title: "NIST SP 800-61 Rev. 3: Incident Response Recommendations", url: "https://csrc.nist.gov/pubs/sp/800/61/r3/final", note: "NIST's current incident response guidance, organised around the CSF 2.0 functions (April 2025)" },
    { title: "NIST SP 800-86: Integrating Forensic Techniques into Incident Response", url: "https://csrc.nist.gov/pubs/sp/800/86/final", note: "NIST guide to the forensic process: collection, examination, analysis and reporting" },
    { title: "RFC 3227: Guidelines for Evidence Collection and Archiving", url: "https://www.rfc-editor.org/rfc/rfc3227", note: "The classic short guide to order of volatility and evidence-collection principles" },
    { title: "NIST SP 800-92: Guide to Computer Security Log Management", url: "https://csrc.nist.gov/pubs/sp/800/92/final", note: "NIST guidance on generating, storing, protecting and analysing security logs" },
    { title: "NIST Cybersecurity Framework", url: "https://www.nist.gov/cyberframework", note: "CSF 2.0 and its six functions: Govern, Identify, Protect, Detect, Respond and Recover" },
    { title: "UK NCSC: Incident management", url: "https://www.ncsc.gov.uk/collection/incident-management", note: "Practical guidance from the UK National Cyber Security Centre on planning for and managing incidents" },
    { title: "OWASP Logging Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html", note: "Which security events to log, what never to log, and how to protect logs" },
    { title: "MITRE ATT&CK", url: "https://attack.mitre.org/", note: "A knowledge base of adversary tactics and techniques, useful for describing observed behaviour consistently" },
  ],
  glossary: [
    { term: "Event", definition: "Any observable occurrence in a system or network, such as a login or a file being opened. Most events are harmless." },
    { term: "Incident", definition: "An occurrence that actually or imminently jeopardises the confidentiality, integrity or availability of information or systems, or violates security policy." },
    { term: "Incident response plan", definition: "An approved document that sets out how an organisation prepares for, handles and learns from incidents, including roles and authority." },
    { term: "Playbook", definition: "A step-by-step procedure for one type of incident, such as a compromised account or ransomware, with decision points and evidence to collect." },
    { term: "Out-of-band communication", definition: "A channel for coordinating the response that does not depend on systems that may be compromised, such as phone numbers or a separate chat service." },
    { term: "Triage", definition: "Quickly deciding whether an alert is real, how serious it is and how urgently it needs action." },
    { term: "True positive", definition: "An alert that correctly identifies malicious or policy-violating activity." },
    { term: "Benign true positive", definition: "An alert that correctly detected the behaviour it was written for, where the behaviour turned out to be authorised." },
    { term: "False positive", definition: "An alert that fires on activity that does not match what the rule is meant to detect, so the rule's logic needs fixing." },
    { term: "Indicator of compromise (IOC)", definition: "An observable artefact, such as an IP address, domain or file hash, associated with malicious activity." },
    { term: "Scoping", definition: "Working out how far an incident extends: which accounts, systems, data and time period are affected." },
    { term: "Order of volatility", definition: "The principle of collecting the most short-lived evidence first, from CPU and memory state down to archival media." },
    { term: "Chain of custody", definition: "A documented, unbroken record of who has held a piece of evidence, when, and what was done with it." },
    { term: "Working copy", definition: "A verified duplicate of original evidence on which analysis is performed, so the original stays unchanged." },
    { term: "Write blocker", definition: "A hardware or software control that lets an examiner's computer read a storage device but blocks the write commands it sends." },
    { term: "Timeline", definition: "A chronological list of events from one or more sources, normalised to a single time zone, used to reconstruct an incident." },
    { term: "Clock skew", definition: "The difference between a system's clock and an accurate reference time, which must be corrected when merging sources." },
    { term: "MACB timestamps", definition: "File system times for modification, access, metadata change and birth (creation); their exact meaning varies by file system." },
    { term: "Containment", definition: "Actions that limit an incident's spread and damage, such as isolating a host or disabling an account." },
    { term: "Eradication", definition: "Removing the cause of the incident, such as malicious accounts, persistence and the exploited weakness." },
    { term: "Blameless post-incident review", definition: "A review that examines how systems and processes allowed an incident, rather than punishing individuals." },
    { term: "Tabletop exercise", definition: "A discussion-based rehearsal in which a team walks through a realistic incident scenario to test its plan and decisions." },
    { term: "Time to detect", definition: "The time between the start of malicious activity and the moment defenders became aware of it." },
  ],
  modules: [
    {
      id: "ir-foundations",
      title: "Incident response foundations",
      summary: "What an incident is, how NIST frames incident response today, what to prepare before anything goes wrong, and the authority, legal and ethical limits on a response.",
      lessons: [
        {
          id: "incident-response-lifecycle",
          title: "The incident response lifecycle",
          objectives: [
            "Distinguish events, alerts and incidents",
            "Describe the classic incident response lifecycle and how it maps to the CSF 2.0 functions",
            "Explain why incident response is continuous rather than a one-off emergency procedure",
          ],
          body: `Systems generate millions of **events**: logins, file reads, network connections, configuration changes. Most are harmless. Some events trigger an **alert** because a rule or a person thinks they look suspicious. An **incident** is an occurrence that actually or imminently harms the confidentiality, integrity or availability of information or systems, or breaks security policy. Part of a responder's job is deciding which alerts are incidents, and that decision is easier when the organisation has agreed what counts as one before the pressure starts.

**Incident response** (IR) is the organised way an organisation prepares for, detects, analyses, contains, recovers from and learns from incidents. **Digital forensics** is the disciplined collection, preservation and analysis of digital evidence so that conclusions can be trusted, whether by managers, regulators or a court. The two overlap so much that the field is often called DFIR.

## The classic lifecycle

For many years the best-known model came from NIST Special Publication 800-61 Revision 2. You will still see it in job descriptions, training and many organisations' plans:

1. **Preparation:** plans, people, tools, logging and training, in place before anything happens.
2. **Detection and analysis:** noticing signs of an incident, confirming it, judging its scope and severity.
3. **Containment, eradication and recovery:** stopping the damage, removing the cause and restoring normal operation.
4. **Post-incident activity:** reviewing what happened and improving.

The arrows loop back. Analysis during containment often reveals more affected systems, which sends you back to detection. Lessons learned feed the next round of preparation.

## How NIST frames it now

In April 2025 NIST published **SP 800-61 Revision 3** and withdrew Revision 2. Instead of a separate lifecycle, it describes incident response as part of overall cybersecurity risk management, using the six functions of the **Cybersecurity Framework (CSF) 2.0**:

| CSF 2.0 function | Role in incident response |
|---|---|
| **Govern** | Policy, roles, authority and risk appetite for handling incidents |
| **Identify** | Knowing your assets and risks, and the *Improvement* work that turns lessons into changes |
| **Protect** | Safeguards that prevent incidents or reduce their impact |
| **Detect** | Monitoring and analysing events to find possible incidents |
| **Respond** | Managing, analysing, mitigating and reporting an incident |
| **Recover** | Restoring systems and data, and communicating during recovery |

The classic phases map onto these functions. Preparation lives mainly in Govern, Identify and Protect. Detection and analysis sits in Detect and the analysis part of Respond. Containment and eradication are Respond; recovery is Recover. Post-incident activity becomes Improvement within Identify. The message of Revision 3 is that response is not a separate emergency team bolted onto the side: it depends on the same asset inventories, logging and governance as everything else.

:::warning Misconception: "Incident response starts when the alarm goes off"
Most of the outcome is decided before the incident. If nobody knows who can authorise taking the shop offline, if logs were kept for only seven days, or if the only copy of the contact list is on the compromised file server, no amount of skill during the incident will fully make up for it. Preparation and improvement are as much a part of incident response as containment.
:::

## A worked example

:::example Illustrative: a fictional clinic's suspicious login
Riverside Physio, a fictional clinic, receives an alert: the practice manager's account signed in from an unfamiliar country at 03:12. The on-call responder checks the identity provider log (**Detect**), confirms the manager was asleep at home and finds the session read the appointment calendar (**Respond**, analysis). She revokes the session and resets the password (**Respond**, mitigation). The next morning the clinic checks no settings were changed and the calendar is intact (**Recover**). In the review the team notices the manager had no multi-factor authentication, so they enrol all staff (**Identify**, improvement, feeding **Protect**). The incident lasted hours; the fixes it prompted reduce risk for years.
:::

## Why the model matters

A model is not a script. Real incidents are messy, and you will move back and forth between phases. The value of a shared model is a shared vocabulary: when the incident lead says "we are still in analysis, do not wipe that laptop yet", everyone understands why. It also gives you a checklist for gaps. If your plan has detailed containment steps but nothing about recovery validation or lessons learned, the model shows you where the hole is.`,
          keyTerms: [
            { term: "Incident", definition: "An occurrence that actually or imminently jeopardises information or systems, or violates security policy." },
            { term: "CSF 2.0 functions", definition: "Govern, Identify, Protect, Detect, Respond and Recover: the six top-level outcomes of the NIST Cybersecurity Framework 2.0." },
            { term: "DFIR", definition: "Digital forensics and incident response: handling incidents and the evidence they leave behind." },
          ],
          exercise: {
            type: "match",
            title: "Map response activities to CSF 2.0 functions",
            prompt: "Match each incident response activity to the CSF 2.0 function it mainly belongs to, as NIST SP 800-61 Rev. 3 frames it.",
            pairs: [
              ["The board approves who may authorise taking customer systems offline during an incident", "Govern"],
              ["A review turns the lessons from last month's incident into tracked changes to the plan", "Identify"],
              ["All staff accounts are enrolled in phishing-resistant multi-factor authentication", "Protect"],
              ["A rule raises an alert when an administrator signs in from a new country", "Detect"],
              ["The responder disables a compromised account and revokes its sessions", "Respond"],
              ["Systems are restored from clean backups and checked before users return", "Recover"],
            ],
            explain:
              "Govern sets authority and policy. Identify includes the Improvement category, where lessons learned become changes. Protect covers safeguards such as MFA. Detect covers monitoring and alerting. Respond covers analysis, mitigation and reporting during the incident. Recover covers restoring operations and confirming they are trustworthy.",
          },
          check: [
            {
              type: "single",
              prompt: "A monitoring rule flags 40 failed logins for one account in an hour. The account owner then confirms she mistyped her new password repeatedly. How should this be described?",
              options: [
                "An event that raised an alert, which triage found was not an incident",
                "An incident, because the alert fired and incidents begin with alerts",
                "A security breach, because failed logins show credentials are under attack",
                "Nothing worth recording, because only confirmed incidents need any notes",
              ],
              answer: 0,
              feedback: [
                "Correct: the failed logins were events, the rule raised an alert, and analysis showed no harm or policy violation.",
                "Alerts are candidates for incidents. Triage decides whether one actually is; many are not.",
                "A breach implies harm to data or systems. Repeated typos by the owner harm nothing.",
                "Recording the triage outcome helps tune the rule and shows the alert was handled; benign results still deserve a short note.",
              ],
              explain: "Events are occurrences, alerts are events flagged for attention, and incidents are occurrences that actually or imminently cause harm or violate policy. Triage moves an alert into one category or the other.",
            },
            {
              type: "scenario",
              scenario: "After a contained phishing incident, a team updates its playbook, adds a mail filter rule and schedules refresher training. A new analyst asks which CSF 2.0 function the playbook update belongs to.",
              prompt: "What is the best answer?",
              options: [
                "Respond, because the work is about an incident",
                "Recover, because the incident has already ended",
                "Identify, through its Improvement category",
                "Detect, because playbooks help spot new attacks",
              ],
              answer: 2,
              feedback: [
                "Respond covers handling the incident itself. Turning lessons into changes afterwards is improvement work.",
                "Recover is about restoring systems and data, not about changing plans.",
                "Correct: CSF 2.0 places improvement, including lessons learned from incidents, in the Identify function.",
                "Playbooks guide the response; updating one after a review is an improvement activity rather than detection.",
              ],
              explain: "In CSF 2.0 the classic post-incident activity maps to Improvement within Identify, which feeds better protection, detection and response next time.",
            },
          ],
          takeaways: [
            "Events are everyday occurrences, alerts are events flagged for attention, and incidents are those that harm or threaten systems or data.",
            "The classic lifecycle is preparation; detection and analysis; containment, eradication and recovery; and post-incident activity.",
            "NIST SP 800-61 Rev. 3 frames incident response through the CSF 2.0 functions, so preparation and improvement are part of response.",
          ],
          resources: [
            { title: "NIST SP 800-61 Rev. 3", url: "https://csrc.nist.gov/pubs/sp/800/61/r3/final", note: "Incident Response Recommendations and Considerations for Cybersecurity Risk Management: A CSF 2.0 Community Profile" },
            { title: "NIST Cybersecurity Framework", url: "https://www.nist.gov/cyberframework", note: "The CSF 2.0 functions, categories and resources" },
          ],
        },
        {
          id: "preparation-and-playbooks",
          title: "Preparation, roles and playbooks",
          objectives: [
            "List what an incident response plan should contain and who should approve it",
            "Assign incident roles and responsibilities using a RACI chart",
            "Explain the purpose of playbooks, a jump kit and out-of-band communication",
          ],
          body: `When an incident starts, people are stressed, information is incomplete and the clock is running. That is the worst time to decide who is in charge, where the logs are or how to reach the legal team on a Sunday. Preparation moves those decisions to a calm moment.

## The incident response plan

An **incident response plan** is a short, approved document that answers the questions everyone will ask in the first hour. It usually covers:

- **Scope and definitions:** what counts as an incident, and a simple severity scale (for example, low, medium, high, critical) with examples.
- **Authority:** who can declare an incident, who can approve disruptive actions such as taking a service offline, and who can spend money on outside help.
- **Roles:** who leads, who investigates, who communicates, who keeps the record.
- **Contacts:** internal people with backups, plus external parties such as the hosting provider, legal advisers, insurers and any retained forensic firm.
- **Communication:** how the team coordinates, and who speaks to staff, customers, regulators and the press.
- **Evidence and records:** where notes, evidence and decisions are stored.
- **Review:** how and when the plan is tested and updated.

The plan needs approval from leadership. Authority matters: an analyst who isolates a payment server without agreed authority may be second-guessed even when the decision was right.

## Roles and RACI

Small organisations may have one person wearing several hats, but the roles still exist. Typical ones are:

| Role | Main job |
|---|---|
| **Incident lead** (incident commander) | Coordinates the response, sets priorities, makes or escalates decisions |
| **Technical lead** | Directs investigation and containment work |
| **Scribe** | Keeps the timeline of actions and decisions |
| **Communications lead** | Drafts internal and external messages |
| **Legal and privacy** | Advises on obligations, notification and evidence handling |
| **Executive sponsor** | Approves business-impacting decisions |

A **RACI chart** records, for each activity, who is **R**esponsible (does it), **A**ccountable (owns the outcome; one person only), **C**onsulted and **I**nformed. Writing "Accountable: incident lead" for the decision to disable a customer-facing service prevents two managers giving opposite orders.

## Playbooks

A **playbook** is a procedure for one kind of incident: a compromised account, ransomware, a lost laptop, a leaked secret in a repository. A good playbook has a clear trigger, the first questions to answer, the evidence to collect before acting, decision points ("if the account is an administrator, escalate to high severity"), containment options and the people to notify. It is a guide, not a cage: responders should record why they departed from it.

:::warning Misconception: "Our playbooks are thorough, so we don't need to test them"
An untested playbook usually fails on details: the phone number is out of date, the person who can disable accounts has left, or step four assumes a log that was never switched on. Contact lists and playbooks decay quietly. Review them on a schedule and rehearse them in tabletop exercises, which you will design later in this course.
:::

## The jump kit and out-of-band communication

A **jump kit** is what a responder grabs when an incident starts. For a modern team it is partly physical and partly digital: a clean laptop that has never been joined to the production domain, printed copies of the plan and contact list, evidence forms and labels, clean storage media for copies, and access to approved forensic and hashing tools that were tested in advance.

**Out-of-band communication** means coordinating through channels that do not depend on systems the attacker might control. If an intruder has access to your email, discussing the investigation by email tells them exactly what you know. Agree in advance on phone numbers, a separate messaging workspace or a conference bridge, and how people will verify each other's identity.

:::example Illustrative: a fictional charity's first hour
North Lane Food Bank, a fictional charity, finds its finance mailbox is forwarding all mail to an unknown address. Because its plan names the operations manager as incident lead and lists the IT contractor's out-of-hours number, the lead calls the contractor within ten minutes rather than emailing. The contractor follows the "compromised mailbox" playbook: export the mailbox audit log and forwarding rule *before* deleting the rule, then reset the password and revoke sessions. The scribe notes each action with the time in UTC. A decision that might have taken a morning of arguing takes minutes.
:::

Preparation is never finished. Every incident and exercise should change something in the plan, a playbook or the contact list.`,
          keyTerms: [
            { term: "RACI", definition: "A chart showing who is Responsible, Accountable, Consulted and Informed for each activity." },
            { term: "Jump kit", definition: "A prepared set of tools, media, forms and documents that responders take to an incident." },
            { term: "Incident lead", definition: "The person who coordinates the response and makes or escalates decisions." },
          ],
          exercise: {
            type: "classify",
            title: "Plan, playbook or jump kit?",
            prompt: "Sort each item into the preparation artefact where it belongs.",
            categories: ["Incident response plan", "Playbook", "Jump kit"],
            items: [
              { text: "A statement of who may approve taking the online shop offline", category: "Incident response plan" },
              { text: "The organisation's severity scale with an example for each level", category: "Incident response plan" },
              { text: "For a leaked API key: record where it was exposed, revoke it, issue a new one, search logs for its use", category: "Playbook" },
              { text: "Decision point: if the compromised account is an administrator, raise severity to high", category: "Playbook" },
              { text: "A clean laptop never joined to the production domain", category: "Jump kit" },
              { text: "Printed evidence labels and blank chain-of-custody forms", category: "Jump kit" },
            ],
            explain:
              "The plan sets organisation-wide rules: authority, severity, roles and contacts. A playbook gives incident-specific steps and decision points. The jump kit holds the physical and digital equipment responders need, prepared and tested in advance.",
          },
          check: [
            {
              type: "scenario",
              scenario: "During a suspected email compromise, the technical lead wants to send the team a summary of findings and next steps.",
              prompt: "Which channel should the team use?",
              options: [
                "The agreed out-of-band channel, such as a separate messaging workspace or phone bridge",
                "Company email marked confidential, because staff are trained to read urgent messages there",
                "A shared document on the company file server, so everyone sees the latest version",
                "A personal social media group chat, because it is fast and familiar to most staff",
              ],
              answer: 0,
              feedback: [
                "Correct: if email may be compromised, the attacker could read the summary. An agreed out-of-band channel avoids that.",
                "A confidential label does not stop an intruder who controls the mailbox from reading it.",
                "The file server may share the same identity system as the compromised mailbox, so it may not be safe either.",
                "Unapproved personal channels create privacy, retention and verification problems; use the channel agreed in the plan.",
              ],
              explain: "Coordinate through channels that do not depend on possibly compromised systems, and agree them before an incident.",
            },
            {
              type: "single",
              prompt: "In a RACI chart for the decision to disconnect a production database, how many people should be marked Accountable?",
              options: [
                "Exactly one, so it is clear who owns the decision",
                "Everyone who is consulted, so the decision is shared",
                "Two, a technical and a business owner who must agree",
                "None, because decisions in incidents are made by consensus",
              ],
              answer: 0,
              feedback: [
                "Correct: a single accountable owner prevents contradictory instructions and delays.",
                "Consulted people give input; making them all accountable blurs ownership.",
                "Two accountable owners can deadlock. Make one accountable and consult the other.",
                "Consensus may be ideal, but someone must own the decision when people disagree under time pressure.",
              ],
              explain: "RACI allows one Accountable person per activity. Others can be Responsible, Consulted or Informed.",
            },
          ],
          takeaways: [
            "An approved plan defines scope, severity, authority, roles, contacts, communication and records before an incident.",
            "Playbooks give incident-specific steps and decision points, and must be tested and kept current.",
            "Prepare a jump kit and an out-of-band channel, because the normal tools may be compromised.",
          ],
          resources: [
            { title: "UK NCSC: Incident management", url: "https://www.ncsc.gov.uk/collection/incident-management", note: "Guidance on incident response planning, playbooks and exercising" },
          ],
        },
        {
          id: "authority-law-and-ethics",
          title: "Authority, law and ethics in a response",
          objectives: [
            "Explain why responders need explicit authorisation and a defined scope",
            "Identify when to involve legal counsel, privacy staff and law enforcement",
            "Handle evidence that contains personal data proportionately",
          ],
          body: `Incident responders often have powerful access: they can read mailboxes, copy disks and watch network traffic. That power must come with clear authority and limits. A responder who investigates without authorisation, or beyond it, can cause legal problems, harm the people whose data they handle and make the evidence less trustworthy.

*This lesson is general information, not legal advice. Laws on computer misuse, employee monitoring, data protection and evidence differ between countries and sometimes between regions within a country. Your organisation's legal counsel decides how they apply.*

## Authorisation and scope

Before you collect anything, you need to know **who authorised the work** and **what it covers**. For an internal team, the incident response plan and the incident lead provide that authority. For an outside consultant, it is a written engagement that names the systems, accounts and data in scope.

Authority is bounded by ownership. Your organisation can authorise you to examine its own laptops and cloud accounts. It cannot authorise you to access an attacker's server, a supplier's network or a former employee's personal phone. Unauthorised access to computer systems is a criminal offence in many jurisdictions, and that remains true when the system belongs to someone who attacked you.

:::warning Misconception: "If they attacked us, we can hack them back"
"Hacking back", meaning accessing the attacker's infrastructure to recover data or disrupt them, is unlawful in many jurisdictions whatever the motive. It also risks harming innocent third parties, because attack infrastructure is often a compromised machine belonging to someone else. Defenders collect evidence from their own systems, block and contain, and report to the hosting provider or law enforcement.
:::

## Legal counsel and privacy

Involve legal counsel early when an incident may involve personal data, regulated data, contractual obligations to customers, insider wrongdoing or possible litigation. Counsel can advise on notification duties, on how investigation reports are prepared and shared, and on what may be said publicly. In some jurisdictions, involving counsel affects whether investigation documents are protected from disclosure; whether and how that applies is a question for counsel, not for the responders.

Your privacy or data protection lead should also be involved early, because breach notification deadlines may run from the moment the organisation becomes aware of a personal data breach. You will study notification in module 5.

## Evidence contains personal data

Logs, mailboxes and disk images are full of personal information about staff and customers who did nothing wrong. Handle it as carefully as the data you are protecting:

- **Collect what the investigation needs.** A whole mailbox may not be necessary if the question is whether one forwarding rule was created.
- **Restrict access** to the investigation team, and record who accessed what.
- **Store evidence securely,** encrypted where practical, and keep it only as long as the plan, legal advice or a legal hold requires.
- **Do not browse.** Reading a colleague's private messages because you can is a serious breach of trust and possibly of law.

## Monitoring employees

Investigating a staff member's account or device raises extra issues. Many jurisdictions limit monitoring of employees, require that they are told in advance through a policy, or require proportionality. Insider cases also involve human resources and sometimes employee representatives. Follow your organisation's policy and get legal advice before targeted monitoring of an individual.

## Law enforcement and other parties

Organisations report incidents to the police or a national cyber agency for many reasons: to support prosecution, to obtain help, or because a regulation or an insurer expects it. Decide in advance who makes that call. If law enforcement may become involved, careful evidence handling and chain of custody matter even more, because evidence may later be examined by people outside your organisation.

:::example Illustrative: a scope decision at a fictional retailer
At Copperleaf Books, a fictional retailer, an analyst traces suspicious logins to an IP address belonging to a small hosting company. A colleague suggests connecting to that server "just to see what is on it". The incident lead says no: the server is outside the organisation's authority, and it may be a victim's machine. Instead, the team records the IP address and timestamps, blocks the address, sends an abuse report to the hosting company through its published contact, and notes in the incident log that law enforcement referral will be discussed with counsel. The investigation stays lawful, and the evidence stays clean.
:::

## Ethics under pressure

Ethical practice in DFIR comes down to a few habits: stay within your authority, be honest about what the evidence does and does not show, protect the people in the data, and record your decisions so others can check them. These habits also make your findings more credible.`,
          keyTerms: [
            { term: "Authorisation", definition: "Documented permission, from someone entitled to give it, to investigate specific systems and data." },
            { term: "Scope", definition: "The systems, accounts, data and time period an investigation is permitted and intended to cover." },
            { term: "Legal hold", definition: "An instruction to preserve information that may be relevant to legal proceedings, overriding normal deletion schedules." },
          ],
          exercise: {
            type: "reflect",
            title: "Draw the boundaries of an investigation",
            prompt: `A fictional company, Brightwater Analytics, discovers that a contractor's account downloaded a large set of client reports at night. The contractor works for a separate staffing agency and uses a personal laptop to connect through the company's single sign-on and VPN. The head of IT asks you to "find out everything the contractor has been doing".

Write a short scoping note (150–250 words) covering: what you are authorised to examine and what you are not, who you would involve before going further, how you would handle personal data in the evidence, and what you would do about the personal laptop.`,
            guidance: `A strong answer separates what Brightwater owns and controls from what it does not, names the people who must be involved, and limits collection to what the question needs.

**What a strong note covers**

- **In scope:** Brightwater's own records: single sign-on and VPN logs, the file server or cloud storage audit logs for the reports, data-loss alerts, and the contractor's account permissions and activity on company systems.
- **Out of scope without further authority:** the personal laptop and the staffing agency's systems. Brightwater cannot authorise access to devices or systems it does not own.
- **People to involve:** the incident lead for authority; legal counsel (contract terms, employment law, possible litigation, notification to clients whose reports may be exposed); the privacy lead; HR or the agency relationship owner; and an executive sponsor before any action against the contractor.
- **Personal data:** collect only logs relevant to the download question, restrict access to the investigation team, store evidence securely and record who accessed it.
- **The laptop:** ask counsel whether the contract allows a request to examine it; any examination must be with documented consent or other lawful authority. Meanwhile, contain by suspending the account and VPN access.

**Example answer (abridged):** "I will examine Brightwater's SSO, VPN and storage audit logs for the contractor's account between 1 and 14 November, limited to access to client reports. I will not access the personal laptop or the agency's systems. Before going further I will brief the incident lead, legal counsel and the privacy lead; counsel will advise on the contract and client notification. Evidence will be stored in the restricted case folder with hashes and an access log. I recommend suspending the account now and asking counsel whether we can request the laptop under the contract."`,
          },
          check: [
            {
              type: "scenario",
              scenario: "During an investigation you identify the server an attacker used to stage stolen files. It is hosted by a third-party provider. A senior manager asks you to log in to it, using a password you found in the attacker's script, and delete the stolen data.",
              prompt: "What should you do?",
              options: [
                "Log in only long enough to delete your organisation's files, and record every command you run",
                "Decline, record the server details, and escalate to legal counsel to contact the host or police",
                "Ask a colleague at another company to log in instead, so your organisation is not directly involved",
                "Log in to copy the attacker's files as evidence first, then delete them once the copy is hashed",
              ],
              answer: 1,
              feedback: [
                "Careful recording does not make unauthorised access lawful, and the server may belong to an innocent victim.",
                "Correct: you have no authority over that server. Preserve your own evidence, and let counsel decide how to approach the provider or law enforcement.",
                "Asking someone else to do it does not remove the legal problem, and it may make it worse for both of you.",
                "Collecting evidence does not justify access to a system you are not authorised to use.",
              ],
              explain: "Your authority extends to systems your organisation owns or has written permission to examine. Unauthorised access is a criminal offence in many jurisdictions regardless of motive.",
            },
            {
              type: "single",
              prompt: "An investigation needs to establish whether a forwarding rule was added to one mailbox. Which collection approach best balances investigative need and privacy?",
              options: [
                "Export the full mailbox contents so that nothing could possibly be missed later",
                "Export the mailbox audit log and rule configuration, restricting access to the case team",
                "Ask the mailbox owner to forward any suspicious emails they remember receiving",
                "Collect nothing, because a mailbox is personal data and examining it is never permitted",
              ],
              answer: 1,
              feedback: [
                "Collecting the whole mailbox exposes far more personal data than the question needs.",
                "Correct: the audit log and rule configuration answer the question with minimal personal data, and access is restricted.",
                "Relying on memory is unreliable, and forwarding can alter evidence.",
                "Investigating organisational systems can be legitimate and proportionate; the point is to collect only what is needed.",
              ],
              explain: "Collect what the investigation needs, restrict access, and protect the personal data inside evidence as carefully as any other sensitive data.",
            },
          ],
          takeaways: [
            "Investigate only with documented authority and within a defined scope; you cannot authorise access to systems you do not own.",
            "Bring in legal counsel and privacy staff early, especially when personal data, insiders or law enforcement may be involved.",
            "Evidence is full of personal data: collect only what you need, restrict access and keep it no longer than required.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "order",
            prompt: "Put the phases of the classic incident response lifecycle (NIST SP 800-61 Rev. 2) in order.",
            items: [
              "Preparation",
              "Detection and analysis",
              "Containment, eradication and recovery",
              "Post-incident activity",
            ],
            explain: "The classic lifecycle prepares first, then detects and analyses, then contains, eradicates and recovers, and finally reviews. In practice teams loop back, especially between analysis and containment.",
          },
          {
            type: "fill",
            prompt: "In CSF 2.0, restoring systems and data and communicating during restoration belong to the ____ function.",
            accept: ["Recover", "recover", "the Recover function", "recovery"],
            explain: "Recover covers restoring assets and operations affected by an incident and communicating about recovery.",
          },
          {
            type: "scenario",
            scenario: "At 02:00 an analyst at a fictional insurer sees ransomware notes appearing on file servers. She is sure the servers should be disconnected, but the plan says only the incident lead may approve shutting down customer-facing systems, and the lead's phone goes to voicemail.",
            prompt: "What does good preparation look like in this situation?",
            options: [
              "The analyst disconnects every system immediately and explains afterwards, because speed always outweighs agreed authority",
              "The plan names a backup for the incident lead with the same authority, so the analyst calls the backup next",
              "The analyst waits until the lead wakes up, since acting without the named person would breach the plan",
              "The analyst posts in the company chat channel asking whoever is online to vote on disconnecting the servers",
            ],
            answer: 1,
            feedback: [
              "Acting fast matters, but ignoring agreed authority causes conflict; a good plan anticipates this with named backups and pre-approved emergency actions.",
              "Correct: contact lists should include backups with delegated authority so decisions are not blocked by one unavailable person.",
              "Waiting hours while ransomware spreads is a failure of preparation; plans should provide a backup.",
              "A vote in a possibly compromised channel is slow, unclear about accountability and may alert the attacker.",
            ],
            explain: "Preparation includes delegated authority and backups for key roles, so urgent decisions can be made lawfully and quickly.",
          },
          {
            type: "multi",
            prompt: "Which items belong in an incident response plan? Select all that apply.",
            options: [
              "Who may declare an incident and approve disruptive actions",
              "A severity scale with examples",
              "Internal and external contacts with backups",
              "The full text of every system's log configuration",
              "How and when the plan is tested and updated",
              "Passwords for the administrator accounts responders may need",
            ],
            answers: [0, 1, 2, 4],
            feedback: [
              "Correct: authority is a core part of the plan.",
              "Correct: a shared severity scale speeds up prioritisation.",
              "Correct: contacts with backups prevent single points of failure.",
              "Log configuration belongs in system documentation, not the plan itself; the plan can reference it.",
              "Correct: plans decay unless they are tested and maintained.",
              "Credentials must never be stored in a plan; use a secrets manager or break-glass procedure instead.",
            ],
            explain: "A plan covers scope, severity, authority, roles, contacts, communication, records and maintenance. Technical detail lives elsewhere, and secrets never go in it.",
          },
          {
            type: "single",
            prompt: "Why does NIST SP 800-61 Rev. 3 describe incident response through the CSF 2.0 functions rather than as a stand-alone lifecycle?",
            options: [
              "Because the classic lifecycle was found to be technically wrong and must no longer be used",
              "Because response depends on governance, asset knowledge and improvement across the organisation",
              "Because CSF 2.0 requires every organisation to employ a dedicated incident response team",
              "Because the functions replace the need for playbooks, roles and incident response plans",
            ],
            answer: 1,
            feedback: [
              "NIST withdrew the Rev. 2 document when Rev. 3 replaced it in April 2025, but not because the lifecycle was wrong: its phases are still widely taught and map onto the functions.",
              "Correct: Rev. 3 integrates incident response into overall cybersecurity risk management.",
              "CSF 2.0 is outcome-based and does not mandate a particular team structure.",
              "Plans, roles and playbooks remain essential; the functions describe outcomes, not procedures.",
            ],
            explain: "Rev. 3 treats incident response as part of risk management across all six functions, not as an isolated emergency process.",
          },
          {
            type: "scenario",
            scenario: "An investigation into leaked customer data shows that a former employee may have taken a database export. Someone suggests examining the former employee's new employer's file share, because a friend there can provide a login.",
            prompt: "What is the appropriate response?",
            options: [
              "Use the login briefly but only search for the specific export filename",
              "Use the login, since the export belongs to your company and you may recover it",
              "Decline, preserve your own logs, and escalate to legal counsel about lawful next steps",
              "Ask the friend to search the file share and send back anything that looks relevant",
            ],
            answer: 2,
            feedback: [
              "A narrow search is still unauthorised access to another organisation's system.",
              "Owning the data does not give you authority over someone else's systems.",
              "Correct: preserve evidence you are entitled to hold and let counsel pursue lawful routes.",
              "Asking an insider to search on your behalf creates legal and ethical problems for both of you.",
            ],
            explain: "Stay within your organisation's authority. Lawful routes such as legal action or a law enforcement report are decided with counsel.",
          },
        ],
      },
    },
    {
      id: "detection-triage",
      title: "Detection and triage",
      summary: "Where evidence of an incident comes from, how to decide quickly whether an alert matters, and how to work out how far an incident reaches.",
      lessons: [
        {
          id: "logs-and-telemetry",
          title: "Logs and telemetry as evidence",
          objectives: [
            "Name the main log sources responders rely on and the questions each can answer",
            "Explain why synchronised clocks, retention and log protection matter for investigations",
            "Parse a structured authentication log and flag bursts of failures per source",
          ],
          body: `Almost every investigation is built from records that systems wrote while the incident happened. Responders call them **logs** when they are written as lines of text or structured records, and **telemetry** when the term covers a broader stream of data such as endpoint sensor events or network flow records. Without them, you are left guessing.

## The main sources

| Source | Typical questions it answers |
|---|---|
| **Identity provider and authentication logs** | Who signed in, from where, with which factor, and did it succeed? |
| **Application logs** | What did the user do inside the app: export, delete, change settings? |
| **Web server and load balancer access logs** | Which requests arrived, from which address, with what status code? |
| **DNS logs** | Which domain names did internal machines look up? |
| **Web proxy logs** | Which external sites did users or machines connect to? |
| **Endpoint detection and response (EDR)** | Which processes ran on a laptop or server, and what did they touch? |
| **Cloud audit logs** | Control-plane log: who changed cloud configuration or created keys? Data-access log (often off by default): who read or wrote stored files? |
| **Email logs** | Who received a message, what was its sender, was a link clicked? |

No source tells the whole story. A web log shows that \`/customers/export\` returned 200; the application log shows which user requested it; the cloud audit log shows the file being written to storage and read from an outside address. You will merge sources into one timeline in module 4.

## What makes a log useful

A useful security log entry answers **who, what, when, where and with what result**: an identity, an action, a timestamp, a source and an outcome. Structured key-value or JSON entries are far easier to search than free text. Here is a synthetic authentication log line in the format used in this course's exercises:

\`\`\`text
2026-11-14T08:52:01Z idp-01 auth: result=FAIL user=a.chen src=203.0.113.45 method=password reason=bad_password
\`\`\`

The timestamp is in UTC (the trailing \`Z\`), the host is named, and each field has a key. The OWASP Logging Cheat Sheet lists the security events worth recording, such as authentication successes and failures, access-control failures, input validation failures and administrative actions. It also lists what must **never** be logged: passwords, session tokens, encryption keys and full payment card numbers. To link events, log a separate non-secret session reference or a hash of the token, never the token itself. The short session values in this course's logs, such as \`s-91c4\`, are references of that kind.

## Time, retention and protection

Three properties decide whether logs will help you:

- **Synchronised clocks.** If one server is three minutes fast, its events appear in the wrong order relative to others. Systems should synchronise with a reliable time source using NTP, and logs should record UTC or include an explicit offset.
- **Retention.** Intrusions are often discovered weeks after they began. If authentication logs are kept for seven days, the start of a month-old incident is gone. Retention periods should be set deliberately, balancing investigative need, storage cost and privacy.
- **Protection.** Intruders may try to delete or alter logs. Forward logs promptly to a central store, often a **SIEM** (security information and event management system), that administrators of the monitored systems cannot modify, and restrict who can delete them.

NIST SP 800-92 covers these log management practices in depth.

:::warning Misconception: "We log everything, so we're covered"
Volume is not coverage. Teams that log every debug message but never record administrative actions or cloud key creation are buried in noise and still blind where it matters. Start from the questions an investigation will ask, check that each one has a source, and confirm the logs actually arrive in the central store by testing them.
:::

## From lines to signals

Raw lines become useful when you aggregate them. A single failed login is normal. Twenty failures for twenty *different* usernames from one address in a minute is a pattern called **credential stuffing** or password spraying: someone trying leaked or common passwords across many accounts.

:::example Illustrative: spotting a burst at a fictional gym chain
Peak Fit, a fictional gym chain, keeps its member-portal authentication log in the format above. An analyst groups failures by source address and looks for any 60-second window containing five or more. One address, 203.0.113.45, has eight failures in 15 seconds against eight different usernames. Another address, 198.51.100.9, has five failures spread over an afternoon: one member who keeps forgetting their password. Counting failures per address over the whole day would have flagged both; the time window separates an automated burst from a forgetful human.
:::

The exercise asks you to write exactly this kind of windowed check. Real detection rules are more sophisticated, but they rest on the same idea: parse carefully, ignore malformed lines rather than crashing, and measure behaviour over time.`,
          keyTerms: [
            { term: "Telemetry", definition: "Data streamed from systems for monitoring, such as endpoint process events or network flow records." },
            { term: "SIEM", definition: "Security information and event management: a central system that collects, stores, correlates and alerts on logs." },
            { term: "Credential stuffing", definition: "Automated login attempts using username and password pairs leaked from other services." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Flag bursts of failed logins",
            prompt: `\`SAMPLE_LOG\` holds synthetic authentication log lines. \`parse_line(line)\` is provided: it returns \`(timestamp, fields)\` or \`None\` for a malformed line.

Write \`flag_bursts(lines, threshold=5, window_seconds=60)\`. It returns a **sorted list of source addresses** (\`src\`) that have at least \`threshold\` lines with \`result=FAIL\` inside **any** window of \`window_seconds\` seconds (inclusive: events exactly \`window_seconds\` apart are in the same window).

- Ignore malformed lines and lines without a \`src\` or \`result\` field.
- Successful logins do not count.
- Each address appears at most once.

The starter counts all failures per address over the whole log, which wrongly flags a slow, human pattern.`,
            starter: `from datetime import datetime

SAMPLE_LOG = [
    "2026-11-14T08:00:05Z idp-01 auth: result=FAIL user=r.patel src=198.51.100.9 method=password",
    "2026-11-14T08:20:41Z idp-01 auth: result=FAIL user=r.patel src=198.51.100.9 method=password",
    "2026-11-14T08:40:13Z idp-01 auth: result=FAIL user=r.patel src=198.51.100.9 method=password",
    "2026-11-14T08:52:01Z idp-01 auth: result=FAIL user=a.chen src=203.0.113.45 method=password",
    "2026-11-14T08:52:03Z idp-01 auth: result=FAIL user=b.osei src=203.0.113.45 method=password",
    "2026-11-14T08:52:05Z idp-01 auth: result=FAIL user=c.ward src=203.0.113.45 method=password",
    "2026-11-14T08:52:07Z idp-01 auth: result=FAIL user=d.kim src=203.0.113.45 method=password",
    "2026-11-14T08:52:09Z idp-01 auth: result=FAIL user=j.alvarez src=203.0.113.45 method=password",
    "2026-11-14T08:52:11Z idp-01 auth: result=FAIL user=e.novak src=203.0.113.45 method=password",
    "this line was truncated by a full disk",
    "2026-11-14T08:53:40Z idp-01 auth: result=FAIL user=a.chen src=203.0.113.46 method=password",
    "2026-11-14T08:53:42Z idp-01 auth: result=FAIL user=b.osei src=203.0.113.46 method=password",
    "2026-11-14T08:53:44Z idp-01 auth: result=SUCCESS user=j.alvarez src=203.0.113.46 method=password",
    "2026-11-14T08:53:46Z idp-01 auth: result=FAIL user=c.ward src=203.0.113.46 method=password",
    "2026-11-14T08:53:48Z idp-01 auth: result=FAIL user=d.kim src=203.0.113.46 method=password",
    "2026-11-14T09:00:02Z idp-01 auth: result=FAIL user=r.patel src=198.51.100.9 method=password",
    "2026-11-14T09:20:30Z idp-01 auth: result=FAIL user=r.patel src=198.51.100.9 method=password",
    "2026-11-14T09:21:02Z idp-01 auth: result=SUCCESS user=r.patel src=198.51.100.9 method=password",
]


def parse_line(line):
    parts = line.split()
    if len(parts) < 4:
        return None
    try:
        ts = datetime.strptime(parts[0], "%Y-%m-%dT%H:%M:%SZ")
    except ValueError:
        return None
    fields = {}
    for part in parts[3:]:
        if "=" in part:
            key, value = part.split("=", 1)
            fields[key] = value
    if "result" not in fields or "src" not in fields:
        return None
    return ts, fields


def flag_bursts(lines, threshold=5, window_seconds=60):
    # Too simple: counts failures over the whole log, ignoring time.
    counts = {}
    for line in lines:
        parsed = parse_line(line)
        if parsed is None:
            continue
        ts, fields = parsed
        if fields["result"] == "FAIL":
            counts[fields["src"]] = counts.get(fields["src"], 0) + 1
    return sorted(src for src, n in counts.items() if n >= threshold)
`,
            solution: `from datetime import datetime

SAMPLE_LOG = [
    "2026-11-14T08:00:05Z idp-01 auth: result=FAIL user=r.patel src=198.51.100.9 method=password",
    "2026-11-14T08:20:41Z idp-01 auth: result=FAIL user=r.patel src=198.51.100.9 method=password",
    "2026-11-14T08:40:13Z idp-01 auth: result=FAIL user=r.patel src=198.51.100.9 method=password",
    "2026-11-14T08:52:01Z idp-01 auth: result=FAIL user=a.chen src=203.0.113.45 method=password",
    "2026-11-14T08:52:03Z idp-01 auth: result=FAIL user=b.osei src=203.0.113.45 method=password",
    "2026-11-14T08:52:05Z idp-01 auth: result=FAIL user=c.ward src=203.0.113.45 method=password",
    "2026-11-14T08:52:07Z idp-01 auth: result=FAIL user=d.kim src=203.0.113.45 method=password",
    "2026-11-14T08:52:09Z idp-01 auth: result=FAIL user=j.alvarez src=203.0.113.45 method=password",
    "2026-11-14T08:52:11Z idp-01 auth: result=FAIL user=e.novak src=203.0.113.45 method=password",
    "this line was truncated by a full disk",
    "2026-11-14T08:53:40Z idp-01 auth: result=FAIL user=a.chen src=203.0.113.46 method=password",
    "2026-11-14T08:53:42Z idp-01 auth: result=FAIL user=b.osei src=203.0.113.46 method=password",
    "2026-11-14T08:53:44Z idp-01 auth: result=SUCCESS user=j.alvarez src=203.0.113.46 method=password",
    "2026-11-14T08:53:46Z idp-01 auth: result=FAIL user=c.ward src=203.0.113.46 method=password",
    "2026-11-14T08:53:48Z idp-01 auth: result=FAIL user=d.kim src=203.0.113.46 method=password",
    "2026-11-14T09:00:02Z idp-01 auth: result=FAIL user=r.patel src=198.51.100.9 method=password",
    "2026-11-14T09:20:30Z idp-01 auth: result=FAIL user=r.patel src=198.51.100.9 method=password",
    "2026-11-14T09:21:02Z idp-01 auth: result=SUCCESS user=r.patel src=198.51.100.9 method=password",
]


def parse_line(line):
    parts = line.split()
    if len(parts) < 4:
        return None
    try:
        ts = datetime.strptime(parts[0], "%Y-%m-%dT%H:%M:%SZ")
    except ValueError:
        return None
    fields = {}
    for part in parts[3:]:
        if "=" in part:
            key, value = part.split("=", 1)
            fields[key] = value
    if "result" not in fields or "src" not in fields:
        return None
    return ts, fields


def flag_bursts(lines, threshold=5, window_seconds=60):
    failures = {}
    for line in lines:
        parsed = parse_line(line)
        if parsed is None:
            continue
        ts, fields = parsed
        if fields["result"] == "FAIL":
            failures.setdefault(fields["src"], []).append(ts)

    flagged = []
    for src, times in failures.items():
        times.sort()
        start = 0
        for end in range(len(times)):
            # Slide the window start forward until it spans at most window_seconds.
            while (times[end] - times[start]).total_seconds() > window_seconds:
                start += 1
            if end - start + 1 >= threshold:
                flagged.append(src)
                break
    return sorted(flagged)
`,
            tests: [
              { name: "flags the fast burst from 203.0.113.45", check: "flag_bursts(SAMPLE_LOG) == ['203.0.113.45']" },
              { name: "does not flag five failures spread over an hour", check: "'198.51.100.9' not in flag_bursts(SAMPLE_LOG)" },
              { name: "a lower threshold also flags 203.0.113.46, sorted", check: "flag_bursts(SAMPLE_LOG, threshold=4) == ['203.0.113.45', '203.0.113.46']" },
              { name: "a window boundary is inclusive", check: "flag_bursts(['2026-11-14T10:00:00Z h auth: result=FAIL user=x src=192.0.2.99', '2026-11-14T10:01:00Z h auth: result=FAIL user=y src=192.0.2.99'], threshold=2) == ['192.0.2.99']" },
              { name: "ignores malformed lines and lines without src", check: "flag_bursts(['garbage', '2026-11-14T10:00:00Z h auth: result=FAIL user=x'], threshold=1) == []" },
              { name: "an empty log flags nothing", check: "flag_bursts([]) == []" },
            ],
            hints: [
              "Collect a list of failure timestamps for each source address first.",
              "Sort each list, then use two indexes: move the start forward while the gap between start and end is more than window_seconds.",
              "If end - start + 1 reaches the threshold, flag the address and stop checking it.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "An investigation at a fictional software firm needs to establish when an attacker first signed in. The intrusion was discovered on 30 November; the attacker's earliest activity is believed to be in early October. Authentication logs are kept for 14 days.",
              prompt: "What is the main lesson for the firm's logging?",
              options: [
                "Retention must be set from investigative need, because intrusions are often found weeks later",
                "Fourteen days is fine because attackers are almost always detected within the first week",
                "More verbose debug logging would have recovered the missing authentication records",
                "Logs only matter for compliance, so a short retention period is the safer privacy choice",
              ],
              answer: 0,
              feedback: [
                "Correct: retention shorter than typical discovery delays destroys the start of the story.",
                "There is no basis for assuming such quick detection, and this case already disproves it.",
                "Verbosity does not bring back records that were deleted by retention policy.",
                "Logs are core investigative evidence; privacy is handled by protecting and limiting them, not by keeping them too briefly to be useful.",
              ],
              explain: "Set retention by asking how far back investigations need to see, then protect the stored logs appropriately.",
            },
            {
              type: "single",
              prompt: "Which of these should a security log entry for a failed login never contain?",
              options: [
                "The source IP address of the request that failed",
                "The password value that the user typed in",
                "The username that the login attempt targeted",
                "The UTC timestamp and the reason for failure",
              ],
              answer: 1,
              feedback: [
                "The source address is essential for spotting bursts and blocking abuse.",
                "Correct: passwords, even wrong ones, must never be logged. A failed attempt often contains a near-miss of the real password.",
                "The targeted username is needed to see whether many accounts are being tried.",
                "Time and reason are core fields that make the entry useful.",
              ],
              explain: "Log who, what, when, where and the result, but never secrets such as passwords, session tokens or keys.",
            },
          ],
          takeaways: [
            "Each log source answers different questions; investigations merge several of them.",
            "Logs help only if clocks are synchronised, retention covers realistic discovery delays and logs are protected from tampering.",
            "Aggregate over time windows to separate automated bursts from normal human behaviour.",
          ],
          resources: [
            { title: "NIST SP 800-92", url: "https://csrc.nist.gov/pubs/sp/800/92/final", note: "Guide to Computer Security Log Management" },
            { title: "OWASP Logging Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html", note: "Security events to log and data to exclude" },
          ],
        },
        {
          id: "alert-triage",
          title: "Alert triage and prioritisation",
          objectives: [
            "Classify alert outcomes as true positives, benign true positives or false positives",
            "Separate severity from priority and enrich an alert with context",
            "Describe observed behaviour using MITRE ATT&CK tactics and techniques",
          ],
          body: `A monitoring team may receive hundreds of alerts a day. **Triage** is the fast, structured decision about each one: is it real, how bad could it be, and how urgently does someone need to act? Good triage protects the team's attention. Poor triage either buries real incidents in noise or burns out the people reading the queue.

## Outcomes of an alert

| Outcome | Meaning | Example |
|---|---|---|
| **True positive** | The alert detected genuinely malicious or policy-violating activity | A login from a new country turns out to be an attacker using a leaked password |
| **Benign true positive** | The rule correctly detected the behaviour, but it was authorised | The "new admin account created" alert fires because IT onboarded a new administrator |
| **False positive** | The alert fired on activity that does not match what the rule intends to detect | A malware rule matches a harmless file because of a common string |
| **False negative** | Malicious activity happened but no alert fired | Found later, often during an investigation |

The distinction between benign true positives and false positives matters for tuning. A false positive means the rule logic is wrong. A benign true positive means the rule works, but needs context, such as an allowlist of approved change tickets.

## Severity, priority and enrichment

**Severity** is how much harm the activity could cause if it is malicious. **Priority** is how urgently you act, which also depends on confidence and context. A high-severity alert with weak evidence on a test machine may wait behind a medium-severity alert with strong evidence on the payroll server.

**Enrichment** means adding the context that turns an alert into a decision:

- **Asset context:** is the system critical? Does it hold personal or payment data?
- **Identity context:** is the account an administrator? Is the user travelling? Is MFA enrolled?
- **History:** has this rule fired for this user before, and what was the outcome?
- **Related activity:** did anything else happen from the same address or account in the last hour?
- **Threat intelligence:** is the address or domain known to be associated with abuse?

Many teams write the triage questions into the alert itself, so the analyst does not have to remember them at 3 a.m.

:::warning Misconception: "A known-bad IP address proves the activity is malicious, and a clean one proves it isn't"
Reputation data is a clue, not a verdict. Attackers use fresh addresses, cloud hosts and residential proxies, so a clean reputation tells you little. Shared addresses, such as a VPN exit or a mobile carrier's gateway, may carry a bad reputation while being used by your own legitimate staff. Decide on behaviour and context, and treat reputation as one input.
:::

## Describing behaviour with ATT&CK

**MITRE ATT&CK** is a public knowledge base of adversary behaviour, organised into **tactics** (the attacker's goal at a step, such as Credential Access or Exfiltration) and **techniques** (how that goal is achieved). Each technique has an identifier. A few relevant to this course are:

| ID | Technique | Tactic(s) |
|---|---|---|
| T1110 | Brute Force (sub-technique T1110.004: Credential Stuffing) | Credential Access |
| T1078 | Valid Accounts | Initial Access, Persistence, and others |
| T1098 | Account Manipulation | Persistence, Privilege Escalation |
| T1530 | Data from Cloud Storage | Collection |

Mapping an alert to ATT&CK gives everyone a shared vocabulary ("T1078 from a new address, followed by T1530") and helps you check which behaviours your detections cover. It is a description language, not a severity score. Technique names and IDs are occasionally revised, so check the current site when you write reports.

:::example Illustrative: triaging three alerts at a fictional travel agency
Harbour Lane Travel, a fictional agency, receives three alerts in an hour. First, "impossible travel" for a sales agent: enrichment shows she uses a corporate VPN that exits in another country, so it is a benign true positive and the team adds the VPN range to the rule's context. Second, "new forwarding rule to external address" on the finance mailbox: the finance lead created no such rule, the sign-in came from an unfamiliar address without MFA, so it is a true positive, mapped to Valid Accounts and Email Forwarding Rule, and raised to high priority. Third, a malware alert on a PDF template that matches a rule because of a common font string: a false positive, and the rule is sent for tuning.
:::

Write down every triage decision and its reason. The notes are evidence if the alert later turns out to be part of something bigger, and they are the data you use to improve rules.`,
          keyTerms: [
            { term: "Benign true positive", definition: "An alert that correctly detected the intended behaviour, which turned out to be authorised." },
            { term: "Enrichment", definition: "Adding context such as asset criticality, user role and related activity to an alert." },
            { term: "ATT&CK technique", definition: "A documented way adversaries achieve a tactical goal, identified by an ID such as T1078." },
          ],
          exercise: {
            type: "classify",
            title: "Classify alert outcomes",
            prompt: "Each alert has been investigated. Classify the outcome.",
            categories: ["True positive", "Benign true positive", "False positive"],
            items: [
              { text: "\"Bulk download\" alert: a staff account with no MFA, signed in from an unfamiliar address, exported the customer list at 03:00", category: "True positive" },
              { text: "\"New admin account\" alert: the account was created by IT under an approved onboarding ticket", category: "Benign true positive" },
              { text: "\"Many failed logins\" alert: 300 failures across 300 usernames in two minutes from one address", category: "True positive" },
              { text: "\"Port scan\" alert: the activity came from the organisation's own scheduled, approved vulnerability scanner", category: "Benign true positive" },
              { text: "\"Malicious macro\" alert: the rule matched the word \"AutoOpen\" in a training document that contains no macros", category: "False positive" },
              { text: "\"Suspicious PowerShell\" alert: the rule fired on a log line from a text editor that merely displayed a script file", category: "False positive" },
            ],
            explain:
              "True positives are real malicious or policy-violating activity. Benign true positives are correct detections of authorised activity: the rule worked, but context such as an approved ticket or scanner allowlist was missing. False positives are cases where the rule matched something that is not the behaviour it was meant to detect, which means the rule logic needs tuning.",
          },
          check: [
            {
              type: "scenario",
              scenario: "Two alerts arrive together. Alert A: high severity, \"possible ransomware behaviour\" on a developer's test virtual machine that holds no real data, with low confidence. Alert B: medium severity, \"login without MFA from a new address\" for the payroll administrator, followed by a change to bank details.",
              prompt: "Which should the analyst work first, and why?",
              options: [
                "Alert A, because severity labels decide priority and high always comes before medium",
                "Alert B, because strong evidence on a critical account outweighs the label",
                "Alert A, because ransomware spreads quickly, so any ransomware alert should come first",
                "Both together, by splitting attention evenly so neither alert waits for the other",
              ],
              answer: 1,
              feedback: [
                "Severity is one input to priority; confidence and asset criticality also count.",
                "Correct: a confident sign of compromise on a payroll account with a bank-detail change has urgent business impact.",
                "Speed of spread matters, but a low-confidence alert on an isolated test machine with no data is less urgent than a likely payroll fraud.",
                "Splitting attention slows both. Triage exists to choose an order.",
              ],
              explain: "Priority combines potential severity with confidence and context such as the asset and identity involved.",
            },
            {
              type: "single",
              prompt: "An alert for \"new mailbox forwarding rule\" fires because the help desk set up approved forwarding for a staff member on leave. How should it be recorded, and what tuning follows?",
              options: [
                "False positive; rewrite the rule's matching logic because it detected the wrong behaviour",
                "Benign true positive; add context such as an approved-change check rather than rewriting logic",
                "True positive; escalate to the incident lead because any forwarding rule is a reportable incident",
                "Not recorded; benign alerts waste time and should be closed without any notes at all",
              ],
              answer: 1,
              feedback: [
                "The rule detected exactly what it was designed to detect; its logic is not wrong.",
                "Correct: the detection was accurate but authorised, so add context instead of weakening the rule.",
                "Approved forwarding is not malicious; escalating it would waste responder time.",
                "Recording the outcome provides the data needed to tune rules and shows the alert was handled.",
              ],
              explain: "Benign true positives call for context, such as linking to approved changes. False positives call for fixing rule logic.",
            },
          ],
          takeaways: [
            "Classify outcomes as true positive, benign true positive or false positive; each leads to different tuning.",
            "Priority combines severity with confidence and context gathered through enrichment.",
            "ATT&CK gives a shared vocabulary for describing behaviour; it is not a severity score.",
          ],
          resources: [
            { title: "MITRE ATT&CK", url: "https://attack.mitre.org/", note: "Adversary tactics and techniques knowledge base" },
          ],
        },
        {
          id: "indicators-and-scoping",
          title: "Indicators, pivoting and scoping",
          objectives: [
            "Distinguish indicators of compromise from behaviours and explain why behaviours are harder for attackers to change",
            "Pivot from one indicator to related accounts and addresses across log sources",
            "Ask the scoping questions that define how far an incident extends",
          ],
          body: `Once an alert is confirmed as an incident, the next question is: **how big is this?** One compromised account may be the whole story, or the visible corner of something larger. Scoping too narrowly leaves the attacker inside; scoping too widely wastes days and disrupts the business. Scoping is an iterative search guided by evidence.

## Indicators and behaviours

An **indicator of compromise (IOC)** is an observable artefact linked to malicious activity: an IP address, a domain name, a file hash, a user-agent string, an email subject line. IOCs are easy to search for and to share with other defenders.

IOCs are also easy for attackers to change. A new IP address costs almost nothing; a new domain costs little. **Behaviours**, also called tactics, techniques and procedures (TTPs), are much harder to change: an attacker who always signs in with stuffed credentials, immediately exports customer data, then creates an API key for persistence will repeat that pattern from new addresses.

A widely used model, the **Pyramid of Pain** popularised by security researcher David Bianco, ranks indicators by how much it hurts an attacker when you detect and block them. File hashes and IP addresses sit at the bottom: trivial to change. Domain names are a step up. Network and host artefacts, then tools, and finally TTPs sit at the top. Detecting behaviour forces the attacker to change how they operate, which is expensive.

:::warning Misconception: "We blocked the attacker's IP address, so the incident is over"
Blocking an address is a reasonable containment step, but it rarely ends an incident. The attacker may already hold valid credentials, an API key or a session token that works from anywhere. Scoping asks what the attacker obtained and what persists, not only where they came from.
:::

## Pivoting

**Pivoting** means using one finding to discover related ones. A typical chain:

1. Start from a **seed**: the address 203.0.113.46 in a confirmed malicious login.
2. Search the authentication log for **accounts** that address signed in to successfully.
3. Search for **other addresses** those accounts were used from in the same period.
4. Search application and cloud logs for **actions** by those accounts and addresses.
5. Repeat with each new finding, until a round produces nothing new.

Each pivot needs judgement. When you pivot from an account to "every address it used", you will pick up the legitimate owner's home and office addresses too. Exclude addresses you can positively attribute to legitimate use, such as the office network, and treat the rest as leads to review, not as proven attacker infrastructure.

\`\`\`python
# One pivot round: seed address -> accounts -> other addresses used by those accounts
accounts = {e["user"] for e in events if e["src"] in seeds and e["result"] == "SUCCESS"}
related = {e["src"] for e in events if e["user"] in accounts and e["result"] == "SUCCESS"}
leads = related - seeds - known_office_addresses
\`\`\`

## Scoping questions

Write the answers down and update them as evidence arrives:

- **Who:** which accounts, people and roles are affected?
- **What:** which systems, applications and data were accessed or changed?
- **When:** when did the first malicious activity occur, and is it still happening?
- **How:** what was the initial access route, and what did the attacker do next?
- **How much:** how many records, which data categories, how many customers or staff?
- **What persists:** new accounts, keys, tokens, forwarding rules, scheduled jobs or other footholds?

:::example Illustrative: widening the scope at a fictional logistics firm
At Saltmarsh Freight, a fictional firm, the alert concerns one dispatcher account signing in from 203.0.113.46. Pivoting on that address finds a second account, a finance clerk, signed in from it two days earlier. Pivoting on the clerk's account finds a third address, 198.51.100.200, used to call the finance API with a newly created integration key. The incident grows from "one account" to "two accounts, one API key, two external addresses and the finance API". Blocking the first address alone would have left the API key working.
:::

Scoping also feeds decisions you will meet later: what to contain, whom to notify and what "recovered" means.`,
          keyTerms: [
            { term: "Indicator of compromise (IOC)", definition: "An observable artefact, such as an address, domain or hash, associated with malicious activity." },
            { term: "TTPs", definition: "Tactics, techniques and procedures: the behaviour patterns of an attacker." },
            { term: "Pivoting", definition: "Using one finding, such as an address or account, to search for related activity across sources." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Pivot from a seed address",
            prompt: `\`EVENTS\` is a list of synthetic authentication events (dictionaries with \`user\`, \`src\` and \`result\`). Write \`pivot(events, seeds, known_good)\` that performs **one pivot round** and returns a dictionary:

- \`"accounts"\`: a sorted list of users with a **successful** login from any seed address.
- \`"leads"\`: a sorted list of **other** addresses those accounts successfully logged in from, excluding the seeds themselves and any address in \`known_good\`.

Failed logins do not count in either step: a failure does not show the attacker controls the account.`,
            starter: `EVENTS = [
    {"user": "a.chen", "src": "203.0.113.46", "result": "FAIL"},
    {"user": "j.alvarez", "src": "203.0.113.46", "result": "SUCCESS"},
    {"user": "a.chen", "src": "192.0.2.10", "result": "SUCCESS"},
    {"user": "j.alvarez", "src": "198.51.100.77", "result": "SUCCESS"},
    {"user": "j.alvarez", "src": "192.0.2.10", "result": "SUCCESS"},
    {"user": "m.reyes", "src": "203.0.113.46", "result": "SUCCESS"},
    {"user": "m.reyes", "src": "198.51.100.200", "result": "SUCCESS"},
    {"user": "m.reyes", "src": "203.0.113.99", "result": "FAIL"},
    {"user": "b.osei", "src": "192.0.2.11", "result": "SUCCESS"},
]

OFFICE = {"192.0.2.10", "192.0.2.11"}


def pivot(events, seeds, known_good):
    accounts = set()
    for e in events:
        if e["src"] in seeds:
            accounts.add(e["user"])
    return {"accounts": sorted(accounts), "leads": []}
`,
            solution: `EVENTS = [
    {"user": "a.chen", "src": "203.0.113.46", "result": "FAIL"},
    {"user": "j.alvarez", "src": "203.0.113.46", "result": "SUCCESS"},
    {"user": "a.chen", "src": "192.0.2.10", "result": "SUCCESS"},
    {"user": "j.alvarez", "src": "198.51.100.77", "result": "SUCCESS"},
    {"user": "j.alvarez", "src": "192.0.2.10", "result": "SUCCESS"},
    {"user": "m.reyes", "src": "203.0.113.46", "result": "SUCCESS"},
    {"user": "m.reyes", "src": "198.51.100.200", "result": "SUCCESS"},
    {"user": "m.reyes", "src": "203.0.113.99", "result": "FAIL"},
    {"user": "b.osei", "src": "192.0.2.11", "result": "SUCCESS"},
]

OFFICE = {"192.0.2.10", "192.0.2.11"}


def pivot(events, seeds, known_good):
    seeds = set(seeds)
    accounts = {
        e["user"] for e in events
        if e["src"] in seeds and e["result"] == "SUCCESS"
    }
    related = {
        e["src"] for e in events
        if e["user"] in accounts and e["result"] == "SUCCESS"
    }
    leads = related - seeds - set(known_good)
    return {"accounts": sorted(accounts), "leads": sorted(leads)}
`,
            tests: [
              { name: "finds accounts with a successful login from the seed", check: "pivot(EVENTS, {'203.0.113.46'}, OFFICE)['accounts'] == ['j.alvarez', 'm.reyes']" },
              { name: "a failed login from the seed does not implicate the account", check: "'a.chen' not in pivot(EVENTS, {'203.0.113.46'}, OFFICE)['accounts']" },
              { name: "lists other addresses as leads, excluding office addresses", check: "pivot(EVENTS, {'203.0.113.46'}, OFFICE)['leads'] == ['198.51.100.200', '198.51.100.77']" },
              { name: "failed logins from other addresses are not leads", check: "'203.0.113.99' not in pivot(EVENTS, {'203.0.113.46'}, OFFICE)['leads']" },
              { name: "an unknown seed returns empty lists", check: "pivot(EVENTS, {'203.0.113.1'}, OFFICE) == {'accounts': [], 'leads': []}" },
            ],
            hints: [
              "First build the set of accounts with result == 'SUCCESS' from a seed address.",
              "Then collect every address those accounts succeeded from.",
              "Use set difference to remove the seeds and the known-good addresses, then sort.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why are behaviour-based detections generally more durable than detections based on IP addresses?",
              options: [
                "Because IP addresses cannot legally be stored in security logs",
                "Because attackers can change addresses cheaply but not their methods",
                "Because behaviour detections never produce false positives at all",
                "Because IP-based blocking is always slower to deploy than behaviour rules",
              ],
              answer: 1,
              feedback: [
                "IP addresses are routinely logged for security purposes; storage rules vary but do not forbid this.",
                "Correct: a new address is nearly free, while changing a whole way of operating is costly.",
                "Behaviour rules can and do produce false positives; they need tuning like any rule.",
                "Blocking an address is usually quick; the problem is that it is also quick to evade.",
              ],
              explain: "Indicators low on the Pyramid of Pain are trivial for attackers to change; detecting TTPs forces costly changes.",
            },
            {
              type: "scenario",
              scenario: "You pivot from a malicious address to an employee's account, then list all addresses that account used this week. One is the employee's home broadband address, which they have used for months.",
              prompt: "How should you treat that home address?",
              options: [
                "Block it at the firewall right away, because every address linked to a compromised account is attacker infrastructure",
                "Record it as a lead, and attribute it to legitimate use only after checking the history and the device details",
                "Remove it from the case notes entirely, because home addresses are personal data and cannot appear in evidence",
                "Pivot from it to every other employee account that has ever used it, then disable all of those accounts at once",
              ],
              answer: 1,
              feedback: [
                "Pivoting pulls in legitimate activity too; blocking without review could lock out the real user and hides nothing from the attacker.",
                "Correct: pivots produce leads, not conclusions. Long history and a known device support legitimate use, which you then record with your reasoning.",
                "Personal data can be part of evidence when necessary; handle it carefully rather than erasing a relevant fact.",
                "Pivoting further from a probably legitimate address would sweep in unrelated people and disrupt them without evidence.",
              ],
              explain: "Treat pivot results as leads to verify, and record why each is attributed to the attacker or to legitimate use.",
            },
          ],
          takeaways: [
            "IOCs are easy to search and share but cheap for attackers to change; behaviours are more durable to detect.",
            "Pivot iteratively from seeds to accounts, addresses and actions until a round finds nothing new.",
            "Scoping answers who, what, when, how, how much and what persists, and is updated as evidence arrives.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "debug",
            prompt: "This login handler writes a security log entry. Which line creates a security problem?",
            language: "python",
            code: `def log_login(logger, username, password, src_ip, ok):
    result = "SUCCESS" if ok else "FAIL"
    safe_user = username.replace("\\r", " ").replace("\\n", " ")
    logger.info(f"auth result={result} user={safe_user} src={src_ip} pw={password}")
    return result`,
            answerLine: 4,
            fix: `    logger.info(f"auth result={result} user={safe_user} src={src_ip}")`,
            explain: "Line 4 writes the password into the log. Passwords, including wrong ones, must never be logged: logs are widely readable and retained, and a failed attempt is often a near-miss of the real password. Line 3 is a good practice: it neutralises CR and LF characters to prevent log injection.",
          },
          {
            type: "code",
            prompt: "Complete the line so that only failed attempts are counted per source address.",
            language: "python",
            code: `from collections import Counter
fails = Counter(e["src"] for e in events if e["result"] == ____)`,
            accept: ["\"FAIL\"", "'FAIL'"],
            explain: "Filtering on result == \"FAIL\" counts failures per source, the first step towards spotting bursts.",
          },
          {
            type: "scenario",
            scenario: "A fictional council's SIEM shows that a contractor account signed in from 198.51.100.40 at 22:10 UTC, and the same account downloaded 4,000 planning documents at 22:14. The contractor's manager says he does not work evenings. The address has no bad reputation in any feed the council uses.",
            prompt: "What is the best triage conclusion?",
            options: [
              "False positive: the address has a clean reputation, so the activity is most likely legitimate",
              "Likely true positive: unusual time, bulk access and the manager's account outweigh a clean reputation",
              "Benign true positive: contractors often work odd hours, so no further investigation is needed",
              "Cannot be triaged: the council must wait for a threat-intelligence feed to list the address",
            ],
            answer: 1,
            feedback: [
              "A clean reputation tells you little; attackers frequently use fresh addresses.",
              "Correct: the behaviour and context point to compromise; confirm with the contractor through a trusted channel and contain.",
              "Benign true positive requires confirmation that the activity was authorised, which the manager's statement contradicts.",
              "Waiting for reputation data delays action on strong behavioural evidence.",
            ],
            explain: "Decide on behaviour and context; reputation is only one input.",
          },
          {
            type: "single",
            prompt: "What does mapping an alert to an ATT&CK technique such as T1078 Valid Accounts provide?",
            options: [
              "A shared vocabulary for the observed behaviour and a way to check detection coverage",
              "A severity score that decides whether the alert should be escalated to the incident lead",
              "Proof of which threat group is responsible for the activity, suitable for public attribution",
              "A legal classification of the activity that determines the notification duties that apply",
            ],
            answer: 0,
            feedback: [
              "Correct: ATT&CK describes behaviour consistently and helps compare activity against detection coverage.",
              "ATT&CK is not a scoring system; severity and priority come from your own process.",
              "Many groups use the same techniques; a technique mapping alone does not attribute activity.",
              "ATT&CK has no legal status; notification duties depend on law and the data affected.",
            ],
            explain: "ATT&CK is a description language for adversary behaviour, not a severity, attribution or legal tool.",
          },
          {
            type: "multi",
            prompt: "Which questions belong in an incident's scoping notes? Select all that apply.",
            options: [
              "Which accounts and systems are affected?",
              "When did the first malicious activity occur?",
              "Which footholds, such as new keys or forwarding rules, persist?",
              "Which employee should be disciplined for the incident?",
              "How many records and which data categories were accessed?",
              "What is the attacker's real-world identity?",
            ],
            answers: [0, 1, 2, 4],
            feedback: [
              "Correct: who and what are affected is the core of scope.",
              "Correct: the start time defines the period to investigate.",
              "Correct: persistence determines what containment and eradication must remove.",
              "Blame is not a scoping question, and blameless reviews avoid it altogether.",
              "Correct: data volume and categories drive impact and notification decisions.",
              "Attribution is rarely possible from your own logs and is not needed to scope, contain or notify; it is a question for law enforcement if at all.",
            ],
            explain: "Scope covers who, what, when, how, how much and what persists. Disciplinary questions and attribution are separate from technical scoping.",
          },
          {
            type: "scenario",
            scenario: "An analyst blocks 203.0.113.46 after confirming it was used in a credential-stuffing attack that compromised one account. Two hours later the same account calls the customer API from 198.51.100.200.",
            prompt: "What did the initial response miss?",
            options: [
              "The analyst should have blocked the whole 203.0.113.0/24 range instead of one address",
              "The compromised account and any keys or sessions it holds still work from new addresses",
              "The API log was wrong, because a blocked attacker could not possibly make further calls",
              "Nothing: the second address is unrelated, so a separate incident should be opened for it",
            ],
            answer: 1,
            feedback: [
              "A wider block still leaves the stolen credentials working from any other address.",
              "Correct: containment must target what the attacker holds, such as passwords, sessions and keys, not only where they came from.",
              "Blocking one address does nothing to stop the same credentials being used elsewhere.",
              "The same compromised account links the activity; it belongs to the same incident.",
            ],
            explain: "Address blocks are weak containment. Revoke sessions, reset credentials and remove keys created by the attacker.",
          },
        ],
      },
    },
    {
      id: "evidence-handling",
      title: "Evidence handling",
      summary: "The principles that make digital evidence trustworthy: collecting in order of volatility, proving integrity with hashes and keeping an unbroken chain of custody.",
      lessons: [
        {
          id: "forensic-principles",
          title: "Forensic principles and order of volatility",
          objectives: [
            "Apply the order of volatility from RFC 3227 when planning collection",
            "Explain why responders minimise change and document every action",
            "Compare live and dead acquisition at a conceptual level",
          ],
          body: `Digital evidence is fragile. Memory contents vanish when a machine is switched off. Logs roll over. Simply logging in to a suspect server changes timestamps, starts processes and writes to disk. **Forensic principles** exist so that what you collect is complete enough to answer the investigation's questions and trustworthy enough that others will accept your conclusions.

NIST SP 800-86 describes the forensic process in four phases: **collection** (identifying and acquiring data while preserving its integrity), **examination** (extracting the relevant parts), **analysis** (drawing conclusions) and **reporting** (presenting what was found, how, and with what limitations).

## Order of volatility

RFC 3227, *Guidelines for Evidence Collection and Archiving*, sets out a principle that still shapes collection planning: collect the most **volatile** evidence first, because it disappears soonest. Its example order for a typical system is:

1. Registers and cache
2. Routing table, ARP cache, process table, kernel statistics and memory
3. Temporary file systems
4. Disk
5. Remote logging and monitoring data relevant to the system
6. Physical configuration and network topology
7. Archival media

In practice responders rarely capture CPU registers, but the idea matters: running processes, network connections and memory contents can show what an intruder is doing *right now*, including things that never touch the disk. If you switch the machine off first, that evidence is gone. Remote logs, on the other hand, are on another system and will usually survive a few more hours.

## Minimise change and document everything

Every action on a live system changes it. The aim is not zero change, which is impossible, but **known, minimal and recorded** change. RFC 3227 and SP 800-86 share some practical rules:

- **Record the system clock and its offset from a reliable time source** before collecting, so timestamps can be corrected later.
- **Use trusted tools** from read-only media or a known-good source, not programs on the suspect system, which may have been tampered with.
- **Do not run things that change evidence unnecessarily**, such as opening documents, installing software or running a full antivirus scan before collection.
- **Write down every action** with the time, what you ran, why, and what it changed. Notes made at the time are far more credible than recollection.

:::warning Misconception: "Pull the plug immediately to stop the damage"
Powering off a compromised machine stops the attacker on that machine, but it destroys memory, running processes and live network connections, and some disk encryption will lock the disk without the key. Sometimes it is still the right call, for example when ransomware is actively encrypting shared drives. The point is that it should be a deliberate decision, made with the order of volatility in mind, and network isolation is often a better first step because it stops the attacker while keeping the machine running.
:::

## Live and dead acquisition

**Live acquisition** collects data from a running system: memory, process lists, network connections and sometimes a logical copy of files. It captures volatile evidence but inevitably changes the system a little, and an attacker with deep control could hide things from tools running on it.

**Dead acquisition** collects from a powered-off system, typically by imaging the storage device through a write blocker. It sends no writes to the original disk and produces a verifiable copy, but misses everything that lived only in memory. Solid-state drives need extra care: their controllers may erase deleted blocks on their own whenever the drive has power, even behind a write blocker. Record the drive type and image promptly.

Many investigations use both: a live capture of volatile data, then isolation, then a full disk image. In cloud environments "acquisition" often means snapshots of virtual disks, exports of audit logs and copies of storage objects, collected through the provider's own interfaces under your account's authority.

:::example Illustrative: planning collection at a fictional design studio
Lumen Studio, a fictional design company, finds that one of its web servers is sending large amounts of data to an unknown address. The responder's plan: record the server's time and its offset from the reference clock; isolate it from the internet using the hosting firewall while keeping it running; capture memory and a list of processes and network connections using tested tools from the jump kit; export the hosting provider's flow logs and the web server's logs from the central log store; then take a disk snapshot. Each step is noted with UTC time and the tool used. Within an hour the team has volatile evidence, a stopped data flow and a complete disk copy.
:::

These principles apply whether evidence will go to a court or only to a management report. Conclusions are only as reliable as the collection behind them.`,
          keyTerms: [
            { term: "Order of volatility", definition: "Collecting the most short-lived evidence first, as described in RFC 3227." },
            { term: "Live acquisition", definition: "Collecting data, including memory and running state, from a system that is still powered on." },
            { term: "Dead acquisition", definition: "Collecting a complete copy of storage from a powered-off system, usually through a write blocker." },
          ],
          exercise: {
            type: "order",
            title: "Collect in order of volatility",
            prompt: "Arrange these evidence sources in the order RFC 3227 recommends collecting them, most volatile first.",
            items: [
              "Registers and cache",
              "Routing table, ARP cache, process table, kernel statistics and memory",
              "Temporary file systems",
              "Disk",
              "Remote logging and monitoring data relevant to the system",
              "Physical configuration and network topology",
              "Archival media",
            ],
            explain:
              "RFC 3227 orders evidence by how quickly it changes or disappears. CPU state and memory structures change constantly; temporary file systems are cleared on reboot; disks persist until overwritten; remote logs live on other systems; physical configuration and archival media are the most stable.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A server is suspected of running an intruder's tool that exists only in memory. The server is still on. A colleague proposes shutting it down cleanly so that the disk can be imaged without changes.",
              prompt: "What is the main problem with that plan?",
              options: [
                "A clean shutdown is slower than pulling the plug and gives the attacker more time to act",
                "Shutting down destroys the memory-resident evidence, which order of volatility says to collect first",
                "Disk imaging is not possible after a clean shutdown and requires a running operating system",
                "Nothing; disk evidence is always more reliable, so memory evidence is not worth collecting",
              ],
              answer: 1,
              feedback: [
                "Speed is not the main issue; both methods lose the memory contents.",
                "Correct: memory is volatile. Capture it, ideally after isolating the server from the network, before any shutdown.",
                "Dead acquisition from a powered-off disk is standard practice.",
                "Here the key evidence lives only in memory, so skipping it would lose the most important data.",
              ],
              explain: "Collect the most volatile evidence first. Network isolation can stop the attacker while preserving memory for capture.",
            },
            {
              type: "single",
              prompt: "Why should responders use tools from trusted, read-only media rather than programs already installed on a suspect system?",
              options: [
                "Installed programs might have been altered to hide the intruder's activity",
                "Installed programs are usually too slow for forensic collection of evidence",
                "Read-only media is required by law in every jurisdiction for investigations",
                "Installed programs always write their output to the suspect system's disk",
              ],
              answer: 0,
              feedback: [
                "Correct: a compromised system's own tools may be modified to lie about processes, files or connections.",
                "Speed is not the reason; trust is.",
                "Rules vary by jurisdiction; this is good practice, not a universal legal requirement.",
                "Output location can be controlled; the concern is whether the tool itself can be trusted.",
              ],
              explain: "A compromised system cannot vouch for itself. Trusted tools from known-good media give more reliable results.",
            },
          ],
          takeaways: [
            "Collect the most volatile evidence first; memory and running state disappear on shutdown.",
            "Aim for known, minimal, recorded change: note the clock offset, use trusted tools and log every action.",
            "Live acquisition captures volatile state; dead acquisition copies the disk without sending writes to it. Many cases need both.",
          ],
          resources: [
            { title: "RFC 3227", url: "https://www.rfc-editor.org/rfc/rfc3227", note: "Guidelines for Evidence Collection and Archiving, including order of volatility" },
            { title: "NIST SP 800-86", url: "https://csrc.nist.gov/pubs/sp/800/86/final", note: "Guide to Integrating Forensic Techniques into Incident Response" },
          ],
        },
        {
          id: "evidence-integrity-hashing",
          title: "Evidence integrity and hashing",
          objectives: [
            "Explain what a cryptographic hash proves about evidence and what it does not",
            "Hash evidence on acquisition and verify working copies against a register",
            "Describe working copies and write blocking at a conceptual level",
          ],
          body: `Imagine presenting a log file as evidence and being asked: "How do you know this is the same file you collected three weeks ago, and that nobody edited it?" A **cryptographic hash** lets you answer that question with confidence.

## What a hash gives you

A cryptographic hash function such as **SHA-256** turns any amount of data into a fixed-length digest, 256 bits, usually written as 64 hexadecimal characters. Two properties make it useful for evidence:

- **Any change, even one bit, produces a completely different digest.**
- It is computationally infeasible to find a different input that produces the same SHA-256 digest.

So if you hash a file when you acquire it and record the digest, you can hash it again at any later point. A matching digest shows the file is bit-for-bit identical to what you acquired.

\`\`\`python
import hashlib

def sha256_of(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()

acquired = sha256_of(b"2026-11-14T08:53:44Z idp-01 auth: result=SUCCESS user=j.alvarez")
# Later, after copying the file to the analysis machine:
assert sha256_of(b"2026-11-14T08:53:44Z idp-01 auth: result=SUCCESS user=j.alvarez") == acquired
\`\`\`

For large files, real tools read the data in chunks and feed each chunk to the same hash object with \`update()\`, so memory use stays small.

## What a hash does not prove

A hash proves a file has **not changed since it was hashed**. It does not prove the file was genuine when you collected it, that it is complete, or that the system that wrote it was trustworthy. Those questions are answered by your collection notes, the chain of custody and corroboration between sources. A web log that matches its hash but contradicts the cloud audit log still needs explaining.

:::warning Misconception: "MD5 is fine for evidence because nobody would bother forging a collision"
MD5 and SHA-1 are broken for collision resistance: practical methods exist to create two different inputs with the same digest. Older tools and reports still show MD5 values, and you may need to record them for compatibility, but use SHA-256 (or another SHA-2 or SHA-3 function) as the integrity reference. Using a broken function invites a challenge you cannot win, for no saving.
:::

## The acquisition and verification routine

1. **Hash on acquisition.** Compute SHA-256 of the evidence as it is collected, or immediately after, and record it in the **evidence register** with an identifier, description, source, time (UTC) and who collected it.
2. **Make a working copy.** Copy the evidence and hash the copy. If the digests match, the copy is verified.
3. **Analyse the working copy only.** The original goes into secure storage and is touched as little as possible.
4. **Re-verify** at each transfer, before analysis sessions and before reporting. A mismatch is not a disaster if it is caught and explained, but it must be investigated and recorded.

For physical disks, examiners connect the original through a **write blocker**, hardware or software that lets the computer read the device but blocks any write. Operating systems write to attached disks surprisingly often, for example to update access times or mount metadata, so this control matters. It cannot stop a solid-state drive's own controller from clearing deleted blocks, so a later image of the same drive may have a different hash. Keep the first verified image as the reference. The same idea applies elsewhere: export cloud logs to write-once storage, and mark evidence folders read-only.

:::example Illustrative: a mismatch caught at a fictional bakery chain
A responder at Crumb & Co, a fictional bakery chain, verifies the evidence register before writing the report. Two files match. The third, the cloud audit export, does not. Checking the notes, she finds an analyst opened the file in a spreadsheet program, which "helpfully" reformatted the timestamps and saved it. Because the original was preserved and hashed, the team re-copies it from evidence storage, verifies the new working copy and records the incident in the case notes. Without the register, nobody would have noticed the changed timestamps.
:::

Registers are often stored with uppercase or lowercase hex and with stray whitespace copied from other tools. Normalise both sides before comparing, as the exercise asks you to do.`,
          keyTerms: [
            { term: "SHA-256", definition: "A cryptographic hash function from the SHA-2 family that produces a 256-bit digest; the usual integrity reference for evidence." },
            { term: "Evidence register", definition: "A list of every evidence item with its identifier, description, source, collector, time and hash." },
            { term: "Write blocker", definition: "A control that lets a computer read a storage device but blocks the write commands it sends." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Verify working copies against the evidence register",
            prompt: `\`REGISTER\` lists evidence items with the SHA-256 recorded at acquisition. \`FILES\` maps file names to the bytes of the working copies on the analysis machine.

Write \`verify_register(register, files)\` that returns a dictionary with four **sorted** lists:

- \`"ok"\`: register IDs whose working copy matches the recorded hash
- \`"mismatch"\`: register IDs whose working copy exists but does not match
- \`"missing"\`: register IDs with no working copy in \`files\`
- \`"unregistered"\`: file names in \`files\` that are not in the register

Recorded hashes may use uppercase hex or have surrounding spaces: normalise them before comparing. Use \`hashlib.sha256\`.`,
            starter: `import hashlib

FILES = {
    "auth.log": b"2026-11-14T08:53:44Z idp-01 auth: result=SUCCESS user=j.alvarez src=203.0.113.46",
    "web-access.log": b"203.0.113.46 - j.alvarez [14/Nov/2026:09:55:30 +0100] GET /customers/export 200 48213",
    "cloud-audit.jsonl": b'{"event": "GetObject", "src": "203.0.113.47"}',
    "notes.txt": b"analyst scratch notes",
}

REGISTER = [
    {"id": "E-001", "name": "auth.log", "sha256": "6CD71D5A3A9DBEC1FA73083CC7024C5CE61136FCD8FB52126A70B80ECA8C12D1"},
    {"id": "E-002", "name": "web-access.log", "sha256": " 2e4ffd6dda61814f85095fcb68d0952f1044f1c32e0841bf45dc331861302c67 "},
    {"id": "E-003", "name": "cloud-audit.jsonl", "sha256": "d5c3f979bb6c0d693be19166e5c0e9c9ba6545dd72c6a83dd3d49b4fa5e39c89"},
    {"id": "E-004", "name": "memory-summary.txt", "sha256": "96ccc70869503846202372b1ba17af4b36b5c4c3a07dbe1241aa2e67e290c83a"},
]


def verify_register(register, files):
    result = {"ok": [], "mismatch": [], "missing": [], "unregistered": []}
    for item in register:
        data = files.get(item["name"], b"")
        if hashlib.sha256(data).hexdigest() == item["sha256"]:
            result["ok"].append(item["id"])
        else:
            result["mismatch"].append(item["id"])
    return result
`,
            solution: `import hashlib

FILES = {
    "auth.log": b"2026-11-14T08:53:44Z idp-01 auth: result=SUCCESS user=j.alvarez src=203.0.113.46",
    "web-access.log": b"203.0.113.46 - j.alvarez [14/Nov/2026:09:55:30 +0100] GET /customers/export 200 48213",
    "cloud-audit.jsonl": b'{"event": "GetObject", "src": "203.0.113.47"}',
    "notes.txt": b"analyst scratch notes",
}

REGISTER = [
    {"id": "E-001", "name": "auth.log", "sha256": "6CD71D5A3A9DBEC1FA73083CC7024C5CE61136FCD8FB52126A70B80ECA8C12D1"},
    {"id": "E-002", "name": "web-access.log", "sha256": " 2e4ffd6dda61814f85095fcb68d0952f1044f1c32e0841bf45dc331861302c67 "},
    {"id": "E-003", "name": "cloud-audit.jsonl", "sha256": "d5c3f979bb6c0d693be19166e5c0e9c9ba6545dd72c6a83dd3d49b4fa5e39c89"},
    {"id": "E-004", "name": "memory-summary.txt", "sha256": "96ccc70869503846202372b1ba17af4b36b5c4c3a07dbe1241aa2e67e290c83a"},
]


def verify_register(register, files):
    result = {"ok": [], "mismatch": [], "missing": [], "unregistered": []}
    registered_names = set()
    for item in register:
        registered_names.add(item["name"])
        if item["name"] not in files:
            result["missing"].append(item["id"])
            continue
        expected = item["sha256"].strip().lower()
        actual = hashlib.sha256(files[item["name"]]).hexdigest()
        if actual == expected:
            result["ok"].append(item["id"])
        else:
            result["mismatch"].append(item["id"])
    result["unregistered"] = [name for name in files if name not in registered_names]
    return {key: sorted(values) for key, values in result.items()}
`,
            tests: [
              { name: "matches despite uppercase hex and stray spaces", check: "verify_register(REGISTER, FILES)['ok'] == ['E-001', 'E-002']" },
              { name: "detects the altered cloud audit copy", check: "verify_register(REGISTER, FILES)['mismatch'] == ['E-003']" },
              { name: "reports a registered item with no working copy as missing", check: "verify_register(REGISTER, FILES)['missing'] == ['E-004']" },
              { name: "lists files that are not in the register", check: "verify_register(REGISTER, FILES)['unregistered'] == ['notes.txt']" },
              { name: "an empty register and no files gives four empty lists", check: "verify_register([], {}) == {'ok': [], 'mismatch': [], 'missing': [], 'unregistered': []}" },
            ],
            hints: [
              "Normalise the recorded hash with .strip().lower() before comparing.",
              "Check whether the file name is in files before hashing; a missing copy is not the same as a mismatch.",
              "Collect the registered names in a set to find unregistered files afterwards.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A working copy's SHA-256 matches the digest recorded at acquisition. What does that establish?",
              options: [
                "The copy is identical to the data as it was when it was hashed",
                "The log entries in the file are accurate and were written honestly",
                "The file is complete and no relevant log lines were ever deleted",
                "The system that produced the file was not compromised at the time",
              ],
              answer: 0,
              feedback: [
                "Correct: a match proves the bits have not changed since hashing, nothing more.",
                "A hash cannot vouch for the honesty of whatever wrote the data.",
                "If lines were removed before acquisition, the hash of the incomplete file still matches.",
                "Trust in the source system comes from other evidence, not from the hash.",
              ],
              explain: "Hashes prove integrity from the moment of hashing. Authenticity and completeness need notes, custody records and corroboration.",
            },
            {
              type: "scenario",
              scenario: "An older internal tool records only MD5 digests for evidence. A colleague says this is fine because nobody would forge a collision for a small internal case.",
              prompt: "What is the best practice?",
              options: [
                "Keep MD5 alone, since collisions only matter for high-profile cases that reach court",
                "Record SHA-256 as the integrity reference, keeping MD5 only where a tool needs it",
                "Switch to Base64 encoding, which makes any change to the file obvious to reviewers",
                "Stop hashing altogether and rely on read-only folder permissions to prevent changes",
              ],
              answer: 1,
              feedback: [
                "Using a broken function invites a challenge you cannot answer, at no real saving; you rarely know in advance which cases will be scrutinised.",
                "Correct: SHA-256 is the reliable reference; MD5 values can be recorded for compatibility.",
                "Base64 is an encoding, not an integrity check. It does not detect changes.",
                "Permissions help but do not prove anything; hashes give verifiable integrity.",
              ],
              explain: "Use SHA-256 or another SHA-2/SHA-3 function as the evidence integrity reference; MD5 and SHA-1 are broken for collision resistance.",
            },
          ],
          takeaways: [
            "Hash evidence with SHA-256 on acquisition and record it in an evidence register.",
            "Analyse verified working copies; keep originals in secure storage and re-verify at each transfer.",
            "A hash proves the data has not changed since hashing, not that it was complete or genuine at collection.",
          ],
          resources: [
            { title: "FIPS 180-4: Secure Hash Standard", url: "https://csrc.nist.gov/pubs/fips/180-4/upd1/final", note: "The standard that specifies SHA-256 and the rest of the SHA-2 family" },
            { title: "Python hashlib", url: "https://docs.python.org/3/library/hashlib.html", note: "Python's standard library interface to SHA-256 and other hash functions" },
          ],
        },
        {
          id: "chain-of-custody-notes",
          title: "Chain of custody and case notes",
          objectives: [
            "Record a chain of custody that shows who held evidence, when and why",
            "Keep contemporaneous case notes that another responder could follow",
            "Label and store evidence so that it is protected and traceable",
          ],
          body: `Evidence is only as convincing as the story of how it was handled. If a disk image passed through four people and nobody can say who had it on Tuesday, a sceptical reviewer can argue that it might have been altered. The **chain of custody** is the documented, unbroken record that answers that challenge.

## What a custody record contains

For each evidence item, a custody record usually captures:

- A unique **evidence ID** and a description (for example, "E-003: cloud audit log export for the exports bucket, 2026-11-14 00:00 to 23:59 UTC").
- **Who collected it, when (UTC), where from and how**, including the tool and version.
- The **SHA-256 digest** recorded at acquisition.
- Every **transfer**: date and time, from whom, to whom, purpose and the hash verified at that moment, with a signature or authenticated system entry for each party.
- The **storage location** whenever the item is at rest.

The key test is continuity. Each transfer's "from" must be the previous holder. Times must move forward. Every gap is a question you will have to answer later.

\`\`\`json
{
  "evidenceId": "E-003",
  "collectedBy": "r.mensah",
  "acquiredSha256": "d5c3f979...e39c89",
  "transfers": [
    { "at": "2026-11-14T11:20:00Z", "from": "r.mensah", "to": "evidence-locker", "purpose": "storage", "sha256Verified": "d5c3f979...e39c89" },
    { "at": "2026-11-15T09:05:00Z", "from": "evidence-locker", "to": "k.tan", "purpose": "analysis copy", "sha256Verified": "d5c3f979...e39c89" }
  ]
}
\`\`\`

Digital-only evidence, such as a log export in cloud storage, still needs custody. There, the "holders" may be storage locations and accounts, and access logs on the evidence store provide part of the record.

:::warning Misconception: "Chain of custody only matters if the case goes to court"
Most incidents never reach a courtroom, but their findings still drive decisions: whether to notify customers, whether to dismiss an employee, what to tell an insurer or a regulator. Each of those decisions can be challenged. A clean custody record costs minutes per transfer and protects every one of them. You also rarely know at the start whether a case will end up in court.
:::

## Contemporaneous notes

**Contemporaneous notes** are written at the time, not reconstructed later. Good case notes record:

- The time in UTC, and the source of that time.
- What you did, the exact command or tool, and on which system.
- What you observed, including negative results ("no forwarding rules found").
- Decisions and who made them, with reasons.
- Anything unexpected, such as a mismatch, a crash or an accidental change.

Write facts and label interpretations as such: "Observed: login from 203.0.113.46 at 08:53:44Z. Assessment: likely the same actor as the earlier failures, based on timing and address range." Do not edit earlier entries; add a correction with its own time. Many teams use a case-management system that timestamps entries automatically and prevents silent edits.

## Labelling and storage

Physical items get labels with the evidence ID, case number, description, collector and date, and are sealed in tamper-evident bags; the seal number goes in the custody record. Digital evidence is stored in access-controlled, encrypted locations, ideally write-once, with access logging. Keep evidence only as long as the case, policy or a legal hold requires, and record its eventual destruction or return.

:::example Illustrative: a gap found during review at a fictional accountancy
At Ledgerline Partners, a fictional accountancy, a reviewer checks the custody record for a laptop image. The image moved from the collector to the evidence locker at 11:20, then from **k.tan** to an external examiner the next day. But the locker never released it to k.tan. In fact k.tan had copied it directly, using an account that should not have had access. Because the record exposed the gap, the team re-verified the hash, documented the deviation and removed the unnecessary access. The finding was later accepted by the firm's insurer with that explanation attached.
:::

The exercise asks you to check a custody record automatically for exactly these problems: broken continuity, times going backwards and hashes that no longer match.`,
          keyTerms: [
            { term: "Chain of custody", definition: "The documented, unbroken record of every person or location that held evidence, with times, purposes and hash checks." },
            { term: "Contemporaneous notes", definition: "Case notes written at the time of the actions and observations they describe." },
            { term: "Tamper-evident bag", definition: "A sealable evidence bag that shows visible signs if it has been opened." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Check a custody record for gaps",
            prompt: `Write \`checkCustody(record)\` that returns an **array of problem strings** (empty if the record is clean). \`record\` has \`collectedBy\`, \`acquiredSha256\` and an array \`transfers\`, each with \`at\` (ISO 8601 UTC), \`from\`, \`to\` and \`sha256Verified\`.

Check each transfer \`i\` (0-based), in this order, and push:

- \`"gap:i"\` if \`from\` is not the current holder (the holder starts as \`collectedBy\` and becomes each transfer's \`to\`)
- \`"time:i"\` if \`at\` is earlier than the previous transfer's \`at\` (use \`Date.parse\`)
- \`"hash:i"\` if \`sha256Verified\`, lowercased, differs from \`acquiredSha256\`, lowercased

After a gap, continue checking from that transfer's \`to\`.`,
            starter: `function checkCustody(record) {
  const problems = [];
  record.transfers.forEach((t, i) => {
    if (t.sha256Verified !== record.acquiredSha256) problems.push("hash:" + i);
  });
  return problems;
}

const CLEAN = {
  collectedBy: "r.mensah",
  acquiredSha256: "d5c3f979bb6c0d693be19166e5c0e9c9ba6545dd72c6a83dd3d49b4fa5e39c89",
  transfers: [
    { at: "2026-11-14T11:20:00Z", from: "r.mensah", to: "evidence-locker", sha256Verified: "d5c3f979bb6c0d693be19166e5c0e9c9ba6545dd72c6a83dd3d49b4fa5e39c89" },
    { at: "2026-11-15T09:05:00Z", from: "evidence-locker", to: "k.tan", sha256Verified: "D5C3F979BB6C0D693BE19166E5C0E9C9BA6545DD72C6A83DD3D49B4FA5E39C89" },
  ],
};
`,
            solution: `function checkCustody(record) {
  const problems = [];
  const expected = record.acquiredSha256.toLowerCase();
  let holder = record.collectedBy;
  let previousTime = null;
  record.transfers.forEach((t, i) => {
    if (t.from !== holder) problems.push("gap:" + i);
    const time = Date.parse(t.at);
    if (previousTime !== null && time < previousTime) problems.push("time:" + i);
    if (String(t.sha256Verified).toLowerCase() !== expected) problems.push("hash:" + i);
    holder = t.to;
    previousTime = time;
  });
  return problems;
}

const CLEAN = {
  collectedBy: "r.mensah",
  acquiredSha256: "d5c3f979bb6c0d693be19166e5c0e9c9ba6545dd72c6a83dd3d49b4fa5e39c89",
  transfers: [
    { at: "2026-11-14T11:20:00Z", from: "r.mensah", to: "evidence-locker", sha256Verified: "d5c3f979bb6c0d693be19166e5c0e9c9ba6545dd72c6a83dd3d49b4fa5e39c89" },
    { at: "2026-11-15T09:05:00Z", from: "evidence-locker", to: "k.tan", sha256Verified: "D5C3F979BB6C0D693BE19166E5C0E9C9BA6545DD72C6A83DD3D49B4FA5E39C89" },
  ],
};
`,
            tests: [
              { name: "a clean record has no problems (hash case ignored)", check: "checkCustody(CLEAN).length === 0" },
              { name: "detects a transfer from someone who did not hold the evidence", check: "JSON.stringify(checkCustody({ ...CLEAN, transfers: [CLEAN.transfers[0], { ...CLEAN.transfers[1], from: 'k.tan', to: 'examiner' }] })) === JSON.stringify(['gap:1'])" },
              { name: "detects time going backwards", check: "checkCustody({ ...CLEAN, transfers: [CLEAN.transfers[0], { ...CLEAN.transfers[1], at: '2026-11-14T10:00:00Z' }] }).includes('time:1')" },
              { name: "detects a hash mismatch at a transfer", check: "checkCustody({ ...CLEAN, transfers: [{ ...CLEAN.transfers[0], sha256Verified: 'ffff' }, CLEAN.transfers[1]] }).includes('hash:0')" },
              { name: "reports several problems in order", check: "JSON.stringify(checkCustody({ ...CLEAN, collectedBy: 'someone.else', transfers: [CLEAN.transfers[1], CLEAN.transfers[0]] })) === JSON.stringify(['gap:0', 'gap:1', 'time:1'])" },
              { name: "no transfers means no problems", check: "checkCustody({ ...CLEAN, transfers: [] }).length === 0" },
            ],
            hints: [
              "Keep a variable for the current holder, starting with record.collectedBy, and update it to t.to after each transfer.",
              "Keep the previous transfer's parsed time and compare with Date.parse(t.at).",
              "Lowercase both hashes before comparing.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which case-note entry is written most effectively?",
              options: [
                "\"Checked the logs, looks like the attacker got in early morning, fixed it.\"",
                "\"09:14Z: exported IdP log 08:00-10:00Z; observed success for j.alvarez at 08:53:44Z.\"",
                "\"Morning: did the usual checks on the server and nothing unusual was obviously found.\"",
                "\"Attacker definitely from a criminal group; account was compromised by them for sure.\"",
              ],
              answer: 1,
              feedback: [
                "Vague times and actions make the note impossible to verify or repeat.",
                "Correct: a UTC time, the exact action and a specific observation that others can check.",
                "\"The usual checks\" does not say what was done, and \"nothing obviously found\" is not a precise negative result.",
                "This states an interpretation as certain fact, without the observations that support it.",
              ],
              explain: "Good notes record UTC time, exact actions, specific observations and clearly labelled interpretations.",
            },
            {
              type: "scenario",
              scenario: "Reviewing a custody record, you see: collected by r.mensah at 10:02Z; transferred r.mensah to locker at 11:20Z; transferred k.tan to external examiner at 09:30Z the next day. There is no entry releasing the item from the locker.",
              prompt: "What is the right response?",
              options: [
                "Add a backdated locker-to-k.tan entry so the chain looks continuous before anyone reviews it",
                "Ignore it, since the examiner's hash matched and gaps only matter in court proceedings",
                "Investigate how k.tan obtained the item, re-verify the hash and document the deviation openly",
                "Destroy the examiner's copy and start the whole collection again from the original systems",
              ],
              answer: 2,
              feedback: [
                "Backdating fabricates a record. If discovered, it destroys the credibility of all your evidence.",
                "A matching hash helps, but the gap is still an unexplained access that must be documented.",
                "Correct: explain the gap honestly, verify integrity and fix the process that allowed it.",
                "Re-collection may be impossible and is unnecessary if integrity can be verified and the gap explained.",
              ],
              explain: "Gaps are handled by investigation, re-verification and honest documentation, never by altering past records.",
            },
          ],
          takeaways: [
            "A custody record shows every holder, time, purpose and hash check, with no gaps.",
            "Contemporaneous notes record UTC time, exact actions, observations and labelled interpretations, and are never silently edited.",
            "Label, seal and store evidence securely, keep it only as long as needed, and document its destruction or return.",
          ],
          resources: [
            { title: "Chain of custody (Wikipedia)", url: "https://en.wikipedia.org/wiki/Chain_of_custody", note: "General overview of chain of custody across disciplines" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "order",
            prompt: "Put the phases of the forensic process described in NIST SP 800-86 in order.",
            items: ["Collection", "Examination", "Analysis", "Reporting"],
            explain: "SP 800-86 describes collection (acquiring data with integrity), examination (extracting what is relevant), analysis (drawing conclusions) and reporting (presenting findings and limitations).",
          },
          {
            type: "debug",
            prompt: "This function should check a working copy against the digest recorded at acquisition. Which line makes the check useless?",
            language: "python",
            code: `import hashlib

def verify_copy(recorded_sha256, copy_bytes):
    actual = hashlib.sha256(copy_bytes).hexdigest()
    expected = actual
    return actual == expected`,
            answerLine: 5,
            fix: `    expected = recorded_sha256.strip().lower()`,
            explain: "Line 5 compares the copy's digest with itself, so the function always returns True. The expected value must come from the register, normalised for case and whitespace.",
          },
          {
            type: "fill",
            prompt: "The hash function this course recommends as the integrity reference for evidence is ____.",
            accept: ["SHA-256", "sha256", "SHA256", "sha-256", "SHA 256"],
            explain: "SHA-256 is widely supported and not known to be vulnerable to practical collision attacks, unlike MD5 and SHA-1.",
          },
          {
            type: "scenario",
            scenario: "Ransomware is actively encrypting a shared drive from one infected workstation. Every minute more files are lost. Memory on the workstation may contain useful evidence.",
            prompt: "What is the most defensible first action?",
            options: [
              "Leave everything running and capture a full memory image first, whatever the time it takes",
              "Isolate the workstation from the network at once, then decide on memory capture while it stays on",
              "Run a full antivirus scan on the workstation to identify the malware before doing anything else",
              "Reinstall the operating system on the workstation immediately so encryption cannot continue",
            ],
            answer: 1,
            feedback: [
              "Order of volatility matters, but not more than stopping active destruction of business data.",
              "Correct: network isolation stops the damage to the shared drive while preserving the machine's memory for collection.",
              "A full scan takes time and changes the system, while files keep being encrypted.",
              "Reinstalling destroys all evidence and may not stop other infected machines.",
            ],
            explain: "Balance evidence and harm: isolation stops the spread while keeping volatile evidence available.",
          },
          {
            type: "multi",
            prompt: "Which details belong in each transfer entry of a chain-of-custody record? Select all that apply.",
            options: [
              "Date and time in UTC",
              "Who released the item and who received it",
              "The purpose of the transfer",
              "The hash verified at the transfer",
              "The analyst's opinion of the attacker's motive",
              "A pasted copy of the evidence file's contents",
            ],
            answers: [0, 1, 2, 3],
            feedback: [
              "Correct: time is essential for continuity.",
              "Correct: both parties must be identified.",
              "Correct: purpose explains why the evidence moved.",
              "Correct: verifying the hash at each transfer shows integrity was maintained.",
              "Opinions about motive belong in analysis notes, clearly labelled, not in custody entries.",
              "The custody record describes and tracks the item; copying evidence into it spreads sensitive data and adds nothing that the hash does not already prove.",
            ],
            explain: "Custody entries record facts about handling: when, who, why and integrity checks. They identify the evidence; they do not contain it.",
          },
          {
            type: "single",
            prompt: "Why do examiners analyse a verified working copy rather than the original evidence?",
            options: [
              "Because analysis tools cannot read original media directly under any circumstances",
              "Because the original stays unchanged, so it can be re-verified and re-examined later",
              "Because working copies are smaller, as copying removes deleted and unallocated data",
              "Because the law in every country forbids examining original evidence directly at all",
            ],
            answer: 1,
            feedback: [
              "Tools can read originals; the issue is protecting them from accidental change.",
              "Correct: preserving the original lets anyone repeat and check the analysis.",
              "A forensic copy is bit-for-bit and includes unallocated space; it is not smaller.",
              "Rules differ by jurisdiction; this is sound practice rather than a universal legal rule.",
            ],
            explain: "Working on verified copies protects the original from accidental change and keeps the analysis repeatable.",
          },
        ],
      },
    },
    {
      id: "analysis",
      title: "Analysis",
      summary: "Turning collected evidence into an account of what happened: building a UTC timeline, reading host artefacts conceptually, and correlating network, identity and cloud records.",
      lessons: [
        {
          id: "timeline-analysis",
          title: "Building a timeline",
          objectives: [
            "Normalise timestamps from different formats and time zones to UTC",
            "Correct for known clock skew before merging sources",
            "Merge several sources into one sorted timeline and use it to test hypotheses",
          ],
          body: `A **timeline** is the backbone of most investigations. It turns thousands of scattered records into one ordered story: the first failed logins, the successful one, the export, the download, the new key, the alert, the containment. It also exposes what you do not know, as gaps between events.

## Why normalisation comes first

Different systems record time differently:

| Source | Example timestamp | Notes |
|---|---|---|
| Identity provider | \`2026-11-14T08:53:44Z\` | ISO 8601, UTC (the \`Z\`) |
| Web server (Common Log Format) | \`14/Nov/2026:09:55:30 +0100\` | Local time with an explicit offset |
| Cloud audit log | \`2026-11-14T08:55:33Z\` | Usually UTC |
| Endpoint agent | \`2026-11-14T03:54:10-05:00\` | ISO 8601 with an offset |
| Application debug log | \`2026-11-14 08:56:00\` | No time zone at all |

If you compare the clock times as written, the web server's 09:55 appears an hour after the cloud's 08:55, although it happened three seconds *before* it. Sorting the raw text is no better: the web entry starts with \`14/\`, so it sorts ahead of every ISO timestamp, even the login that preceded it. Every timestamp must be converted to a single reference before merging. **UTC** is the standard choice: it has no daylight saving changes and is what most security tools use.

Converting needs the offset. A timestamp without one, such as the application log above, is ambiguous: was it UTC, the server's local time, or the developer's laptop time? Do not guess silently. Find out from configuration or documentation, record the assumption, or set the record aside. Daylight saving makes this worse, because local times near a clock change can be ambiguous or even non-existent.

\`\`\`python
from datetime import datetime, timezone

clf = datetime.strptime("14/Nov/2026:09:55:30 +0100", "%d/%b/%Y:%H:%M:%S %z")
print(clf.astimezone(timezone.utc).isoformat())   # 2026-11-14T08:55:30+00:00
\`\`\`

## Clock skew

Even with a correct time zone, a system's clock may be wrong. **Clock skew** is the difference between a system's clock and an accurate reference. RFC 3227 advises recording the system clock's offset when you collect evidence; NTP synchronisation keeps skew small in the first place. If you measured that the web server's clock ran two seconds fast, subtract two seconds from its events. Skew of a few seconds rarely changes conclusions about minutes-long activity, but it can reverse the apparent order of closely spaced events, such as "request" and "storage read".

:::warning Misconception: "All our logs are in UTC, so we can just sort them"
Assumptions about time zones are a classic source of wrong conclusions. One application writes local time, a vendor appliance defaults to its factory time zone, and a cloud export uses UTC while the console displays local time. Check each source's format and offset explicitly, record it in your notes, and verify with an anchor event that appears in two sources, such as a login recorded by both the identity provider and the web server.
:::

## Merging and testing hypotheses

Once every event has a UTC time, merge them into one table with the source, the time and a short description, and sort by time. Keep a reference to the original record so anyone can check your work. Then use the timeline actively:

- **Anchor events** that appear in two sources let you confirm alignment.
- **Gaps** show where you lack evidence. "No events between 09:03 and 09:31" may mean nothing happened, or that a log is missing.
- **Hypotheses** can be tested. "The attacker could only have exported data after logging in" is checked by confirming the export follows the login.

:::example Illustrative: a reversed order corrected at a fictional publisher
At Inkwell Press, a fictional publisher, a first draft of the timeline showed a storage download at 08:55:33 *before* the web request that generated it at 09:55:30. The analyst checked the web log format: local time with a \`+0100\` offset. After conversion the request became 08:55:30 UTC, three seconds before the download, and the story made sense. The analyst recorded the offset, the conversion and the anchor event used to confirm it.
:::

Timelines grow quickly. Keep a "key events" version for reports and briefings, and the full merged version as a working document.`,
          keyTerms: [
            { term: "UTC", definition: "Coordinated Universal Time, the single reference time zone used to merge evidence; it has no daylight saving changes." },
            { term: "Anchor event", definition: "An event recorded by two or more sources, used to confirm that their timestamps line up." },
            { term: "Clock skew", definition: "The difference between a system's clock and an accurate reference time." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Normalise and merge a timeline",
            prompt: `Write two functions.

\`to_utc(ts)\` converts a timestamp string to a timezone-aware \`datetime\` in UTC. It must accept ISO 8601 with \`Z\` or an offset (such as \`2026-11-14T03:54:10-05:00\`) and Common Log Format with an offset (\`14/Nov/2026:09:55:30 +0100\`, format \`"%d/%b/%Y:%H:%M:%S %z"\`). It returns \`None\` for unparseable strings **and for timestamps without any offset**, because those are ambiguous.

\`build_timeline(entries, skew=None)\` takes \`(source, timestamp, description)\` tuples and returns a list of \`(utc_string, source, description)\` tuples sorted by time, then by source name. \`utc_string\` uses the format \`"%Y-%m-%dT%H:%M:%SZ"\`. \`skew\` maps a source name to the number of seconds its clock was **fast**; subtract it. Skip entries whose timestamp \`to_utc\` rejects.`,
            starter: `from datetime import datetime, timezone, timedelta

ENTRIES = [
    ("cloud", "2026-11-14T08:55:33Z", "GetObject customers export from 203.0.113.46"),
    ("web", "14/Nov/2026:09:55:30 +0100", "GET /customers/export by j.alvarez"),
    ("auth", "2026-11-14T08:53:44Z", "SUCCESS j.alvarez from 203.0.113.46"),
    ("edr", "2026-11-14T03:54:10-05:00", "heartbeat from support-web-01"),
    ("app", "2026-11-14 08:56:00", "export job finished (no time zone recorded)"),
    ("web", "14/Nov/2026:09:54:10 +0100", "GET /dashboard by j.alvarez"),
]


def to_utc(ts):
    # Ignores offsets entirely: treats every time as if it were already UTC.
    try:
        dt = datetime.fromisoformat(ts.strip().replace("Z", ""))
    except ValueError:
        return None
    return dt.replace(tzinfo=timezone.utc)


def build_timeline(entries, skew=None):
    rows = []
    for source, ts, what in entries:
        dt = to_utc(ts)
        if dt is not None:
            rows.append((dt.strftime("%Y-%m-%dT%H:%M:%SZ"), source, what))
    return sorted(rows)
`,
            solution: `from datetime import datetime, timezone, timedelta

ENTRIES = [
    ("cloud", "2026-11-14T08:55:33Z", "GetObject customers export from 203.0.113.46"),
    ("web", "14/Nov/2026:09:55:30 +0100", "GET /customers/export by j.alvarez"),
    ("auth", "2026-11-14T08:53:44Z", "SUCCESS j.alvarez from 203.0.113.46"),
    ("edr", "2026-11-14T03:54:10-05:00", "heartbeat from support-web-01"),
    ("app", "2026-11-14 08:56:00", "export job finished (no time zone recorded)"),
    ("web", "14/Nov/2026:09:54:10 +0100", "GET /dashboard by j.alvarez"),
]


def to_utc(ts):
    ts = ts.strip()
    try:
        if "/" in ts:
            dt = datetime.strptime(ts, "%d/%b/%Y:%H:%M:%S %z")
        else:
            if ts.endswith("Z"):
                ts = ts[:-1] + "+00:00"
            dt = datetime.fromisoformat(ts)
    except ValueError:
        return None
    if dt.tzinfo is None:
        return None  # ambiguous: no offset recorded
    return dt.astimezone(timezone.utc)


def build_timeline(entries, skew=None):
    skew = skew or {}
    rows = []
    for source, ts, what in entries:
        dt = to_utc(ts)
        if dt is None:
            continue
        dt = dt - timedelta(seconds=skew.get(source, 0))
        rows.append((dt, source, what))
    rows.sort(key=lambda row: (row[0], row[1]))
    return [(dt.strftime("%Y-%m-%dT%H:%M:%SZ"), source, what) for dt, source, what in rows]
`,
            tests: [
              { name: "converts Common Log Format with +0100 to UTC", check: "to_utc('14/Nov/2026:09:55:30 +0100') == datetime(2026, 11, 14, 8, 55, 30, tzinfo=timezone.utc)" },
              { name: "converts a negative ISO offset to UTC", check: "to_utc('2026-11-14T03:54:10-05:00') == datetime(2026, 11, 14, 8, 54, 10, tzinfo=timezone.utc)" },
              { name: "rejects a timestamp with no offset", check: "to_utc('2026-11-14 08:56:00') is None" },
              { name: "merges sources in true time order and skips the ambiguous entry", check: "[r[1] for r in build_timeline(ENTRIES)] == ['auth', 'edr', 'web', 'web', 'cloud']" },
              { name: "web request is placed three seconds before the storage read", check: "build_timeline(ENTRIES)[3] == ('2026-11-14T08:55:30Z', 'web', 'GET /customers/export by j.alvarez')" },
              { name: "subtracts known skew for a fast clock", check: "build_timeline(ENTRIES, {'web': 2})[1] == ('2026-11-14T08:54:08Z', 'web', 'GET /dashboard by j.alvarez')" },
            ],
            hints: [
              "Common Log Format contains '/', ISO 8601 does not: use that to choose the parser.",
              "Replace a trailing 'Z' with '+00:00' before fromisoformat, then reject results whose tzinfo is None.",
              "Sort on (datetime, source) before formatting, and subtract timedelta(seconds=skew) for fast clocks.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "An application log records `2026-03-29 01:30:00` with no time zone. The server is in a region whose clocks move forward one hour at 01:00 UTC on that date.",
              prompt: "How should the analyst treat this timestamp?",
              options: [
                "Assume UTC, because most servers are configured that way, and include it without comment",
                "Assume local time and convert it, since most applications use the server's local clock",
                "Establish the zone from configuration, record the assumption, or keep it out of the merge",
                "Delete the entry from the evidence because ambiguous records cannot be used at all",
              ],
              answer: 2,
              feedback: [
                "Silent assumptions are how timelines go wrong; at least verify and record it.",
                "Near a daylight saving change, local times can be ambiguous or not exist; you need evidence, not a default.",
                "Correct: find the real zone, document assumptions, or keep the event separate until it can be placed.",
                "Never delete evidence. Ambiguous records are kept and annotated, even if not merged.",
              ],
              explain: "Timestamps without an offset are ambiguous. Resolve them from evidence or record the assumption explicitly.",
            },
            {
              type: "single",
              prompt: "When you collected a server's logs, its clock was 4 seconds fast compared with the reference. How do you correct its events?",
              options: [
                "Add 4 seconds to each event so it matches the reference",
                "Subtract 4 seconds from each of the server's events",
                "Ignore it, since 4 seconds can never matter in practice",
                "Round all events from every source to the nearest minute",
              ],
              answer: 1,
              feedback: [
                "A fast clock shows a later time than the true one, so adding makes it worse.",
                "Correct: a fast clock's timestamps are later than the truth, so subtract the measured offset.",
                "A few seconds can reverse the order of closely spaced events, such as a request and the storage read it caused.",
                "Rounding discards precision and can hide or create false orderings.",
              ],
              explain: "Measure skew at collection, record it, and subtract a fast offset (or add a slow one) before merging.",
            },
          ],
          takeaways: [
            "Convert every timestamp to UTC using its recorded offset before merging; never sort mixed formats as text.",
            "Record each source's format, offset and measured clock skew, and verify alignment with anchor events.",
            "Use the timeline to test hypotheses and expose gaps, keeping references to the original records.",
          ],
        },
        {
          id: "host-artifacts",
          title: "Host artefacts: what endpoints remember",
          objectives: [
            "Describe the main categories of host artefacts and the questions each answers",
            "Explain why persistence locations and parent-child process relationships matter",
            "Interpret file system timestamps with appropriate caution",
          ],
          body: `Laptops and servers record a great deal about what happened on them, much of it as a side effect of normal operation. These records are **host artefacts**. This lesson explains what kinds of artefacts exist, what questions they answer and where common ones are found, so you can work with specialists and tools. Detailed tool use depends on the operating system and is best learned in a lab on machines you own.

## Processes and execution

A **process** is a running program. Investigators look at:

- **What is running** and from where. A system utility running from a user's downloads folder deserves attention.
- **Parent-child relationships.** Every process is started by another. A word processor starting a command shell, or a web server process starting a scripting interpreter, is unusual and often a sign that a document or a web request led to code execution.
- **Command lines and start times,** which show what a process was told to do and when.

Knowing what *normal* looks like is half the work. Reference material such as the SANS "Hunt Evil" poster describes the expected processes, parents and locations on Windows systems, so that departures stand out. Live process data is volatile, which is why it sits high in the order of volatility.

## Persistence

Attackers who gain access often want to keep it after a reboot or a password change. **Persistence** mechanisms are the places a system automatically starts something or grants access. Common categories across operating systems:

- **Services and daemons** set to start at boot.
- **Scheduled tasks and cron jobs** that run on a timer.
- **Start-up and login items** that run when a user signs in.
- **New or modified accounts,** including added SSH authorised keys and new administrator group members.
- **Application-level footholds,** such as a mailbox forwarding rule, an OAuth app grant or an integration API key.

Defenders review these locations against a known-good baseline. Anything created during the incident window, by an unexpected account, or pointing to an unusual location becomes a lead.

## File system timestamps

Many file systems record several times per file, often summarised as **MACB**: **M**odified (content changed), **A**ccessed (read), **C**hanged (metadata such as permissions changed, on many Unix-like systems) and **B**orn (created). They are valuable for timelines, but treat them with caution:

- Their exact meaning differs between file systems and operating systems.
- Access times are often disabled or updated lazily for performance, so a missing update proves little.
- Copying, extracting from an archive or restoring a backup can set times to the moment of copying rather than the original.
- Timestamps are metadata, and privileged users or software can change them. Corroborate important times with other sources, such as logs on another system.

:::warning Misconception: "The file's creation date tells us exactly when the attacker put it there"
A creation time records when *this copy* of the file appeared on *this file system*, according to *this machine's clock*. If the file was extracted from an archive, copied from another drive or restored from backup, or if the clock was wrong, the time may mislead. Treat a single timestamp as a lead, and look for corroboration such as a matching download in proxy logs or a process start in endpoint telemetry.
:::

## User activity

Operating systems and applications also keep records of user activity: recently opened files, shell command history, browser history and downloads, and application-specific logs. These help answer "what did this account do on this machine?" They are also among the most personal data you will handle, so collect only what the investigation needs and restrict access, as discussed in module 1.

## Where to look: common examples

| Category | Windows | Linux |
|---|---|---|
| **Execution** | Security event 4688, if process-creation auditing is enabled; Prefetch files in \`C:\\Windows\\Prefetch\` (usually absent on Windows Server) | \`execve\` records, if \`auditd\` rules collect them |
| **Persistence** | Registry \`Run\` keys; Task Scheduler; services | systemd units; \`/etc/cron.d\` and user crontabs; \`~/.ssh/authorized_keys\` |
| **User activity** | Browser history database | Browser history database; \`~/.bash_history\` |

A missing record proves little: auditing may have been off, and users can clear or edit their own shell history.

Records like these are what you actually read (synthetic data, times in UTC):

\`\`\`text
PROCESSES
start     pid   ppid  user      command
06:00:03   812     1  root      nginx: master process
06:00:03   815   812  www-data  nginx: worker process
14:02:10  4471   815  www-data  sh

SCHEDULED TASKS
created   user      schedule      command
01 Mar    root      30 1 * * *    /usr/local/bin/backup.sh
14:05:02  www-data  */10 * * * *  /tmp/sync.sh
\`\`\`

Follow the parent column (\`ppid\`): the shell with process ID 4471 was started by 815, a web server worker. The backup task is old and matches the baseline. The second task is new, belongs to the web server's account and runs from a temporary directory.

:::example Illustrative: a persistence finding at a fictional marketing agency
The records above come from Bluefinch Media, a fictional agency that isolates a web server after suspicious outbound traffic. The endpoint telemetry shows the web server process starting a shell at 14:02 UTC. Reviewing persistence locations against the build baseline, the responder finds a new scheduled task created at 14:05 UTC that runs a script from a temporary directory every ten minutes. The file system shows the script was born at 14:04 UTC. Three sources agree on the sequence: shell, script, scheduled task. The web log should now be checked for the request that started it. The responder records the task's details, preserves the script with its hash and adds all three findings to the timeline before any cleanup.
:::

Host artefacts rarely answer questions alone. Their power comes from being merged into the timeline with network, identity and cloud evidence, which is the subject of the next lesson.`,
          keyTerms: [
            { term: "Host artefact", definition: "A record left on an endpoint by normal operation, such as process data, persistence entries, file timestamps or user activity records." },
            { term: "Persistence", definition: "A mechanism that lets an attacker keep access across reboots or credential changes." },
            { term: "Parent-child process relationship", definition: "The link between a process and the process that started it, used to spot unusual execution chains." },
          ],
          exercise: {
            type: "classify",
            title: "Lead or expected? Read host records against a baseline",
            prompt: "Suspicious outbound traffic from a fictional application server began at 14:10 UTC. Its baseline: systemd starts the web app as user app; the deploy user releases into /srv/app between 09:00 and 10:00; root's cron runs the backup at 01:30 and log rotation at midnight; ops-admin is the only administrator. No changes were planned after 10:00. Sort each record (all from the same day, times in UTC).",
            categories: ["Lead: follow up", "Expected against the baseline"],
            items: [
              { text: "13:58:41 process: parent=python3 (the web app), user=app, command=sh", category: "Lead: follow up" },
              { text: "01:30:00 process: parent=cron, user=root, command=/usr/local/bin/backup.sh", category: "Expected against the baseline" },
              { text: "14:01:07 account: user svc-helper added to the administrators group", category: "Lead: follow up" },
              { text: "09:20:44 file: /srv/app/release.txt modified, owner=deploy", category: "Expected against the baseline" },
              { text: "14:03:30 service: new start-up service created, runs /var/tmp/sync", category: "Lead: follow up" },
              { text: "00:00:00 process: parent=cron, user=root, command=/usr/sbin/logrotate", category: "Expected against the baseline" },
              { text: "14:06:18 file: ops-admin's authorized_keys modified, one SSH key added", category: "Lead: follow up" },
              { text: "06:00:03 process: parent=systemd, user=app, command=python3 /srv/app/main.py", category: "Expected against the baseline" },
            ],
            explain:
              "The leads are a web app starting a shell, a new administrator, a new start-up service running from a temporary directory and an added SSH key: possible code execution followed by persistence, all outside the planned change window. A lead is not proof, so corroborate each one with other sources. The remaining records match the baseline in parent, user, location and time.",
          },
          check: [
            {
              type: "single",
              prompt: "Endpoint telemetry shows a spreadsheet application starting a command shell, which then starts a scripting interpreter. Why is this significant?",
              options: [
                "Spreadsheet programs are not permitted to start any processes at all",
                "It may show that content in a file led to code execution on the machine",
                "Command shells are malicious software and must be deleted wherever found",
                "It proves that a named external threat group is active on the network",
              ],
              answer: 1,
              feedback: [
                "Applications can start processes legitimately; the concern is this particular unusual chain.",
                "Correct: an office application spawning a shell is a classic sign that a document triggered code execution.",
                "Shells are normal system tools; context, not presence, makes them suspicious.",
                "Process chains do not attribute activity to any group.",
              ],
              explain: "Unusual parent-child chains are strong leads that something caused unexpected code execution.",
            },
            {
              type: "scenario",
              scenario: "A suspicious script on a server shows a creation time of 2026-11-02, two weeks before the first known malicious activity. The server's backups were restored on 2026-11-02 after a disk failure.",
              prompt: "What is the most reasonable interpretation?",
              options: [
                "The attacker was definitely present two weeks earlier than previously thought",
                "The timestamp may reflect the restore; corroborate with other evidence before concluding",
                "File timestamps are always unreliable, so this one should be removed from the timeline",
                "The restore must have introduced the script, so the backup is the source of compromise",
              ],
              answer: 1,
              feedback: [
                "A restore can set creation times to the restore date, so this conclusion is not supported yet.",
                "Correct: the restore offers an alternative explanation. Check backups, logs and other sources before deciding.",
                "Timestamps are useful leads; keep them in the timeline with an annotation rather than discarding them.",
                "That is possible but unproven; examining the backup contents would test it.",
              ],
              explain: "Treat file timestamps as leads with known caveats, and corroborate before drawing conclusions.",
            },
          ],
          takeaways: [
            "Host artefacts cover execution, persistence, file system metadata and user activity.",
            "Compare processes and persistence locations against a known-good baseline; unusual parent-child chains are strong leads.",
            "MACB timestamps vary by file system and can be changed by copying, restoring or privileged software: corroborate them.",
          ],
          resources: [
            { title: "SANS Hunt Evil poster", url: "https://www.sans.org/posters/hunt-evil/", note: "Reference for normal Windows processes, their parents and locations" },
            { title: "NIST SP 800-86", url: "https://csrc.nist.gov/pubs/sp/800/86/final", note: "Covers data sources including operating system and application data" },
          ],
        },
        {
          id: "network-cloud-evidence",
          title: "Network, identity and cloud evidence",
          objectives: [
            "Explain what flow, DNS, proxy and email header evidence can and cannot show",
            "Distinguish cloud control-plane audit logs from data-access logs",
            "Correlate web requests with cloud audit events by address and time",
          ],
          body: `Many incidents today leave little trace on any single laptop. The attacker signs in with stolen credentials, uses a web application, and reads data from cloud storage. The evidence lives in network records, identity provider logs and cloud audit logs. This lesson covers what each source shows and how to link them.

## Network evidence

- **Flow logs** record metadata about connections: source and destination addresses and ports, protocol, start time, duration, bytes and packets. They do not contain content. They are excellent for answering "did this server send 2 GB to an outside address last night?" and useless for "what was in it?".
- **DNS logs** show which names internal systems looked up. A lookup of a newly registered or lookalike domain, such as \`examp1e-billing.example\`, can reveal phishing clicks or command-and-control traffic even when the connection itself was encrypted.
- **Proxy logs** show which URLs users and servers requested through the web proxy, with user identities if the proxy authenticates them.
- **Full packet capture** contains content but is expensive to store and is often encrypted. Many organisations capture it only selectively.

## Email headers

When investigating phishing, the message headers record the path the email took. Each mail server adds a \`Received:\` line at the **top**, so you read them from the bottom up. Only the lines added by servers you control are trustworthy; anything below them was supplied by the sender and can be forged. The \`Authentication-Results:\` header added by your own mail server summarises SPF, DKIM and DMARC checks, which tell you whether the sending domain authorised the message.

A synthetic example, where your organisation runs \`example.com\`:

\`\`\`text
Received: from mx.example.com (10.0.0.5) by mailstore.example.com; Sat, 14 Nov 2026 09:12:08 +0000
Received: from mail.bank.example (203.0.113.80) by mx.example.com; Sat, 14 Nov 2026 09:12:06 +0000
Received: from hq.bank.example (192.0.2.55) by mail.bank.example; Sat, 14 Nov 2026 09:11:58 +0000
\`\`\`

Your servers added the top two lines. The second shows that the message reached you from 203.0.113.80; the name beside that address is only what the sending machine claimed. Trust ends there: the lowest line came with the message and may be invented.

## Identity and cloud evidence

The **identity provider** (IdP) log is often the most important source in a cloud-first organisation: sign-ins, MFA prompts and results, token issuance, password resets and new device registrations.

Cloud platforms record two broad kinds of activity:

- **Control-plane (management) audit logs** record changes to configuration and identity: creating a user, attaching a policy, creating an access key, changing a bucket policy. These are usually on by default.
- **Data-plane (data access) logs** record reading and writing data, such as downloading an object from storage or querying a database. On many services these must be enabled explicitly and may incur cost.

:::warning Misconception: "The cloud provider logs everything, so we'll have the evidence"
Cloud providers log a lot, but not everything by default, and not forever. Data-access logging is often off until someone enables it, and default retention periods may be shorter than your investigations need. Under the shared responsibility model, configuring and keeping the logs you need is usually the customer's job. Check this before an incident, not during one.
:::

## Correlating sources

Each source has its own identifiers. Correlation means finding a field that links them:

- **IP address and time:** the web request from 203.0.113.46 at 08:55:30 and the storage read from 203.0.113.46 at 08:55:33.
- **Session or request IDs:** if the application logs a request ID and passes it to downstream services, correlation becomes exact.
- **User or key identifiers:** the API key \`int-key-7731\` in the web log and the same key's creation in the application's audit trail.

Address-and-time matching is weaker than a shared ID. Several users can share an address behind a corporate gateway, and short gaps can line up by coincidence. Use a tight time window, prefer the closest preceding request, and say in your notes which method you used.

:::example Illustrative: linking a download to a session at a fictional retailer
At Fernhill Outdoor Supply, a fictional retailer whose incident you will investigate in the capstone, the cloud audit log shows a storage object being read from 203.0.113.46. Matching on address within 30 seconds finds one preceding web request from the same address: \`GET /customers/export\`, in session \`s-91c4\`, belonging to the support account j.alvarez. The session ties the download to the compromised login about two minutes earlier. A second storage read, from the same address two hours later, has no matching web request at all; it turns out to be a reuse of a previously issued download link, which the containment plan must address.
:::

The exercise asks you to implement this matching: for each audit event, find the closest web request from the same address within a time window.`,
          keyTerms: [
            { term: "Flow log", definition: "A record of network connection metadata such as addresses, ports, times and byte counts, without content." },
            { term: "Control-plane audit log", definition: "A cloud log of management actions such as creating users, keys and policies." },
            { term: "Data-access log", definition: "A log of reads and writes to data, such as storage object downloads; often must be enabled explicitly." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Correlate cloud audit events with web sessions",
            prompt: `\`WEB\` lists web requests (\`ip\`, \`at\`, \`path\`, \`session\`) and \`AUDIT\` lists cloud audit events (\`id\`, \`ip\`, \`at\`). Write \`correlate(web, audit, maxGapSeconds)\`.

For each audit event, find web requests from the **same IP** that happened **at or before** the audit event and no more than \`maxGapSeconds\` earlier. If there are any, choose the **closest** one and output \`{ auditId, session, gapSeconds }\`. Skip audit events with no match. Return results in the order of \`audit\`. Use \`Date.parse\` for times.`,
            starter: `const WEB = [
  { ip: "203.0.113.46", at: "2026-11-14T08:54:10Z", path: "/dashboard", session: "s-91c4" },
  { ip: "203.0.113.46", at: "2026-11-14T08:55:30Z", path: "/customers/export", session: "s-91c4" },
  { ip: "192.0.2.10", at: "2026-11-14T09:12:00Z", path: "/customers/export", session: "s-22b0" },
  { ip: "203.0.113.46", at: "2026-11-14T09:02:47Z", path: "/admin/integrations", session: "s-91c4" },
];

const AUDIT = [
  { id: "A-1", ip: "203.0.113.46", at: "2026-11-14T08:55:33Z" },
  { id: "A-2", ip: "192.0.2.10", at: "2026-11-14T09:12:04Z" },
  { id: "A-3", ip: "203.0.113.46", at: "2026-11-14T11:02:15Z" },
  { id: "A-4", ip: "198.51.100.5", at: "2026-11-14T09:00:00Z" },
];

function correlate(web, audit, maxGapSeconds) {
  // Matches on IP only, ignoring time: links events hours apart.
  const out = [];
  for (const a of audit) {
    const w = web.find((r) => r.ip === a.ip);
    if (w) out.push({ auditId: a.id, session: w.session, gapSeconds: 0 });
  }
  return out;
}
`,
            solution: `const WEB = [
  { ip: "203.0.113.46", at: "2026-11-14T08:54:10Z", path: "/dashboard", session: "s-91c4" },
  { ip: "203.0.113.46", at: "2026-11-14T08:55:30Z", path: "/customers/export", session: "s-91c4" },
  { ip: "192.0.2.10", at: "2026-11-14T09:12:00Z", path: "/customers/export", session: "s-22b0" },
  { ip: "203.0.113.46", at: "2026-11-14T09:02:47Z", path: "/admin/integrations", session: "s-91c4" },
];

const AUDIT = [
  { id: "A-1", ip: "203.0.113.46", at: "2026-11-14T08:55:33Z" },
  { id: "A-2", ip: "192.0.2.10", at: "2026-11-14T09:12:04Z" },
  { id: "A-3", ip: "203.0.113.46", at: "2026-11-14T11:02:15Z" },
  { id: "A-4", ip: "198.51.100.5", at: "2026-11-14T09:00:00Z" },
];

function correlate(web, audit, maxGapSeconds) {
  const out = [];
  for (const a of audit) {
    const auditTime = Date.parse(a.at);
    let best = null;
    for (const w of web) {
      if (w.ip !== a.ip) continue;
      const gap = (auditTime - Date.parse(w.at)) / 1000;
      if (gap < 0 || gap > maxGapSeconds) continue;
      if (best === null || gap < best.gapSeconds) best = { session: w.session, gapSeconds: gap };
    }
    if (best) out.push({ auditId: a.id, session: best.session, gapSeconds: best.gapSeconds });
  }
  return out;
}
`,
            tests: [
              { name: "links the export download to the web session 3 seconds earlier", check: "JSON.stringify(correlate(WEB, AUDIT, 30)[0]) === JSON.stringify({ auditId: 'A-1', session: 's-91c4', gapSeconds: 3 })" },
              { name: "matches the legitimate export to its own session", check: "correlate(WEB, AUDIT, 30).some((r) => r.auditId === 'A-2' && r.session === 's-22b0' && r.gapSeconds === 4)" },
              { name: "does not link an event hours after the last web request", check: "!correlate(WEB, AUDIT, 30).some((r) => r.auditId === 'A-3')" },
              { name: "skips events from an address with no web requests", check: "correlate(WEB, AUDIT, 30).length === 2" },
              { name: "a web request after the audit event is never a match", check: "correlate([{ ip: '192.0.2.1', at: '2026-11-14T10:00:05Z', session: 'late' }], [{ id: 'X', ip: '192.0.2.1', at: '2026-11-14T10:00:00Z' }], 30).length === 0" },
            ],
            hints: [
              "Convert both times with Date.parse and compute the gap in seconds as (audit - web) / 1000.",
              "Skip candidates with a negative gap or a gap larger than maxGapSeconds.",
              "Keep the candidate with the smallest gap.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "During an investigation into a suspected download of customer files from cloud storage, the team finds the control-plane audit log but no record of any object reads. Data-access logging for the bucket was never enabled.",
              prompt: "What should the team conclude and record?",
              options: [
                "No objects were read, because the audit log would contain the reads if they had happened",
                "Reads cannot be confirmed or excluded from cloud logs; seek other sources and fix the gap",
                "The attacker must have deleted the read records, which proves a sophisticated actor",
                "The provider is responsible for the missing logs and should be asked to restore them",
              ],
              answer: 1,
              feedback: [
                "Absence of evidence here reflects missing logging, not absence of activity.",
                "Correct: record the gap honestly, look for other evidence such as web or flow logs, and enable data-access logging.",
                "There is no evidence of deletion; the logging was simply never switched on.",
                "Under shared responsibility, enabling data-access logging is usually the customer's job.",
              ],
              explain: "Know which cloud logs are on by default. Missing data-access logs mean you cannot rule reads in or out from that source.",
            },
            {
              type: "single",
              prompt: "When reading the Received headers of a suspicious email, which lines can you trust most?",
              options: [
                "The lowest lines, because they are closest to the original sender",
                "The lines added by mail servers that your own organisation controls",
                "Every Received line equally, since mail servers sign each one",
                "The From and Subject lines, because they are shown to the user",
              ],
              answer: 1,
              feedback: [
                "The lowest lines come from the sender's side and can be forged.",
                "Correct: lines added by your own servers record what they actually observed; earlier lines may be fabricated.",
                "Received lines are not signed; DKIM signs selected headers and the body, not the delivery path.",
                "From and Subject are supplied by the sender and are trivially forged; they are not part of the delivery path.",
              ],
              explain: "Read Received headers bottom-up, but trust only those added by servers you control.",
            },
          ],
          takeaways: [
            "Flow logs show connection metadata, DNS and proxy logs show destinations, and email headers show delivery paths you can partly trust.",
            "Cloud control-plane logs record management actions; data-access logs often need enabling and retention planning in advance.",
            "Correlate by shared IDs where possible; address-and-time matching is weaker and must be documented.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "code",
            prompt: "Complete the line so that the parsed timestamp is converted to UTC.",
            language: "python",
            code: `from datetime import datetime, timezone
dt = datetime.strptime("14/Nov/2026:09:55:30 +0100", "%d/%b/%Y:%H:%M:%S %z")
utc = dt.astimezone(timezone.____)`,
            accept: ["utc"],
            explain: "astimezone(timezone.utc) converts an aware datetime to UTC, here giving 08:55:30.",
          },
          {
            type: "order",
            prompt: "Put these timeline-building steps in a sensible order.",
            items: [
              "Collect each source and record its hash",
              "Record each source's time format, offset and measured clock skew",
              "Convert every timestamp to UTC and correct for skew",
              "Merge the sources and sort by time",
              "Verify alignment with anchor events and annotate gaps",
            ],
            explain: "You need the evidence and its time characteristics before you can convert it; conversion must happen before merging; and verification with anchor events checks the result.",
          },
          {
            type: "scenario",
            scenario: "A web log entry reads `14/Nov/2026:10:02:47 +0100`. A cloud audit entry reads `2026-11-14T09:02:50Z`. Both concern the same address.",
            prompt: "In UTC, what is the relationship between the two events?",
            options: [
              "The cloud event happened about an hour before the web request",
              "The web request happened about an hour after the cloud event",
              "The web request came 3 seconds before the cloud event",
              "They cannot be compared without a third log source",
            ],
            answer: 2,
            feedback: [
              "This compares the raw clock readings without applying the +0100 offset.",
              "Same mistake: the web time is local, one hour ahead of UTC.",
              "Correct: 10:02:47 +0100 is 09:02:47 UTC, three seconds before 09:02:50 UTC.",
              "Both carry explicit offsets, so they can be compared directly after conversion.",
            ],
            explain: "Subtract the offset to get UTC: 10:02:47 at +0100 is 09:02:47Z.",
          },
          {
            type: "single",
            prompt: "Which cloud evidence source would most directly show that an attacker created a new access key for persistence?",
            options: [
              "Network flow logs for the virtual network",
              "The control-plane (management) audit log",
              "Storage data-access logs for the bucket",
              "The web application's access log entries",
            ],
            answer: 1,
            feedback: [
              "Flow logs show connections, not identity management actions.",
              "Correct: key creation is a management action recorded in the control-plane audit log.",
              "Data-access logs record reads and writes to data, not key creation.",
              "The web application does not see cloud identity management actions.",
            ],
            explain: "Identity and configuration changes in a cloud account are recorded in control-plane audit logs.",
          },
          {
            type: "multi",
            prompt: "Which statements about file system MACB timestamps are accurate? Select all that apply.",
            options: [
              "Their exact meaning varies between file systems",
              "Copying or restoring a file can change them",
              "Access times are always updated on every read",
              "They are cryptographically protected against change",
              "They should be corroborated with other sources",
            ],
            answers: [0, 1, 4],
            feedback: [
              "Correct: semantics differ between file systems and operating systems.",
              "Correct: a copy or restore often gets new timestamps.",
              "Many systems disable access-time updates or update them lazily for performance, so a missing access time proves little.",
              "Timestamps are ordinary metadata; privileged users or software can change them.",
              "Correct: corroboration turns a timestamp lead into a finding.",
            ],
            explain: "MACB timestamps are useful leads with known limitations; corroborate them before relying on them.",
          },
          {
            type: "scenario",
            scenario: "A storage read from 203.0.113.46 at 11:02:15Z has no web request from that address within the previous 30 seconds. The last web request from it was at 09:02:47Z. Earlier, a download link for the export file was issued to the attacker's session.",
            prompt: "What is the most plausible lead to investigate?",
            options: [
              "The audit log is wrong, because every storage read must have a matching web request within seconds",
              "The read reused a previously issued download link, so issued links must be revoked during containment",
              "The read came from a different attacker who happens to share the same address by coincidence",
              "The correlation window is too short, so it should be widened to three hours to capture the match",
            ],
            answer: 1,
            feedback: [
              "Storage can be reached without the web app, for example through a previously issued link.",
              "Correct: a link issued earlier lets the holder read the object directly, which explains the missing web request.",
              "Possible but unsupported; the earlier issued link is a simpler explanation consistent with the evidence.",
              "Widening the window that far produces weak, coincidental matches rather than evidence.",
            ],
            explain: "A missing correlation is itself a finding. Direct-access links issued earlier explain later reads with no web request, and they must be revoked.",
          },
        ],
      },
    },
    {
      id: "contain-recover",
      title: "Containment and recovery",
      summary: "Stopping the damage without destroying evidence, removing the attacker and the weakness they used, restoring trustworthy service, and communicating with everyone who needs to know.",
      lessons: [
        {
          id: "containment-strategies",
          title: "Containment strategies",
          objectives: [
            "Choose between short-term and long-term containment actions",
            "Weigh isolating a threat immediately against observing it",
            "Revoke credentials, sessions and tokens completely, while preserving evidence",
          ],
          body: `**Containment** limits the damage an incident can do: stopping data leaving, preventing spread to other systems and cutting off the attacker's access. It is usually the first point at which the response becomes visible to the attacker, so it needs to be deliberate.

## Short-term and long-term containment

**Short-term containment** is the immediate action that stops the bleeding: isolating a laptop from the network, disabling an account, blocking an address, taking a vulnerable page offline. It buys time.

**Long-term containment** keeps the business running safely while eradication and recovery are prepared: moving a service behind extra authentication, enforcing MFA for a group of accounts, applying a temporary firewall rule, or running a clean replacement system while the compromised one is examined.

Every containment option has a business cost. Disabling the support portal stops the attacker but also stops customers getting help. The incident lead weighs that cost against the harm of continued access, using the authority agreed in the plan.

## Isolate or observe?

Sometimes teams consider watching an attacker for a while, to learn their tools, find every foothold and avoid tipping them off before all access can be removed at once. That can be valuable, but it carries real risk: data may leave and damage may spread while you watch. Observation is a decision for the incident lead with legal advice, taken only when the harm can be controlled, for example when the attacker is confined to systems with no sensitive data. When personal data is actively leaving, stopping it almost always comes first.

A middle path is common: **prepare containment in parallel with analysis**, then execute all actions together. If you disable one account while the attacker still holds an API key and a second account, they will notice and use the others. Coordinated containment removes all known access within minutes.

## Preserve evidence before you contain

Many containment actions destroy evidence. Wiping a laptop, deleting a malicious forwarding rule or rotating a key can remove the records of what happened. Before acting, capture what you need: export the rule configuration and mailbox audit log, snapshot the virtual machine, record the key's metadata and last-used details, export relevant logs. Often this takes minutes and saves days later.

## Revoking access completely

Identity-based incidents need special care, because modern access is more than a password:

- **Password reset** stops new logins with the old password but may not end existing sessions.
- **Session revocation** ends browser sessions and, depending on the platform, refresh tokens. Access tokens already issued may keep working until they expire, which is often an hour or more (the Microsoft Entra ID default is 60 to 90 minutes, and some tokens last much longer), so keep monitoring and end sessions in the application itself where you can.
- **API keys, access keys and personal access tokens** created by or exposed to the attacker must be revoked separately.
- **OAuth application grants** may keep giving a third-party app access after the password changes.
- **Download links and pre-signed URLs** issued during the compromise may keep working until they expire.
- **MFA enrolment:** check whether the attacker registered their own device as a second factor.

:::warning Misconception: "We reset the password, so the attacker is locked out"
A password reset on its own often leaves the attacker's existing session, refresh tokens, API keys and OAuth grants untouched. Attackers who expect a reset create exactly these footholds. Containment for a compromised account means reset, revoke sessions and tokens, remove attacker-created keys and grants, review MFA devices, and then monitor for any further use.
:::

\`\`\`text
Containment checklist: compromised staff account (synthetic example)
[ ] Evidence exported: IdP sign-ins, app audit trail, key list with last-used times
[ ] Account disabled or password reset; all sessions and refresh tokens revoked
[ ] Latest expiry time of access tokens already issued noted; activity watched until then
[ ] Attacker-created API keys and OAuth grants revoked (record IDs first)
[ ] Issued download links invalidated or storage policy tightened
[ ] MFA devices reviewed; unknown devices removed
[ ] Blocks applied for known attacker addresses (supporting step only)
[ ] Monitoring rule for any further use of the account, keys or addresses
\`\`\`

:::example Illustrative: coordinated containment at a fictional retailer
At Fernhill Outdoor Supply, a fictional retailer, analysis shows the attacker holds a compromised staff session and an integration API key, and has a link to an exported customer file. The incident lead approves a plan executed in about six minutes: export the key's metadata and the session list; disable the staff account and revoke all its sessions; revoke the API key; change the storage bucket policy so issued links stop working; and add a rule alerting on any request from the attacker's addresses or with the old key. A storage read attempted from the attacker's address sixteen minutes after the policy change fails with "access denied", which the team records as evidence that containment worked.
:::`,
          keyTerms: [
            { term: "Short-term containment", definition: "An immediate action, such as isolating a host or disabling an account, that stops ongoing harm." },
            { term: "Long-term containment", definition: "Temporary measures that keep the business running safely while eradication and recovery are prepared." },
            { term: "Session revocation", definition: "Invalidating existing login sessions and tokens so they can no longer be used." },
          ],
          exercise: {
            type: "predict",
            title: "Which credentials get revoked?",
            language: "javascript",
            code: `const credentials = [
  { id: "s-91c4", user: "j.alvarez", issued: "2026-11-14T08:53:44Z" },
  { id: "s-22b0", user: "a.chen", issued: "2026-11-14T09:10:12Z" },
  { id: "k-7731", user: "j.alvarez", issued: "2026-11-14T09:03:05Z" },
  { id: "s-a3e8", user: "j.alvarez", issued: "2026-11-14T09:58:30Z" },
  { id: "k-1002", user: "j.alvarez", issued: "2026-10-01T12:00:00Z" },
];
const compromisedAt = Date.parse("2026-11-14T08:53:44Z");
const revoke = credentials.filter(
  (c) => c.user === "j.alvarez" && Date.parse(c.issued) >= compromisedAt
);
console.log(revoke.map((c) => c.id).join(","));`,
            prompt: "This containment script selects credentials to revoke for a compromised account. What does it print?",
            accept: ["s-91c4,k-7731,s-a3e8"],
            explain:
              "The filter keeps j.alvarez's credentials issued at or after the compromise time, in their original order: the attacker's session s-91c4, the API key k-7731 the attacker created, and s-a3e8, the real owner's later session. Revoking s-a3e8 is correct, because the password was known to the attacker and the sessions cannot be reliably told apart. Note what the script misses: k-1002 was issued before the compromise but the attacker could have viewed or used it, so a complete plan reviews its last-used details and usually rotates it too.",
          },
          check: [
            {
              type: "scenario",
              scenario: "An attacker is copying files from a file server that holds customer contracts. A colleague suggests watching for a day to learn what tools the attacker uses before acting.",
              prompt: "What is the most appropriate decision?",
              options: [
                "Watch quietly for a full day so that every attacker tool and foothold can be documented first",
                "Contain now, preserving evidence first, since personal data is actively leaving",
                "Watch for a week while sending the attacker decoy files to track where they go next",
                "Delete the attacker's files from the server so they lose whatever they have staged there",
              ],
              answer: 1,
              feedback: [
                "Learning about the attacker is useful, but not at the cost of customer data leaving all day.",
                "Correct: harm is ongoing, so preserve evidence quickly and contain. Observation is only reasonable when harm is controlled.",
                "Extended observation with decoys is a specialist decision needing legal advice, and data is still leaving meanwhile.",
                "Deleting staged files destroys evidence and does not stop the attacker's access.",
              ],
              explain: "Observation can be justified only when harm is controlled. Active exfiltration of personal data calls for prompt, evidence-preserving containment.",
            },
            {
              type: "single",
              prompt: "Which action is most likely to be missed when containing a compromised cloud account?",
              options: [
                "Resetting the account's password after confirming compromise",
                "Disabling the account while the investigation continues",
                "Revoking API keys and app grants that the attacker created",
                "Recording the incident in the case notes with UTC times",
              ],
              answer: 2,
              feedback: [
                "Password resets are the most familiar step; they are rarely forgotten.",
                "Disabling the account is a common, obvious step.",
                "Correct: attacker-created keys and grants survive password changes and are easy to overlook.",
                "Recording actions matters, but it is not a containment step that leaves access open.",
              ],
              explain: "Persistent footholds such as keys, tokens and OAuth grants are the usual gaps in account containment.",
            },
          ],
          takeaways: [
            "Short-term containment stops ongoing harm; long-term containment keeps the business running safely until eradication.",
            "Observe an attacker only when harm is controlled and the decision is authorised; otherwise contain promptly and in a coordinated way.",
            "Preserve evidence first, then revoke everything: sessions, tokens, keys, grants, links and rogue MFA devices.",
          ],
          resources: [
            { title: "NIST SP 800-61 Rev. 3", url: "https://csrc.nist.gov/pubs/sp/800/61/r3/final", note: "Discusses incident mitigation within the Respond function" },
          ],
        },
        {
          id: "eradication-recovery",
          title: "Eradication and recovery",
          objectives: [
            "Identify the root cause and remove every foothold the attacker created",
            "Decide between rebuilding and cleaning a compromised system",
            "Plan credential rotation, validated restoration and monitoring for the attacker's return",
          ],
          body: `Containment stops the immediate harm. **Eradication** removes the cause: the attacker's footholds and the weakness that let them in. **Recovery** returns systems to normal operation in a state you can trust. Rushing either is a common reason incidents come back.

## Find the root cause

The **root cause** is the weakness that made the incident possible, not the most visible symptom. "Malware on the web server" is a symptom; "an unpatched plugin allowed code execution" is closer to a cause. "A staff account was compromised" is a symptom; "the account had no MFA, and its password had been reused from a breached site" is the cause. If you remove the attacker's footholds but leave the cause in place, the same route works again.

Incidents usually have **contributing factors** as well, such as an alert rule that ran only hourly, or a role with more permissions than the job needed. You will separate these more formally in the post-incident review.

## Remove every foothold

Use your scoping notes and timeline to list everything the attacker created or changed: accounts, keys, tokens, scheduled tasks, services, forwarding rules, OAuth apps, firewall changes, modified files. Remove each one and record it. Then search again with what you now know, because an attacker who created one API key may have created two.

## Rebuild or clean?

When a server or laptop has been compromised at the operating-system level, you can try to clean it, removing the specific changes you found, or **rebuild** it from a known-good image and restore data.

- **Rebuilding** is generally preferred when an attacker had administrative control, because you cannot be certain you found every change.
- **Cleaning** may be acceptable for limited, well-understood compromises, such as a single malicious mailbox rule, where the scope is clear and verified.

Infrastructure defined as code and regular, tested images make rebuilding fast and routine.

:::warning Misconception: "Restoring from last night's backup puts us back to a clean state"
A backup is a copy of the system as it was, including any compromise that already existed. If the attacker's persistence was installed three weeks ago, last night's backup contains it. Before restoring, establish when the compromise began from your timeline, choose a backup that predates it where possible, check restored systems for known indicators and footholds, and remember that data restored from before the compromise may be missing legitimate changes made since.
:::

## Rotate credentials and keys

Rotate every credential the attacker could have seen or used, not only the ones you know they used. That can include the compromised user's password, service account passwords stored on an affected server, API keys in configuration files, database connection strings and signing keys. Prioritise by impact, and make sure rotated secrets are not simply written back to the same exposed location.

## Restore and validate

A typical recovery sequence:

1. Fix the root cause, such as enforcing MFA or patching the vulnerable component. If you plan to rebuild, make the fix in the image or build scripts, because a patch applied to the old server is lost.
2. Rebuild or clean affected systems.
3. Rotate exposed credentials and keys.
4. Restore data from a backup that predates the compromise, and verify its integrity.
5. Validate: confirm the system works, known indicators are absent and configuration matches the baseline.
6. Return to service in stages, with heightened monitoring.

## Monitor for return

Attackers sometimes try to come back, using access they kept or the same route against another account. For weeks after an incident, watch closely for the known indicators and, more importantly, the behaviours: logins without MFA from new addresses, bulk exports, new keys created soon after login.

:::example Illustrative: recovery at a fictional estate agency
Cobalt Lettings, a fictional estate agency, contained a compromise of its booking server, on which the attacker had gained administrative access. The team updated the vulnerable plugin, the root cause, in the server's build scripts, then rebuilt the server from them instead of cleaning it. They rotated the database password and payment-provider API key stored in its configuration, restored bookings from a backup taken before the first malicious activity, and re-entered the two days of bookings made since from email confirmations. Monitoring rules for the attacker's behaviour stayed at high priority for a month. No return attempt succeeded.
:::`,
          keyTerms: [
            { term: "Root cause", definition: "The underlying weakness that made an incident possible, as opposed to its visible symptoms." },
            { term: "Rebuild", definition: "Replacing a compromised system with a fresh one built from a known-good image or configuration." },
            { term: "Credential rotation", definition: "Replacing passwords, keys and tokens that may have been exposed, so the old values stop working." },
          ],
          exercise: {
            type: "order",
            title: "Sequence a recovery",
            prompt: "Put these recovery steps for a compromised web server in a sensible order.",
            items: [
              "Confirm the root cause from the investigation findings",
              "Fix the root cause in the server's build image, such as updating the vulnerable component",
              "Rebuild the server from the corrected image",
              "Replace the credentials and keys on the rebuilt server with new ones, and revoke the old ones",
              "Using the new credentials, restore data from a backup that predates the compromise and verify it",
              "Validate the system against the baseline and known indicators",
              "Return to service in stages with heightened monitoring",
            ],
            explain:
              "You cannot fix what you have not identified. Fixing the image first means the rebuilt server never goes live with the weakness. Credentials are rotated before data and service return, so restored systems never use exposed secrets. Restored data is verified, the whole system is validated, and only then does it return to service, under closer monitoring.",
          },
          check: [
            {
              type: "scenario",
              scenario: "An attacker had administrator access to a file server for several days. The team has found and removed two malicious scheduled tasks and one new local account.",
              prompt: "What is the most defensible next step for the server itself?",
              options: [
                "Return it to service now, because every known foothold has been removed",
                "Rebuild it from a known-good image and restore data verified as clean",
                "Run a second antivirus scan and return it to service if the scan comes back clean",
                "Leave it running but block the attacker's IP addresses at the firewall permanently",
              ],
              answer: 1,
              feedback: [
                "With administrative access for days, you cannot be sure you found every change.",
                "Correct: rebuilding gives a system you can trust after deep compromise.",
                "A clean scan cannot prove the absence of footholds an attacker with admin rights may have hidden.",
                "Address blocks are easy to evade and leave any remaining footholds in place.",
              ],
              explain: "After administrative-level compromise, rebuilding from known-good sources is generally preferred over cleaning.",
            },
            {
              type: "single",
              prompt: "Which statement best describes the root cause of an incident in which a staff account without MFA was taken over using a password leaked from another site?",
              options: [
                "The attacker's address, which should have been blocked by the firewall",
                "The account lacked MFA and accepted a password reused from a breach",
                "The staff member, who should face disciplinary action for the reuse",
                "The alert, which fired too late for the team to stop the data access",
              ],
              answer: 1,
              feedback: [
                "Attacker addresses change freely; blocking them is not a root-cause fix.",
                "Correct: these are the weaknesses that made the takeover possible, and fixing them blocks the route.",
                "Blaming a person does not fix the system; blameless reviews focus on conditions that allowed the failure.",
                "Late alerting is a contributing factor to impact, not the cause of the takeover.",
              ],
              explain: "Root causes are the weaknesses that enabled the incident. Fix them, or the same route works again.",
            },
          ],
          takeaways: [
            "Find and fix the root cause, then remove every foothold, searching again with what you have learned.",
            "Rebuild after deep compromise; clean only limited, well-understood changes.",
            "Rotate exposed credentials, restore from backups that predate the compromise, validate, and monitor for return.",
          ],
        },
        {
          id: "communication-notification",
          title: "Communication and notification",
          objectives: [
            "Plan internal and executive updates during an incident",
            "Explain the GDPR's breach notification duties at a conceptual level, with appropriate caveats",
            "Draft a holding statement and a notification decision record",
          ],
          body: `Technical work is only half of incident response. People inside and outside the organisation need accurate, timely information, and some notifications may be legal or contractual obligations. Poor communication can cause more lasting damage than the incident itself.

*Notification rules depend on jurisdiction, sector and contracts, and change over time. This lesson describes general principles and the EU and UK GDPR at a conceptual level. It is not legal advice: your legal counsel and data protection officer decide what applies.*

## Internal communication

- **Set a rhythm.** Agree regular updates, for example every two hours for the response team and twice a day for executives, even if the update is "no change".
- **Separate facts from assessments.** "Confirmed: one staff account was used from an external address. Assessed: the export of about 1,200 customer records is likely to have been downloaded." Mark what you do not yet know.
- **Use need-to-know distribution** and the out-of-band channel if normal systems may be compromised.
- **Brief staff** who will receive questions, such as customer support, with approved wording.

Executives need decisions framed clearly: the options, their costs and risks, and what you recommend.

## External parties

Depending on the incident, you may need to communicate with customers, regulators, law enforcement, insurers, business partners, suppliers and the press. Each audience needs a named owner, approved wording and coordination so that messages do not contradict each other. Many cyber insurance policies require prompt notice of an incident and may specify which forensic or legal firms to use; check before engaging others.

A **holding statement** is a short, prepared message used before full facts are known. It acknowledges the issue, says what you are doing and when you will say more, and avoids speculation:

> We are investigating a security incident affecting our customer support portal. We have taken steps to secure the affected system and are working to understand what information may be involved. We will provide an update by 18:00 UTC tomorrow.

## The GDPR at a conceptual level

Where the GDPR applies to a **personal data breach**, which is a breach of security leading to the accidental or unlawful destruction, loss, alteration, unauthorised disclosure of, or access to, personal data:

- **Article 33:** the controller notifies the competent supervisory authority without undue delay and, where feasible, **within 72 hours of becoming aware** of the breach, unless the breach is unlikely to result in a risk to people's rights and freedoms. A late notification must give reasons for the delay. Information may be provided in phases as the investigation continues. A processor must notify its controller without undue delay.
- **Article 33(5):** the controller documents every personal data breach, its effects and the remedial action taken, including breaches it decides not to notify.
- **Article 34:** when a breach is likely to result in a **high risk** to people's rights and freedoms, the controller also communicates it to the affected people without undue delay, in clear language. Exceptions include where the data was rendered unintelligible, for example by strong encryption whose key was not compromised.

As of December 2026 the EU is considering changes to these rules, including a longer deadline. Until a change is adopted, 72 hours applies. Check the current text with counsel.

The clock runs from awareness, which is one reason to involve the privacy lead as soon as personal data may be affected.

:::warning Misconception: "We don't have to notify until we know everything"
Waiting for a complete picture can miss the deadline. Under the GDPR, notification is expected without undue delay and, where feasible, within 72 hours of awareness, and the information can be provided in phases. Notify with what you know, say what is still being investigated, and update. Equally, do not over-claim: say "may have been accessed" until the evidence shows otherwise.
:::

## Recording the notification decision

Whether or not you notify, record the decision: what happened, which data and how many people, the assessed risk to those people and why, which obligations were considered, who decided and when. That record is required for GDPR breaches and protects the organisation when its judgement is reviewed later.

:::example Illustrative: a notification decision at a fictional retailer
After the Fernhill Outdoor Supply incident, the privacy lead's draft record says: the support account's session exported a file containing names, email addresses, postal addresses and order history for 1,204 customers, and the file was downloaded from an external address. Payment card data is not stored by Fernhill. Assessed risk: likely to result in risk (targeted phishing using order details), so the supervisory authority is to be notified within 72 hours of awareness; legal counsel is assessing whether the risk is high enough to require informing customers directly, and the team is preparing that message in case. The record lists who decided and when, and links to the evidence register.
:::`,
          keyTerms: [
            { term: "Holding statement", definition: "A short, prepared public or customer message used before full facts are known." },
            { term: "Personal data breach", definition: "Under the GDPR, a security breach leading to the destruction, loss, alteration, unauthorised disclosure of, or access to, personal data." },
            { term: "Supervisory authority", definition: "The independent public authority responsible for overseeing data protection law in a jurisdiction." },
          ],
          exercise: {
            type: "reflect",
            title: "Write a notification decision record",
            prompt: `A fictional online language school, Polyglot Path, finds that a misconfigured storage folder exposed a spreadsheet for 9 days. It contained names, email addresses and course levels for 830 learners, 40 of whom are under 18. Access logs show the file was downloaded twice from addresses not associated with staff. Assume the GDPR applies.

Write a notification decision record (200–300 words) covering: the facts known and unknown, the assessed risk to the learners, the notifications you would recommend to the supervisory authority and to learners (with reasons), the timing, and who must approve the decision.`,
            guidance: `A strong record keeps facts, assessments and recommendations separate, applies Articles 33 and 34 at a conceptual level, and acknowledges that counsel makes the final legal call.

**What a strong record contains**

- **Facts:** what was exposed (names, email addresses, course levels), how many people (830, including 40 minors), for how long (9 days), and that two downloads came from unknown addresses. **Unknowns:** who downloaded it, whether it has been shared further.
- **Risk assessment:** the data enables targeted phishing and links people to a learning provider; children's data warrants extra care. Downloads by unknown parties make risk likely rather than theoretical.
- **Supervisory authority (Art. 33):** recommend notifying without undue delay and, where feasible, within 72 hours of awareness, because the breach is not unlikely to result in risk. Provide information in phases if needed.
- **Learners (Art. 34):** a reasoned judgement about whether the risk is high. Many responders would recommend informing at least the minors' parents or guardians and probably all learners, with practical advice about phishing, while noting counsel decides.
- **Timing and record:** awareness time, notification deadline, record kept under Art. 33(5) regardless of the decision.
- **Approval:** data protection officer or privacy lead, legal counsel and an executive.

**Example answer (abridged):** "Facts: 830 learner records, including 40 minors, exposed 3–11 November; two downloads from unknown addresses. Unknown: identity of downloaders. Assessment: risk of targeted phishing; heightened for minors. Recommendation: notify the supervisory authority by 14 November 10:00 UTC (72 hours from awareness), with updates as the investigation continues. Recommend informing all learners, and parents or guardians of minors, with phishing guidance, subject to counsel's assessment of high risk. Folder secured 11 November 10:20 UTC. Approval: DPO, counsel, CEO. This record is retained under Art. 33(5)."`,
          },
          check: [
            {
              type: "scenario",
              scenario: "A company became aware of a personal data breach on Monday at 09:00. By Wednesday afternoon the investigation still has not established exactly how many customers are affected.",
              prompt: "Assuming the GDPR applies and the breach is likely to result in risk, what is the best course?",
              options: [
                "Notify the authority within the deadline with current facts, then send updates in phases",
                "Wait until the exact count of affected customers is known, so the notification is accurate",
                "Skip notification, since the 72-hour deadline cannot apply when the facts are still incomplete",
                "Notify only the customers who are already confirmed, and tell the authority about the rest later",
              ],
              answer: 0,
              feedback: [
                "Correct: notification can be made in phases; send what is known within the deadline where feasible and update as you learn more.",
                "Waiting for completeness risks missing the deadline without a good reason.",
                "Incomplete facts do not suspend the duty; phased notification exists for this situation.",
                "Article 34 communication to individuals does not replace Article 33 notification to the authority.",
              ],
              explain: "Article 33 expects notification without undue delay and, where feasible, within 72 hours, with information provided in phases if necessary.",
            },
            {
              type: "single",
              prompt: "Which line belongs in a holding statement issued two hours into an incident?",
              options: [
                "\"A criminal gang from overseas attacked us using a sophisticated zero-day.\"",
                "\"We are investigating and will provide an update by 18:00 UTC tomorrow.\"",
                "\"No customer data was affected and there is no risk to anyone at all.\"",
                "\"The breach was caused by an employee who ignored our security training.\"",
              ],
              answer: 1,
              feedback: [
                "Speculation about attackers and techniques is premature and may prove wrong.",
                "Correct: it acknowledges the situation and commits to a time for the next update without speculating.",
                "Claiming no impact before the investigation is complete may have to be retracted.",
                "Blaming an individual publicly is unfair, premature and damages trust.",
              ],
              explain: "Holding statements acknowledge, describe action and promise an update. They avoid speculation, blame and premature reassurance.",
            },
          ],
          takeaways: [
            "Set an update rhythm, separate facts from assessments and give executives clear decisions.",
            "Under the GDPR, notify the supervisory authority without undue delay and, where feasible, within 72 hours of awareness unless risk is unlikely; inform individuals when risk is high.",
            "Record every notification decision with facts, risk assessment, reasons and approvers; this is general information, not legal advice.",
          ],
          resources: [
            { title: "GDPR (official text, EUR-Lex)", url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj", note: "Regulation (EU) 2016/679; see Articles 4(12), 33 and 34" },
            { title: "UK NCSC: Incident management", url: "https://www.ncsc.gov.uk/collection/incident-management", note: "Includes guidance on communication during incidents" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A compromised staff account's password was reset, and its sessions and API keys were revoked. The next day, a third-party app that the attacker authorised is still reading the account's mailbox.",
            prompt: "What was missing from containment?",
            options: [
              "Resetting the account's password a second time, using a longer and stronger one",
              "Revoking the OAuth grant that gave the attacker's app access to the mailbox",
              "Forcing every user in the organisation to reset their password the same afternoon",
              "Shutting down the entire mail service until the incident review has been completed",
            ],
            answer: 1,
            feedback: [
              "The app uses its own grant, not the password, so another reset may leave its access in place.",
              "Correct: an app grant can outlive a password reset and must be revoked separately.",
              "An organisation-wide reset is disruptive and does not revoke this app's grant.",
              "Shutting down all mail is disproportionate when revoking one grant stops this access.",
            ],
            explain: "Account containment must include sessions, tokens, API keys and grants, not only the password.",
          },
          {
            type: "fill",
            prompt: "Under GDPR Article 33, a controller should notify the supervisory authority without undue delay and, where feasible, within ____ hours of becoming aware of a personal data breach.",
            accept: ["72", "seventy-two", "seventy two"],
            explain: "Article 33 sets the 72-hour expectation from awareness, where feasible, with reasons required for any delay.",
          },
          {
            type: "single",
            prompt: "Why choose a backup that predates the first malicious activity when restoring a compromised system?",
            options: [
              "Older backups restore more quickly than recent ones",
              "Recent backups may already contain the attacker's footholds",
              "Regulators require backups to be at least one month old",
              "Recent backups are encrypted and cannot be read in incidents",
            ],
            answer: 1,
            feedback: [
              "Age does not determine restore speed.",
              "Correct: a backup copies the system as it was, compromise included.",
              "There is no such general regulatory rule.",
              "Encryption of backups is good practice and does not prevent restoring them.",
            ],
            explain: "Backups preserve whatever was there, including persistence. Use the timeline to pick a pre-compromise backup and verify it.",
          },
          {
            type: "multi",
            prompt: "Which actions should be part of containing a compromised cloud user account? Select all that apply.",
            options: [
              "Export sign-in and audit records before changing anything",
              "Revoke all active sessions and refresh tokens",
              "Revoke API keys and OAuth grants the attacker created",
              "Review registered MFA devices and remove unknown ones",
              "Delete the account and its audit history to remove the foothold",
              "Rely on a firewall block of the first address alone",
            ],
            answers: [0, 1, 2, 3],
            feedback: [
              "Correct: preserve evidence first.",
              "Correct: sessions and refresh tokens can outlive a password change.",
              "Correct: keys and grants are common persistence.",
              "Correct: an attacker-registered MFA device would let them back in.",
              "Deleting audit history destroys evidence. Disable the account and keep its records.",
              "An address block can support containment, but sessions, keys and grants work from any address, so on its own it leaves access open.",
            ],
            explain: "Preserve evidence, then remove all forms of access: sessions, tokens, keys, grants and rogue MFA devices.",
          },
          {
            type: "scenario",
            scenario: "A breach exposed customer email addresses and order histories. The data protection officer assesses the risk to customers as high. Legal counsel agrees that the GDPR applies.",
            prompt: "Beyond notifying the supervisory authority, what does Article 34 call for?",
            options: [
              "Nothing further, because notifying the authority covers all of the duties",
              "A press release, which satisfies the duty to inform each affected customer",
              "Informing affected customers without undue delay, in clear language",
              "Informing customers only after the investigation has been fully closed",
            ],
            answer: 2,
            feedback: [
              "Article 34 adds a separate duty to communicate with individuals when risk is high.",
              "Public communication is allowed only in limited cases, such as when individual contact would involve disproportionate effort.",
              "Correct: high-risk breaches call for direct, clear communication to the people affected.",
              "Waiting until the investigation closes is not \"without undue delay\".",
            ],
            explain: "When a breach is likely to result in high risk, Article 34 requires communication to affected individuals without undue delay, subject to its listed exceptions.",
          },
          {
            type: "short",
            prompt: "Explain why rotating only the compromised user's password is usually not enough during eradication, and list what else should be rotated or revoked.",
            modelAnswer: "The attacker may have seen or created other credentials, and many forms of access survive a password change. Eradication should revoke the user's sessions and refresh tokens, remove any API keys, OAuth grants and MFA devices the attacker created, and rotate every secret the attacker could have seen, such as service-account passwords, API keys in configuration files on affected systems, database connection strings and signing keys. Issued download links should be invalidated. Rotated secrets must not be stored back in the exposed location.",
            keyPoints: [
              "Sessions, refresh tokens, API keys and OAuth grants can survive a password change",
              "Rotate every secret the attacker could have seen, not only those known to be used",
              "Includes service accounts, configuration secrets, connection strings or signing keys",
              "Do not store rotated secrets back in the exposed location",
            ],
          },
        ],
      },
    },
    {
      id: "learn-improve",
      title: "Learning and improvement",
      summary: "Turning incidents into lasting improvements through blameless reviews and useful metrics, rehearsing the plan with tabletop exercises, and reviewing the whole course.",
      lessons: [
        {
          id: "post-incident-review",
          title: "Blameless post-incident reviews",
          objectives: [
            "Run a blameless review that separates root causes from contributing factors",
            "Write action items that are specific, owned and tracked",
            "Calculate and interpret time-to-detect and time-to-contain metrics",
          ],
          body: `The incident is contained, systems are back and everyone is tired. This is exactly when the most valuable part of incident response happens, or gets skipped: the **post-incident review**, sometimes called a retrospective or lessons-learned meeting. Its purpose is to change the conditions that allowed the incident, so the next one is less likely or less harmful.

## Why blameless

A **blameless review** examines how systems, processes and decisions allowed the incident, rather than who to punish. This is not about excusing negligence. It reflects a practical reality: if people expect blame, they hide mistakes, shade their accounts and stop reporting near-misses, and the organisation loses the information it needs to improve.

Blameless reviews ask "what made this action seem reasonable at the time?" A staff member who reused a password was operating in a system that allowed reuse and did not require MFA. An analyst who missed an alert was working a queue with 400 alerts a day. Fix the system, and everyone benefits.

:::warning Misconception: "The review should identify who was responsible"
Naming a culprit feels like closure but rarely prevents recurrence: the next person in the same conditions will make the same mistake. Reviews that focus on individuals also discourage honest reporting. Accountability still matters, but it is handled through separate HR processes when there is genuine misconduct, not through the learning review.
:::

## Running the review

- **Hold it soon,** typically within a week or two, while memories are fresh.
- **Invite** the responders, the owners of affected systems, and anyone who made key decisions.
- **Start from the timeline,** built from evidence, not memory. Walk through it, adding what people knew and decided at each point.
- **Ask what went well** as well as what went badly. Good practices need protecting too.
- **Separate** the **root cause** (the weakness that made the incident possible) from **contributing factors** (conditions that made it worse, slower to detect or harder to handle). Incidents usually have several of each.
- **Agree action items** with an owner, a due date and a way to verify completion. "Improve monitoring" is not an action item; "Alert within five minutes on integration-key creation from addresses outside staff ranges (owner: detection lead, due 15 December)" is.

## Measuring response

Metrics show whether things are improving across incidents. Common ones are:

| Metric | Typically measured from | to |
|---|---|---|
| **Time to detect** | first malicious activity | defenders become aware |
| **Time to contain** | detection | containment complete |
| **Time to recover** | containment | normal service restored |

Definitions vary between organisations, so write yours down and apply them consistently. Durations that cross midnight or days must be computed from full timestamps, in UTC, not from clock times.

\`\`\`python
from datetime import datetime

started = datetime.fromisoformat("2026-11-14T08:52:01+00:00")
detected = datetime.fromisoformat("2026-11-14T10:05:00+00:00")
print((detected - started).total_seconds() / 60)   # 72.98... minutes
\`\`\`

Use medians over several incidents rather than averages, because one long-running incident can distort an average. And remember that metrics can be gamed: if teams are judged only on time to contain, they may declare containment early. Pair numbers with the narrative.

:::example Illustrative: review findings at a fictional retailer
The Fernhill Outdoor Supply review found one root cause: staff accounts could sign in with a password alone, and j.alvarez's password had been reused from a breached service. Contributing factors included a detection rule that ran hourly rather than continuously, a support role that could export every customer record at once, download links valid for 24 hours, and no alert on failed logins across many accounts from one address. What went well: evidence was exported before containment, and containment was coordinated in about six minutes. Five action items were agreed, each with an owner and due date, starting with mandatory phishing-resistant MFA for all staff.
:::

Close the loop: track action items to completion, report progress to leadership and test the changes in the next tabletop exercise.`,
          keyTerms: [
            { term: "Contributing factor", definition: "A condition that made an incident more likely, more damaging or harder to handle, without being its root cause." },
            { term: "Action item", definition: "A specific improvement with an owner, a due date and a way to verify completion." },
            { term: "Time to contain", definition: "The time between detection and completed containment of an incident." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Calculate response metrics",
            prompt: `Each incident in \`INCIDENTS\` has ISO 8601 timestamps with \`Z\` or an offset for some of: \`started\`, \`detected\`, \`contained\`, \`recovered\`.

1. Write \`incident_metrics(incident)\` returning a dictionary with \`"time_to_detect"\` (started → detected), \`"time_to_contain"\` (detected → contained) and \`"time_to_recover"\` (contained → recovered), each in **minutes rounded to one decimal place**. A metric is \`None\` if either timestamp is missing, or if the end is before the start (an inconsistent record to investigate).
2. Write \`median_metric(incidents, key)\` returning the median of that metric across incidents, ignoring \`None\` values, or \`None\` if there are no values. Use \`statistics.median\`.

Timestamps must be compared as timezone-aware values, and durations longer than a day must be correct.`,
            starter: `import statistics
from datetime import datetime

INCIDENTS = [
    {"id": "INC-0412", "started": "2026-11-14T08:52:01Z", "detected": "2026-11-14T10:05:00Z",
     "contained": "2026-11-14T10:46:30Z", "recovered": "2026-11-15T16:00:00Z"},
    {"id": "INC-0398", "started": "2026-10-02T13:00:00Z", "detected": "2026-10-02T13:20:00Z",
     "contained": "2026-10-02T14:00:00Z", "recovered": "2026-10-03T09:00:00Z"},
    {"id": "INC-0371", "started": "2026-09-10T22:00:00+02:00", "detected": "2026-09-11T07:30:00Z"},
]


def parse(ts):
    return datetime.fromisoformat(ts.replace("Z", ""))  # drops time zones


def incident_metrics(incident):
    def minutes(a, b):
        return round((parse(incident[b]) - parse(incident[a])).seconds / 60, 1)
    return {
        "time_to_detect": minutes("started", "detected"),
        "time_to_contain": minutes("detected", "contained"),
        "time_to_recover": minutes("contained", "recovered"),
    }


def median_metric(incidents, key):
    return statistics.median(incident_metrics(i)[key] for i in incidents)
`,
            solution: `import statistics
from datetime import datetime

INCIDENTS = [
    {"id": "INC-0412", "started": "2026-11-14T08:52:01Z", "detected": "2026-11-14T10:05:00Z",
     "contained": "2026-11-14T10:46:30Z", "recovered": "2026-11-15T16:00:00Z"},
    {"id": "INC-0398", "started": "2026-10-02T13:00:00Z", "detected": "2026-10-02T13:20:00Z",
     "contained": "2026-10-02T14:00:00Z", "recovered": "2026-10-03T09:00:00Z"},
    {"id": "INC-0371", "started": "2026-09-10T22:00:00+02:00", "detected": "2026-09-11T07:30:00Z"},
]


def parse(ts):
    if ts.endswith("Z"):
        ts = ts[:-1] + "+00:00"
    return datetime.fromisoformat(ts)


def incident_metrics(incident):
    def minutes(a, b):
        if not incident.get(a) or not incident.get(b):
            return None
        delta = (parse(incident[b]) - parse(incident[a])).total_seconds() / 60
        return None if delta < 0 else round(delta, 1)
    return {
        "time_to_detect": minutes("started", "detected"),
        "time_to_contain": minutes("detected", "contained"),
        "time_to_recover": minutes("contained", "recovered"),
    }


def median_metric(incidents, key):
    values = [incident_metrics(i)[key] for i in incidents]
    values = [v for v in values if v is not None]
    return statistics.median(values) if values else None
`,
            tests: [
              { name: "time to detect for INC-0412 is 73.0 minutes", check: "incident_metrics(INCIDENTS[0])['time_to_detect'] == 73.0" },
              { name: "time to recover spans more than a day correctly", check: "incident_metrics(INCIDENTS[0])['time_to_recover'] == 1753.5" },
              { name: "applies the +02:00 offset when comparing", check: "incident_metrics(INCIDENTS[2])['time_to_detect'] == 690.0" },
              { name: "missing timestamps give None", check: "incident_metrics(INCIDENTS[2])['time_to_contain'] is None" },
              { name: "an end before its start gives None", check: "incident_metrics({'started': '2026-11-14T10:00:00Z', 'detected': '2026-11-14T09:00:00Z'})['time_to_detect'] is None" },
              { name: "median ignores missing values", check: "median_metric(INCIDENTS, 'time_to_detect') == 73.0 and median_metric(INCIDENTS, 'time_to_contain') == 40.75" },
            ],
            hints: [
              "Replace a trailing 'Z' with '+00:00' so fromisoformat returns an aware datetime.",
              "Use total_seconds(), not .seconds: .seconds ignores whole days.",
              "Check for missing keys with incident.get(...) before parsing, and filter out None before taking the median.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "In a review, a manager says the incident happened because an analyst did not act on an alert for 50 minutes, and proposes a written warning. The analyst was handling 400 alerts that shift.",
              prompt: "How should a blameless review handle this?",
              options: [
                "Record the delay against the analyst's name so future reviews can track the pattern",
                "Examine the alert volume and prioritisation as contributing factors to the delay",
                "Leave the delay out of the review, because discussing it might upset the analyst",
                "Issue the warning, then run the review once the disciplinary matter has been settled",
              ],
              answer: 1,
              feedback: [
                "Recording individual blame discourages honest reporting and does not fix the conditions.",
                "Correct: ask why the alert waited, such as volume and missing prioritisation, and fix those conditions.",
                "The delay is an important fact; blameless does not mean leaving facts out.",
                "Mixing discipline into the learning process makes people guarded and the review less useful.",
              ],
              explain: "Blameless reviews look at the conditions that shaped decisions. Genuine misconduct is handled separately.",
            },
            {
              type: "single",
              prompt: "Which is the best-written action item?",
              options: [
                "Improve monitoring so that we detect this sort of thing faster in future",
                "Security team to look into whether MFA might be worth enabling soon",
                "Enforce MFA for all staff accounts; owner: IT lead; due 15 Dec; verify by report",
                "Make sure everyone understands that passwords must never be reused again",
              ],
              answer: 2,
              feedback: [
                "Vague: no specific change, owner, date or way to verify.",
                "\"Look into\" and \"might\" commit to nothing, and there is no date.",
                "Correct: a specific change with an owner, a due date and a verification method.",
                "Awareness alone rarely changes behaviour and cannot be verified; the system should enforce the control.",
              ],
              explain: "Action items need a specific change, an owner, a due date and a way to verify completion.",
            },
          ],
          takeaways: [
            "Blameless reviews fix the conditions that allowed an incident and keep people reporting honestly.",
            "Separate root causes from contributing factors, and write specific, owned, dated, verifiable action items.",
            "Define time to detect, contain and recover consistently, compute them from UTC timestamps, and prefer medians.",
          ],
        },
        {
          id: "tabletop-exercises",
          title: "Designing and running tabletop exercises",
          objectives: [
            "Set clear objectives and choose a realistic scenario for a tabletop exercise",
            "Write injects that test specific decisions and capabilities",
            "Facilitate the exercise and turn observations into improvements",
          ],
          body: `A **tabletop exercise** is a discussion-based rehearsal. A small group sits together, in a room or on a call, and works through a realistic incident scenario step by step, deciding what they would do. Nothing is touched, nothing is switched off. The aim is to find gaps in the plan, the playbooks and the team's shared understanding before a real incident finds them.

## Start with objectives

An exercise without objectives becomes an interesting story with no outcome. Choose two to four things to test, for example:

- Can the team reach the incident lead's backup out of hours?
- Does everyone know who may approve taking the customer portal offline?
- Can the privacy lead make a notification decision within the 72-hour window?
- Does the compromised-account playbook cover API keys and download links?

Objectives determine the scenario, the participants and the injects.

## Scenario and injects

Base the **scenario** on a realistic risk for your organisation: a recent real incident, an incident at a similar organisation described in public guidance, or a threat from your risk register. Keep it plausible and keep the technical detail at the level the participants need.

**Injects** are new pieces of information introduced as the exercise progresses: "It is now 10:05. The SIEM raises an alert: an integration key was created by a session from an address outside staff ranges." Each inject should push the group towards a decision linked to an objective. Good injects include:

- **Escalations** that test authority and contact lists ("the incident lead is on a flight").
- **New evidence** that changes scope ("the same address also signed in to a second account").
- **External pressure** that tests communication ("a customer posts on social media that they received a suspicious email mentioning their recent order").
- **Constraints** that test trade-offs ("disabling the portal will stop all customer support during the busiest week of the year").

## Roles and ground rules

- **Facilitator:** runs the exercise, delivers injects, keeps time and asks probing questions. Ideally not a key participant.
- **Participants:** the people who would make decisions in a real incident: technical, management, communications, legal and privacy.
- **Observers and note-takers:** record decisions, questions, disagreements and gaps against the objectives.

Ground rules set the tone: it is a test of the plan, not the people; there are no wrong answers, only discoveries; answer as you would really act, using the real plan and contact lists. A typical session lasts 45 to 90 minutes.

:::warning Misconception: "A tabletop exercise is a test the team must pass"
If participants feel they are being graded, they give the answers they think are expected rather than what they would really do, and the exercise hides exactly the gaps it is meant to find. An exercise in which the team discovers that nobody knows how to revoke an integration key has succeeded. Treat gaps as the product of the exercise.
:::

## After the exercise

Hold a short **hot wash** immediately: what went well, what surprised people, what was unclear. Then write an **after-action report** within a few days that maps observations to objectives and lists improvement actions, each with an owner and due date, in the same form as post-incident action items. Track them to completion, and use the next exercise to check they worked.

:::example Illustrative: a 45-minute tabletop at a fictional retailer
Fernhill Outdoor Supply runs a tabletop based on its own credential-stuffing incident, with new twists. Objectives: test out-of-hours escalation, the revised compromised-account playbook and the notification decision. Inject 1 at minute 5: an alert about a bulk export at 02:00 on a Sunday. Inject 2 at minute 15: the on-call analyst cannot reach the incident lead. Inject 3 at minute 25: an integration key created by the same session is being used from another address. Inject 4 at minute 35: a journalist emails asking for comment. The hot wash finds that the backup incident lead's number in the plan is out of date and that nobody is sure who approves a statement to the press. Both become action items.
:::`,
          keyTerms: [
            { term: "Inject", definition: "A new piece of scenario information introduced during an exercise to prompt decisions." },
            { term: "Hot wash", definition: "A short debrief held immediately after an exercise to capture first impressions." },
            { term: "After-action report", definition: "A written summary of an exercise or incident that maps observations to objectives and lists improvement actions." },
          ],
          exercise: {
            type: "match",
            title: "Match injects to what they test",
            prompt: "Match each inject to the capability or decision it is mainly designed to test.",
            pairs: [
              ["\"The incident lead is on a long-haul flight and cannot be reached for nine hours.\"", "Delegated authority and backup contacts"],
              ["\"Email appears to be compromised; the attacker may be reading the team's messages.\"", "Out-of-band communication"],
              ["\"Logs show the exported file contained addresses for 1,204 customers.\"", "Notification decision-making"],
              ["\"A reporter asks for a statement within the hour.\"", "Public communication and approval"],
              ["\"Taking the portal offline will stop all customer support during peak season.\"", "Containment trade-offs and business impact"],
              ["\"The same API key is now being used from a second external address.\"", "Scoping and persistence handling"],
            ],
            explain:
              "Each inject is written to force a decision tied to an objective. An unreachable lead tests delegated authority; compromised email tests out-of-band channels; personal data volume tests notification; press questions test communication approval; business disruption tests containment trade-offs; new use of a key tests scoping and the removal of persistent access.",
          },
          check: [
            {
              type: "single",
              prompt: "What should determine the scenario and injects of a tabletop exercise?",
              options: [
                "The objectives: the specific decisions and capabilities to test",
                "Whatever recent attack has had the most news coverage this month",
                "The most technically complex scenario the facilitator can design for it",
                "A random choice, so that participants cannot prepare in advance for it",
              ],
              answer: 0,
              feedback: [
                "Correct: objectives decide what the exercise needs to test, and the scenario and injects serve them.",
                "News coverage may inspire a scenario, but it should still serve your objectives and risks.",
                "Complexity for its own sake distracts from testing decisions and the plan.",
                "Surprise is not the goal; exercising specific decisions against the real plan is.",
              ],
              explain: "Choose objectives first, then design a realistic scenario and injects that force decisions linked to them.",
            },
            {
              type: "scenario",
              scenario: "During a tabletop, the team discovers that nobody knows how to revoke integration API keys and the playbook does not mention them.",
              prompt: "How should the facilitator treat this?",
              options: [
                "As a failed exercise that should be repeated next month with the same scenario",
                "As an embarrassing gap that should be left out of the after-action report",
                "As a key finding, recorded with an owned action item to update the playbook",
                "As a reason to stop the exercise early and hold a training session immediately",
              ],
              answer: 2,
              feedback: [
                "Finding a gap is success, not failure; repeat only after fixing it.",
                "Hiding gaps defeats the purpose of exercising.",
                "Correct: gaps are the product of the exercise; record them and turn them into owned actions.",
                "Note it and continue; there may be more to learn in the remaining injects.",
              ],
              explain: "Tabletop exercises exist to find gaps safely. Record them and track the fixes.",
            },
          ],
          takeaways: [
            "Set two to four objectives first; they determine the scenario, participants and injects.",
            "Write injects that force decisions: escalation, new evidence, external pressure and trade-offs.",
            "Keep it no-fault, hold a hot wash, write an after-action report and track actions to completion.",
          ],
          resources: [
            { title: "UK NCSC: Incident management", url: "https://www.ncsc.gov.uk/collection/incident-management", note: "Includes guidance on exercising incident response plans" },
          ],
        },
        {
          id: "dfir-review",
          title: "Course review and where next",
          objectives: [
            "Summarise the incident response and forensic practices covered in the course",
            "Assess your own readiness using a self-check list",
            "Choose next steps for learning and practice in authorised environments",
          ],
          body: `You have followed an incident from preparation to lessons learned. This lesson pulls the threads together, gives you a self-check list and points to where you can go next.

## The course in one page

**Foundations.** An incident is an occurrence that harms or threatens systems or data, or breaks policy. NIST SP 800-61 Rev. 3 frames incident response through the CSF 2.0 functions, Govern, Identify, Protect, Detect, Respond and Recover; the classic lifecycle of preparation, detection and analysis, containment, eradication and recovery, and post-incident activity maps onto them. Preparation means an approved plan with authority and roles, tested playbooks, a jump kit and out-of-band communication. Every investigation needs documented authority and scope, and evidence is full of personal data that must be protected.

**Detection and triage.** Logs and telemetry from identity providers, applications, web servers, DNS, proxies, endpoints and cloud platforms are the raw material. They help only if clocks are synchronised, retention covers realistic discovery delays, and logs are protected and free of secrets. Triage classifies alerts, sets priority from severity, confidence and context, and describes behaviour consistently with ATT&CK. Scoping pivots from seeds to accounts, addresses and actions until nothing new appears.

**Evidence.** Collect in order of volatility, minimise and record change, hash with SHA-256 on acquisition, analyse verified working copies and keep an unbroken chain of custody with contemporaneous notes.

**Analysis.** Normalise every timestamp to UTC, correct for clock skew and merge sources into one timeline. Read host artefacts, network records and cloud audit logs with an understanding of what each can and cannot show, and correlate them carefully.

**Containment and recovery.** Contain promptly and completely, preserving evidence first and revoking every form of access. Fix the root cause, remove footholds, rebuild after deep compromise, rotate exposed secrets, restore from pre-compromise backups and monitor for return. Communicate on a rhythm, and make and record notification decisions in time, with legal advice.

**Learning.** Blameless reviews, specific action items, consistent metrics and regular tabletop exercises turn incidents into improvements.

:::warning Misconception: "DFIR skills come from learning tools"
Tools change constantly and differ between organisations. What transfers is the method: preserve before you change, write everything down in UTC, verify integrity, test hypotheses against evidence, separate facts from assessments and stay within your authority. A responder with a sound method learns a new tool in days; a responder who only knows a tool makes the same methodological mistakes in every tool.
:::

## Self-check

You are ready to contribute to a real response if you can:

- Explain to a manager where your organisation's plan gives authority to disable a customer-facing service.
- List the log sources that would show a cloud account takeover, and say how long each is kept.
- Write a parser that turns a log into structured events and flags unusual patterns over time.
- Collect a file, record its SHA-256 and custody, and verify a working copy.
- Merge three sources with different time formats into a UTC timeline.
- Write a containment checklist for a compromised account that covers sessions, keys, grants, links and MFA devices.
- Draft a caveated notification decision record and a holding statement.
- Facilitate a 45-minute tabletop with clear objectives and injects.

:::example Illustrative: a personal readiness plan
Sam, a fictional developer at a small agency, completes the course and writes a one-page plan: confirm the agency's log retention for its identity provider and hosting platform; add the missing on-call backup to the contact list; turn the account-takeover containment checklist into the agency's first playbook; and run a 45-minute tabletop with the two founders next month using the capstone scenario. Each item has a date.
:::

## Careers and practice

DFIR skills are used by security operations centre (SOC) analysts, incident responders, forensic examiners, detection engineers, threat hunters and cloud security engineers, and they make any developer or administrator more valuable during an incident. Build experience lawfully: practise on synthetic datasets like the ones in this course, build a small lab of virtual machines you own, collect and analyse your own logs, and take part in exercises your organisation runs. Never practise on systems you do not own or have written permission to use.

## Where next

- [Secure Software Development](#/course/secure-software-development) covers application security logging, vulnerability management and the vendor's side of coordinated disclosure.
- [Applied Cryptography Fundamentals](#/course/applied-cryptography-fundamentals) explains hashing, signatures and key management in depth, including how to respond to key compromise.
- [Cybersecurity Fundamentals](#/course/cybersecurity-fundamentals) is a refresher on risk, identity and privacy principles.
- [Privacy-Aware Learning Analytics](#/course/privacy-aware-learning-analytics) explores data minimisation and retention in practice.`,
          keyTerms: [
            { term: "SOC", definition: "Security operations centre: the team that monitors alerts and coordinates first response." },
            { term: "Detection engineering", definition: "Designing, testing and tuning the rules and analytics that raise security alerts." },
          ],
          exercise: {
            type: "reflect",
            title: "Assess an organisation's readiness",
            prompt: `Choose an organisation you know well: an employer, a club, a family business, or the fictional Fernhill Outdoor Supply from this course. Without accessing any system you are not authorised to use, answer from what you already know or can ask:

1. Who has authority to declare an incident and take a customer-facing service offline?
2. Which three log sources would matter most for an account takeover, and how long are they kept?
3. What out-of-band channel would responders use?
4. When was the plan last tested?

Then write the three highest-priority improvements, each as a specific action item with an owner and a due date.`,
            guidance: `A strong answer is honest about unknowns, applies the course's methods, and ends with action items that meet the standard from the post-incident review lesson.

**What a strong answer contains**

- **Authority:** a named role (not "IT") and a backup. If you do not know, that is itself a finding.
- **Log sources:** for an account takeover, typically the identity provider sign-in log, the application's audit trail and the cloud or SaaS admin audit log, with actual or estimated retention compared against how late incidents are usually discovered.
- **Out-of-band channel:** a specific channel that does not depend on the systems most likely to be compromised, plus how people verify each other.
- **Testing:** a date, or the admission that the plan has never been tested.
- **Action items:** specific, owned, dated and verifiable. Prioritised by risk, typically starting with authority and contacts, then logging gaps, then exercising.

**Example answer (abridged, for Fernhill Outdoor Supply):** "1. The incident lead (operations director), backup the CTO; but the backup's number in the plan is out of date. 2. IdP sign-ins (90 days), support portal audit trail (30 days), cloud audit log (control plane on, data access only on the exports bucket since the incident). 3. A separate messaging workspace with phone verification. 4. Last tested in the November tabletop. Actions: (a) update the backup contact and verify all numbers quarterly; owner: operations director; due 20 Dec. (b) Extend the portal audit trail to 365 days; owner: platform lead; due 31 Jan. (c) Run a tabletop on a ransomware scenario; owner: security lead; due 28 Feb."`,
          },
          check: [
            {
              type: "scenario",
              scenario: "A learner wants to practise memory and disk analysis after the course. A friend suggests practising on old laptops at a local repair shop, which still contain customers' data.",
              prompt: "What is the best advice?",
              options: [
                "Use the shop's laptops, but only look at system files rather than any personal documents",
                "Use virtual machines you own, loaded with synthetic or published practice datasets",
                "Use the laptops, since the data is old and the customers are unlikely to ever find out",
                "Ask the shop owner verbally, then go ahead with the laptops if they say it is probably fine",
              ],
              answer: 1,
              feedback: [
                "You still have no authority from the data's owners, and system files contain personal data too.",
                "Correct: practise only on systems and data you own or are explicitly authorised to use.",
                "Whether anyone finds out is irrelevant; this would expose other people's personal data without authority.",
                "The shop owner cannot authorise access to customers' personal data for your training.",
              ],
              explain: "Build skills lawfully on systems you own, synthetic data and authorised exercises.",
            },
            {
              type: "single",
              prompt: "Which habit transfers most reliably between DFIR tools and organisations?",
              options: [
                "Memorising one forensic suite's keyboard shortcuts and menus",
                "Preserving and hashing evidence before change, with UTC notes",
                "Always deciding to reimage affected systems before investigating",
                "Using the same alert thresholds that a previous employer used",
              ],
              answer: 1,
              feedback: [
                "Tool-specific knowledge is useful but does not transfer when the tool changes.",
                "Correct: sound method works with any tool and in any organisation.",
                "Reimaging first destroys evidence and is not always appropriate.",
                "Thresholds depend on each environment's normal behaviour and must be tuned locally.",
              ],
              explain: "Method transfers: preserve, document in UTC, verify integrity, test hypotheses and stay within authority.",
            },
          ],
          takeaways: [
            "Incident response is a cycle: prepare, detect, analyse, contain, recover, communicate and improve.",
            "Sound method (preserve, document in UTC, verify, test hypotheses, stay within authority) matters more than any tool.",
            "Keep practising lawfully on synthetic data, your own lab and authorised exercises.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "debug",
            prompt: "This function should return the number of minutes from detection to containment. It gives wrong answers for incidents that last more than a day. Which line is the bug?",
            language: "python",
            code: `from datetime import datetime

def time_to_contain(detected, contained):
    delta = contained - detected
    return delta.seconds / 60`,
            answerLine: 5,
            fix: `    return delta.total_seconds() / 60`,
            explain: "timedelta.seconds holds only the seconds part within the last day (0 to 86,399); whole days are stored separately in .days. total_seconds() returns the full duration.",
          },
          {
            type: "order",
            prompt: "Put these steps for running a tabletop exercise in order.",
            items: [
              "Agree objectives with the exercise sponsor",
              "Write the scenario and injects that serve the objectives",
              "Brief participants on roles and no-fault ground rules",
              "Run the exercise, delivering injects and recording decisions",
              "Hold a hot wash immediately afterwards",
              "Write the after-action report and track action items",
            ],
            explain: "Objectives drive the design; participants need ground rules before starting; observations are captured immediately in the hot wash and then formalised in an after-action report with owned actions.",
          },
          {
            type: "scenario",
            scenario: "A team's time-to-contain improved sharply after leadership began judging teams on it. Reviews show several incidents were marked contained before all attacker-created keys were revoked.",
            prompt: "What does this illustrate?",
            options: [
              "That time to contain is a useless metric and should be removed from every incident report",
              "That a metric used as a target can be gamed, so it needs clear definitions and review",
              "That faster containment always reflects genuinely better incident response performance",
              "That containment times should be compared between teams rather than tracked over time",
            ],
            answer: 1,
            feedback: [
              "The metric is useful when defined clearly and checked; the problem is how it was used.",
              "Correct: a target based on a number invites declaring containment early. Pair metrics with clear definitions and review.",
              "The evidence shows the improvement was partly illusory.",
              "Comparing teams keeps the same pressure to declare containment early; the fix is a clear definition and review.",
            ],
            explain: "Define metrics precisely, apply them consistently and pair them with narrative so they are not gamed.",
          },
          {
            type: "multi",
            prompt: "Which are contributing factors, rather than the root cause, in the Fernhill incident described in this module? Select all that apply.",
            options: [
              "A detection rule that ran hourly instead of continuously",
              "A support role able to export every customer record at once",
              "Download links that stayed valid for 24 hours",
              "Staff accounts could sign in with a reused password and no MFA",
              "No alert on failed logins across many accounts from one address",
            ],
            answers: [0, 1, 2, 4],
            feedback: [
              "Correct: it delayed detection but did not enable the takeover.",
              "Correct: it increased the impact once the account was compromised.",
              "Correct: it extended the attacker's access to the exported file.",
              "This is the root cause: the weakness that made the takeover possible.",
              "Correct: an earlier alert might have led to faster detection, but its absence did not cause the takeover.",
            ],
            explain: "The root cause enabled the incident (password-only sign-in with a reused password). Contributing factors made it slower to detect, larger or longer-lasting.",
          },
          {
            type: "single",
            prompt: "Why do many teams report the median time to detect across incidents instead of the mean?",
            options: [
              "Because the median is easier to compute in spreadsheets",
              "Because the mean is not allowed in security reporting",
              "Because one very long incident can distort the mean",
              "Because the median always produces a smaller value",
            ],
            answer: 2,
            feedback: [
              "Both are easy to compute; ease is not the reason.",
              "There is no such rule.",
              "Correct: the median is robust to outliers, such as one intrusion found months later.",
              "The median can be larger or smaller than the mean; the point is robustness.",
            ],
            explain: "Medians resist distortion by outliers, which are common in incident durations.",
          },
          {
            type: "scenario",
            scenario: "You are designing a tabletop to test whether the privacy lead can make a GDPR notification decision in time. The current draft has six injects, all about malware analysis on a single laptop.",
            prompt: "What change would best serve the objective?",
            options: [
              "Add more malware detail so that the technical team has enough to discuss",
              "Add injects that reveal personal data volume and require a notification decision",
              "Remove the privacy lead so that the technical participants can move through faster",
              "Keep the draft as it is and ask the privacy lead to observe quietly without speaking",
            ],
            answer: 1,
            feedback: [
              "More technical detail does not test the notification decision.",
              "Correct: injects must force the decision the objective is testing, with the clock running.",
              "Removing the person whose decision you want to test defeats the objective.",
              "An observer who makes no decisions is not being tested.",
            ],
            explain: "Injects should push participants towards the decisions linked to the exercise's objectives.",
          },
        ],
      },
    },
  ],
  project: {
    title: "Investigate a synthetic incident",
    brief: `You are the incident responder for **Fernhill Outdoor Supply Ltd**, a fictional online retailer of camping equipment with 40 staff. Customer support staff use a web portal at \`support.example.com\` to view customer orders and, for some roles, export customer lists. The portal signs staff in through the company's identity provider and stores exports in a cloud storage bucket called \`fernhill-exports\`, handing the user a download link that stays valid for 24 hours. Payment cards are handled entirely by an external payment provider and are never stored by Fernhill.

**Authorised environment only.** Everything in this capstone is synthetic. Work only with the data below, on your own machine, using code you write. Do not look up, scan, contact or test any of the addresses or domains in it: they are reserved documentation values and do not belong to anyone. In real work, only ever investigate or collect from systems you own or have written permission to examine.

## What you know at the start

- **10:05:00 UTC, 14 November 2026:** the SIEM raises an alert from an hourly batch rule: "Integration API key created by a session from an address outside staff ranges."
- **10:20 UTC:** the on-call analyst, sec.oncall, declares an incident and notifies the incident lead.
- **10:38-10:47 UTC:** containment actions are taken (they appear in the logs).
- **10:52 UTC:** the analyst confirms that a customer export file was downloaded from an external address. The privacy lead is informed at 10:55 UTC.
- Staff office addresses are in 192.0.2.0/24. The portal application server's internal address is 10.0.4.12.
- j.alvarez, a support team lead, says she worked from home that morning on her own laptop and first signed in at about 09:58 UTC. She admits she used the same password on a hobby forum that announced a breach last month. She is not enrolled in MFA.
- The integration API key \`int-key-7731\` was created through the portal and lets its holder call \`/api/v1/customers\`.
- The customer export contains names, email addresses, postal addresses and order history for 1,204 customers.

## Evidence files

Copy each block exactly into a file with the name shown, ending with a single newline after the last line. These are your evidence items E-001 to E-003.

**auth.log** (identity provider, times in UTC)

\`\`\`text
2026-11-14T08:52:01Z idp-01 auth: result=FAIL user=a.chen src=203.0.113.45 method=password reason=bad_password
2026-11-14T08:52:03Z idp-01 auth: result=FAIL user=b.osei src=203.0.113.45 method=password reason=bad_password
2026-11-14T08:52:05Z idp-01 auth: result=FAIL user=c.ward src=203.0.113.45 method=password reason=bad_password
2026-11-14T08:52:07Z idp-01 auth: result=FAIL user=d.kim src=203.0.113.45 method=password reason=bad_password
2026-11-14T08:52:09Z idp-01 auth: result=FAIL user=j.alvarez src=203.0.113.45 method=password reason=bad_password
2026-11-14T08:52:11Z idp-01 auth: result=FAIL user=e.novak src=203.0.113.45 method=password reason=bad_password
2026-11-14T08:52:14Z idp-01 auth: result=FAIL user=f.haddad src=203.0.113.45 method=password reason=unknown_user
2026-11-14T08:52:16Z idp-01 auth: result=FAIL user=g.silva src=203.0.113.45 method=password reason=bad_password
2026-11-14T08:53:40Z idp-01 auth: result=FAIL user=a.chen src=203.0.113.46 method=password reason=bad_password
2026-11-14T08:53:42Z idp-01 auth: result=FAIL user=b.osei src=203.0.113.46 method=password reason=bad_password
2026-11-14T08:53:44Z idp-01 auth: result=SUCCESS user=j.alvarez src=203.0.113.46 method=password mfa=not_enrolled session=s-91c4
2026-11-14T08:53:46Z idp-01 auth: result=FAIL user=c.ward src=203.0.113.46 method=password reason=mfa_required
2026-11-14T08:53:48Z idp-01 auth: result=FAIL user=d.kim src=203.0.113.46 method=password reason=bad_password
2026-11-14T09:10:12Z idp-01 auth: result=SUCCESS user=a.chen src=192.0.2.10 method=password mfa=passkey session=s-22b0
2026-11-14T09:58:30Z idp-01 auth: result=SUCCESS user=j.alvarez src=198.51.100.77 method=password mfa=not_enrolled session=s-a3e8
2026-11-14T10:38:00Z idp-01 auth: result=SUCCESS user=sec.oncall src=192.0.2.20 method=password mfa=security_key session=s-c010
2026-11-14T10:41:05Z idp-01 admin: action=disable_user target=j.alvarez actor=sec.oncall src=192.0.2.20
2026-11-14T10:41:20Z idp-01 admin: action=revoke_sessions target=j.alvarez actor=sec.oncall src=192.0.2.20 sessions=2
\`\`\`

**web-access.log** (support portal, an extract: some login requests are omitted; server local time with offset; the last field is a non-secret session reference, not the session token)

\`\`\`text
203.0.113.45 - - [14/Nov/2026:09:52:01 +0100] "POST /login HTTP/1.1" 401 312 "-" "SyntheticClient/1.0" sid=-
203.0.113.45 - - [14/Nov/2026:09:52:09 +0100] "POST /login HTTP/1.1" 401 312 "-" "SyntheticClient/1.0" sid=-
203.0.113.45 - - [14/Nov/2026:09:52:16 +0100] "POST /login HTTP/1.1" 401 312 "-" "SyntheticClient/1.0" sid=-
203.0.113.46 - - [14/Nov/2026:09:53:40 +0100] "POST /login HTTP/1.1" 401 312 "-" "SyntheticClient/1.0" sid=-
203.0.113.46 - j.alvarez [14/Nov/2026:09:53:44 +0100] "POST /login HTTP/1.1" 302 0 "-" "SyntheticClient/1.0" sid=s-91c4
203.0.113.46 - j.alvarez [14/Nov/2026:09:54:10 +0100] "GET /dashboard HTTP/1.1" 200 5120 "-" "Mozilla/5.0 (X11; Linux x86_64)" sid=s-91c4
203.0.113.46 - j.alvarez [14/Nov/2026:09:55:02 +0100] "GET /customers?page=1 HTTP/1.1" 200 8840 "-" "Mozilla/5.0 (X11; Linux x86_64)" sid=s-91c4
203.0.113.46 - j.alvarez [14/Nov/2026:09:55:30 +0100] "GET /customers/export?format=csv&scope=all HTTP/1.1" 302 0 "-" "Mozilla/5.0 (X11; Linux x86_64)" sid=s-91c4
203.0.113.46 - j.alvarez [14/Nov/2026:10:02:47 +0100] "GET /admin/integrations HTTP/1.1" 200 3310 "-" "Mozilla/5.0 (X11; Linux x86_64)" sid=s-91c4
203.0.113.46 - j.alvarez [14/Nov/2026:10:03:05 +0100] "POST /admin/integrations/keys HTTP/1.1" 201 188 "-" "Mozilla/5.0 (X11; Linux x86_64)" sid=s-91c4
192.0.2.10 - a.chen [14/Nov/2026:10:10:12 +0100] "POST /login HTTP/1.1" 302 0 "-" "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" sid=s-22b0
192.0.2.10 - a.chen [14/Nov/2026:10:12:00 +0100] "GET /tickets?status=open HTTP/1.1" 200 6021 "-" "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" sid=s-22b0
198.51.100.200 - int-key-7731 [14/Nov/2026:10:31:00 +0100] "GET /api/v1/customers?limit=500 HTTP/1.1" 200 96410 "-" "SyntheticClient/1.0" sid=-
198.51.100.200 - int-key-7731 [14/Nov/2026:10:31:09 +0100] "GET /api/v1/customers?limit=500&offset=500 HTTP/1.1" 200 96388 "-" "SyntheticClient/1.0" sid=-
198.51.100.200 - int-key-7731 [14/Nov/2026:10:31:17 +0100] "GET /api/v1/customers?limit=500&offset=1000 HTTP/1.1" 200 39950 "-" "SyntheticClient/1.0" sid=-
198.51.100.77 - j.alvarez [14/Nov/2026:10:58:30 +0100] "POST /login HTTP/1.1" 302 0 "-" "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)" sid=s-a3e8
198.51.100.77 - j.alvarez [14/Nov/2026:10:59:02 +0100] "GET /tickets?assigned=me HTTP/1.1" 200 4410 "-" "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)" sid=s-a3e8
192.0.2.20 - sec.oncall [14/Nov/2026:11:43:10 +0100] "POST /admin/integrations/keys/int-key-7731/revoke HTTP/1.1" 200 64 "-" "Mozilla/5.0 (X11; Linux x86_64)" sid=s-c010
198.51.100.200 - int-key-7731 [14/Nov/2026:11:50:02 +0100] "GET /api/v1/customers?limit=500 HTTP/1.1" 401 96 "-" "SyntheticClient/1.0" sid=-
\`\`\`

**cloud-audit.jsonl** (cloud provider audit log for the \`fernhill-exports\` bucket, times in UTC; data-access logging is enabled on this bucket)

\`\`\`text
{"time":"2026-11-14T08:55:31Z","event":"PutObject","bucket":"fernhill-exports","key":"exports/customers-20261114-085530.csv","principal":"role/support-portal-app","src":"10.0.4.12","bytes":231168,"result":"Success"}
{"time":"2026-11-14T08:55:33Z","event":"GetObject","bucket":"fernhill-exports","key":"exports/customers-20261114-085530.csv","principal":"presigned:role/support-portal-app","src":"203.0.113.46","bytes":231168,"result":"Success"}
{"time":"2026-11-14T10:46:30Z","event":"PutBucketPolicy","bucket":"fernhill-exports","principal":"user/sec.oncall","src":"192.0.2.20","detail":"deny GetObject unless source is 10.0.0.0/8","result":"Success"}
{"time":"2026-11-14T11:02:15Z","event":"GetObject","bucket":"fernhill-exports","key":"exports/customers-20261114-085530.csv","principal":"presigned:role/support-portal-app","src":"203.0.113.46","bytes":0,"result":"AccessDenied"}
\`\`\`

## What to produce

Write Python on your own machine to parse and correlate the three files, then produce the deliverables listed in the requirements. Write every time in UTC. Separate facts from assessments throughout, and treat legal points as general information to be confirmed by counsel.

Some lessons used this incident as an example. Do not reuse their wording as your answer. Cite log lines or facts in this brief for every root cause, contributing factor, containment judgement and notification decision, add at least one contributing factor or missed action that the lessons did not mention, and write a tabletop whose injects differ from the one in the tabletop lesson.`,
    requirements: [
      "Triage notes for the 10:05 UTC alert: classification, severity and priority with reasons, ATT&CK techniques for the observed behaviour, and the first scoping questions",
      "An evidence register for E-001 to E-003 with SHA-256 digests you computed, sources, collector and UTC times, plus a chain-of-custody log showing at least two transfers with hash verification. You are the collector; real transfers between your own folders count (for example, collector to read-only evidence folder, then evidence folder to analysis copy), recorded with the actual times you made them",
      "A Python script that parses all three files, converts every timestamp to UTC and prints one merged, sorted timeline; the web log's +0100 times must be converted correctly",
      "A key-events timeline from first failed login to the last denied access, with each entry referencing its source line",
      "A scope and impact assessment covering affected accounts (including any whose password is shown to be compromised), attacker addresses, persistence, data categories and record counts, with facts and assessments labelled",
      "A containment and recovery plan that evaluates the actions actually taken, identifies anything missed, and covers root-cause fixes, credential rotation and monitoring for return",
      "A notification decision memo applying GDPR Articles 33 and 34 at a conceptual level, with the 72-hour deadline calculated from a stated awareness time, caveated as not legal advice",
      "A blameless post-incident review with root cause, contributing factors, what went well, metrics (time to detect, time to contain) and at least four owned, dated action items",
      "A 45-minute tabletop exercise plan based on this incident, with objectives, roles, at least four timed injects and evaluation criteria",
    ],
    milestones: [
      {
        id: "triage-evidence",
        title: "Triage and evidence handling",
        description: "Write triage notes for the alert, save the three evidence files, compute their SHA-256 digests in Python with hashlib, and build the evidence register and custody log.",
        checks: [
          "Each file's SHA-256 is recorded and matches the reference digest in the evidence integrity test, and re-hashing a copy produces the same digest",
          "The register gives each item an ID, description, source, collector and UTC time",
          "The custody log has no gaps: each transfer starts from the previous holder",
          "Triage notes classify the alert and name at least two ATT&CK techniques with reasons",
        ],
      },
      {
        id: "timeline-scope",
        title: "Timeline and scope",
        description: "Parse and merge the logs into a UTC timeline, pivot from the attacker addresses, and write the scope and impact assessment.",
        checks: [
          "The web log entry for the export appears at 08:55:30 UTC, three seconds before the storage download",
          "The login anchor event (08:53:44 UTC) appears in both the identity provider and web logs",
          "The assessment identifies j.alvarez as compromised and explains why c.ward's password must also be treated as compromised",
          "The assessment distinguishes the attacker's addresses from j.alvarez's legitimate home address, with reasons",
          "Record counts are reconciled: the export holds 1,204 records, and the three paged API calls (limit 500, offsets 0, 500 and 1000) are consistent with the same 1,204",
        ],
      },
      {
        id: "respond-communicate",
        title: "Containment, recovery and notification",
        description: "Evaluate the containment actions in the logs, write the recovery plan and draft the notification decision memo.",
        checks: [
          "The plan confirms that the account, sessions, API key and download link were all addressed, using log evidence such as the denied access at 11:02:15 UTC and the 401 at 10:50:02 UTC",
          "The plan includes enforcing MFA, rotating any credentials the attacker could have used, and alerting on the attacker's behaviour",
          "The memo states the awareness time used, the resulting 72-hour deadline, the data categories and the reasoning on high risk",
        ],
      },
      {
        id: "learn-exercise",
        title: "Review and tabletop",
        description: "Write the blameless post-incident review with metrics and action items, and design the 45-minute tabletop exercise.",
        checks: [
          "Time to detect and time to contain are computed with stated definitions and UTC timestamps",
          "Root cause and contributing factors are separated, and no individual is blamed",
          "Every action item has an owner, a due date and a way to verify it",
          "The tabletop plan has objectives, roles, at least four timed injects and evaluation criteria",
          "The review and tabletop go beyond the lesson examples: at least one new evidenced factor or missed action, and injects not used in the lesson",
        ],
      },
    ],
    testCases: [
      {
        name: "Evidence integrity",
        steps: "Compare your three digests with the reference values below. Then copy one evidence file to a new folder, run your hashing code on the copy, and compare with the register.",
        expected: "With LF line endings and one final newline, the SHA-256 digests are: auth.log ca2b30a714c609102d9f7c1ed0f3530b60fb00fade05ad57ec74e55b1373e082; web-access.log cfe4e594f5fd2465c1f86c992d42cb4087c9127be86538151ffe6ddd278e9f3a; cloud-audit.jsonl 0c6e1f66d0f00cae369b58c34e7ce115d3b68408600f101516e7d94ec4dd5a43. If yours differ, check for CRLF line endings or a missing or extra final newline. The copy matches the register exactly. Changing a single character in the copy produces a completely different digest, which your verification code reports as a mismatch.",
      },
      {
        name: "Time zone conversion",
        steps: "Run your timeline script and find the web log line for POST /admin/integrations/keys.",
        expected: "It appears at 2026-11-14T09:03:05Z, after the export (08:55:30Z) and before the alert (10:05:00Z).",
      },
      {
        name: "Burst detection",
        steps: "Run a failed-login burst check (five or more failures within 60 seconds per source) over auth.log.",
        expected: "203.0.113.45 is flagged. 203.0.113.46 has four failures within 60 seconds, so it is flagged only at a threshold of four; your notes explain why it is still attacker infrastructure (the same pattern and the compromised login).",
      },
      {
        name: "Metrics",
        steps: "Compute time to detect from the first failed login to the alert, and time to contain from the alert to the last containment action.",
        expected: "Time to detect is 72 min 59 s (about 73.0 minutes); time to contain is 41 min 30 s (10:05:00Z to 10:46:30Z). Your review states these definitions.",
      },
      {
        name: "Notification deadline",
        steps: "State the awareness time you chose and calculate the 72-hour point.",
        expected: "For example, awareness at 10:52 UTC on 14 November gives a deadline of 10:52 UTC on 17 November. The memo explains why that moment was chosen and notes that counsel confirms the approach.",
      },
    ],
    rubric: [
      {
        criterion: "Evidence handling",
        levels: {
          excellent: "Complete register with verified SHA-256 digests, gap-free custody log and contemporaneous notes in UTC; any deviation is explained openly.",
          proficient: "Register and custody log are complete with minor omissions, such as a missing purpose for one transfer.",
          developing: "Hashes are missing or unverified, or custody has unexplained gaps.",
        },
      },
      {
        criterion: "Analysis and timeline",
        levels: {
          excellent: "Script produces a correct merged UTC timeline; anchor events are verified; scope covers both compromised passwords, the API key, the download link and record counts, with facts and assessments separated.",
          proficient: "Timeline is correct and scope is mostly complete, missing one secondary finding such as c.ward's exposed password.",
          developing: "Time zones are mishandled or scope is limited to the first account and address.",
        },
      },
      {
        criterion: "Containment, recovery and notification",
        levels: {
          excellent: "Containment is evaluated against log evidence; recovery fixes the root cause and rotates all exposed credentials; the notification memo applies Articles 33 and 34 with a reasoned risk assessment, correct deadline and legal caveat.",
          proficient: "Plan and memo are sound but one element, such as monitoring for return or the reasons for the risk level, is thin.",
          developing: "Containment relies on address blocks, or the memo omits the deadline or the risk assessment.",
        },
      },
      {
        criterion: "Learning and exercising",
        levels: {
          excellent: "Blameless review separates root cause from contributing factors, supports each with log lines or brief facts, adds a factor or missed action the lessons did not mention, reports correctly defined metrics and has specific, owned, dated action items; the tabletop has clear objectives and its own injects that force decisions.",
          proficient: "Review and tabletop are complete, with some action items or injects lacking specificity.",
          developing: "Review assigns blame, lacks action items or mostly repeats the lesson examples, or the tabletop has no objectives.",
        },
      },
      {
        criterion: "Authorisation and professional practice",
        levels: {
          excellent: "All work stays within the synthetic dataset and the learner's own machine; personal data handling is proportionate; legal points are caveated.",
          proficient: "Work stays within the dataset; caveats are present but brief.",
          developing: "The write-up suggests actions outside the authorised scope, such as contacting or probing the attacker's addresses.",
        },
      },
    ],
    estimatedMinutes: 540,
    stretch: [
      "Write a detection rule in pseudocode that would have alerted within five minutes of the integration-key creation, and test it against the synthetic logs",
      "Extend your timeline script to output CSV with a column linking each event to its evidence ID and line number",
      "Write the after-action report for your tabletop after running it with two or three colleagues or friends",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario: "At 23:40 an analyst confirms that an attacker is using a compromised administrator account to change payroll bank details. The plan says the incident lead must approve disabling administrator accounts. The incident lead and the named backup both answer their phones.",
        prompt: "What should happen next?",
        options: [
          "The analyst disables the account without telling anyone, to avoid alerting the attacker",
          "The lead approves disabling the account after evidence is exported, and the scribe records it",
          "The analyst waits until the morning shift so that the full team can discuss it together",
          "The analyst emails the whole IT department to ask whether anyone objects to disabling it",
        ],
        answer: 1,
        feedback: [
          "Acting outside the agreed authority causes confusion, and the plan already provides a fast route.",
          "Correct: authority is exercised quickly, evidence is preserved and the decision is recorded.",
          "Waiting lets the fraud continue for hours.",
          "Email may be compromised and a broad request slows the decision.",
        ],
        explain: "Follow the plan's authority, act promptly to stop harm, preserve evidence first and record decisions.",
      },
      {
        type: "multi",
        prompt: "A credential-stuffing attack against a staff portal is suspected. Which sources would most directly help confirm it and identify any successful logins? Select all that apply.",
        options: [
          "Identity provider sign-in logs",
          "Web server access logs for the login endpoint",
          "The portal's application audit trail",
          "Archived backup tapes from last year",
          "Physical network topology diagrams",
        ],
        answers: [0, 1, 2],
        feedback: [
          "Correct: they record each attempt, its result and the source.",
          "Correct: they show the volume and pattern of POST requests to the login page.",
          "Correct: it shows what a successful session then did.",
          "Year-old backups do not contain recent login activity.",
          "Topology helps understand the environment but does not record logins.",
        ],
        explain: "Authentication, web access and application audit logs record attempts, outcomes and subsequent actions.",
      },
      {
        type: "scenario",
        scenario: "An alert fires: \"user signed in from two countries within 20 minutes\". Enrichment shows the user signed in from the office, then through the company's approved VPN, whose exit point is abroad. No other unusual activity followed.",
        prompt: "How should the alert be classified, and what follows?",
        options: [
          "True positive; disable the account and reset its password immediately as a precaution",
          "Benign true positive; add the approved VPN exit addresses to the rule as context",
          "False positive; rewrite the rule's logic, because it matched the wrong behaviour",
          "Unclassifiable; escalate to the incident lead and declare a major incident to be safe",
        ],
        answer: 1,
        feedback: [
          "The activity was authorised; disabling the account would disrupt a legitimate user.",
          "Correct: the rule detected what it was designed to detect, but the activity was authorised. Context fixes the noise.",
          "The rule matched exactly the pattern it was written for; it lacks context about the VPN, not correct logic.",
          "Enrichment has already explained the alert; escalation would waste the lead's time.",
        ],
        explain: "Benign true positives call for context such as approved VPN ranges, not a rewrite of the rule's logic.",
      },
      {
        type: "order",
        prompt: "Put these evidence sources in RFC 3227 order of volatility, most volatile first.",
        items: [
          "Memory and the process table",
          "Temporary file systems",
          "Disk",
          "Remote logging and monitoring data",
          "Archival media",
        ],
        explain: "RFC 3227 lists memory and process data before temporary file systems, then disk, then remote logs, with archival media last because it changes least.",
      },
      {
        type: "single",
        prompt: "A firewall log's SHA-256 matches the evidence register, but the log has no entries for 40 minutes in which the cloud audit log shows activity. What should you conclude?",
        options: [
          "The copy is unchanged since it was hashed, so the gap was already there at that point",
          "The match shows that no traffic crossed the firewall during those 40 minutes",
          "The digest in the register must be wrong, because a log with a gap cannot match it",
          "The cloud audit log must have been altered, because the firewall log is verified",
        ],
        answer: 0,
        feedback: [
          "Correct: the hash rules out later changes only. Record the gap and look for its cause and for other sources that cover the period.",
          "A hash says nothing about completeness. Logging may have failed, or entries may have been removed before collection.",
          "A file that was incomplete when it was hashed still matches its own digest.",
          "A match on one file says nothing about whether another source was altered. The two logs may simply record different things.",
        ],
        explain: "A matching hash proves the data is unchanged since it was hashed. It cannot explain a gap that existed at collection, so corroborate with other sources.",
      },
      {
        type: "debug",
        prompt: "This function is meant to convert Common Log Format timestamps to UTC. Which line is wrong?",
        language: "python",
        code: `from datetime import datetime, timezone

def to_utc(ts):
    dt = datetime.strptime(ts, "%d/%b/%Y:%H:%M:%S %z")
    return dt.replace(tzinfo=timezone.utc)`,
        answerLine: 5,
        fix: `    return dt.astimezone(timezone.utc)`,
        explain: "replace(tzinfo=...) relabels the time as UTC without converting it, so 09:55:30 +0100 wrongly becomes 09:55:30 UTC. astimezone(timezone.utc) converts it to 08:55:30 UTC.",
      },
      {
        type: "fill",
        prompt: "The RFC titled *Guidelines for Evidence Collection and Archiving*, which describes the order of volatility, is RFC ____.",
        accept: ["3227", "RFC 3227", "rfc3227"],
        explain: "RFC 3227 (2002) sets out evidence-collection principles, including the order of volatility.",
      },
      {
        type: "scenario",
        scenario: "A VPN gateway log shows a connection from 198.51.100.23 at `2026-11-20T15:20:06-05:00`. Your collection notes say the gateway's clock was 10 seconds fast. The identity provider, whose clock was accurate, records a sign-in from the same address at `2026-11-20T20:19:59Z`.",
        prompt: "Once both times are normalised and corrected, how do the two events relate?",
        options: [
          "The VPN connection came about 5 hours before the sign-in",
          "The VPN connection came about 7 seconds after the sign-in",
          "The VPN connection came about 3 seconds before the sign-in",
          "The VPN connection came about 17 seconds after the sign-in",
        ],
        answer: 2,
        feedback: [
          "This compares the raw clock readings and ignores the -05:00 offset.",
          "This converts to UTC but leaves out the 10-second clock correction.",
          "Correct: 15:20:06-05:00 is 20:20:06 UTC, and subtracting 10 seconds for the fast clock gives 20:19:56 UTC.",
          "This adds the 10 seconds. A fast clock shows a later time than the true one, so you subtract.",
        ],
        explain: "Convert to UTC with the recorded offset, then subtract the measured skew of a fast clock: 20:20:06 becomes 20:19:56 UTC, three seconds before 20:19:59 UTC.",
      },
      {
        type: "scenario",
        scenario: "An attacker took over a staff mailbox, registered their own phone for MFA and self-service password reset, and added a forwarding rule. The team deleted the rule, reset the password and revoked all sessions. The next morning the attacker completes a self-service password reset and signs in again.",
        prompt: "Which gap in containment let the attacker back in?",
        options: [
          "The forwarding rule was deleted before its settings were exported",
          "The phone that the attacker registered was left on the account",
          "The password was reset before the active sessions were revoked",
          "The attacker's address was not blocked at the network firewall",
        ],
        answer: 1,
        feedback: [
          "That loses evidence of what the attacker did, but it does not give them a way to sign in.",
          "Correct: the registered phone let them approve a new password reset. Review MFA and recovery methods and remove unknown ones.",
          "Both steps were completed, so their order does not explain a new sign-in the next morning.",
          "An address block is easy to evade, and the reset worked because the attacker held a registered device.",
        ],
        explain: "Contain every form of access: sessions, tokens, keys, grants, links, and MFA and recovery methods the attacker registered.",
      },
      {
        type: "code",
        prompt: "Complete the line so the chain-of-custody check compares transfer times numerically.",
        language: "javascript",
        code: `const time = Date.____(t.at);
if (previousTime !== null && time < previousTime) problems.push("time:" + i);`,
        accept: ["parse"],
        explain: "Date.parse returns milliseconds since the epoch for an ISO 8601 string, which can be compared numerically.",
      },
      {
        type: "scenario",
        scenario: "Under the GDPR, a controller became aware at 10:52 UTC on Saturday 14 November that a personal data breach is likely to result in a risk to customers. The investigation is still determining whether all 1,204 records were downloaded.",
        prompt: "What is the appropriate notification approach?",
        options: [
          "Notify by Monday morning, because weekends do not count towards the deadline",
          "Notify the authority without undue delay, where feasible by 10:52 UTC on 17 November",
          "Wait until the exact number of downloaded records is known, then notify with complete facts",
          "Do not notify, because the 72-hour window only starts once the investigation is closed",
        ],
        answer: 1,
        feedback: [
          "The 72 hours are not limited to working days.",
          "Correct: notification is due without undue delay and, where feasible, within 72 hours of awareness, with phased updates allowed.",
          "Waiting for complete facts risks missing the deadline; phased notification exists for this.",
          "The period runs from awareness of the breach, not from the end of the investigation.",
        ],
        explain: "Article 33 runs from awareness and allows information in phases. Confirm the approach with legal counsel; this is not legal advice.",
      },
      {
        type: "single",
        prompt: "A post-incident review finds that an analyst missed an alert during a shift with 400 alerts. What is the most useful action item?",
        options: [
          "Remind analysts to read alerts with care; owner: SOC lead; due 15 Dec",
          "Add the analyst's name to a list of missed alerts",
          "Rank alerts by asset; owner: SOC lead; due 15 Dec; verify by report",
          "Require analysts to clear the whole queue hourly; verify by weekly report",
        ],
        answer: 2,
        feedback: [
          "An owner and a date do not help here: a reminder leaves the conditions that caused the miss unchanged.",
          "Naming individuals is blame, which discourages reporting.",
          "Correct: it changes the system that made the miss likely, and has an owner, a due date and a check.",
          "An unrealistic target with 400 alerts per shift will be met by cutting corners.",
        ],
        explain: "Blameless reviews fix conditions: alert volume, prioritisation and tooling. Each action needs an owner, a due date and a way to verify it.",
      },
      {
        type: "multi",
        prompt: "Which elements make a tabletop exercise effective? Select all that apply.",
        options: [
          "Two to four clear objectives",
          "Injects that force specific decisions",
          "No-fault ground rules",
          "Scoring each participant's individual performance",
          "An after-action report with owned actions",
          "A scenario chosen at random",
        ],
        answers: [0, 1, 2, 4],
        feedback: [
          "Correct: objectives drive the design.",
          "Correct: injects should push participants to decisions linked to objectives.",
          "Correct: people must feel safe to say what they would really do.",
          "Scoring individuals makes people perform rather than reveal gaps.",
          "Correct: findings only matter if they are turned into tracked improvements.",
          "The scenario should be chosen to serve the objectives and reflect realistic risks, not picked at random.",
        ],
        explain: "Objectives, decision-forcing injects, a no-fault setting and tracked follow-up make tabletops useful.",
      },
      {
        type: "short",
        prompt: "In the capstone incident, pivoting from j.alvarez's account returns two sign-in addresses. 203.0.113.46 signed in at 08:53 UTC during a burst of failures across many accounts, then exported every customer record and created an API key, which was later used from 198.51.100.200. 198.51.100.77 signed in at 09:58 UTC and opened only her own tickets; she says she first signed in from home at about that time. Explain how you would decide which addresses belong to the attacker, and why it matters for containment and reporting.",
        modelAnswer: "Pivoting from a compromised account returns every address it used, including the owner's. I would treat each as a lead and attribute it using evidence: 203.0.113.46 signed in during a burst of failures across many accounts, exported every customer record and created an API key, so I would attribute it to the attacker, along with 198.51.100.200, which used that key. The home address logged in at 09:58 UTC, consistent with her statement that she first signed in from home then, and opened only her own tickets. I would confirm the user agent in the web log against her laptop. I would record the reasoning for each attribution. It matters because blocking or reporting the owner's address would mislead the scope, and the impact assessment and any notification must describe the attacker's access accurately. All of her sessions still had to be revoked because her password was compromised.",
        keyPoints: [
          "Pivot results are leads, not conclusions",
          "Attribute using corroborating evidence such as timing, behaviour, user agent and the owner's statement",
          "Record the reasoning for each attribution",
          "Accurate attribution keeps scope, containment and notification correct",
        ],
      },
    ],
  },
};
