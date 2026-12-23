export default {
  id: "learning-content-interoperability",
  code: "DFA-0786",
  track: "Educational Technology",
  version: 1,
  status: "published",
  title: "Learning Content Interoperability",
  subtitle: "Make content, tools and data move between learning platforms",
  summary: "Learn how SCORM, xAPI, cmi5, LTI 1.3, QTI, Common Cartridge, OneRoster and Caliper let content, tools and data move between platforms, and build working prototypes of their key mechanisms.",
  description: `A school or company rarely runs one learning system. Content comes from authoring tools and publishers, assessments come from specialist engines, rosters come from a student information system, and the whole set changes every few years. Interoperability standards are what let those pieces be swapped without rebuilding everything, and what stop an institution's content and data from being locked inside one vendor's product.

This course takes the main standards apart and shows you how each one works on the wire. You will read a SCORM manifest, write a mock SCORM runtime that enforces the specification's call order and error codes, map SCORM 1.2 statuses to SCORM 2004, parse a cmi5 launch, validate an LTI 1.3 launch token's claims, build Assignment and Grade Services scores, and audit QTI items and OneRoster files for portability. Every exercise runs in your browser with synthetic data.

The last module turns that knowledge into decisions: how conformance and certification differ, which open test tools to use, how to handle version mismatches, and how to write interoperability requirements for procurement. The capstone asks you to deliver a working prototype and an integration plan, with a standards decision matrix, for a fictional college.`,
  school: "education",
  level: "intermediate",
  audience: "Developers, learning technologists and platform administrators who integrate or procure learning platforms, tools and content.",
  updated: "2026-12",
  tags: [
    "interoperability",
    "scorm",
    "scorm 2004",
    "xapi",
    "cmi5",
    "lti",
    "lti advantage",
    "qti",
    "common cartridge",
    "oneroster",
    "caliper",
    "lms",
    "edtech standards",
    "procurement",
  ],
  skills: [
    "Read and construct SCORM content package manifests",
    "Implement and test a SCORM runtime API that follows the specification's call order and error codes",
    "Map tracking data between SCORM 1.2, SCORM 2004 and xAPI",
    "Parse cmi5 launches and check statements against cmi5 rules",
    "Validate LTI 1.3 launch claims and explain the security checks around them",
    "Evaluate standards support and write interoperability requirements for procurement",
  ],
  objectives: [
    "Explain which interoperability problem each major learning standard solves and choose the right one for a requirement",
    "Construct and inspect SCORM manifests, distinguishing SCOs from assets and organizations from resources",
    "Implement a mock SCORM 2004 runtime API that enforces initialisation order and returns the specified error codes",
    "Design a documented mapping from SCORM 1.2 lesson status to SCORM 2004 completion and success status",
    "Implement validation of LTI 1.3 launch claims and describe the signature, nonce and state checks that must surround it",
    "Audit QTI items, cartridges and OneRoster files for features that may not transfer between systems",
    "Evaluate products with conformance evidence, test tools and a weighted standards decision matrix",
  ],
  prerequisites: {
    courses: ["learning-platform-basics", "learning-event-data-models"],
    knowledge: [
      "JavaScript objects, arrays, functions and JSON (the javascript-fundamentals course covers these)",
      "Basic HTTP concepts: requests, responses, headers, query strings and redirects",
    ],
  },
  resources: [
    {
      title: "LTI Core Specification 1.3 (1EdTech)",
      url: "https://www.imsglobal.org/spec/lti/v1p3/",
      note: "The primary specification for LTI 1.3 launches, messages and claims",
    },
    {
      title: "1EdTech Security Framework 1.0",
      url: "https://www.imsglobal.org/spec/security/v1p0/",
      note: "OIDC login, id_token validation and OAuth 2.0 client credentials used by LTI Advantage",
    },
    {
      title: "cmi5 specification (AICC GitHub)",
      url: "https://github.com/AICC/CMI-5_Spec_Current",
      note: "The cmi5 specification: launch, course structure and cmi5 defined statements",
    },
    {
      title: "xAPI specification 1.0.3 (ADL GitHub)",
      url: "https://github.com/adlnet/xAPI-Spec",
      note: "Statement data model and LRS communication; links to xAPI 2.0",
    },
    {
      title: "SCORM Run-Time Reference (scorm.com)",
      url: "https://scorm.com/scorm-explained/technical-scorm/run-time/run-time-reference/",
      note: "Secondary source by Rustici Software: SCORM 1.2 and 2004 data model elements and error codes",
    },
    {
      title: "SCORM 2004 4th Edition Test Suite (ADL GitHub)",
      url: "https://github.com/adlnet/SCORM-2004-4ed-Test-Suite",
      note: "ADL's conformance test suite source, including the data model reference implementation",
    },
    {
      title: "QTI 3.0 overview (1EdTech)",
      url: "https://www.imsglobal.org/spec/qti/v3p0/oview",
      note: "Question and Test Interoperability 3.0 documents and conformance",
    },
    {
      title: "OneRoster (1EdTech)",
      url: "https://www.1edtech.org/standards/oneroster",
      note: "Rostering, gradebook and resource exchange between systems",
    },
    {
      title: "1EdTech Product Directory",
      url: "https://site.imsglobal.org/certifications",
      note: "Search for products certified against 1EdTech standards",
    },
  ],
  glossary: [
    {
      term: "Interoperability",
      definition: "The ability of systems from different vendors to exchange content, data or control and use it correctly without custom work for each pair.",
    },
    {
      term: "Vendor lock-in",
      definition: "A situation where switching supplier is so costly, because content or data only works in one product, that you are effectively stuck.",
    },
    {
      term: "SCORM",
      definition: "Sharable Content Object Reference Model: ADL's packaging and runtime standard for web content launched and tracked by an LMS. The main versions are 1.2 and 2004.",
    },
    {
      term: "SCO",
      definition: "Sharable Content Object: a launchable resource in a SCORM package that communicates with the LMS through the runtime API.",
    },
    {
      term: "Asset",
      definition: "A SCORM resource that the LMS can deliver but that does not call the runtime API, such as a static page or a PDF.",
    },
    {
      term: "imsmanifest.xml",
      definition: "The manifest at the root of a SCORM, Common Cartridge or QTI package that lists its organizations, resources and files.",
    },
    {
      term: "Runtime API",
      definition: "The JavaScript object an LMS exposes to SCORM content (API in 1.2, API_1484_11 in 2004) for reading and writing tracking data.",
    },
    {
      term: "xAPI",
      definition: "Experience API: a specification for recording learning activity as JSON statements sent to a Learning Record Store. Version 2.0 is IEEE 9274.1.1-2023.",
    },
    {
      term: "LRS",
      definition: "Learning Record Store: a service that receives, stores and returns xAPI statements.",
    },
    {
      term: "cmi5",
      definition: "A specification that defines how an LMS launches xAPI content, which statements that content must send and how completion is decided.",
    },
    {
      term: "AU",
      definition: "Assignable unit: in cmi5, a piece of content launched from an LMS that is the unit of tracking.",
    },
    {
      term: "LTI",
      definition: "Learning Tools Interoperability: 1EdTech's standard for securely launching an external tool from a platform. The current version is 1.3.",
    },
    {
      term: "Platform",
      definition: "In LTI, the system that launches tools, usually an LMS. Older LTI versions called it the tool consumer.",
    },
    {
      term: "Tool",
      definition: "In LTI, the external application that the platform launches. Older LTI versions called it the tool provider.",
    },
    {
      term: "id_token",
      definition: "The signed JSON Web Token a platform sends to a tool in an LTI 1.3 launch, carrying the launch claims.",
    },
    {
      term: "JWKS",
      definition: "JSON Web Key Set: a published list of public keys used to verify JWT signatures, selected by key ID (kid).",
    },
    {
      term: "LTI Advantage",
      definition: "The package of three services built on LTI 1.3: Deep Linking, Assignment and Grade Services, and Names and Role Provisioning Services.",
    },
    {
      term: "QTI",
      definition: "Question and Test Interoperability: 1EdTech's standard for exchanging assessment items, tests and results.",
    },
    {
      term: "Common Cartridge",
      definition: "1EdTech's standard for packaging a course's content, links, assessments and LTI links so it can be imported into another platform.",
    },
    {
      term: "OneRoster",
      definition: "1EdTech's standard for exchanging rosters, and in version 1.2 gradebook and resource data, as CSV files or a REST API.",
    },
    {
      term: "Caliper Analytics",
      definition: "1EdTech's standard for describing learning activity as JSON-LD events grouped into profiles.",
    },
    {
      term: "Conformance",
      definition: "Meeting the requirements a specification states. Certification is a formal, independently tested claim of conformance.",
    },
  ],
  modules: [
    {
      id: "why-interoperability",
      title: "Why interoperability matters",
      summary: "The problems standards solve, the map of the main learning standards, and how layers and versions decide whether two products really work together.",
      lessons: [
        {
          id: "interoperability-problem",
          title: "The interoperability problem: lock-in, reuse, integration and portability",
          objectives: [
            "Describe four problems that learning interoperability standards address",
            "Calculate how a shared standard changes the number of integrations an institution needs",
            "Explain why \"supports the standard\" is not the same as \"works with our systems\"",
          ],
          body: `A learning platform is never alone. A college's learning management system (LMS) launches content bought from publishers, quizzes built in an assessment engine, video from a media service and simulations from a specialist vendor. Rosters arrive from the student information system (SIS). Grades leave for the registry. Activity data flows to an analytics warehouse. Every one of those arrows is an integration, and every integration either follows a shared standard or is custom code that someone has to build and maintain.

## Four problems standards solve

**Vendor lock-in.** If your 900 courses only run inside one LMS because they use its private format, switching LMS means rebuilding them. The supplier knows this, and so does your finance office. Standards lower the cost of leaving, which keeps suppliers honest even if you never leave.

**Content reuse.** A packaged module about lab safety should run in the LMS of every faculty that licenses it. A packaging and runtime standard lets the author build once and the publisher sell to many platforms.

**Tool integration.** Teachers want to add a coding sandbox or a peer-review tool to a course without the IT team writing a connector for each one. A launch standard lets any conforming tool plug into any conforming platform, with the user's identity and role passed securely.

**Data portability.** Learners' results, completion records and activity history should outlive any one product. If records are stored in a documented, standard format, they can move to a new system or be combined with data from other systems.

## Worked example: counting integrations

:::example Five platforms, eight tools
A university group runs 5 platforms (two LMSs, a MOOC platform, a workplace learning system and a mobile app) and wants each to use 8 tools.

- **Without a shared standard**, every platform–tool pair needs its own connector: 5 × 8 = **40 integrations**, each with its own authentication, data mapping and upgrade schedule.
- **With a shared launch standard**, each platform implements it once and each tool implements it once: 5 + 8 = **13 implementations**.

Adding a ninth tool costs 5 more custom connectors in the first world and 1 implementation in the second.
:::

The formula generalises: point-to-point integration grows as *m* × *n*, a shared standard as *m* + *n*. That is the economic argument for every standard in this course.

\`\`\`javascript
function integrationCount(platforms, tools, shared) {
  return shared ? platforms + tools : platforms * tools;
}
integrationCount(5, 8, false); // 40
integrationCount(5, 8, true);  // 13
\`\`\`

## What interoperability is not

:::warning Common mistake
"The product supports SCORM" or "the tool is LTI compliant" is a starting point, not a guarantee. Standards have versions (SCORM 1.2 and SCORM 2004 behave differently), optional features (an LTI tool may or may not use grade passback), and different roles (a product can *export* a format without being able to *import* it). Two products that both "support the standard" may still not support the same parts of it.
:::

Interoperability is also not the same as integration. Integration is making two particular systems work together. Interoperability is designing them so that *any* conforming partner works, which is a stronger and more valuable property.

## Where you will meet this: an LMS migration

The moment interoperability is tested is usually a migration. An institution moving from one LMS to another discovers which courses were built with standard packages (they import), which used proprietary quiz formats (they need conversion), and which third-party tools used a standard launch (they reconnect with a new registration) or a bespoke plug-in (they must be rebuilt). Teams who asked interoperability questions at procurement time find migrations far cheaper. Module 7 turns those questions into a checklist.

## Interoperability and learners

Standards are not only an IT concern. When a learner transfers between programmes, their completion records should travel with them. When a teacher's favourite tool is replaced, their materials should survive. Treating content and records as portable assets, rather than as data trapped in a product, is part of treating learners' work with respect. Throughout this course, every example uses synthetic learners such as \`learner-0042\`; real learner data belongs only in properly governed systems.`,
          keyTerms: [
            {
              term: "Interoperability",
              definition: "The ability of systems from different vendors to exchange content, data or control and use it correctly without pair-specific custom work.",
            },
            {
              term: "Vendor lock-in",
              definition: "Dependence on one supplier because content or data only works in its product, making switching very costly.",
            },
            {
              term: "Point-to-point integration",
              definition: "A custom connector between one specific pair of systems; the number of connectors grows as m × n.",
            },
            {
              term: "Data portability",
              definition: "The ability to move records such as results and activity history to another system in a usable form.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Which interoperability problem is this?",
            prompt: "Each situation describes a pain that a standard could reduce. Classify it by the main problem it shows.",
            categories: ["Vendor lock-in", "Content reuse", "Tool integration", "Data portability"],
            items: [
              {
                text: "Leaving the current LMS would mean rebuilding 600 courses stored in its private quiz format.",
                category: "Vendor lock-in",
              },
              {
                text: "The supplier raises its renewal price, knowing the college's content cannot run anywhere else.",
                category: "Vendor lock-in",
              },
              {
                text: "A publisher wants one fire-safety module to run in every customer's LMS without separate builds.",
                category: "Content reuse",
              },
              {
                text: "A faculty wants to share a statistics unit with a partner university that uses a different platform.",
                category: "Content reuse",
              },
              {
                text: "Teachers want to add a coding sandbox to their courses, and the sandbox should know who is a teacher.",
                category: "Tool integration",
              },
              {
                text: "Each new assessment tool currently needs IT to write a bespoke connector and single sign-on set-up.",
                category: "Tool integration",
              },
              {
                text: "A learner transferring programmes needs their completion records to move to the new department's system.",
                category: "Data portability",
              },
              {
                text: "The analytics team wants activity records from three platforms in one consistent format.",
                category: "Data portability",
              },
            ],
            explain: "Lock-in is about the cost of leaving a supplier. Reuse is about one piece of content running in many platforms. Tool integration is about launching external applications with identity and role. Portability is about records moving between systems in a usable form.",
          },
          check: [
            {
              type: "single",
              prompt: "A network of 4 platforms wants to use 10 tools. How many implementations are needed if every platform and tool implements one shared launch standard?",
              options: ["14", "10", "4", "40"],
              answer: 0,
              feedback: [
                "Correct: each platform implements the standard once (4) and each tool implements it once (10).",
                "10 counts only the tools; each platform must also implement the standard.",
                "4 counts only the platforms; each tool must also implement the standard.",
                "40 is the number of point-to-point connectors without a standard (4 × 10).",
              ],
              explain: "With a shared standard, the work grows as m + n rather than m × n.",
            },
            {
              type: "scenario",
              scenario: "A vendor's datasheet says \"Fully LTI compliant\". Your college needs the tool to send grades back to the LMS gradebook.",
              prompt: "What is the best next step?",
              options: [
                "Accept the claim, because grade passback is part of LTI compliance",
                "Ask which LTI version and services it supports, and ask for evidence or a test launch",
                "Reject the tool, because a datasheet claim is not evidence of anything",
                "Build a custom grade connector first, so the project does not depend on the vendor's LTI support",
              ],
              answer: 1,
              feedback: [
                "Grade passback is a separate service (Assignment and Grade Services) that a tool may not implement, so \"LTI compliant\" does not promise it.",
                "Correct: compliance claims need a version, the specific services and evidence such as certification or a test launch.",
                "Claims are often true but incomplete; the right response is to verify the version and services, not to dismiss the tool.",
                "Building custom code before checking the standard route throws away the benefit of the standard and adds a connector you must maintain.",
              ],
              explain: "Standards have versions and optional parts. Always ask which ones, and test.",
            },
          ],
          takeaways: [
            "Standards address four problems: vendor lock-in, content reuse, tool integration and data portability.",
            "A shared standard turns m × n custom integrations into m + n implementations.",
            "\"Supports the standard\" is incomplete until you know the version, the optional features and the role (import, export, launch).",
          ],
        },
        {
          id: "standards-map",
          title: "A map of the learning standards",
          objectives: [
            "Name the organisation responsible for each major learning standard",
            "Match SCORM, xAPI, cmi5, LTI, QTI, Common Cartridge, OneRoster and Caliper to the problem each solves",
            "Explain why several standards are often combined in one platform",
          ],
          body: `Most learning standards come from two organisations. The **Advanced Distributed Learning (ADL) Initiative**, part of the US Department of Defense, created SCORM and xAPI. **1EdTech Consortium** (called IMS Global Learning Consortium until it renamed itself in May 2022) publishes LTI, QTI, Common Cartridge, OneRoster and Caliper. The cmi5 specification grew out of the aviation industry's AICC community; its current text lives in the AICC repository on GitHub, and ADL maintains open test tools for it.

You will see both "IMS" and "1EdTech" in specification URLs and older documents. They refer to the same organisation.

## One question per standard

The fastest way to remember the map is to ask what each standard moves between systems.

| Standard | What moves | Between | Typical question it answers |
|---|---|---|---|
| SCORM 1.2 / 2004 | Packaged web content and its tracking data | Content package and LMS, inside the browser | "Can this course module run and report completion in our LMS?" |
| xAPI | Activity statements | Any software and a Learning Record Store (LRS) | "Can we record learning that happens outside the LMS?" |
| cmi5 | xAPI content launched from an LMS | LMS and assignable units | "Can we use xAPI but keep LMS-style launch, enrolment and completion?" |
| LTI 1.3 and LTI Advantage | A secure launch with identity, role and context, plus services | Platform (LMS) and external tool | "Can teachers add this tool and get grades back?" |
| QTI | Assessment items, tests and results | Authoring tools, item banks and delivery engines | "Can we move our question bank to a new assessment system?" |
| Common Cartridge | A whole course: content, links, assessments, LTI links | One platform's export and another's import | "Can a publisher ship a course that imports into any LMS?" |
| OneRoster | Rosters, and in 1.2 gradebook and resource data | Student information system and learning platforms | "Who is enrolled in which class, and where do grades go?" |
| Caliper Analytics | Learning activity events in JSON-LD | Learning tools and an event store | "Can tools describe activity in a shared vocabulary for analytics?" |

## Combining standards

Real platforms use several standards at once, because each covers a different arrow in the system diagram. A typical college LMS might:

- import publisher courses as Common Cartridge, including QTI quizzes and LTI links inside them
- run SCORM packages from compliance training
- launch a dozen LTI 1.3 tools and receive grades through Assignment and Grade Services
- receive class lists from the SIS through OneRoster
- send activity data to an analytics store as xAPI statements or Caliper events

:::example Following one learner's afternoon
Amara (synthetic, \`learner-0042\`) is enrolled in Biology 101. Her enrolment arrived from the SIS through **OneRoster**. She opens a lab simulation, which the LMS launches as an **LTI 1.3** tool, and the tool later posts her score through **Assignment and Grade Services**. She then completes a safety module packaged as **SCORM 2004**, and the LMS records completion. Her end-of-unit quiz was imported from a publisher's **Common Cartridge**, which carried the questions as **QTI**. Meanwhile, the simulation records her detailed steps as **xAPI** statements in an LRS. Six standards, one afternoon, no custom connectors.
:::

## Where xAPI and Caliper overlap

xAPI and Caliper both describe learning activity as JSON. They come from different organisations and use different models: xAPI statements are built around actor, verb and object, while Caliper events are typed by profile (such as Assessment or Media) and serialised as JSON-LD. A platform may support one, both or neither. This course's sibling, [Learning Event Data Models](#/course/learning-event-data-models), covers both models in depth; here you only need to know where they sit on the map.

:::warning One standard does not replace another
xAPI does not replace LTI, and LTI does not replace SCORM. They solve different problems. xAPI records *what happened*; it does not launch a tool securely or package content. LTI launches a tool and passes identity; it does not package content for offline import. Choosing one standard "instead of" another usually means you have misread which arrow you are trying to draw.
:::

## Real-world application

When you evaluate a product, draw the arrows first: what content, data or control must move, from where to where? Then write the standard next to each arrow. The gaps, arrows with no standard or with mismatched versions, are your integration risks.`,
          keyTerms: [
            {
              term: "ADL Initiative",
              definition: "Advanced Distributed Learning, a US Department of Defense programme that created SCORM and xAPI.",
            },
            {
              term: "1EdTech Consortium",
              definition: "The standards body (formerly IMS Global Learning Consortium, renamed in May 2022) that publishes LTI, QTI, Common Cartridge, OneRoster and Caliper.",
            },
            {
              term: "LRS",
              definition: "Learning Record Store: a service that receives, stores and returns xAPI statements.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match each standard to the problem it solves",
            prompt: "Match each standard to the integration problem it was designed for.",
            pairs: [
              [
                "SCORM",
                "Running packaged web content inside an LMS and reporting its completion and score",
              ],
              [
                "xAPI",
                "Recording learning activity from any software as statements in a Learning Record Store",
              ],
              [
                "cmi5",
                "Launching xAPI content from an LMS with defined enrolment, launch and completion rules",
              ],
              [
                "LTI 1.3",
                "Securely launching an external tool with the user's identity, role and course context",
              ],
              [
                "QTI",
                "Moving assessment items and tests between authoring, banking and delivery systems",
              ],
              [
                "OneRoster",
                "Exchanging class rosters and grades between a student information system and learning platforms",
              ],
            ],
            explain: "Each standard covers one kind of movement: SCORM packages and tracks content in the browser, xAPI records activity, cmi5 brings LMS launch rules to xAPI, LTI launches tools, QTI moves assessments and OneRoster moves rosters.",
          },
          check: [
            {
              type: "multi",
              prompt: "Which of these standards are published by 1EdTech? Select all that apply.",
              options: ["LTI", "xAPI", "QTI", "OneRoster", "SCORM"],
              answers: [0, 2, 3],
              feedback: [
                "Yes: LTI is a 1EdTech standard.",
                "No: xAPI comes from the ADL Initiative; version 2.0 is also an IEEE standard.",
                "Yes: QTI is a 1EdTech standard.",
                "Yes: OneRoster is a 1EdTech standard.",
                "No: SCORM comes from the ADL Initiative.",
              ],
              explain: "1EdTech publishes LTI, QTI, Common Cartridge, OneRoster and Caliper. ADL created SCORM and xAPI.",
            },
            {
              type: "scenario",
              scenario: "A teacher wants to add an external peer-review application to a course so that students sign in automatically and the teacher sees an instructor view.",
              prompt: "Which standard fits this arrow best?",
              options: ["Common Cartridge", "SCORM 2004", "LTI 1.3", "QTI"],
              answer: 2,
              feedback: [
                "Common Cartridge packages a course for import. It can contain LTI links, but the launch itself is LTI.",
                "SCORM runs packaged content inside the LMS; it does not launch a separate application with roles.",
                "Correct: LTI launches an external tool with identity, role and context.",
                "QTI moves assessment items; it does not launch applications.",
              ],
              explain: "Identity, role and context passed to an external application is exactly what LTI is for.",
            },
          ],
          takeaways: [
            "ADL created SCORM and xAPI; 1EdTech (formerly IMS Global) publishes LTI, QTI, Common Cartridge, OneRoster and Caliper; cmi5 is maintained in the AICC repository.",
            "Ask what each standard moves, and between which systems.",
            "Real platforms combine several standards, one per arrow in the system diagram.",
          ],
          resources: [
            {
              title: "1EdTech: IMS Global becomes 1EdTech",
              url: "https://www.1edtech.org/article/ims-global-learning-consortium-becomes-1edtech-consortium",
              note: "Announcement of the name change",
            },
          ],
        },
        {
          id: "layers-and-versions",
          title: "Layers, versions and profiles: what \"compatible\" really means",
          objectives: [
            "Identify the data model, binding, protocol and conformance layers of a standard",
            "Explain how versions and optional features create incompatibilities",
            "Implement a check that compares required standards and versions against what a product supports",
          ],
          body: `When two products both claim a standard but still fail to work together, the cause is almost always one of three things: they implement different **layers**, different **versions**, or different **optional parts**. Learning to see those three dimensions turns vague "compatibility" into questions you can test.

## The layers of a standard

Most interoperability specifications define some or all of these layers:

1. **Information or data model.** What things exist and what their fields mean. SCORM's \`cmi.score.scaled\`, LTI's \`roles\` claim and OneRoster's \`enrollment\` are data model definitions.
2. **Binding.** How the model is written down: XML, JSON, JSON-LD, CSV or JavaScript calls. OneRoster defines both a CSV binding and a REST binding of the same model.
3. **Protocol or runtime.** How the parties talk: function calls in a browser (SCORM), HTTP requests to an LRS (xAPI), OpenID Connect redirects and signed tokens (LTI 1.3).
4. **Conformance.** Which requirements are mandatory, how they are tested and what a product may claim. 1EdTech specifications use the RFC 2119 keywords MUST, SHOULD and MAY, so "SHOULD" really means "recommended, not required".

A product can be strong on one layer and weak on another. An authoring tool may write perfect QTI XML (binding) but use an interaction type the receiving system does not render (data model coverage).

## Versions break compatibility

Versions of the same standard are often not compatible with one another:

- **SCORM 1.2** (2001) and **SCORM 2004** use different JavaScript API names, different function names and different data model elements. SCORM 2004 itself has editions: the 2nd (July 2004), 3rd (2006) and 4th (2009).
- **LTI 1.3** replaced the OAuth 1.0a signing of LTI 1.1 with OpenID Connect and signed JSON Web Tokens. 1EdTech ended support for LTI 1.0, 1.1, 1.1.1, 1.1.2, 1.2 and 2.0 on 30 June 2022.
- **OneRoster 1.2** requires OAuth 2.0 client credentials for its REST binding and removed the OAuth 1.0a signing that 1.1 used.
- **QTI 3.0** renamed XML elements (for example \`qti-assessment-item\` instead of QTI 2's \`assessmentItem\`), so a QTI 2.1 parser will not read QTI 3 files.

## Profiles and optional features

A **profile** narrows a standard for a community or purpose: it may make optional fields mandatory, restrict vocabularies or drop features. QTI 3 conformance, for example, has Basic and Advanced levels. LTI Advantage is a named bundle of services on top of LTI 1.3. When a requirement says "supports QTI 3", ask "at which level, and as an authoring, import, export or delivery application?"

## Worked example: a compatibility gap check

You can make these questions mechanical. Represent what a product supports as a map from standard to versions, and what you need as a list:

\`\`\`javascript
const lmsSupports = { scorm: ["1.2"], lti: ["1.3"], qti: ["2.1"] };
const needs = [
  { standard: "scorm", version: "2004-4th" },
  { standard: "lti", version: "1.3" },
  { standard: "oneroster", version: "1.2" },
];
// Gaps: scorm@2004-4th (wrong version), oneroster@1.2 (missing entirely)
\`\`\`

The LMS "supports SCORM", yet the package you need is SCORM 2004 4th Edition. It "supports QTI", but you never asked for QTI. And it does not mention OneRoster at all. Writing needs as standard–version pairs exposes both kinds of gap.

:::warning Versions are not minimums
Treating a version as a minimum ("supports 1.2, so it supports later versions") is wrong for most learning standards. A SCORM 1.2 runtime does not expose the SCORM 2004 API at all, and a QTI 2.1 importer cannot read QTI 3 XML. Unless a specification promises backward compatibility, compare versions exactly.
:::

## Real-world application

Interoperability requirements in a procurement document should name the standard, the version, the role and any profile or service, for example: "The platform MUST import SCORM 2004 4th Edition packages and track completion_status and success_status" rather than "MUST support SCORM". The exercise below is the core of a tool you will extend in the capstone.`,
          keyTerms: [
            {
              term: "Binding",
              definition: "The concrete representation of a data model, such as XML, JSON, CSV or a set of API calls.",
            },
            {
              term: "Profile",
              definition: "A documented narrowing of a standard for a purpose, for example making optional fields required or limiting vocabularies.",
            },
            {
              term: "RFC 2119 keywords",
              definition: "MUST, SHOULD and MAY (and their negatives), used in specifications to mark required, recommended and optional behaviour.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Find the compatibility gaps",
            prompt: `Write \`compatibilityGaps(needs, supports)\`.

- \`needs\` is an array of \`{ standard, version }\` objects.
- \`supports\` is an object mapping a standard name to an array of supported version strings.
- Compare standard names case-insensitively (trim spaces), and compare versions exactly after trimming.
- Return an array of strings in the form \`"standard@version"\` (standard in lower case) for every need that is not supported, in the order the needs were given, without duplicates.`,
            starter: `function compatibilityGaps(needs, supports) {
  // Return "standard@version" for each unmet need
  return [];
}`,
            solution: `function compatibilityGaps(needs, supports) {
  const table = {};
  Object.keys(supports).forEach(function (name) {
    table[name.trim().toLowerCase()] = supports[name].map(function (v) { return String(v).trim(); });
  });
  const gaps = [];
  needs.forEach(function (need) {
    const name = need.standard.trim().toLowerCase();
    const version = String(need.version).trim();
    const versions = table[name] || [];
    const key = name + "@" + version;
    if (versions.indexOf(version) === -1 && gaps.indexOf(key) === -1) gaps.push(key);
  });
  return gaps;
}`,
            tests: [
              {
                name: "finds a wrong version and a missing standard",
                check: "JSON.stringify(compatibilityGaps([{standard:'scorm',version:'2004-4th'},{standard:'lti',version:'1.3'},{standard:'oneroster',version:'1.2'}], {scorm:['1.2'], lti:['1.3']})) === JSON.stringify(['scorm@2004-4th','oneroster@1.2'])",
              },
              {
                name: "returns an empty array when everything is supported",
                check: "compatibilityGaps([{standard:'LTI',version:'1.3'}], {lti:['1.1','1.3']}).length === 0",
              },
              {
                name: "matches names case-insensitively and trims",
                check: "compatibilityGaps([{standard:' QTI ',version:' 3.0 '}], {Qti:['3.0']}).length === 0",
              },
              {
                name: "does not report the same gap twice",
                check: "JSON.stringify(compatibilityGaps([{standard:'cmi5',version:'1'},{standard:'CMI5',version:'1'}], {})) === JSON.stringify(['cmi5@1'])",
              },
            ],
            hints: [
              "Build a lookup object with lower-cased, trimmed keys before you loop over the needs.",
              "Use indexOf on the supported versions array; a missing standard gives an empty array.",
              "Check whether the key is already in your result before pushing it.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "An LMS supports SCORM 1.2 only. What happens when you upload a SCORM 2004 package that looks for API_1484_11?",
              options: [
                "The LMS automatically translates the 2004 calls into their SCORM 1.2 equivalents",
                "It works, because SCORM 2004 is backward compatible with 1.2",
                "The package is rejected because SCORM 2004 has no manifest",
                "The content cannot find the 2004 API, so nothing is tracked",
              ],
              answer: 3,
              feedback: [
                "Some products add translation layers, but the standard does not require one; you cannot assume it.",
                "Versions of SCORM are not backward compatible at the API level: 2004 uses a different object and different function names.",
                "Both SCORM 1.2 and 2004 packages have an imsmanifest.xml, so a missing manifest is not the issue.",
                "Correct: the versions use different API objects and functions, so the content finds nothing to talk to, even if its pages display.",
              ],
              explain: "SCORM 1.2 and 2004 expose different API objects, so version mismatches break tracking.",
            },
          ],
          takeaways: [
            "Standards have layers (data model, binding, protocol, conformance), and a product can be strong on one and weak on another.",
            "Versions of learning standards are usually not interchangeable; compare them exactly.",
            "Write requirements as standard, version, role and profile, never just \"supports X\".",
          ],
          resources: [
            {
              title: "LTI security announcement and deprecation schedule (1EdTech)",
              url: "https://www.1edtech.org/lti-security-announcement-and-deprecation-schedule",
              note: "End of support for LTI 1.0–1.2 and 2.0, and the deprecation of OAuth 1.0a",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Which statement best describes interoperability, as distinct from integration?",
            options: [
              "Any conforming partner works, not only one specific pair",
              "Exporting data to a spreadsheet that every system can open",
              "Writing a custom connector so that two specific systems exchange data",
              "Buying all products from one vendor's suite so that they work together",
            ],
            answer: 0,
            feedback: [
              "Correct: interoperability is a property that holds for any conforming partner.",
              "A spreadsheet export may help portability, but nothing standard defines what its columns mean, so each import is still custom work.",
              "That is integration: it connects one specific pair and must be rebuilt for every new partner.",
              "Single-vendor suites can work together without being interoperable with anything outside the suite.",
            ],
            explain: "Interoperability means any conforming partner works; integration connects one pair.",
          },
          {
            type: "fill",
            prompt: "With 6 platforms and 9 tools, point-to-point integration needs 54 connectors, while a shared standard needs ____ implementations.",
            accept: ["15", "fifteen"],
            explain: "Each platform and each tool implements the standard once: 6 + 9 = 15.",
          },
          {
            type: "multi",
            prompt: "Which questions should you ask before accepting a claim that a product \"supports QTI\"? Select all that apply.",
            options: [
              "Which conformance level or certification does it hold?",
              "Can it import, export, author or deliver, or only some of these?",
              "Which QTI version?",
              "Does it store items as XML files?",
              "Is QTI listed on the product's datasheet?",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes: QTI 3 conformance has Basic and Advanced levels, and certification is independent evidence.",
              "Yes: support for one role does not imply the others.",
              "Yes: QTI 2.x and 3.0 use different XML element names.",
              "No: every QTI version is XML, so the answer tells you nothing about which version, role or level is supported.",
              "No: the datasheet is the claim you are checking, so it cannot also be the evidence.",
            ],
            explain: "Version, role and conformance level together define what support really means.",
          },
          {
            type: "scenario",
            scenario: "A school district wants every learning tool to know which pupils are in which class, using data from the student information system, without teachers typing lists.",
            prompt: "Which standard addresses this most directly?",
            options: [
              "Common Cartridge",
              "OneRoster",
              "SCORM",
              "xAPI",
            ],
            answer: 1,
            feedback: [
              "Common Cartridge packages course content for import; it carries no class membership.",
              "Correct: OneRoster exchanges rosters between a SIS and learning platforms.",
              "SCORM packages and tracks content; it does not deliver rosters.",
              "xAPI records activity; it does not define class membership.",
            ],
            explain: "Rostering between the SIS and platforms is OneRoster's purpose.",
          },
          {
            type: "order",
            prompt: "Put the layers of a specification in the order a specification typically defines them, from the most abstract to the most concrete.",
            items: [
              "Information or data model (what things exist and what fields mean)",
              "Binding (how the model is written: XML, JSON, CSV)",
              "Protocol or runtime (how the parties exchange it)",
              "Conformance (which requirements must be met and how they are tested)",
            ],
            explain: "A model is defined first, then written in a binding, exchanged by a protocol, and finally tested for conformance.",
          },
          {
            type: "short",
            prompt: "Your manager says: \"Our LMS supports SCORM 1.2, so it will run any SCORM course we buy.\" Explain why this is risky and what you would check.",
            modelAnswer: "SCORM 1.2 and SCORM 2004 are different versions with different API objects, functions and data models, so a 1.2-only LMS cannot track a 2004 package. I would ask each supplier which SCORM version and edition their packages use, test a sample package in our LMS, and write the exact version into the purchasing requirements.",
            keyPoints: [
              "SCORM versions are not interchangeable (different API and data model)",
              "Check the version and edition of each package",
              "Test a real package before buying",
              "Put exact versions in requirements",
            ],
          },
        ],
      },
    },
    {
      id: "scorm-packaging-and-runtime",
      title: "SCORM packaging and the 1.2 runtime",
      summary: "How a SCORM package is structured, how content finds the LMS's API object, and how the SCORM 1.2 runtime and data model work.",
      lessons: [
        {
          id: "scorm-content-packaging",
          title: "SCORM content packaging: the manifest, organizations and resources",
          objectives: [
            "Describe the structure of imsmanifest.xml: metadata, organizations, items, resources and files",
            "Distinguish a SCO from an asset",
            "Resolve a manifest's default organization into an ordered launch list",
          ],
          body: `SCORM (Sharable Content Object Reference Model) is a set of specifications from the ADL Initiative. It answers two questions: how do you package web content so any LMS can import it, and how does that content talk to the LMS once it runs? This lesson covers the first question, the **Content Aggregation Model**. The next two cover the runtime.

## The package

A SCORM package is a zip file, which the specification calls a Package Interchange File (PIF). At its root sits one file that the LMS reads first: the manifest, \`imsmanifest.xml\`. If the manifest is not at the root, the LMS will not find it. Everything else (HTML, JavaScript, images, media) can live in folders.

The manifest has two halves that you must keep apart in your head:

- **Organizations** describe the *structure the learner sees*: a tree of items with titles, like a table of contents.
- **Resources** describe the *files that exist*: which HTML page launches, which files it needs, and whether it is a SCO or an asset.

Items point to resources with an \`identifierref\` attribute. A resource can be used by several items, and an item that only groups other items (a chapter heading) has no \`identifierref\` at all.

## Worked example: a two-lesson package

\`\`\`xml
<manifest identifier="org.example.lab-safety" version="1.0"
          xmlns="http://www.imsglobal.org/xsd/imscp_v1p1"
          xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_v1p3">
  <!-- schemaLocation and other namespace declarations omitted for brevity -->
  <metadata>
    <schema>ADL SCORM</schema>
    <schemaversion>2004 4th Edition</schemaversion>
  </metadata>
  <organizations default="ORG-LAB">
    <organization identifier="ORG-LAB">
      <title>Laboratory safety</title>
      <item identifier="ITEM-INTRO" identifierref="RES-INTRO">
        <title>Introduction</title>
      </item>
      <item identifier="ITEM-QUIZ" identifierref="RES-QUIZ">
        <title>Safety check</title>
      </item>
    </organization>
  </organizations>
  <resources>
    <resource identifier="RES-INTRO" type="webcontent" adlcp:scormType="sco" href="intro/index.html">
      <file href="intro/index.html"/>
      <dependency identifierref="RES-SHARED"/>
    </resource>
    <resource identifier="RES-QUIZ" type="webcontent" adlcp:scormType="sco" href="quiz/index.html">
      <file href="quiz/index.html"/>
      <dependency identifierref="RES-SHARED"/>
    </resource>
    <resource identifier="RES-SHARED" type="webcontent" adlcp:scormType="asset">
      <file href="shared/runtime.js"/>
      <file href="shared/styles.css"/>
    </resource>
  </resources>
</manifest>
\`\`\`

Read it in this order:

1. \`metadata\` declares the schema (\`ADL SCORM\`) and version. SCORM 2004 manifests use values such as \`2004 4th Edition\`; SCORM 1.2 manifests use \`1.2\`.
2. \`organizations\` has a \`default\` attribute naming the organization the LMS should present. Here it is \`ORG-LAB\`.
3. Each \`item\` has a title and, if it is launchable, an \`identifierref\` pointing at a resource.
4. Each \`resource\` has an identifier, \`type="webcontent"\`, an \`href\` (the launch file) and a SCORM type. Its \`file\` children list the files it uses, and \`dependency\` elements reuse shared resources.

## SCOs and assets

The SCORM type attribute says whether a resource is a **SCO** (Sharable Content Object) or an **asset**. A SCO finds the LMS's runtime API and communicates with it: it reports status, scores and bookmarks. An asset is delivered by the LMS but never calls the API. A PDF, a static page or a shared stylesheet are assets.

The attribute's spelling changed between versions: SCORM 1.2 uses \`adlcp:scormtype\` (all lower case) and SCORM 2004 uses \`adlcp:scormType\`. A parser that only looks for one spelling will misread the other version's packages.

:::warning Not everything is a SCO
Marking every resource as a SCO "to be safe" causes problems. The LMS will wait for a SCO to call the API, and if the page never does, the learner's attempt can sit at "not attempted" or "incomplete" for ever. Mark static content as an asset.
:::

## Parsing manifests in code

In production you parse the XML with a proper parser. Once parsed, the useful structure is a tree of plain objects, which is how you will work with it in this course (the exercise runner has no XML parser):

\`\`\`json
{
  "organizations": {
    "default": "ORG-LAB",
    "list": [{ "identifier": "ORG-LAB", "title": "Laboratory safety",
               "items": [{ "identifier": "ITEM-INTRO", "identifierref": "RES-INTRO", "title": "Introduction" }] }]
  },
  "resources": [{ "identifier": "RES-INTRO", "scormType": "sco", "href": "intro/index.html" }]
}
\`\`\`

## Reading an import error

LMS import errors are often manifest errors: an \`identifierref\` that points at a resource that does not exist, a \`default\` organization that is misspelled, or an \`href\` to a file that is not in the zip. Checking these before upload, in a build pipeline or a pre-flight script, saves a support ticket for every course you publish. The exercise below builds the core of such a check.`,
          keyTerms: [
            {
              term: "imsmanifest.xml",
              definition: "The manifest file that must sit at the root of a SCORM package, describing its organizations and resources.",
            },
            {
              term: "Organization",
              definition: "A tree of items in the manifest describing the structure the learner sees.",
            },
            {
              term: "Resource",
              definition: "A manifest entry describing launchable or supporting files, with an identifier, href and SCORM type.",
            },
            {
              term: "SCO",
              definition: "Sharable Content Object: a resource that communicates with the LMS through the runtime API.",
            },
            {
              term: "Asset",
              definition: "A resource the LMS delivers that does not communicate with the runtime API.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Turn a manifest into a launch list",
            prompt: `Write \`launchList(manifest)\` for a manifest already parsed into the object shape shown in the lesson.

- Use the organization whose \`identifier\` equals \`manifest.organizations.default\`. Throw an \`Error\` if it does not exist.
- Walk its items depth first, in document order. Items may have a nested \`items\` array.
- For every item with an \`identifierref\`, find the resource with that identifier and add \`{ item, title, href, scormType }\` to the result, where \`item\` is the item's identifier. Throw an \`Error\` if the resource does not exist.
- Items without an \`identifierref\` are grouping items: do not add them, but do walk their children.`,
            starter: `function launchList(manifest) {
  const result = [];
  // Find the default organization, then walk its items
  return result;
}`,
            solution: `function launchList(manifest) {
  const orgs = manifest.organizations;
  const org = orgs.list.find(function (o) { return o.identifier === orgs.default; });
  if (!org) throw new Error("Default organization not found: " + orgs.default);
  const byId = {};
  manifest.resources.forEach(function (r) { byId[r.identifier] = r; });
  const result = [];
  function walk(items) {
    (items || []).forEach(function (item) {
      if (item.identifierref) {
        const res = byId[item.identifierref];
        if (!res) throw new Error("Missing resource: " + item.identifierref);
        result.push({ item: item.identifier, title: item.title, href: res.href, scormType: res.scormType });
      }
      walk(item.items);
    });
  }
  walk(org.items);
  return result;
}`,
            tests: [
              {
                name: "lists launchable items in order",
                check: "(function(){ const m={organizations:{default:'ORG-LAB',list:[{identifier:'ORG-LAB',title:'Lab',items:[{identifier:'I1',identifierref:'R1',title:'Intro'},{identifier:'I2',identifierref:'R2',title:'Quiz'}]}]},resources:[{identifier:'R1',scormType:'sco',href:'intro/index.html'},{identifier:'R2',scormType:'sco',href:'quiz/index.html'}]}; const r=launchList(m); return r.length===2 && r[0].href==='intro/index.html' && r[1].item==='I2' && r[1].title==='Quiz' && r[1].scormType==='sco'; })()",
              },
              {
                name: "walks nested items and skips grouping items",
                check: "(function(){ const m={organizations:{default:'O',list:[{identifier:'O',items:[{identifier:'CH1',title:'Chapter',items:[{identifier:'A',identifierref:'RA',title:'A'},{identifier:'B',identifierref:'RB',title:'B'}]},{identifier:'C',identifierref:'RA',title:'C'}]}]},resources:[{identifier:'RA',scormType:'sco',href:'a.html'},{identifier:'RB',scormType:'asset',href:'b.pdf'}]}; const r=launchList(m); return r.map(function(x){return x.item;}).join(',')==='A,B,C' && r[1].scormType==='asset'; })()",
              },
              {
                name: "uses the default organization, not the first one",
                check: "(function(){ const m={organizations:{default:'O2',list:[{identifier:'O1',items:[{identifier:'X',identifierref:'R',title:'X'}]},{identifier:'O2',items:[{identifier:'Y',identifierref:'R',title:'Y'}]}]},resources:[{identifier:'R',scormType:'sco',href:'r.html'}]}; const r=launchList(m); return r.length===1 && r[0].item==='Y'; })()",
              },
              {
                name: "throws for a broken identifierref or missing default",
                check: "(function(){ let a=false,b=false; try { launchList({organizations:{default:'O',list:[{identifier:'O',items:[{identifier:'X',identifierref:'NOPE',title:'X'}]}]},resources:[]}); } catch(e){ a=true; } try { launchList({organizations:{default:'MISSING',list:[]},resources:[]}); } catch(e){ b=true; } return a && b; })()",
              },
            ],
            hints: [
              "Use Array.prototype.find to get the default organization.",
              "Build an object that maps resource identifiers to resources before walking items.",
              "A small recursive function walk(items) that calls itself on item.items handles any depth.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "In a SCORM manifest, what connects an item in an organization to the file that launches?",
              options: [
                "The item's title matches the file name",
                "The organization's default attribute names the launch file",
                "The item's identifierref matches a resource's identifier, whose href is the launch file",
                "The order of items matches the order of files in the zip",
              ],
              answer: 2,
              feedback: [
                "Titles are for display; the LMS does not use them to find files.",
                "The default attribute names an organization, not a file.",
                "Correct: identifierref points to a resource, and the resource names its launch file in href.",
                "Zip order is irrelevant; the manifest defines all relationships.",
              ],
              explain: "Items reference resources by identifier; resources hold the launch href.",
            },
            {
              type: "multi",
              prompt: "Which of these should usually be marked as assets rather than SCOs? Select all that apply.",
              options: [
                "A PDF handout",
                "A shared stylesheet used by every page",
                "A static glossary page that never calls the API",
                "An interactive quiz page that reports a score to the LMS",
                "A reading page that saves the learner's place with lesson_location",
              ],
              answers: [0, 1, 2],
              feedback: [
                "Yes: a PDF cannot call the runtime API.",
                "Yes: shared support files are assets, often referenced through dependency elements.",
                "Yes: content that never calls the API is an asset.",
                "No: a page that reports a score communicates with the LMS, so it is a SCO.",
                "No: saving a bookmark means calling LMSSetValue, so the page communicates with the LMS and is a SCO.",
              ],
              explain: "Only resources that communicate with the LMS through the runtime API are SCOs.",
            },
          ],
          takeaways: [
            "A SCORM package is a zip with imsmanifest.xml at its root.",
            "Organizations describe what the learner sees; resources describe the files; identifierref links them.",
            "SCOs talk to the LMS through the runtime API; assets do not. The attribute is adlcp:scormtype in 1.2 and adlcp:scormType in 2004.",
          ],
          resources: [
            {
              title: "Manifest structure (scorm.com)",
              url: "https://scorm.com/scorm-explained/technical-scorm/content-packaging/manifest-structure/",
              note: "Secondary source by Rustici Software explaining each manifest element",
            },
          ],
        },
        {
          id: "scorm-api-discovery",
          title: "How SCORM content finds the LMS: the API discovery algorithm",
          objectives: [
            "Explain why SCORM content searches the window hierarchy for an API object",
            "Implement the parent-then-opener discovery algorithm with a search limit",
            "Diagnose why cross-domain hosting breaks SCORM communication",
          ],
          body: `SCORM's runtime is unusual among the standards in this course: there is no HTTP API between the content and the LMS. Instead, the LMS places a **JavaScript object** in one of its browser windows, and the content calls that object's functions directly. The LMS's own code then saves the data to its server however it likes.

This design dates from the early 2000s and has one big consequence: the content and the LMS must share a browser page hierarchy that JavaScript can traverse. Before the content can do anything, it has to *find* the object.

## Where the API object lives

The LMS launches a SCO either in a frame (or iframe) inside the LMS page, or in a new window that the LMS page opened. The LMS attaches the API object to a window above the content. The object's name tells you the version:

| Version | Object name | Example call |
|---|---|---|
| SCORM 1.2 | \`API\` | \`API.LMSInitialize("")\` |
| SCORM 2004 | \`API_1484_11\` | \`API_1484_11.Initialize("")\` |

The 2004 name refers to the IEEE 1484.11 standards on which SCORM 2004's data model and API are based.

## The discovery algorithm

The content cannot know how many frames deep it is, so it walks upwards:

1. Look for the API object on the current window.
2. If it is not there, move to \`window.parent\` and look again. Repeat until you find it or reach the top window, whose \`parent\` is itself.
3. If you still have not found it and the top window has an \`opener\` (the window that opened this pop-up), repeat the search starting from the opener.
4. Give up after a fixed number of steps, so a strange page structure cannot loop for ever.

The reference algorithms published on scorm.com (a secondary source) use a limit of 7 steps for SCORM 1.2 and 500 for SCORM 2004, and ADL's SCORM 2004 test suite code also uses 500. The classic version below checks the opener of the content's own window, which works when the SCO itself is the pop-up.

\`\`\`javascript
function scanForAPI(win, name, maxTries) {
  let tries = 0;
  while (!win[name] && win.parent && win.parent !== win) {
    tries += 1;
    if (tries > maxTries) return null;
    win = win.parent;
  }
  return win[name] || null;
}

function findAPI(win, name, maxTries) {
  let api = scanForAPI(win, name, maxTries);
  if (!api && win.opener) api = scanForAPI(win.opener, name, maxTries);
  return api;
}

// In a SCORM 2004 SCO: const api = findAPI(window, "API_1484_11", 500);
\`\`\`

## Worked example: a pop-up launch

Suppose the LMS course page (call it *L*) opens the SCO in a new window *W*. Inside *W* the content sits in an iframe *F*. The API object is on *L*.

- Start at *F*: no API. *F*'s parent is *W*: no API. *W* is a top window (its parent is itself), so the parent search ends with nothing.
- *F*'s top window *W* has an opener: *L*. Search from *L*: the API is there. Found.

The classic code above would miss this: it checks \`F.opener\`, and an iframe has no opener of its own. A more careful implementation checks the opener of the *top* window where the parent search stopped (here *W*). The exercise asks you to handle exactly this case.

## Why cross-domain hosting breaks SCORM

Browsers apply the **same-origin policy**: a script can only read properties of another window if both share the same scheme, host and port. If the LMS is on \`lms.college.example\` and the content is served from \`cdn.publisher.example\`, reading \`window.parent.API_1484_11\` throws a security error, even though the frames are nested correctly.

:::warning CORS will not fix this
Teams sometimes try to fix this with CORS headers. CORS controls HTTP requests made with \`fetch\` or \`XMLHttpRequest\`; it does not allow scripts to reach into another origin's window objects. The usual remedies are to host the content on the LMS's origin, or to use a proxy or bridge approach that relays calls with \`postMessage\`. Both are outside the SCORM specification, so test them carefully.
:::

## When a course plays but does not track

When a SCORM course "plays but does not track", work through the discovery chain: is the content launched in a frame or a pop-up? Is the content on the same origin as the LMS? Is it looking for the right object name for its version? Most tracking failures are found in those three questions, long before you need to read the data model.`,
          keyTerms: [
            {
              term: "API discovery",
              definition: "The algorithm SCORM content uses to find the LMS's API object by searching parent windows and then the opener chain.",
            },
            {
              term: "API_1484_11",
              definition: "The name of the SCORM 2004 runtime API object; SCORM 1.2 uses API.",
            },
            {
              term: "Same-origin policy",
              definition: "The browser rule that a script may only access another window's properties when both share scheme, host and port.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Implement API discovery",
            prompt: `Implement \`findAPI(win, name, maxTries)\` using plain objects as windows. Each window object may have a \`parent\` (a top window's \`parent\` is itself), an \`opener\`, and possibly the API under the property \`name\`.

1. Search the current window, then each parent in turn, until the API is found or you reach a window whose parent is itself (or missing).
2. Count each move to a parent. If the count would exceed \`maxTries\`, stop that search and treat it as not found.
3. If not found, take the \`opener\` of the window where the parent search stopped (the top window). If it exists, run the same parent search from it.
4. Return the API object, or \`null\`.`,
            starter: `function findAPI(win, name, maxTries) {
  // Only checks the current window for now
  return win[name] || null;
}`,
            solution: `function findAPI(win, name, maxTries) {
  function scan(start) {
    let w = start;
    let tries = 0;
    while (!w[name] && w.parent && w.parent !== w) {
      tries += 1;
      if (tries > maxTries) return { api: null, top: w };
      w = w.parent;
    }
    return { api: w[name] || null, top: w };
  }
  const first = scan(win);
  if (first.api) return first.api;
  if (first.top.opener) return scan(first.top.opener).api;
  return null;
}`,
            tests: [
              {
                name: "finds the API two parents up",
                check: "(function(){ const api={id:'lms'}; const top={API_1484_11:api}; top.parent=top; const mid={parent:top}; const sco={parent:mid}; return findAPI(sco,'API_1484_11',500)===api; })()",
              },
              {
                name: "follows the top window's opener for a pop-up launch",
                check: "(function(){ const api={id:'lms'}; const lms={API_1484_11:api}; lms.parent=lms; const popup={opener:lms}; popup.parent=popup; const frame={parent:popup}; return findAPI(frame,'API_1484_11',500)===api; })()",
              },
              {
                name: "respects the search limit",
                check: "(function(){ const api={}; const top={API:api}; top.parent=top; let w=top; for (let i=0;i<10;i++){ w={parent:w}; } return findAPI(w,'API',7)===null && findAPI(w,'API',500)===api; })()",
              },
              {
                name: "returns null when no API exists and uses the right name",
                check: "(function(){ const top={API:{}}; top.parent=top; const child={parent:top}; return findAPI(child,'API_1484_11',500)===null; })()",
              },
            ],
            hints: [
              "Write a helper scan(start) that walks up the parents and returns both the API (or null) and the window where it stopped.",
              "The loop condition is: no API here, and this window has a parent that is not itself.",
              "Only try the opener of the window where the first search stopped.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A SCORM 2004 course loads and displays correctly, but the LMS never records progress. The LMS is at lms.example.edu and the course files are served from media.vendor.example.",
              prompt: "What is the most likely cause?",
              options: [
                "The manifest is missing, so the LMS cannot display the course",
                "The content should search for the 1.2 object named API rather than API_1484_11",
                "SCORM 2004 does not support frames",
                "The same-origin policy stops the content reading the LMS window's API object",
              ],
              answer: 3,
              feedback: [
                "The course displays, so the LMS read the manifest and launched it.",
                "A 2004 course must use API_1484_11; switching to the 1.2 name would not get past the origin problem either.",
                "SCORM content is commonly launched in frames.",
                "Correct: scripts cannot access another origin's window properties, so discovery fails.",
              ],
              explain: "Different origins mean the content cannot reach the LMS's API object, so nothing is tracked.",
            },
          ],
          takeaways: [
            "SCORM content talks to the LMS through a JavaScript object, not an HTTP API.",
            "Content finds the object by searching parent windows, then the top window's opener, with a step limit.",
            "The object is API in SCORM 1.2 and API_1484_11 in SCORM 2004.",
            "Content and LMS must share an origin, or discovery fails with a security error.",
          ],
          resources: [
            {
              title: "API discovery algorithms (scorm.com)",
              url: "https://scorm.com/scorm-explained/technical-scorm/run-time/api-discovery-algorithms/",
              note: "Secondary source: ADL-style discovery code for SCORM 1.2 and 2004",
            },
          ],
        },
        {
          id: "scorm-12-runtime",
          title: "The SCORM 1.2 runtime and data model",
          objectives: [
            "Describe the SCORM 1.2 API functions and the order in which content must call them",
            "Read and write core SCORM 1.2 data model elements correctly",
            "Implement a mock SCORM 1.2 API that enforces initialisation and returns error codes",
          ],
          body: `SCORM 1.2 was released in 2001 and is still widely used, especially for compliance and workplace training. Its runtime is small enough to hold in your head: eight functions and a data model whose most important elements begin with \`cmi.core\`.

## The eight functions

| Function | Purpose | Returns |
|---|---|---|
| \`LMSInitialize("")\` | Start the communication session | \`"true"\` or \`"false"\` |
| \`LMSGetValue(element)\` | Read a data model element | The value as a string, or \`""\` on error |
| \`LMSSetValue(element, value)\` | Write a data model element | \`"true"\` or \`"false"\` |
| \`LMSCommit("")\` | Ask the LMS to persist data now | \`"true"\` or \`"false"\` |
| \`LMSFinish("")\` | End the session | \`"true"\` or \`"false"\` |
| \`LMSGetLastError()\` | Error code of the last call, such as \`"0"\` | A string code |
| \`LMSGetErrorString(code)\` | Short text for a code | A string |
| \`LMSGetDiagnostic(code)\` | LMS-specific detail | A string |

Two details trip up developers. First, the boolean results are **strings**: \`"false"\` is a non-empty string, so \`if (api.LMSSetValue(...))\` is always true. Compare with \`=== "true"\`. Second, all values travel as strings, including numbers: you set a score with \`"85"\`, not \`85\`.

## The session order

Content must call \`LMSInitialize\` before any get, set or commit, and \`LMSFinish\` once at the end. Calls outside that window fail, and \`LMSGetLastError()\` reports why.

\`\`\`javascript
const api = findAPI(window, "API", 7);
api.LMSInitialize("");

const status = api.LMSGetValue("cmi.core.lesson_status");
if (status === "not attempted") api.LMSSetValue("cmi.core.lesson_status", "incomplete");
const bookmark = api.LMSGetValue("cmi.core.lesson_location"); // resume point, may be ""

// ... learner works through the content and takes the quiz ...
api.LMSSetValue("cmi.core.score.raw", "85");
api.LMSSetValue("cmi.core.score.min", "0");
api.LMSSetValue("cmi.core.score.max", "100");
api.LMSSetValue("cmi.core.lesson_status", "passed");
api.LMSSetValue("cmi.core.lesson_location", "page-12");
api.LMSSetValue("cmi.suspend_data", "q1=b;q2=a;q3=d");
api.LMSCommit("");
api.LMSFinish("");
\`\`\`

## Core data model elements

| Element | Access | Notes |
|---|---|---|
| \`cmi.core.student_id\`, \`cmi.core.student_name\` | read-only | Identity supplied by the LMS |
| \`cmi.core.lesson_status\` | read/write | Content may set \`passed\`, \`completed\`, \`failed\`, \`incomplete\` or \`browsed\`; it can also read \`not attempted\`, the value the LMS starts with |
| \`cmi.core.score.raw\`, \`.min\`, \`.max\` | read/write | Decimals from 0 to 100 (CMIDecimal); there is no scaled score in 1.2 |
| \`cmi.core.lesson_location\` | read/write | Bookmark, up to 255 characters |
| \`cmi.suspend_data\` | read/write | Free-form state for resuming, up to 4096 characters |
| \`cmi.core.lesson_mode\` | read-only | \`browse\`, \`normal\` or \`review\` |
| \`cmi.core.exit\` | write-only | \`time-out\`, \`suspend\`, \`logout\` or \`""\` |
| \`cmi.core.session_time\` | write-only | Time spent in this session (a CMITimespan) |
| \`cmi.core.total_time\` | read-only | Accumulated time, maintained by the LMS |

Notice that SCORM 1.2 squeezes two ideas into one field. \`lesson_status\` must say *both* whether the learner finished and whether they passed, so a single value such as \`completed\` cannot also tell you the learner's mastery. SCORM 2004 splits this into two elements, which is the subject of the next module.

## Error codes

| Code | Meaning |
|---|---|
| 0 | No error |
| 101 | General exception |
| 201 | Invalid argument error (for example, an unknown element name) |
| 202 | Element cannot have children |
| 203 | Element not an array, cannot have count |
| 301 | Not initialized |
| 401 | Not implemented error |
| 402 | Invalid set value, element is a keyword |
| 403 | Element is read only |
| 404 | Element is write only |
| 405 | Incorrect data type |

:::warning Common mistake
Calling \`LMSFinish\` without first setting the final status, or only setting status on the last page, loses data when learners close the window early. Set status and bookmark as the learner progresses, commit at sensible points, and treat \`LMSFinish\` as the end of a session, not the moment of saving.
:::

## Why build a mock?

You rarely control the LMS, but you can test content against a **mock API**: an object with the same functions that records every call and enforces the rules. A mock lets you run content tests in continuous integration, reproduce a learner's bug, and check that your content handles errors. The exercise asks you to build one. It deliberately covers a subset of elements; a full runtime validates every element and data type in the specification.`,
          keyTerms: [
            {
              term: "cmi.core.lesson_status",
              definition: "The SCORM 1.2 element that holds one of passed, completed, failed, incomplete, browsed or not attempted.",
            },
            {
              term: "cmi.suspend_data",
              definition: "Free-form state that content saves for resuming; up to 4096 characters in SCORM 1.2.",
            },
            {
              term: "Mock API",
              definition: "A test double that implements the same functions as the real LMS API and records or checks calls.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Build a mock SCORM 1.2 API",
            prompt: `Complete \`createScorm12Api(data)\`. \`data\` holds initial values, for example \`{ "cmi.core.student_id": "learner-0042" }\`. The returned object must implement \`LMSInitialize\`, \`LMSGetValue\`, \`LMSSetValue\`, \`LMSCommit\`, \`LMSFinish\` and \`LMSGetLastError\`, returning **strings**.

Rules for this mock:
- Before \`LMSInitialize("")\` succeeds, or after \`LMSFinish("")\`, get/set/commit/finish fail with error \`"301"\` (get returns \`""\`, the others \`"false"\`).
- A second \`LMSInitialize\` while running fails with \`"101"\`.
- Known elements are the keys of \`ACCESS\` in the starter. Unknown elements fail with \`"201"\`.
- Setting a read-only element fails with \`"403"\`; getting a write-only element fails with \`"404"\`.
- \`LMSSetValue\` on \`cmi.core.lesson_status\` accepts only \`passed\`, \`completed\`, \`failed\`, \`incomplete\` and \`browsed\`. Anything else, including the LMS's own \`not attempted\`, fails with \`"405"\`.
- Successful calls set the last error to \`"0"\`. Unset readable elements return \`""\`.`,
            starter: `const ACCESS = {
  "cmi.core.student_id": "r", "cmi.core.student_name": "r", "cmi.core.lesson_mode": "r",
  "cmi.core.lesson_status": "rw", "cmi.core.score.raw": "rw", "cmi.core.lesson_location": "rw",
  "cmi.suspend_data": "rw", "cmi.core.exit": "w", "cmi.core.session_time": "w"
};
const STATUSES = ["passed", "completed", "failed", "incomplete", "browsed"];

function createScorm12Api(data) {
  const values = Object.assign({}, data);
  let lastError = "0";
  return {
    LMSInitialize: function (arg) { return "true"; },
    LMSGetValue: function (el) { return values[el] || ""; },
    LMSSetValue: function (el, v) { values[el] = String(v); return "true"; },
    LMSCommit: function (arg) { return "true"; },
    LMSFinish: function (arg) { return "true"; },
    LMSGetLastError: function () { return lastError; }
  };
}`,
            solution: `const ACCESS = {
  "cmi.core.student_id": "r", "cmi.core.student_name": "r", "cmi.core.lesson_mode": "r",
  "cmi.core.lesson_status": "rw", "cmi.core.score.raw": "rw", "cmi.core.lesson_location": "rw",
  "cmi.suspend_data": "rw", "cmi.core.exit": "w", "cmi.core.session_time": "w"
};
const STATUSES = ["passed", "completed", "failed", "incomplete", "browsed"];

function createScorm12Api(data) {
  const values = Object.assign({}, data);
  let lastError = "0";
  let state = "not-initialized";
  function fail(code, result) { lastError = code; return result; }
  function ok(result) { lastError = "0"; return result; }
  return {
    LMSInitialize: function (arg) {
      if (state === "running") return fail("101", "false");
      if (state === "finished") return fail("301", "false");
      state = "running";
      return ok("true");
    },
    LMSGetValue: function (el) {
      if (state !== "running") return fail("301", "");
      const access = Object.hasOwn(ACCESS, el) ? ACCESS[el] : undefined;
      if (!access) return fail("201", "");
      if (access === "w") return fail("404", "");
      return ok(values[el] === undefined ? "" : String(values[el]));
    },
    LMSSetValue: function (el, v) {
      if (state !== "running") return fail("301", "false");
      const access = Object.hasOwn(ACCESS, el) ? ACCESS[el] : undefined;
      if (!access) return fail("201", "false");
      if (access === "r") return fail("403", "false");
      if (el === "cmi.core.lesson_status" && STATUSES.indexOf(String(v)) === -1) return fail("405", "false");
      values[el] = String(v);
      return ok("true");
    },
    LMSCommit: function (arg) {
      if (state !== "running") return fail("301", "false");
      return ok("true");
    },
    LMSFinish: function (arg) {
      if (state !== "running") return fail("301", "false");
      state = "finished";
      return ok("true");
    },
    LMSGetLastError: function () { return lastError; }
  };
}`,
            tests: [
              {
                name: "get and set fail with 301 before initialisation",
                check: "(function(){ const a=createScorm12Api({}); const g=a.LMSGetValue('cmi.core.lesson_status'); const e1=a.LMSGetLastError(); const s=a.LMSSetValue('cmi.core.lesson_status','passed'); return g==='' && e1==='301' && s==='false' && a.LMSGetLastError()==='301'; })()",
              },
              {
                name: "a normal session stores values as strings",
                check: "(function(){ const a=createScorm12Api({'cmi.core.student_id':'learner-0042'}); return a.LMSInitialize('')==='true' && a.LMSGetValue('cmi.core.student_id')==='learner-0042' && a.LMSSetValue('cmi.core.score.raw',85)==='true' && a.LMSGetValue('cmi.core.score.raw')==='85' && a.LMSGetLastError()==='0' && a.LMSCommit('')==='true' && a.LMSFinish('')==='true'; })()",
              },
              {
                name: "double initialise gives 101 and calls after finish give 301",
                check: "(function(){ const a=createScorm12Api({}); a.LMSInitialize(''); const d=a.LMSInitialize(''); const e=a.LMSGetLastError(); a.LMSFinish(''); const s=a.LMSSetValue('cmi.core.lesson_location','p1'); return d==='false' && e==='101' && s==='false' && a.LMSGetLastError()==='301'; })()",
              },
              {
                name: "inherited names such as constructor are unknown elements (201), not data",
                check: "(function(){ const a=createScorm12Api({}); a.LMSInitialize(''); const g=a.LMSGetValue('constructor'); const e1=a.LMSGetLastError(); const s=a.LMSSetValue('__proto__','x'); const e2=a.LMSGetLastError(); return g==='' && e1==='201' && s==='false' && e2==='201'; })()",
              },
              {
                name: "access rules: 403 read-only, 404 write-only, 201 unknown",
                check: "(function(){ const a=createScorm12Api({}); a.LMSInitialize(''); const r1=a.LMSSetValue('cmi.core.student_id','x'); const e1=a.LMSGetLastError(); a.LMSGetValue('cmi.core.exit'); const e2=a.LMSGetLastError(); a.LMSGetValue('cmi.core.favourite_colour'); const e3=a.LMSGetLastError(); return r1==='false' && e1==='403' && e2==='404' && e3==='201'; })()",
              },
              {
                name: "lesson_status vocabulary is enforced with 405",
                check: "(function(){ const a=createScorm12Api({}); a.LMSInitialize(''); const bad=a.LMSSetValue('cmi.core.lesson_status','done'); const e=a.LMSGetLastError(); const good=a.LMSSetValue('cmi.core.lesson_status','incomplete'); return bad==='false' && e==='405' && good==='true' && a.LMSGetValue('cmi.core.lesson_status')==='incomplete'; })()",
              },
              {
                name: "content cannot set not attempted",
                check: "(function(){ const a=createScorm12Api({'cmi.core.lesson_status':'not attempted'}); a.LMSInitialize(''); const start=a.LMSGetValue('cmi.core.lesson_status'); const s=a.LMSSetValue('cmi.core.lesson_status','not attempted'); return start==='not attempted' && s==='false' && a.LMSGetLastError()==='405'; })()",
              },
            ],
            hints: [
              "Keep a state variable with three values: not-initialized, running and finished.",
              "Write two helpers, fail(code, result) and ok(result), that set lastError and return the result.",
              "Check in this order inside set: state, unknown element, read-only, vocabulary.",
            ],
          },
          check: [
            {
              type: "debug",
              prompt: "This SCO code always thinks the save succeeded, even when the LMS rejects the value. Click the faulty line.",
              language: "javascript",
              code: `api.LMSInitialize("");
const saved = api.LMSSetValue("cmi.core.lesson_status", "passed");
if (saved) {
  showMessage("Progress saved");
}
api.LMSFinish("");`,
              answerLine: 3,
              fix: "if (saved === \"true\") {",
              explain: "SCORM API functions return the strings \"true\" and \"false\". The string \"false\" is truthy, so the check must compare with === \"true\".",
            },
            {
              type: "single",
              prompt: "A SCORM 1.2 learner finished every page but failed the final quiz. Which single lesson_status value can record both facts?",
              options: [
                "None: one 1.2 status field cannot record both facts",
                "\"failed\", because a failure implies the learner finished",
                "\"completed\", because completion matters more than the score",
                "\"incomplete\", because the quiz was not passed",
              ],
              answer: 0,
              feedback: [
                "Correct: SCORM 1.2 merges completion and success into one field, which is why 2004 splits them.",
                "\"failed\" records the mastery result, but a learner can fail without finishing, so it does not also record completion.",
                "\"completed\" hides the failure, which the LMS then cannot report.",
                "\"incomplete\" is untrue: the learner finished every page, and incomplete describes progress, not the quiz result.",
              ],
              explain: "SCORM 1.2's single lesson_status cannot express completion and success independently.",
            },
          ],
          takeaways: [
            "SCORM 1.2 content calls LMSInitialize, then gets and sets values, commits, and calls LMSFinish once.",
            "API results and values are strings; compare results with === \"true\".",
            "cmi.core.lesson_status merges completion and success into one field.",
            "A mock API that enforces call order and error codes lets you test content without an LMS.",
          ],
          resources: [
            {
              title: "SCORM Run-Time Reference (scorm.com)",
              url: "https://scorm.com/scorm-explained/technical-scorm/run-time/run-time-reference/",
              note: "Secondary source: SCORM 1.2 and 2004 elements, access and error codes",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Where must imsmanifest.xml be placed in a SCORM package?",
            options: [
              "Inside the first SCO's folder",
              "At the root of the zip file",
              "In a folder named scorm",
              "Anywhere, as long as it is referenced by index.html",
            ],
            answer: 1,
            feedback: [
              "SCO folders hold content files, not the manifest.",
              "Correct: the LMS looks for the manifest at the package root.",
              "There is no required scorm folder.",
              "The LMS reads the manifest first; nothing references it.",
            ],
            explain: "The manifest must be at the root of the package so the LMS can find it.",
          },
          {
            type: "code",
            prompt: "Complete the SCORM 2004 API discovery call.",
            language: "javascript",
            code: "const api = findAPI(window, \"____\", 500);",
            accept: ["API_1484_11"],
            explain: "SCORM 2004 content looks for an object named API_1484_11; SCORM 1.2 looks for API.",
          },
          {
            type: "debug",
            prompt: "This SCORM 1.2 sequence fails on one line with error 301. Click the line that causes it.",
            language: "javascript",
            code: `const api = findAPI(window, "API", 7);
api.LMSSetValue("cmi.core.lesson_status", "incomplete");
api.LMSInitialize("");
api.LMSSetValue("cmi.core.score.raw", "72");
api.LMSFinish("");`,
            answerLine: 2,
            fix: "api.LMSInitialize(\"\"); // must run before the first LMSSetValue",
            explain: "Error 301 means Not initialized: the first LMSSetValue runs before LMSInitialize.",
          },
          {
            type: "multi",
            prompt: "Which SCORM 1.2 elements are write-only, so LMSGetValue on them fails with error 404? Select all that apply.",
            options: [
              "cmi.core.lesson_status",
              "cmi.core.session_time",
              "cmi.core.student_id",
              "cmi.core.exit",
            ],
            answers: [1, 3],
            feedback: [
              "No: lesson_status is read/write.",
              "Yes: session_time is write-only; the LMS exposes accumulated time as total_time.",
              "No: student_id is read-only.",
              "Yes: exit is write-only.",
            ],
            explain: "exit and session_time are written by content and never read back.",
          },
          {
            type: "scenario",
            scenario: "A SCORM package imports successfully, but one menu item shows \"not attempted\" for ever. The item's resource is a static HTML page that never calls the API, and it is marked adlcp:scormType=\"sco\".",
            prompt: "What is the best fix?",
            options: [
              "Rename the item's title so the LMS matches it to the page",
              "Move the manifest into the page's folder so the LMS can find the page",
              "Mark the resource as an asset, since it never calls the API",
              "Add more files to the resource",
            ],
            answer: 2,
            feedback: [
              "Titles are only for display; the LMS links items to resources by identifier.",
              "The manifest must stay at the root of the package, and the LMS already found the page.",
              "Correct: the LMS waits for a SCO to report status, so content that never calls the API should be an asset.",
              "Extra files do not make the page call the API.",
            ],
            explain: "SCOs are expected to communicate. A static page should be an asset.",
          },
          {
            type: "order",
            prompt: "Put a SCORM 1.2 SCO's calls in a valid order.",
            items: [
              "Find the API object by searching parent windows, then the opener",
              "LMSInitialize(\"\")",
              "Read and write data model values, such as the resume point and lesson_status",
              "LMSCommit(\"\")",
              "LMSFinish(\"\")",
            ],
            explain: "Discovery comes first, then initialise, read and write values during the session, commit, and finish once. Reads and writes can happen in any order among themselves, so they are one step here.",
          },
        ],
      },
    },
    {
      id: "scorm-2004",
      title: "SCORM 2004: runtime, status model and sequencing",
      summary: "The SCORM 2004 API and its session state machine, the split between completion and success, mapping from SCORM 1.2, and an orientation to sequencing.",
      lessons: [
        {
          id: "scorm-2004-runtime",
          title: "The SCORM 2004 runtime API and its state machine",
          objectives: [
            "Describe the SCORM 2004 API functions and how they differ from SCORM 1.2",
            "Explain the not-initialized, running and terminated states and the error code for each misuse",
            "Implement a mock SCORM 2004 API that enforces the state machine and data model rules",
          ],
          body: `SCORM 2004 kept the idea of a JavaScript API object but renamed almost everything and made the rules much more precise. If you have built for SCORM 1.2, the biggest change is that misuse now produces specific, distinct error codes, which makes both content and LMS bugs much easier to diagnose.

## Functions: 1.2 versus 2004

| SCORM 1.2 (\`API\`) | SCORM 2004 (\`API_1484_11\`) |
|---|---|
| \`LMSInitialize("")\` | \`Initialize("")\` |
| \`LMSGetValue(el)\` | \`GetValue(el)\` |
| \`LMSSetValue(el, v)\` | \`SetValue(el, v)\` |
| \`LMSCommit("")\` | \`Commit("")\` |
| \`LMSFinish("")\` | \`Terminate("")\` |
| \`LMSGetLastError()\` | \`GetLastError()\` |
| \`LMSGetErrorString(c)\` | \`GetErrorString(c)\` |
| \`LMSGetDiagnostic(c)\` | \`GetDiagnostic(c)\` |

Results are still strings: \`"true"\`, \`"false"\`, element values, and error codes such as \`"0"\`.

## The session state machine

A SCORM 2004 API instance moves through three states, and each misuse has its own code:

| Call | Not initialized | Running | Terminated |
|---|---|---|---|
| \`Initialize\` | succeeds, moves to running | 103 Already Initialized | 104 Content Instance Terminated |
| \`GetValue\` | 122 Retrieve Data Before Initialization | allowed | 123 Retrieve Data After Termination |
| \`SetValue\` | 132 Store Data Before Initialization | allowed | 133 Store Data After Termination |
| \`Commit\` | 142 Commit Before Initialization | allowed | 143 Commit After Termination |
| \`Terminate\` | 112 Termination Before Initialization | succeeds, moves to terminated | 113 Termination After Termination |

Once terminated, an API instance stays terminated. A new attempt or session gets a fresh launch from the LMS.

## Data model errors

| Code | Name | Typical cause |
|---|---|---|
| 401 | Undefined Data Model Element | Misspelled element, such as \`cmi.completionstatus\` |
| 403 | Data Model Element Value Not Initialized | Reading an element that has no value yet |
| 404 | Data Model Element Is Read Only | Setting \`cmi.learner_id\` |
| 405 | Data Model Element Is Write Only | Reading \`cmi.exit\` or \`cmi.session_time\` |
| 406 | Data Model Element Type Mismatch | A value outside the vocabulary, such as \`"done"\` for \`cmi.completion_status\` |
| 407 | Data Model Element Value Out Of Range | \`cmi.score.scaled\` set to \`"1.5"\` |

Other codes exist: 101 General Exception, 102 General Initialization Failure, 111 General Termination Failure, 201 General Argument Error, 301 General Get Failure, 351 General Set Failure, 391 General Commit Failure, 402 Unimplemented Data Model Element and 408 Data Model Dependency Not Established.

## Key 2004 elements

| Element | Access | Values |
|---|---|---|
| \`cmi.learner_id\`, \`cmi.learner_name\` | read-only | Set by the LMS |
| \`cmi.mode\` | read-only | \`browse\`, \`normal\`, \`review\` |
| \`cmi.completion_status\` | read/write | \`completed\`, \`incomplete\`, \`not attempted\`, \`unknown\` |
| \`cmi.success_status\` | read/write | \`passed\`, \`failed\`, \`unknown\` |
| \`cmi.score.scaled\` | read/write | Decimal from -1 to 1 |
| \`cmi.score.raw\`, \`.min\`, \`.max\` | read/write | Decimals |
| \`cmi.progress_measure\` | read/write | Decimal from 0 to 1 |
| \`cmi.completion_threshold\`, \`cmi.scaled_passing_score\` | read-only | Supplied from the package's manifest |
| \`cmi.location\` | read/write | Bookmark, up to 1000 characters |
| \`cmi.suspend_data\` | read/write | Up to 64000 characters in the 3rd and 4th Editions |
| \`cmi.exit\` | write-only | \`time-out\`, \`suspend\`, \`logout\`, \`normal\`, \`""\` |
| \`cmi.session_time\` | write-only | An ISO 8601 duration such as \`PT1H5M\` |

## Worked example: a careful SCO session

\`\`\`javascript
const api = findAPI(window, "API_1484_11", 500);
if (!api || api.Initialize("") !== "true") {
  showOfflineNotice();            // degrade gracefully, never crash
} else {
  const location = api.GetValue("cmi.location");
  if (api.GetLastError() === "403") {
    // No bookmark yet: first visit
  }
  api.SetValue("cmi.score.scaled", "0.85");
  api.SetValue("cmi.completion_status", "completed");
  api.SetValue("cmi.success_status", "passed");
  api.SetValue("cmi.session_time", "PT14M30S");
  api.SetValue("cmi.exit", "normal");
  api.Commit("");
  api.Terminate("");
}
\`\`\`

The code checks for the API and for a successful \`Initialize\`, and it reads \`GetLastError()\` after a read that may legitimately have no value. Error 403 here is information, not failure.

:::warning Common mistake
Calling \`Terminate\` from the page's \`unload\` handler and also from a "Finish" button produces error 113 on the second call. Worse, some content calls \`Initialize\` again after reloading a page inside the same launch and gets 104. Keep one flag in your content for "already terminated", and call \`Terminate\` exactly once.
:::

## Reading an API call log

LMS support teams triage tracking problems from logs of API calls. A log that shows \`SetValue\` returning \`"false"\` with error 132 tells you the content wrote data before initialising, which is a content bug. Error 406 on \`cmi.completion_status\` tells you the content used a 1.2 value such as \`"passed"\` in a 2004 element, which is a version mix-up. Your mock in the exercise produces the same codes, so you can write tests that catch these bugs before release.`,
          keyTerms: [
            {
              term: "Initialize / Terminate",
              definition: "The SCORM 2004 functions that start and end a communication session, replacing LMSInitialize and LMSFinish.",
            },
            {
              term: "cmi.completion_status",
              definition: "SCORM 2004 element recording whether the learner finished: completed, incomplete, not attempted or unknown.",
            },
            {
              term: "cmi.success_status",
              definition: "SCORM 2004 element recording mastery: passed, failed or unknown.",
            },
            {
              term: "cmi.score.scaled",
              definition: "SCORM 2004 score as a decimal from -1 to 1.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Build a mock SCORM 2004 runtime API",
            prompt: `Complete \`createScorm2004Api(data)\`. \`Initialize\` and the helpers are written for you. Implement \`GetValue\`, \`SetValue\`, \`Commit\` and \`Terminate\` so that they follow the state machine and these rules, returning strings:

- State errors: get 122/123, set 132/133, commit 142/143, terminate 112/113 (before initialisation / after termination).
- Unknown element: 401. Setting a read-only element: 404. Getting a write-only element: 405.
- Getting a known readable element that has no value: return \`""\` with 403.
- \`cmi.completion_status\` and \`cmi.success_status\` must use their vocabularies, otherwise 406.
- \`cmi.score.scaled\` must be numeric (406 if not) and between -1 and 1 inclusive (407 if not). \`cmi.progress_measure\` must be numeric and between 0 and 1.
- Successful calls set the last error to \`"0"\`. Stored values are strings.`,
            starter: `const ACCESS = {
  "cmi.learner_id": "r", "cmi.mode": "r", "cmi.completion_threshold": "r", "cmi.scaled_passing_score": "r",
  "cmi.completion_status": "rw", "cmi.success_status": "rw", "cmi.score.scaled": "rw",
  "cmi.progress_measure": "rw", "cmi.location": "rw", "cmi.suspend_data": "rw",
  "cmi.exit": "w", "cmi.session_time": "w"
};
const COMPLETION = ["completed", "incomplete", "not attempted", "unknown"];
const SUCCESS = ["passed", "failed", "unknown"];

function createScorm2004Api(data) {
  const values = Object.assign({ "cmi.completion_status": "unknown", "cmi.success_status": "unknown" }, data);
  let state = "not-initialized";
  let lastError = "0";
  function fail(code, result) { lastError = code; return result; }
  function ok(result) { lastError = "0"; return result; }
  return {
    Initialize: function (arg) {
      if (state === "running") return fail("103", "false");
      if (state === "terminated") return fail("104", "false");
      state = "running";
      return ok("true");
    },
    GetValue: function (el) { return values[el] || ""; },
    SetValue: function (el, v) { values[el] = String(v); return "true"; },
    Commit: function (arg) { return "true"; },
    Terminate: function (arg) { state = "terminated"; return "true"; },
    GetLastError: function () { return lastError; }
  };
}`,
            solution: `const ACCESS = {
  "cmi.learner_id": "r", "cmi.mode": "r", "cmi.completion_threshold": "r", "cmi.scaled_passing_score": "r",
  "cmi.completion_status": "rw", "cmi.success_status": "rw", "cmi.score.scaled": "rw",
  "cmi.progress_measure": "rw", "cmi.location": "rw", "cmi.suspend_data": "rw",
  "cmi.exit": "w", "cmi.session_time": "w"
};
const COMPLETION = ["completed", "incomplete", "not attempted", "unknown"];
const SUCCESS = ["passed", "failed", "unknown"];

function createScorm2004Api(data) {
  const values = Object.assign({ "cmi.completion_status": "unknown", "cmi.success_status": "unknown" }, data);
  let state = "not-initialized";
  let lastError = "0";
  function fail(code, result) { lastError = code; return result; }
  function ok(result) { lastError = "0"; return result; }
  function inRange(v, lo, hi) {
    if (String(v).trim() === "" || isNaN(Number(v))) return "406";
    const n = Number(v);
    return n < lo || n > hi ? "407" : null;
  }
  return {
    Initialize: function (arg) {
      if (state === "running") return fail("103", "false");
      if (state === "terminated") return fail("104", "false");
      state = "running";
      return ok("true");
    },
    GetValue: function (el) {
      if (state === "not-initialized") return fail("122", "");
      if (state === "terminated") return fail("123", "");
      const access = Object.hasOwn(ACCESS, el) ? ACCESS[el] : undefined;
      if (!access) return fail("401", "");
      if (access === "w") return fail("405", "");
      if (values[el] === undefined) return fail("403", "");
      return ok(String(values[el]));
    },
    SetValue: function (el, v) {
      if (state === "not-initialized") return fail("132", "false");
      if (state === "terminated") return fail("133", "false");
      const access = Object.hasOwn(ACCESS, el) ? ACCESS[el] : undefined;
      if (!access) return fail("401", "false");
      if (access === "r") return fail("404", "false");
      const value = String(v);
      if (el === "cmi.completion_status" && COMPLETION.indexOf(value) === -1) return fail("406", "false");
      if (el === "cmi.success_status" && SUCCESS.indexOf(value) === -1) return fail("406", "false");
      if (el === "cmi.score.scaled") { const e = inRange(value, -1, 1); if (e) return fail(e, "false"); }
      if (el === "cmi.progress_measure") { const e = inRange(value, 0, 1); if (e) return fail(e, "false"); }
      values[el] = value;
      return ok("true");
    },
    Commit: function (arg) {
      if (state === "not-initialized") return fail("142", "false");
      if (state === "terminated") return fail("143", "false");
      return ok("true");
    },
    Terminate: function (arg) {
      if (state === "not-initialized") return fail("112", "false");
      if (state === "terminated") return fail("113", "false");
      state = "terminated";
      return ok("true");
    },
    GetLastError: function () { return lastError; }
  };
}`,
            tests: [
              {
                name: "state errors before initialisation: 122, 132, 142, 112",
                check: "(function(){ const a=createScorm2004Api({}); const codes=[]; a.GetValue('cmi.location'); codes.push(a.GetLastError()); a.SetValue('cmi.location','p1'); codes.push(a.GetLastError()); a.Commit(''); codes.push(a.GetLastError()); const t=a.Terminate(''); codes.push(a.GetLastError()); return codes.join(',')==='122,132,142,112' && t==='false'; })()",
              },
              {
                name: "state errors after termination: 123, 133, 143, 113, 104",
                check: "(function(){ const a=createScorm2004Api({}); a.Initialize(''); a.Terminate(''); const codes=[]; a.GetValue('cmi.location'); codes.push(a.GetLastError()); a.SetValue('cmi.location','p1'); codes.push(a.GetLastError()); a.Commit(''); codes.push(a.GetLastError()); a.Terminate(''); codes.push(a.GetLastError()); a.Initialize(''); codes.push(a.GetLastError()); return codes.join(',')==='123,133,143,113,104'; })()",
              },
              {
                name: "a normal session works and stores strings",
                check: "(function(){ const a=createScorm2004Api({'cmi.learner_id':'learner-0042'}); return a.Initialize('')==='true' && a.GetValue('cmi.learner_id')==='learner-0042' && a.GetValue('cmi.completion_status')==='unknown' && a.SetValue('cmi.score.scaled',0.85)==='true' && a.GetValue('cmi.score.scaled')==='0.85' && a.SetValue('cmi.success_status','passed')==='true' && a.Commit('')==='true' && a.Terminate('')==='true' && a.GetLastError()==='0'; })()",
              },
              {
                name: "inherited names such as toString are undefined elements (401), not data",
                check: "(function(){ const a=createScorm2004Api({}); a.Initialize(''); const g=a.GetValue('toString'); const e1=a.GetLastError(); const s=a.SetValue('constructor','x'); const e2=a.GetLastError(); return g==='' && e1==='401' && s==='false' && e2==='401'; })()",
              },
              {
                name: "data model errors: 401, 403, 404, 405",
                check: "(function(){ const a=createScorm2004Api({}); a.Initialize(''); const codes=[]; a.GetValue('cmi.completionstatus'); codes.push(a.GetLastError()); const loc=a.GetValue('cmi.location'); codes.push(a.GetLastError()); a.SetValue('cmi.learner_id','x'); codes.push(a.GetLastError()); a.GetValue('cmi.exit'); codes.push(a.GetLastError()); return codes.join(',')==='401,403,404,405' && loc===''; })()",
              },
              {
                name: "vocabulary and range: 406 and 407",
                check: "(function(){ const a=createScorm2004Api({}); a.Initialize(''); const codes=[]; a.SetValue('cmi.completion_status','passed'); codes.push(a.GetLastError()); a.SetValue('cmi.score.scaled','1.5'); codes.push(a.GetLastError()); a.SetValue('cmi.score.scaled','high'); codes.push(a.GetLastError()); a.SetValue('cmi.progress_measure','-0.1'); codes.push(a.GetLastError()); const ok=a.SetValue('cmi.score.scaled','-1'); return codes.join(',')==='406,407,406,407' && ok==='true'; })()",
              },
            ],
            hints: [
              "Every function starts with the same two state checks; only the codes differ.",
              "Check element existence (401) before access (404/405), and access before value rules (406/407).",
              "For numbers, treat an empty or non-numeric string as a type mismatch (406) and a number outside the range as 407.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A SCO calls Terminate(\"\") from a Finish button and again from the page's unload handler. What does the second call return?",
              options: [
                "\"false\", with error \"112\" (Termination Before Initialization)",
                "\"false\", with error \"104\" (Content Instance Terminated)",
                "\"true\", because a repeated Terminate is ignored once data is saved",
                "\"false\", with error \"113\" (Termination After Termination)",
              ],
              answer: 3,
              feedback: [
                "112 is for terminating before Initialize was ever called.",
                "104 is returned when Initialize is called after termination.",
                "The state machine does not allow terminating twice, whether or not data was saved.",
                "Correct: a second Terminate after termination gives 113.",
              ],
              explain: "SCORM 2004 distinguishes terminating before initialisation (112) from terminating twice (113).",
            },
            {
              type: "single",
              prompt: "Content written for SCORM 1.2 calls SetValue(\"cmi.completion_status\", \"passed\") on a 2004 runtime. Which error should it receive?",
              options: [
                "406 Data Model Element Type Mismatch",
                "401 Undefined Data Model Element",
                "407 Data Model Element Value Out Of Range",
                "404 Data Model Element Is Read Only",
              ],
              answer: 0,
              feedback: [
                "Correct: \"passed\" is not in completion_status's vocabulary; in 2004 it belongs in success_status.",
                "The element exists, so it is not undefined.",
                "407 is for a number outside an element's allowed range; a word outside the vocabulary is a type mismatch.",
                "completion_status is read/write.",
              ],
              explain: "Vocabulary violations are type mismatches (406).",
            },
          ],
          takeaways: [
            "SCORM 2004 renames the API (API_1484_11) and its functions (Initialize, GetValue, SetValue, Commit, Terminate).",
            "Each state misuse has a distinct error code, such as 122 for reading before initialisation and 113 for terminating twice.",
            "Data model errors distinguish undefined (401), not yet set (403), read-only (404), write-only (405), wrong type (406) and out of range (407).",
          ],
          resources: [
            {
              title: "SCORM 2004 4th Edition Test Suite source (ADL GitHub)",
              url: "https://github.com/adlnet/SCORM-2004-4ed-Test-Suite",
              note: "ADL's reference code, including the 2004 data model definitions",
            },
          ],
        },
        {
          id: "scorm-status-mapping",
          title: "Completion versus success: mapping SCORM 1.2 status to SCORM 2004",
          objectives: [
            "Explain why SCORM 2004 separates completion_status from success_status",
            "Describe how completion thresholds and scaled passing scores relate to status",
            "Implement and document a mapping from SCORM 1.2 lesson_status and raw scores to SCORM 2004 values",
          ],
          body: `SCORM 1.2 asks one field, \`cmi.core.lesson_status\`, to answer two different questions. SCORM 2004 separates them:

- **Completion**: did the learner experience enough of the content? Stored in \`cmi.completion_status\` as \`completed\`, \`incomplete\`, \`not attempted\` or \`unknown\`.
- **Success**: did the learner demonstrate mastery? Stored in \`cmi.success_status\` as \`passed\`, \`failed\` or \`unknown\`.

The split lets you represent situations 1.2 could not: a learner who completed everything but failed, or one who passed a pre-test without reading the content.

## Thresholds from the manifest

SCORM 2004 can also move some decisions from the content into the package's manifest:

- A **completion threshold** (exposed to content as the read-only \`cmi.completion_threshold\`) works with \`cmi.progress_measure\`, a number from 0 to 1 that the content reports. When a threshold is defined, the LMS can determine completion by comparing the reported progress with it, so the content does not have to decide.
- A **scaled passing score** (read-only \`cmi.scaled_passing_score\`, from the primary objective's \`imsss:minNormalizedMeasure\` in the manifest) plays the equivalent role for success, compared with \`cmi.score.scaled\`.

This matters for mapping: SCORM 1.2's \`adlcp:masteryscore\` is a raw score in the 1.2 manifest. Its 2004 counterpart is a minimum normalised measure on the primary objective (with \`satisfiedByMeasure="true"\`), expressed on the scaled range. It is *not* the completion threshold, which is about progress, not mastery.

## Scores: raw versus scaled

SCORM 1.2 has \`cmi.core.score.raw\`, \`.min\` and \`.max\` but no scaled score. SCORM 2004 adds \`cmi.score.scaled\`, from -1 to 1. To convert, you need the range. SCORM 1.2 expects these three values to lie between 0 and 100, with the content normalising its own scores, but some packages do not follow that rule. Check the source package, and treat a range you cannot confirm as unknown:

\`\`\`javascript
function scaledFromRaw(raw, min, max) {
  const r = Number(raw), lo = Number(min), hi = Number(max);
  if ([raw, min, max].some((v) => v === undefined || v === "") || hi === lo) return null;
  return (r - lo) / (hi - lo);
}
scaledFromRaw("72", "0", "80"); // 0.9
scaledFromRaw("72", "", "");    // null: range unknown, do not guess
\`\`\`

The second call returns \`null\` on purpose. Plenty of 1.2 content sets only \`raw\`. Assuming a range of 0 to 100 would quietly turn a raw score of 72 out of 80 into 0.72 instead of 0.9, which could flip a pass into a fail. Unknown is a valid answer; a wrong number is not.

## A mapping is a design decision

ADL does not publish an official table for converting a 1.2 \`lesson_status\` into the two 2004 elements. When you migrate data or build a bridge, you have to choose a mapping, write it down and test it. Here is one defensible table:

| 1.2 lesson_status | 2004 completion_status | 2004 success_status | Reasoning |
|---|---|---|---|
| \`passed\` | \`completed\` | \`passed\` | Mastery was assessed, so the attempt was finished |
| \`failed\` | \`completed\` | \`failed\` | Same reasoning: a judged attempt |
| \`completed\` | \`completed\` | \`unknown\` | No mastery information |
| \`incomplete\` | \`incomplete\` | \`unknown\` | Started but not finished |
| \`browsed\` | \`incomplete\` | \`unknown\` | Viewed in browse mode, not taken for credit; record the mode separately |
| \`not attempted\` | \`not attempted\` | \`unknown\` | Never started |

The \`browsed\` row has no direct equivalent: SCORM 2004 handles browsing through \`cmi.mode\`, not through a status value. Another team might reasonably map it to \`not attempted\`. What matters is that the choice is documented, applied consistently and covered by tests.

:::example Worked example: one migrated record
A synthetic 1.2 record for \`learner-0107\` has \`lesson_status = "failed"\`, \`raw = "54"\`, \`min = "0"\`, \`max = "90"\`. Applying the table and the scaling rule gives \`completion_status = "completed"\`, \`success_status = "failed"\` and \`scaled = 0.6\`. A report that previously showed "failed" can now also say the learner finished the module, which is the information an instructor needs to plan support.
:::

## Interactions and objectives

Status and score summarise a whole SCO. Two indexed collections hold the detail, and both change between versions.

- **Interactions** record individual responses, such as one quiz question. Each entry is written at an index, for example \`cmi.interactions.0.id\` and \`cmi.interactions.0.type\`. Content reads \`cmi.interactions._count\` to find the next free index. In SCORM 1.2 the entries are write-only (only \`_count\` can be read), the response is \`cmi.interactions.n.student_response\`, the time is a time of day in \`cmi.interactions.n.time\`, and a wrong answer has the result \`wrong\`. SCORM 2004 makes the entries readable, renames the response to \`learner_response\`, records a full date and time in \`timestamp\`, and uses \`incorrect\` instead of \`wrong\`.
- **Objectives** record progress on named objectives inside the SCO: \`cmi.objectives.n.id\` with a score and a status. SCORM 1.2 has one \`cmi.objectives.n.status\` with the same mixed vocabulary as \`lesson_status\`. SCORM 2004 splits it into \`cmi.objectives.n.success_status\` and \`cmi.objectives.n.completion_status\`, just as it does for the SCO as a whole.

A migration therefore renames fields, converts \`wrong\` to \`incorrect\`, and maps each objective's status with the same kind of table as above. If you move interaction data to xAPI, the xAPI specification defines interaction activities (activity type \`http://adlnet.gov/expapi/activities/cmi.interaction\`) whose \`interactionType\` and \`correctResponsesPattern\` were based on the SCORM 2004 data model, so the mapping is close but still needs testing.

:::warning Common mistake
Mapping \`failed\` to \`incomplete\` "because they did not finish successfully" mixes the two dimensions SCORM 2004 was designed to separate. Completion is about progress, success about mastery. Keep them independent.
:::

## Real-world application

When an institution moves from a 1.2-only LMS to a newer platform, historical completion records often need converting so that compliance reports still work. A documented, tested mapping function, like the one you write next, is what lets an auditor trust that "completed in 2019" means the same thing before and after the migration.`,
          keyTerms: [
            {
              term: "Completion threshold",
              definition: "A manifest value from 0 to 1, exposed as cmi.completion_threshold, against which reported progress_measure can be compared to decide completion.",
            },
            {
              term: "Scaled passing score",
              definition: "The minimum cmi.score.scaled for success, exposed as cmi.scaled_passing_score and defined by the primary objective's minNormalizedMeasure.",
            },
            {
              term: "cmi.progress_measure",
              definition: "A SCORM 2004 value from 0 to 1 describing how much of the content the learner has completed.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Map SCORM 1.2 records to SCORM 2004",
            prompt: `Write \`map12to2004(record)\`. \`record\` has \`lesson_status\` and optional \`raw\`, \`min\` and \`max\` strings (as SCORM 1.2 stores them).

Return \`{ completion_status, success_status, scaled }\` using the mapping table in the lesson.

- \`scaled\` is \`(raw - min) / (max - min)\` rounded to 4 decimal places, or \`null\` if any of raw, min or max is missing or empty, or if max equals min. Clamp the result to the range -1 to 1.
- Throw an \`Error\` for a \`lesson_status\` that is not one of the six SCORM 1.2 values.`,
            starter: `function map12to2004(record) {
  return { completion_status: "unknown", success_status: "unknown", scaled: null };
}`,
            solution: `const MAP_12_TO_2004 = {
  "passed": ["completed", "passed"],
  "failed": ["completed", "failed"],
  "completed": ["completed", "unknown"],
  "incomplete": ["incomplete", "unknown"],
  "browsed": ["incomplete", "unknown"],
  "not attempted": ["not attempted", "unknown"]
};

function map12to2004(record) {
  const pair = MAP_12_TO_2004[record.lesson_status];
  if (!pair) throw new Error("Unknown SCORM 1.2 lesson_status: " + record.lesson_status);
  let scaled = null;
  const parts = [record.raw, record.min, record.max];
  const missing = parts.some(function (v) { return v === undefined || v === null || String(v).trim() === ""; });
  if (!missing && Number(record.max) !== Number(record.min)) {
    const s = (Number(record.raw) - Number(record.min)) / (Number(record.max) - Number(record.min));
    scaled = Math.round(Math.max(-1, Math.min(1, s)) * 10000) / 10000;
  }
  return { completion_status: pair[0], success_status: pair[1], scaled: scaled };
}`,
            tests: [
              {
                name: "passed and failed map to completed plus success",
                check: "(function(){ const p=map12to2004({lesson_status:'passed'}); const f=map12to2004({lesson_status:'failed'}); return p.completion_status==='completed' && p.success_status==='passed' && f.completion_status==='completed' && f.success_status==='failed'; })()",
              },
              {
                name: "completed, incomplete, browsed and not attempted follow the table",
                check: "(function(){ const r=['completed','incomplete','browsed','not attempted'].map(function(s){ const m=map12to2004({lesson_status:s}); return m.completion_status+'/'+m.success_status; }); return r.join(',')==='completed/unknown,incomplete/unknown,incomplete/unknown,not attempted/unknown'; })()",
              },
              {
                name: "scales raw scores using min and max",
                check: "Math.abs(map12to2004({lesson_status:'failed',raw:'54',min:'0',max:'90'}).scaled - 0.6) < 1e-9 && Math.abs(map12to2004({lesson_status:'passed',raw:'72',min:'0',max:'80'}).scaled - 0.9) < 1e-9",
              },
              {
                name: "returns null instead of guessing a range",
                check: "map12to2004({lesson_status:'passed',raw:'72'}).scaled === null && map12to2004({lesson_status:'passed',raw:'5',min:'5',max:'5'}).scaled === null && map12to2004({lesson_status:'passed',raw:'',min:'0',max:'100'}).scaled === null",
              },
              {
                name: "rejects unknown statuses",
                check: "(function(){ try { map12to2004({lesson_status:'done'}); return false; } catch(e) { return true; } })()",
              },
            ],
            hints: [
              "Store the table as an object from 1.2 status to a [completion, success] pair.",
              "Check for missing values with String(v).trim() === \"\" as well as undefined.",
              "Math.round(x * 10000) / 10000 rounds to 4 decimal places.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A 1.2 package's manifest has adlcp:masteryscore set to 80. You are rebuilding it as SCORM 2004.",
              prompt: "Where should the mastery requirement go in the 2004 manifest?",
              options: [
                "Nowhere: SCORM 2004 cannot express a pass mark",
                "On the primary objective, satisfied by a minimum normalised measure",
                "In the completion threshold, because masteryscore marked completion in 1.2",
                "In cmi.suspend_data, where the content can read it at launch",
              ],
              answer: 1,
              feedback: [
                "SCORM 2004 expresses pass marks through objectives and the scaled passing score.",
                "Correct: mastery maps to the primary objective's minNormalizedMeasure with satisfiedByMeasure=\"true\", on the scaled range.",
                "masteryscore decided passed or failed, which is mastery; the completion threshold is about progress.",
                "suspend_data is content state written at runtime, not a manifest setting the LMS can evaluate.",
              ],
              explain: "1.2 masteryscore corresponds to a 2004 primary objective satisfied by measure.",
            },
            {
              type: "single",
              prompt: "A migration script copies SCORM 1.2 interaction records into SCORM 2004. Which change must it make to each interaction?",
              options: [
                "Rename student_response to learner_response and convert a wrong result to incorrect",
                "None: interaction element names and result values are the same in both versions",
                "Drop the interactions, because SCORM 2004 keeps only one score per SCO",
                "Move each interaction into cmi.objectives, because SCORM 2004 removed cmi.interactions",
              ],
              answer: 0,
              feedback: [
                "Correct: 2004 renamed the response element and replaced the result value wrong with incorrect.",
                "The response element and the wrong/incorrect result value both changed, so a straight copy produces invalid 2004 data.",
                "SCORM 2004 still has cmi.interactions, so the per-question detail can be kept.",
                "cmi.interactions still exists in 2004; objectives record progress on named objectives, not individual responses.",
              ],
              explain: "SCORM 2004 keeps cmi.interactions but renames student_response to learner_response, uses timestamp instead of time, and uses incorrect instead of wrong.",
            },
          ],
          takeaways: [
            "SCORM 2004 records completion and success separately; keep the two dimensions independent.",
            "A raw score can only be scaled when min and max are known; return unknown rather than guessing.",
            "There is no official 1.2 to 2004 status table, so document your mapping and test it.",
          ],
        },
        {
          id: "scorm-sequencing-and-state",
          title: "Sequencing orientation and resumable state",
          objectives: [
            "Describe what SCORM 2004 sequencing controls and where it is defined",
            "Explain how content requests navigation with adl.nav.request",
            "Check suspend data against the limits of each SCORM version",
          ],
          body: `SCORM 2004 added **sequencing and navigation**: rules, written in the manifest, that decide which activity a learner can launch next and how results roll up through the course structure. It is the most complex part of SCORM, and many LMSs and authoring tools implement only part of it. You need an orientation, not mastery, to recognise it in a package and to ask the right questions.

## The activity tree

The LMS turns the default organization into an **activity tree**: each item becomes an activity, and items with children become clusters. Sequencing rules are attached to items (and to the organization) inside \`imsss:sequencing\` elements. The main parts of a sequencing definition are:

| Element | What it controls |
|---|---|
| \`imsss:controlMode\` | Whether learners may choose activities freely (\`choice\`) or move with Continue and Previous (\`flow\`), plus \`choiceExit\` and \`forwardOnly\` |
| \`imsss:sequencingRules\` | Conditions such as "skip this activity if its objective is already satisfied" |
| \`imsss:limitConditions\` | Limits such as the number of attempts |
| \`imsss:objectives\` | Learning objectives, including the primary objective and how it is satisfied |
| \`imsss:rollupRules\` | How children's results combine into the parent's status |

By default, \`choice\` and \`choiceExit\` are true and \`flow\` and \`forwardOnly\` are false.

## Worked example: a guided course with a pass mark

\`\`\`xml
<organization identifier="ORG-LAB">
  <title>Laboratory safety</title>
  <item identifier="ITEM-INTRO" identifierref="RES-INTRO">
    <title>Introduction</title>
  </item>
  <item identifier="ITEM-QUIZ" identifierref="RES-QUIZ">
    <title>Safety check</title>
    <imsss:sequencing>
      <imsss:objectives>
        <imsss:primaryObjective objectiveID="PASS-QUIZ" satisfiedByMeasure="true">
          <imsss:minNormalizedMeasure>0.8</imsss:minNormalizedMeasure>
        </imsss:primaryObjective>
      </imsss:objectives>
    </imsss:sequencing>
  </item>
  <imsss:sequencing>
    <imsss:controlMode choice="false" flow="true"/>
  </imsss:sequencing>
</organization>
\`\`\`

The organization-level \`controlMode\` turns off free choice and turns on flow, so learners move through the introduction and then the quiz in order. The quiz's primary objective is satisfied when its scaled score reaches 0.8, which the quiz SCO sees as \`cmi.scaled_passing_score\`.

## Navigation requests from content

Under sequencing, content does not open the next page itself. It asks the LMS by setting \`adl.nav.request\` and then terminating:

\`\`\`javascript
api.SetValue("adl.nav.request", "continue");
api.Terminate("");   // the LMS processes the request after termination
\`\`\`

Valid requests include \`continue\`, \`previous\`, \`exit\`, \`exitAll\`, \`abandon\`, \`abandonAll\`, \`suspendAll\` and targeted \`choice\` and \`jump\` requests written as \`{target=ITEM-ID}choice\`. The sequencing rules decide whether the request is allowed.

## Resumable state: suspend data

Whatever the version, content saves its own state for the next session in \`cmi.suspend_data\` and a bookmark in the location element. Learners leave in the middle of things, so this is what makes "resume where you left off" work. The limits differ by version, and exceeding them is one of the most common causes of lost progress:

| Version | suspend_data limit | Location element and limit |
|---|---|---|
| SCORM 1.2 | 4096 characters | \`cmi.core.lesson_location\`, 255 |
| SCORM 2004 2nd Edition | 4000 characters | \`cmi.location\`, 1000 |
| SCORM 2004 3rd and 4th Editions | 64000 characters | \`cmi.location\`, 1000 |

To resume properly in 2004, the content should also set \`cmi.exit\` to \`suspend\` when the learner leaves part-way, so the LMS knows to resume the attempt rather than start a new one.

:::warning Suspend data fills up
Storing a full JSON object of every answer, with long keys, in suspend data works in testing and then fails for learners who answer many questions. Keep suspend data compact (short keys, delimiters), check its length before saving, and decide what to drop if it would overflow. Silent truncation by an LMS corrupts JSON, and the learner loses everything.
:::

## Test sequencing before you buy

Before buying an authoring tool or an LMS, test sequencing with your real courses: does the LMS respect flow-only navigation? Does it honour attempt limits? Many products advertise "SCORM 2004 support" while implementing only the runtime, not the sequencing engine. And for every package, check the version you publish against the suspend data your content needs.`,
          keyTerms: [
            {
              term: "Sequencing",
              definition: "SCORM 2004 rules, defined in the manifest, that control which activities a learner may launch and how results roll up.",
            },
            {
              term: "Activity tree",
              definition: "The tree of activities the LMS builds from the default organization's items.",
            },
            {
              term: "adl.nav.request",
              definition: "The SCORM 2004 element content sets to ask the LMS for navigation such as continue, previous or suspendAll.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Pack and check suspend data",
            prompt: `Write two functions.

1. \`packAnswers(answers)\` takes an object such as \`{ q2: "a", q1: "b" }\` and returns a compact string with keys in sorted order: \`"q1=b;q2=a"\`. An empty object gives \`""\`.
2. \`checkSuspendData(data, version)\` returns \`{ ok, length, limit }\`. The limit is 4096 for \`"1.2"\`, 4000 for \`"2004-2nd"\`, and 64000 for \`"2004-3rd"\` and \`"2004-4th"\`. \`ok\` is true when the length is at most the limit. Throw an \`Error\` for any other version.`,
            starter: `function packAnswers(answers) {
  return JSON.stringify(answers);
}

function checkSuspendData(data, version) {
  return { ok: true, length: data.length, limit: Infinity };
}`,
            solution: `const SUSPEND_LIMITS = { "1.2": 4096, "2004-2nd": 4000, "2004-3rd": 64000, "2004-4th": 64000 };

function packAnswers(answers) {
  return Object.keys(answers).sort().map(function (k) { return k + "=" + answers[k]; }).join(";");
}

function checkSuspendData(data, version) {
  const limit = SUSPEND_LIMITS[version];
  if (limit === undefined) throw new Error("Unknown SCORM version: " + version);
  return { ok: data.length <= limit, length: data.length, limit: limit };
}`,
            tests: [
              {
                name: "packs answers compactly in key order",
                check: "packAnswers({q2:'a',q1:'b',q10:'c'}) === 'q1=b;q10=c;q2=a' && packAnswers({}) === ''",
              },
              {
                name: "applies the SCORM 1.2 limit",
                check: "(function(){ const big=new Array(4098).join('x'); const r=checkSuspendData(big,'1.2'); const r2=checkSuspendData(big.slice(0,4096),'1.2'); return big.length===4097 && r.ok===false && r.limit===4096 && r.length===4097 && r2.ok===true; })()",
              },
              {
                name: "distinguishes 2004 editions",
                check: "(function(){ const s=new Array(4501).join('y'); return checkSuspendData(s,'2004-2nd').ok===false && checkSuspendData(s,'2004-3rd').ok===true && checkSuspendData(s,'2004-4th').limit===64000; })()",
              },
              {
                name: "rejects unknown versions",
                check: "(function(){ try { checkSuspendData('x','2004'); return false; } catch(e){ return true; } })()",
              },
            ],
            hints: [
              "Object.keys(answers).sort() gives the keys in order; map them to \"key=value\" and join with \";\".",
              "Keep the limits in a lookup object and throw when the version is not in it.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Under SCORM 2004 sequencing, how should a SCO ask to move to the next activity?",
              options: [
                "Change window.location to the next SCO's launch file in the manifest",
                "Set cmi.location to the identifier of the next item in the organization",
                "Set adl.nav.request to \"continue\" and then call Terminate",
                "Call Initialize on the next SCO once the current one has committed",
              ],
              answer: 2,
              feedback: [
                "Navigating directly bypasses the LMS and its sequencing rules.",
                "cmi.location is a bookmark inside the current SCO, not a navigation request.",
                "Correct: the LMS evaluates the request against the sequencing rules after termination.",
                "Content never initialises another SCO; the LMS launches activities.",
              ],
              explain: "Content requests navigation; the LMS decides, according to sequencing.",
            },
          ],
          takeaways: [
            "Sequencing rules live in imsss:sequencing elements in the manifest and act on the activity tree.",
            "Content asks for navigation with adl.nav.request; the LMS decides.",
            "suspend_data limits are 4096 characters in 1.2, 4000 in 2004 2nd Edition and 64000 in the 3rd and 4th Editions.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Which SCORM 2004 call replaces SCORM 1.2's LMSFinish(\"\")?",
            options: ["Commit(\"\")", "Exit(\"\")", "Finish(\"\")", "Terminate(\"\")"],
            answer: 3,
            feedback: [
              "Commit persists data but does not end the session.",
              "There is no Exit function; cmi.exit is a data model element.",
              "There is no Finish function in SCORM 2004.",
              "Correct: SCORM 2004 uses Terminate.",
            ],
            explain: "LMSFinish became Terminate in SCORM 2004.",
          },
          {
            type: "fill",
            prompt: "In SCORM 2004, calling GetValue before Initialize sets the last error to ____.",
            accept: ["122"],
            explain: "122 is Retrieve Data Before Initialization.",
          },
          {
            type: "multi",
            prompt: "Which values can cmi.success_status hold? Select all that apply.",
            options: [
              "failed",
              "passed",
              "unknown",
              "incomplete",
              "completed",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes: failed records that the learner did not reach the passing score.",
              "Yes: passed records that the learner reached the passing score.",
              "Yes: the default when mastery has not been judged.",
              "No: incomplete belongs to cmi.completion_status.",
              "No: completed belongs to cmi.completion_status.",
            ],
            explain: "success_status is passed, failed or unknown; completion values belong to completion_status.",
          },
          {
            type: "scenario",
            scenario: "During a migration, a teammate converts 1.2 records with raw = \"36\" and no min or max to scaled = 0.36, assuming a range of 0 to 100. The original course was scored out of 40.",
            prompt: "What is the problem, and what should the converter do?",
            options: [
              "The guess turns 90% into 36%; with no known range, record scaled as unknown",
              "Nothing: SCORM 1.2 raw scores are percentages, so dividing by 100 is the standard mapping",
              "Set scaled to 1 for each passed learner, as only pass or fail transfers",
              "Use the highest raw score in the data set as the maximum and divide by it",
            ],
            answer: 0,
            feedback: [
              "Correct: 36 out of 40 is 0.9, so the guess is badly wrong; unknown is safer than a wrong number.",
              "SCORM 1.2 says 0 to 100, but this course was scored out of 40, so its content does not follow the rule.",
              "That would discard the real score information that 2004 can hold.",
              "The best score in a sample is not the maximum possible score, so this still invents a range.",
            ],
            explain: "Scaling requires the range. Without min and max, record the scaled score as unknown.",
          },
          {
            type: "debug",
            prompt: "This SCORM 2004 SCO tries to record a pass but one call always fails with error 406. Click the faulty line.",
            language: "javascript",
            code: `api.Initialize("");
api.SetValue("cmi.score.scaled", "0.9");
api.SetValue("cmi.completion_status", "passed");
api.Commit("");
api.Terminate("");`,
            answerLine: 3,
            fix: "api.SetValue(\"cmi.success_status\", \"passed\");",
            explain: "\"passed\" belongs to cmi.success_status. Setting it on completion_status is a type mismatch (406).",
          },
          {
            type: "single",
            prompt: "A SCORM 2004 3rd Edition course stores 10000 characters of suspend data. What happens if the same content is published as SCORM 1.2?",
            options: [
              "The LMS compresses suspend data automatically when it passes the 1.2 limit",
              "It exceeds SCORM 1.2's limit of 4096 characters, so data may be lost",
              "Nothing: suspend_data has allowed 64000 characters since SCORM 1.2",
              "SCORM 1.2 has no suspend_data element, so the state is not saved at all",
            ],
            answer: 1,
            feedback: [
              "There is no automatic compression in the specification.",
              "Correct: 1.2 allows 4096 characters, so the LMS may reject or truncate the data.",
              "Only the 2004 3rd and 4th Editions allow 64000 characters.",
              "SCORM 1.2 has cmi.suspend_data, so state can be saved up to its smaller limit.",
            ],
            explain: "suspend_data limits differ by version; 1.2 is much smaller.",
          },
          {
            type: "short",
            prompt: "Explain why SCORM 2004 separates completion_status and success_status, using an example a teacher would care about.",
            modelAnswer: "Completion and success answer different questions: did the learner work through the content, and did they show mastery? A learner who finished every page but failed the quiz needs different support from one who skipped the content and passed a pre-test. SCORM 1.2's single lesson_status could only record one of those facts; 2004 records both independently.",
            keyPoints: [
              "Completion is about progress, success about mastery",
              "A concrete case where the two differ (completed but failed, or passed without completing)",
              "SCORM 1.2's single field cannot express both",
            ],
          },
        ],
      },
    },
    {
      id: "xapi-and-cmi5",
      title: "xAPI and cmi5",
      summary: "How xAPI decouples tracking from the browser and the LMS, and how cmi5 adds LMS launch, authorisation and completion rules on top of it.",
      lessons: [
        {
          id: "xapi-decoupling",
          title: "xAPI: tracking without the browser frame",
          objectives: [
            "Explain how xAPI removes SCORM's dependency on a browser window hierarchy",
            "Identify the required and common parts of an xAPI statement",
            "Build a completion statement with a correctly formatted result",
          ],
          body: `SCORM ties tracking to a place: a web page running inside an LMS frame, calling a JavaScript object. That excludes a great deal of learning: a mobile app used offline on a train, a flight simulator, a virtual lab, a workplace observation recorded by a supervisor. The Experience API (xAPI), from the ADL Initiative, removes that tie.

## The decoupling

With xAPI, any software that can make an HTTP request records learning by sending **statements** to a **Learning Record Store (LRS)**. There is no window hierarchy, no API object and no requirement that an LMS launched the activity. The LRS might sit inside an LMS, or it might be a separate service that several systems share.

| | SCORM | xAPI |
|---|---|---|
| Where content runs | A browser page launched by the LMS | Anywhere that can send HTTP requests |
| How data moves | JavaScript calls to an API object in a parent window | HTTP requests to the LRS's Statements resource |
| What is recorded | A fixed data model (status, score, location) | Open-ended statements: actor, verb, object and more |
| Cross-origin hosting | Breaks discovery | Normal; access is controlled by LRS credentials |

xAPI 1.0.3 was the long-standing version. xAPI 2.0 was published as an IEEE standard, IEEE 9274.1.1-2023.

## Statement basics

A statement says *who* did *what* to *which thing*, optionally with a result and context:

\`\`\`json
{
  "actor": {
    "objectType": "Agent",
    "account": { "homePage": "https://lms.example.edu", "name": "learner-0042" }
  },
  "verb": {
    "id": "http://adlnet.gov/expapi/verbs/completed",
    "display": { "en-US": "completed" }
  },
  "object": {
    "objectType": "Activity",
    "id": "https://content.example.edu/activities/lab-safety",
    "definition": { "name": { "en-US": "Laboratory safety" } }
  },
  "result": {
    "completion": true,
    "score": { "scaled": 0.85 },
    "duration": "PT12M34S"
  },
  "timestamp": "2026-11-03T10:15:00Z"
}
\`\`\`

- \`actor\`, \`verb\` and \`object\` are required. The other top-level properties include \`result\`, \`context\`, \`timestamp\`, \`attachments\`, an \`id\` (recommended) and \`stored\` and \`authority\`, which the LRS sets.
- Verbs and activities are identified by IRIs. The \`display\` text is for humans; systems compare the \`id\`.
- The actor here uses an **account** (a home page and an opaque name) rather than an email address. That keeps personal data out of the statement, which is the right default for synthetic and real learners alike.
- \`result.score.scaled\` runs from -1 to 1, like SCORM 2004. \`result.duration\` is an ISO 8601 duration.

This course uses statements only as far as interoperability needs. The sibling course [Learning Event Data Models](#/course/learning-event-data-models) covers verbs, context, profiles and statement design in depth.

## Sending a statement

Statements go to the LRS's Statements resource, \`{endpoint}/statements\`, with an \`X-Experience-API-Version\` header on every request:

\`\`\`javascript
fetch("https://lrs.example.edu/xapi/statements", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "X-Experience-API-Version": "1.0.3",
    "Authorization": "Basic " + credentials   // issued by the LRS, never hard-coded in public content
  },
  body: JSON.stringify(statement)
});
\`\`\`

:::warning Credentials in the browser
Teams sometimes put long-lived LRS credentials inside the content's JavaScript so that every learner's browser can post statements. Anyone can read those credentials and write (or read) statements for any learner. Use short-lived credentials issued per launch, which is exactly the problem cmi5's launch process solves in the next lesson, or send statements from your server.
:::

## Worked example: durations

ISO 8601 durations confuse people because they are not clock times. Twelve minutes and thirty-four seconds is \`PT12M34S\`; one hour exactly is \`PT1H\`. The \`P\` starts the duration and the \`T\` separates date parts from time parts. A helper keeps this consistent:

\`\`\`javascript
function isoDuration(totalSeconds) {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  let out = "PT";
  if (h) out += h + "H";
  if (m) out += m + "M";
  if (s || out === "PT") out += s + "S";
  return out;
}
isoDuration(754);  // "PT12M34S"
isoDuration(3600); // "PT1H"
\`\`\`

## Real-world application

xAPI is the right tool when learning happens outside a browser-based LMS, or when you need richer records than completion and score. It is not, on its own, a replacement for an LMS: plain xAPI says nothing about who may launch what, how content gets credentials, or when a course counts as complete. Those gaps are why cmi5 exists.`,
          keyTerms: [
            {
              term: "Statement",
              definition: "An xAPI record of learning with a required actor, verb and object, and optional result, context and timestamp.",
            },
            {
              term: "LRS",
              definition: "Learning Record Store: the service that receives and stores xAPI statements at its Statements resource.",
            },
            {
              term: "IRI",
              definition: "Internationalized Resource Identifier, used in xAPI to identify verbs and activities unambiguously.",
            },
            {
              term: "ISO 8601 duration",
              definition: "A duration format such as PT12M34S, used for xAPI result.duration and SCORM 2004 session_time.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Emit a completion statement",
            prompt: `Write \`buildCompletionStatement(input)\`. \`input\` has \`homePage\`, \`learner\` (an account name), \`activityId\`, \`activityName\`, \`scaled\` (a number or \`null\`), \`seconds\` and \`timestamp\`.

Return an xAPI statement object with:
- an \`actor\` of \`objectType\` \`"Agent"\` identified by \`account: { homePage, name }\`
- the ADL \`completed\` verb (\`http://adlnet.gov/expapi/verbs/completed\`) with an \`en-US\` display
- an \`Activity\` object with the id and an \`en-US\` name in \`definition.name\`
- a \`result\` with \`completion: true\`, a \`duration\` in ISO 8601 form (for example 754 seconds is \`"PT12M34S"\`, 3600 is \`"PT1H"\`, 0 is \`"PT0S"\`) and, only when \`scaled\` is not \`null\`, \`score: { scaled }\`
- the given \`timestamp\`

Throw an \`Error\` if \`scaled\` is not \`null\` and is outside -1 to 1.`,
            starter: `function buildCompletionStatement(input) {
  return {
    actor: { name: input.learner },
    verb: "completed",
    object: input.activityId
  };
}`,
            solution: `function isoDuration(total) {
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  let out = "PT";
  if (h) out += h + "H";
  if (m) out += m + "M";
  if (s || out === "PT") out += s + "S";
  return out;
}

function buildCompletionStatement(input) {
  if (input.scaled !== null && (input.scaled < -1 || input.scaled > 1)) {
    throw new Error("scaled must be between -1 and 1");
  }
  const result = { completion: true, duration: isoDuration(input.seconds) };
  if (input.scaled !== null) result.score = { scaled: input.scaled };
  return {
    actor: { objectType: "Agent", account: { homePage: input.homePage, name: input.learner } },
    verb: { id: "http://adlnet.gov/expapi/verbs/completed", display: { "en-US": "completed" } },
    object: {
      objectType: "Activity",
      id: input.activityId,
      definition: { name: { "en-US": input.activityName } }
    },
    result: result,
    timestamp: input.timestamp
  };
}`,
            tests: [
              {
                name: "actor, verb and object follow the xAPI shape",
                check: "(function(){ const s=buildCompletionStatement({homePage:'https://lms.example.edu',learner:'learner-0042',activityId:'https://content.example.edu/activities/lab-safety',activityName:'Laboratory safety',scaled:0.85,seconds:754,timestamp:'2026-11-03T10:15:00Z'}); return s.actor.objectType==='Agent' && s.actor.account.name==='learner-0042' && s.actor.account.homePage==='https://lms.example.edu' && s.verb.id==='http://adlnet.gov/expapi/verbs/completed' && s.verb.display['en-US']==='completed' && s.object.objectType==='Activity' && s.object.definition.name['en-US']==='Laboratory safety' && s.timestamp==='2026-11-03T10:15:00Z'; })()",
              },
              {
                name: "result has completion, score and duration",
                check: "(function(){ const s=buildCompletionStatement({homePage:'h',learner:'l',activityId:'a',activityName:'n',scaled:0.85,seconds:754,timestamp:'t'}); return s.result.completion===true && s.result.score.scaled===0.85 && s.result.duration==='PT12M34S'; })()",
              },
              {
                name: "formats durations and omits an unknown score",
                check: "(function(){ const a=buildCompletionStatement({homePage:'h',learner:'l',activityId:'a',activityName:'n',scaled:null,seconds:3600,timestamp:'t'}); const b=buildCompletionStatement({homePage:'h',learner:'l',activityId:'a',activityName:'n',scaled:0,seconds:0,timestamp:'t'}); const c=buildCompletionStatement({homePage:'h',learner:'l',activityId:'a',activityName:'n',scaled:null,seconds:3725,timestamp:'t'}); return a.result.duration==='PT1H' && !('score' in a.result) && b.result.duration==='PT0S' && b.result.score.scaled===0 && c.result.duration==='PT1H2M5S'; })()",
              },
              {
                name: "rejects scaled scores outside -1 to 1",
                check: "(function(){ try { buildCompletionStatement({homePage:'h',learner:'l',activityId:'a',activityName:'n',scaled:1.2,seconds:1,timestamp:'t'}); return false; } catch(e){ return true; } })()",
              },
            ],
            hints: [
              "Write a small isoDuration(seconds) helper first and test it on 754, 3600 and 0.",
              "Only add result.score when scaled !== null, so a score of 0 is still recorded.",
              "Validate the scaled range before building the object.",
            ],
          },
          check: [
            {
              type: "multi",
              prompt: "Which properties are required in every xAPI statement? Select all that apply.",
              options: ["result", "object", "actor", "verb", "stored"],
              answers: [1, 2, 3],
              feedback: [
                "No: result is optional.",
                "Yes: what they did it to.",
                "Yes: who did it.",
                "Yes: what they did, identified by an IRI.",
                "No: stored is set by the LRS, not by the sender.",
              ],
              explain: "Actor, verb and object are required; result, context and the rest are optional or set by the LRS.",
            },
            {
              type: "scenario",
              scenario: "A field-training app records nurses' practice sessions offline on tablets and uploads records when it reconnects. The organisation's LMS only supports SCORM 1.2.",
              prompt: "Why is SCORM a poor fit here, and what fits better?",
              options: [
                "SCORM is fine as long as the tablets use a desktop browser",
                "Neither works; offline learning cannot be recorded",
                "SCORM needs a live LMS page with its JavaScript API; xAPI statements can be queued and sent later",
                "SCORM cannot store scores, so xAPI is required",
              ],
              answer: 2,
              feedback: [
                "The tablets are offline, so there is no LMS session to talk to, whatever the browser.",
                "Offline recording followed by upload is a classic xAPI pattern.",
                "Correct: xAPI decouples recording from the LMS window, so offline capture and later upload to an LRS work.",
                "SCORM stores scores; the problem is where the content must run.",
              ],
              explain: "xAPI lets any software send statements over HTTP when it can, which suits offline apps.",
            },
          ],
          takeaways: [
            "xAPI lets any software record learning by sending statements over HTTP to an LRS; no browser frame or API object is needed.",
            "Statements require actor, verb and object, identified by IRIs; result and context are optional.",
            "Plain xAPI does not define launch, credentials or completion rules for LMS-assigned content.",
          ],
          resources: [
            {
              title: "xAPI specification (ADL GitHub)",
              url: "https://github.com/adlnet/xAPI-Spec",
              note: "Data model (xAPI-Data.md) and communication (xAPI-Communication.md) for xAPI 1.0.3",
            },
          ],
        },
        {
          id: "cmi5-launch",
          title: "cmi5: launching xAPI content from an LMS",
          objectives: [
            "Explain which problems cmi5 adds on top of xAPI",
            "Describe the cmi5 course structure and the assignable unit",
            "Parse and validate a cmi5 launch URL's parameters",
          ],
          body: `xAPI on its own lets content record anything, but an LMS assigning a course needs more: a package format, a safe way to give content credentials, a known registration to group a learner's attempts, and a rule for when the course is done. **cmi5** defines exactly those things. It is sometimes summarised as "xAPI with the LMS rules of SCORM", which is roughly right: content is launched and tracked by an LMS, but it communicates with xAPI over HTTP, so it can be hosted anywhere.

## Course structure and assignable units

A cmi5 course is described by an XML **course structure** (root element \`courseStructure\`) containing a \`course\`, optional \`block\` elements for grouping, and \`au\` elements. When it is packaged as a zip, the file must be named \`cmi5.xml\` and sit at the root.

An **assignable unit (AU)** is the specification's unit of tracking: "a learning content presentation launched from an LMS". Each \`au\` element gives a launch URL and attributes such as:

- \`moveOn\`: what counts as satisfying the AU: \`Passed\`, \`Completed\`, \`CompletedAndPassed\`, \`CompletedOrPassed\` or \`NotApplicable\` (the default)
- \`masteryScore\`: a scaled score from 0 to 1 needed to pass
- \`launchMethod\`: \`AnyWindow\` (default) or \`OwnWindow\`

## The launch sequence

1. The learner selects an AU. The LMS creates or reuses a **registration** (a UUID for this learner's enrolment in the course).
2. The LMS writes a state document called \`LMS.LaunchData\` to its LRS. It holds the \`contextTemplate\` the AU must use in statements, the \`launchMode\` (\`Normal\`, \`Browse\` or \`Review\`), \`moveOn\`, \`masteryScore\`, \`returnURL\`, \`launchParameters\` and an \`entitlementKey\`.
3. The LMS records a **Launched** statement.
4. The LMS opens the AU's URL with five query parameters added.
5. The AU calls the fetch URL to get an authorisation token, reads \`LMS.LaunchData\`, and sends **Initialized**.

## The five launch parameters

| Parameter | Meaning |
|---|---|
| \`endpoint\` | Base URL of the LMS's xAPI endpoint |
| \`fetch\` | URL the AU POSTs to once to obtain an authorisation token |
| \`actor\` | URL-encoded JSON Agent identifying the learner (\`objectType\` \`"Agent"\`) |
| \`registration\` | UUID of the learner's registration |
| \`activityId\` | IRI the LMS generated for this AU, used as the object of cmi5 statements |

All values are URL-encoded and may appear in any order. A decoded example for a synthetic learner:

\`\`\`text
https://content.example.org/lab-safety/index.html
  ?endpoint=https://lms.example.edu/lrs/
  &fetch=https://lms.example.edu/cmi5/fetch/7f3a9c
  &actor={"objectType":"Agent","account":{"homePage":"https://lms.example.edu","name":"learner-0042"}}
  &registration=0e3a2c1b-5d8f-4a6e-9b7c-2f1d3e4a5b6c
  &activityId=https://lms.example.edu/activities/lab-safety-au/1
\`\`\`

## The fetch URL and the token

The fetch URL is the answer to the credential problem from the previous lesson. The AU sends an HTTP **POST** (GET is not allowed, to avoid caching) and receives JSON such as \`{"auth-token": "EXAMPLE-TOKEN-NOT-REAL"}\` (the real value is an opaque string chosen by the LMS). It then sends that token in the \`Authorization\` header (Basic scheme) on its xAPI requests.

The fetch URL is **one-time use**: the LMS must not return the token a second time, and a second request should get an error response. So the AU must fetch once and keep the token in memory for the session.

:::warning The fetch URL is single-use
Calling the fetch URL again after a page reload inside the AU fails, because the token has already been issued. Store the token for the session (in memory or session storage within the AU's own origin) rather than re-fetching, and never log it or put it into statements.
:::

## Worked example: why \`activityId\` is not the AU's id in the course structure

The course structure gives each AU a publisher id. The \`activityId\` launch parameter is a *different* IRI that the LMS generates, and the specification says it must not equal the publisher's id. This lets the same published AU be imported into several courses or LMSs, each with its own activity IRI, without their statements colliding in a shared LRS.

## When a cmi5 launch fails

A cmi5 launch failing in production usually comes down to one of three things: the AU did not decode the parameters (so \`actor\` is still a percent-encoded string), it fetched the token twice, or it used the publisher id instead of \`activityId\` in its statements. The parser you write next catches the first class of bug at the start of a session, with a clear error message.`,
          keyTerms: [
            {
              term: "Assignable unit (AU)",
              definition: "In cmi5, a learning content presentation launched from an LMS; the unit of tracking.",
            },
            {
              term: "Registration",
              definition: "A UUID identifying a learner's enrolment in a cmi5 course, included in every statement's context.",
            },
            {
              term: "Fetch URL",
              definition: "A one-time URL the AU POSTs to in order to obtain its authorisation token.",
            },
            {
              term: "LMS.LaunchData",
              definition: "The state document the LMS writes before launch, holding the context template, launch mode, moveOn, mastery score and return URL.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Parse a cmi5 launch",
            prompt: `Write \`parseCmi5Launch(query)\`, where \`query\` is the part of the launch URL after \`?\` (no \`URLSearchParams\` is available in the exercise runner).

- Split on \`&\`, then on the first \`=\`. Replace \`+\` with a space, then decode names and values with \`decodeURIComponent\`.
- Require all five parameters: \`endpoint\`, \`fetch\`, \`actor\`, \`registration\`, \`activityId\`. Throw an \`Error\` naming the first missing one.
- Parse \`actor\` as JSON and throw if its \`objectType\` is not \`"Agent"\`.
- Return an object with the five keys, where \`actor\` is the parsed object.`,
            starter: `function parseCmi5Launch(query) {
  const params = {};
  query.split("&").forEach(function (pair) {
    const parts = pair.split("=");
    params[parts[0]] = parts[1];
  });
  return params;
}`,
            solution: `function parseCmi5Launch(query) {
  const params = {};
  query.split("&").forEach(function (pair) {
    if (!pair) return;
    const i = pair.indexOf("=");
    const rawName = i === -1 ? pair : pair.slice(0, i);
    const rawValue = i === -1 ? "" : pair.slice(i + 1);
    const decode = function (s) { return decodeURIComponent(s.replace(/\\+/g, " ")); };
    params[decode(rawName)] = decode(rawValue);
  });
  const required = ["endpoint", "fetch", "actor", "registration", "activityId"];
  required.forEach(function (name) {
    if (!params[name]) throw new Error("Missing cmi5 launch parameter: " + name);
  });
  const actor = JSON.parse(params.actor);
  if (!actor || actor.objectType !== "Agent") throw new Error("actor must be an Agent");
  return {
    endpoint: params.endpoint,
    fetch: params.fetch,
    actor: actor,
    registration: params.registration,
    activityId: params.activityId
  };
}`,
            tests: [
              {
                name: "decodes all five parameters and parses the actor",
                check: "(function(){ const actor={objectType:'Agent',account:{homePage:'https://lms.example.edu',name:'learner-0042'}}; const q='endpoint='+encodeURIComponent('https://lms.example.edu/lrs/')+'&fetch='+encodeURIComponent('https://lms.example.edu/cmi5/fetch/7f3a9c?x=1')+'&actor='+encodeURIComponent(JSON.stringify(actor))+'&registration=0e3a2c1b-5d8f-4a6e-9b7c-2f1d3e4a5b6c&activityId='+encodeURIComponent('https://lms.example.edu/activities/au/1'); const r=parseCmi5Launch(q); return r.endpoint==='https://lms.example.edu/lrs/' && r.fetch==='https://lms.example.edu/cmi5/fetch/7f3a9c?x=1' && r.actor.account.name==='learner-0042' && r.registration==='0e3a2c1b-5d8f-4a6e-9b7c-2f1d3e4a5b6c' && r.activityId==='https://lms.example.edu/activities/au/1'; })()",
              },
              {
                name: "accepts parameters in any order and decodes + as a space",
                check: "(function(){ const q='activityId=urn%3Aau%3A1&registration=r1&actor='+encodeURIComponent('{\"objectType\":\"Agent\",\"name\":\"Amara Synthetic\",\"account\":{\"homePage\":\"h\",\"name\":\"n\"}}').replace(/%20/g,'+')+'&fetch=f&endpoint=e'; const r=parseCmi5Launch(q); return r.activityId==='urn:au:1' && r.endpoint==='e' && r.actor.name==='Amara Synthetic'; })()",
              },
              {
                name: "throws when a parameter is missing",
                check: "(function(){ try { parseCmi5Launch('endpoint=e&fetch=f&actor='+encodeURIComponent('{\"objectType\":\"Agent\"}')+'&activityId=a'); return false; } catch(e){ return /registration/.test(e.message); } })()",
              },
              {
                name: "throws when the actor is not an Agent",
                check: "(function(){ try { parseCmi5Launch('endpoint=e&fetch=f&registration=r&activityId=a&actor='+encodeURIComponent('{\"objectType\":\"Group\"}')); return false; } catch(e){ return true; } })()",
              },
            ],
            hints: [
              "Use indexOf(\"=\") and slice so that values containing \"=\" (like a fetch URL with its own query) stay intact.",
              "Replace + with a space before calling decodeURIComponent.",
              "Loop over the five required names and throw on the first missing one, then JSON.parse the actor.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "An AU reloads its page mid-session and calls the fetch URL again. What should it expect?",
              options: [
                "A redirect to the LMS login page, because the session has expired",
                "The same token again, because the registration has not changed",
                "A new token tied to a new registration for the reloaded page",
                "An error: the fetch URL issues the token only once",
              ],
              answer: 3,
              feedback: [
                "The fetch URL responds with JSON, not a login redirect.",
                "Reissuing the token is exactly what the one-time rule prevents, even within one registration.",
                "Registrations are created by the LMS at enrolment, not by the fetch URL.",
                "Correct: the token is issued once per launch, so the AU must keep it for the session.",
              ],
              explain: "The fetch URL is single-use, so the AU must store the token for the session.",
            },
            {
              type: "multi",
              prompt: "Which of these are cmi5 launch query parameters? Select all that apply.",
              options: [
                "returnURL",
                "activityId",
                "fetch",
                "registration",
                "masteryScore",
              ],
              answers: [1, 2, 3],
              feedback: [
                "No: returnURL is in the LMS.LaunchData state document, not the query string.",
                "Yes: the LMS-generated activity IRI.",
                "Yes: the one-time token URL.",
                "Yes: the learner's registration UUID.",
                "No: masteryScore is in the course structure and LMS.LaunchData, not the query string.",
              ],
              explain: "The five launch parameters are endpoint, fetch, actor, registration and activityId.",
            },
          ],
          takeaways: [
            "cmi5 adds packaging, launch, credentials, registration and completion rules to xAPI.",
            "An AU is the unit of tracking; the course structure (cmi5.xml) defines AUs, blocks and moveOn rules.",
            "The launch passes endpoint, fetch, actor, registration and activityId; the fetch URL issues a token once.",
          ],
          resources: [
            {
              title: "cmi5 specification (AICC GitHub)",
              url: "https://github.com/AICC/CMI-5_Spec_Current",
              note: "Sections on launch, the fetch URL, LMS.LaunchData and the course structure",
            },
          ],
        },
        {
          id: "cmi5-defined-statements",
          title: "cmi5 defined statements and completion rules",
          objectives: [
            "List the nine cmi5 defined verbs and which system sends each",
            "Apply the ordering and uniqueness rules for statements in a session and a registration",
            "Implement a checker that finds rule violations in an AU's statement sequence",
          ],
          body: `xAPI lets content use any verb. That freedom is a problem for an LMS that must decide whether a learner has completed an assigned course. cmi5 solves it by defining a small set of **cmi5 defined statements** whose meaning every LMS understands, plus rules about when each may be sent. Content may send other xAPI statements too (the specification calls them "cmi5 allowed"), but only the defined ones drive completion.

## The nine verbs

| Verb | IRI | Sent by | Meaning |
|---|---|---|---|
| Launched | \`http://adlnet.gov/expapi/verbs/launched\` | LMS | The LMS launched the AU |
| Initialized | \`http://adlnet.gov/expapi/verbs/initialized\` | AU | The AU started its session |
| Completed | \`http://adlnet.gov/expapi/verbs/completed\` | AU | The learner experienced the required content |
| Passed | \`http://adlnet.gov/expapi/verbs/passed\` | AU | The learner met the mastery criteria |
| Failed | \`http://adlnet.gov/expapi/verbs/failed\` | AU | The learner did not meet the mastery criteria |
| Terminated | \`http://adlnet.gov/expapi/verbs/terminated\` | AU | The AU ended its session |
| Abandoned | \`https://w3id.org/xapi/adl/verbs/abandoned\` | LMS | The session ended without Terminated |
| Waived | \`https://w3id.org/xapi/adl/verbs/waived\` | LMS | The requirement was waived, for example for prior learning |
| Satisfied | \`https://w3id.org/xapi/adl/verbs/satisfied\` | LMS | Every AU in a block, or in the course, has met moveOn (the object is the block or course) |

The split is deliberate: the AU reports what happened *inside* the content, and the LMS reports administrative facts such as launching, abandonment and satisfaction.

## The rules

Within one **session** (one launch):

- **Initialized** must be the first statement and **Terminated** the last.
- No cmi5 defined verb may be repeated, and at most one of Passed or Failed may be sent.
- The \`launchMode\` in \`LMS.LaunchData\` limits what may be sent. In \`Browse\` or \`Review\` mode, the AU must send Initialized and Terminated and no other cmi5 defined statement.

These uniqueness rules apply to **cmi5 defined statements**: statements that use the cmi5 verbs and carry the cmi5 category in their context. An AU may also send **cmi5 allowed statements**, such as one per answered question, with any verb and the context template but without that category; those are not subject to the uniqueness rules. Initialized must still come before them and Terminated after them.

Across a **registration** (all of a learner's sessions in the course):

- **Completed** and **Passed** may each be sent at most once.
- **Failed** may be sent in more than one session (the learner can retry), but not after Passed.

With a **masteryScore** in force, a Passed statement that includes a scaled score must have a score of at least the mastery score, and a Failed statement's score must be below it.

## Context the AU must include

cmi5 defined statements use the \`contextTemplate\` from \`LMS.LaunchData\`, which carries the registration and session information. They also include the category activity \`https://w3id.org/xapi/cmi5/context/categories/cmi5\`. Statements whose result includes \`success\` or \`completion\` also carry the \`https://w3id.org/xapi/cmi5/context/categories/moveon\` category, which marks them as relevant to the moveOn decision.

Completed, Passed, Failed and Terminated statements must also carry \`result.duration\`, the time spent in ISO 8601 form.

:::example Worked example: a valid retry
Kofi (synthetic, \`learner-0215\`) takes an AU with \`moveOn = "CompletedAndPassed"\` and \`masteryScore = 0.8\`.

- Session 1: Initialized, Completed, Failed (scaled 0.65), Terminated. Valid. Completion is recorded; mastery is not.
- Session 2: Initialized, Passed (scaled 0.9), Terminated. Valid: Failed was allowed earlier, Passed is new, and Completed is not repeated.
- The LMS sees both Completed and Passed in the registration, so this AU has met its moveOn. Once every AU in its block, or in the course, has done the same, the LMS sends **Satisfied** for that block or course, never for the AU itself.

In both sessions, every statement except Initialized also carries a duration.

If session 2 had included Completed again, it would break the once-per-registration rule. If it had sent Passed with a scaled score of 0.75, it would break the mastery rule.
:::

## Abandoned and waived

If the learner closes the browser and the AU never sends Terminated, the LMS eventually records **Abandoned** for that session. That is why an AU should send Completed or Passed as soon as the learner earns them, not wait for a final button. **Waived** lets an administrator satisfy an AU without the learner taking it, for example after a recognised prior qualification, and is recorded by the LMS rather than faked by content.

:::warning Common mistake
Content that sends Passed "to be safe" every time a learner finishes, or sends Completed on every launch, produces statements the LMS must reject or ignore. Track in the AU whether Completed and Passed have already been sent in this registration (the LMS's state or your own records can tell you), and send each once.
:::

## When an AU looks stuck

When an LMS shows an AU as stuck at "in progress", look at the statement stream for the registration. Missing Terminated means abandoned sessions. A Passed with a score below the mastery score means the AU's own pass logic disagrees with the course structure. A checker like the one in the exercise turns those manual investigations into automated tests that run before content is released.`,
          keyTerms: [
            {
              term: "cmi5 defined statement",
              definition: "A statement using one of the nine cmi5 verbs, sent according to cmi5's rules and used for completion decisions.",
            },
            {
              term: "moveOn",
              definition: "The cmi5 AU attribute that states what satisfies the AU: Passed, Completed, CompletedAndPassed, CompletedOrPassed or NotApplicable.",
            },
            {
              term: "Satisfied",
              definition: "The cmi5 verb the LMS sends when every AU in a block, or in the course, has met moveOn.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Check an AU session against cmi5 rules",
            prompt: `Write \`checkSession(statements, ctx)\`. \`statements\` is an array of \`{ verb, scaled }\` in session order, where \`verb\` is a lower-case name such as \`"initialized"\` and \`scaled\` may be undefined. \`ctx\` is \`{ masteryScore, alreadyCompleted, alreadyPassed, launchMode }\`: the mastery score, what earlier sessions in the registration sent, and this session's launch mode. Any of them may be undefined; treat a missing \`launchMode\` as \`"Normal"\`.

Every statement in the input is a cmi5 defined statement, so the uniqueness rules apply to all of them.

Return an array of violation codes (an empty array if the session is valid). Check in this order and include each code at most once:
1. \`"LMS_ONLY_VERB"\` if the AU sent launched, abandoned, waived or satisfied
2. \`"FIRST_NOT_INITIALIZED"\` and 3. \`"LAST_NOT_TERMINATED"\`
4. \`"DUPLICATE_VERB"\` if any verb appears twice
5. \`"PASSED_AND_FAILED"\` if both appear
6. \`"REPEAT_COMPLETED"\` / \`"REPEAT_PASSED"\` if the registration already has them, and \`"FAILED_AFTER_PASSED"\` if it already passed and this session fails
7. \`"PASSED_BELOW_MASTERY"\` / \`"FAILED_AT_OR_ABOVE_MASTERY"\` when a masteryScore and a scaled score are both present
8. \`"NOT_ALLOWED_IN_LAUNCH_MODE"\` if \`launchMode\` is \`"Browse"\` or \`"Review"\` and any verb other than initialized or terminated appears`,
            starter: `function checkSession(statements, ctx) {
  const problems = [];
  if (statements[0].verb !== "initialized") problems.push("FIRST_NOT_INITIALIZED");
  return problems;
}`,
            solution: `function checkSession(statements, ctx) {
  const problems = [];
  function add(code) { if (problems.indexOf(code) === -1) problems.push(code); }
  const verbs = statements.map(function (s) { return s.verb; });
  const has = function (v) { return verbs.indexOf(v) !== -1; };
  if (["launched", "abandoned", "waived", "satisfied"].some(has)) add("LMS_ONLY_VERB");
  if (verbs[0] !== "initialized") add("FIRST_NOT_INITIALIZED");
  if (verbs[verbs.length - 1] !== "terminated") add("LAST_NOT_TERMINATED");
  verbs.forEach(function (v, i) { if (verbs.indexOf(v) !== i) add("DUPLICATE_VERB"); });
  if (has("passed") && has("failed")) add("PASSED_AND_FAILED");
  if (ctx.alreadyCompleted && has("completed")) add("REPEAT_COMPLETED");
  if (ctx.alreadyPassed && has("passed")) add("REPEAT_PASSED");
  if (ctx.alreadyPassed && has("failed")) add("FAILED_AFTER_PASSED");
  if (typeof ctx.masteryScore === "number") {
    statements.forEach(function (s) {
      if (typeof s.scaled !== "number") return;
      if (s.verb === "passed" && s.scaled < ctx.masteryScore) add("PASSED_BELOW_MASTERY");
      if (s.verb === "failed" && s.scaled >= ctx.masteryScore) add("FAILED_AT_OR_ABOVE_MASTERY");
    });
  }
  if (ctx.launchMode === "Browse" || ctx.launchMode === "Review") {
    if (verbs.some(function (v) { return v !== "initialized" && v !== "terminated"; })) add("NOT_ALLOWED_IN_LAUNCH_MODE");
  }
  return problems;
}`,
            tests: [
              {
                name: "accepts a valid first session and a valid retry",
                check: "(function(){ const s1=[{verb:'initialized'},{verb:'completed'},{verb:'failed',scaled:0.65},{verb:'terminated'}]; const s2=[{verb:'initialized'},{verb:'passed',scaled:0.9},{verb:'terminated'}]; return checkSession(s1,{masteryScore:0.8}).length===0 && checkSession(s2,{masteryScore:0.8,alreadyCompleted:true}).length===0; })()",
              },
              {
                name: "detects ordering, LMS-only verbs and duplicates",
                check: "JSON.stringify(checkSession([{verb:'launched'},{verb:'initialized'},{verb:'completed'},{verb:'completed'}],{})) === JSON.stringify(['LMS_ONLY_VERB','FIRST_NOT_INITIALIZED','LAST_NOT_TERMINATED','DUPLICATE_VERB'])",
              },
              {
                name: "detects passed and failed together and registration repeats",
                check: "JSON.stringify(checkSession([{verb:'initialized'},{verb:'completed'},{verb:'passed'},{verb:'failed'},{verb:'terminated'}],{alreadyCompleted:true,alreadyPassed:true})) === JSON.stringify(['PASSED_AND_FAILED','REPEAT_COMPLETED','REPEAT_PASSED','FAILED_AFTER_PASSED'])",
              },
              {
                name: "checks scores against the mastery score",
                check: "JSON.stringify(checkSession([{verb:'initialized'},{verb:'passed',scaled:0.75},{verb:'terminated'}],{masteryScore:0.8}))===JSON.stringify(['PASSED_BELOW_MASTERY']) && JSON.stringify(checkSession([{verb:'initialized'},{verb:'failed',scaled:0.8},{verb:'terminated'}],{masteryScore:0.8}))===JSON.stringify(['FAILED_AT_OR_ABOVE_MASTERY']) && checkSession([{verb:'initialized'},{verb:'passed',scaled:0.8},{verb:'terminated'}],{masteryScore:0.8}).length===0",
              },
              {
                name: "allows only initialized and terminated in Browse and Review mode",
                check: "(function(){ const full=[{verb:'initialized'},{verb:'completed'},{verb:'terminated'}]; const bare=[{verb:'initialized'},{verb:'terminated'}]; const bad=JSON.stringify(['NOT_ALLOWED_IN_LAUNCH_MODE']); return JSON.stringify(checkSession(full,{launchMode:'Browse'}))===bad && JSON.stringify(checkSession(full,{launchMode:'Review'}))===bad && checkSession(bare,{launchMode:'Browse'}).length===0 && checkSession(full,{launchMode:'Normal'}).length===0; })()",
              },
            ],
            hints: [
              "Map the statements to an array of verbs first; most rules are about that array.",
              "A helper add(code) that skips codes already in the list keeps each code unique.",
              "A verb is duplicated when verbs.indexOf(v) !== i for some position i.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which cmi5 verb does the LMS, not the AU, send when a session ends without a Terminated statement?",
              options: ["Abandoned", "Satisfied", "Waived", "Failed"],
              answer: 0,
              feedback: [
                "Correct: the LMS records Abandoned for a session the AU never terminated.",
                "Satisfied means every AU in a block or course has met moveOn.",
                "Waived means the requirement was set aside, for example for prior learning.",
                "Failed is sent by the AU about mastery.",
              ],
              explain: "Abandoned is the LMS's record of a session that ended without Terminated.",
            },
            {
              type: "scenario",
              scenario: "An AU has masteryScore 0.7. In its second session a learner scores 0.72, and the AU sends Passed with that scaled score. In the first session it had sent Failed with 0.55.",
              prompt: "Is the second session's Passed statement valid under cmi5's rules?",
              options: [
                "No: Passed requires a scaled score of 1",
                "Yes: Failed may come in earlier sessions, and 0.72 meets the mastery score",
                "Yes, but only if the AU also re-sends Failed",
                "No: once Failed has been sent, Passed is not allowed in the registration",
              ],
              answer: 1,
              feedback: [
                "Passed requires a score at or above the mastery score, not a perfect score.",
                "Correct: retries are allowed; Failed is only forbidden after Passed.",
                "Passed and Failed must not both appear in one session.",
                "The restriction runs the other way: Failed must not follow Passed.",
              ],
              explain: "Failed can recur before a pass; Passed needs a scaled score of at least the masteryScore.",
            },
          ],
          takeaways: [
            "cmi5 defines nine verbs; the AU sends Initialized, Completed, Passed, Failed and Terminated, and the LMS sends Launched, Abandoned, Waived and Satisfied.",
            "Initialized comes first and Terminated last in a session, and in Browse or Review mode they are the only cmi5 defined statements; Completed and Passed are once per registration; Failed must not follow Passed.",
            "Passed and Failed scores are checked against the masteryScore.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "What does xAPI remove that SCORM depends on?",
            options: [
              "The need to identify the learner, since statements can be anonymous",
              "HTTP",
              "The LMS window and its JavaScript API object",
              "Scores, which xAPI replaces with completion verbs only",
            ],
            answer: 2,
            feedback: [
              "xAPI statements always identify an actor.",
              "xAPI is built on HTTP: statements are sent to an LRS as HTTP requests.",
              "Correct: xAPI content sends HTTP requests to an LRS from anywhere, so it needs no LMS window or API object.",
              "xAPI results can include scores.",
            ],
            explain: "xAPI decouples tracking from the LMS window by using HTTP requests to an LRS.",
          },
          {
            type: "fill",
            prompt: "Every xAPI request to an LRS carries the header X-Experience-API-____.",
            accept: ["Version"],
            explain: "The X-Experience-API-Version header states which version of the specification the client uses.",
          },
          {
            type: "order",
            prompt: "Put the cmi5 launch steps in order.",
            items: [
              "The LMS creates or reuses the learner's registration",
              "Before launch, the LMS writes LMS.LaunchData and records a Launched statement",
              "The LMS opens the AU URL with launch parameters",
              "The AU POSTs to the fetch URL to get its authorisation token",
              "The AU sends an Initialized statement",
            ],
            explain: "The registration comes first because LaunchData and Launched refer to it. The cmi5 specification requires both LaunchData and the Launched statement before the AU is launched, without ordering them, so they are one step. The AU then obtains its token and initialises.",
          },
          {
            type: "multi",
            prompt: "Which verbs does a cmi5 AU send itself? Select all that apply.",
            options: [
              "Initialized",
              "Satisfied",
              "Completed",
              "Launched",
              "Terminated",
            ],
            answers: [0, 2, 4],
            feedback: [
              "Yes: the AU sends Initialized as its first statement in a session.",
              "No: the LMS sends Satisfied when a block or course has met moveOn.",
              "Yes: the AU decides when the learner has completed its content.",
              "No: the LMS sends Launched.",
              "Yes: the AU sends Terminated as its last statement in a session.",
            ],
            explain: "The AU sends Initialized, Completed, Passed, Failed and Terminated; the LMS sends the rest.",
          },
          {
            type: "scenario",
            scenario: "A vendor's AU sends statements using its own publisher AU id as the object, ignoring the activityId launch parameter. The same AU is used in two courses on one LMS.",
            prompt: "What problem does this create?",
            options: [
              "The LMS rejects the course structure on import, because the ids differ",
              "None: the publisher's AU id is the object cmi5 expects in its statements",
              "The fetch token stops working, because it is bound to the activityId",
              "Both courses' statements share one activity IRI",
            ],
            answer: 3,
            feedback: [
              "Import succeeds; the problem appears in tracking.",
              "cmi5 requires the activityId from the launch, which must differ from the publisher id.",
              "The token is unaffected by which object id is used.",
              "Correct: with one shared IRI the LMS cannot tell the two courses' statements apart; the LMS-generated activityId keeps them distinct.",
            ],
            explain: "cmi5 statements must use the LMS-generated activityId so the same AU can live in several courses.",
          },
          {
            type: "code",
            prompt: "Complete the ISO 8601 duration for 1 hour and 5 minutes.",
            language: "text",
            code: "{ \"result\": { \"duration\": \"____\" } }",
            accept: ["PT1H5M", "PT1H5M0S"],
            explain: "P starts the duration, T starts the time part, then hours (H) and minutes (M).",
          },
        ],
      },
    },
    {
      id: "lti-13-advantage",
      title: "LTI 1.3 and LTI Advantage",
      summary: "How platforms launch tools with OpenID Connect and signed tokens, how to validate launch claims, the security checks that surround them, and the Advantage services.",
      lessons: [
        {
          id: "lti-platforms-tools-login",
          title: "Platforms, tools and the OIDC launch flow",
          objectives: [
            "Describe the platform and tool roles and the registration data each needs",
            "Sequence the steps of an LTI 1.3 third-party-initiated login and launch",
            "Explain why the tool, not the platform, starts the OpenID Connect flow",
          ],
          body: `Learning Tools Interoperability (LTI), from 1EdTech, lets a learning platform launch an external tool and tell it, securely, who the user is, what role they have and which course they came from. The current version, LTI 1.3, is built on OAuth 2.0, OpenID Connect (OIDC) and signed JSON Web Tokens (JWTs). It replaced the OAuth 1.0a signatures of LTI 1.1, and 1EdTech ended support for the older versions on 30 June 2022.

## Platform and tool

LTI 1.3 uses two names:

- The **platform** is the system the user starts in, usually an LMS. Older LTI versions called it the *tool consumer*.
- The **tool** is the external application being launched. Older versions called it the *tool provider*.

## Registration: what each side must know

Before any launch, an administrator registers the tool with the platform. The two sides exchange configuration:

| The tool needs from the platform | The platform needs from the tool |
|---|---|
| Issuer identifier (\`iss\`) | OIDC login initiation URL |
| Client ID assigned to the tool | Redirect (launch) URL or URLs |
| Deployment ID or IDs | The tool's public key set URL (for services and deep linking) |
| OIDC authorisation endpoint | |
| Public key set URL (JWKS) | |
| Access token endpoint (for services) | |

A **deployment** is a particular installation of the tool in the platform, for example across a whole institution or in one course. Its \`deployment_id\` lets the tool tell installations apart, such as two departments with different licences.

## The launch is a third-party-initiated login

In ordinary single sign-on, the application starts OIDC when a user arrives. In LTI the user starts in the platform, so the platform asks the tool to *begin* an OIDC login. The tool then creates its own security values and sends the browser back to the platform:

1. The user selects a tool link in the platform.
2. The platform sends the browser to the tool's **login initiation URL** with \`iss\`, \`login_hint\` and \`target_link_uri\` (all required), and optionally \`lti_message_hint\`, \`lti_deployment_id\` and \`client_id\`. This request may be a GET or a form POST.
3. The tool checks that it knows the issuer, creates a random **state** and **nonce**, stores them, and redirects the browser to the platform's authorisation endpoint with \`scope=openid\`, \`response_type=id_token\`, \`response_mode=form_post\`, \`prompt=none\`, \`client_id\`, \`redirect_uri\`, \`login_hint\`, the nonce, the state, and \`lti_message_hint\` if it received one.
4. The platform checks that the user is logged in and that the redirect URI is registered for that client, then builds an **id_token**, signs it with its private key, and auto-submits a form that POSTs \`id_token\` and \`state\` to the tool's redirect URI.
5. The tool checks the state against the browser session, verifies the token's signature with the platform's public key, validates the claims, and then shows the resource the user asked for (\`target_link_uri\`).

:::example Worked example: why the round trip exists
Without step 3, the platform could simply POST a signed token to the tool. But then the tool would receive a token it never asked for. By starting the login itself, the tool binds the response to *this* browser (through the state) and to *this* request (through the nonce in the signed token). A token captured from one launch cannot be replayed into another browser or reused later.
:::

## What travels where

The parameters in steps 2 and 3 are **hints**, not facts. \`login_hint\` and \`lti_message_hint\` are opaque values the platform uses to remember what the user clicked. They are not signed by anything the tool can trust, so the tool must never treat them as the user's identity. The only trusted data is inside the id_token after its signature is verified.

## Migrating LTI 1.1 links

LTI 1.1 tools are not upgraded in place. LTI 1.1 signed launches with an OAuth 1.0a consumer key and shared secret; LTI 1.3 needs a new registration for each tool, with a client ID, deployment ID, keys and endpoints. Plan one re-registration per tool. The hard part is continuity: after the switch, the tool may see new identifiers for the same users, courses and links, and it must still find their existing records and grades.

1EdTech's LTI 1.3 Migration Guide defines the **LTI 1.1 migration claim**, \`https://purl.imsglobal.org/spec/lti/claim/lti1p1\`. A platform that supports it sends the old LTI 1.1 values wherever they differ from their 1.3 equivalents, such as \`user_id\` (compare with \`sub\`), \`context_id\` and \`resource_link_id\`, together with the old \`oauth_consumer_key\`. That key is not secret, so the platform can add \`oauth_consumer_key_sign\`, a signature made with the old shared secret. A tool that verifies it knows the launch comes from the same installation and can link the new deployment to the existing account automatically.

Registering many tools by hand is slow and error-prone. **LTI Dynamic Registration** automates it: the platform opens the tool's registration URL with the platform's OpenID configuration and a registration token, and the tool posts its configuration to the platform's client registration endpoint. 1EdTech published version 1.0 as a candidate final specification in 2020, so check which platforms and tools support it. For each 1.1 tool, record whether the vendor supports the migration claim and dynamic registration before you schedule the move.

:::warning Common mistake
Tools launched inside an iframe in the LMS can lose their state cookie when browsers block third-party cookies, so the state check in step 5 fails. The fix is not to skip the state check. Test launches both in an iframe and in a new window, and follow your platform's and 1EdTech's current guidance for storing state when cookies are unavailable.
:::

## Where launches fail in production

Most launch failures in production happen in this flow, not in your application code: an unregistered redirect URI, a deployment ID the tool has not been told about, a clock difference that makes tokens look expired, or a blocked cookie. Logging each step (without logging tokens themselves) lets you see exactly where a launch stopped.`,
          keyTerms: [
            {
              term: "Platform",
              definition: "In LTI, the system that launches tools, usually an LMS; formerly the tool consumer.",
            },
            {
              term: "Tool",
              definition: "In LTI, the external application that is launched; formerly the tool provider.",
            },
            {
              term: "Deployment ID",
              definition: "An identifier for one installation of a tool within a platform, sent in every launch.",
            },
            {
              term: "Third-party-initiated login",
              definition: "An OIDC flow in which another party (the platform) asks the application (the tool) to start the login.",
            },
          ],
          exercise: {
            type: "order",
            title: "Order the LTI 1.3 launch",
            prompt: "Put the steps of an LTI 1.3 resource link launch in the order they happen.",
            items: [
              "The user selects the tool link in the platform",
              "The platform sends iss, login_hint and target_link_uri to the tool's login initiation URL",
              "The tool stores a new state and nonce and redirects the browser to the platform's authorisation endpoint",
              "The platform signs an id_token containing the nonce and POSTs it with the state to the tool's redirect URI",
              "The tool checks the state, verifies the signature with the platform's public key and validates the claims",
              "The tool shows the requested resource",
            ],
            explain: "The platform initiates, the tool starts the OIDC request with its own state and nonce, the platform answers with a signed id_token, and the tool verifies everything before showing the resource.",
          },
          check: [
            {
              type: "single",
              prompt: "In LTI 1.3, why does the tool send the browser back to the platform instead of accepting a token directly?",
              options: [
                "So the tool can tie the token to this browser and request with state and nonce",
                "Because the platform can sign an id_token only after the tool sends its client secret",
                "Because LTI 1.3 does not allow the platform to POST directly to a tool",
                "So the tool can check the user's password with the platform before it accepts a launch",
              ],
              answer: 0,
              feedback: [
                "Correct: state and nonce, created by the tool, protect against forged and replayed launches.",
                "LTI 1.3 uses signed JWTs and public keys, not a shared client secret; the issue is that the tool must have asked for this token.",
                "The platform does POST to the tool: the id_token arrives as a form POST after the round trip.",
                "LTI launches do not involve passwords; the platform authenticates the user itself.",
              ],
              explain: "The tool-initiated round trip lets the tool create the state and nonce that tie the token to its request.",
            },
            {
              type: "multi",
              prompt: "Which parameters are required in the platform's login initiation request? Select all that apply.",
              options: ["login_hint", "client_id", "iss", "target_link_uri", "lti_deployment_id"],
              answers: [0, 2, 3],
              feedback: [
                "Yes: an opaque hint the platform uses to identify the user's session.",
                "No: optional, though useful when a platform has registered the tool more than once.",
                "Yes: the tool needs to know which platform is asking.",
                "Yes: where the user wants to end up.",
                "No: optional, though useful when a tool has several deployments.",
              ],
              explain: "iss, login_hint and target_link_uri are required; lti_message_hint, lti_deployment_id and client_id are optional.",
            },
          ],
          takeaways: [
            "LTI 1.3 calls the launching system the platform and the launched application the tool.",
            "Registration exchanges issuer, client ID, deployment IDs, endpoints and public key set URLs.",
            "The launch is a third-party-initiated OIDC login: the tool creates state and nonce, and the platform returns a signed id_token.",
            "login_hint and lti_message_hint are hints, never identity.",
          ],
          resources: [
            {
              title: "1EdTech Security Framework 1.0",
              url: "https://www.imsglobal.org/spec/security/v1p0/",
              note: "Section 5 describes the OIDC third-party-initiated login and id_token validation",
            },
            {
              title: "LTI 1.3 Migration Guide (1EdTech)",
              url: "https://www.imsglobal.org/spec/lti/v1p3/migr",
              note: "Section 6 defines the lti1p1 migration claim and oauth_consumer_key_sign",
            },
            {
              title: "LTI Dynamic Registration 1.0 (1EdTech)",
              url: "https://www.imsglobal.org/spec/lti-dr/v1p0",
              note: "How a tool registers itself with a platform using a registration token",
            },
          ],
        },
        {
          id: "lti-id-token-claims",
          title: "Inside the id_token: launch claims and how to validate them",
          objectives: [
            "Describe the structure of a JWT and the role of its header, payload and signature",
            "Identify the required claims of an LTI resource link launch and their exact URIs",
            "Implement validation of a decoded claims set after signature verification",
          ],
          body: `The id_token is a **JSON Web Token (JWT)**: three base64url-encoded parts separated by dots, \`header.payload.signature\`. The header says how it was signed (for LTI, \`alg\` should be \`RS256\`) and which key was used (\`kid\`). The payload holds the **claims**. The signature covers the header and payload, so any change to either breaks it.

Decoding a JWT is trivial: anyone can base64url-decode the payload and read it. That is why validation has two stages, and the order matters:

1. **Verify the signature** with the platform's public key. Until this succeeds, the claims are untrusted text.
2. **Validate the claims**: issuer, audience, expiry, nonce and the LTI-specific claims.

This lesson is about stage 2. The next lesson covers stage 1 and the other security checks. Never run stage 2 on its own and treat the result as trustworthy.

## The claims of a resource link launch

A decoded payload for a synthetic learner might look like this:

\`\`\`json
{
  "iss": "https://lms.example.edu",
  "aud": "tool-client-7731",
  "sub": "c4f1e2a9-learner-0042",
  "exp": 1793700300,
  "iat": 1793700000,
  "nonce": "f2b8c1d0-9a7e-4c3b-8e21-5d6f7a8b9c0d",
  "https://purl.imsglobal.org/spec/lti/claim/message_type": "LtiResourceLinkRequest",
  "https://purl.imsglobal.org/spec/lti/claim/version": "1.3.0",
  "https://purl.imsglobal.org/spec/lti/claim/deployment_id": "dep-biology-01",
  "https://purl.imsglobal.org/spec/lti/claim/target_link_uri": "https://tool.example.org/labs/titration",
  "https://purl.imsglobal.org/spec/lti/claim/resource_link": { "id": "rl-88213", "title": "Titration lab" },
  "https://purl.imsglobal.org/spec/lti/claim/roles": [
    "http://purl.imsglobal.org/vocab/lis/v2/membership#Learner"
  ],
  "https://purl.imsglobal.org/spec/lti/claim/context": { "id": "bio-101-2026", "title": "Biology 101" }
}
\`\`\`

The first six are standard OIDC claims:

| Claim | Rule |
|---|---|
| \`iss\` | Must exactly match the platform's registered issuer |
| \`aud\` | Must contain the tool's client ID; may be a string or an array |
| \`azp\` | Optional; if present it should equal the client ID, and the tool should expect it when \`aud\` has several values |
| \`sub\` | The platform's stable ID for the user; may be omitted for an anonymous launch |
| \`exp\`, \`iat\` | Expiry and issue time in seconds since 1970; the current time must be before \`exp\` |
| \`nonce\` | Must equal a nonce your tool issued for this login and has not yet used |

The LTI claims all start with \`https://purl.imsglobal.org/spec/lti/claim/\`. For an \`LtiResourceLinkRequest\`, the required ones are \`message_type\`, \`version\` (\`1.3.0\`), \`deployment_id\`, \`target_link_uri\`, \`resource_link\` (with a required \`id\`), and \`roles\`, which must be present but may be an empty array. The exercise below leaves \`target_link_uri\` out to keep it short; a real tool must check it too. \`context\`, \`tool_platform\`, \`launch_presentation\`, \`custom\` and \`lis\` are optional.

Two details catch people. Role URIs use \`http://\`, not \`https://\`, for example \`http://purl.imsglobal.org/vocab/lis/v2/membership#Instructor\`. And \`deployment_id\` and \`resource_link.id\` are case-sensitive strings of at most 255 ASCII characters, so compare them exactly.

## Worked example: a validator's shape

A validator is easiest to test when it is a pure function: pass in the claims, the tool's configuration, the current time and the store of nonces it has issued and not yet used, and get back a list of problems.

\`\`\`javascript
const LTI = "https://purl.imsglobal.org/spec/lti/claim/";
const problems = validateLaunchClaims(claims, {
  issuer: "https://lms.example.edu",
  clientId: "tool-client-7731",
  deploymentIds: ["dep-biology-01"],
  skewSeconds: 60
}, 1793700100, issuedNonces);
// [] means the claims are acceptable; e.g. ["exp", "nonce"] lists what failed
\`\`\`

For brevity, \`issuedNonces\` holds every nonce still outstanding, so the function can't tell which login a nonce belongs to. A real tool compares the claim with the one nonce it stored for this login's \`state\`.

Passing \`now\` in, rather than calling \`Date.now()\` inside, makes the function deterministic: you can test expiry without waiting. The small clock skew allowance handles servers whose clocks differ by a few seconds.

:::warning aud can be an array
Checking that \`aud === clientId\` fails when the platform sends \`aud\` as an array, which the specification allows. Checking that the client ID merely *appears somewhere* in the token is worse. Normalise \`aud\` to an array, then test membership, and apply the \`azp\` rule when there is more than one audience.
:::

## Deployments and licensing

The deployment check is where business rules meet security. A tool licensed to the biology department should reject a launch whose \`deployment_id\` it does not recognise, even though the issuer and signature are valid, because it might be the same LMS launching from a department that has not paid. Returning a clear message ("This tool has not been enabled for this course") is far better than a generic error.`,
          keyTerms: [
            {
              term: "JWT",
              definition: "JSON Web Token: base64url-encoded header, payload and signature separated by dots.",
            },
            {
              term: "Claim",
              definition: "A name–value pair in a JWT payload, such as iss, aud or an LTI claim URI.",
            },
            {
              term: "LtiResourceLinkRequest",
              definition: "The message_type of a standard LTI 1.3 launch to a resource link.",
            },
            {
              term: "Nonce",
              definition: "A single-use random value the tool sends in the login request and checks in the id_token to prevent replay.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Validate LTI 1.3 launch claims",
            prompt: `Write \`validateLaunchClaims(claims, cfg, now, issuedNonces)\`. Assume the signature has already been verified. \`cfg\` is \`{ issuer, clientId, deploymentIds, skewSeconds }\`, \`now\` is in seconds, and \`issuedNonces\` is a \`Set\` of the nonces your tool sent in login requests and has not yet used.

Return an array of the names of failing checks, in this order (use \`LTI\` from the starter for claim URIs):
1. \`"iss"\`: must equal \`cfg.issuer\`
2. \`"aud"\`: \`aud\` (string or array) must contain \`cfg.clientId\`
3. \`"azp"\`: if \`aud\` has more than one value, \`azp\` must be present and equal \`cfg.clientId\`; if \`azp\` is present it must equal \`cfg.clientId\`
4. \`"exp"\`: must be a number with \`now < exp + skewSeconds\`
5. \`"iat"\`: must be a number with \`iat <= now + skewSeconds\`
6. \`"nonce"\`: must be a non-empty string that is in \`issuedNonces\`. If the whole launch passes every check, delete it from the set.
7. \`"message_type"\` must be \`"LtiResourceLinkRequest"\`, 8. \`"version"\` must be \`"1.3.0"\`, 9. \`"deployment_id"\` must be in \`cfg.deploymentIds\`
10. \`"resource_link"\`: must have a non-empty \`id\`, 11. \`"roles"\`: must be an array (it may be empty)`,
            starter: `const LTI = "https://purl.imsglobal.org/spec/lti/claim/";

function validateLaunchClaims(claims, cfg, now, issuedNonces) {
  const problems = [];
  if (claims.iss !== cfg.issuer) problems.push("iss");
  if (claims.aud !== cfg.clientId) problems.push("aud");
  return problems;
}`,
            solution: `const LTI = "https://purl.imsglobal.org/spec/lti/claim/";

function validateLaunchClaims(claims, cfg, now, issuedNonces) {
  const problems = [];
  const skew = cfg.skewSeconds || 0;
  if (claims.iss !== cfg.issuer) problems.push("iss");
  const aud = Array.isArray(claims.aud) ? claims.aud : (claims.aud === undefined ? [] : [claims.aud]);
  if (aud.indexOf(cfg.clientId) === -1) problems.push("aud");
  if ((aud.length > 1 && claims.azp === undefined) || (claims.azp !== undefined && claims.azp !== cfg.clientId)) problems.push("azp");
  if (typeof claims.exp !== "number" || !(now < claims.exp + skew)) problems.push("exp");
  if (typeof claims.iat !== "number" || claims.iat > now + skew) problems.push("iat");
  if (typeof claims.nonce !== "string" || claims.nonce === "" || !issuedNonces.has(claims.nonce)) problems.push("nonce");
  if (claims[LTI + "message_type"] !== "LtiResourceLinkRequest") problems.push("message_type");
  if (claims[LTI + "version"] !== "1.3.0") problems.push("version");
  if (cfg.deploymentIds.indexOf(claims[LTI + "deployment_id"]) === -1) problems.push("deployment_id");
  const link = claims[LTI + "resource_link"];
  if (!link || typeof link.id !== "string" || link.id === "") problems.push("resource_link");
  if (!Array.isArray(claims[LTI + "roles"])) problems.push("roles");
  if (problems.length === 0) issuedNonces.delete(claims.nonce);
  return problems;
}`,
            tests: [
              {
                name: "accepts a valid launch",
                check: "(function(){ const c={iss:'https://lms.example.edu',aud:'tool-client-7731',sub:'u1',exp:1000,iat:900,nonce:'n-1'}; c[LTI+'message_type']='LtiResourceLinkRequest'; c[LTI+'version']='1.3.0'; c[LTI+'deployment_id']='dep-1'; c[LTI+'resource_link']={id:'rl-1'}; c[LTI+'roles']=[]; const cfg={issuer:'https://lms.example.edu',clientId:'tool-client-7731',deploymentIds:['dep-1'],skewSeconds:30}; return validateLaunchClaims(c,cfg,950,new Set(['n-1'])).length===0; })()",
              },
              {
                name: "rejects a replayed nonce",
                check: "(function(){ const mk=function(){ const c={iss:'i',aud:['tool-client-7731'],exp:1000,iat:900,nonce:'same'}; c[LTI+'message_type']='LtiResourceLinkRequest'; c[LTI+'version']='1.3.0'; c[LTI+'deployment_id']='d'; c[LTI+'resource_link']={id:'r'}; c[LTI+'roles']=['http://purl.imsglobal.org/vocab/lis/v2/membership#Learner']; return c; }; const cfg={issuer:'i',clientId:'tool-client-7731',deploymentIds:['d'],skewSeconds:0}; const issued=new Set(['same']); const first=validateLaunchClaims(mk(),cfg,950,issued); const second=validateLaunchClaims(mk(),cfg,950,issued); return first.length===0 && JSON.stringify(second)===JSON.stringify(['nonce']); })()",
              },
              {
                name: "checks audience arrays and azp",
                check: "(function(){ const base=function(aud,azp){ const c={iss:'i',aud:aud,exp:1000,iat:900,nonce:'n'+Math.random()}; if (azp!==undefined) c.azp=azp; c[LTI+'message_type']='LtiResourceLinkRequest'; c[LTI+'version']='1.3.0'; c[LTI+'deployment_id']='d'; c[LTI+'resource_link']={id:'r'}; c[LTI+'roles']=[]; return c; }; const cfg={issuer:'i',clientId:'me',deploymentIds:['d'],skewSeconds:0}; const run=function(x){ return validateLaunchClaims(x,cfg,950,new Set([x.nonce])); }; const a=run(base(['other','me'])); const b=run(base(['other','me'],'me')); const c=run(base('someone-else')); return JSON.stringify(a)===JSON.stringify(['azp']) && b.length===0 && JSON.stringify(c)===JSON.stringify(['aud']); })()",
              },
              {
                name: "reports every failing check in order",
                check: "(function(){ const c={iss:'https://evil.example',aud:'me',exp:100,iat:5000,nonce:''}; c[LTI+'message_type']='LtiDeepLinkingRequest'; c[LTI+'version']='1.1'; c[LTI+'deployment_id']='unknown'; c[LTI+'resource_link']={}; const cfg={issuer:'https://lms.example.edu',clientId:'me',deploymentIds:['d'],skewSeconds:60}; return JSON.stringify(validateLaunchClaims(c,cfg,1000,new Set()))===JSON.stringify(['iss','exp','iat','nonce','message_type','version','deployment_id','resource_link','roles']); })()",
              },
              {
                name: "rejects a nonce that was never issued",
                check: "(function(){ const c={iss:'i',aud:'me',exp:1000,iat:900,nonce:'made-up'}; c[LTI+'message_type']='LtiResourceLinkRequest'; c[LTI+'version']='1.3.0'; c[LTI+'deployment_id']='d'; c[LTI+'resource_link']={id:'r'}; c[LTI+'roles']=[]; const cfg={issuer:'i',clientId:'me',deploymentIds:['d'],skewSeconds:0}; return JSON.stringify(validateLaunchClaims(c,cfg,950,new Set(['n-1'])))===JSON.stringify(['nonce']); })()",
              },
              {
                name: "a failed launch does not use up the nonce",
                check: "(function(){ const c={iss:'i',aud:'me',exp:1000,iat:900,nonce:'n-1'}; c[LTI+'message_type']='LtiResourceLinkRequest'; c[LTI+'version']='1.3.0'; c[LTI+'deployment_id']='wrong'; c[LTI+'resource_link']={id:'r'}; c[LTI+'roles']=[]; const cfg={issuer:'i',clientId:'me',deploymentIds:['d'],skewSeconds:0}; const issued=new Set(['n-1']); validateLaunchClaims(c,cfg,950,issued); c[LTI+'deployment_id']='d'; return validateLaunchClaims(c,cfg,950,issued).length===0; })()",
              },
            ],
            hints: [
              "Normalise aud to an array first: Array.isArray(x) ? x : [x].",
              "Claim URIs are LTI + \"message_type\", LTI + \"version\" and so on; read them with bracket notation.",
              "Delete the nonce only after every check has passed, so a rejected launch does not use it up.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A tool decodes an id_token's payload, sees the right iss and aud, and grants access, but never verifies the signature. What can an attacker do?",
              options: [
                "Nothing, because a token with the right iss and aud must come from the platform",
                "Forge any claims, such as an Instructor role",
                "Only read the token, because base64url encoding stops anyone changing it",
                "Only replay this user's token, since it cannot invent a new one",
              ],
              answer: 1,
              feedback: [
                "Claim checks on unverified data prove nothing about who created it; anyone can type the right iss and aud.",
                "Correct: without signature verification, the payload is just text, so anyone can create a token with any claims.",
                "Base64url is an encoding, not protection; anyone can create a new payload.",
                "Without signature checks the attacker is not limited to replay: a new token with any claims is accepted too.",
              ],
              explain: "Signature verification must come before claim validation; otherwise the claims are attacker-controlled.",
            },
            {
              type: "single",
              prompt: "Which value is correct for the version claim of an LTI 1.3 launch?",
              options: [
                "\"LTI-1p3\"",
                "1.3",
                "\"1.3.0\"",
                "\"1.3\"",
              ],
              answer: 2,
              feedback: [
                "That format is not used in the version claim.",
                "The value is a string, not a number.",
                "Correct: the version claim is the three-part string \"1.3.0\".",
                "The claim value is the three-part string \"1.3.0\", not \"1.3\".",
              ],
              explain: "The https://purl.imsglobal.org/spec/lti/claim/version claim is the string \"1.3.0\".",
            },
          ],
          takeaways: [
            "A JWT is header.payload.signature; decoding is easy, so trust comes only from signature verification.",
            "Required resource link claims include message_type, version 1.3.0, deployment_id, target_link_uri, resource_link.id and roles, plus iss, aud, exp, iat and nonce.",
            "Validate claims as a pure function with injected time and nonce store, after the signature check.",
          ],
          resources: [
            {
              title: "LTI Core Specification 1.3 (1EdTech)",
              url: "https://www.imsglobal.org/spec/lti/v1p3/",
              note: "Section 5 defines the resource link launch claims",
            },
          ],
        },
        {
          id: "lti-security",
          title: "LTI security: signatures, keys, nonce and state",
          objectives: [
            "Explain how a tool verifies an id_token signature using the platform's key set",
            "Select a verification key safely, rejecting algorithm and key mismatches",
            "Identify untrusted inputs in an LTI launch and the checks that protect each",
          ],
          body: `LTI 1.3 is secure only if the tool performs every check. The specification gives tools the tools to do so, but a launch handler that skips one step can be bypassed. This lesson collects the checks in one place.

## Verifying the signature with a key set

The platform signs the id_token with its **private** key. It publishes the matching **public** keys as a JSON Web Key Set (JWKS) at its key set URL. Every key in the set carries a key ID (\`kid\`). Verification works like this:

1. Read the token header (without trusting it) to get \`alg\` and \`kid\`.
2. Check that \`alg\` is one you expect. LTI says it should be \`RS256\`.
3. Find the key with that \`kid\` in the platform's JWKS. Cache the set, and refetch it once when you meet an unknown \`kid\`, because platforms rotate keys.
4. Check that the key is suitable: an RSA key for RS256, intended for signatures.
5. Verify the signature over the first two parts of the token with a well-maintained JWT library.

\`\`\`json
{
  "keys": [
    { "kty": "RSA", "kid": "lms-2026-11", "use": "sig", "alg": "RS256", "n": "<base64url-modulus>", "e": "<base64url-exponent>" }
  ]
}
\`\`\`

:::warning Never let the token pick the algorithm
Letting the token's header choose the algorithm is a classic JWT vulnerability. A header claiming \`"alg": "none"\` must be rejected, and a header claiming \`HS256\` (a shared-secret algorithm) must not cause your code to use the platform's *public* key as an HMAC secret. Fix the allowed algorithms in your configuration, and never accept the algorithm from the token alone.
:::

## The full checklist

| Input | Why it is untrusted | Protection |
|---|---|---|
| id_token signature | Anyone can construct a JWT | Verify with the platform's JWKS, using a fixed algorithm |
| \`iss\`, \`aud\`, \`azp\` | Tokens for other tools or platforms exist | Exact issuer match; your client ID in the audience |
| \`exp\`, \`iat\` | Old tokens may be captured | Reject expired tokens; optionally reject tokens issued too far from now |
| \`nonce\` | A captured token could be replayed | Check it is one you issued for this state and have not used, then mark it used |
| \`state\` | A forged launch could be pushed into a user's browser | Compare with the value stored for this browser when the login began |
| \`login_hint\`, \`lti_message_hint\` | Not signed | Pass back to the platform; never use as identity |
| Query parameters and other form fields | Not signed | Ignore for authorisation; use only signed claims |
| \`deployment_id\` | Valid platforms may launch from deployments you have not approved | Check it against your list of known deployments |

## Identity and roles

Use \`sub\` as the user identifier, always together with \`iss\`: the pair is unique, \`sub\` alone is not, because two platforms can issue the same \`sub\`. Use the signed \`roles\` claim for authorisation. Never upgrade a user's role because of a URL parameter, a custom parameter echoed through the browser, or a value stored in client-side code.

## Calling services back

For Advantage services, the tool calls the platform's APIs with an OAuth 2.0 access token. It obtains the token with the **client credentials** grant, proving its identity with a JWT signed by its *own* private key (\`client_assertion_type\` \`urn:ietf:params:oauth:client-assertion-type:jwt-bearer\`). Request only the scopes you need, and keep the tool's private key in a secrets store, not in source control.

:::example Worked example: an attack that the checks stop
An attacker captures a valid id_token for \`learner-0042\` from a proxy log or a saved developer-tools network capture and posts it to the tool from their own browser. The signature is valid and the claims look right. The **state** check fails, because the attacker's browser never started a login and holds no matching state. If the attacker also replays the login flow, the **nonce** check fails, because the nonce in the captured token was already used. Each check closes a different door.
:::

## Real-world application

Security reviews of LTI tools focus on these exact points. Write automated tests that send your launch endpoint a token with \`alg: none\`, an unknown \`kid\`, an expired \`exp\`, a reused or never-issued nonce and a missing state, and confirm each is rejected. Test tools such as 1EdTech's reference implementation and saLTIre can also send deliberately invalid launches.`,
          keyTerms: [
            {
              term: "JWKS",
              definition: "JSON Web Key Set: a published list of public keys, each with a kid, used to verify JWT signatures.",
            },
            {
              term: "kid",
              definition: "Key ID: the JWT header field and JWK field used to pick the right key from a key set.",
            },
            {
              term: "State",
              definition: "A random value the tool stores in the user's browser session before login and compares when the id_token arrives, to stop forged launches.",
            },
            {
              term: "Client credentials grant",
              definition: "An OAuth 2.0 flow in which a system obtains an access token using its own credentials; in LTI, a signed JWT assertion.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Select a verification key safely",
            prompt: `Write \`selectVerificationKey(header, jwks, allowedAlgs)\`. It returns the JWK to verify with, or throws an \`Error\`.

- \`header.alg\` must be in \`allowedAlgs\` (so \`"none"\` and \`"HS256"\` are rejected when only \`["RS256"]\` is allowed).
- \`header.kid\` must be a non-empty string.
- Find the key in \`jwks.keys\` whose \`kid\` equals \`header.kid\`. Throw if none.
- For \`RS256\`, the key's \`kty\` must be \`"RSA"\`.
- If the key has an \`alg\`, it must equal \`header.alg\`. If it has a \`use\`, it must be \`"sig"\`.`,
            starter: `function selectVerificationKey(header, jwks, allowedAlgs) {
  return jwks.keys[0];
}`,
            solution: `function selectVerificationKey(header, jwks, allowedAlgs) {
  if (allowedAlgs.indexOf(header.alg) === -1) throw new Error("Algorithm not allowed: " + header.alg);
  if (typeof header.kid !== "string" || header.kid === "") throw new Error("Missing kid");
  const key = (jwks.keys || []).find(function (k) { return k.kid === header.kid; });
  if (!key) throw new Error("Unknown kid: " + header.kid);
  if (header.alg === "RS256" && key.kty !== "RSA") throw new Error("Key type does not match RS256");
  if (key.alg !== undefined && key.alg !== header.alg) throw new Error("Key algorithm mismatch");
  if (key.use !== undefined && key.use !== "sig") throw new Error("Key is not for signatures");
  return key;
}`,
            tests: [
              {
                name: "returns the key matching kid",
                check: "(function(){ const jwks={keys:[{kty:'RSA',kid:'old',use:'sig',alg:'RS256'},{kty:'RSA',kid:'lms-2026-11',use:'sig',alg:'RS256'}]}; return selectVerificationKey({alg:'RS256',kid:'lms-2026-11'},jwks,['RS256']).kid==='lms-2026-11'; })()",
              },
              {
                name: "rejects alg none and HS256",
                check: "(function(){ const jwks={keys:[{kty:'RSA',kid:'k'}]}; let a=false,b=false; try { selectVerificationKey({alg:'none',kid:'k'},jwks,['RS256']); } catch(e){ a=true; } try { selectVerificationKey({alg:'HS256',kid:'k'},jwks,['RS256']); } catch(e){ b=true; } return a && b; })()",
              },
              {
                name: "rejects a missing or unknown kid",
                check: "(function(){ const jwks={keys:[{kty:'RSA',kid:'k'}]}; let a=false,b=false; try { selectVerificationKey({alg:'RS256'},jwks,['RS256']); } catch(e){ a=true; } try { selectVerificationKey({alg:'RS256',kid:'rotated'},jwks,['RS256']); } catch(e){ b=true; } return a && b; })()",
              },
              {
                name: "rejects unsuitable keys",
                check: "(function(){ const bad=[{kty:'EC',kid:'k'},{kty:'RSA',kid:'k',alg:'RS512'},{kty:'RSA',kid:'k',use:'enc'}]; return bad.every(function(key){ try { selectVerificationKey({alg:'RS256',kid:'k'},{keys:[key]},['RS256']); return false; } catch(e){ return true; } }) && selectVerificationKey({alg:'RS256',kid:'k'},{keys:[{kty:'RSA',kid:'k'}]},['RS256']).kty==='RSA'; })()",
              },
            ],
            hints: [
              "Check the algorithm against your allow-list before anything else.",
              "Use Array.prototype.find to match the kid.",
              "Optional key fields (alg, use) are only checked when present.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A tool's launch handler uses the custom parameter role=admin from the query string to show an administration panel. The id_token's roles claim says Learner.",
              prompt: "What is wrong?",
              options: [
                "The tool should use the higher of the two roles, since a user can hold several",
                "Nothing: LTI 1.3 signs the launch URL's query parameters too",
                "Nothing, as long as the id_token signature is valid and unexpired",
                "The query string is unsigned; authorisation must use the signed roles claim",
              ],
              answer: 3,
              feedback: [
                "Users can hold several roles, but only the signed roles claim says which; choosing the higher of a signed and an unsigned value lets any user escalate.",
                "LTI 1.3 signs the id_token, not the URL.",
                "A valid token does not make other, unsigned inputs trustworthy.",
                "Correct: only data inside the verified id_token is trustworthy, and the query string is attacker-controlled.",
              ],
              explain: "Never trust unsigned data for identity or authorisation.",
            },
          ],
          takeaways: [
            "Verify the id_token signature with the platform's JWKS, choosing the key by kid and fixing the algorithm in configuration.",
            "Check state for this browser, nonce for replay, and deployment_id against approved deployments.",
            "Identify users by iss plus sub, and authorise only with signed claims.",
          ],
          resources: [
            {
              title: "LTI 1.3 Reference Implementation (1EdTech)",
              url: "https://lti-ri.imsglobal.org/",
              note: "1EdTech's reference platform and tool for testing LTI 1.3 launches",
            },
            {
              title: "saLTIre",
              url: "https://saltire.lti.app/",
              note: "Third-party LTI test platform and tool, including deliberately invalid messages",
            },
          ],
        },
        {
          id: "lti-advantage-services",
          title: "LTI Advantage: Deep Linking, grades and rosters",
          objectives: [
            "Describe what Deep Linking, Assignment and Grade Services, and Names and Role Provisioning Services each add",
            "Identify the claims, scopes and media types each service uses",
            "Build an Assignment and Grade Services score and its endpoint URL",
          ],
          body: `A plain LTI launch answers "who is this, and what did they click?". Most real integrations need more: teachers want to pick specific content from the tool, grades need to flow back to the gradebook, and the tool needs the class list. **LTI Advantage** is 1EdTech's name for the three services that add these on top of LTI 1.3.

## Deep Linking 2.0: choosing content

Without Deep Linking, an administrator pastes tool URLs into the LMS by hand. With it, a teacher clicks "add content", the platform launches the tool with a **Deep Linking request**, and the teacher chooses items inside the tool.

- The request has \`message_type\` \`LtiDeepLinkingRequest\` and a \`https://purl.imsglobal.org/spec/lti-dl/claim/deep_linking_settings\` claim. Its required properties are \`deep_link_return_url\`, \`accept_types\` and \`accept_presentation_document_targets\`. Optional ones include \`accept_multiple\`, \`auto_create\` and \`data\`.
- The tool replies with a JWT **signed by the tool** with \`message_type\` \`LtiDeepLinkingResponse\` and a \`https://purl.imsglobal.org/spec/lti-dl/claim/content_items\` claim listing the chosen items, for example items of type \`ltiResourceLink\`. Its \`aud\` is the platform's issuer, and any \`data\` value from the request must be echoed back.
- The tool auto-submits that JWT to the \`deep_link_return_url\` as a form parameter named \`JWT\`.

## Assignment and Grade Services 2.0 (AGS)

AGS lets a tool create gradebook columns (**line items**) and post **scores**. The launch carries a \`https://purl.imsglobal.org/spec/lti-ags/claim/endpoint\` claim with the granted \`scope\` list and, where available, \`lineitems\` (the collection URL) and \`lineitem\` (when the link is tied to exactly one line item).

| Scope | Allows |
|---|---|
| \`https://purl.imsglobal.org/spec/lti-ags/scope/lineitem\` | Create and manage line items |
| \`https://purl.imsglobal.org/spec/lti-ags/scope/lineitem.readonly\` | Read line items |
| \`https://purl.imsglobal.org/spec/lti-ags/scope/result.readonly\` | Read results |
| \`https://purl.imsglobal.org/spec/lti-ags/scope/score\` | Post scores |

A score is POSTed to the line item URL with \`/scores\` appended to its path (keeping any query string), with content type \`application/vnd.ims.lis.v1.score+json\`:

\`\`\`json
{
  "userId": "c4f1e2a9-learner-0042",
  "scoreGiven": 17,
  "scoreMaximum": 20,
  "activityProgress": "Completed",
  "gradingProgress": "FullyGraded",
  "timestamp": "2026-11-03T10:20:00.000Z",
  "comment": "All titration steps correct"
}
\`\`\`

\`userId\` and \`timestamp\` are required, and \`scoreMaximum\` is required whenever \`scoreGiven\` is sent. \`activityProgress\` is one of \`Initialized\`, \`Started\`, \`InProgress\`, \`Submitted\` or \`Completed\`. \`gradingProgress\` is one of \`FullyGraded\`, \`Pending\`, \`PendingManual\`, \`Failed\` or \`NotReady\`. Timestamps must increase for each user and line item, so the platform can ignore out-of-order updates.

:::warning Common mistake
Posting only a percentage, or a score without \`scoreMaximum\`, loses information the gradebook needs. Another frequent bug is posting "FullyGraded" for essay submissions that a teacher still has to mark; use \`PendingManual\` so the gradebook shows the true state.
:::

## Names and Role Provisioning Services 2.0 (NRPS)

NRPS gives the tool the membership of the course: user IDs, roles and, depending on the platform's privacy settings, names and emails. The launch carries a \`https://purl.imsglobal.org/spec/lti-nrps/claim/namesroleservice\` claim with a \`context_memberships_url\` and \`service_versions\` of \`["2.0"]\`. The tool sends a GET to that URL with an \`Accept\` header of \`application/vnd.ims.lti-nrps.v2.membershipcontainer+json\`, using a token with the \`https://purl.imsglobal.org/spec/lti-nrps/scope/contextmembership.readonly\` scope.

Use NRPS for what the tool genuinely needs, such as creating group workspaces before learners launch. Do not copy full rosters "just in case": data minimisation applies to integrations as much as to analytics.

## Worked example: a grade round trip

Amara (synthetic) launches the titration lab. The launch's AGS claim includes the \`score\` scope and a \`lineitem\` URL. When she finishes, the tool obtains an access token with the client credentials grant, requesting only the \`score\` scope. It then POSTs the score above to the line item URL plus \`/scores\`. The platform's gradebook shows 17 out of 20, marked as fully graded.

## Real-world application

When procuring a tool, "supports LTI 1.3" is not enough if teachers expect grades to sync: ask specifically for AGS, and for Deep Linking if teachers will choose content. The 1EdTech Product Directory shows which products are certified and for what, and a sandbox test in your own platform shows whether the configuration you will use actually works.`,
          keyTerms: [
            {
              term: "Deep Linking",
              definition: "The LTI Advantage service that lets a user choose content in a tool and return links to the platform in a signed response.",
            },
            {
              term: "Line item",
              definition: "In AGS, a gradebook column to which scores are posted.",
            },
            {
              term: "Assignment and Grade Services (AGS)",
              definition: "The LTI Advantage service for managing line items and posting scores and reading results.",
            },
            {
              term: "Names and Role Provisioning Services (NRPS)",
              definition: "The LTI Advantage service that returns the membership of a context, such as a course.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Build an AGS score",
            prompt: `Write two functions.

1. \`scoresUrl(lineitemUrl)\` returns the score endpoint: the line item URL with \`/scores\` added to the **path**, keeping any query string. For example \`"https://lms.example.edu/api/li/3?type=lab"\` becomes \`"https://lms.example.edu/api/li/3/scores?type=lab"\`.
2. \`buildScore(input)\` takes \`{ userId, given, max, activity, grading, timestamp, comment }\` and returns an AGS score object with \`userId\`, \`activityProgress\`, \`gradingProgress\`, \`timestamp\`, and \`scoreGiven\` plus \`scoreMaximum\` when \`given\` is not \`undefined\`. Add \`comment\` only if provided.

Throw an \`Error\` if \`userId\` or \`timestamp\` is missing, if \`activity\` or \`grading\` is not a valid value, if \`given\` is provided without a positive \`max\`, or if \`given\` is negative.`,
            starter: `function scoresUrl(lineitemUrl) {
  return lineitemUrl + "/scores";
}

function buildScore(input) {
  return { userId: input.userId, scoreGiven: input.given };
}`,
            solution: `const ACTIVITY = ["Initialized", "Started", "InProgress", "Submitted", "Completed"];
const GRADING = ["FullyGraded", "Pending", "PendingManual", "Failed", "NotReady"];

function scoresUrl(lineitemUrl) {
  const q = lineitemUrl.indexOf("?");
  if (q === -1) return lineitemUrl + "/scores";
  return lineitemUrl.slice(0, q) + "/scores" + lineitemUrl.slice(q);
}

function buildScore(input) {
  if (!input.userId) throw new Error("userId is required");
  if (!input.timestamp) throw new Error("timestamp is required");
  if (ACTIVITY.indexOf(input.activity) === -1) throw new Error("Invalid activityProgress");
  if (GRADING.indexOf(input.grading) === -1) throw new Error("Invalid gradingProgress");
  const score = {
    userId: input.userId,
    activityProgress: input.activity,
    gradingProgress: input.grading,
    timestamp: input.timestamp
  };
  if (input.given !== undefined) {
    if (!(typeof input.max === "number" && input.max > 0)) throw new Error("scoreMaximum is required with scoreGiven");
    if (input.given < 0) throw new Error("scoreGiven must not be negative");
    score.scoreGiven = input.given;
    score.scoreMaximum = input.max;
  }
  if (input.comment !== undefined) score.comment = input.comment;
  return score;
}`,
            tests: [
              {
                name: "adds /scores to the path and keeps the query",
                check: "scoresUrl('https://lms.example.edu/api/li/3?type=lab') === 'https://lms.example.edu/api/li/3/scores?type=lab' && scoresUrl('https://lms.example.edu/api/li/3') === 'https://lms.example.edu/api/li/3/scores'",
              },
              {
                name: "builds a fully graded score",
                check: "(function(){ const s=buildScore({userId:'u-42',given:17,max:20,activity:'Completed',grading:'FullyGraded',timestamp:'2026-11-03T10:20:00.000Z',comment:'Good'}); return s.userId==='u-42' && s.scoreGiven===17 && s.scoreMaximum===20 && s.activityProgress==='Completed' && s.gradingProgress==='FullyGraded' && s.comment==='Good' && s.timestamp==='2026-11-03T10:20:00.000Z'; })()",
              },
              {
                name: "allows a progress-only score without points",
                check: "(function(){ const s=buildScore({userId:'u-42',activity:'Submitted',grading:'PendingManual',timestamp:'t'}); return !('scoreGiven' in s) && !('scoreMaximum' in s) && !('comment' in s) && s.gradingProgress==='PendingManual'; })()",
              },
              {
                name: "rejects invalid scores",
                check: "[{userId:'u',given:5,activity:'Completed',grading:'FullyGraded',timestamp:'t'},{userId:'u',given:5,max:10,activity:'Done',grading:'FullyGraded',timestamp:'t'},{userId:'u',given:5,max:10,activity:'Completed',grading:'Graded',timestamp:'t'},{given:5,max:10,activity:'Completed',grading:'FullyGraded',timestamp:'t'},{userId:'u',given:-1,max:10,activity:'Completed',grading:'FullyGraded',timestamp:'t'},{userId:'u',activity:'Completed',grading:'FullyGraded'}].every(function(inp){ try { buildScore(inp); return false; } catch(e){ return true; } })",
              },
            ],
            hints: [
              "Find the position of \"?\" with indexOf and insert \"/scores\" before it.",
              "Keep the allowed activityProgress and gradingProgress values in arrays.",
              "Build the required fields first, then add scoreGiven, scoreMaximum and comment only when they apply.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Who signs the Deep Linking response that returns the teacher's chosen content to the platform?",
              options: [
                "The tool, with its own private key",
                "The platform, with the private key it uses for launches",
                "The teacher's browser, which submits the form",
                "Nobody: it is a plain form post to the platform",
              ],
              answer: 0,
              feedback: [
                "Correct: the response is a JWT signed by the tool and verified by the platform with the tool's public key.",
                "The platform signs launch messages, not the tool's response.",
                "Browsers relay the form but do not sign it.",
                "An unsigned response could be forged; the specification requires a signed JWT.",
              ],
              explain: "LtiDeepLinkingResponse is a tool-signed JWT posted as the JWT form parameter.",
            },
            {
              type: "multi",
              prompt: "A tool only needs to post final grades. Which scopes should it request? Select all that apply.",
              options: [
                "https://purl.imsglobal.org/spec/lti-ags/scope/lineitem",
                "https://purl.imsglobal.org/spec/lti-ags/scope/result.readonly",
                "https://purl.imsglobal.org/spec/lti-nrps/scope/contextmembership.readonly",
                "https://purl.imsglobal.org/spec/lti-ags/scope/score",
              ],
              answers: [3],
              feedback: [
                "Not needed if the platform already provides the line item; request it only if the tool must create columns.",
                "Not needed unless the tool must read results back.",
                "Not needed to post grades; requesting roster access without need breaks data minimisation.",
                "Yes: posting scores needs the score scope.",
              ],
              explain: "Request the narrowest scopes that do the job: here, only score.",
            },
          ],
          takeaways: [
            "LTI Advantage adds Deep Linking, Assignment and Grade Services, and Names and Role Provisioning Services to LTI 1.3.",
            "Deep Linking responses are JWTs signed by the tool; AGS scores go to the line item URL plus /scores.",
            "Services use OAuth 2.0 client credentials with a signed JWT assertion; request only the scopes you need.",
          ],
          resources: [
            {
              title: "Assignment and Grade Services 2.0 (1EdTech)",
              url: "https://www.imsglobal.org/spec/lti-ags/v2p0",
              note: "Line items, scores and results",
            },
            {
              title: "Deep Linking 2.0 (1EdTech)",
              url: "https://www.imsglobal.org/spec/lti-dl/v2p0",
              note: "Deep linking request and response messages",
            },
            {
              title: "Names and Role Provisioning Services 2.0 (1EdTech)",
              url: "https://www.imsglobal.org/spec/lti-nrps/v2p0",
              note: "Context membership service",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "What did LTI 1.3 call the system that was named the \"tool consumer\" in earlier versions?",
            options: ["Tool", "Platform", "Issuer service", "Learning record store"],
            answer: 1,
            feedback: [
              "The tool is the launched application (formerly tool provider).",
              "Correct: the launching system, usually an LMS, is the platform.",
              "The platform has an issuer identifier, but the role is called platform.",
              "An LRS is an xAPI concept.",
            ],
            explain: "Tool consumer became platform; tool provider became tool.",
          },
          {
            type: "code",
            prompt: "Complete the message type claim of a standard LTI 1.3 launch.",
            language: "javascript",
            code: "claims[\"https://purl.imsglobal.org/spec/lti/claim/message_type\"] === \"____\"",
            accept: ["LtiResourceLinkRequest"],
            explain: "A resource link launch has message_type LtiResourceLinkRequest; Deep Linking uses LtiDeepLinkingRequest.",
          },
          {
            type: "debug",
            prompt: "This launch handler has a security flaw. Click the line that should not be there.",
            language: "javascript",
            code: `const header = decodeHeader(idToken);
const key = selectVerificationKey(header, jwks, ["RS256"]);
const claims = verifyAndDecode(idToken, key);
const problems = validateLaunchClaims(claims, cfg, now, issuedNonces);
const role = request.query.role || claims[LTI + "roles"][0];
if (problems.length === 0) startSession(claims.iss, claims.sub, role);`,
            answerLine: 5,
            fix: "const role = claims[LTI + \"roles\"][0]; // use only the signed claim",
            explain: "request.query.role is unsigned input. Roles must come only from the verified id_token.",
          },
          {
            type: "multi",
            prompt: "Which checks protect against a captured id_token being replayed? Select all that apply.",
            options: [
              "Checking that aud contains the tool's client_id",
              "Rejecting a nonce that has been used before",
              "Rejecting tokens after exp",
              "Comparing state with the value stored for this browser",
              "Checking that the deployment_id is one the tool knows",
            ],
            answers: [1, 2, 3],
            feedback: [
              "No: the aud check stops a token meant for another tool, but a replayed token was issued to this tool, so it passes.",
              "Yes: each nonce is accepted once.",
              "Yes: old tokens expire.",
              "Yes: a different browser has no matching state.",
              "No: a replayed token carries the same, valid deployment_id, so this check does not catch it.",
            ],
            explain: "Nonce, state and expiry each limit replay in a different way.",
          },
          {
            type: "scenario",
            scenario: "A tool posts {\"userId\": \"u-42\", \"scoreGiven\": 8, \"activityProgress\": \"Completed\", \"gradingProgress\": \"FullyGraded\", \"timestamp\": \"2026-11-03T10:20:00.000Z\"} to the scores endpoint.",
            prompt: "What is wrong with this score?",
            options: [
              "timestamp must be a Unix epoch number rather than an ISO 8601 string",
              "activityProgress must be Submitted, because the work is FullyGraded",
              "scoreMaximum is missing; it is required with scoreGiven",
              "Nothing; userId, scoreGiven and the two progress values are all it needs",
            ],
            answer: 2,
            feedback: [
              "timestamp is an ISO 8601 string, which is what was sent.",
              "Completed is a valid activityProgress for finished work, whatever the grading progress.",
              "Correct: without scoreMaximum, 8 means nothing to the gradebook.",
              "The score is incomplete: AGS requires scoreMaximum whenever scoreGiven is sent.",
            ],
            explain: "AGS requires scoreMaximum with scoreGiven.",
          },
          {
            type: "order",
            prompt: "Put the steps a tool takes to post a grade through AGS in order.",
            items: [
              "Read the AGS endpoint claim from the verified launch",
              "Request an access token with the client credentials grant and a signed JWT assertion, asking for the score scope",
              "Build a score with userId, scoreGiven, scoreMaximum, progress values and timestamp",
              "POST it to the line item URL plus /scores with the score media type",
            ],
            explain: "The tool learns the endpoint from the launch, gets a scoped token, builds the score and posts it.",
          },
        ],
      },
    },
    {
      id: "assessment-course-and-roster-standards",
      title: "QTI, Common Cartridge, OneRoster and Caliper",
      summary: "Exchanging assessment items, whole courses, rosters and analytics events, and knowing what survives the journey.",
      lessons: [
        {
          id: "qti-assessment-exchange",
          title: "QTI: exchanging assessment items and tests",
          objectives: [
            "Distinguish QTI items from tests and name the parts of an item",
            "Recognise the differences between QTI 2.x and QTI 3.0",
            "Audit items for features that are unlikely to transfer between systems",
          ],
          body: `Question banks are some of the most expensive content an institution owns. Thousands of reviewed, calibrated items represent years of teachers' work. **Question and Test Interoperability (QTI)**, from 1EdTech, is the standard for moving them between authoring tools, item banks and delivery systems.

## Versions you will meet

- **QTI 1.2** is old but persists inside Common Cartridge 1.x, whose assessment format is a profile of QTI 1.2.1.
- **QTI 2.1** (2012) and **QTI 2.2** (2015) are widely implemented. Their XML elements use camelCase names such as \`assessmentItem\` and \`choiceInteraction\`.
- **QTI 3.0** became a final release in May 2022, with a 3.0.1 implementation guide in 2024. Its elements are prefixed and kebab-case, such as \`qti-assessment-item\` and \`qti-choice-interaction\`, and it builds in accessibility support.

Because element names changed, a QTI 2.x importer cannot read QTI 3 files, and vice versa, without conversion.

## Items and tests

An **assessment item** is one question, with everything needed to present and score it. An **assessment test** groups items into sections and adds rules for ordering, selection and test-level scoring. Items and tests are packaged in a zip with an IMS Content Packaging \`imsmanifest.xml\`, the same idea you met in SCORM.

An item has four main parts:

1. **Response declaration**: what kind of answer is collected and what the correct answer is.
2. **Outcome declaration**: the variables the item produces, usually \`SCORE\`.
3. **Item body**: the content the candidate sees, containing one or more **interactions**.
4. **Response processing**: how the response turns into outcomes, often by naming a standard template.

\`\`\`xml
<qti-assessment-item xmlns="http://www.imsglobal.org/xsd/imsqtiasi_v3p0"
    identifier="lab-ppe-01" title="Eye protection" adaptive="false" time-dependent="false">
  <qti-response-declaration identifier="RESPONSE" cardinality="single" base-type="identifier">
    <qti-correct-response><qti-value>B</qti-value></qti-correct-response>
  </qti-response-declaration>
  <qti-outcome-declaration identifier="SCORE" cardinality="single" base-type="float"/>
  <qti-item-body>
    <qti-choice-interaction response-identifier="RESPONSE" max-choices="1">
      <qti-prompt>When must you wear safety goggles in the lab?</qti-prompt>
      <qti-simple-choice identifier="A">Only when heating liquids</qti-simple-choice>
      <qti-simple-choice identifier="B">Whenever chemicals or glassware are in use</qti-simple-choice>
      <qti-simple-choice identifier="C">Only during practical exams</qti-simple-choice>
    </qti-choice-interaction>
  </qti-item-body>
  <qti-response-processing
      template="https://purl.imsglobal.org/spec/qti/v3p0/rptemplates/match_correct"/>
</qti-assessment-item>
\`\`\`

The \`match_correct\` template sets \`SCORE\` to 1 if the response matches the correct response and 0 otherwise, so any conforming delivery system scores this item the same way.

## What transfers reliably, and what does not

| Usually transfers well | Often at risk |
|---|---|
| Common interactions: choice, text entry, extended text, order, match | Custom or proprietary interaction types |
| Standard response processing templates | Hand-written response processing logic and adaptive items |
| Text, images and simple formatting | Scripts, embedded widgets and vendor-specific styling |
| Correct answers and simple scores | Partial-credit rules, feedback logic and test-level selection rules |
| Files listed in the package manifest | Media referenced by absolute URLs or missing from the package |

The left column is what conformance testing checks most heavily. The right column depends on how much of the specification each system implements and on content that lives outside the standard.

:::warning Common mistake
"We export QTI, so we can leave any time" is only half true. An export that uses a vendor's custom interactions, or links media to the vendor's servers, produces valid-looking XML that another system cannot render. Ask for a sample export and import it into a second system before you rely on it.
:::

## Accessibility and certification

QTI 3 brings accessibility into the standard. Items can carry **catalogs** of alternative content (such as glossaries or spoken text) that are shown according to the candidate's **Personal Needs and Preferences (PNP)** profile, and a shared vocabulary of CSS classes gives consistent presentation. 1EdTech certifies QTI 3 at **Basic** and **Advanced** levels, and for application types including authoring, import, export and delivery.

## Audit a bank before you move it

Before migrating a bank, run an automated audit: count interaction types, flag custom response processing, and check that every media file is in the package. The audit tells you how much will move automatically and how much needs manual repair, which is exactly what the exercise builds.`,
          keyTerms: [
            {
              term: "Assessment item",
              definition: "A single QTI question with its response declaration, outcomes, item body and response processing.",
            },
            {
              term: "Assessment test",
              definition: "A QTI structure grouping items into sections with ordering, selection and test-level scoring rules.",
            },
            {
              term: "Interaction",
              definition: "The part of a QTI item body that collects a response, such as a choice or text entry interaction.",
            },
            {
              term: "Response processing template",
              definition: "A standard, named scoring rule such as match_correct that any conforming system applies identically.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Audit a question bank for portability",
            prompt: `Write \`auditItems(items, receiver)\`.

- Each item is \`{ id, interaction, responseProcessing, media, hasScript }\`. \`responseProcessing\` is a template name such as \`"match_correct"\` or the string \`"custom"\`. \`media\` is an array of file paths.
- \`receiver\` is \`{ interactions, templates, files }\`, listing what the receiving system supports and which files are in the package.

Return \`{ portable, issues }\`: \`portable\` lists the ids of items with no problems; \`issues\` lists \`{ id, reasons }\` for the rest, in input order. Reasons, in this order:
- \`"interaction:<type>"\` if the interaction is not supported
- \`"processing:custom"\` if processing is \`"custom"\`, or \`"processing:<name>"\` if the template is not supported
- \`"media:<path>"\` for each media path not in \`files\` (absolute \`http\` or \`https\` URLs always count as missing)
- \`"script"\` if \`hasScript\` is true`,
            starter: `function auditItems(items, receiver) {
  return { portable: items.map(function (i) { return i.id; }), issues: [] };
}`,
            solution: `function auditItems(items, receiver) {
  const portable = [];
  const issues = [];
  items.forEach(function (item) {
    const reasons = [];
    if (receiver.interactions.indexOf(item.interaction) === -1) reasons.push("interaction:" + item.interaction);
    if (item.responseProcessing === "custom") reasons.push("processing:custom");
    else if (receiver.templates.indexOf(item.responseProcessing) === -1) reasons.push("processing:" + item.responseProcessing);
    (item.media || []).forEach(function (path) {
      const external = /^https?:\\/\\//.test(path);
      if (external || receiver.files.indexOf(path) === -1) reasons.push("media:" + path);
    });
    if (item.hasScript) reasons.push("script");
    if (reasons.length) issues.push({ id: item.id, reasons: reasons });
    else portable.push(item.id);
  });
  return { portable: portable, issues: issues };
}`,
            tests: [
              {
                name: "keeps standard items portable",
                check: "(function(){ const r=auditItems([{id:'q1',interaction:'choice',responseProcessing:'match_correct',media:['img/goggles.png'],hasScript:false}],{interactions:['choice','textEntry'],templates:['match_correct'],files:['img/goggles.png']}); return r.portable.join(',')==='q1' && r.issues.length===0; })()",
              },
              {
                name: "flags unsupported interactions and custom processing",
                check: "(function(){ const r=auditItems([{id:'q2',interaction:'hotspot',responseProcessing:'custom',media:[],hasScript:false},{id:'q3',interaction:'choice',responseProcessing:'map_response',media:[],hasScript:false}],{interactions:['choice'],templates:['match_correct'],files:[]}); return r.portable.length===0 && JSON.stringify(r.issues)===JSON.stringify([{id:'q2',reasons:['interaction:hotspot','processing:custom']},{id:'q3',reasons:['processing:map_response']}]); })()",
              },
              {
                name: "flags missing and external media and scripts",
                check: "(function(){ const r=auditItems([{id:'q4',interaction:'choice',responseProcessing:'match_correct',media:['a.png','https://cdn.vendor.example/b.mp4','c.png'],hasScript:true}],{interactions:['choice'],templates:['match_correct'],files:['a.png','https://cdn.vendor.example/b.mp4']}); return JSON.stringify(r.issues[0].reasons)===JSON.stringify(['media:https://cdn.vendor.example/b.mp4','media:c.png','script']); })()",
              },
            ],
            hints: [
              "Collect reasons for one item in an array; if it stays empty, the item is portable.",
              "Test for an external URL with a regular expression such as /^https?:\\/\\//.",
              "Check custom processing before checking whether a named template is supported.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A delivery system imports QTI 2.1. A vendor sends files whose root element is qti-assessment-item. What is the most likely outcome?",
              options: [
                "It imports normally, because all QTI versions share element names",
                "The vendor has sent SCORM, not QTI",
                "It imports, but only the images are lost, because QTI 3 stores media differently",
                "The import fails or needs conversion, because QTI 3 renamed the elements",
              ],
              answer: 3,
              feedback: [
                "QTI 3 changed element names to prefixed kebab-case.",
                "qti-assessment-item is a QTI element.",
                "The problem is the XML vocabulary itself, not just media: a 2.1 system does not recognise the root element.",
                "Correct: qti-assessment-item is QTI 3 naming; QTI 2.1 uses assessmentItem.",
              ],
              explain: "QTI 2.x and 3.0 use different element names, so versions must match or be converted.",
            },
            {
              type: "multi",
              prompt: "Which item features are most at risk when moving a bank to a new system? Select all that apply.",
              options: [
                "A single-choice item scored with match_correct",
                "Video linked from the old vendor's servers",
                "Hand-written response processing with partial credit",
                "A vendor-specific custom interaction",
              ],
              answers: [1, 2, 3],
              feedback: [
                "No: this is the most portable kind of item.",
                "Yes: the link may break when the contract ends.",
                "Yes: custom logic is less consistently supported than templates.",
                "Yes: other systems may not render it.",
              ],
              explain: "Standard interactions and templates travel well; custom logic and external media often do not.",
            },
          ],
          takeaways: [
            "QTI exchanges items (single questions) and tests (structured groups); both are packaged with imsmanifest.xml.",
            "QTI 3.0 (2022) uses qti- prefixed, kebab-case elements, so it is not read by QTI 2.x software.",
            "Standard interactions and response templates transfer reliably; custom interactions, scripts and external media often do not.",
          ],
          resources: [
            {
              title: "QTI 3.0 implementation guide (1EdTech)",
              url: "https://www.imsglobal.org/spec/qti/v3p0/impl",
              note: "Worked QTI 3 item examples, including choice interactions and templates",
            },
            {
              title: "QTI (1EdTech)",
              url: "https://www.1edtech.org/standards/qti",
              note: "Overview, versions and certification",
            },
          ],
        },
        {
          id: "common-cartridge",
          title: "Common Cartridge: moving whole courses",
          objectives: [
            "Describe what a Common Cartridge contains and how it is packaged",
            "Distinguish a full cartridge from a Thin Common Cartridge",
            "Decide what will and will not travel when a course is exported as a cartridge",
          ],
          body: `SCORM packages a learning object and QTI packages assessments, but a teacher who moves to a new LMS, or a publisher who sells a complete course, needs to move a whole course shell: its structure, pages, files, links, quizzes, discussion prompts and tool links. **Common Cartridge (CC)**, from 1EdTech, is the standard for that.

## What is in a cartridge

A cartridge is a zip file with an \`imsmanifest.xml\` at its root, using the same content packaging model as SCORM and QTI: an organization describes the course structure, and resources describe the content. Since CC 1.1, packages use the \`.imscc\` file extension (CC 1.0 packages were plain \`.zip\` files). Resource types include:

| Resource type | Example |
|---|---|
| Web content | HTML pages, images, PDFs and other files |
| Web links | A link to an external article |
| LTI links | A link to an external tool, launched with LTI |
| Assessments and question banks | Quizzes, expressed in the cartridge's QTI profile |
| Discussion topics | A prompt for a forum discussion |

## Versions

Common Cartridge has been revised several times: 1.0 (2008), 1.1, 1.2 (2011) and 1.3 (2013). Version 1.4, which adds a K-12 profile, support for QTI 3 packages and updated accessibility metadata, was published as a Candidate Final. In the 1.x versions, the assessment format is a profile of QTI 1.2.1, which is one reason assessments are often the least faithful part of an import.

## Thin Common Cartridge

A **Thin Common Cartridge** contains only web links and LTI links. Publishers use it when the content stays on their platform: the cartridge simply drops a set of tool links into the right places in the LMS course. Thin cartridges are light and quick to import, but they depend entirely on the LTI integration working.

## Worked example: exporting a course

A biology teacher exports their course from one LMS as a cartridge and imports it into another.

- **Travels:** the module structure, pages and files, external web links, quiz questions (subject to QTI profile limits), discussion prompts, and LTI links (which still need the tool registered in the new LMS).
- **Does not travel:** learner data of any kind (enrolments, submissions, discussion replies, grades), gradebook settings and weighting rules, completion rules and release conditions specific to the old LMS, and content built with LMS-specific plug-ins.

That boundary is by design. A cartridge moves *course content*, not *learner records*. Records move through other standards (for example OneRoster for grades or xAPI for activity), or through a governed data migration.

:::warning Cartridge LTI links need a registered tool
A common mistake is assuming that LTI links inside a cartridge will "just work" after import. Each link needs the tool to be registered and deployed in the new platform, with its own client ID and deployment ID. Import the cartridge, then check every LTI link before learners arrive.
:::

## Cartridges and privacy

Because a cartridge contains content, not learner records, it is generally safe to share between institutions and publishers. Check anyway: teachers sometimes paste real names into page content or upload marked samples of student work. Strip these before sharing a cartridge outside your organisation, and use synthetic examples in teaching materials.

## Real-world application

Common Cartridge is most valuable at two moments: when a publisher distributes a course to institutions using different LMSs, and when an institution changes LMS. In both cases, a trial import of a representative course is the best test. Count what imported cleanly, what needed repair and what was lost, and use those numbers to estimate the effort for the full catalogue.`,
          keyTerms: [
            {
              term: "Common Cartridge",
              definition: "1EdTech's standard for packaging course content, links, assessments, discussion prompts and LTI links for import into another platform.",
            },
            {
              term: "Thin Common Cartridge",
              definition: "A cartridge containing only web links and LTI links, used when content stays on the provider's platform.",
            },
            {
              term: ".imscc",
              definition: "The file extension for Common Cartridge packages from CC 1.1 onwards.",
            },
          ],
          exercise: {
            type: "classify",
            title: "What travels in a Common Cartridge?",
            prompt: "A course is exported as a Common Cartridge and imported into another LMS. Classify each item.",
            categories: ["Travels in the cartridge", "Does not travel"],
            items: [
              {
                text: "The order of modules and the pages inside them",
                category: "Travels in the cartridge",
              },
              {
                text: "A PDF lab handout uploaded to the course files",
                category: "Travels in the cartridge",
              },
              {
                text: "A link to an external simulation launched with LTI",
                category: "Travels in the cartridge",
              },
              {
                text: "The prompt for the week 3 discussion forum",
                category: "Travels in the cartridge",
              },
              {
                text: "Students' replies in the week 3 discussion forum",
                category: "Does not travel",
              },
              {
                text: "Last term's grades and submissions",
                category: "Does not travel",
              },
              {
                text: "Learner enrolments in the course",
                category: "Does not travel",
              },
              {
                text: "A quiz built with a plug-in that only the old LMS has",
                category: "Does not travel",
              },
            ],
            explain: "A cartridge carries course content: structure, files, links, LTI links, assessments and discussion prompts. Learner data such as enrolments, submissions, replies and grades never travels in a cartridge, and platform-specific plug-ins have no standard representation.",
          },
          check: [
            {
              type: "single",
              prompt: "A publisher wants its content to stay on its own platform but appear in each customer's LMS course in the right places. Which package suits this best?",
              options: [
                "A Thin Common Cartridge containing LTI links",
                "A full Common Cartridge with all HTML pages",
                "A SCORM 1.2 package",
                "A QTI 3 test package",
              ],
              answer: 0,
              feedback: [
                "Correct: thin cartridges carry only web links and LTI links, so content stays with the publisher.",
                "A full cartridge copies content into the LMS, which the publisher wants to avoid.",
                "SCORM copies content into the LMS too.",
                "QTI packages assessments, not course structure with tool links.",
              ],
              explain: "Thin CC places links to content hosted elsewhere, usually as LTI links.",
            },
          ],
          takeaways: [
            "Common Cartridge packages course content, links, LTI links, assessments and discussion prompts in a zip with imsmanifest.xml.",
            "Thin Common Cartridges contain only web links and LTI links.",
            "Cartridges never carry learner data, and LTI links need the tool registered in the new platform.",
          ],
          resources: [
            {
              title: "Common Cartridge (1EdTech)",
              url: "https://www.1edtech.org/standards/cc",
              note: "Overview of Common Cartridge versions and Thin CC",
            },
          ],
        },
        {
          id: "oneroster-and-caliper",
          title: "OneRoster for rostering, and Caliper in brief",
          objectives: [
            "Describe OneRoster's services, entities and its CSV and REST bindings",
            "Build class lists from OneRoster-style users, classes and enrollments",
            "Explain where Caliper Analytics fits alongside xAPI",
          ],
          body: `Every learning platform needs to know who is in which class, and every gradebook eventually needs to send results somewhere. Before standards, schools exported spreadsheets from the student information system (SIS) and uploaded them to each tool, each in a different format. **OneRoster**, from 1EdTech, standardises that exchange.

## Services and versions

OneRoster 1.2, the current final release (its documents were reissued in September 2022), defines three services, each available as **CSV files** or a **REST API**:

- **Rostering**: organisations, schools, academic sessions, courses, classes, users and enrolments.
- **Gradebook**: categories, line items and results.
- **Resource**: learning resources assigned to courses and classes.

OneRoster 1.1 is still in use. A notable change in 1.2 is security: its REST binding requires OAuth 2.0 bearer tokens obtained with the client credentials grant, and removes the OAuth 1.0a message signing that 1.1 used.

## The core entities

The rostering model connects a few entities with **sourcedIds**, stable identifiers assigned by the source system:

- A **user** (student, teacher and others) has a sourcedId, names and other attributes.
- A **class** is a specific teaching group (for example "Biology 101, Tuesday group") belonging to a **course** and a **school**, in one or more **academic sessions** (terms).
- An **enrollment** links one user to one class with a **role** such as \`student\` or \`teacher\`.

## The CSV binding

A CSV exchange is a zip of files, and it **must** include a \`manifest.csv\` describing the exchange. Each file has defined columns. For example, the 1.2 \`enrollments.csv\` columns are:

\`\`\`text
sourcedId,status,dateLastModified,classSourcedId,schoolSourcedId,userSourcedId,role,primary,beginDate,endDate
\`\`\`

Exchanges can be **bulk** (a complete replacement) or **delta** (only changes). Both kinds of file carry the \`status\` and \`dateLastModified\` columns, in the order the header defines. In delta files you fill them in: \`status\` is \`active\` or \`tobedeleted\`. In bulk files you must leave their values blank. Getting this wrong is a common cause of pupils disappearing from, or lingering in, classes.

:::example Worked example: from three files to a class list
Synthetic data for one class:

- \`classes.csv\`: \`cls-bio-101\`, title "Biology 101"
- \`users.csv\`: \`u-0042\` Amara Okafor, \`u-0107\` Kofi Mensah, \`u-9001\` Dr Lena Novak (all synthetic)
- \`enrollments.csv\`: \`u-0042\` and \`u-0107\` as \`student\`, \`u-9001\` as \`teacher\` in \`cls-bio-101\`

Joining enrollments to users by \`userSourcedId\`, and to classes by \`classSourcedId\`, gives: Biology 101, teacher Novak, students Mensah and Okafor. That join is exactly what an LMS does on every roster sync, and what you implement in the exercise.
:::

:::warning Match people by sourcedId
A common mistake is matching users across systems by name or email instead of by sourcedId. Names change and collide, and emails are reused. Use the sourcedId from the source system as the key, and treat names as display data only.
:::

## Data minimisation

Rostering feeds carry personal data about children and adults. Send each tool only the files and columns it needs. A maths practice tool may need pupil sourcedIds, names and class membership; it does not need demographics. OneRoster keeps demographics in a separate file, which makes that selective sharing practical, and your data protection obligations make it necessary.

Sharing less never means leaving out a file that other files depend on. A bulk set must define every object it refers to: \`classes.csv\` points to courses, schools and terms, and in 1.2 each user's role and organisation are held in \`roles.csv\`. A 1.2 rostering set is \`manifest.csv\` with \`academicSessions.csv\`, \`classes.csv\`, \`courses.csv\`, \`enrollments.csv\`, \`orgs.csv\`, \`roles.csv\` and \`users.csv\`.

## Caliper Analytics in brief

**Caliper Analytics**, also from 1EdTech, describes learning activity as events serialised in **JSON-LD**. Events are grouped into **profiles** such as Assessment, Grading, Media, Reading, Session and Tool Use, and tools send them to an event store through the **Sensor API**. The current version is 1.2.

Caliper and xAPI overlap in purpose: both describe learning activity. They differ in model (typed events in profiles versus open actor–verb–object statements) and in community. Some platforms emit both. For the details of both models, see [Learning Event Data Models](#/course/learning-event-data-models). For this course, the important point is that analytics data is another arrow in your integration diagram, and it deserves the same version and conformance questions as any other.

## Before roster sync goes live

Roster sync is often the first integration a school sets up and the one that causes the most daily friction. Before go-live, run a delta exchange on synthetic data that adds, moves and removes pupils, and check each tool's class lists afterwards.`,
          keyTerms: [
            {
              term: "sourcedId",
              definition: "The stable identifier the source system assigns to a OneRoster entity, used to link records across files.",
            },
            {
              term: "Enrollment",
              definition: "In OneRoster, a link between one user and one class with a role such as student or teacher.",
            },
            {
              term: "Delta exchange",
              definition: "A OneRoster exchange that sends only changes, using the status column (active or tobedeleted).",
            },
            {
              term: "Caliper Analytics",
              definition: "1EdTech's standard for learning activity events in JSON-LD, grouped into profiles and sent through the Sensor API.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Build class lists from OneRoster data",
            prompt: `Write \`classLists(classes, users, enrollments)\`. Each argument is an array of row objects using OneRoster column names (\`sourcedId\`, \`title\`, \`givenName\`, \`familyName\`, \`classSourcedId\`, \`userSourcedId\`, \`role\`, and optionally \`status\`).

Return an object keyed by class sourcedId. Each value is \`{ title, teachers, students }\`, where \`teachers\` and \`students\` are arrays of \`"familyName, givenName"\` strings sorted alphabetically.

- Ignore enrollment rows whose \`status\` is \`"tobedeleted"\`.
- Ignore roles other than \`student\` and \`teacher\`.
- Throw an \`Error\` if an enrollment refers to an unknown class or user sourcedId.
- Every class appears in the result, even with no enrollments.`,
            starter: `function classLists(classes, users, enrollments) {
  const result = {};
  classes.forEach(function (c) { result[c.sourcedId] = { title: c.title, teachers: [], students: [] }; });
  return result;
}`,
            solution: `function classLists(classes, users, enrollments) {
  const result = {};
  classes.forEach(function (c) { result[c.sourcedId] = { title: c.title, teachers: [], students: [] }; });
  const people = {};
  users.forEach(function (u) { people[u.sourcedId] = u; });
  enrollments.forEach(function (e) {
    if (e.status === "tobedeleted") return;
    const cls = result[e.classSourcedId];
    const user = people[e.userSourcedId];
    if (!cls) throw new Error("Unknown class: " + e.classSourcedId);
    if (!user) throw new Error("Unknown user: " + e.userSourcedId);
    const name = user.familyName + ", " + user.givenName;
    if (e.role === "teacher") cls.teachers.push(name);
    else if (e.role === "student") cls.students.push(name);
  });
  Object.keys(result).forEach(function (k) { result[k].teachers.sort(); result[k].students.sort(); });
  return result;
}`,
            tests: [
              {
                name: "joins enrollments to users and classes",
                check: "(function(){ const r=classLists([{sourcedId:'cls-bio-101',title:'Biology 101'}],[{sourcedId:'u-0042',givenName:'Amara',familyName:'Okafor'},{sourcedId:'u-0107',givenName:'Kofi',familyName:'Mensah'},{sourcedId:'u-9001',givenName:'Lena',familyName:'Novak'}],[{classSourcedId:'cls-bio-101',userSourcedId:'u-0042',role:'student'},{classSourcedId:'cls-bio-101',userSourcedId:'u-9001',role:'teacher'},{classSourcedId:'cls-bio-101',userSourcedId:'u-0107',role:'student'}]); const c=r['cls-bio-101']; return c.title==='Biology 101' && c.teachers.join('|')==='Novak, Lena' && c.students.join('|')==='Mensah, Kofi|Okafor, Amara'; })()",
              },
              {
                name: "skips tobedeleted rows and other roles, keeps empty classes",
                check: "(function(){ const r=classLists([{sourcedId:'c1',title:'A'},{sourcedId:'c2',title:'B'}],[{sourcedId:'u1',givenName:'Ana',familyName:'Silva'},{sourcedId:'u2',givenName:'Ben',familyName:'Cole'}],[{classSourcedId:'c1',userSourcedId:'u1',role:'student',status:'tobedeleted'},{classSourcedId:'c1',userSourcedId:'u2',role:'proctor'},{classSourcedId:'c1',userSourcedId:'u2',role:'student',status:'active'}]); return r.c1.students.join('|')==='Cole, Ben' && r.c1.teachers.length===0 && r.c2.students.length===0 && r.c2.title==='B'; })()",
              },
              {
                name: "throws for unknown references",
                check: "(function(){ let a=false,b=false; try { classLists([{sourcedId:'c1',title:'A'}],[],[{classSourcedId:'c1',userSourcedId:'ghost',role:'student'}]); } catch(e){ a=true; } try { classLists([],[{sourcedId:'u1',givenName:'A',familyName:'B'}],[{classSourcedId:'nope',userSourcedId:'u1',role:'student'}]); } catch(e){ b=true; } return a && b; })()",
              },
            ],
            hints: [
              "Index users by sourcedId in an object before looping over enrollments.",
              "Skip tobedeleted rows before looking anything up.",
              "Sort each list at the end, after all names are added.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A district sends a bulk OneRoster CSV exchange in which some enrollment rows have status \"tobedeleted\" to remove pupils who left.",
              prompt: "What is the problem?",
              options: [
                "Nothing; tobedeleted rows are the documented way to remove pupils in a bulk exchange",
                "Status belongs to delta exchanges; in bulk, leavers are simply left out",
                "tobedeleted is not a OneRoster value",
                "Bulk exchanges cannot contain enrollments; those come in a separate roster feed",
              ],
              answer: 1,
              feedback: [
                "In bulk mode the status column stays in the header, but its values are left blank.",
                "Correct: bulk mode replaces everything, so absent rows are removed; status values are left blank.",
                "tobedeleted is valid, but only in delta mode.",
                "Bulk exchanges include enrollments.csv; there is no separate feed for them.",
              ],
              explain: "Bulk replaces the whole data set; delta uses status to mark changes.",
            },
          ],
          takeaways: [
            "OneRoster 1.2 defines Rostering, Gradebook and Resource services, each as CSV or REST; REST uses OAuth 2.0 client credentials.",
            "Entities are linked by sourcedIds; enrollments connect users to classes with a role.",
            "CSV exchanges need manifest.csv; status values are filled in delta mode and left blank in bulk.",
            "Caliper describes activity as JSON-LD events in profiles, sent through the Sensor API.",
          ],
          resources: [
            {
              title: "OneRoster 1.2 CSV binding (1EdTech)",
              url: "https://standards.1edtech.org/oneroster/specifications/standards/v1p2/csv",
              note: "Column definitions for every OneRoster CSV file",
            },
            {
              title: "Caliper Analytics (1EdTech)",
              url: "https://www.1edtech.org/standards/caliper",
              note: "Caliper overview and profiles",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "What is the difference between a QTI assessment item and an assessment test?",
            options: [
              "Items use the older QTI 2 format, and tests use the QTI 3 format that replaced it",
              "An item is used for practice and a test is used for graded exams",
              "An item is one question and its scoring; a test groups items and adds test rules",
              "There is no structural difference; test is the QTI 3 name for an item",
            ],
            answer: 2,
            feedback: [
              "Both items and tests exist in QTI 2 and QTI 3.",
              "Purpose does not define the structure: a practice quiz and an exam can both be tests.",
              "Correct: a test groups items into sections with ordering, selection and test-level rules.",
              "They are distinct structures in every QTI version.",
            ],
            explain: "Items hold a single question and its processing; tests organise items and add test-level rules.",
          },
          {
            type: "fill",
            prompt: "The QTI response processing template that awards a score of 1 for an exactly correct response is called ____.",
            accept: ["match_correct", "match correct"],
            explain: "match_correct compares the response with the correct response and sets SCORE to 1 or 0.",
          },
          {
            type: "multi",
            prompt: "Which of these can a Common Cartridge contain? Select all that apply.",
            options: [
              "Discussion topic prompts",
              "Learners' discussion replies",
              "LTI links",
              "Learners' grades",
            ],
            answers: [0, 2],
            feedback: [
              "Yes: the cartridge can create the discussion topic and its prompt.",
              "No: replies are learner records, which a cartridge does not carry.",
              "Yes: cartridges can contain LTI links to external tools.",
              "No: cartridges carry content, never learner records.",
            ],
            explain: "Cartridges carry content, links and assessments, not learner data.",
          },
          {
            type: "scenario",
            scenario: "A school's maths tool needs pupils' names and class membership. The SIS team proposes sending every OneRoster file, including demographics, \"in case the tool needs it later\".",
            prompt: "What should you recommend?",
            options: [
              "Send every file, because OneRoster data is already standardised and safe to share",
              "Send nothing and have teachers type class lists, to avoid sharing any data",
              "Send demographics only",
              "Send only the rostering files class membership needs, without demographics",
            ],
            answer: 3,
            feedback: [
              "Being standard does not make sharing unnecessary personal data acceptable.",
              "That loses the benefit of the standard, adds errors and still shares names with the tool.",
              "Demographics are exactly what the tool does not need.",
              "Correct: data minimisation means sharing only the files and columns the purpose requires.",
            ],
            explain: "Send the required rostering files, and leave out optional demographics and any other data the tool doesn't need.",
          },
          {
            type: "single",
            prompt: "What format do Caliper Analytics events use?",
            options: ["JSON-LD", "XML in imsmanifest.xml", "SCORM CMI strings", "CSV"],
            answer: 0,
            feedback: [
              "Correct: Caliper events are JSON-LD.",
              "Manifests belong to packaging standards.",
              "CMI elements are SCORM's data model.",
              "CSV is a OneRoster binding.",
            ],
            explain: "Caliper serialises events and entities as JSON-LD and sends them through the Sensor API.",
          },
          {
            type: "short",
            prompt: "A vendor says: \"Our question bank exports to QTI, so there's no lock-in.\" What would you check before accepting this?",
            modelAnswer: "I would ask which QTI version is exported and whether our target system imports that version. I would request a sample export and import it into a second system, checking for custom interactions, custom response processing, scripts and media linked to the vendor's servers rather than included in the package. Only items that survive that test are really portable.",
            keyPoints: [
              "Check the QTI version against the receiving system",
              "Test a real export in a second system",
              "Look for custom interactions, custom processing and scripts",
              "Check that media is inside the package, not on vendor servers",
            ],
          },
        ],
      },
    },
    {
      id: "choosing-and-testing-integrations",
      title: "Choosing and testing integrations",
      summary: "Conformance and certification, open test tools, handling version mismatches, procurement requirements and a standards decision matrix, followed by a course review.",
      lessons: [
        {
          id: "conformance-and-test-tools",
          title: "Conformance, certification and testing with open tools",
          objectives: [
            "Distinguish a conformance claim from independent certification",
            "Choose suitable open test tools and reference implementations for each standard",
            "Plan which content version to deliver to platforms with different capabilities",
          ],
          body: `Every product in a procurement says it supports the standards. Your job is to find out which parts, at which versions, and how well. Three kinds of evidence help, and they are not equally strong.

## Claims, conformance and certification

- A **claim** is what the vendor says: "LTI 1.3 compliant". It is a starting point.
- **Conformance** means the product meets the specification's requirements. Specifications define what conformance means, often with test suites.
- **Certification** is conformance checked by someone else, usually the standards body, and recorded publicly. 1EdTech runs certification programmes for its standards and lists certified products, with the standards and versions they were certified for, in its **Product Directory**. QTI 3 certification, for example, distinguishes Basic and Advanced levels and application types such as authoring, import, export and delivery.

Certification is strong evidence, but it is a snapshot of one version of a product. It does not prove that the configuration your institution will use works with your other systems. You still need to test.

## Test tools you can use

| Standard | Tools | Notes |
|---|---|---|
| SCORM | ADL's SCORM 2004 4th Edition test suite source on GitHub; the open-source scorm-again runtime library; Moodle | The ADL suite was last updated in 2015 and needs legacy software, so it is mainly a reference. scorm-again (MIT licence) implements the 1.2 and 2004 runtime APIs in the browser, which is useful for building your own test harness. Moodle's documentation says it supports SCORM 1.2 but not SCORM 2004 |
| xAPI | ADL's open-source LRS and its LRS conformance test suite | The test suite checks an LRS against the specification's requirements |
| cmi5 | ADL's CATAPULT project | Includes a cmi5 player and a cmi5 test suite |
| LTI 1.3 | 1EdTech's LTI reference implementation; saLTIre | The reference implementation offers a test platform and tool (some features for members only). saLTIre can also send deliberately invalid messages to test error handling |
| QTI 3 | Open-source players such as amp-up.io's QTI 3 item player | Useful for checking how items render; not an official 1EdTech reference implementation |

:::warning Test the failures, not just the happy path
A common mistake is testing only the "happy path". The most useful tests send invalid input: an LTI token with an unknown key ID, a SCORM call before initialisation, a cmi5 Passed below the mastery score, a OneRoster delta with a deleted pupil. Interoperability failures in production are almost always edge cases that nobody tried.
:::

## Version mismatches

Version mismatches are normal. A content library may be published in several formats while the institution runs platforms with different capabilities. The usual strategies are:

1. **Publish several versions** from the authoring tool (for example SCORM 2004 4th Edition, SCORM 1.2 and cmi5) and deliver the best one each platform supports.
2. **Choose by preference, not by default.** Decide the order of preference once (perhaps cmi5, then SCORM 2004 4th, then 3rd, then 1.2) and apply it consistently.
3. **Know what you lose.** Falling back from SCORM 2004 to 1.2 loses separate completion and success, scaled scores and most of the suspend data space. Record that in the integration plan.
4. **Flag the gaps.** If no common version exists, that is a procurement or upgrade decision, not something to hide with a custom workaround.

:::example Worked example: a delivery plan
A compliance course is published as cmi5, SCORM 2004 4th Edition and SCORM 1.2. Three platforms are in scope: the main LMS supports SCORM 1.2 and SCORM 2004 4th Edition, a partner's LMS supports only SCORM 1.2, and a new talent platform supports cmi5 and SCORM 2004 3rd Edition. With the preference order cmi5, 2004 4th, 2004 3rd, 1.2:

- Main LMS: SCORM 2004 4th Edition
- Partner LMS: SCORM 1.2 (losing separate success status; the plan should say so)
- Talent platform: cmi5

If the course had not been exported as 1.2, the partner LMS would be a gap to escalate.
:::

## Build a test pack

Build a small, repeatable **interoperability test pack**: a synthetic SCORM package that exercises status, score and suspend data; a cmi5 AU; an LTI test tool registration; a short QTI bank with each interaction type you use; and a OneRoster delta file with adds, moves and removals. Run it on every new product and every major upgrade. The pack turns "does it support the standard?" into evidence.`,
          keyTerms: [
            {
              term: "Conformance",
              definition: "Meeting the requirements a specification states, often demonstrated with a test suite.",
            },
            {
              term: "Certification",
              definition: "Independent verification of conformance by a standards body, recorded publicly for a product version.",
            },
            {
              term: "Reference implementation",
              definition: "Software published to show how a specification should behave, used as a partner for testing.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Plan which version each platform receives",
            prompt: `Write \`planVersions(exports, platforms, preference)\`.

- \`exports\` lists the formats the content is published in, for example \`["cmi5", "scorm-2004-4th", "scorm-1.2"]\`.
- \`platforms\` maps a platform name to the formats it supports.
- \`preference\` lists formats from most to least preferred.

Return an object with the same platform names (in the same key order) whose value is the most preferred format that is both exported and supported, or \`"GAP"\` if there is none. Formats not in \`preference\` are never chosen.`,
            starter: `function planVersions(exports, platforms, preference) {
  const plan = {};
  Object.keys(platforms).forEach(function (name) { plan[name] = exports[0]; });
  return plan;
}`,
            solution: `function planVersions(exports, platforms, preference) {
  const plan = {};
  Object.keys(platforms).forEach(function (name) {
    const supported = platforms[name];
    const choice = preference.find(function (f) {
      return exports.indexOf(f) !== -1 && supported.indexOf(f) !== -1;
    });
    plan[name] = choice === undefined ? "GAP" : choice;
  });
  return plan;
}`,
            tests: [
              {
                name: "chooses the preferred common format for each platform",
                check: "(function(){ const p=planVersions(['cmi5','scorm-2004-4th','scorm-1.2'],{main:['scorm-1.2','scorm-2004-4th'],partner:['scorm-1.2'],talent:['cmi5','scorm-2004-3rd']},['cmi5','scorm-2004-4th','scorm-2004-3rd','scorm-1.2']); return p.main==='scorm-2004-4th' && p.partner==='scorm-1.2' && p.talent==='cmi5'; })()",
              },
              {
                name: "reports a gap when nothing matches",
                check: "(function(){ const p=planVersions(['scorm-2004-4th'],{old:['scorm-1.2']},['scorm-2004-4th','scorm-1.2']); return p.old==='GAP'; })()",
              },
              {
                name: "never chooses formats outside the preference list and keeps key order",
                check: "(function(){ const p=planVersions(['aicc','scorm-1.2'],{b:['aicc'],a:['aicc','scorm-1.2']},['scorm-1.2']); return p.b==='GAP' && p.a==='scorm-1.2' && Object.keys(p).join(',')==='b,a'; })()",
              },
            ],
            hints: [
              "Loop over Object.keys(platforms) so the result keeps the same key order.",
              "Use preference.find to get the first format that is in both exports and the platform's list.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which evidence is strongest that a tool's grade passback will work in your LMS?",
              options: [
                "A screenshot of the tool's settings page",
                "A test in your own LMS sandbox with your configuration, backed by certification for Assignment and Grade Services",
                "The vendor's datasheet saying \"LTI compliant\"",
                "Certification for LTI 1.3 core launch only",
              ],
              answer: 1,
              feedback: [
                "A screenshot shows configuration, not behaviour.",
                "Correct: certification for the specific service plus your own test is the strongest combination.",
                "A claim without version, service or evidence is weak.",
                "Core launch certification says nothing about the grade service.",
              ],
              explain: "Combine certification for the exact service with a test in your own environment.",
            },
          ],
          takeaways: [
            "Claims, conformance and certification are increasingly strong evidence; your own tests are still essential.",
            "Use open tools (ADL's LRS test suite and CATAPULT, 1EdTech's reference implementation, saLTIre, scorm-again) and test invalid input as well as valid.",
            "Handle version mismatches with a preference order, record what each fallback loses, and escalate real gaps.",
          ],
          resources: [
            {
              title: "1EdTech Product Directory",
              url: "https://site.imsglobal.org/certifications",
              note: "Search certified products by standard, version and service",
            },
            {
              title: "LRS conformance test suite (ADL GitHub)",
              url: "https://github.com/adlnet/lrs-conformance-test-suite",
              note: "Tests an LRS against the xAPI requirements",
            },
            {
              title: "CATAPULT (ADL GitHub)",
              url: "https://github.com/adlnet/CATAPULT",
              note: "cmi5 player and test suite",
            },
            {
              title: "scorm-again (GitHub)",
              url: "https://github.com/jcputney/scorm-again",
              note: "Open-source JavaScript implementation of the SCORM 1.2 and 2004 runtime APIs",
            },
            {
              title: "Moodle SCORM FAQ",
              url: "https://docs.moodle.org/en/SCORM_FAQ",
              note: "States which SCORM versions Moodle supports",
            },
          ],
        },
        {
          id: "procurement-and-decision-matrix",
          title: "Interoperability requirements and a standards decision matrix",
          objectives: [
            "Write testable interoperability requirements for procurement",
            "Build a weighted decision matrix with must-have criteria",
            "Evaluate options consistently and document the reasoning",
          ],
          body: `Interoperability is cheapest to secure before a contract is signed. Once a platform is in use, every missing export, unsupported version or extra integration fee becomes a negotiation from a weak position. This lesson turns the course into two procurement tools: a requirements checklist and a weighted decision matrix.

## An interoperability requirements checklist

Write each requirement so that it can be tested, using MUST for essentials and SHOULD for preferences, as specifications do:

**Content and packaging**
- The platform MUST import and track SCORM 2004 4th Edition packages, recording completion_status and success_status separately.
- The platform SHOULD launch cmi5 courses and expose an xAPI endpoint.
- The platform MUST import Common Cartridge 1.3, including QTI assessments and LTI links.

**Tools**
- The platform MUST support LTI 1.3 with Deep Linking 2.0, Assignment and Grade Services 2.0 and Names and Role Provisioning Services 2.0, with 1EdTech certification for each.
- The platform MUST let administrators register tools with separate deployments per department, and MUST support key rotation through a published JWKS.

**Data**
- The platform MUST accept OneRoster 1.2 rostering (CSV or REST) from our SIS, including delta exchanges.
- The supplier MUST provide a complete export of course content and learner records in documented, standard formats at no extra charge, during the contract and at exit.
- The platform SHOULD emit learning activity as xAPI statements or Caliper events to an LRS or event store we control.

**Security, privacy and accessibility**
- Integrations MUST use current, supported versions (no LTI 1.1 or OAuth 1.0a for new integrations).
- Each integration MUST be configurable to share only the data it needs.
- Assessment delivery SHOULD support QTI 3 accessibility features and meet the institution's accessibility standard.

**Evidence**
- The supplier MUST name versions, roles (import, export, launch, delivery) and certifications for every standard listed, and MUST pass our interoperability test pack in a sandbox before contract award.

## A weighted decision matrix

A decision matrix makes comparison explicit. Each **criterion** has a **weight** (how much it matters) and each option gets a **score** (say 0 to 5) on each criterion. Some criteria are **must-haves**: an option that scores below a minimum on any of them is out, however well it scores elsewhere.

:::example Worked example: choosing an assessment platform
Criteria and weights: QTI 3 import and export (weight 3, must-have with minimum 3), LTI Advantage certification (weight 3, must-have with minimum 3), accessibility support (weight 2), roster sync with OneRoster (weight 2), and cost (weight 1).

| Option | QTI | LTI | Access. | Roster | Cost | Weighted total | Eligible? |
|---|---|---|---|---|---|---|---|
| Option A | 4 | 5 | 3 | 4 | 2 | 4×3 + 5×3 + 3×2 + 4×2 + 2×1 = 43 | Yes |
| Option B | 5 | 2 | 5 | 5 | 5 | 5×3 + 2×3 + 5×2 + 5×2 + 5×1 = 46 | No: LTI below minimum |
| Option C | 3 | 4 | 4 | 3 | 4 | 3×3 + 4×3 + 4×2 + 3×2 + 4×1 = 39 | Yes |

Option B has the highest total but fails a must-have, so the ranking is A, then C, with B excluded. Without the must-have rule, the matrix would have recommended a product that cannot send grades back.
:::

:::warning Common mistake
Weighting everything equally, or adjusting weights after seeing the scores, defeats the purpose. Agree criteria, weights and minimums with stakeholders *before* scoring, write down the evidence for each score (certification entry, test result, demo), and keep the sheet with the decision record.
:::

## Fairness and transparency

A matrix is a decision aid, not an oracle. Scores for things like "ease of use" are judgements, so have two people score independently and discuss differences. Include the people affected: teachers for authoring and gradebook criteria, IT for security, the data protection officer for data sharing, and learners or their representatives for accessibility.

## Real-world application

The capstone asks you to write an integration plan for a fictional college with exactly these elements: the arrows in its system diagram, the standard and version for each, the test plan, and a decision matrix comparing options. The exercise below is the scoring engine for that matrix.`,
          keyTerms: [
            {
              term: "Decision matrix",
              definition: "A table that scores options against weighted criteria to support a transparent choice.",
            },
            {
              term: "Must-have criterion",
              definition: "A criterion with a minimum score that any eligible option must reach, regardless of its total.",
            },
            {
              term: "Exit plan",
              definition: "The agreed way to retrieve content and data in standard formats when a contract ends.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Score a standards decision matrix",
            prompt: `Write \`rankOptions(criteria, options)\`.

- \`criteria\` is an array of \`{ id, weight, minimum }\`; \`minimum\` is present only for must-have criteria.
- \`options\` is an array of \`{ name, scores }\`, where \`scores\` maps criterion id to a number. A missing score counts as 0.

Return an array of \`{ name, total, eligible, failed }\`:
- \`total\` is the sum of weight × score.
- \`failed\` lists, in criteria order, the ids of must-have criteria where the score is below the minimum; \`eligible\` is true when \`failed\` is empty.
- Sort eligible options first, then by total (highest first), then by name alphabetically.`,
            starter: `function rankOptions(criteria, options) {
  return options.map(function (o) {
    return { name: o.name, total: 0, eligible: true, failed: [] };
  });
}`,
            solution: `function rankOptions(criteria, options) {
  const rows = options.map(function (o) {
    let total = 0;
    const failed = [];
    criteria.forEach(function (c) {
      const score = typeof o.scores[c.id] === "number" ? o.scores[c.id] : 0;
      total += c.weight * score;
      if (c.minimum !== undefined && score < c.minimum) failed.push(c.id);
    });
    return { name: o.name, total: total, eligible: failed.length === 0, failed: failed };
  });
  rows.sort(function (a, b) {
    if (a.eligible !== b.eligible) return a.eligible ? -1 : 1;
    if (a.total !== b.total) return b.total - a.total;
    return a.name < b.name ? -1 : a.name > b.name ? 1 : 0;
  });
  return rows;
}`,
            tests: [
              {
                name: "reproduces the worked example",
                check: "(function(){ const c=[{id:'qti',weight:3,minimum:3},{id:'lti',weight:3,minimum:3},{id:'a11y',weight:2},{id:'roster',weight:2},{id:'cost',weight:1}]; const o=[{name:'Option A',scores:{qti:4,lti:5,a11y:3,roster:4,cost:2}},{name:'Option B',scores:{qti:5,lti:2,a11y:5,roster:5,cost:5}},{name:'Option C',scores:{qti:3,lti:4,a11y:4,roster:3,cost:4}}]; const r=rankOptions(c,o); return r.map(function(x){return x.name;}).join('|')==='Option A|Option C|Option B' && r[0].total===43 && r[2].total===46 && r[2].eligible===false && r[2].failed.join(',')==='lti'; })()",
              },
              {
                name: "treats missing scores as zero and reports failures in criteria order",
                check: "(function(){ const r=rankOptions([{id:'x',weight:2,minimum:1},{id:'y',weight:1,minimum:4}],[{name:'Solo',scores:{y:2}}]); return r[0].total===2 && r[0].eligible===false && r[0].failed.join(',')==='x,y'; })()",
              },
              {
                name: "breaks ties by name",
                check: "(function(){ const r=rankOptions([{id:'k',weight:1}],[{name:'Zeta',scores:{k:3}},{name:'Alpha',scores:{k:3}},{name:'Mid',scores:{k:4}}]); return r.map(function(x){return x.name;}).join(',')==='Mid,Alpha,Zeta' && r.every(function(x){return x.eligible;}); })()",
              },
            ],
            hints: [
              "Compute total and failed for each option first, then sort the resulting rows.",
              "A comparator can compare eligibility, then totals, then names, returning as soon as one differs.",
              "Use typeof score === \"number\" so that a missing score becomes 0.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A team scores three LMS options and then, seeing that their favourite came second, raises the weight of the one criterion where it excels.",
              prompt: "What is the problem, and what should they do?",
              options: [
                "Nothing; weights should be adjusted until the matrix agrees with the team",
                "They should drop the matrix, since any numbers can be bent, and decide by discussion",
                "Weights changed after scoring bias the result; agree them before scoring",
                "They should reset every criterion to the same weight so that no single one dominates",
              ],
              answer: 2,
              feedback: [
                "That turns the matrix into a justification for a decision already made.",
                "Discussion is valuable, but an explicit matrix with weights agreed up front makes reasoning transparent.",
                "Correct: agreeing weights and minimums up front is what makes the matrix fair and defensible.",
                "Equal weights ignore real differences in importance, and resetting them after scoring is still changing weights after the fact.",
              ],
              explain: "Agree criteria, weights and minimums before scoring, and keep the evidence.",
            },
          ],
          takeaways: [
            "Write interoperability requirements with standard, version, role, certification and test evidence, using MUST and SHOULD.",
            "Always require complete data export in standard formats, during the contract and at exit.",
            "A weighted matrix with must-have minimums, agreed before scoring, makes standards decisions transparent.",
          ],
        },
        {
          id: "course-summary-and-revision",
          title: "Course summary and revision",
          objectives: [
            "Recall the purpose and key mechanisms of each standard covered in the course",
            "Check your readiness for the final assessment and capstone with a revision checklist",
            "Choose a next course that builds on your interoperability skills",
          ],
          body: `This lesson pulls the course together. Use the recap to refresh each module, the checklist to find gaps, and the self-test prompts to practise explaining ideas in your own words before the final assessment and the capstone.

## Module recap

**1. Why interoperability matters.** Standards address vendor lock-in, content reuse, tool integration and data portability, turning *m* × *n* custom integrations into *m* + *n* implementations. ADL created SCORM and xAPI; 1EdTech publishes LTI, QTI, Common Cartridge, OneRoster and Caliper; cmi5 is maintained in the AICC repository. Compatibility depends on layers, exact versions, roles and profiles.

**2. SCORM packaging and the 1.2 runtime.** A package is a zip with \`imsmanifest.xml\` at its root. Organizations describe structure, resources describe files, and \`identifierref\` links them. SCOs call the runtime API; assets do not. Content finds the API by searching parent windows and then the opener, which requires a shared origin. SCORM 1.2 uses \`LMSInitialize\`, \`LMSGetValue\`, \`LMSSetValue\`, \`LMSCommit\` and \`LMSFinish\`, string results, and a single \`cmi.core.lesson_status\`.

**3. SCORM 2004.** The \`API_1484_11\` object has \`Initialize\`, \`GetValue\`, \`SetValue\`, \`Commit\` and \`Terminate\`, with distinct error codes for each state misuse (such as 122, 132 and 113) and data model errors (401 to 408). Completion and success are separate; \`cmi.score.scaled\` runs from -1 to 1. A 1.2 to 2004 status mapping is a documented design decision. Sequencing rules live in the manifest, and suspend data limits differ by version (4096, 4000 and 64000 characters).

**4. xAPI and cmi5.** xAPI records statements (actor, verb, object) over HTTP to an LRS, independent of the browser frame. cmi5 adds a course structure, assignable units, a launch with \`endpoint\`, \`fetch\`, \`actor\`, \`registration\` and \`activityId\`, a one-time token, nine defined verbs and rules for sessions, registrations and mastery.

**5. LTI 1.3 and LTI Advantage.** Platforms launch tools through a third-party-initiated OIDC login. The tool verifies the id_token signature with the platform's JWKS, then validates \`iss\`, \`aud\`, \`exp\`, \`nonce\`, the message type, version 1.3.0, deployment and resource link, and checks state. Deep Linking, Assignment and Grade Services and Names and Role Provisioning Services add content selection, grades and rosters.

**6. QTI, Common Cartridge, OneRoster and Caliper.** QTI exchanges items and tests; QTI 3 renamed elements and added accessibility. Standard interactions and templates transfer well; custom logic and external media do not. Common Cartridge moves course content (never learner data). OneRoster exchanges rosters, gradebook and resource data by CSV or REST, keyed by sourcedIds. Caliper describes activity as JSON-LD events.

**7. Choosing and testing.** Certification is stronger than claims, but your own tests, including invalid inputs, are essential. Handle version mismatches with an explicit preference order. Procure with testable MUST and SHOULD requirements and a weighted decision matrix with must-have minimums.

## Revision checklist

- I can explain the difference between an organization and a resource, and between a SCO and an asset.
- I can describe the API discovery algorithm and why cross-origin hosting breaks it.
- I can list the SCORM 2004 state errors for get, set, commit and terminate.
- I can map any SCORM 1.2 lesson_status to 2004 values and justify the mapping.
- I can name the five cmi5 launch parameters and explain the one-time fetch URL.
- I can say which cmi5 verbs the AU sends and which the LMS sends.
- I can sequence the LTI 1.3 launch and list the required launch claims.
- I can explain why signature verification must come before claim validation.
- I can say what an AGS score needs and where it is posted.
- I can name risks that stop QTI items transferring.
- I can say what does and does not travel in a Common Cartridge.
- I can explain OneRoster bulk versus delta exchanges.
- I can write a testable interoperability requirement and score a decision matrix.

## Self-test prompts

Answer these aloud or in writing without looking back, then check against the lessons:

1. A SCORM course plays but never records progress. List three things you would check, in order.
2. Explain to a teacher why a learner can be "completed" and "failed" at the same time in SCORM 2004.
3. Why does cmi5 need a fetch URL, when the LMS could simply put a password in the launch URL?
4. A colleague's LTI tool checks the claims but not the signature. Describe an attack.
5. Your LMS supports SCORM 1.2 only, and a supplier's course is SCORM 2004 4th Edition. What are your options?
6. Draft one MUST requirement about data export at contract exit.

## Where to go next

- [Learning Event Data Models](#/course/learning-event-data-models) goes deeper into xAPI statements, Caliper events and designing activity data.
- [Gradebook Workflow Design](#/course/gradebook-workflow-design) looks at what happens to grades after they arrive through AGS or OneRoster.
- [Privacy Aware Learning Analytics](#/course/privacy-aware-learning-analytics) covers the governance of the data your integrations move.
- [Build an Educational Tool Pilot](#/course/build-an-educational-tool-pilot) lets you put an integrated tool in front of real users.
- [Cybersecurity Fundamentals](#/course/cybersecurity-fundamentals) strengthens the security thinking behind LTI keys, tokens and scopes.`,
          keyTerms: [
            {
              term: "Revision checklist",
              definition: "A list of can-do statements used to find gaps before an assessment.",
            },
            {
              term: "Self-test",
              definition: "Answering questions from memory before checking, which strengthens recall more than rereading.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Map the standards for an institution you know",
            prompt: "Think of a school, college or organisation you know (or invent one). Draw or list its learning systems, then label each arrow between them with the standard you would use and the version. Which arrow is most at risk, and what would you test first?",
            guidance: `A strong answer:

- names at least four systems (for example SIS, LMS, an external tool, an assessment engine, an LRS) and the arrows between them
- labels each arrow with a standard **and** a version, such as OneRoster 1.2 CSV, LTI 1.3 with AGS, SCORM 2004 4th Edition or QTI 3
- identifies the riskiest arrow with a reason (an old version, an uncertified product, custom content, a version mismatch)
- proposes a concrete first test, including at least one invalid or edge-case input
- notes any personal data that crosses each arrow and how it would be minimised`,
          },
          check: [
            {
              type: "multi",
              prompt: "Which pairs of standard and purpose are correct? Select all that apply.",
              options: [
                "Common Cartridge: moving learners' grades between platforms",
                "LTI Advantage AGS: posting scores from a tool to the platform's gradebook",
                "OneRoster: exchanging rosters between a SIS and learning platforms",
                "QTI: launching an external tool with the learner's identity and role",
              ],
              answers: [1, 2],
              feedback: [
                "Incorrect: cartridges carry content, never learner data.",
                "Correct: Assignment and Grade Services posts scores to line items in the gradebook.",
                "Correct: OneRoster moves rosters, and in 1.2 gradebook and resource data too.",
                "Incorrect: launching tools with identity and role is LTI; QTI moves assessment items and tests.",
              ],
              explain: "Common Cartridge moves course content, QTI moves assessments and LTI launches tools; grades move through AGS, OneRoster Gradebook or a governed migration.",
            },
          ],
          takeaways: [
            "Each standard moves one kind of thing between particular systems; combine them, one per arrow.",
            "Accuracy at the level of versions, element names and claims is what makes integrations work.",
            "Test with invalid inputs, procure with testable requirements, and keep learner data minimal.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "What does 1EdTech certification add beyond a vendor's conformance claim?",
            options: [
              "Permission to implement the standard, which uncertified vendors lack",
              "Automatic support for every future version",
              "Proof that the product works with the other certified products you already run",
              "Independent, public testing of one product version against the specification",
            ],
            answer: 3,
            feedback: [
              "Standards can be implemented without certification.",
              "Certification applies to the version tested.",
              "Certification is strong evidence, but your configuration and other products can still differ, so you still test.",
              "Correct: certification is independent, version-specific evidence, recorded publicly.",
            ],
            explain: "Certification is independent, version-specific evidence of conformance.",
          },
          {
            type: "scenario",
            scenario: "A course is exported as SCORM 2004 4th Edition and SCORM 1.2. A partner organisation's LMS supports only SCORM 1.2.",
            prompt: "What should the integration plan say?",
            options: [
              "Deliver the 1.2 export and record what is lost, such as separate success status",
              "Deliver the 2004 package, since many 1.2 LMSs fall back to the 1.2 API",
              "Refuse to deliver until the partner upgrades its LMS to SCORM 2004",
              "Convert the course to a Common Cartridge so the partner's LMS can track it",
            ],
            answer: 0,
            feedback: [
              "Correct: choose the best common version and document the loss: separate success status, scaled scores and large suspend data.",
              "A 1.2-only LMS cannot provide the 2004 API, and 2004 content does not look for the 1.2 one.",
              "A documented fallback exists, so refusing delays the partner for no gain.",
              "A cartridge does not provide SCORM-style runtime tracking.",
            ],
            explain: "Use the preferred common version and record what the fallback loses.",
          },
          {
            type: "multi",
            prompt: "Which are well-formed, testable interoperability requirements? Select all that apply.",
            options: [
              "The tool MUST hold 1EdTech certification for LTI 1.3 and Assignment and Grade Services 2.0",
              "The platform MUST import SCORM 2004 4th Edition packages and record completion_status and success_status separately",
              "The supplier MUST provide a complete export of content and learner records in documented standard formats at contract exit, at no extra charge",
              "The platform must be modern and support standards",
              "The LMS MUST support all relevant current and future 1EdTech standards at no extra cost",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes: names the versions and the evidence.",
              "Yes: standard, version and observable behaviour.",
              "Yes: specific scope, format and terms.",
              "No: \"modern\" and \"standards\" cannot be tested.",
              "No: \"relevant\" and \"future\" standards cannot be listed or tested at award, so nobody can check compliance.",
            ],
            explain: "Testable requirements name the standard, version, role and evidence.",
          },
          {
            type: "fill",
            prompt: "In a decision matrix, an option that scores below the minimum on a ____ criterion is excluded, whatever its total.",
            accept: ["must-have", "must have", "mandatory"],
            explain: "Must-have criteria act as gates before totals are compared.",
          },
          {
            type: "order",
            prompt: "Put these procurement steps in a sensible order.",
            items: [
              "Draw the integration arrows and name the standard and version for each",
              "Agree criteria, weights and must-have minimums with stakeholders",
              "Collect evidence: certification entries and sandbox test results",
              "Score the options and rank them with the decision matrix",
              "Record the decision and the evidence behind each score",
            ],
            explain: "Define needs, agree the scoring rules, gather evidence, score, then document.",
          },
          {
            type: "single",
            prompt: "Which tool lets you test an LTI 1.3 tool's error handling by sending deliberately invalid messages?",
            options: ["scorm-again", "saLTIre", "The LRS conformance test suite", "CATAPULT"],
            answer: 1,
            feedback: [
              "scorm-again implements the SCORM runtime API.",
              "Correct: saLTIre can act as a test platform and send invalid messages.",
              "The LRS test suite tests xAPI LRSs.",
              "CATAPULT is for cmi5.",
            ],
            explain: "saLTIre is an LTI testing system that includes invalid-message testing.",
          },
        ],
      },
    },
  ],
  project: {
    title: "Interoperability plan and prototype for Northfield Community College",
    brief: `**Northfield Community College** (fictional) is replacing its ageing LMS. It has around 400 SCORM 1.2 and SCORM 2004 compliance and skills packages, a question bank in a vendor's assessment system, a dozen external tools launched with LTI 1.1 links (three representative ones are listed below), and a student information system that exports class lists as spreadsheets. The college wants new procurement to avoid lock-in, and its digital learning team has asked you for two things: a **working prototype** of the key integration mechanisms, so its developers can test candidate platforms, and a **written integration plan** that the procurement panel can use.

Build the prototype in JavaScript as plain functions with automated tests (any test runner, or simple assertion functions). Use synthetic data only: learners such as \`learner-0042\`, fictional staff and fictional courses. Do not use real learner data, real credentials or real keys.

| LTI 1.1 tool (fictional) | What the college uses it for |
|---|---|
| Quillcheck | Essay feedback that returns a grade to the gradebook |
| MolView Lab | Science simulations launched from course pages |
| Shelfmark | Reading lists, with no grades |

**Deliverables**

1. A **SCORM 2004 runtime API mock** (\`API_1484_11\` shape) that enforces the session state machine and data model rules, with tests.
2. A **SCORM 1.2 to 2004 status mapper** with a documented mapping table, raw-to-scaled conversion and tests.
3. An **LTI 1.3 launch-claims validator** that checks iss, aud and azp, exp and iat, nonce replay, message type, version, deployment ID, resource link and roles (nonces must be ones the tool issued; a real tool would also check target_link_uri and match the nonce to this login's state), with tests and a written note on the signature and state checks that must come first.
4. An **xAPI completion statement** emitted when a SCO terminates with completion_status completed, built from the runtime's values. The SCORM API cannot read \`session_time\` back, so your mock may expose a snapshot function, outside that API, for the statement builder.
5. An **integration plan** (about 1,500 to 2,500 words) with a system diagram, the standard and version for every arrow, a migration approach for existing content, an interoperability test plan, data minimisation notes, an exit plan, and a **standards decision matrix** comparing at least three fictional platform options.`,
    requirements: [
      "The SCORM 2004 mock returns string results and implements Initialize, GetValue, SetValue, Commit, Terminate and GetLastError, with error codes 103, 104, 112, 113, 122, 123, 132, 133, 142 and 143 for state misuse",
      "The mock enforces data model rules with codes 401, 403, 404, 405, 406 and 407, including completion_status and success_status vocabularies and the ranges of score.scaled and progress_measure",
      "The status mapper converts every SCORM 1.2 lesson_status value to a completion_status and success_status pair according to a written table, returns a null scaled score when min or max is unknown, and rejects unknown statuses",
      "The LTI validator returns a list of failed checks for iss, aud, azp, exp, iat, nonce, message_type, version, deployment_id, resource_link and roles, takes the current time and the store of issued nonces as parameters, and rejects an unissued or replayed nonce",
      "When the mock's Terminate succeeds with completion_status completed, the prototype produces a valid xAPI statement with an account-based actor, the ADL completed verb, an Activity object, result.completion true, result.score.scaled when known and an ISO 8601 duration",
      "Every function has automated tests that include at least one invalid or edge-case input, and all tests pass",
      "The integration plan names a standard, version and role for every integration arrow and includes a weighted decision matrix with must-have minimums agreed before scoring",
      "The integration plan gives a 1.3 migration path for each of the three listed LTI 1.1 tools",
      "All data in code, tests and the plan is synthetic, and no real credentials, keys or tokens appear anywhere",
    ],
    milestones: [
      {
        id: "scorm-runtime-mock",
        title: "SCORM 2004 runtime mock",
        description: "Implement the API_1484_11-shaped mock and its test suite.",
        checks: [
          "A test shows GetValue before Initialize returns \"\" with error 122",
          "A test shows a second Terminate returns \"false\" with error 113",
          "A test shows SetValue(\"cmi.score.scaled\", \"1.5\") fails with 407",
        ],
      },
      {
        id: "status-mapper",
        title: "1.2 to 2004 status mapper",
        description: "Write the mapping table in the plan and implement the mapper with tests.",
        checks: [
          "All six SCORM 1.2 lesson_status values have a documented 2004 mapping and a test",
          "A record with raw but no min or max produces a null scaled score",
          "The browsed decision is explained in writing",
        ],
      },
      {
        id: "lti-validator",
        title: "LTI 1.3 launch-claims validator",
        description: "Implement the validator and document the signature, key selection and state checks around it.",
        checks: [
          "A valid synthetic claims set returns an empty list",
          "Replaying the same nonce returns [\"nonce\"], and so does a nonce the tool never issued",
          "An aud array with two values and no azp is rejected",
          "The plan explains why signature verification with the platform's JWKS must happen before claim validation",
        ],
      },
      {
        id: "xapi-completion",
        title: "xAPI completion statement",
        description: "Connect the runtime mock to a statement builder so that a completed session produces a statement.",
        checks: [
          "A session that ends with completion_status completed and score.scaled 0.85 yields a statement with result.score.scaled 0.85",
          "A session that ends incomplete yields no completion statement",
          "The statement's duration is a valid ISO 8601 duration derived from session time",
        ],
      },
      {
        id: "integration-plan",
        title: "Integration plan and decision matrix",
        description: "Write the plan for the procurement panel, including the decision matrix and test plan.",
        checks: [
          "Every arrow in the system diagram has a standard, version and role",
          "The decision matrix shows weights, minimums, scores, totals and evidence for at least three options",
          "The plan includes an exit plan and data minimisation for roster and grade flows",
          "The plan gives each of the three listed LTI 1.1 tools a 1.3 migration path: re-registration, whether the platform sends the lti1p1 migration claim, and how existing users and grades are linked",
        ],
      },
    ],
    testCases: [
      {
        name: "Runtime state machine",
        steps: "Create the mock. Call GetValue(\"cmi.location\"), then Initialize(\"\") twice, then Terminate(\"\") twice, reading GetLastError() after each call.",
        expected: "Errors in order: 122, 0, 103, 0, 113.",
      },
      {
        name: "Vocabulary and range enforcement",
        steps: "Initialise the mock. Set cmi.completion_status to \"passed\", then cmi.score.scaled to \"0.9\", then cmi.progress_measure to \"1.2\".",
        expected: "The first call fails with 406, the second succeeds, the third fails with 407.",
      },
      {
        name: "Status mapping of a failed attempt",
        steps: "Map { lesson_status: \"failed\", raw: \"54\", min: \"0\", max: \"90\" }.",
        expected: "completion_status completed, success_status failed, scaled 0.6.",
      },
      {
        name: "LTI nonce replay",
        steps: "Put a nonce in the issued store, then validate a correct synthetic claims set carrying it twice with that store.",
        expected: "The first call returns []; the second returns [\"nonce\"].",
      },
      {
        name: "LTI wrong deployment",
        steps: "Validate a claims set whose deployment_id is not in the configured list, with everything else valid.",
        expected: "The result is [\"deployment_id\"].",
      },
      {
        name: "Completion statement from a session",
        steps: "Initialise the mock for learner-0042, set completion_status completed, success_status passed, score.scaled 0.85 and session_time PT12M34S, then Terminate and build the statement.",
        expected: "A statement with the completed verb IRI, actor account name learner-0042, result.completion true, result.score.scaled 0.85 and result.duration PT12M34S.",
      },
    ],
    rubric: [
      {
        criterion: "SCORM runtime mock",
        levels: {
          excellent: "Enforces every state and data model rule listed, returns strings throughout, and the tests cover each error code including edge cases.",
          proficient: "Enforces the state machine and most data model rules, with tests for the main error codes.",
          developing: "Handles a normal session but misses several state or data model errors, or returns booleans instead of strings.",
        },
      },
      {
        criterion: "Status mapping and scaling",
        levels: {
          excellent: "A complete, justified mapping table with tests for every value, careful handling of unknown ranges and clear reasoning about browsed.",
          proficient: "A complete table with tests; scaling works but some edge cases are untested.",
          developing: "Mixes completion and success, or guesses a score range when min and max are unknown.",
        },
      },
      {
        criterion: "LTI launch security",
        levels: {
          excellent: "The validator covers every listed claim with injected time and nonce store, and the plan explains signature verification, key selection by kid, algorithm pinning and state checks precisely.",
          proficient: "The validator covers the required claims and the plan mentions signature and state checks.",
          developing: "Claims are checked without nonce replay protection, or the plan treats decoded claims as trustworthy without signature verification.",
        },
      },
      {
        criterion: "xAPI statement",
        levels: {
          excellent: "Statements are valid, use an account-based actor and correct IRIs, include score only when known, and are emitted only for completed sessions.",
          proficient: "Statements are valid with minor omissions, such as missing activity names.",
          developing: "Statements have the wrong shape, use display text instead of IRIs, or include personal data unnecessarily.",
        },
      },
      {
        criterion: "Integration plan and decision matrix",
        levels: {
          excellent: "Every arrow has a standard, version and role; the matrix has agreed weights, minimums and evidence; the plan includes a test pack, a migration approach with a 1.3 path for each listed LTI 1.1 tool, exit plan and data minimisation.",
          proficient: "Most arrows are specified and the matrix is complete, but evidence or the exit plan is thin.",
          developing: "Standards are named without versions, or the matrix lacks weights, minimums or evidence.",
        },
      },
      {
        criterion: "Testing and data ethics",
        levels: {
          excellent: "Tests include invalid inputs for every component, and all data is clearly synthetic with no credentials or keys anywhere.",
          proficient: "Tests cover main paths and some invalid inputs; data is synthetic.",
          developing: "Tests cover only happy paths, or realistic personal data appears.",
        },
      },
    ],
    estimatedMinutes: 360,
    stretch: [
      "Add sequencing awareness to the mock: accept adl.nav.request values and reject unknown requests.",
      "Implement selectVerificationKey and use a JWT library in a local Node script to verify a token you sign with a throwaway test key pair.",
      "Write a cmi5 session checker for the statements your prototype emits and run it against a recorded synthetic session.",
      "Add a OneRoster delta-file test to the interoperability test pack and describe the expected result in each candidate platform.",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "single",
        prompt: "Why does a shared standard reduce integration work for 7 platforms and 12 tools?",
        options: [
          "Standards remove the need to test integrations",
          "Standards make every product work with every other product automatically",
          "Each system implements it once: 19 implementations instead of 84 connectors",
          "Standards reduce the number of tools an institution needs",
        ],
        answer: 2,
        feedback: [
          "Testing is still essential: versions, roles and configuration differ.",
          "Versions, roles and optional features still matter.",
          "Correct: m + n = 19 versus m × n = 84.",
          "Standards do not change how many tools you use.",
        ],
        explain: "A shared standard turns m × n connectors into m + n implementations.",
      },
      {
        type: "multi",
        prompt: "Which details should an interoperability requirement state? Select all that apply.",
        options: [
          "The role, such as import, export, launch or delivery",
          "The standard and its version",
          "Whether the vendor calls it \"standards-based\"",
          "Required services or profiles",
          "The vendor's market share among similar institutions",
        ],
        answers: [0, 1, 3],
        feedback: [
          "Yes: support for one role does not imply the others.",
          "Yes: versions of a standard are usually not interchangeable.",
          "No: a label in marketing material cannot be tested.",
          "Yes: for example AGS or a QTI conformance level.",
          "No: popularity is not evidence that a product does what you need.",
        ],
        explain: "Standard, version, role and services make a requirement testable.",
      },
      {
        type: "single",
        prompt: "In a SCORM manifest, which attribute value marks a resource that never calls the runtime API?",
        options: [
          "sco",
          "webcontent",
          "organization",
          "asset",
        ],
        answer: 3,
        feedback: [
          "SCOs communicate with the LMS.",
          "webcontent is the resource type attribute value for both SCOs and assets.",
          "organization is an element, not a SCORM type.",
          "Correct: adlcp:scormType=\"asset\" marks a resource that does not use the API.",
        ],
        explain: "The SCORM type attribute is sco or asset; assets do not use the API.",
      },
      {
        type: "scenario",
        scenario: "A SCORM 1.2 course launched in a pop-up window cannot find the API. The content sits in an iframe inside the pop-up, and its discovery code only checks window.parent and then window.opener of the iframe.",
        prompt: "What should the discovery code do?",
        options: [
          "Check the opener of the top window reached by the parent search",
          "Increase the search limit, because the parent chain is deeper than expected",
          "Look for API_1484_11 instead, because pop-ups expose only the 2004 object",
          "Use fetch to call the LMS API, because window references fail across pop-ups",
        ],
        answer: 0,
        feedback: [
          "Correct: the pop-up window, not the iframe, has the opener, so the opener step must start from the top window.",
          "The limit is not the problem; the opener step starts in the wrong place.",
          "A 1.2 course must use API, whatever kind of window it is launched in.",
          "SCORM's runtime is a JavaScript object, not an HTTP API.",
        ],
        explain: "Search parents to the top, then search from that top window's opener.",
      },
      {
        type: "debug",
        prompt: "This SCORM 2004 code fails with error 406 on one line. Click it.",
        language: "javascript",
        code: `api.Initialize("");
api.SetValue("cmi.completion_status", "completed");
api.SetValue("cmi.success_status", "incomplete");
api.SetValue("cmi.score.scaled", "0.4");
api.Terminate("");`,
        answerLine: 3,
        fix: "api.SetValue(\"cmi.success_status\", \"failed\");",
        explain: "success_status accepts passed, failed or unknown; incomplete belongs to completion_status.",
      },
      {
        type: "fill",
        prompt: "In SCORM 2004, calling Initialize(\"\") after Terminate(\"\") fails with error code ____.",
        accept: ["104"],
        explain: "104 is Content Instance Terminated.",
      },
      {
        type: "single",
        prompt: "A SCORM 1.2 record has lesson_status \"passed\" and raw \"18\" with no min or max, from content known not to normalise its scores. What should a careful converter produce for SCORM 2004?",
        options: [
          "completion_status incomplete and success_status unknown, because raw has no range",
          "completion_status completed, success_status passed, and an unknown scaled score",
          "completion_status passed and scaled 0.18, treating the raw score as a percentage",
          "success_status passed and scaled 1",
        ],
        answer: 1,
        feedback: [
          "That contradicts the recorded pass; a missing range affects the score, not the status.",
          "Correct: map the status, and do not guess a range.",
          "passed is not a completion_status value, and 0.18 assumes a 0–100 range that this content does not follow.",
          "Setting 1 invents a perfect score.",
        ],
        explain: "This content does not keep to 0 to 100 and gives no min or max, so the scaled score is unknown.",
      },
      {
        type: "multi",
        prompt: "Which are cmi5 launch parameters? Select all that apply.",
        options: [
          "returnURL",
          "fetch",
          "registration",
          "masteryScore",
        ],
        answers: [1, 2],
        feedback: [
          "No: returnURL is in the LMS.LaunchData state document.",
          "Yes: the one-time URL the AU calls to get its token.",
          "Yes: the registration UUID for this learner and course.",
          "No: masteryScore is in the course structure and LMS.LaunchData, not the launch URL.",
        ],
        explain: "The five launch parameters are endpoint, fetch, actor, registration and activityId.",
      },
      {
        type: "scenario",
        scenario: "In one session, an AU sends Initialized, Passed (scaled 0.9), Failed (scaled 0.4) and Terminated.",
        prompt: "Which cmi5 rule does this break?",
        options: [
          "Passed requires a scaled score of exactly 1",
          "The AU must send Launched itself before it sends Initialized",
          "A session may contain at most one of Passed or Failed",
          "Terminated must be the first statement",
        ],
        answer: 2,
        feedback: [
          "Passed requires a score at or above the mastery score.",
          "The LMS, not the AU, sends Launched.",
          "Correct: a session may hold Passed or Failed but not both, and Failed must never follow Passed.",
          "Initialized is first and Terminated is last.",
        ],
        explain: "cmi5 allows at most one of Passed or Failed per session, and Failed must never follow Passed in a registration.",
      },
      {
        type: "order",
        prompt: "Put a tool's handling of an incoming LTI 1.3 id_token in a safe order.",
        items: [
          "Read the kid from the token header, without trusting anything else in the token yet",
          "Select the platform key by that kid from the JWKS, with the algorithm fixed in configuration",
          "Verify the signature",
          "Validate iss, aud, exp, nonce, message type, version and deployment ID",
          "Start the session using iss plus sub and the signed roles",
        ],
        explain: "You need the kid to choose the key, the key to verify the signature, and a verified signature before any claim means anything; only then trust the identity and roles. The state check is separate: it compares the response with this browser and is done alongside these steps, so it is left out of this sequence.",
      },
      {
        type: "code",
        prompt: "Complete the AGS score endpoint for this line item URL: https://lms.example.edu/api/li/3?type=lab",
        language: "text",
        code: "https://lms.example.edu/api/li/3____?type=lab",
        accept: ["/scores"],
        explain: "Scores are POSTed to the line item URL with /scores added to the path, keeping the query string.",
      },
      {
        type: "single",
        prompt: "Which element name tells you a file is QTI 3 rather than QTI 2.x?",
        options: ["assessmentItem", "imsmanifest", "courseStructure", "qti-assessment-item"],
        answer: 3,
        feedback: [
          "assessmentItem is QTI 2.x naming.",
          "imsmanifest.xml is the package manifest, used by many standards.",
          "courseStructure is the root of a cmi5 course structure.",
          "Correct: QTI 3 uses prefixed, kebab-case names.",
        ],
        explain: "QTI 3 renamed elements to qti- prefixed kebab-case.",
      },
      {
        type: "multi",
        prompt: "Which statements about OneRoster 1.2 are true? Select all that apply.",
        options: [
          "Rows in a bulk exchange carry a value in the status column",
          "Its services are Rostering, Gradebook and Resource",
          "Its REST binding uses OAuth 2.0 client credentials",
          "Its REST binding signs each request with OAuth 1.0a signatures",
        ],
        answers: [1, 2],
        feedback: [
          "False: the column is still in the header, but its values must be left blank in bulk mode.",
          "True: OneRoster 1.2 defines these three services.",
          "True: OAuth 2.0 client credentials replaced OAuth 1.0a signing.",
          "False: OAuth 1.0a signing was removed in OneRoster 1.2 in favour of OAuth 2.0.",
        ],
        explain: "OneRoster 1.2 has three services, requires manifest.csv, uses OAuth 2.0 for REST and uses status only in delta mode.",
      },
      {
        type: "scenario",
        scenario: "Two assessment platforms are compared. Platform X scores 48 in the weighted matrix but fails the must-have \"QTI 3 export\" minimum. Platform Y scores 41 and passes every minimum.",
        prompt: "Which should the matrix recommend?",
        options: [
          "Platform Y, because X fails a must-have and is excluded",
          "Whichever is cheaper",
          "Platform X, because its higher total outweighs one missed minimum",
          "Neither; the matrix is inconclusive when the rankings disagree",
        ],
        answer: 0,
        feedback: [
          "Correct: must-have minimums are gates applied before totals.",
          "Cost is one weighted criterion, not the decision rule.",
          "A high total cannot compensate for failing a must-have.",
          "The matrix gives a clear answer once the gate is applied: only Y remains.",
        ],
        explain: "Options failing a must-have are excluded regardless of total.",
      },
      {
        type: "short",
        prompt: "Name one open test tool or reference implementation for each of LTI 1.3, xAPI and cmi5, and say what you would use each for.",
        modelAnswer: "For LTI 1.3, saLTIre or the 1EdTech LTI reference implementation, to launch my tool from a test platform and to send invalid messages that check error handling. For xAPI, ADL's LRS conformance test suite, to check that an LRS meets the specification's requirements. For cmi5, ADL's CATAPULT project, which includes a cmi5 player and test suite for checking AUs and LMS behaviour.",
        keyPoints: [
          "LTI: saLTIre or the 1EdTech reference implementation",
          "xAPI: the ADL LRS conformance test suite (or ADL's open-source LRS)",
          "cmi5: CATAPULT",
          "A concrete testing purpose for each, ideally including invalid inputs",
        ],
      },
    ],
  },
};
