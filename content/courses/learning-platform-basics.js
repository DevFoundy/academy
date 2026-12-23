export default {
  id: "learning-platform-basics",
  code: "DFA-0781",
  track: "Educational Technology",
  version: 1,
  status: "published",
  title: "Learning Platform Basics",
  subtitle: "How learning management systems work, inside and out",
  summary: "Learn what learning platforms do, who uses them, how their data and architecture fit together, how completion and permissions work, and how to choose one with evidence instead of a sales demo.",
  description: `Schools, universities, training teams and online academies all run on learning platforms. A learning management system (LMS) decides who can see which course, records what each learner has done, works out who has completed what, and passes grades to other systems. If you want to build educational technology, support it or choose it, you need to understand what is going on underneath the course pages.

This course treats a learning platform as a piece of software you can reason about. You will meet the people a platform serves and the jobs they need done. You will model the core domain (organisations, courses, sections, modules, activities, enrolments, roles, submissions, grades and completion) as JavaScript objects, JSON and SQL tables. You will trace what happens when a learner opens a lesson, and you will implement the rules every platform needs: completion criteria, progress, release conditions and role-based permissions. Every rule you write runs against tests in your browser.

The last module turns from building to choosing. You will gather requirements, compare hosted and self-hosted options using Moodle as an open-source example, think about total cost, data ownership and privacy, and score platforms with a weighted evaluation matrix. The capstone combines both halves: a requirements and evaluation report for a fictional school, and a working, tested mini course model in JavaScript.

All learner data in this course is synthetic. Short JavaScript examples appear throughout, and the exercises ask you to write short functions using filter, map, reduce and sort. If you have not written JavaScript before, take [JavaScript Fundamentals](#/course/javascript-fundamentals) first or alongside. The SQL lesson includes a one-minute primer on SELECT, JOIN and GROUP BY.`,
  school: "education",
  level: "beginner",
  audience: "Aspiring edtech developers, learning technologists and educators who build, run or choose digital learning platforms and want to understand how they work.",
  updated: "2026-12",
  tags: [
    "lms",
    "learning management system",
    "vle",
    "lxp",
    "edtech",
    "domain model",
    "architecture",
    "completion",
    "progress",
    "rbac",
    "permissions",
    "moodle",
    "platform evaluation",
  ],
  skills: [
    "Distinguish an LMS from a VLE, LXP, MOOC platform and SIS",
    "Model courses, sections, enrolments, roles, submissions, grades and completion in JSON and SQL",
    "Explain a learning platform's architecture and trace a request through it",
    "Implement completion, progress and release-condition rules in JavaScript",
    "Implement role-based permission checks scoped to courses",
    "Evaluate learning platforms with requirements, total cost and a weighted scoring matrix",
  ],
  objectives: [
    "Compare the main types of learning platform and identify which one fits a described need",
    "Design a domain model for courses, sections, modules, activities, enrolments, roles, submissions, grades and completion",
    "Write SQL queries that answer enrolment and grading-status questions over a relational schema",
    "Trace the request flow and background work behind common platform actions, including integrations",
    "Implement and test completion, progress, release-condition and permission rules in JavaScript",
    "Evaluate competing platforms with weighted criteria, total cost of ownership and data-ownership checks",
  ],
  prerequisites: {
    courses: [],
    knowledge: [
      "Comfortable using the web, including signing in to online services",
      "Able to write short JavaScript functions using filter, map, reduce and sort (JavaScript Fundamentals covers this)",
      "Basic SQL SELECT, JOIN and GROUP BY (Databases and SQL covers this; a one-minute primer is in the lesson \"The same model as SQL tables\")",
    ],
  },
  resources: [
    {
      title: "About Moodle (Moodle Docs)",
      url: "https://docs.moodle.org/en/About_Moodle",
      note: "What the open-source Moodle LMS is, its licence and hosting routes",
    },
    {
      title: "Moodle licence (Moodle Developer Resources)",
      url: "https://moodledev.io/general/license",
      note: "Moodle is released under the GNU GPL, version 3 or later",
    },
    {
      title: "Learning Tools Interoperability (1EdTech)",
      url: "https://www.1edtech.org/standards/lti",
      note: "The standard for launching external tools from a learning platform",
    },
    {
      title: "OneRoster (1EdTech)",
      url: "https://www.1edtech.org/standards/oneroster",
      note: "The standard for exchanging rosters and grades between student systems and learning tools",
    },
    {
      title: "Role-Based Access Control (NIST CSRC)",
      url: "https://csrc.nist.gov/projects/role-based-access-control",
      note: "Background on the RBAC model and its standard",
    },
    {
      title: "Introduction to Web Accessibility (W3C WAI)",
      url: "https://www.w3.org/WAI/fundamentals/accessibility-intro/",
      note: "Why accessibility matters and who it helps",
    },
    {
      title: "Art. 20 GDPR: Right to data portability",
      url: "https://gdpr-info.eu/art-20-gdpr/",
      note: "When people can receive their personal data in a machine-readable format",
    },
    {
      title: "Learning management system (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/Learning_management_system",
      note: "General background and history",
    },
  ],
  glossary: [
    {
      term: "Learning management system (LMS)",
      definition: "Software that delivers courses, manages enrolments, records learner activity and grades, and reports progress.",
    },
    {
      term: "Virtual learning environment (VLE)",
      definition: "A term, common in UK education, for an online space for courses; it overlaps heavily with LMS.",
    },
    {
      term: "Learning experience platform (LXP)",
      definition: "A learner-led platform that aggregates and recommends content, common in workplace learning.",
    },
    {
      term: "MOOC platform",
      definition: "A platform that runs massive open online courses with open enrolment at very large scale.",
    },
    {
      term: "Student information system (SIS)",
      definition: "The institution's system of record for learners: admissions, programmes, timetables and official results.",
    },
    {
      term: "Section",
      definition: "One run or group of a course, such as a class or cohort, with its own learners and dates.",
    },
    {
      term: "Activity",
      definition: "A unit of learning inside a module, such as a page, video, quiz, assignment or forum.",
    },
    {
      term: "Enrolment",
      definition: "The record linking a person to a course section with a role and a status.",
    },
    {
      term: "Submission",
      definition: "Work a learner hands in for an activity, often with several attempts.",
    },
    {
      term: "Completion criteria",
      definition: "The rules that decide when an activity or course counts as complete.",
    },
    {
      term: "Release condition",
      definition: "A rule that controls when an activity becomes available, such as a date or a prerequisite.",
    },
    {
      term: "Role-based access control (RBAC)",
      definition: "Granting permissions to roles and assigning roles to users, rather than granting permissions to each user.",
    },
    {
      term: "Scope (context)",
      definition: "Where a role assignment applies, such as the whole site or one course.",
    },
    {
      term: "Single sign-on (SSO)",
      definition: "Signing in once with an identity provider and being trusted by several connected systems.",
    },
    {
      term: "LTI",
      definition: "Learning Tools Interoperability: a 1EdTech standard for launching external tools from a learning platform.",
    },
    {
      term: "Rostering",
      definition: "Keeping a platform's people, classes and enrolments in sync with the system of record.",
    },
    {
      term: "Background job",
      definition: "Work queued to run outside the request a user is waiting on, such as sending notifications.",
    },
    {
      term: "Total cost of ownership (TCO)",
      definition: "All the costs of a system over a set period: licences, hosting, staff time, training and migration.",
    },
    {
      term: "Data portability",
      definition: "Being able to export your data in a structured, machine-readable format and take it elsewhere.",
    },
    {
      term: "Weighted evaluation matrix",
      definition: "A table that scores options against criteria, each multiplied by an agreed weight.",
    },
  ],
  modules: [
    {
      id: "platform-landscape",
      title: "Learning platforms and the people who use them",
      summary: "What an LMS does, how it differs from VLEs, LXPs, MOOC platforms and student information systems, and the jobs each type of user needs done.",
      lessons: [
        {
          id: "what-learning-platforms-do",
          title: "What learning platforms do",
          objectives: [
            "Describe the core jobs a learning management system performs",
            "Distinguish an LMS from a VLE, LXP, MOOC platform and SIS",
            "Explain why an institution usually runs several of these systems together",
          ],
          body: `Picture a small school, Riverbend Community School (fictional), that runs its courses without a platform. Teachers email worksheets, learners reply with attachments, marks live in a spreadsheet on one teacher's laptop, and the office keeps the official class lists in a separate database. It works until it doesn't. A learner joins mid-term and never receives the first three emails. Two versions of a worksheet circulate. Nobody can answer "who hasn't handed in the essay yet?" without opening sixty emails. When the teacher is ill, the marks are locked on their laptop.

A **learning management system (LMS)** exists to remove that chaos. It is software that keeps the courses, the people in them, the learning material and the record of what everyone has done in one place, with rules about who can see and change what.

## The core jobs of an LMS

Most platforms, whatever their brand, do the same handful of jobs:

1. **Organise courses.** A course is split into modules or topics, and each module holds activities: pages, files, videos, quizzes, assignments and discussions.
2. **Manage enrolment.** The platform knows which people belong to which course, in which role, and from when to when.
3. **Deliver content and activities.** Learners open material and take part in activities, often on a phone.
4. **Collect and assess work.** Learners submit work, instructors grade it and give feedback, and quizzes may be marked automatically.
5. **Track progress and completion.** The platform records what each learner has viewed, submitted and passed, and applies completion rules.
6. **Communicate.** Announcements, forums, messages and notifications keep people informed.
7. **Report.** Instructors and administrators see who is falling behind, which activities are causing trouble and what grades look like.

The *why* matters more than the list. An LMS is valuable because it turns teaching into **shared, structured data**: one source of truth about who is enrolled, what they have done and how they are doing.

## The family of learning platforms

Several kinds of system sit close to the LMS. Their names are used loosely, so look at what a product actually does rather than what it is called.

| Type | Main purpose | Typical setting |
|---|---|---|
| **LMS** | Run structured courses: enrol, deliver, assess, grade, track | Schools, universities, compliance training |
| **VLE** (virtual learning environment) | An online space for courses; in practice the term overlaps heavily with LMS | Common in UK schools and universities |
| **LXP** (learning experience platform) | Learner-led discovery: aggregate content from many sources, recommend, track skills | Workplace learning |
| **MOOC platform** | Massive open online courses: open enrolment and very large numbers of learners | Universities and providers publishing courses to the public |
| **SIS** (student information system) | The system of record for learners: admissions, programmes, timetables, official results | Every school and university office |

The SIS is the odd one out: it does not teach anything. It holds the *official* facts about learners. The LMS holds the *teaching* facts: who opened what, which attempt scored what, and what feedback was given.

:::example Worked example: one learner, three systems
Amara (synthetic, \`learner-0042\`) is admitted to Riverbend's Year 9 science programme.

1. The office records her admission and timetable in the **SIS**. That is the official fact that she studies Year 9 Science, section 9B.
2. Overnight, a rostering job copies that fact into the **LMS**, which creates an enrolment in the Year 9 Science course, section 9B, with the role *learner*.
3. Amara uses the LMS all term. Her teacher grades her assignments there.
4. At the end of term, the final grade is sent back to the SIS, where it becomes part of her official record.
5. Separately, Riverbend's teachers use an **LXP** for their own professional development, browsing courses recommended to them.
:::

## Why institutions run several systems

It can look wasteful to run an SIS *and* an LMS. They exist separately because they serve different needs. The SIS must be correct, audited and stable, because it produces certificates and reports for authorities. The LMS must be flexible and fast-changing, because teachers rearrange content every week. Keeping them apart, and connecting them through integrations, lets each do its job well. You will see how those integrations work in Module 3.

:::warning Common mistake
A common mistake is to assume the LMS gradebook is the official record. In many institutions it is a *working* record: grades are drafted, moderated and changed there, and only the agreed final result is passed to the SIS. Before you build a report or an export, find out which system is the system of record for each fact.
:::

## Real-world application

When a school says "we need a new LMS", the first useful question is "which jobs are failing today?" Sometimes the real problem is rostering between the SIS and the LMS, not the LMS itself. Sometimes the need is learner-led professional development, which an LXP suits better. Knowing the family of platforms helps you match the tool to the job instead of the label.`,
          keyTerms: [
            {
              term: "LMS",
              definition: "Learning management system: software that runs structured courses, from enrolment to grading and reporting.",
            },
            {
              term: "SIS",
              definition: "Student information system: the system of record for official learner data such as admissions and final results.",
            },
            {
              term: "LXP",
              definition: "Learning experience platform: a learner-led system that aggregates and recommends content.",
            },
            {
              term: "System of record",
              definition: "The system whose copy of a fact is treated as the authoritative one.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Which kind of platform is this?",
            prompt: "Sort each description into the type of platform it best describes.",
            categories: ["LMS or VLE", "LXP", "MOOC platform", "SIS"],
            items: [
              {
                text: "A teacher sets an assignment with a deadline, grades the submissions and releases feedback to her class",
                category: "LMS or VLE",
              },
              {
                text: "A university's course has quizzes, a discussion forum and completion tracking for each enrolled section",
                category: "LMS or VLE",
              },
              {
                text: "Employees browse articles, videos and courses from several providers, and the system recommends items based on skills they want to build",
                category: "LXP",
              },
              {
                text: "A workplace system lets staff create their own learning pathways and tracks the skills they claim",
                category: "LXP",
              },
              {
                text: "Tens of thousands of people from around the world join a free, open course that anyone can sign up for",
                category: "MOOC platform",
              },
              {
                text: "A provider publishes self-paced courses to the public, with open enrolment and very large numbers of learners",
                category: "MOOC platform",
              },
              {
                text: "The registry office records admissions, programme choices, timetables and the final results printed on transcripts",
                category: "SIS",
              },
              {
                text: "The authoritative list of which learners are in which class, used to produce official reports",
                category: "SIS",
              },
            ],
            explain: "An LMS or VLE runs structured courses with enrolment, activities, grading and tracking. An LXP is learner-led and aggregates content. A MOOC platform runs open courses at very large scale. An SIS is the institution's system of record for official learner data, and it does not deliver teaching.",
          },
          check: [
            {
              type: "single",
              prompt: "Why do most universities run both a student information system and an LMS instead of one system?",
              options: [
                "The SIS holds stable, audited records; the LMS holds fast-changing teaching data",
                "An LMS cannot store more than a few hundred learners",
                "The SIS is used for teaching and the LMS is used for admissions",
                "Data-protection law requires official records and teaching data to be held by different vendors",
              ],
              answer: 0,
              feedback: [
                "Correct: the two systems have different jobs and different needs for stability and change.",
                "Many LMSs serve very large institutions. Capacity is not the reason for the split.",
                "It is the other way round: the SIS handles admissions and official records, and the LMS handles teaching.",
                "No general law requires separate systems or vendors. The split comes from their different purposes.",
              ],
              explain: "The SIS is the system of record for official facts and must be stable and audited; the LMS supports day-to-day teaching and changes constantly. Integrations connect the two.",
            },
            {
              type: "scenario",
              scenario: "A training manager says: \"Our staff want to pick their own learning from articles, videos and courses across several providers, and we want recommendations based on the skills they are building.\"",
              prompt: "Which type of platform best matches this need?",
              options: [
                "A student information system",
                "An LXP",
                "A MOOC platform",
                "A spreadsheet of links",
              ],
              answer: 1,
              feedback: [
                "An SIS stores official learner records and does not deliver or recommend learning.",
                "Correct: learner-led discovery, aggregation and skills-based recommendations are what an LXP is for.",
                "A MOOC platform publishes open courses at scale; it is not designed to aggregate a company's content sources.",
                "A spreadsheet cannot recommend or track anything, and it would soon drift out of date.",
              ],
              explain: "LXPs focus on learner-led discovery and recommendation, which matches this workplace need.",
            },
          ],
          takeaways: [
            "An LMS organises courses, manages enrolment, delivers activities, collects and grades work, tracks progress, communicates and reports.",
            "VLE overlaps with LMS; an LXP is learner-led; a MOOC platform runs open courses at scale; an SIS is the system of record.",
            "Institutions run several systems because official records and day-to-day teaching have different needs.",
            "Always find out which system is the system of record for each fact before you build on it.",
          ],
          resources: [
            {
              title: "Learning management system (Wikipedia)",
              url: "https://en.wikipedia.org/wiki/Learning_management_system",
              note: "Background and history of LMSs",
            },
            {
              title: "Student information system (Wikipedia)",
              url: "https://en.wikipedia.org/wiki/Student_information_system",
              note: "What an SIS covers",
            },
          ],
        },
        {
          id: "people-and-their-jobs",
          title: "The people a platform serves",
          objectives: [
            "Identify the core actors of a learning platform and the jobs each needs done",
            "Write user stories that capture an actor's goal and the reason behind it",
            "Explain why each actor should see only what their job requires",
          ],
          body: `Software is easier to design when you know exactly who uses it and what they are trying to get done. In platform design, the people are usually called **actors**, and what they need is often described as **jobs to be done**: the outcome a person wants, not the button they press.

## The core actors

| Actor | Main jobs | What they must *not* need to do |
|---|---|---|
| **Learner** | Find what to do next, take part in activities, submit work, see feedback and progress | Hunt through menus to find a deadline |
| **Instructor** | Build and arrange the course, set activities, grade, give feedback, spot learners who are struggling | Re-enter class lists by hand |
| **Teaching assistant (TA)** | Grade and give feedback, answer questions, moderate discussions | Edit the course structure the instructor designed |
| **Administrator** | Create courses, manage users and integrations, set site-wide policies, keep the platform running | Teach a course to fix a configuration problem |
| **Parent or guardian** | See how their own child is doing and what is due, usually in school settings | See any other learner's data |

Some platforms add more actors, such as course designers who build content but do not teach, or managers who see reports for a department. The five above appear in almost every school or university platform.

The last column matters as much as the middle one. Each actor needs access that fits their job and nothing more. This is the **principle of least privilege**: give each person the smallest set of permissions that lets them do their work. It protects learners' privacy and reduces the damage a mistake or a stolen password can cause.

## From jobs to user stories

A **user story** turns a job into something a development team can build and test. The common format is:

> As a *actor*, I want *capability*, so that *reason*.

The "so that" part is the one people skip, and it is the most useful. It tells you *why*, which helps you judge alternative designs.

:::example Worked example: from a vague request to testable stories
A head of year at Riverbend says: "Parents keep phoning about missing homework."

A vague response would be "add a parent login". Instead, work out the jobs:

1. **Parent or guardian:** "As a guardian, I want to see the work due this week for my child and whether it has been handed in, so that I can support them before deadlines rather than after."
2. **Instructor:** "As an instructor, I want guardians to see deadlines and submission status but not draft feedback, so that I can moderate grades before they are shared."
3. **Administrator:** "As an administrator, I want each guardian account linked only to the learners they are responsible for, so that no family can see another family's data."

Each story names an actor, a capability and a reason. Each can be tested: sign in as a guardian, and check that you see only your own child's deadlines and statuses.
:::

Notice how the stories already contain permission rules. Story 3 is an access-control requirement, and story 2 is a release rule about *when* information becomes visible. You will implement both kinds of rule in Module 4.

## How real platforms name roles

Platforms turn actors into **roles**, named bundles of permissions. Moodle, a widely used open-source LMS, ships with standard roles including *Site administrator*, *Manager*, *Course creator*, *Teacher*, *Non-editing teacher*, *Student*, *Guest* and *Authenticated user*. Its *Non-editing teacher* role is the closest match to a teaching assistant: it can grade within courses but cannot change course materials. Parent or guardian is not among Moodle's standard roles, so a site that needs one has to set it up separately. Other platforms use different names for similar ideas, which is why you should always map actors to roles explicitly instead of assuming the names match.

:::warning Common mistake
A common mistake is to give TAs the full instructor role "to save time". The TA can then delete activities, change weightings or release grades early, and the instructor may never notice. Choose the narrowest role that covers the job, and widen it only for a specific, recorded reason.
:::

## Learners first, with care

Learners are the reason the platform exists, but they are often the least consulted. Many use the platform on a phone, on a slow connection, or with assistive technology. Some are children, which raises the stakes for privacy and safeguarding. A good platform design starts from the learner's jobs ("what do I do next, and how am I doing?") and makes them effortless, while making sure that monitoring stays proportionate. Track what you need to support learning, such as submissions and completion, rather than everything you *could* collect.`,
          keyTerms: [
            {
              term: "Actor",
              definition: "A type of person (or system) that interacts with the software, such as a learner or administrator.",
            },
            {
              term: "Job to be done",
              definition: "The outcome a person is trying to achieve, independent of any particular feature.",
            },
            {
              term: "User story",
              definition: "A short requirement in the form: As a actor, I want capability, so that reason.",
            },
            {
              term: "Principle of least privilege",
              definition: "Giving each person only the permissions their job requires.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match each actor to their job",
            prompt: "Match each platform actor to the job that best describes what they need from the platform.",
            pairs: [
              ["Learner", "See what to do next, submit work and read feedback on it"],
              ["Instructor", "Design the course, set activities and decide final grades"],
              [
                "Teaching assistant",
                "Grade submissions and answer questions without changing the course design",
              ],
              ["Administrator", "Manage users, integrations and site-wide settings"],
              ["Parent or guardian", "See deadlines and progress for their own child only"],
            ],
            explain: "Each actor has a distinct job. Separating them, especially instructor from TA and guardian from everyone else, is what makes least-privilege permissions possible later.",
          },
          check: [
            {
              type: "single",
              prompt: "Which user story is most useful to a development team?",
              options: [
                "Add a button to the instructor dashboard that exports every learner's submission status to a spreadsheet",
                "Instructors need reports",
                "As an instructor, I want to see who has not submitted the essay, so that I can contact them before the deadline",
                "As a user, I want the platform to be faster and easier to use, so that everyone has a better experience",
              ],
              answer: 2,
              feedback: [
                "This prescribes a solution without saying who benefits or why, so alternatives cannot be judged.",
                "This is a topic, not a requirement; it does not say which report or why.",
                "Correct: it names a specific actor, a testable capability and the reason behind it.",
                "It follows the template, but \"a user\" and \"easier to use\" are too vague to build or test.",
              ],
              explain: "A good user story names the actor, the capability and the reason, so it can be built and tested.",
            },
            {
              type: "scenario",
              scenario: "A course has an instructor and two teaching assistants. To make setup quick, the administrator gives the TAs the same role as the instructor. A week later, an activity's grade weighting has changed and nobody knows who changed it.",
              prompt: "Which principle was broken?",
              options: [
                "Data portability: the course could not be exported",
                "Single sign-on: the TAs used separate passwords",
                "Accessibility: the course was hard to navigate",
                "Least privilege: the TAs received permissions their job did not need",
              ],
              answer: 3,
              feedback: [
                "Exporting data is unrelated to who can change a weighting.",
                "How people sign in does not decide what they are allowed to change.",
                "Accessibility matters, but this problem is about excessive permissions.",
                "Correct: TAs need to grade and give feedback, not to change course design or weightings.",
              ],
              explain: "Giving the TAs the instructor role granted design permissions they did not need; a narrower role would have prevented the change.",
            },
          ],
          takeaways: [
            "The core actors are learners, instructors, teaching assistants, administrators and, in schools, parents or guardians.",
            "User stories capture the actor, the capability and the reason, which makes requirements testable.",
            "Least privilege means each actor sees and changes only what their job requires.",
            "Platform role names differ, so map actors to roles explicitly; Moodle's Non-editing teacher is the nearest match to a TA.",
          ],
          resources: [
            {
              title: "Standard roles (Moodle Docs)",
              url: "https://docs.moodle.org/en/Standard_roles",
              note: "Moodle's built-in roles and what each is for",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Which job is the responsibility of a student information system rather than an LMS?",
            options: [
              "Holding the official final results that appear on a learner's transcript",
              "Showing an instructor which learners have not opened this week's video",
              "Running a discussion forum for a course section",
              "Letting learners submit an assignment before a deadline",
            ],
            answer: 0,
            feedback: [
              "Correct: the SIS is the system of record for official results.",
              "Activity tracking is an LMS job.",
              "Forums are part of course delivery in the LMS.",
              "Submissions are teaching activity, which the LMS handles.",
            ],
            explain: "The SIS holds official, audited learner records; the LMS handles teaching, submissions, tracking and communication.",
          },
          {
            type: "multi",
            prompt: "Which of these are core jobs of a typical LMS? Select all that apply.",
            options: [
              "Managing which people are enrolled in which course and in which role",
              "Processing admissions applications for the institution",
              "Tracking progress and completion",
              "Collecting submissions and recording grades and feedback",
              "Holding the official final results printed on transcripts",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Correct: enrolment management is central to an LMS.",
              "Admissions belong to the student information system, not the LMS.",
              "Correct: tracking progress and completion is a core LMS job.",
              "Correct: assessment and grading are core LMS jobs.",
              "The LMS records day-to-day grades, but the official results on a transcript are held by the SIS.",
            ],
            explain: "An LMS organises courses, manages enrolment, delivers and assesses activities, tracks progress and reports. Admissions and official transcript results are SIS jobs.",
          },
          {
            type: "scenario",
            scenario: "A university wants to publish a free introductory course that anyone in the world can join, expecting tens of thousands of learners who work at their own pace.",
            prompt: "Which type of platform is designed for this?",
            options: [
              "An LXP for employees",
              "A MOOC platform",
              "A student information system",
              "A shared drive with videos",
            ],
            answer: 1,
            feedback: [
              "An LXP serves an organisation's own staff, not the open public.",
              "Correct: open enrolment at very large scale is what MOOC platforms are built for.",
              "An SIS keeps official records for enrolled students; it does not deliver open courses.",
              "A shared drive cannot enrol, track or assess anyone.",
            ],
            explain: "MOOC platforms specialise in massive, open enrolment and self-paced delivery to the public.",
          },
          {
            type: "fill",
            prompt: "The principle of least ____ says each person should get only the permissions their job requires.",
            accept: ["privilege"],
            explain: "Least privilege limits each actor to the permissions they need, which protects privacy and limits the damage of mistakes or stolen accounts.",
          },
          {
            type: "scenario",
            scenario: "A school asks you to add a parent portal. The head of year says: \"Parents should see everything teachers see, so they're fully informed.\"",
            prompt: "What is the best response?",
            options: [
              "Refuse to add any parent access because it is too risky",
              "Agree, and give parents the teacher role in each of their child's courses so they see the same pages",
              "Give guardians a narrow role scoped to their own child, and write the limits into the user stories",
              "Give parents read-only administrator access so they can find what they need without changing anything",
            ],
            answer: 2,
            feedback: [
              "Guardian access can be valuable; the answer is careful scoping, not refusal.",
              "The teacher role would expose every classmate's data and allow changes to the course.",
              "Correct: guardians need a narrow view of their own child's information, and the limits belong in the requirements.",
              "Even read-only administrator access would expose every learner on the platform. This is the opposite of least privilege.",
            ],
            explain: "Guardians have a legitimate job, seeing how their own child is doing, which needs a narrow, explicitly scoped role.",
          },
          {
            type: "short",
            prompt: "Explain, in two or three sentences, why a learning platform's gradebook is not always the system of record for grades, and what you should check before building a grade export.",
            modelAnswer: "In many institutions the LMS gradebook is a working record where grades are drafted, moderated and changed, and only the agreed final result is passed to the student information system, which holds the official record. Before building an export, check which system is the system of record for each grade, and at what point a grade becomes final.",
            keyPoints: [
              "The LMS gradebook is often a working or draft record",
              "The official record usually lives in the SIS",
              "Check which system is authoritative and when grades become final before exporting",
            ],
            explain: "Knowing the system of record prevents reports and exports that treat draft grades as official.",
          },
        ],
      },
    },
    {
      id: "domain-model",
      title: "The core domain model",
      summary: "The entities every learning platform is built on, modelled as JavaScript objects, JSON and SQL tables, and queried with real data.",
      lessons: [
        {
          id: "modelling-the-course-domain",
          title: "Modelling the course domain in JavaScript and JSON",
          objectives: [
            "Name the core entities of a learning platform and the relationships between them",
            "Explain why sections and enrolments are separate entities rather than fields on a course",
            "Represent courses, sections and enrolments as JSON and query them in JavaScript",
          ],
          body: `Every feature in a learning platform, from the course page to the gradebook, reads and writes the same small set of things. Developers call this set the **domain model**: the entities, their attributes and how they relate. Get it right and features fall into place. Get it wrong and every report becomes a workaround.

## The core entities

| Entity | What it represents | Example |
|---|---|---|
| **Organisation** | The institution or tenant that owns courses and users | Riverbend Community School |
| **Course** | A body of learning content and its structure | Year 9 Science |
| **Section** (or cohort, class) | One run of a course for a group of people, with its own dates and teachers | 9B, autumn 2026 |
| **Module** | An ordered group of activities inside a course | Cells and organisms |
| **Activity** (or content item) | One thing to read, watch, do or submit | A quiz on cell structure |
| **User** | A person with an account | \`learner-0042\` |
| **Enrolment** | Links a user to a section with a role and a status | learner-0042 is an active learner in 9B |
| **Role** | A named bundle of permissions | learner, instructor, TA |
| **Submission** | Work handed in for an activity, possibly one of several attempts | Attempt 2 of the quiz |
| **Grade** | A score and feedback for a submission or activity | 9 out of 10 |
| **Completion** | Whether a user has completed an activity or course, and when | Completed the video on 12 September |

The relationships are where the design decisions live:

\`\`\`text
Organisation 1───* Course 1───* Module 1───* Activity
                    │
                    1
                    │
                    *
                 Section 1───* Enrolment *───1 User
                                   │
                                  role, status

User 1───* Submission *───1 Activity       (each submission may receive a Grade)
User 1───* Completion *───1 Activity
\`\`\`

Read \`1───*\` as "one to many": one course has many modules, and one section has many enrolments.

## Why sections are separate from courses

A school may teach Year 9 Science to four classes at once, and again next year. The *content* is the same, but the people, dates and teachers differ. If you stored learners directly on the course, you could not tell 9A from 9B, or this year from last year. A **section** captures one run of a course. Content hangs off the course and people hang off the section, so you can reuse the content without mixing up the people.

## Why enrolment is its own entity

A user can be in many sections, and a section has many users. That many-to-many relationship needs a record in the middle, and the record carries facts of its own: the **role** (learner or instructor), the **status** (active, completed or withdrawn) and dates. Ms Okoye (synthetic) can be the instructor in 9B and a learner in a staff training course at the same time. The role belongs to the enrolment, not to the person.

## The model as JSON

JSON (JavaScript Object Notation) is how most platforms send this data between the browser, the server and other systems. Here is a slice of Riverbend's data:

\`\`\`json
{
  "course": {
    "id": "course-sci9",
    "orgId": "org-riverbend",
    "title": "Year 9 Science",
    "modules": [
      {
        "id": "mod-cells",
        "title": "Cells and organisms",
        "position": 1,
        "activities": [
          { "id": "act-cells-video", "type": "video", "title": "Inside a cell" },
          { "id": "act-cells-quiz", "type": "quiz", "title": "Cell structure check", "maxScore": 10 }
        ]
      }
    ]
  },
  "sections": [
    { "id": "sec-9b", "courseId": "course-sci9", "name": "9B", "term": "2026-autumn" }
  ],
  "enrolments": [
    { "userId": "learner-0042", "sectionId": "sec-9b", "role": "learner", "status": "active" },
    { "userId": "learner-0043", "sectionId": "sec-9b", "role": "learner", "status": "withdrawn" },
    { "userId": "staff-0007", "sectionId": "sec-9b", "role": "instructor", "status": "active" }
  ]
}
\`\`\`

Notice that modules and activities are *nested* inside the course, because they belong to it and are usually loaded together. Sections and enrolments are *flat lists that refer to things by id*, because they change independently and are queried in many directions.

:::example Worked example: which courses is a user taking?
To answer "which courses is learner-0042 actively taking?", follow the relationships: enrolments, then sections, then courses.

\`\`\`javascript
function coursesForUser(enrolments, sections, userId) {
  return enrolments
    .filter((e) => e.userId === userId && e.status === "active")
    .map((e) => sections.find((s) => s.id === e.sectionId))
    .map((s) => s.courseId);
}
\`\`\`

1. \`filter\` keeps only this user's *active* enrolments, so a withdrawn enrolment is ignored.
2. The first \`map\` swaps each enrolment for the section it points to.
3. The second \`map\` reads each section's \`courseId\`.

With the JSON above, the result for learner-0042 is \`["course-sci9"]\`. If she also had an active enrolment in an art section belonging to \`course-art9\`, the result would be \`["course-sci9", "course-art9"]\`. For learner-0043, whose only enrolment is withdrawn, it is an empty array.
:::

:::warning Common mistake
A common mistake is to store a \`learners\` array of names inside the course object. It looks simple, but it cannot record roles, sections, statuses or dates, and it breaks the moment a learner withdraws or the course runs twice. Keep people in enrolment records that point to sections.
:::

## Real-world application

When you integrate with an existing platform, its API (application programming interface) will expose these same entities under different names: "classes" for sections, "memberships" for enrolments, "content items" for activities. Mapping a vendor's names onto this core model is usually the first task in any integration project.`,
          keyTerms: [
            {
              term: "Domain model",
              definition: "The entities, attributes and relationships that describe a problem area in software.",
            },
            {
              term: "Section",
              definition: "One run of a course for a group of people, with its own dates, teachers and learners.",
            },
            {
              term: "Enrolment",
              definition: "The record linking a user to a section, carrying a role, a status and dates.",
            },
            {
              term: "Many-to-many relationship",
              definition: "A relationship where each side can link to many of the other, needing a linking record in between.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "List the active learners in a section",
            prompt: `Write \`activeLearners(enrolments, sectionId)\`. It returns an array of the \`userId\`s of everyone in that section whose role is \`"learner"\` **and** whose status is \`"active"\`, sorted alphabetically.

Instructors, teaching assistants, withdrawn learners and people in other sections must not appear. An unknown section returns an empty array.`,
            starter: `const enrolments = [
  { userId: "learner-0045", sectionId: "sec-9b", role: "learner", status: "active" },
  { userId: "learner-0043", sectionId: "sec-9b", role: "learner", status: "withdrawn" },
  { userId: "staff-0007", sectionId: "sec-9b", role: "instructor", status: "active" },
  { userId: "learner-0042", sectionId: "sec-9b", role: "learner", status: "active" },
  { userId: "learner-0050", sectionId: "sec-9a", role: "learner", status: "active" },
  { userId: "staff-0011", sectionId: "sec-9b", role: "ta", status: "active" },
];

function activeLearners(enrolments, sectionId) {
  // Keep learners who are active in this section, then return their sorted ids
  return enrolments.map((e) => e.userId);
}`,
            solution: `const enrolments = [
  { userId: "learner-0045", sectionId: "sec-9b", role: "learner", status: "active" },
  { userId: "learner-0043", sectionId: "sec-9b", role: "learner", status: "withdrawn" },
  { userId: "staff-0007", sectionId: "sec-9b", role: "instructor", status: "active" },
  { userId: "learner-0042", sectionId: "sec-9b", role: "learner", status: "active" },
  { userId: "learner-0050", sectionId: "sec-9a", role: "learner", status: "active" },
  { userId: "staff-0011", sectionId: "sec-9b", role: "ta", status: "active" },
];

function activeLearners(enrolments, sectionId) {
  return enrolments
    .filter((e) => e.sectionId === sectionId && e.role === "learner" && e.status === "active")
    .map((e) => e.userId)
    .sort();
}`,
            tests: [
              {
                name: "returns the active learners in 9B, sorted",
                check: "JSON.stringify(activeLearners(enrolments, \"sec-9b\")) === JSON.stringify([\"learner-0042\", \"learner-0045\"])",
              },
              {
                name: "excludes staff and withdrawn learners",
                check: "!activeLearners(enrolments, \"sec-9b\").some((id) => id === \"staff-0007\" || id === \"staff-0011\" || id === \"learner-0043\")",
              },
              {
                name: "works for another section",
                check: "JSON.stringify(activeLearners(enrolments, \"sec-9a\")) === JSON.stringify([\"learner-0050\"])",
              },
              {
                name: "an unknown section gives an empty array",
                check: "Array.isArray(activeLearners(enrolments, \"sec-zz\")) && activeLearners(enrolments, \"sec-zz\").length === 0",
              },
            ],
            hints: [
              "Use filter with three conditions joined by &&: the section, the role and the status.",
              "After filtering, map each enrolment to its userId.",
              "Strings sort alphabetically with .sort() and no compare function.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why does the role (learner, instructor) belong on the enrolment record rather than on the user?",
              options: [
                "Users are not allowed to have attributes",
                "Storing the role on the user would use too much memory",
                "Roles are only needed for reports",
                "The same person can have different roles in different sections",
              ],
              answer: 3,
              feedback: [
                "Users do have attributes, such as a display name. The issue is that the role varies by section.",
                "Memory is not the concern; correctness is.",
                "Roles drive permissions on every request, not just reports.",
                "Correct: a teacher can be an instructor in one section and a learner in a staff course at the same time.",
              ],
              explain: "A role describes a person's relationship to a particular section, so it lives on the enrolment that represents that relationship.",
            },
            {
              type: "scenario",
              scenario: "A platform stores each course with a learners array of names. The school now wants to run the same course for two classes with different teachers and start dates.",
              prompt: "What change to the model fixes this properly?",
              options: [
                "Add a section for each run, with enrolments linking users to sections",
                "Copy the course, rename the copy and enrol the second class in it",
                "Add a second learners array, learners2, for the new class and its teacher",
                "Add a class field to each name in the learners array so the two runs can be filtered",
              ],
              answer: 0,
              feedback: [
                "Correct: sections separate runs of the course, and enrolments record who is in each with which role.",
                "Duplicating the course duplicates the content, so every fix must be made twice.",
                "This does not scale and still cannot store roles, statuses or dates for each person.",
                "Packing more data into the learners list still cannot record roles or dates, and it is hard to query reliably.",
              ],
              explain: "Content belongs to the course; people belong to sections through enrolments. That separation lets content be reused across runs.",
            },
          ],
          takeaways: [
            "The core entities are organisation, course, section, module, activity, user, enrolment, role, submission, grade and completion.",
            "Sections separate runs of a course; enrolments link users to sections with a role and a status.",
            "Nest data that belongs together, such as activities inside modules; refer by id to data that changes independently.",
            "Answer questions by following relationships, for example enrolments to sections to courses.",
          ],
          resources: [
            {
              title: "Introducing JSON",
              url: "https://www.json.org/json-en.html",
              note: "The JSON data format",
            },
          ],
        },
        {
          id: "platform-data-in-sql",
          title: "The same model as SQL tables",
          objectives: [
            "Translate the platform domain model into relational tables with keys and constraints",
            "Write SQL queries that count enrolments and find work awaiting grading",
            "Use a LEFT JOIN with a condition in ON to keep rows that have no matches",
          ],
          body: `Most learning platforms keep their data in a relational database. Moodle, for example, can run on databases such as PostgreSQL and MySQL. Seeing the domain model as tables makes its rules concrete, because the database can enforce them for you.

## The model as tables

Here is the core of a platform schema. It runs in SQLite as written.

\`\`\`sql
CREATE TABLE users (id TEXT PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE courses (id TEXT PRIMARY KEY, title TEXT NOT NULL);
CREATE TABLE activities (
  id TEXT PRIMARY KEY,
  course_id TEXT NOT NULL REFERENCES courses(id),
  title TEXT NOT NULL
);

CREATE TABLE sections (
  id TEXT PRIMARY KEY,
  course_id TEXT NOT NULL REFERENCES courses(id),
  name TEXT NOT NULL,
  term TEXT NOT NULL
);

CREATE TABLE enrolments (
  user_id TEXT NOT NULL REFERENCES users(id),
  section_id TEXT NOT NULL REFERENCES sections(id),
  role TEXT NOT NULL CHECK (role IN ('learner', 'instructor', 'ta')),
  status TEXT NOT NULL DEFAULT 'active'
    CHECK (status IN ('active', 'completed', 'withdrawn')),
  enrolled_on TEXT NOT NULL,
  PRIMARY KEY (user_id, section_id)
);

CREATE TABLE submissions (
  id INTEGER PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id),
  activity_id TEXT NOT NULL REFERENCES activities(id),
  attempt INTEGER NOT NULL,
  submitted_at TEXT NOT NULL,
  score REAL,
  UNIQUE (user_id, activity_id, attempt)
);

CREATE TABLE grades (
  user_id TEXT NOT NULL REFERENCES users(id),
  activity_id TEXT NOT NULL REFERENCES activities(id),
  score REAL NOT NULL,
  feedback TEXT,
  released_at TEXT,
  PRIMARY KEY (user_id, activity_id)
);

CREATE TABLE completions (
  user_id TEXT NOT NULL REFERENCES users(id),
  activity_id TEXT NOT NULL REFERENCES activities(id),
  completed_at TEXT NOT NULL,
  PRIMARY KEY (user_id, activity_id)
);
\`\`\`

SQLite enforces the \`REFERENCES\` rules only after you run \`PRAGMA foreign_keys = ON;\` on the connection.

Each constraint encodes a rule from the domain:

- \`PRIMARY KEY (user_id, section_id)\` means a person can be enrolled in a section **once**. Double enrolments, a common cause of duplicated rows in reports, become impossible.
- The \`CHECK\` on \`role\` keeps out values such as \`'Teacher'\` or \`'tutor'\` that the permission code would not recognise.
- \`UNIQUE (user_id, activity_id, attempt)\` stops two "attempt 2" rows for the same person and activity.
- \`score REAL\` is nullable on purpose: \`NULL\` means "submitted but not graded yet", which is different from a score of 0.
- Submission, grade and completion have separate tables. \`submissions.score\` is the mark for one attempt. \`grades\` holds the single result of the grading method, and its \`released_at\` stays \`NULL\` until the learner may see it. A row in \`completions\` records that the completion rule was met.

## The practice dataset: school

The exercises use a smaller, simplified version of this model called \`school\`. It has three tables:

| Table | Platform concept |
|---|---|
| \`students\` (id, name, email, year, city) | Users who are learners |
| \`courses\` (id, code, title, department, credits) | Courses |
| \`enrollments\` (id, student_id, course_id, term, grade) | Enrolments; the \`term\` plays the part of the section, and \`grade\` is the final grade, \`NULL\` while not yet graded |

Simplified models like this are common in real systems too, so it is worth noticing what they cannot express: there is no role column (everyone is a learner), and there is one grade per enrolment rather than one per activity.

:::note SQL in one minute
- \`SELECT\` lists the columns you want and \`FROM\` names the table they come from.
- \`JOIN other ON condition\` pairs each row with the rows of another table where the condition is true, such as an enrolment whose \`course_id\` equals a course's \`id\`. Rows with no match are dropped.
- \`WHERE\` keeps only the rows that meet a condition, before any grouping.
- \`GROUP BY\` collects rows with the same value into one group, so the result has one row per group.
- \`COUNT(column)\` counts the non-\`NULL\` values in each group, and \`COUNT(*)\` counts the rows.

If these are new to you, the first modules of [Databases and SQL](#/course/databases-sql) teach them step by step.
:::

:::example Worked example: how many learners are in each course this term?
\`\`\`sql
SELECT c.code, c.title, COUNT(e.id) AS learners
FROM courses c
JOIN enrollments e ON e.course_id = c.id
WHERE e.term = '2025-autumn'
GROUP BY c.id, c.code, c.title
ORDER BY learners DESC, c.code;
\`\`\`

1. \`FROM courses c JOIN enrollments e\` pairs each course with its enrolment rows.
2. \`WHERE e.term = '2025-autumn'\` keeps only the autumn run.
3. \`GROUP BY c.id\` makes one group per course, and \`COUNT(e.id)\` counts the enrolments in each.
4. The result starts with CS101 (4 learners), then CS310 (3), then four courses with 2 each.
:::

A second everyday question is "whose work is waiting to be graded?" In this dataset that means an autumn enrolment with no grade:

\`\`\`sql
SELECT s.name, c.code
FROM enrollments e
JOIN students s ON s.id = e.student_id
JOIN courses c ON c.id = e.course_id
WHERE e.term = '2025-autumn' AND e.grade IS NULL
ORDER BY s.name;
\`\`\`

It returns Hana Sato in DS150 and Julia Novak in CS101 (synthetic learners). Note \`IS NULL\`: writing \`grade = NULL\` never matches anything, because a comparison with \`NULL\` is unknown rather than true.

## Keeping courses with no enrolments

An inner \`JOIN\` only keeps courses that have at least one matching enrolment. A course nobody has joined yet would vanish from the report, which is exactly the course an administrator wants to see. A \`LEFT JOIN\` keeps every course and fills the enrolment columns with \`NULL\` when there is no match.

:::warning Common mistake
A common mistake is to filter the joined table in \`WHERE\`:

\`\`\`sql
SELECT c.code, COUNT(e.id) AS learners
FROM courses c
LEFT JOIN enrollments e ON e.course_id = c.id
WHERE e.term = '2026-spring'
GROUP BY c.id, c.code;
\`\`\`

For a course with no spring enrolments, \`e.term\` is \`NULL\`, so the \`WHERE\` condition removes the row and the course disappears again. Put conditions on the right-hand table **inside the \`ON\` clause**, and count \`e.id\` rather than \`*\`, because \`COUNT(*)\` would count the empty row as 1.
:::

## Real-world application

Enrolment counts per section, work awaiting grading and courses with no learners are among the first reports any school asks for. They are also the reports most often wrong, because of duplicate enrolments, \`NULL\` mistakes and inner joins that hide empty courses. Constraints prevent the first problem, and careful joins prevent the others.`,
          keyTerms: [
            {
              term: "Composite primary key",
              definition: "A primary key made of several columns, such as (user_id, section_id), which makes each combination unique.",
            },
            {
              term: "LEFT JOIN",
              definition: "A join that keeps every row from the left table, filling the right table's columns with NULL when there is no match.",
            },
            {
              term: "NULL",
              definition: "A marker for a missing or unknown value, tested with IS NULL rather than = NULL.",
            },
          ],
          exercise: {
            type: "code",
            language: "sql",
            dataset: "school",
            title: "Spring enrolments for every course",
            prompt: `Using the \`school\` dataset, list **every** course's \`code\` together with the number of enrolments it has in the term \`'2026-spring'\`. Courses with no spring enrolments must appear with **0**.

Return two columns, the course code and the count, sorted by code.`,
            starter: `SELECT code
FROM courses
ORDER BY code;`,
            solution: `SELECT c.code, COUNT(e.id) AS spring_learners
FROM courses c
LEFT JOIN enrollments e
  ON e.course_id = c.id AND e.term = '2026-spring'
GROUP BY c.id, c.code
ORDER BY c.code;`,
            orderMatters: true,
            hints: [
              "Start from courses and LEFT JOIN enrollments, so courses without matches are kept.",
              "Put the term condition inside the ON clause, not in WHERE.",
              "Count e.id, not *, so that a course with no match counts as 0.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "In the platform schema, what does PRIMARY KEY (user_id, section_id) on the enrolments table guarantee?",
              options: [
                "Enrolments are returned sorted by user",
                "A user can be enrolled in the same section only once",
                "Every section must have at least one user",
                "A user can be enrolled in only one section in total",
              ],
              answer: 1,
              feedback: [
                "Keys do not control the order of results; ORDER BY does.",
                "Correct: the combination of user and section must be unique.",
                "A primary key does not require related rows to exist.",
                "The key is the combination, so the same user can appear with many different sections.",
              ],
              explain: "A composite primary key makes each (user, section) pair unique, preventing duplicate enrolments.",
            },
            {
              type: "single",
              prompt: "Why does the submissions table allow score to be NULL?",
              options: [
                "The score belongs in the grades table, so this column is only a spare copy",
                "NULL lets the database store and search the score column faster",
                "It means submitted but not graded, which is not a score of 0",
                "NULL is treated as 0 in SQL arithmetic, so ungraded work simply counts as zero",
              ],
              answer: 2,
              feedback: [
                "The grades table holds only the single result of the grading method. Each attempt's own mark is stored in submissions.score once it has been marked.",
                "Nullability is about meaning, not speed.",
                "Correct: a missing grade and a zero grade mean very different things to a learner.",
                "NULL is not 0. Treating it as 0 would wrongly fail ungraded work.",
              ],
              explain: "NULL marks an unknown value. An ungraded submission has no score yet; it has not scored zero.",
            },
          ],
          takeaways: [
            "Constraints such as composite keys, CHECK and UNIQUE turn domain rules into guarantees.",
            "NULL means unknown or not yet set; test it with IS NULL.",
            "Use LEFT JOIN with the filter in ON, and COUNT a right-hand column, to keep rows with no matches.",
            "Simplified schemas are common; know what they cannot express before relying on them.",
          ],
          resources: [
            {
              title: "SQLite: SELECT",
              url: "https://www.sqlite.org/lang_select.html",
              note: "Official reference for joins, grouping and ordering",
            },
          ],
        },
        {
          id: "submissions-grades-completion",
          title: "Submissions, grades and completion",
          objectives: [
            "Distinguish a submission, a grade and a completion record, and explain why each is stored separately",
            "Derive a final grade from several attempts using a grading method",
            "Explain why a completion can exist without a grade, and a grade without a completion",
          ],
          body: `Three kinds of record describe what a learner has done: **submissions**, **grades** and **completions**. They are easy to blur together, and blurring them causes some of the most confusing bugs in learning platforms.

## Three records, three questions

| Record | Question it answers | Example |
|---|---|---|
| **Submission** | What did the learner hand in, and when? | Attempt 2 of the cells quiz, submitted 14 September at 10:02 |
| **Grade** | How good was it, according to whom? | 9 out of 10, graded automatically |
| **Completion** | Has the learner met the rule for this activity? | Cells quiz complete, because a passing grade was received |

Why not one record? Because they do not line up one to one:

- **Many submissions, one grade.** A quiz may allow three attempts. The gradebook needs one number, so the platform applies a **grading method**, such as "highest attempt" or "latest attempt".
- **A submission without a grade.** An essay is submitted on Monday and graded on Friday. In between, it is "awaiting grading". The score is \`null\`, not 0.
- **A completion without a grade.** Watching a video or reading a page can complete an activity. Nothing is graded.
- **A grade without a completion.** If completion requires a *passing* grade, a learner who scored 4 out of 10 has a grade but has not completed the activity.

:::example Worked example: submission status from attempts
Here are some submission records for Riverbend's cells quiz:

\`\`\`json
[
  { "userId": "learner-0042", "activityId": "act-cells-quiz", "attempt": 1, "score": 6 },
  { "userId": "learner-0042", "activityId": "act-cells-quiz", "attempt": 2, "score": 9 },
  { "userId": "learner-0042", "activityId": "act-cells-quiz", "attempt": 3, "score": 7 },
  { "userId": "learner-0043", "activityId": "act-cells-quiz", "attempt": 1, "score": null }
]
\`\`\`

An instructor's dashboard needs a status for each learner. The function below works it out:

\`\`\`javascript
function submissionStatus(submissions, userId, activityId) {
  const mine = submissions.filter(
    (s) => s.userId === userId && s.activityId === activityId
  );
  if (mine.length === 0) return "not submitted";
  if (mine.some((s) => s.score !== null)) return "graded";
  return "awaiting grading";
}
\`\`\`

- For \`learner-0042\` it returns \`"graded"\`: there are three attempts and at least one has a score.
- For \`learner-0043\` it returns \`"awaiting grading"\`: one attempt, no score yet.
- For \`learner-0044\`, who has no records, it returns \`"not submitted"\`.

A learner with one marked and one unmarked attempt also shows as \`"graded"\` here. A marking queue should instead check whether any attempt has \`score === null\`.

The order of the checks matters. Testing for "no submissions" first means the later checks can assume there is at least one.
:::

## Grading methods and why they matter

With attempts of 6, 9 and 7, learner-0042's final grade is 9 under "highest attempt" and 7 under "latest attempt". Neither is wrong; they encode different teaching intentions. "Highest" rewards the best demonstration of understanding and encourages practice. "Latest" reflects where the learner ended up, which can suit mastery checks. Many platforms let the instructor choose a method per activity. Whichever is chosen must be applied consistently, and the learner should be told which one it is before they start.

## Grades have a lifecycle too

A grade often passes through states: drafted, moderated by a second marker, then **released** to the learner. Until release, the learner should not see it, and a guardian certainly should not. That is why grades usually carry a released flag or date. The full gradebook workflow, including weighting, moderation and release, is covered in [Gradebook Workflow Design](#/course/gradebook-workflow-design).

## Events and state

Every submission, view and grade is also an *event*: something that happened at a moment in time. Many platforms record events in a log and derive states (such as "completed") from them. Event-based records support analytics and standards such as xAPI and Caliper. They are covered properly in [Learning Event Data Models](#/course/learning-event-data-models). In this course you will work with the derived state.

:::warning Common mistake
A common mistake is to treat a missing score as zero when calculating averages or completion. A learner whose essay is still in the marking pile then appears to be failing, and automated "at risk" emails go to the wrong people. Always handle \`null\` explicitly: skip it, show it as "awaiting grading", or block the calculation until grading is done.
:::

## Real-world application

When a learner says "I submitted it but the platform says I haven't completed it", one of these distinctions is usually involved. The submission exists, but completion requires a passing grade that has not been given yet, or the grade exists but has not been released. Knowing the three records lets you diagnose the complaint in minutes instead of hours.`,
          keyTerms: [
            {
              term: "Attempt",
              definition: "One of possibly several submissions a learner makes for the same activity.",
            },
            {
              term: "Grading method",
              definition: "The rule that turns several attempts into one grade, such as highest or latest attempt.",
            },
            {
              term: "Released grade",
              definition: "A grade that has been made visible to the learner after any marking and moderation.",
            },
            {
              term: "Event",
              definition: "A record that something happened at a particular time, such as a submission or a view.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Final grade from several attempts",
            prompt: `Write \`finalGrade(submissions, userId, activityId, method)\`.

- Consider only this learner's submissions for this activity that **have a score** (ignore \`score: null\`).
- If there are none, return \`null\`.
- If \`method\` is \`"highest"\`, return the highest score.
- If \`method\` is \`"latest"\`, return the score of the graded submission with the largest \`attempt\` number.`,
            starter: `const submissions = [
  { userId: "learner-0042", activityId: "act-cells-quiz", attempt: 1, score: 6 },
  { userId: "learner-0042", activityId: "act-cells-quiz", attempt: 3, score: 7 },
  { userId: "learner-0042", activityId: "act-cells-quiz", attempt: 2, score: 9 },
  { userId: "learner-0043", activityId: "act-cells-quiz", attempt: 1, score: null },
  { userId: "learner-0044", activityId: "act-cells-quiz", attempt: 1, score: 8 },
  { userId: "learner-0044", activityId: "act-cells-quiz", attempt: 2, score: null },
];

function finalGrade(submissions, userId, activityId, method) {
  // 1. keep this learner's graded submissions for this activity
  // 2. return null if there are none
  // 3. apply the grading method
  return 0;
}`,
            solution: `const submissions = [
  { userId: "learner-0042", activityId: "act-cells-quiz", attempt: 1, score: 6 },
  { userId: "learner-0042", activityId: "act-cells-quiz", attempt: 3, score: 7 },
  { userId: "learner-0042", activityId: "act-cells-quiz", attempt: 2, score: 9 },
  { userId: "learner-0043", activityId: "act-cells-quiz", attempt: 1, score: null },
  { userId: "learner-0044", activityId: "act-cells-quiz", attempt: 1, score: 8 },
  { userId: "learner-0044", activityId: "act-cells-quiz", attempt: 2, score: null },
];

function finalGrade(submissions, userId, activityId, method) {
  const graded = submissions.filter(
    (s) => s.userId === userId && s.activityId === activityId && s.score !== null
  );
  if (graded.length === 0) return null;
  if (method === "highest") return Math.max(...graded.map((s) => s.score));
  const latest = graded.reduce((a, b) => (b.attempt > a.attempt ? b : a));
  return latest.score;
}`,
            tests: [
              {
                name: "highest attempt is 9",
                check: "finalGrade(submissions, \"learner-0042\", \"act-cells-quiz\", \"highest\") === 9",
              },
              {
                name: "latest attempt is attempt 3, which scored 7 (even though it is listed second)",
                check: "finalGrade(submissions, \"learner-0042\", \"act-cells-quiz\", \"latest\") === 7",
              },
              {
                name: "a learner with only ungraded work gets null",
                check: "finalGrade(submissions, \"learner-0043\", \"act-cells-quiz\", \"highest\") === null",
              },
              {
                name: "an ungraded later attempt is ignored for latest",
                check: "finalGrade(submissions, \"learner-0044\", \"act-cells-quiz\", \"latest\") === 8",
              },
              {
                name: "a learner with no submissions gets null",
                check: "finalGrade(submissions, \"learner-0099\", \"act-cells-quiz\", \"latest\") === null",
              },
            ],
            hints: [
              "Filter on three conditions: userId, activityId and score !== null.",
              "Math.max(...array) gives the largest number in an array.",
              "For latest, don't rely on the order of the array. Use reduce to keep the submission with the larger attempt number.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "Completion for an essay requires a passing grade of 50%. A learner submitted on Monday. It is now Wednesday and the essay has not been marked.",
              prompt: "What should the platform show the learner for this activity?",
              options: [
                "Not submitted",
                "Failed, because there is no grade",
                "Complete, because the essay was submitted",
                "Submitted, awaiting grading, and not yet complete",
              ],
              answer: 3,
              feedback: [
                "The learner did submit; that record exists.",
                "A missing grade is unknown, not a fail. Treating it as a fail is a classic bug.",
                "Submission alone does not meet a passing-grade completion rule.",
                "Correct: the submission exists, the grade does not, and completion depends on the grade.",
              ],
              explain: "Submission, grade and completion are separate records. Here only the submission exists, so the activity is awaiting grading and not complete.",
            },
            {
              type: "multi",
              prompt: "Which situations show why submissions, grades and completions are stored separately? Select all that apply.",
              options: [
                "Watching a video completes an activity without any grade",
                "A quiz allows three attempts but the gradebook needs one grade",
                "Each activity has one submission, so one row can hold the submission, grade and completion",
                "A learner scores 4 out of 10 where completion needs 6, so has a grade but no completion",
                "A learner changes their display name partway through the course",
              ],
              answers: [0, 1, 3],
              feedback: [
                "Correct: completion can come from viewing alone.",
                "Correct: many submissions map to one grade through a grading method.",
                "This is the misconception the separate records prevent: attempts, grades and completion do not line up one to one.",
                "Correct: a grade exists, but the completion rule is not met.",
                "A name change concerns the user record, not how submissions, grades and completions relate.",
              ],
              explain: "The three records do not line up one to one, so each must be stored and reasoned about separately.",
            },
          ],
          takeaways: [
            "A submission records what was handed in, a grade records how good it was, and a completion records whether a rule was met.",
            "A grading method such as highest or latest turns several attempts into one grade.",
            "A null score means awaiting grading, never zero.",
            "Grades often need releasing before learners or guardians can see them.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "A school teaches Year 9 Science to four classes this year using the same content. How should this be modelled?",
            options: [
              "One course with four sections, each with its own enrolments",
              "One course with one big list of all learners",
              "Four separate courses with copied content",
              "Four organisations, one per class",
            ],
            answer: 0,
            feedback: [
              "Correct: the content lives once on the course, and each class is a section with its own people.",
              "One list cannot tell the classes, teachers or dates apart.",
              "Copying the content means every correction must be made four times.",
              "Organisations represent institutions, not classes.",
            ],
            explain: "Courses hold content; sections hold runs of the course with their own people, dates and teachers.",
          },
          {
            type: "code",
            language: "javascript",
            prompt: "Complete the filter so that it keeps only active enrolments for the given user.",
            code: "const mine = enrolments.filter((e) => e.userId === userId && e.status === ____);",
            accept: ["\"active\"", "'active'"],
            explain: "Withdrawn or completed enrolments must be excluded, so the filter compares status with the string \"active\".",
          },
          {
            type: "debug",
            language: "sql",
            prompt: "This query should list every course with its number of spring enrolments, including courses with none. Click the line that causes courses with no spring enrolments to disappear.",
            code: `SELECT c.code, COUNT(e.id) AS learners
FROM courses c
LEFT JOIN enrollments e ON e.course_id = c.id
WHERE e.term = '2026-spring'
GROUP BY c.id, c.code;`,
            answerLine: 4,
            fix: "Delete this WHERE line and move the condition into the join: LEFT JOIN enrollments e ON e.course_id = c.id AND e.term = '2026-spring'",
            explain: "For a course with no spring enrolments, e.term is NULL, so the WHERE condition removes the row. Moving the condition into ON keeps the course with a count of 0.",
          },
          {
            type: "multi",
            prompt: "Which constraints in the platform schema protect data quality? Select all that apply.",
            options: [
              "PRIMARY KEY (user_id, section_id) on enrolments",
              "ORDER BY in a reporting query",
              "UNIQUE (user_id, activity_id, attempt) on submissions",
              "CHECK (role IN ('learner', 'instructor', 'ta'))",
              "An index on submissions (activity_id) for faster lookups",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Correct: it prevents duplicate enrolments.",
              "ORDER BY only sorts a query's results; it does not protect stored data.",
              "Correct: it prevents two records for the same attempt.",
              "Correct: it rejects role names the permission code would not recognise.",
              "A plain index speeds up lookups but rejects nothing, so it does not protect data quality.",
            ],
            explain: "Keys, CHECK and UNIQUE constraints are enforced on every write. ORDER BY affects only how results are displayed, and a plain index only affects speed.",
          },
          {
            type: "fill",
            prompt: "In SQL, you find ungraded rows with grade IS ____ rather than grade = NULL.",
            accept: ["NULL"],
            explain: "Any comparison with NULL using = is unknown rather than true, so it never matches. IS NULL tests for a missing value.",
          },
          {
            type: "scenario",
            scenario: "A learner made three quiz attempts scoring 5, 8 and 6, in that order. The activity uses the \"latest attempt\" grading method.",
            prompt: "What is the learner's grade for the activity?",
            options: ["5", "6", "6.33, the average", "8"],
            answer: 1,
            feedback: [
              "5 is the first attempt.",
              "Correct: the latest attempt scored 6.",
              "Averaging is a different method, not the one configured.",
              "8 would be the result of the highest-attempt method.",
            ],
            explain: "The grading method decides which attempt counts. Under latest attempt, the most recent graded attempt is used.",
          },
          {
            type: "short",
            prompt: "Explain why treating a missing (null) score as zero is dangerous in a learning platform. Give one concrete consequence.",
            modelAnswer: "A null score means the work has not been graded yet, not that it scored zero. Treating it as zero makes learners whose work is still being marked look as if they are failing: averages drop, completion rules based on grades fail, and automated at-risk alerts or emails can go to learners who have done nothing wrong.",
            keyPoints: [
              "Null means not graded yet or unknown, which differs from zero",
              "It distorts averages or completion",
              "A concrete consequence, such as wrong at-risk alerts or a learner appearing to fail",
            ],
            explain: "Handling null explicitly keeps reports, completion and alerts truthful.",
          },
        ],
      },
    },
    {
      id: "platform-architecture",
      title: "How a learning platform is built",
      summary: "The parts of a learning platform, what happens on a single request, and the background jobs and integrations that connect it to other systems.",
      lessons: [
        {
          id: "inside-the-platform",
          title: "Inside a learning platform: the architecture",
          objectives: [
            "Name the main components of a learning platform and the job of each",
            "Explain why files, background work and identity are handled outside the main request path",
            "Read and draw a simple architecture diagram for a learning platform",
          ],
          body: `From the outside, a learning platform looks like one website. Inside, it is a set of cooperating parts, each chosen for a particular job. Knowing those parts lets you reason about performance problems, outages, integration projects and the questions vendors cannot easily answer.

## The components

\`\`\`text
                 +---------------------------+
  Learners,      |  Clients                  |
  instructors -->|  web app, mobile app      |
                 +-------------+-------------+
                               | HTTPS (JSON or HTML)
                 +-------------v-------------+      +----------------------+
                 |  API / application server |<---->|  Identity provider   |
                 |  business rules,          |      |  (SSO: sign-in once) |
                 |  permissions, completion  |      +----------------------+
                 +--+----------+----------+--+
                    |          |          |
          +---------v--+  +----v-----+  +-v------------------+
          |  Database  |  |  File    |  |  Job queue         |
          |  courses,  |  |  storage |  |  -> workers:       |
          |  enrolments|  |  uploads,|  |  notifications,    |
          |  grades    |  |  video   |  |  sync, reports     |
          +------------+  +----------+  +--+-----------------+
                                           |
                            +--------------v----------------+
                            |  Integrations                 |
                            |  SIS rostering, LTI tools,    |
                            |  video platform, email        |
                            +-------------------------------+
\`\`\`

**Clients.** The web app in a browser and, often, a mobile app. They display pages and send requests. They never decide what a user is allowed to do, because anything running on a user's device can be changed by that user.

**API and application server.** The heart of the platform. It receives every request, works out who is asking, checks permissions, applies rules such as completion and release conditions, reads and writes data, and returns a response. An API (application programming interface) is the set of requests the server accepts. Moodle, for example, is built in PHP and typically runs on a web server such as Apache with PostgreSQL, MySQL or MariaDB behind it.

**Database.** Usually relational, holding the domain model from Module 2: courses, sections, enrolments, submissions, grades and completions. It is the platform's memory of record for teaching data.

**File and content storage.** Uploaded essays, PDFs, images and video. These are large and are read far more often than they change, so they are kept in file or object storage rather than inside database rows, and are often served through a content delivery network (CDN) close to the learner.

**Authentication and single sign-on (SSO).** *Authentication* answers "who are you?". In schools and universities, sign-in is often delegated to the institution's **identity provider**, using standards such as SAML or OpenID Connect. The learner signs in once and the platform trusts the identity provider's answer. The platform still decides *authorisation*, "what may you do?", itself.

**Background jobs.** Work that should not make a user wait: sending notifications, syncing rosters, generating large reports, processing uploaded video. The server puts a job on a **queue**, and separate **worker** processes take jobs off the queue and run them.

**Integrations.** Connections to other systems: the student information system for rosters and grades, external tools launched from inside a course, a video platform, an email service.

## Why split things this way?

Each part has different needs. The database must be correct and consistent. File storage must handle large files cheaply. Background workers must be able to retry when an email provider is slow, without the learner waiting. The identity provider is run by the institution, which means one password policy and one place to switch off a leaver's account. Splitting the system lets each part be scaled, secured and repaired separately.

:::warning Common mistake
A common mistake is to check permissions only in the client, for example by hiding the "Grade" button from learners. Anyone can send a request directly to the API without the button. Every permission must be checked on the server, for every request. Hiding buttons improves the interface; it is not security.
:::

:::example Worked example: diagnosing "the platform is slow"
Riverbend's teachers report that the platform is slow every Monday at 9:00. Using the diagram, you can ask targeted questions:

1. Are *pages* slow, or only *video*? Slow video with fast pages points at file storage or the CDN.
2. Does the slowdown match a scheduled job, such as a large weekly report running on the same server that answers requests? Moving it to a background worker separates the load.
3. Is sign-in slow? Then the bottleneck may be the identity provider, which the school's IT team, not the LMS vendor, controls.

In this case the weekly progress report was running inside the request path when the head of year opened it. Moving it into a background job that emails a link when ready fixed the Monday slowdown.
:::

## Real-world application

When you evaluate a hosted platform, the vendor runs all of these components for you. When you self-host, your team runs them. Either way, the diagram tells you what can fail, who is responsible for it, and which questions to ask, which you will use in Module 5.`,
          keyTerms: [
            {
              term: "API",
              definition: "Application programming interface: the set of requests a server accepts and the responses it returns.",
            },
            {
              term: "Identity provider",
              definition: "The system that authenticates users and tells other systems who they are, enabling single sign-on.",
            },
            {
              term: "Authorisation",
              definition: "Deciding what an authenticated user is allowed to do.",
            },
            {
              term: "Job queue",
              definition: "A list of background tasks waiting for worker processes to run them.",
            },
            {
              term: "CDN",
              definition: "Content delivery network: servers spread out geographically that serve files close to the user.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Which component handles it?",
            prompt: "Sort each responsibility into the component of the platform that should handle it.",
            categories: [
              "Client",
              "API / application server",
              "Data and file storage",
              "Background jobs",
              "Identity provider",
            ],
            items: [
              {
                text: "Displaying the course page and the learner's progress bar",
                category: "Client",
              },
              {
                text: "Deciding whether this user may grade this submission",
                category: "API / application server",
              },
              {
                text: "Applying the completion rule when a quiz is submitted",
                category: "API / application server",
              },
              {
                text: "Keeping enrolment and grade records",
                category: "Data and file storage",
              },
              {
                text: "Holding a 400 MB lecture video for streaming",
                category: "Data and file storage",
              },
              {
                text: "Sending 600 deadline reminder emails tonight, retrying if the mail service is slow",
                category: "Background jobs",
              },
              {
                text: "Checking a learner's password and multi-factor code once for all school systems",
                category: "Identity provider",
              },
            ],
            explain: "Clients display; the server decides and enforces rules; storage keeps records and files; background jobs do slow or retryable work; the identity provider authenticates users so the platform does not have to manage passwords.",
          },
          check: [
            {
              type: "single",
              prompt: "Why must a learning platform check permissions on the server even if the client hides buttons a user should not press?",
              options: [
                "The server must draw every button so that it can hide the right ones",
                "Clients cannot store the permission list securely, so they forget it between pages",
                "Requests can be sent straight to the API, bypassing the interface",
                "Hidden buttons still load their code, which slows the page down",
              ],
              answer: 2,
              feedback: [
                "Which buttons are drawn is a display choice; the server must still enforce the rule on every request.",
                "Clients can store data; the real issue is that anything on the client can be bypassed or modified.",
                "Correct: the client runs on the user's device and can be bypassed or modified.",
                "Performance is not the reason; security is.",
              ],
              explain: "Only the server is under the platform's control, so it must enforce every permission on every request.",
            },
            {
              type: "scenario",
              scenario: "When an instructor clicks \"Export all grades\" for a 2,000-learner course, the page spins for three minutes and sometimes times out.",
              prompt: "Which architectural change best fixes this?",
              options: [
                "Raise the server timeout to ten minutes so the export can finish",
                "Move the export into the browser, which can build the file from the course page's data",
                "Cache the export file so the second click returns instantly",
                "Run the export as a background job and send a download link when ready",
              ],
              answer: 3,
              feedback: [
                "A longer timeout keeps the instructor waiting and ties up a server worker for minutes.",
                "The browser would need every learner's grades, which is slow and exposes data unnecessarily.",
                "Caching helps only repeat requests; the first export still blocks the instructor and may time out.",
                "Correct: slow work belongs in a background job so the request returns quickly.",
              ],
              explain: "Background jobs keep slow work out of the request a user is waiting on and can retry safely.",
            },
          ],
          takeaways: [
            "A platform has clients, an API server, a database, file storage, an identity provider, background jobs and integrations.",
            "The server decides and enforces every permission; the client only displays.",
            "Large files live in file storage, often behind a CDN, not in database rows.",
            "Slow or retryable work goes on a queue for background workers.",
          ],
          resources: [
            {
              title: "Client-Server overview (MDN)",
              url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview",
              note: "How browsers and servers cooperate",
            },
            {
              title: "How OpenID Connect works (OpenID Foundation)",
              url: "https://openid.net/developers/how-connect-works/",
              note: "Background on one common single sign-on standard",
            },
          ],
        },
        {
          id: "opening-a-lesson",
          title: "What happens when a learner opens a lesson",
          objectives: [
            "Trace the request flow from a learner's click to a rendered lesson",
            "Explain the difference between 401, 403 and 404 responses in a platform",
            "Identify where authentication, authorisation, release conditions and tracking happen",
          ],
          body: `Clicking a lesson link feels instant, but the platform does a surprising amount of work in that moment. Tracing one request end to end is the best way to understand how the components fit together, and it is the first thing you do when something goes wrong.

## The request flow

Amara (synthetic, \`learner-0042\`) clicks "Inside a cell" in Year 9 Science.

1. **The browser sends a request.** It asks the server for the activity over HTTPS, for example \`GET /api/activities/act-cells-video\`, and includes her session cookie, which shows that she signed in earlier.
2. **Authentication.** The server looks up the session. If there is no valid session, it answers **401 Unauthorized**, and the client sends her to sign in, possibly through the school's identity provider.
3. **Load the activity.** The server reads the activity and its course from the database. If the id does not exist, it answers **404 Not Found**.
4. **Authorisation.** Is she enrolled, with an active status, in a section of this course, in a role that may view activities? If not, **403 Forbidden**.
5. **Release conditions.** Is the activity available yet? It may have a start date or a prerequisite. If not, the server refuses and explains when or how it will open.
6. **Prepare content.** The server gathers the activity's details and a URL for the video in file storage, often a time-limited link served by a CDN.
7. **Record tracking.** It records a "viewed" event and, if the completion rule is "view", marks the activity complete.
8. **Respond.** It returns HTML or JSON with **200 OK**.
9. **Render and stream.** The browser displays the page and fetches the video directly from file storage or the CDN, not through the application server.
10. **Follow-up work.** If her completion unlocked the next activity, a background job may notify her later.

The order of steps 2 to 5 matters. Authentication comes first because nothing else can be decided without knowing who is asking. Authorisation comes before content is prepared, so unauthorised users never receive it.

:::example Worked example: the server side in code
This simplified handler sketches steps 2 to 8 using in-memory data instead of a real database. It leaves out the role check in step 4, prerequisites in step 5 and completion marking in step 7:

\`\`\`javascript
function openActivity(request, db) {
  const user = db.sessions[request.sessionId];
  if (!user) return { status: 401, body: "Please sign in" };

  const activity = db.activities[request.activityId];
  if (!activity) return { status: 404, body: "Activity not found" };

  const enrolled = db.enrolments.some(
    (e) =>
      e.userId === user.id &&
      e.status === "active" &&
      db.sections[e.sectionId].courseId === activity.courseId
  );
  if (!enrolled) return { status: 403, body: "You are not enrolled in this course" };

  if (activity.availableFrom > request.now) {
    return { status: 403, body: "Available from " + activity.availableFrom };
  }

  db.events.push({ userId: user.id, activityId: activity.id, verb: "viewed", at: request.now });
  return { status: 200, body: { title: activity.title, videoUrl: activity.videoUrl } };
}
\`\`\`

With Amara's valid session, an active enrolment in section 9B and a \`now\` of \`"2026-09-14T10:02:00Z"\`, the handler returns status 200 and adds one "viewed" event. With an unknown session id it returns 401 before touching anything else. If \`now\` is earlier than \`availableFrom\`, it returns 403 with the opening date.

The date comparison works because both values are ISO 8601 strings in the same format and time zone, which sort in time order. Real platforms compare parsed dates and store times in UTC.
:::

## 401, 403 and 404 in plain words

| Status | Meaning | Platform example |
|---|---|---|
| **401 Unauthorized** | "I don't know who you are" (despite its name, it is about authentication) | Session expired overnight |
| **403 Forbidden** | "I know who you are, and you may not do this" | Not enrolled in the course, or activity not yet released |
| **404 Not Found** | "There is nothing here" | Activity deleted or a mistyped link |

Getting these right matters for support. A learner who sees "not found" when the real problem is "not yet released" will assume the course is broken.

HTTP also lets a server answer 404 instead of 403, to hide that something exists. Some systems do this for sensitive resources. In this course, the platform's convention is 403 when a signed-in user may not open an activity.

:::warning Common mistake
A common mistake is to record the "viewed" event, or mark completion, *before* checking authorisation and release conditions. Then a learner who opens a locked activity, or a user who is not enrolled, gets tracking records for content they never saw, and completion reports become untrustworthy. Track only after every check has passed.
:::

## Real-world application

When a learner reports "I can't open the lesson", walk this flow. Can they sign in (401)? Does the activity exist (404)? Are they actively enrolled in the right section (403)? Is it released yet? Most access problems are enrolment or release problems, not bugs.`,
          keyTerms: [
            {
              term: "Session",
              definition: "The server's record that a user has signed in, usually identified by a cookie sent with each request.",
            },
            {
              term: "401 Unauthorized",
              definition: "An HTTP status meaning the request lacks valid authentication.",
            },
            {
              term: "403 Forbidden",
              definition: "An HTTP status meaning the user is known but not allowed to perform the action.",
            },
            {
              term: "Request flow",
              definition: "The sequence of steps a system performs to answer one request.",
            },
          ],
          exercise: {
            type: "order",
            title: "Put the request flow in order",
            prompt: "A learner clicks a lesson link. Put the platform's steps in the order they should happen.",
            items: [
              "The browser sends a request with the learner's session cookie",
              "The server checks the session to find out who is asking",
              "The server loads the activity and its course",
              "The server checks the learner is actively enrolled with permission to view",
              "The server checks the activity's release conditions",
              "The server records a viewed event and applies the completion rule",
              "The server responds and the browser renders the lesson and streams the video",
            ],
            explain: "Identity comes first, then the thing being requested, then permission and availability. Tracking happens only after every check passes, and the response comes last.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A learner signed in on Monday. On Thursday they click a lesson link and the platform answers with status 401.",
              prompt: "What is the most likely cause?",
              options: [
                "Their session has expired, so they are no longer signed in",
                "The lesson was deleted on Wednesday, so the link no longer points anywhere",
                "They were removed from the course since Monday, so access is refused",
                "The video file is too large for the browser to load over their connection",
              ],
              answer: 0,
              feedback: [
                "Correct: 401 is about authentication. Signing in again should fix it.",
                "A deleted lesson produces 404.",
                "Losing enrolment produces 403: the server knows who they are but refuses.",
                "File size problems do not produce a 401, which is about authentication.",
              ],
              explain: "401 means the request carries no valid authentication, which is typical after a session expires.",
            },
            {
              type: "single",
              prompt: "Why should the viewed event be recorded only after authorisation and release checks pass?",
              options: [
                "Events can only be stored once the video has started playing in the browser",
                "Otherwise tracking would record views of content the learner was refused",
                "Recording the view first avoids losing the event if the later checks fail",
                "The database rejects event rows written before the response has a 200 status",
              ],
              answer: 1,
              feedback: [
                "Events can be stored at any time; the question is when they are true.",
                "Correct: recording first would make tracking and completion data untrustworthy.",
                "If a later check fails, nothing was viewed, so there is no event to lose.",
                "Databases know nothing about HTTP status codes.",
              ],
              explain: "Tracking records claim that a learner engaged with content, so they must be written only when access was actually granted.",
            },
          ],
          takeaways: [
            "A request flows through authentication, loading, authorisation, release checks, content preparation, tracking and response.",
            "401 means unknown user, 403 means known but not allowed, and 404 means nothing there.",
            "Record tracking and completion only after every check has passed.",
            "Large media is usually streamed directly from file storage or a CDN, not through the application server.",
          ],
          resources: [
            {
              title: "An overview of HTTP (MDN)",
              url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview",
              note: "Requests, responses and status codes",
            },
          ],
        },
        {
          id: "integrations-and-background-jobs",
          title: "Integrations and background jobs",
          objectives: [
            "Describe the common integrations of a learning platform: rostering, SSO, external tools and video",
            "Explain why notifications and syncs run as background jobs",
            "Implement an idempotent reminder job that never sends the same reminder twice",
          ],
          body: `No learning platform stands alone. It receives people from the student information system, trusts sign-in from an identity provider, launches tools built by other companies, and sends messages through email services. Much of this work happens in the background, on a schedule, without anyone clicking anything.

## The common integrations

**Rostering from the SIS.** Learners, classes and enrolments should not be typed into the LMS by hand. A rostering integration copies them from the student information system, the system of record. 1EdTech's **OneRoster** standard defines a way to exchange this data: its rostering service covers users, classes, courses and enrolments, and its gradebook service lets results flow back. Rostering usually runs on a schedule, such as nightly, or whenever the SIS reports a change.

**Single sign-on.** As you saw in the architecture lesson, the institution's identity provider authenticates users, and the platform trusts the result.

**External tools.** A course may launch a simulation, a coding environment or a publisher's quiz. 1EdTech's **LTI** (Learning Tools Interoperability) standard defines how a platform launches an external tool and tells it, securely, who the user is and which course they came from, so the user does not sign in again. Its current core version, LTI 1.3, uses a security framework based on OAuth 2 and JSON Web Tokens. The details, along with content packaging standards, are covered in [Learning Content Interoperability](#/course/learning-content-interoperability).

**Video.** Video is usually handled by a specialist platform or service that converts uploads into streaming formats, stores captions and serves the files. The LMS embeds the player and may receive viewing data back.

## Why background jobs?

Picture the nightly reminder run at Riverbend: for every activity due in the next 48 hours, remind every learner who has not completed it. That might mean hundreds of emails. Doing this inside a web request would be slow and fragile. A background job:

- runs **on a schedule** or when triggered, without a user waiting;
- can **retry** when the email service is briefly unavailable;
- can be **spread across workers** when the volume grows.

Retries create a new risk. If a job sends 300 emails, crashes, and is retried, learners may get the same reminder twice. Jobs must be **idempotent**: running them again must not repeat effects that already happened. The usual technique is to record a key for every action taken, such as \`learner-0042:act-essay\`, and skip any action whose key is already recorded. Sending and recording are two separate steps, so a crash between them can still repeat one message. Record the key as soon as the send succeeds. If the receiving service accepts an idempotency key, pass yours so that it can reject the repeat.

:::example Worked example: deciding who gets a reminder
Suppose \`now\` is \`2026-09-30T18:00:00Z\` and the job considers these activities:

| Activity | Due | In the 48-hour window? |
|---|---|---|
| act-quiz | 1 October, 09:00 | Yes, 15 hours away |
| act-essay | 2 October, 17:00 | Yes, 47 hours away |
| act-poster | 9 October, 17:00 | No, too far ahead |
| act-old | 30 September, 17:00 | No, already past |

For each activity in the window, each learner gets a reminder unless they have completed the activity or a reminder with the same key was already sent. Converting the dates with \`Date.parse\` turns them into milliseconds, so the comparison is ordinary arithmetic:

\`\`\`javascript
const HOUR = 60 * 60 * 1000;
const now = Date.parse("2026-09-30T18:00:00Z");
const due = Date.parse("2026-10-02T17:00:00Z");
const inWindow = due > now && due <= now + 48 * HOUR;
\`\`\`

Here \`inWindow\` is \`true\`: the essay is due 47 hours from now.
:::

:::warning Common mistake
A common mistake is to make reminders noisy: every activity, every learner, every night, including people who have already finished. Learners learn to ignore the messages, and the reminders that matter get lost. Remind only people who still need to act, respect their notification preferences, and never send the same reminder twice.
:::

## Proportionate tracking

Integrations and jobs make it easy to collect more data than you need. A reminder job needs due dates and completion status, not a learner's every click. Collect what supports learning and the platform's duties, and nothing more. The ethics and law of learner data are covered in [Privacy-Aware Learning Analytics](#/course/privacy-aware-learning-analytics).

## Real-world application

Many "the LMS is wrong" tickets are integration problems in disguise: a learner missing from a class because the nightly roster sync failed, or a grade missing from the SIS because the grade-return job rejected it. When you investigate, check the job logs and the last successful sync time before you look at the LMS itself.`,
          keyTerms: [
            {
              term: "Rostering",
              definition: "Keeping a platform's users, classes and enrolments in sync with the system of record.",
            },
            {
              term: "OneRoster",
              definition: "A 1EdTech standard for exchanging rosters and grades between student systems and learning applications.",
            },
            {
              term: "LTI",
              definition: "Learning Tools Interoperability: a 1EdTech standard for securely launching external tools from a learning platform.",
            },
            {
              term: "Idempotent",
              definition: "Describes an operation that has the same effect whether it runs once or several times.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "An idempotent reminder job",
            prompt: `Write \`remindersToSend(activities, learners, completions, sent, nowIso)\`. It returns an array of \`{ userId, activityId }\` objects, one for each learner and activity where:

- the activity is due **after** now and **no more than 48 hours** after now (exactly 48 hours counts);
- the learner has **not** completed the activity (no matching record in \`completions\`);
- no reminder has been sent already: \`sent\` holds keys such as \`"learner-0045:act-quiz"\`.

Sort the result by \`userId\`, then by \`activityId\`.`,
            starter: `const HOUR = 60 * 60 * 1000;
const activities = [
  { id: "act-essay", dueAt: "2026-10-02T17:00:00Z" },
  { id: "act-quiz", dueAt: "2026-10-01T09:00:00Z" },
  { id: "act-poster", dueAt: "2026-10-09T17:00:00Z" },
  { id: "act-old", dueAt: "2026-09-30T17:00:00Z" },
  { id: "act-edge", dueAt: "2026-10-02T18:00:00Z" },
];
const learners = ["learner-0045", "learner-0042", "learner-0043"];
const completions = [{ userId: "learner-0043", activityId: "act-essay" }];
const sent = ["learner-0045:act-quiz"];
const now = "2026-09-30T18:00:00Z";

function remindersToSend(activities, learners, completions, sent, nowIso) {
  const reminders = [];
  // For each activity due in the window, add a reminder for each learner
  // who has not completed it and has not already been reminded.
  return reminders;
}`,
            solution: `const HOUR = 60 * 60 * 1000;
const activities = [
  { id: "act-essay", dueAt: "2026-10-02T17:00:00Z" },
  { id: "act-quiz", dueAt: "2026-10-01T09:00:00Z" },
  { id: "act-poster", dueAt: "2026-10-09T17:00:00Z" },
  { id: "act-old", dueAt: "2026-09-30T17:00:00Z" },
  { id: "act-edge", dueAt: "2026-10-02T18:00:00Z" },
];
const learners = ["learner-0045", "learner-0042", "learner-0043"];
const completions = [{ userId: "learner-0043", activityId: "act-essay" }];
const sent = ["learner-0045:act-quiz"];
const now = "2026-09-30T18:00:00Z";

function remindersToSend(activities, learners, completions, sent, nowIso) {
  const start = Date.parse(nowIso);
  const reminders = [];
  for (const activity of activities) {
    const due = Date.parse(activity.dueAt);
    if (due <= start || due > start + 48 * HOUR) continue;
    for (const userId of learners) {
      const done = completions.some((c) => c.userId === userId && c.activityId === activity.id);
      const alreadySent = sent.includes(userId + ":" + activity.id);
      if (!done && !alreadySent) reminders.push({ userId, activityId: activity.id });
    }
  }
  return reminders.sort(
    (a, b) => a.userId.localeCompare(b.userId) || a.activityId.localeCompare(b.activityId)
  );
}`,
            tests: [
              {
                name: "returns seven reminders for the sample data",
                check: "remindersToSend(activities, learners, completions, sent, now).length === 7",
              },
              {
                name: "skips learners who completed the activity",
                check: "!remindersToSend(activities, learners, completions, sent, now).some((r) => r.userId === \"learner-0043\" && r.activityId === \"act-essay\")",
              },
              {
                name: "never repeats a reminder that was already sent",
                check: "!remindersToSend(activities, learners, completions, sent, now).some((r) => r.userId === \"learner-0045\" && r.activityId === \"act-quiz\")",
              },
              {
                name: "ignores past and far-future activities but includes exactly 48 hours",
                check: "(() => { const r = remindersToSend(activities, learners, completions, sent, now); return !r.some((x) => x.activityId === \"act-old\" || x.activityId === \"act-poster\") && r.filter((x) => x.activityId === \"act-edge\").length === 3; })()",
              },
              {
                name: "sorts by userId, then activityId",
                check: "JSON.stringify(remindersToSend(activities, learners, completions, sent, now).slice(0, 3)) === JSON.stringify([{ userId: \"learner-0042\", activityId: \"act-edge\" }, { userId: \"learner-0042\", activityId: \"act-essay\" }, { userId: \"learner-0042\", activityId: \"act-quiz\" }])",
              },
            ],
            hints: [
              "Convert dates with Date.parse so you can compare milliseconds. The window is due > now and due <= now + 48 * HOUR.",
              "Build the idempotency key with userId + \":\" + activity.id and check it with sent.includes(key).",
              "Sort with a compare function: compare userId with localeCompare, and if that gives 0, compare activityId.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A reminder job crashed halfway through and was restarted. What property stops learners receiving the same reminder twice?",
              options: [
                "Automatic retries, so a failed run always finishes",
                "Parallel workers, so each one handles fewer learners",
                "Idempotency, so sends already recorded are skipped",
                "A longer timeout, so slow sends have time to finish",
              ],
              answer: 2,
              feedback: [
                "Retries get the job finished, but a retry with no record of earlier sends is what causes the repeats.",
                "Splitting the work makes the run faster. A restarted worker would still resend its share unless sends are recorded.",
                "Correct: an idempotent job records what it has done and skips it on a rerun.",
                "A longer timeout may prevent some failures, but it does nothing about messages sent before a crash.",
              ],
              explain: "Idempotent jobs can be retried safely because a rerun skips the sends already recorded. A crash between sending and recording can still repeat one message, so record each key as soon as the send succeeds.",
            },
            {
              type: "scenario",
              scenario: "A new learner joined Year 9 on Monday. On Tuesday morning she still cannot see the Year 9 Science course, although the school office has added her to the class in the SIS.",
              prompt: "Where should you look first?",
              options: [
                "The video platform's storage settings",
                "The learner's browser settings, since cached pages can hide newly added courses",
                "The course's completion criteria, which may be blocking her from opening it",
                "The rostering sync from the SIS: did last night's run include her?",
              ],
              answer: 3,
              feedback: [
                "Video storage does not decide which courses she can see.",
                "Course visibility depends on enrolment, which comes from rostering; a cached page would refresh after signing in again.",
                "Completion criteria apply after she can access the course.",
                "Correct: her enrolment should arrive through rostering, so a failed or partial sync is the likeliest cause.",
              ],
              explain: "Enrolments come from the SIS through rostering. If the SIS is right and the LMS is wrong, check the sync job.",
            },
          ],
          takeaways: [
            "Rostering (for example with OneRoster) brings people and enrolments from the SIS; grades can flow back.",
            "LTI launches external tools securely without a second sign-in.",
            "Notifications and syncs run as background jobs that can retry and scale.",
            "Background jobs must be idempotent, and notifications should go only to people who need to act.",
          ],
          resources: [
            {
              title: "OneRoster (1EdTech)",
              url: "https://www.1edtech.org/standards/oneroster",
              note: "The rostering and gradebook exchange standard",
            },
            {
              title: "Learning Tools Interoperability (1EdTech)",
              url: "https://www.1edtech.org/standards/lti",
              note: "The external tool launch standard",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "order",
            prompt: "Put these checks in the order a platform should perform them when a learner requests an activity.",
            items: [
              "Authenticate: find out who is asking from the session",
              "Load the requested activity and its course",
              "Authorise: confirm an active enrolment and permission to view",
              "Check release conditions such as the start date",
              "Record the viewed event",
            ],
            explain: "Identity first, then the resource, then permission and availability; tracking only after everything has passed.",
          },
          {
            type: "single",
            prompt: "Where should a 300 MB lecture recording normally be stored?",
            options: [
              "In file or object storage, served through a CDN",
              "In the learner's browser",
              "Inside the job queue",
              "In a database row alongside the activity",
            ],
            answer: 0,
            feedback: [
              "Correct: file storage handles large files cheaply, and a CDN serves them close to learners.",
              "Browsers cache files, but they are not where the platform keeps them.",
              "A queue holds jobs, not content.",
              "Large files in database rows make backups and queries slow and expensive.",
            ],
            explain: "Large, rarely changing files belong in file storage, with the database holding only a reference to them.",
          },
          {
            type: "multi",
            prompt: "Which tasks are good candidates for background jobs? Select all that apply.",
            options: [
              "Converting an uploaded video into streaming formats",
              "Saving a learner's quiz answer when they click Submit",
              "Syncing class lists from the SIS every night",
              "Checking whether the current user may open this page",
            ],
            answers: [0, 2],
            feedback: [
              "Correct: video processing is slow and can run after the upload.",
              "The learner needs to know their answer was saved, so this belongs in the request; follow-up work such as emails can be queued.",
              "Correct: scheduled syncs run without anyone waiting.",
              "The permission check must happen inside the request, before responding.",
            ],
            explain: "Slow, scheduled or retryable work belongs in background jobs. Permission checks and saving the learner's own submission belong in the request path.",
          },
          {
            type: "scenario",
            scenario: "A learner who is not enrolled in Year 10 History pastes a link to one of its activities into the browser.",
            prompt: "Under this course's convention, which response should the platform give?",
            options: ["404 Not Found", "403 Forbidden", "401 Unauthorized", "200 OK with the content"],
            answer: 1,
            feedback: [
              "Some systems send 404 to hide that an activity exists. This course's convention is 403, so that support staff are not misled.",
              "Correct: the user is known but not allowed to view this activity.",
              "401 is for requests without valid authentication; this learner is signed in.",
              "Returning the content would bypass enrolment-based authorisation.",
            ],
            explain: "403 means the server knows who the user is and refuses the action.",
          },
          {
            type: "fill",
            prompt: "The 1EdTech standard for launching external tools from a learning platform without a second sign-in is abbreviated ____.",
            accept: ["LTI"],
            explain: "Learning Tools Interoperability (LTI) defines secure tool launches; its current core version is LTI 1.3.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "This handler should refuse users who are not enrolled. Click the line with the bug.",
            code: `function openActivity(request, db) {
  const user = db.sessions[request.sessionId];
  if (!user) return { status: 401, body: "Please sign in" };
  const activity = db.activities[request.activityId];
  if (!activity) return { status: 404, body: "Activity not found" };
  const enrolled = isEnrolled(db, user.id, activity.courseId);
  if (enrolled) return { status: 403, body: "You are not enrolled" };
  return { status: 200, body: activity.title };
}`,
            answerLine: 7,
            fix: "  if (!enrolled) return { status: 403, body: \"You are not enrolled\" };",
            explain: "The condition is inverted: enrolled users are refused and everyone else is let in. It must refuse when enrolled is false.",
          },
          {
            type: "short",
            prompt: "Explain why a reminder-email job must be idempotent, and describe one way to make it so.",
            modelAnswer: "Background jobs are retried when they fail or crash partway through. If the job is not idempotent, a retry sends reminders again to people who already received them. To make it idempotent, record a key for each reminder sent, such as the learner id plus the activity id, and skip any reminder whose key is already recorded.",
            keyPoints: [
              "Jobs can be retried or rerun after a failure",
              "Without idempotency, learners receive duplicate messages",
              "Record a key per action, such as learner and activity, and skip keys already recorded",
            ],
            explain: "Idempotency makes retries safe, which is what makes background jobs reliable.",
          },
        ],
      },
    },
    {
      id: "platform-rules",
      title: "Progress, completion and permissions",
      summary: "The rules at the heart of every platform, implemented and tested in JavaScript: completion criteria, progress, release conditions and role-based permissions.",
      lessons: [
        {
          id: "completion-criteria",
          title: "Completion criteria: when is an activity done?",
          objectives: [
            "Describe the common types of activity completion criteria",
            "Combine several criteria so that all must be met",
            "Implement a completion check that distinguishes complete, incomplete and untracked activities",
          ],
          body: `"Done" sounds obvious until you have to write it down. Did the learner finish the video, or just open it? Is a quiz complete when it is submitted, or only when it is passed? The platform cannot guess. Each activity needs explicit **completion criteria**, and the platform applies them the same way for every learner.

## Why completion matters

Completion is not just a tick. Other features depend on it:

- **Progress bars and dashboards** count completed activities.
- **Release conditions** often unlock the next activity when the previous one is complete.
- **Course completion**, and any certificate that goes with it, is usually built from activity completions.
- **Reminders** go to learners who have not completed something.

If the criteria are wrong, all of these are wrong too.

## Common criteria

| Criterion | Met when | Suits |
|---|---|---|
| **View** | The learner has opened the activity | Short pages, notices |
| **Submit** | The learner has handed in work | Assignments where any genuine attempt counts |
| **Receive a grade** | A grade exists, of any value | Graded work where completion should wait for marking |
| **Receive a passing grade** | The grade is at or above a pass mark | Mastery checks and compliance quizzes |
| **Manual** | The learner marks it as done | Offline tasks, reflection, reading a book chapter |

Moodle offers options along these lines, such as "View", "Receive a grade" and "Receive a passing grade", plus activity-specific ones like requiring forum posts. Teachers can also override a learner's completion from a report when they have the relevant permission. The exact options vary between platforms, but the underlying ideas are the same.

## Combining criteria

An activity can have several criteria. The usual rule is that **all** of them must be met. For an essay with \`["submit", "grade"]\`, submitting alone is not enough; the essay must also be graded. Some activities have **no** criteria because their completion is not tracked at all, such as an optional extension reading. "Not tracked" is a third state, distinct from "not complete", and progress calculations must leave such activities out.

:::example Worked example: applying the rules by hand
Here are three activities and Amara's records:

\`\`\`json
[
  { "id": "act-cells-video", "criteria": ["view"] },
  { "id": "act-cells-quiz", "criteria": ["passGrade"], "passMark": 6 },
  { "id": "act-essay", "criteria": ["submit", "grade"] }
]
\`\`\`

| Activity | Amara's record | Complete? | Why |
|---|---|---|---|
| Video | \`viewed: true\` | Yes | The only criterion, view, is met |
| Quiz | \`grade: 5\` | No | 5 is below the pass mark of 6 |
| Essay | \`submitted: true, grade: null\` | No | Submitted, but not yet graded |

Note that a grade of exactly 6 *would* pass: "at or above" means \`>=\`, not \`>\`. Off-by-one errors at the pass mark are among the most common completion bugs.

In code, each criterion becomes a small test against the record. Here are the first two:

\`\`\`javascript
function meetsViewOrSubmit(criterion, record) {
  if (criterion === "view") return record.viewed === true;
  if (criterion === "submit") return record.submitted === true;
  return false;
}
\`\`\`

\`meetsViewOrSubmit("view", { viewed: true })\` returns \`true\`, and \`meetsViewOrSubmit("submit", { viewed: true })\` returns \`false\`. The full check runs every criterion and requires all of them to pass, which in JavaScript is the array method \`every\`.
:::

## Design decisions to make explicitly

Completion rules raise questions that a platform team should answer once and document:

- **Is completion sticky?** If an instructor regrades a quiz from 7 to 5, does a "passing grade" completion disappear? Some teams keep completion once earned; others recalculate. Either can be right, but learners must not be surprised.
- **Who can override?** Manual overrides by an instructor are useful for special circumstances, and they should be recorded so that a report shows who changed what.
- **What counts as viewing?** Opening a page is easy to detect; finishing a video is not. Do not claim more than the data supports.

:::warning Common mistake
A common mistake is to use "view" as the criterion for everything because it is easy to set up. Progress bars then fill up as learners click through, and "100% complete" stops meaning anything. Choose the criterion that reflects the learning intention: submission for practice tasks, a passing grade for mastery checks, view only for genuinely read-only material.
:::

## Real-world application

Compliance training is a good test of completion design. If a safety course is "complete" when the slides have been viewed, the organisation's records say people are trained when they may not be. Requiring a passing grade on a short check, with a sensible pass mark and retakes allowed, makes the record honest.`,
          keyTerms: [
            {
              term: "Completion criteria",
              definition: "The explicit rules that decide when an activity counts as complete for a learner.",
            },
            {
              term: "Pass mark",
              definition: "The minimum grade, inclusive, that counts as passing.",
            },
            {
              term: "Untracked activity",
              definition: "An activity with no completion criteria; it is neither complete nor incomplete and is left out of progress.",
            },
            {
              term: "Completion override",
              definition: "A manual change to a learner's completion state by an authorised person, which should be recorded.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Implement the completion check",
            prompt: `Write \`isComplete(activity, record)\`.

- If \`activity.criteria\` is missing or empty, return \`null\` (not tracked).
- Otherwise return \`true\` only if **every** criterion is met, and \`false\` otherwise.
- Criteria: \`"view"\` needs \`record.viewed === true\`; \`"submit"\` needs \`record.submitted === true\`; \`"grade"\` needs a grade that is not \`null\` or \`undefined\`; \`"passGrade"\` needs a numeric grade **at or above** \`activity.passMark\`; \`"manual"\` needs \`record.markedDone === true\`.
- \`record\` may be \`undefined\` when the learner has done nothing yet.`,
            starter: `const video = { id: "act-cells-video", criteria: ["view"] };
const quiz = { id: "act-cells-quiz", criteria: ["passGrade"], passMark: 6 };
const essay = { id: "act-essay", criteria: ["submit", "grade"] };
const extension = { id: "act-extension", criteria: [] };

function isComplete(activity, record) {
  // Return null for untracked activities, then check every criterion
  return false;
}`,
            solution: `const video = { id: "act-cells-video", criteria: ["view"] };
const quiz = { id: "act-cells-quiz", criteria: ["passGrade"], passMark: 6 };
const essay = { id: "act-essay", criteria: ["submit", "grade"] };
const extension = { id: "act-extension", criteria: [] };

function meetsCriterion(criterion, activity, record) {
  switch (criterion) {
    case "view":
      return record.viewed === true;
    case "submit":
      return record.submitted === true;
    case "grade":
      return record.grade !== null && record.grade !== undefined;
    case "passGrade":
      return typeof record.grade === "number" && record.grade >= activity.passMark;
    case "manual":
      return record.markedDone === true;
    default:
      return false;
  }
}

function isComplete(activity, record) {
  if (!activity.criteria || activity.criteria.length === 0) return null;
  const r = record || {};
  return activity.criteria.every((c) => meetsCriterion(c, activity, r));
}`,
            tests: [
              {
                name: "a viewed video is complete",
                check: "isComplete(video, { viewed: true }) === true",
              },
              {
                name: "a quiz grade exactly at the pass mark passes, below it does not",
                check: "isComplete(quiz, { grade: 6 }) === true && isComplete(quiz, { grade: 5 }) === false",
              },
              {
                name: "a submitted but ungraded essay is not complete",
                check: "isComplete(essay, { submitted: true, grade: null }) === false && isComplete(essay, { submitted: true, grade: 0 }) === true",
              },
              {
                name: "an activity with no criteria is untracked (null)",
                check: "isComplete(extension, { viewed: true }) === null",
              },
              {
                name: "a missing record counts as not complete",
                check: "isComplete(video, undefined) === false && isComplete(quiz, { grade: null }) === false",
              },
            ],
            hints: [
              "Check for an empty or missing criteria array first and return null.",
              "Write a helper that tests one criterion against the record, using a switch statement.",
              "Use activity.criteria.every(...) so that all criteria must pass. Replace an undefined record with {} first.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A compliance quiz has a pass mark of 80. A learner scores exactly 80. Under a \"receive a passing grade\" criterion, is the activity complete?",
              options: [
                "No, because the grade must be above the pass mark",
                "Only if the learner also marks it as done",
                "Yes, because the pass mark is inclusive (grade >= pass mark)",
                "Only after a second attempt",
              ],
              answer: 2,
              feedback: [
                "Using > instead of >= is a classic off-by-one bug at the pass mark.",
                "Manual marking is a separate criterion and is not configured here.",
                "Correct: a pass mark is the minimum passing grade, so meeting it exactly passes.",
                "Nothing in the rule requires a second attempt.",
              ],
              explain: "\"At or above the pass mark\" means grade >= passMark.",
            },
            {
              type: "scenario",
              scenario: "Every activity in a course uses \"view\" as its completion criterion. Learners reach 100% progress in ten minutes by clicking through, without attempting the quizzes.",
              prompt: "What is the best fix?",
              options: [
                "Require learners to keep each page open for five minutes before it counts as viewed",
                "Hide the progress bar so learners stop racing to reach 100%",
                "Remove completion tracking, since learners will game any rule that can be met",
                "Match each activity's criterion to its purpose, such as a passing grade for quizzes",
              ],
              answer: 3,
              feedback: [
                "Time-on-page is easy to game and says little about learning.",
                "Hiding the bar hides the problem; the completion data is still meaningless.",
                "Completion data supports progress, release conditions and reminders; fix it rather than remove it.",
                "Correct: criteria should reflect the learning intention of each activity.",
              ],
              explain: "Completion only means something when the criterion reflects what the activity is for.",
            },
          ],
          takeaways: [
            "Completion criteria include view, submit, receive a grade, receive a passing grade and manual marking.",
            "When an activity has several criteria, all must be met.",
            "Untracked is a third state, distinct from incomplete; leave untracked activities out of progress.",
            "Pass marks are inclusive, and the criterion should match the activity's learning purpose.",
          ],
          resources: [
            {
              title: "Activity completion settings (Moodle Docs)",
              url: "https://docs.moodle.org/en/Activity_completion_settings",
              note: "How one open-source LMS configures completion conditions",
            },
          ],
        },
        {
          id: "progress-and-release-conditions",
          title: "Progress, prerequisites and release conditions",
          objectives: [
            "Calculate a learner's progress from required, tracked activities",
            "Explain how release conditions such as dates and prerequisites control access",
            "Implement progress and unlock checks in JavaScript",
          ],
          body: `Once completion is defined, two features build directly on it. **Progress** tells a learner how far through a course they are. **Release conditions** decide when each activity becomes available. Both are small calculations with surprisingly large effects on how learners experience a course.

## Calculating progress

The obvious formula is "completed activities divided by all activities". It is usually wrong. A fairer calculation counts only activities that are **required** (or at least tracked):

\`\`\`text
progress % = round(100 x required activities completed / required activities)
\`\`\`

Optional extension tasks are left out, so a learner who skips them is not penalised, and one who does them does not get credit for required work they have not done.

:::example Worked example: Amara's progress
Year 9 Science, module 1, has six activities. Amara has completed three of them:

| Activity | Required? | Amara completed? |
|---|---|---|
| Welcome page | Yes | Yes |
| Inside a cell (video) | Yes | Yes |
| Cell structure check (quiz) | Yes | No |
| Extension: microscopes | No | Yes |
| Cells essay | Yes | No |
| Discussion forum | Yes | No |

There are five required activities, and Amara has completed two of them (welcome page and video). The extension does not count. So her progress is round(100 x 2 / 5) = **40%**. The naive formula, 3 out of 6, would say 50% and overstate how much required work she has done.
:::

Two subtleties matter in practice:

- **Changing the denominator.** When an instructor adds a required activity mid-term, everyone's percentage drops overnight. That is mathematically correct, but alarming for learners. Tell them when it happens.
- **Zero required activities.** Dividing by zero produces \`NaN\` in JavaScript. Decide what an empty course shows (usually 0%) and handle it explicitly.

## Release conditions

A **release condition** (also called an access restriction or availability rule) controls *when* an activity opens. Common types are:

- **Date:** available from a given date and time, or until one.
- **Prerequisite completion:** available once another activity is complete.
- **Grade:** available once a grade is at or above some value.
- **Group membership:** available only to a certain group.

Moodle's "Restrict access" feature is a real example. It offers conditions based on activity completion, date, grade, user profile fields, group or grouping, and nested "restriction sets". Conditions can be combined so that all must be met or any one is enough. An eye icon on each condition controls whether learners who do not meet it see the activity's name with an explanation, or do not see the activity at all.

Combining a prerequisite and a date is common: "the essay opens on 5 October, once you have completed the quiz". Both must be true.

\`\`\`javascript
const essay = {
  id: "act-essay",
  requires: ["act-cells-quiz"],
  availableFrom: "2026-10-05T08:00:00Z",
};
\`\`\`

On 1 October, the essay is locked whatever Amara has done. On 5 October at 08:00, it unlocks only if she has completed the quiz.

:::warning Common mistake
A common mistake is to chain prerequisites so tightly that one stuck activity blocks a learner from everything after it. If the quiz is broken, or a learner is waiting for a grade, the rest of the course is locked. Use prerequisites where order genuinely matters for learning, and show locked activities with a clear explanation rather than hiding them, so learners can see what is coming and why.
:::

## Fairness and transparency

Release conditions shape a learner's path. Used well, they pace a course and make sure foundations come first. Used badly, they create invisible walls. A good rule of thumb is that every locked activity should tell the learner, in plain words, what will unlock it. Release conditions must also work with accessibility adjustments, such as extended deadlines for a learner who needs them. In many platforms that means per-learner exceptions, not just one date for everyone.

## Real-world application

When learners report "the next lesson won't open", the cause is almost always a release condition. Either a prerequisite is not complete (often because its completion criterion is stricter than they realised) or a date has not yet passed. Being able to calculate the unlock state yourself turns a confusing support ticket into a quick answer.`,
          keyTerms: [
            {
              term: "Progress",
              definition: "The share of required, tracked activities a learner has completed, usually shown as a percentage.",
            },
            {
              term: "Release condition",
              definition: "A rule that controls when an activity becomes available, such as a date, a prerequisite or a grade.",
            },
            {
              term: "Prerequisite",
              definition: "An activity that must be completed before another one unlocks.",
            },
            {
              term: "Restriction set",
              definition: "In Moodle, a nested group of access conditions combined with all or any logic.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Progress and unlock checks",
            prompt: `Write two functions.

1. \`progressPercent(activities, completedIds)\`: the percentage of **required** activities whose id is in \`completedIds\`, rounded to the nearest whole number with \`Math.round\`. If there are no required activities, return \`0\`.
2. \`isUnlocked(activity, completedIds, nowIso)\`: \`true\` only if every id in \`activity.requires\` (which may be missing) is in \`completedIds\`, **and** \`activity.availableFrom\` is missing or not later than \`nowIso\`.`,
            starter: `const activities = [
  { id: "act-intro", required: true },
  { id: "act-cells-video", required: true, requires: ["act-intro"] },
  { id: "act-cells-quiz", required: true, requires: ["act-cells-video"] },
  { id: "act-extension", required: false, requires: ["act-cells-quiz"] },
  { id: "act-essay", required: true, requires: ["act-cells-quiz"], availableFrom: "2026-10-05T08:00:00Z" },
  { id: "act-forum", required: true },
];
const completed = ["act-intro", "act-cells-video", "act-extension"];

function progressPercent(activities, completedIds) {
  return Math.round((100 * completedIds.length) / activities.length);
}

function isUnlocked(activity, completedIds, nowIso) {
  return true;
}`,
            solution: `const activities = [
  { id: "act-intro", required: true },
  { id: "act-cells-video", required: true, requires: ["act-intro"] },
  { id: "act-cells-quiz", required: true, requires: ["act-cells-video"] },
  { id: "act-extension", required: false, requires: ["act-cells-quiz"] },
  { id: "act-essay", required: true, requires: ["act-cells-quiz"], availableFrom: "2026-10-05T08:00:00Z" },
  { id: "act-forum", required: true },
];
const completed = ["act-intro", "act-cells-video", "act-extension"];

function progressPercent(activities, completedIds) {
  const required = activities.filter((a) => a.required);
  if (required.length === 0) return 0;
  const done = required.filter((a) => completedIds.includes(a.id)).length;
  return Math.round((100 * done) / required.length);
}

function isUnlocked(activity, completedIds, nowIso) {
  const prerequisitesMet = (activity.requires || []).every((id) => completedIds.includes(id));
  const dateMet = !activity.availableFrom || Date.parse(activity.availableFrom) <= Date.parse(nowIso);
  return prerequisitesMet && dateMet;
}`,
            tests: [
              {
                name: "progress counts only required activities (2 of 5 = 40)",
                check: "progressPercent(activities, completed) === 40",
              },
              {
                name: "no required activities gives 0, not NaN",
                check: "progressPercent([{ id: \"x\", required: false }], []) === 0",
              },
              {
                name: "the quiz unlocks once the video is complete",
                check: "isUnlocked(activities[2], completed, \"2026-10-01T09:00:00Z\") === true",
              },
              {
                name: "the essay stays locked before its date even with the quiz done",
                check: "isUnlocked(activities[4], [\"act-cells-quiz\"], \"2026-10-01T09:00:00Z\") === false && isUnlocked(activities[4], [\"act-cells-quiz\"], \"2026-10-05T08:00:00Z\") === true",
              },
              {
                name: "the essay stays locked after its date without the quiz",
                check: "isUnlocked(activities[4], completed, \"2026-10-06T09:00:00Z\") === false && isUnlocked(activities[0], [], \"2026-10-01T09:00:00Z\") === true",
              },
            ],
            hints: [
              "For progress, filter to required activities first, then count how many of those are in completedIds.",
              "Guard against dividing by zero before you calculate the percentage.",
              "Use (activity.requires || []).every(...) so a missing requires list counts as met, and compare dates with Date.parse.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A course has 8 required activities and 2 optional ones. A learner has completed 4 required and both optional activities. What is their progress?",
              options: ["50%", "60%", "75%", "100%"],
              answer: 0,
              feedback: [
                "Correct: 4 of 8 required activities is 50%; optional ones are left out.",
                "60% counts all completions (6) against all activities (10), including optional work.",
                "75% counts 6 completions against 8 required activities, mixing optional work into the numerator.",
                "The learner has not finished the required work.",
              ],
              explain: "Progress counts completed required activities divided by all required activities: 4 / 8 = 50%.",
            },
            {
              type: "scenario",
              scenario: "An essay has two release conditions: available from 5 October, and requires the quiz to be complete. On 6 October, a learner who has not completed the quiz cannot open the essay and contacts support.",
              prompt: "What is the correct explanation?",
              options: [
                "The platform is broken, because the essay should open once 5 October has passed",
                "Both conditions apply: the date has passed but the quiz is incomplete",
                "The essay must have been deleted",
                "Release conditions only apply to instructors",
              ],
              answer: 1,
              feedback: [
                "The date is only one of two conditions.",
                "Correct: with combined conditions, every one must be true.",
                "A deleted activity would not show a locked state with conditions.",
                "Release conditions apply to learners; that is their purpose.",
              ],
              explain: "When conditions are combined with \"all\", the activity unlocks only when every condition is met.",
            },
          ],
          takeaways: [
            "Progress should count completed required activities divided by required activities.",
            "Handle empty courses explicitly to avoid dividing by zero.",
            "Release conditions include dates, prerequisites, grades and groups, combined with all or any.",
            "Every locked activity should tell the learner what will unlock it.",
          ],
          resources: [
            {
              title: "Restrict access settings (Moodle Docs)",
              url: "https://docs.moodle.org/en/Restrict_access_settings",
              note: "Release conditions in one open-source LMS",
            },
          ],
        },
        {
          id: "roles-and-permissions",
          title: "Roles and permissions (RBAC)",
          objectives: [
            "Explain role-based access control and why platforms use it",
            "Explain how scope decides where a role assignment applies",
            "Implement a course-scoped permission check that denies by default",
          ],
          body: `Every request to a learning platform raises the same question: *may this person do this, here?* A teacher may grade in her own course but not in her colleague's. A learner may submit work but not see other learners' grades. Answering this question correctly, millions of times a day, is the job of the permission system.

## Role-based access control

Granting permissions person by person does not scale. A school with 900 learners and 70 staff would need tens of thousands of individual settings, and nobody could audit them. **Role-based access control (RBAC)** adds a layer in between:

1. **Permissions** are specific actions, such as \`grade:edit\` or \`submission:create\`.
2. **Roles** are named bundles of permissions, such as *instructor* or *learner*.
3. **Role assignments** give a user a role, in a particular **scope**.

The US National Institute of Standards and Technology (NIST) describes RBAC as organising access around roles that match people's jobs, which simplifies security administration. It has a published standard, INCITS 359-2012. In a learning platform, the important twist is scope.

## Scope: where a role applies

Ms Okoye (synthetic, \`staff-0007\`) is an *instructor* in Year 9 Science and a *learner* in a staff training course. Her permissions depend on *where* she is. A role assignment therefore records a scope:

\`\`\`javascript
const rolePermissions = {
  admin: ["course:view", "course:edit", "grade:view", "grade:edit", "submission:create", "user:manage"],
  instructor: ["course:view", "course:edit", "grade:view", "grade:edit"],
  ta: ["course:view", "grade:view", "grade:edit"],
  learner: ["course:view", "submission:create"],
};

const assignments = [
  { userId: "staff-0001", role: "admin", scope: "site" },
  { userId: "staff-0007", role: "instructor", scope: "course", courseId: "course-sci9" },
  { userId: "staff-0011", role: "ta", scope: "course", courseId: "course-sci9" },
  { userId: "learner-0042", role: "learner", scope: "course", courseId: "course-sci9" },
  { userId: "staff-0007", role: "learner", scope: "course", courseId: "course-pd1" },
];
\`\`\`

A **site** assignment applies everywhere. A **course** assignment applies only in that course. Real platforms have more levels. Moodle, for example, has contexts for the system, course categories, courses, activity modules, blocks and users, and a role assigned in a higher context flows down to the contexts below it.

:::example Worked example: what can a user do here?
This function collects every permission a user has in a given course:

\`\`\`javascript
function permissionsFor(assignments, rolePermissions, userId, courseId) {
  const perms = new Set();
  for (const a of assignments) {
    const applies = a.userId === userId && (a.scope === "site" || a.courseId === courseId);
    if (applies) for (const p of rolePermissions[a.role] || []) perms.add(p);
  }
  return [...perms].sort();
}
\`\`\`

- For the TA \`staff-0011\` in \`course-sci9\`, it returns \`["course:view", "grade:edit", "grade:view"]\`. She can grade, but she has no \`course:edit\`, so she cannot change the course design.
- For \`staff-0007\` in \`course-pd1\`, it returns \`["course:view", "submission:create"]\`. In the training course she is a learner, so her instructor permissions from Year 9 Science do not apply.

A \`Set\` removes duplicates when a user has several roles that share permissions. If someone has no applicable assignment, the list is empty, so they can do nothing. That is **deny by default**.
:::

## Deny by default and least privilege

A permission check should answer "no" unless an applicable assignment explicitly grants the permission. Unknown users, unknown roles, unknown permissions and assignments in other courses all lead to "no". This is safer than listing things people *cannot* do, because new features start out locked rather than open.

Combined with least privilege, deny by default makes roles easy to reason about. A TA is an instructor without \`course:edit\`. A learner can view and submit, nothing more.

## Where pure RBAC is not enough

Some rules depend on relationships, not roles. A guardian may view the progress of *their own child*, not of every learner in the course. A learner may view *their own* grades, not their classmates'. These need an extra check on the data, such as "is this learner linked to this guardian?", on top of the role check. Treat that check as part of the permission system, not as something the interface happens to hide.

:::warning Common mistake
A common mistake is to check only the role name, as in \`if (user.role === "instructor")\`, without checking scope. The user is then treated as an instructor in every course on the site, including ones they have nothing to do with. Always ask "which role does this user have *in this scope*?" and check the specific permission, not the role name.
:::

## Real-world application

Permission bugs are among the most serious a platform can have, because they expose learners' personal data. When you review a platform, ask how roles are scoped, whether checks happen on the server for every request, and whether there is an audit log of role changes. When you build one, write tests for the "no" cases, which are easy to forget, as carefully as for the "yes" cases.`,
          keyTerms: [
            {
              term: "Permission",
              definition: "A specific action a user may perform, such as editing grades.",
            },
            {
              term: "Role assignment",
              definition: "A record giving a user a role within a particular scope.",
            },
            {
              term: "Scope",
              definition: "Where a role assignment applies, such as the whole site or a single course.",
            },
            {
              term: "Deny by default",
              definition: "Refusing any action that is not explicitly granted.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Implement a scoped permission check",
            prompt: `Write \`can(assignments, rolePermissions, userId, permission, courseId)\`. It returns \`true\` only if the user has at least one assignment that:

- applies in this course (its \`scope\` is \`"site"\`, or its \`scope\` is \`"course"\` with a matching \`courseId\`), **and**
- has a role whose permission list includes \`permission\`.

Everything else, including unknown users, roles and permissions, returns \`false\`.`,
            starter: `const rolePermissions = {
  admin: ["course:view", "course:edit", "grade:view", "grade:edit", "submission:create", "user:manage"],
  instructor: ["course:view", "course:edit", "grade:view", "grade:edit"],
  ta: ["course:view", "grade:view", "grade:edit"],
  learner: ["course:view", "submission:create"],
};

const assignments = [
  { userId: "staff-0001", role: "admin", scope: "site" },
  { userId: "staff-0007", role: "instructor", scope: "course", courseId: "course-sci9" },
  { userId: "staff-0011", role: "ta", scope: "course", courseId: "course-sci9" },
  { userId: "learner-0042", role: "learner", scope: "course", courseId: "course-sci9" },
  { userId: "staff-0007", role: "learner", scope: "course", courseId: "course-pd1" },
];

function can(assignments, rolePermissions, userId, permission, courseId) {
  // Checks the role but forgets the scope: fix it
  return assignments.some(
    (a) => a.userId === userId && (rolePermissions[a.role] || []).includes(permission)
  );
}`,
            solution: `const rolePermissions = {
  admin: ["course:view", "course:edit", "grade:view", "grade:edit", "submission:create", "user:manage"],
  instructor: ["course:view", "course:edit", "grade:view", "grade:edit"],
  ta: ["course:view", "grade:view", "grade:edit"],
  learner: ["course:view", "submission:create"],
};

const assignments = [
  { userId: "staff-0001", role: "admin", scope: "site" },
  { userId: "staff-0007", role: "instructor", scope: "course", courseId: "course-sci9" },
  { userId: "staff-0011", role: "ta", scope: "course", courseId: "course-sci9" },
  { userId: "learner-0042", role: "learner", scope: "course", courseId: "course-sci9" },
  { userId: "staff-0007", role: "learner", scope: "course", courseId: "course-pd1" },
];

function can(assignments, rolePermissions, userId, permission, courseId) {
  return assignments.some(
    (a) =>
      a.userId === userId &&
      (a.scope === "site" || (a.scope === "course" && a.courseId === courseId)) &&
      (rolePermissions[a.role] || []).includes(permission)
  );
}`,
            tests: [
              {
                name: "the instructor can edit grades in her own course",
                check: "can(assignments, rolePermissions, \"staff-0007\", \"grade:edit\", \"course-sci9\") === true",
              },
              {
                name: "her instructor role does not apply in the training course",
                check: "can(assignments, rolePermissions, \"staff-0007\", \"course:edit\", \"course-pd1\") === false && can(assignments, rolePermissions, \"staff-0007\", \"course:view\", \"course-pd1\") === true",
              },
              {
                name: "the TA can grade but cannot edit the course",
                check: "can(assignments, rolePermissions, \"staff-0011\", \"grade:edit\", \"course-sci9\") === true && can(assignments, rolePermissions, \"staff-0011\", \"course:edit\", \"course-sci9\") === false",
              },
              {
                name: "a site admin's permissions apply in any course",
                check: "can(assignments, rolePermissions, \"staff-0001\", \"user:manage\", \"course-art9\") === true",
              },
              {
                name: "unknown users and permissions are denied, and a learner cannot edit grades",
                check: "can(assignments, rolePermissions, \"nobody\", \"course:view\", \"course-sci9\") === false && can(assignments, rolePermissions, \"staff-0007\", \"course:delete\", \"course-sci9\") === false && can(assignments, rolePermissions, \"learner-0042\", \"grade:edit\", \"course-sci9\") === false",
              },
            ],
            hints: [
              "The starter checks the user and the permission but ignores where the assignment applies.",
              "Add a scope condition: a.scope === \"site\", or a.scope === \"course\" with a matching courseId.",
              "Keep the (rolePermissions[a.role] || []) guard so unknown roles do not throw an error.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A developer writes: if (user.role === \"instructor\") { allowGradeEdit(); }. The site has 40 courses, and each instructor teaches two or three of them.",
              prompt: "What is wrong with this check?",
              options: [
                "Nothing; role names are enough",
                "It should check the user's email domain, so only staff accounts can edit grades",
                "It ignores scope: an instructor could edit grades in courses they do not teach",
                "It should check for the administrator role, because only admins may edit grades",
              ],
              answer: 2,
              feedback: [
                "Role names without scope grant access everywhere, which is a serious data-protection bug.",
                "An email address says who someone is, not what they may do in a given course.",
                "Correct: the check must ask which role the user has in this course, and whether that role grants the permission.",
                "Editing grades is a normal instructor permission within their own courses; administrators are not required.",
              ],
              explain: "Role assignments are scoped. A permission check must consider the course being accessed.",
            },
            {
              type: "single",
              prompt: "What does \"deny by default\" mean for a permission check?",
              options: [
                "Every new user starts with no access until an administrator approves their account",
                "Only administrators can sign in until other users are approved",
                "Users request each permission by email before they can use it",
                "Access is refused unless an applicable assignment grants it",
              ],
              answer: 3,
              feedback: [
                "Deny by default is about each permission check, not about approving accounts; explicitly granted permissions still work.",
                "Signing in is authentication; deny by default is about authorisation after sign-in.",
                "Permissions come from role assignments, not individual requests.",
                "Correct: access requires an explicit, applicable grant.",
              ],
              explain: "With deny by default, anything not explicitly granted, including new features and unknown permissions, is refused.",
            },
          ],
          takeaways: [
            "RBAC groups permissions into roles and assigns roles to users within a scope.",
            "Scope decides where an assignment applies: a site-wide role applies everywhere, a course role only in that course.",
            "Permission checks should deny by default and check specific permissions, not role names.",
            "Relationship rules, such as a guardian seeing only their own child, need checks beyond pure RBAC.",
          ],
          resources: [
            {
              title: "Role-Based Access Control (NIST CSRC)",
              url: "https://csrc.nist.gov/projects/role-based-access-control",
              note: "The RBAC model and its standard",
            },
            {
              title: "Context (Moodle Docs)",
              url: "https://docs.moodle.org/en/Context",
              note: "How one LMS scopes role assignments",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "multi",
            prompt: "Which completion criteria would leave an essay incomplete if it has been submitted but not yet graded? Select all that apply.",
            options: ["Receive a grade", "Receive a passing grade", "View", "Submit"],
            answers: [0, 1],
            feedback: [
              "Correct: no grade exists yet.",
              "Correct: a passing grade cannot exist before any grade does.",
              "Submitting usually means the learner opened the activity, so view is met.",
              "Submission has happened, so this criterion is met.",
            ],
            explain: "Grade-based criteria wait for marking; submission and view criteria are already met.",
          },
          {
            type: "code",
            language: "javascript",
            prompt: "Complete the condition so that a grade exactly equal to the pass mark counts as a pass.",
            code: "const passed = typeof grade === \"number\" && grade ____ passMark;",
            accept: [">="],
            explain: "A pass mark is inclusive: meeting it exactly passes, so the comparison is >=.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "This function should calculate progress from required activities only. Click the line with the bug.",
            code: `function progressPercent(activities, completedIds) {
  const required = activities.filter((a) => a.required);
  if (required.length === 0) return 0;
  const done = required.filter((a) => completedIds.includes(a.id)).length;
  return Math.round((100 * done) / activities.length);
}`,
            answerLine: 5,
            fix: "  return Math.round((100 * done) / required.length);",
            explain: "The denominator uses all activities, including optional ones, so progress can never reach 100% when optional activities exist. It must divide by required.length.",
          },
          {
            type: "scenario",
            scenario: "A school's TAs need to grade submissions and answer questions. The instructor wants the course structure and weightings to stay exactly as she designed them.",
            prompt: "Which permissions should the TA role include?",
            options: [
              "course:view, grade:view and grade:edit, but not course:edit",
              "Only course:view",
              "user:manage, so TAs can fix enrolment problems",
              "Every permission the instructor has",
            ],
            answer: 0,
            feedback: [
              "Correct: this covers the TA's job and nothing more.",
              "Without grade permissions the TA cannot do the grading job.",
              "Managing users is an administrator job and far beyond what TAs need.",
              "That gives TAs course:edit, which lets them change the design and weightings.",
            ],
            explain: "Least privilege: give the TA role exactly what grading and support require.",
          },
          {
            type: "fill",
            prompt: "In role-based access control, the setting that decides where a role assignment applies, such as the whole site or one course, is called its ____.",
            accept: ["scope", "context"],
            explain: "A role assignment's scope (Moodle calls it a context) limits where its permissions apply.",
          },
          {
            type: "single",
            prompt: "An activity has two release conditions combined with \"all\": available from 5 October, and requires the quiz to be complete. Which learner can open it on 6 October?",
            options: [
              "Nobody, because 6 October is after the start date",
              "A learner who completed the quiz on 3 October",
              "A learner who failed the quiz and so has not completed it",
              "A learner who has not attempted the quiz",
            ],
            answer: 1,
            feedback: [
              "A date in the past satisfies an \"available from\" condition.",
              "Correct: the date has passed and the prerequisite is complete.",
              "If completion needs a pass, a failed quiz is not complete.",
              "The prerequisite is not met, so the activity stays locked.",
            ],
            explain: "With \"all\", every condition must be true: the date has passed and the quiz is complete.",
          },
          {
            type: "short",
            prompt: "A guardian should see their own child's progress but nobody else's. Explain why a role check alone is not enough, and what extra check is needed.",
            modelAnswer: "A guardian role can grant permission to view progress, but on its own it would allow viewing any learner's progress in that scope. The platform also needs a relationship check on the data: is the learner being viewed linked to this guardian? Only when both the role permission and the relationship check pass should the data be shown, and the check must run on the server.",
            keyPoints: [
              "A role grants a type of action, not access to specific people's data",
              "A relationship check confirms the learner is linked to this guardian",
              "Both checks run on the server for every request",
            ],
            explain: "Relationship-based rules sit on top of RBAC to protect individual learners' data.",
          },
        ],
      },
    },
    {
      id: "designing-and-choosing",
      title: "Designing courses and choosing a platform",
      summary: "How to structure a course inside a platform so learners can use it, and how to choose a platform with requirements, total cost, data ownership and a weighted evaluation matrix.",
      lessons: [
        {
          id: "course-design-in-the-platform",
          title: "Designing a course inside the platform",
          objectives: [
            "Structure a course with a consistent, predictable module pattern",
            "Choose the right communication channel for announcements, discussion and private messages",
            "Apply basic accessibility practices to course pages: headings, link text, alt text, captions and language",
          ],
          body: `A platform provides the building blocks, but the course design decides whether learners can find their way. Two courses on the same LMS can feel completely different: one where every week looks the same and the next step is obvious, and another where learners hunt through folders called "Misc" and "Resources (2)". The platform is identical. The structure is not.

## Structure: make every module predictable

Learners spend their energy on the content when the container is predictable. A simple, repeated module pattern helps:

1. **Overview:** what this module is about, how long it takes, what is due.
2. **Learning activities:** in the order you expect them to be done.
3. **Check:** a short quiz or task that shows whether the module's goals were met.
4. **Summary and next steps.**

Name things by what they are and when they happen: "Week 2: Cells and organisms" rather than "Topic 2", and "Cells essay (due Friday 2 October)" rather than "Assignment". Add one **Start here** page at the top of the course with how the course works, how to get help and the communication rules.

## Navigation

- Keep the course **shallow**: learners should reach any activity in two or three clicks.
- Use the platform's own structure (modules and activities) instead of nesting folders inside folders.
- Put deadlines into the platform's activity settings, so they appear in learners' calendars and to-do lists, rather than only in text.
- Make sure the course works on a phone, which is where many learners will open it.

## Communication: one channel per purpose

| Channel | Direction | Use it for |
|---|---|---|
| **Announcements** | One to many | Important, time-sensitive information from the instructor |
| **Discussion forum** | Many to many | Questions whose answers help everyone, and learning discussions |
| **Private message** | One to one | Personal matters, such as an extension request |

Tell learners which channel to use for what, and how quickly they can expect a reply. Answering a common question once in the forum is better than answering it twenty times by message.

## Accessibility basics

An accessible course works for learners who use screen readers, keyboard navigation, captions, magnification or simply a small phone screen in a noisy place. A few practices cover a lot of ground:

- **Use real headings** in order (\`h1\`, then \`h2\`), so screen-reader users can jump between sections.
- **Write descriptive link text**, such as "Take the cell structure quiz" rather than "click here".
- **Give images alt text** that conveys their purpose; decorative images get an empty \`alt=""\`.
- **Caption videos** and provide transcripts.
- **Do not rely on colour alone**, for example red for "overdue", without text as well.
- **Declare the page language** with \`lang\`, so screen readers pronounce text correctly.

This is a starting point, not the whole picture. The Web Content Accessibility Guidelines (WCAG) from the W3C set out testable criteria, and [Digital Classroom Accessibility](#/course/digital-classroom-accessibility) covers them in depth.

:::example Worked example: fixing one weekly page
Here is part of a Week 2 page before and after a quick accessibility pass:

\`\`\`html
<!-- Before -->
<div><b>Week 2</b></div>
<img src="cell-diagram.png">
<p>For the quiz <a href="/activities/act-cells-quiz">click here</a>.</p>

<!-- After -->
<h1>Week 2: Cells and organisms</h1>
<img src="cell-diagram.png"
     alt="Diagram of an animal cell with the nucleus, membrane and mitochondria labelled">
<p><a href="/activities/act-cells-quiz">Take the cell structure quiz</a></p>
\`\`\`

1. The bold text becomes a real heading that assistive technology announces as a heading.
2. The image gains alt text that says what the diagram shows, not "image".
3. The link text now makes sense out of context, which matters because screen-reader users often browse a list of links.
:::

:::warning Common mistake
A common mistake is to upload slides or worksheets as scanned images or image-only PDFs. They look fine to some learners but are unreadable to screen readers and cannot be resized or searched. Publish content as real text, in the platform's pages or in accessible document formats, and keep the original source files so they can be fixed later.
:::

## Real-world application

Before a term starts, walk through your course as a learner, on a phone, using only the keyboard for a few minutes. Can you find this week's work, the next deadline and how to get help within a minute? Fixing structure before the term is far cheaper than answering the same confused messages for twelve weeks.`,
          keyTerms: [
            {
              term: "Module pattern",
              definition: "A repeated structure for every module, such as overview, activities, check and summary.",
            },
            {
              term: "Alt text",
              definition: "A text alternative for an image, read by screen readers and shown if the image fails to load.",
            },
            {
              term: "Descriptive link text",
              definition: "Link wording that makes sense out of context, naming the destination or action.",
            },
            {
              term: "WCAG",
              definition: "Web Content Accessibility Guidelines: the W3C's testable criteria for accessible web content.",
            },
          ],
          exercise: {
            type: "code",
            language: "html",
            title: "Make a weekly course page usable and accessible",
            prompt: `Rewrite this weekly page so that it:

- declares its language on the \`html\` element;
- has exactly one \`h1\` for the week's title;
- has three \`h2\` headings whose text includes the words **activities**, **announcements** and **help** (for example "This week's activities", "Announcements" and "Getting help");
- lists the activities in an ordered list (\`ol\`) with at least three items;
- gives the cell diagram meaningful, non-empty alt text;
- uses descriptive link text, including a link whose text mentions the **quiz**, and no link that says "click here".`,
            starter: `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Week 2</title>
</head>
<body>
  <div><b>Week 2</b></div>
  <img src="cell-diagram.png">
  <div><b>Stuff to do</b></div>
  <p>Video: <a href="/activities/act-cells-video">click here</a></p>
  <p>Quiz: <a href="/activities/act-cells-quiz">click here</a></p>
  <p>Essay: <a href="/activities/act-essay">click here</a></p>
  <div><b>News</b></div>
  <p>The essay deadline has moved to Friday.</p>
</body>
</html>`,
            solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Week 2: Cells and organisms | Year 9 Science</title>
</head>
<body>
  <main>
    <h1>Week 2: Cells and organisms</h1>
    <p>This week you will compare plant and animal cells. Plan for about three hours.</p>
    <img src="cell-diagram.png" alt="Diagram of an animal cell with the nucleus, cell membrane and mitochondria labelled">

    <h2>This week's activities</h2>
    <ol>
      <li><a href="/activities/act-cells-video">Watch: Inside a cell (8-minute video with captions)</a></li>
      <li><a href="/activities/act-cells-quiz">Take the cell structure quiz</a></li>
      <li><a href="/activities/act-essay">Submit your cells essay (due Friday 2 October)</a></li>
    </ol>

    <h2>Announcements</h2>
    <p>The essay deadline has moved to Friday 2 October.</p>

    <h2>Getting help</h2>
    <p>Ask questions in the <a href="/forums/sci9-help">Year 9 Science help forum</a>. For personal matters, send your teacher a private message.</p>
  </main>
</body>
</html>`,
            checks: [
              {
                description: "The html element declares a language",
                selector: "html",
                attr: {
                  name: "lang",
                  nonEmpty: true,
                },
              },
              {
                description: "There is exactly one h1",
                selector: "h1",
                min: 1,
                max: 1,
              },
              {
                description: "There is an h2 for the activities",
                selector: "h2",
                text: "activities",
              },
              {
                description: "There is an h2 for announcements",
                selector: "h2",
                text: "announcements",
              },
              {
                description: "There is an h2 for getting help",
                selector: "h2",
                text: "help",
              },
              {
                description: "Activities are in an ordered list with at least three items",
                selector: "ol li",
                min: 3,
              },
              {
                description: "The image has non-empty alt text",
                selector: "img",
                attr: {
                  name: "alt",
                  nonEmpty: true,
                },
              },
              {
                description: "A link's text mentions the quiz",
                selector: "a",
                text: "quiz",
              },
              {
                description: "No link says \"click here\"",
                selector: "a",
                text: "click here",
                min: 0,
                max: 0,
              },
            ],
            hints: [
              "Add lang=\"en\" (or your language's code) to the opening html tag.",
              "Replace the bold divs with one h1 and three h2 elements.",
              "Write link text that says what the link does, such as \"Take the cell structure quiz\".",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which link text is most accessible?",
              options: [
                "https://lms.example.org/activities/act-essay",
                "Click here",
                "Submit your cells essay (due Friday 2 October)",
                "More",
              ],
              answer: 2,
              feedback: [
                "A raw URL is long, hard to listen to and says nothing about the purpose.",
                "\"Click here\" means nothing when a screen-reader user hears a list of links.",
                "Correct: it names the action and the deadline, and makes sense out of context.",
                "\"More\" does not say more of what.",
              ],
              explain: "Descriptive link text tells every learner, including screen-reader users browsing a links list, where the link goes or what it does.",
            },
            {
              type: "scenario",
              scenario: "Twenty learners message the instructor privately with the same question about the essay's word limit.",
              prompt: "Which channel should the instructor use for the answer, and for similar questions in future?",
              options: [
                "Send an announcement to the whole class every time anyone asks a question",
                "Reply to each private message separately so every learner gets a personal answer",
                "Ignore the messages and add the word limit to the course title",
                "Answer once in the course forum and point learners there for course questions",
              ],
              answer: 3,
              feedback: [
                "Announcements should be kept for important, time-sensitive news, or learners start ignoring them.",
                "Twenty separate replies waste time and answers can drift apart.",
                "Learners deserve an answer, and course titles are not the place for assignment details.",
                "Correct: a forum answers the question once for everyone, and learners can see earlier answers.",
              ],
              explain: "Use each channel for its purpose: forums for questions whose answers help everyone, announcements for important news, messages for personal matters.",
            },
          ],
          takeaways: [
            "Repeat a predictable module pattern and name things by what they are and when they happen.",
            "Keep navigation shallow and put deadlines into activity settings so they reach calendars.",
            "Use announcements, forums and private messages for different purposes.",
            "Use real headings, descriptive links, alt text, captions and a declared language as an accessibility baseline.",
          ],
          resources: [
            {
              title: "Introduction to Web Accessibility (W3C WAI)",
              url: "https://www.w3.org/WAI/fundamentals/accessibility-intro/",
              note: "Why accessibility matters and who it helps",
            },
            {
              title: "How to Meet WCAG (Quick Reference)",
              url: "https://www.w3.org/WAI/WCAG22/quickref/",
              note: "The WCAG 2.2 success criteria with techniques",
            },
          ],
        },
        {
          id: "requirements-hosting-and-cost",
          title: "Requirements, hosting models and total cost",
          objectives: [
            "Gather and prioritise platform requirements from the people who will use it",
            "Compare hosted SaaS and self-hosted open-source platforms, using Moodle as an example",
            "Estimate total cost of ownership and check data ownership, export and privacy terms",
          ],
          body: `Choosing a platform often starts with a demo, and a demo shows a product at its best. A better process starts with **your** needs, prices the whole lifetime of the decision, and checks that you can leave if you have to.

## Gathering requirements

Requirements come from the people who will live with the platform. For a school, that means learners, teachers, teaching assistants, administrators, the IT team, whoever is responsible for data protection and, often, parents or guardians. Useful methods:

- **Interview and observe.** Ask people to show you how they do a task today, such as setting homework, and where it hurts.
- **Write user stories** with a reason: "As a teacher, I want to see who has not submitted, so that I can follow up before the deadline."
- **Separate functional from non-functional requirements.** Functional ones describe what the platform does (grade an assignment). Non-functional ones describe qualities: accessibility, availability, performance on a phone, where data is stored.
- **Prioritise.** A common method is **MoSCoW**: Must have, Should have, Could have, Won't have this time. Must-haves become pass-or-fail gates in the evaluation.

## Hosting models

| | Hosted SaaS | Self-hosted |
|---|---|---|
| Who runs the servers | The vendor | Your team or a contractor |
| Upgrades and security patches | The vendor | You |
| Typical cost shape | Subscription, often per user per year | Little or no licence fee; costs for servers and staff time |
| Customisation | Limited to what the vendor allows | As far as your skills and the licence allow |
| Main risk | Dependence on one vendor's prices and roadmap | Under-resourcing: missed patches and fragile upgrades |

Software can also be **open source**, meaning its source code is published under a licence that lets anyone study, change and share it. Moodle is a well-known open-source LMS. It is released under the GNU General Public License, version 3 or later. Its official site describes three routes: download it and host it yourself, buy a MoodleCloud site run by the company that makes Moodle, or work with a Moodle Certified Partner or service provider. So "open source" and "self-hosted" are not the same thing: you can pay someone to host open-source software, and you can still change providers later because the code is open.

:::warning Common mistake
A common mistake is to treat open source as free. There may be no licence fee, but someone must run, secure, upgrade and back up the platform, and that staff time is usually the largest cost. Equally, a hosted subscription is not the whole bill: training, integrations and migration still cost money. Compare the **total** cost, not the price list.
:::

## Total cost of ownership

**Total cost of ownership (TCO)** adds up every cost over a fixed period, usually three to five years: setup and migration, licences or subscriptions, hosting, staff time for administration and upgrades, integrations, training and support.

:::example Worked example: a three-year comparison
These figures are invented for the example. Riverbend has 900 learners and compares two options over three years.

\`\`\`javascript
function totalCost(option, years, learners) {
  const licences = option.perLearnerPerYear * learners * years;
  const running = (option.hostingPerYear + option.staffDaysPerYear * option.dayRate) * years;
  return option.setup + licences + running;
}

const hosted = { setup: 4000, perLearnerPerYear: 9, hostingPerYear: 0, staffDaysPerYear: 10, dayRate: 300 };
const selfHosted = { setup: 9000, perLearnerPerYear: 0, hostingPerYear: 2400, staffDaysPerYear: 40, dayRate: 300 };
\`\`\`

- Hosted: 4,000 setup + 24,300 subscriptions (9 x 900 x 3) + 9,000 staff time (10 days x 300 x 3) = **37,300**.
- Self-hosted: 9,000 setup + 0 licences + 43,200 running costs ((2,400 + 40 x 300) x 3) = **52,200**.

The self-hosted option has no licence fee, but 40 days a year of staff time makes it more expensive here. Change the assumptions, such as a school that already employs a skilled administrator, and the answer can flip. That is why you write the assumptions down next to the numbers.
:::

## Data ownership, export and privacy

Before signing, find out what happens to your data, including when you leave:

- **Export.** Can you export courses, enrolments, submissions, grades and logs in documented, machine-readable formats? Ask for a test export during the trial, and try to open it.
- **Exit terms.** How long after the contract ends can you retrieve data, and when is it deleted?
- **Personal data rights.** In the EU and UK, people have a right of access to their personal data (Article 15 of the GDPR). There is also a narrower right to data portability (Article 20). It covers data the person provided, processed by automated means on the basis of consent or a contract. It does not cover processing for a public-interest task, which publicly funded schools often rely on. Ask how the platform supports both rights, and check your lawful basis with whoever is responsible for data protection.
- **Privacy.** Where is data stored, who can access it, how long is it kept, and what does the contract say about the vendor's use of it? Learner data, especially children's, deserves the strictest answers. This course only orients you; [Privacy-Aware Learning Analytics](#/course/privacy-aware-learning-analytics) goes into the detail.

## Real-world application

Write down your exit plan *before* you choose. If you cannot describe how you would move to another platform in three years, with which export and in what format, you have found the biggest risk in the decision.`,
          keyTerms: [
            {
              term: "Non-functional requirement",
              definition: "A quality the system must have, such as accessibility, availability or data residency, rather than a feature.",
            },
            {
              term: "MoSCoW",
              definition: "A prioritisation method: Must have, Should have, Could have, Won't have this time.",
            },
            {
              term: "Hosted SaaS",
              definition: "Software as a service: the vendor runs the platform and you subscribe to use it.",
            },
            {
              term: "Open source",
              definition: "Software whose source code is published under a licence that lets anyone study, change and share it.",
            },
            {
              term: "Total cost of ownership",
              definition: "All the costs of a system over a set period, including staff time, training and migration.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Whose job is it?",
            prompt: "For a school choosing between a hosted SaaS platform and running an open-source platform itself, sort each responsibility by who normally carries it.",
            categories: [
              "Usually the vendor's job with hosted SaaS",
              "Usually your team's job when self-hosting",
              "The school's job either way",
            ],
            items: [
              {
                text: "Applying security patches to the platform software within days of release",
                category: "Usually the vendor's job with hosted SaaS",
              },
              {
                text: "Keeping the servers running and restoring them after a hardware failure",
                category: "Usually the vendor's job with hosted SaaS",
              },
              {
                text: "Planning and testing major version upgrades on your own servers",
                category: "Usually your team's job when self-hosting",
              },
              {
                text: "Configuring backups of the database and uploaded files on your own infrastructure",
                category: "Usually your team's job when self-hosting",
              },
              {
                text: "Deciding how long learner data is kept and making sure that is lawful",
                category: "The school's job either way",
              },
              {
                text: "Designing courses and training teachers to use the platform well",
                category: "The school's job either way",
              },
              {
                text: "Checking that course content meets accessibility needs",
                category: "The school's job either way",
              },
            ],
            explain: "Hosting moves operational work such as patching, uptime and server restores to the vendor. Self-hosting brings upgrades and backups in-house. Responsibilities for learners, including lawful data use, course design, training and accessible content, stay with the school whichever model it chooses.",
          },
          check: [
            {
              type: "single",
              prompt: "Which statement about Moodle and hosting is accurate?",
              options: [
                "Moodle is GPL-licensed and can be self-hosted, on MoodleCloud or by a partner",
                "Moodle has no licence fee, so a school that hosts it has no running costs to budget",
                "Because Moodle is open source, schools have to host it on their own servers",
                "Moodle's GPL licence lets schools use it but not change its code",
              ],
              answer: 0,
              feedback: [
                "Correct: open-source licensing and the hosting model are separate choices.",
                "There is no licence fee, but running, securing and upgrading it costs staff time or a hosting fee.",
                "Open source describes the licence, not where it runs; hosted options exist.",
                "The GPL lets anyone study and change the code; changed versions that are distributed must stay under the GPL.",
              ],
              explain: "Moodle is licensed under the GNU GPL version 3 or later and offers self-hosting, MoodleCloud and partner-hosted routes.",
            },
            {
              type: "scenario",
              scenario: "A vendor's contract says data \"may be provided on request at the end of the term\" but does not name any format. Everything else about the platform looks good.",
              prompt: "What should the school do before signing?",
              options: [
                "Reject every platform that has any contract",
                "Require a documented export format, a test export and exit terms in the contract",
                "Ask teachers and learners to download their own work every week, in case it is lost",
                "Sign now, because the contract already promises the data on request",
              ],
              answer: 1,
              feedback: [
                "Contracts are normal. The point is to make their data terms specific.",
                "Correct: a tested export and clear exit terms are what make leaving possible.",
                "This shifts the burden to staff and learners and would not cover enrolments, grades or course structure.",
                "A vague promise with no format could mean a pile of PDFs that no other system can import.",
              ],
              explain: "Data ownership is only real if you can get your data out in a usable format, so test it and put it in the contract.",
            },
          ],
          takeaways: [
            "Gather requirements from every group of users, write them as user stories and prioritise with a method such as MoSCoW.",
            "Hosted SaaS moves operations to a vendor; self-hosting keeps them in-house; open source is about the licence, not the hosting.",
            "Compare total cost of ownership over several years, with the assumptions written down.",
            "Test exports and agree exit, retention and privacy terms before you sign.",
          ],
          resources: [
            {
              title: "About Moodle (Moodle Docs)",
              url: "https://docs.moodle.org/en/About_Moodle",
              note: "Licence and hosting routes for Moodle",
            },
            {
              title: "Art. 20 GDPR: Right to data portability",
              url: "https://gdpr-info.eu/art-20-gdpr/",
              note: "The text of the portability right and the conditions that limit it",
            },
          ],
        },
        {
          id: "weighted-evaluation-matrix",
          title: "Scoring platforms with a weighted evaluation matrix",
          objectives: [
            "Build a weighted evaluation matrix with must-have gates",
            "Calculate weighted scores and rank platforms in JavaScript",
            "Test whether a decision is sensitive to the chosen weights",
          ],
          body: `After requirements and costs, you usually have two to four realistic options, each better at some things than others. A **weighted evaluation matrix** turns that tangle into a structured, explainable decision. Its value is less in the final number than in forcing everyone to agree, in advance, what matters and how much.

## The parts of a matrix

1. **Must-have gates.** Requirements that are pass or fail, such as single sign-on with the school's identity provider or a documented data export. An option that fails any gate is out, however well it scores elsewhere.
2. **Criteria.** The qualities you will score: teaching features, accessibility, integration, cost, support. Each comes from your requirements.
3. **Weights.** How much each criterion matters, agreed *before* scoring. Weights adding up to 100 are easy to read.
4. **Scores.** Each option scored on each criterion, for example from 1 (poor) to 5 (excellent), with **evidence** written next to the score.
5. **Weighted score.** The sum of weight x score for each criterion, divided by the sum of the weights. On a 1 to 5 scale, the result is also between 1 and 5.

:::example Worked example: three platforms for Riverbend
The must-haves are \`sso\` and \`data-export\`. The criteria and weights are teaching 30, accessibility 25, integration 20, cost 15 and support 10.

| Criterion | Weight | Platform A | Platform B | Platform C |
|---|---|---|---|---|
| Teaching features | 30 | 4 | 5 | 5 |
| Accessibility | 25 | 4 | 3 | 5 |
| Integration | 20 | 3 | 4 | 5 |
| Cost | 15 | 3 | 2 | 5 |
| Support | 10 | 4 | 2 | 5 |
| **Must-haves** | | SSO, export | SSO, export | SSO only |

Platform C scores 5 on everything, but it has no documented data export, so it fails a gate and is excluded. Then:

- A: (30x4 + 25x4 + 20x3 + 15x3 + 10x4) / 100 = 365 / 100 = **3.65**
- B: (30x5 + 25x3 + 20x4 + 15x2 + 10x2) / 100 = 355 / 100 = **3.55**

In code, one option's weighted score looks like this:

\`\`\`javascript
function weightedScore(scores, criteria) {
  const totalWeight = criteria.reduce((sum, c) => sum + c.weight, 0);
  const points = criteria.reduce((sum, c) => sum + c.weight * scores[c.id], 0);
  return points / totalWeight;
}
\`\`\`

Dividing by \`totalWeight\` means the function still works if the weights do not add up to exactly 100.
:::

## Sensitivity: would different weights change the answer?

A 0.10 lead is small. Before recommending Platform A, test how **sensitive** the result is to the weights. Suppose the teachers argue that teaching features matter more, and the weights become teaching 45 and accessibility 10, with the rest unchanged. Then A still scores 3.65, but B rises to **3.85** and takes the lead.

That does not mean the matrix failed. It shows that the decision depends on a value judgement, how much accessibility matters relative to teaching features, and it should be made openly by the people responsible. For a school with legal duties towards disabled learners, cutting accessibility to 10 would be hard to justify. Reporting the sensitivity check alongside the result is what makes the recommendation honest.

## Evidence for every score

A score without evidence is an opinion. Good evidence includes:

- a **sandbox trial** in which teachers and learners carry out real tasks from your user stories;
- an **accessibility conformance report** from the vendor, checked with your own testing;
- a **test export** opened in another tool;
- **reference conversations** with similar institutions using the platform;
- the **TCO calculation**, converted to a score with a rule agreed in advance.

:::warning Common mistake
A common mistake is to set the weights after looking at the scores, often without meaning to, so that the favourite option wins. Agree and record the criteria, weights and must-haves before the trials begin, because hands-on trials quickly create favourites and criteria written afterwards tend to describe the favourite. Have more than one person score independently before comparing.
:::

## Real-world application

The matrix becomes part of the decision record. A year later, when someone asks "why did we choose this platform?", you can show the requirements, the gates, the weights, the evidence and the sensitivity check. That record also makes the next review faster, because you only need to rescore what has changed.`,
          keyTerms: [
            {
              term: "Must-have gate",
              definition: "A pass-or-fail requirement; an option that fails it is excluded regardless of its other scores.",
            },
            {
              term: "Weight",
              definition: "How much a criterion counts in the overall score, agreed before scoring.",
            },
            {
              term: "Weighted score",
              definition: "The sum of weight times score across criteria, divided by the sum of the weights.",
            },
            {
              term: "Sensitivity check",
              definition: "Testing whether reasonable changes to the weights would change which option comes out on top.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Rank platforms with gates and weights",
            prompt: `Write \`rankPlatforms(criteria, mustHaves, options)\`.

1. Exclude any option whose \`has\` array is missing **any** id in \`mustHaves\`.
2. For each remaining option, calculate the weighted score: the sum of \`weight x score\` over the criteria, divided by the sum of the weights. Round it to two decimal places with \`Math.round(x * 100) / 100\`.
3. Return an array of \`{ name, score }\` objects sorted by score, highest first.`,
            starter: `const criteria = [
  { id: "teaching", weight: 30 },
  { id: "accessibility", weight: 25 },
  { id: "integration", weight: 20 },
  { id: "cost", weight: 15 },
  { id: "support", weight: 10 },
];
const mustHaves = ["sso", "data-export"];
const options = [
  { name: "Platform B", has: ["sso", "data-export"], scores: { teaching: 5, accessibility: 3, integration: 4, cost: 2, support: 2 } },
  { name: "Platform A", has: ["sso", "data-export", "mobile-app"], scores: { teaching: 4, accessibility: 4, integration: 3, cost: 3, support: 4 } },
  { name: "Platform C", has: ["sso"], scores: { teaching: 5, accessibility: 5, integration: 5, cost: 5, support: 5 } },
];

function rankPlatforms(criteria, mustHaves, options) {
  // Ignores the gates and simply averages the scores: fix both problems
  return options.map((o) => {
    const values = Object.values(o.scores);
    return { name: o.name, score: values.reduce((a, b) => a + b, 0) / values.length };
  });
}`,
            solution: `const criteria = [
  { id: "teaching", weight: 30 },
  { id: "accessibility", weight: 25 },
  { id: "integration", weight: 20 },
  { id: "cost", weight: 15 },
  { id: "support", weight: 10 },
];
const mustHaves = ["sso", "data-export"];
const options = [
  { name: "Platform B", has: ["sso", "data-export"], scores: { teaching: 5, accessibility: 3, integration: 4, cost: 2, support: 2 } },
  { name: "Platform A", has: ["sso", "data-export", "mobile-app"], scores: { teaching: 4, accessibility: 4, integration: 3, cost: 3, support: 4 } },
  { name: "Platform C", has: ["sso"], scores: { teaching: 5, accessibility: 5, integration: 5, cost: 5, support: 5 } },
];

function weightedScore(scores, criteria) {
  const totalWeight = criteria.reduce((sum, c) => sum + c.weight, 0);
  const points = criteria.reduce((sum, c) => sum + c.weight * scores[c.id], 0);
  return points / totalWeight;
}

function rankPlatforms(criteria, mustHaves, options) {
  return options
    .filter((o) => mustHaves.every((m) => o.has.includes(m)))
    .map((o) => ({ name: o.name, score: Math.round(weightedScore(o.scores, criteria) * 100) / 100 }))
    .sort((a, b) => b.score - a.score);
}`,
            tests: [
              {
                name: "Platform C fails a must-have and is excluded",
                check: "rankPlatforms(criteria, mustHaves, options).length === 2 && !rankPlatforms(criteria, mustHaves, options).some((r) => r.name === \"Platform C\")",
              },
              {
                name: "Platform A ranks first with 3.65",
                check: "(() => { const r = rankPlatforms(criteria, mustHaves, options); return r[0].name === \"Platform A\" && Math.abs(r[0].score - 3.65) < 1e-9; })()",
              },
              {
                name: "Platform B scores 3.55",
                check: "Math.abs(rankPlatforms(criteria, mustHaves, options)[1].score - 3.55) < 1e-9",
              },
              {
                name: "weights that do not sum to 100 still give a 1-5 score, and no gates keeps every option",
                check: "(() => { const r = rankPlatforms([{ id: \"teaching\", weight: 2 }, { id: \"cost\", weight: 1 }], [], options); return r.length === 3 && r[0].name === \"Platform C\" && r[2].name === \"Platform A\" && Math.abs(r[2].score - 3.67) < 1e-9; })()",
              },
            ],
            hints: [
              "Filter first: mustHaves.every((m) => o.has.includes(m)).",
              "The weighted score is the sum of c.weight * o.scores[c.id], divided by the sum of the weights.",
              "Sort with (a, b) => b.score - a.score to put the highest score first.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "Platform C has the highest weighted score, but it cannot integrate with the school's single sign-on, which the school listed as a must-have.",
              prompt: "What should the evaluation conclude?",
              options: [
                "Average Platform C's score with the must-have result",
                "Lower the weight of integration until another platform wins",
                "Platform C is excluded because it fails a must-have gate",
                "Platform C wins because its score is highest",
              ],
              answer: 2,
              feedback: [
                "A gate is pass or fail; it is not averaged into a score.",
                "Changing weights after seeing results undermines the whole process, and it would not fix a failed gate anyway.",
                "Correct: must-haves are gates applied before scoring.",
                "Scores only compare options that pass every gate.",
              ],
              explain: "Must-have gates exclude options outright. Weighted scores then compare the options that remain.",
            },
            {
              type: "single",
              prompt: "Why run a sensitivity check on the weights?",
              options: [
                "To remove criteria whose scores barely differ between the platforms being compared",
                "To show that the scores are objective, so no evidence is needed for each one",
                "To raise the top platform's score so the result looks more decisive",
                "To see whether reasonable weight changes would change the winner",
              ],
              answer: 3,
              feedback: [
                "Criteria come from requirements; a small difference in scores is not a reason to drop one.",
                "Evidence is still needed for every score; sensitivity checks test the weights, not the scores.",
                "Sensitivity checks examine stability, not how to inflate scores.",
                "Correct: if the winner flips under reasonable weights, decision-makers need to know that.",
              ],
              explain: "A close result that flips under plausible weights should be reported openly, with the value judgement it depends on.",
            },
          ],
          takeaways: [
            "A matrix has must-have gates, criteria, weights agreed in advance, evidence-based scores and a weighted total.",
            "Options that fail a gate are excluded before scoring.",
            "Weighted score = sum of weight x score divided by the sum of the weights.",
            "Run and report a sensitivity check, especially when the scores are close.",
          ],
        },
        {
          id: "course-summary-and-revision",
          title: "Course summary and revision",
          objectives: [
            "Recall the key ideas from each module of the course",
            "Check your understanding against a revision checklist and self-test prompts",
            "Choose a next course that fits your goals",
          ],
          body: `You have looked at learning platforms from the outside (who uses them and why), from underneath (data and architecture), from the rules that drive them (completion, progress, release and permissions) and from the decision to adopt one. This lesson pulls the threads together.

## Module recap

**Module 1: Learning platforms and the people who use them.** An LMS organises courses, manages enrolment, delivers and assesses activities, tracks progress, supports communication and reports. A VLE overlaps with it, an LXP is learner-led, a MOOC platform runs open courses at very large scale, and an SIS is the institution's system of record. The core actors are learners, instructors, teaching assistants, administrators and guardians, each with distinct jobs. User stories with a "so that" make those jobs testable, and least privilege limits what each actor can see and do.

**Module 2: The core domain model.** Courses hold content; sections hold runs of a course; enrolments link users to sections with a role and a status. In SQL, keys and constraints enforce the model's rules, \`NULL\` means unknown, and a \`LEFT JOIN\` with its filter in \`ON\` keeps rows that have no matches. Submissions, grades and completions are separate records, and a grading method turns several attempts into one grade.

**Module 3: How a learning platform is built.** Clients display; the API server authenticates, authorises, applies rules and tracks; the database and file storage keep records and media; an identity provider handles sign-in; background jobs do slow, retryable work; integrations connect rostering, external tools and video. One request flows from authentication through authorisation and release checks to tracking and response. Background jobs must be idempotent.

**Module 4: Progress, completion and permissions.** Completion criteria such as view, submit, grade and passing grade are combined with "all". Untracked activities are a third state. Progress counts completed required activities over required activities. Release conditions combine dates, prerequisites and other rules. RBAC assigns roles within a scope, checks specific permissions and denies by default, with relationship checks where roles are not enough.

**Module 5: Designing courses and choosing a platform.** Predictable module patterns, clear channels and accessible pages make a course usable. Choosing a platform starts with requirements, compares hosting models and total cost of ownership, tests data export and privacy terms, and ends with a weighted matrix with must-have gates, evidence and a sensitivity check.

## Revision checklist

You are ready to move on if you can:

- explain the difference between an LMS and an SIS, and say which one is the system of record for a given fact;
- draw the relationships between course, section, module, activity, enrolment and user;
- write a SQL query that counts enrolments per course, including courses with none;
- list the steps a platform takes when a learner opens a lesson, and say where 401, 403 and 404 come from;
- explain why a reminder job must be idempotent;
- implement completion, progress, unlock and permission checks, including the "no" cases;
- calculate a three-year total cost and a weighted score, and explain what a sensitivity check showed.

## Self-test prompts

Answer these without looking back, then check:

1. A learner has submitted an essay that needs a passing grade for completion, and it has not been marked. What are its submission, grade and completion states?
2. Why does a TA role usually lack \`course:edit\`?
3. A course has 10 required activities and 4 optional ones. A learner has completed 6 required and 4 optional activities. What is their progress?
4. Why must permission checks run on the server, even when the interface hides buttons?
5. Why can an open-source platform still have a high total cost of ownership?

Answers in brief: (1) submitted, not graded, not complete; (2) least privilege, because TAs grade but should not change the course design; (3) 60%; (4) the client can be bypassed; (5) staff time for hosting, security, upgrades and support.

## Where to go next

- To make the courses you build usable by everyone, continue with [Digital Classroom Accessibility](#/course/digital-classroom-accessibility).
- To design quizzes and question banks well, take [Interactive Quiz Authoring](#/course/interactive-quiz-authoring).
- To go deeper into the event records behind tracking, such as xAPI and Caliper, take [Learning Event Data Models](#/course/learning-event-data-models).
- For weighting, moderation and grade release, take [Gradebook Workflow Design](#/course/gradebook-workflow-design).
- For LTI, content packaging and other standards, take [Learning Content Interoperability](#/course/learning-content-interoperability).
- To test your designs with real learners, take [Educational App Usability Testing](#/course/educational-app-usability-testing).
- To strengthen the technical foundations, [JavaScript Fundamentals](#/course/javascript-fundamentals) and [Databases and SQL](#/course/databases-sql) go further than this course.`,
          keyTerms: [
            {
              term: "System of record",
              definition: "The system whose copy of a fact is treated as authoritative.",
            },
            {
              term: "Deny by default",
              definition: "Refusing any action that is not explicitly granted.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Map a platform you know",
            prompt: "Choose a learning platform you have used as a learner, teacher or administrator. Describe how it handles three things from this course: how sections and enrolments are represented, what completion criteria it offers, and how its roles are scoped. Then name one change you would make to how a course on it is set up, and why.",
            guidance: `A strong answer:

- **Uses the course's vocabulary precisely**: section, enrolment, role, scope, completion criterion, release condition.
- **Describes observed behaviour**, for example "the progress bar counts optional readings", rather than guessing at internals you cannot see.
- **Connects one design choice to its effect on learners**, such as how a "view" criterion makes progress bars misleading.
- **Proposes a specific, testable change**, such as "use a passing-grade criterion on the weekly check and exclude extension readings from progress", with the reason.
- **Uses no real learner data**: describe patterns, not people.`,
          },
          check: [
            {
              type: "multi",
              prompt: "Which statements summarise this course correctly? Select all that apply.",
              options: [
                "A weighted matrix should average must-have results into the total score",
                "Enrolments link users to sections and carry the role and status",
                "Permission checks can safely be left to the client if buttons are hidden",
                "Progress should count completed required activities over required activities",
              ],
              answers: [1, 3],
              feedback: [
                "Must-haves are gates: an option that fails one is excluded, not averaged in.",
                "Correct: roles and statuses belong to the relationship between a user and a section.",
                "The client can be bypassed; every permission must be checked on the server.",
                "Correct: optional and untracked activities are left out.",
              ],
              explain: "Enrolments and required-only progress are central ideas from Modules 2 and 4. Permissions are checked on the server (Module 3), and must-haves are gates rather than weighted scores (Module 5).",
            },
          ],
          takeaways: [
            "Platforms are shared, structured data about courses, people and learning, governed by explicit rules.",
            "Separate records (enrolment, submission, grade, completion) and scoped roles prevent whole classes of bugs.",
            "Choosing a platform is a requirements, cost, data and evidence problem, not a demo contest.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "multi",
            prompt: "Which practices improve the accessibility of a course page? Select all that apply.",
            options: [
              "Providing captions and transcripts for videos",
              "Using real h1 and h2 headings instead of bold text",
              "Marking overdue work only in red",
              "Writing link text such as \"Take the cell structure quiz\"",
              "Putting key instructions in an image so they look the same everywhere",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Correct: captions and transcripts help deaf learners and anyone in a noisy place.",
              "Correct: headings let screen-reader users navigate by section.",
              "Colour alone excludes learners who cannot distinguish it; add text as well.",
              "Correct: descriptive link text makes sense out of context.",
              "Text in an image cannot be resized, reflowed or read by many screen readers; real text works for everyone.",
            ],
            explain: "Real headings, descriptive links and captions are baseline accessibility practices; colour must never be the only signal, and instructions belong in real text rather than images.",
          },
          {
            type: "single",
            prompt: "Which requirement is non-functional?",
            options: [
              "Course pages must work with a screen reader and on a phone",
              "Teachers can create a quiz with multiple-choice questions",
              "Learners can submit an assignment as a file",
              "Guardians can see their child's upcoming deadlines",
            ],
            answer: 0,
            feedback: [
              "Correct: it describes a quality (accessibility and device support), not a feature.",
              "Creating a quiz is a feature, so it is functional.",
              "Submitting a file is a feature, so it is functional.",
              "Seeing deadlines is a feature, so it is functional.",
            ],
            explain: "Functional requirements describe what the system does; non-functional ones describe qualities such as accessibility, performance and availability.",
          },
          {
            type: "scenario",
            scenario: "A school compares a hosted platform costing 9 per learner per year with an open-source platform it would host itself. The IT manager says the open-source option is obviously cheaper because it has no licence fee.",
            prompt: "What is the best response?",
            options: [
              "Choose the hosted option, because a vendor's support makes it cheaper over time",
              "Compare total cost of ownership over several years, not just the licence fee",
              "Compare first-year costs only, since prices change later",
              "Agree, because self-hosting reuses servers and staff the school already pays for",
            ],
            answer: 1,
            feedback: [
              "Support may be included, but that alone does not settle the cost; only a full comparison does.",
              "Correct: staff time and running costs can outweigh a licence fee, or not; only the full comparison shows which.",
              "Set-up and migration costs cluster in the first year while running costs continue, so a one-year view distorts the comparison.",
              "Existing servers and staff still cost something: upgrades, security and support take real time, often the largest cost.",
            ],
            explain: "TCO includes every cost over the period, and the answer depends on assumptions that should be written down.",
          },
          {
            type: "fill",
            prompt: "Moodle is released under the GNU General Public ____, version 3 or later.",
            accept: ["License", "Licence"],
            explain: "Moodle is open-source software licensed under the GNU GPL, version 3 or (at your option) any later version.",
          },
          {
            type: "code",
            language: "javascript",
            prompt: "Complete the filter so that only options with every must-have capability are kept.",
            code: "const eligible = options.filter((o) => mustHaves.____((m) => o.has.includes(m)));",
            accept: ["every"],
            explain: "every returns true only if the test passes for all must-haves; some would wrongly keep options that meet just one.",
          },
          {
            type: "order",
            prompt: "Put these platform-selection steps in a sensible order.",
            items: [
              "Interview users and write prioritised requirements",
              "Agree must-have gates, criteria and weights",
              "Trial the options against the agreed gates and criteria, including a test export",
              "Score each option and calculate weighted totals",
              "Run a sensitivity check and write the recommendation",
            ],
            explain: "Requirements come first; gates, criteria and weights are agreed before the trial, which tests the options against them, and fixed before scoring so they cannot be bent towards a favourite; evidence comes before scores; the sensitivity check tests the result.",
          },
          {
            type: "short",
            prompt: "Explain why you should test a platform's data export before choosing it, and name two things the export should include.",
            modelAnswer: "A platform you cannot leave locks you into its prices and roadmap, and a vague promise of data may produce something no other system can import. Testing an export during the trial shows whether your data really comes out in a documented, machine-readable format. It should include things such as enrolments, grades, submissions, course structure and content, and activity logs.",
            keyPoints: [
              "Exit and lock-in risk: you must be able to leave",
              "Test it during the trial rather than trusting a promise",
              "Names at least two data types, such as enrolments, grades, submissions or course content",
            ],
            explain: "Data ownership is only real when a usable export has been demonstrated.",
          },
        ],
      },
    },
  ],
  project: {
    title: "Riverbend platform report and course model prototype",
    brief: `Riverbend Community School (fictional) has about 900 learners aged 11 to 16 and 70 staff. Teaching currently runs on email, shared drives and spreadsheets. Class lists live in the school's student information system (SIS). The head teacher has asked you for two things.

**1. A platform requirements and evaluation report** (about 2 to 4 pages, or the equivalent in slides) that recommends how Riverbend should choose a learning platform. It covers the people who will use the platform, prioritised requirements, a comparison of at least one hosted SaaS option and one self-hosted or open-source option (Moodle is a good example), a three-year total cost of ownership with written assumptions, data ownership and privacy questions, and a weighted evaluation matrix with must-have gates and a sensitivity check. You may describe real products from their public documentation or use fictional "Platform A, B and C" profiles; either way, state your sources and your assumptions, and never invent claims about real products.

**2. A working mini course model** in JavaScript (\`course-model.js\` plus a test file) that represents one Riverbend course and implements its core rules: completion, progress, release conditions and scoped permissions. It runs with Node.js and needs no framework. Tests can use \`node:test\` and \`node:assert\`, or plain \`console.assert\`.

**Testing your model.** Node.js (version 22 or later) has a built-in test runner, so you need no framework. Put three files in one folder:

\`\`\`json
{ "type": "module" }
\`\`\`

That is \`package.json\`; it lets \`.js\` files use \`import\` and \`export\`. Then export your rules from \`course-model.js\`:

\`\`\`js
export function isComplete(activity, record) {
  if (!activity.criteria || activity.criteria.length === 0) return null; // not tracked
  const r = record || {};
  return activity.criteria.every((criterion) => {
    if (criterion === "view") return r.viewed === true;
    if (criterion === "passGrade") return typeof r.grade === "number" && r.grade >= activity.passMark;
    return false; // add "submit", "grade" and "manual" here
  });
}
\`\`\`

and test them in \`course-model.test.js\`:

\`\`\`js
import { test } from "node:test";
import assert from "node:assert";
import { isComplete } from "./course-model.js";

test("a view activity is complete once viewed", () => {
  assert.strictEqual(isComplete({ criteria: ["view"] }, { viewed: true }), true);
  assert.strictEqual(isComplete({ criteria: ["view"] }, null), false);
});

test("a graded activity needs the pass mark", () => {
  const quiz = { criteria: ["passGrade"], passMark: 60 };
  assert.strictEqual(isComplete(quiz, { grade: 59 }), false);
  assert.strictEqual(isComplete(quiz, { grade: 60 }), true);
});

test("an untracked activity returns null", () => {
  assert.strictEqual(isComplete({ criteria: [] }, { viewed: true }), null);
});
\`\`\`

Run \`node --test\` in the folder. It finds files whose names end in \`.test.js\`, runs every \`test\`, and prints a tick or a cross for each one with a pass and fail count. Add one \`test\` per rule you implement, using the functions and tests you wrote in Modules 3 and 4 as a starting point.

Use synthetic data only, with ids such as \`learner-0042\` and invented names marked as synthetic. Do not collect or include real learner information, and do not design features that monitor learners more than the platform's purpose requires.`,
    requirements: [
      "The report lists at least 8 requirements written as user stories with a \"so that\" clause, covering at least 4 different actors, each labelled Must, Should or Could",
      "The report compares at least one hosted SaaS option and one self-hosted or open-source option, including a three-year total cost of ownership with every assumption written down",
      "The report includes a weighted evaluation matrix with at least 5 criteria, weights agreed before scoring that sum to 100, at least 2 must-have gates, a one-line piece of evidence for every score and a sensitivity check",
      "The report has a data ownership and privacy section covering export formats, exit terms, data location, retention and who may access learner data",
      "The prototype models an organisation, a course with at least 2 modules and 6 activities, at least 2 sections and enrolments with roles and statuses, as JSON-compatible objects",
      "The prototype implements isComplete, progressPercent, isUnlocked and can, with untracked activities returning null, progress counting only required activities and permissions scoped to courses and denied by default",
      "The prototype has at least 12 automated tests, including at least 4 tests of cases that must return false, 0 or null, and all tests pass",
      "All data in both deliverables is synthetic, and the report links each recommendation to a requirement",
    ],
    milestones: [
      {
        id: "requirements",
        title: "Gather and prioritise requirements",
        description: "Identify Riverbend's actors and write prioritised user stories, separating functional from non-functional requirements.",
        checks: [
          "At least 8 user stories exist, each with an actor, a capability and a \"so that\" reason",
          "Every story is labelled Must, Should or Could, and at least 2 Musts are marked as gates for the evaluation",
          "At least 2 non-functional requirements are included, such as accessibility or data location",
        ],
      },
      {
        id: "domain-model",
        title: "Build the domain model",
        description: "Create synthetic data for one Riverbend course: organisation, course, modules, activities with completion criteria and release conditions, sections, enrolments and role assignments.",
        checks: [
          "JSON.stringify can serialise the whole data set without errors",
          "Enrolments refer to sections by id, and each carries a role and a status",
          "At least one activity is optional, one is untracked, one has a prerequisite and one has an availableFrom date",
        ],
      },
      {
        id: "rules-and-tests",
        title: "Implement and test the rules",
        description: "Implement isComplete, progressPercent, isUnlocked and can, and write tests for both the yes and the no cases.",
        checks: [
          "Running the tests with Node.js shows at least 12 passing tests and no failures",
          "Tests cover a pass mark met exactly, an untracked activity, a course with no required activities and a role used outside its scope",
          "Changing one rule deliberately, for example > instead of >= at the pass mark, makes at least one test fail",
        ],
      },
      {
        id: "evaluation",
        title: "Cost and score the options",
        description: "Calculate a three-year TCO for each option, agree criteria and weights, score with evidence and run a sensitivity check.",
        checks: [
          "The TCO calculation can be rerun from the written assumptions and gives the same totals",
          "Weights were recorded before scores, and every option failing a gate is excluded with the reason stated",
          "The sensitivity check states whether a plausible change of weights changes the leading option",
        ],
      },
      {
        id: "report",
        title: "Write the recommendation",
        description: "Write the report, including the data ownership and privacy section, and link each recommendation to the requirements behind it.",
        checks: [
          "A reader can trace each recommendation back to at least one requirement",
          "The exit plan names the export formats and what data they include",
          "A colleague can read the summary in two minutes and state the recommendation and its main risk",
        ],
      },
    ],
    testCases: [
      {
        name: "Progress ignores optional work",
        steps: "Give a learner completions for 2 of 5 required activities and 1 optional activity, then call progressPercent.",
        expected: "The result is 40, not 50.",
      },
      {
        name: "Instructor role stays in its course",
        steps: "Assign staff-0007 as instructor in course A and learner in course B. Call can for course:edit in each course.",
        expected: "true for course A and false for course B.",
      },
      {
        name: "Combined release conditions",
        steps: "Give an activity a prerequisite and an availableFrom date. Call isUnlocked before the date with the prerequisite complete, and after the date without it.",
        expected: "Both calls return false; only after the date with the prerequisite complete does it return true.",
      },
      {
        name: "Pass mark is inclusive and null is not zero",
        steps: "Call isComplete on a passGrade activity with passMark 6 using grades 6, 5 and null.",
        expected: "true, false and false respectively, with no errors.",
      },
      {
        name: "Must-have gate in the matrix",
        steps: "Give one option the best scores on every criterion but no data export, where data export is a must-have. Rank the options.",
        expected: "That option is excluded from the ranking and the report says why.",
      },
    ],
    rubric: [
      {
        criterion: "Requirements",
        levels: {
          excellent: "Stories cover every relevant actor with clear reasons, are prioritised, include non-functional needs and drive the evaluation criteria and gates.",
          proficient: "Stories are clear and prioritised, but one actor or the link to the evaluation criteria is weak.",
          developing: "Requirements are features without actors or reasons, or are not prioritised.",
        },
      },
      {
        criterion: "Domain model",
        levels: {
          excellent: "Sections, enrolments, roles, activities and completion criteria are modelled cleanly with ids and references; the data exercises every rule, including edge cases.",
          proficient: "The model is sound, with minor issues such as a role stored on the user or a missing edge case in the data.",
          developing: "People are stored inside the course, or key entities such as sections or enrolments are missing.",
        },
      },
      {
        criterion: "Rule correctness and tests",
        levels: {
          excellent: "All four functions are correct, including untracked activities, empty courses, inclusive pass marks, scope and deny by default; tests cover yes and no cases and catch deliberate mistakes.",
          proficient: "Functions are correct for normal cases, with one edge case missed or untested.",
          developing: "One or more functions give wrong answers, or there are few tests and almost none for the no cases.",
        },
      },
      {
        criterion: "Evaluation rigour",
        levels: {
          excellent: "TCO assumptions are explicit and reproducible; gates and weights were fixed before scoring; every score has evidence; the sensitivity check is reported honestly.",
          proficient: "The matrix and TCO are sound, but evidence is thin for some scores or the sensitivity check is brief.",
          developing: "Scores lack evidence, weights appear to have been chosen after scoring, or TCO leaves out staff time.",
        },
      },
      {
        criterion: "Data ownership and privacy",
        levels: {
          excellent: "Export formats, exit terms, data location, retention and access are addressed specifically, and only synthetic data is used throughout.",
          proficient: "Most data questions are addressed, with one area left vague.",
          developing: "Data ownership or privacy is missing, or real personal data appears in the work.",
        },
      },
      {
        criterion: "Communication",
        levels: {
          excellent: "The report leads with a clear recommendation and its main risk, traces each recommendation to requirements and is easy to scan.",
          proficient: "The recommendation is clear, but the structure or traceability could be better.",
          developing: "The recommendation is hard to find or not supported by the analysis.",
        },
      },
    ],
    estimatedMinutes: 600,
    stretch: [
      "Add a remindersToSend background job with an idempotency key, and test that running it twice sends nothing new",
      "Add a guardian role with a relationship check so guardians can view only their linked learner's progress",
      "Store the model in SQLite tables with keys and CHECK constraints, and write the progress query in SQL",
      "Turn the evaluation matrix into a small script that reads criteria and scores from a JSON file and prints the ranking and a sensitivity table",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario: "A school's office keeps admissions, timetables and the results printed on transcripts in one system. Teachers use another system to set homework, grade it and track who has completed what.",
        prompt: "Which pairing is correct?",
        options: [
          "The first is a MOOC platform and the second is an SIS",
          "Both are LXPs",
          "The first is an SIS and the second is an LMS",
          "The first is an LMS and the second is an SIS",
        ],
        answer: 2,
        feedback: [
          "A MOOC platform runs open courses; it does not hold a school's admissions.",
          "LXPs are learner-led content platforms, mostly for workplace learning.",
          "Correct: the SIS is the system of record for official data; the LMS runs teaching.",
          "This reverses the roles of the two systems.",
        ],
        explain: "The SIS holds official learner records; the LMS manages teaching, submissions, grading and completion.",
      },
      {
        type: "single",
        prompt: "Which user story best expresses a guardian's need while respecting least privilege?",
        options: [
          "Guardians need a login",
          "As a guardian, I want to see the class's grades, so that I can compare my child with the others",
          "As a guardian, I want teacher access, so that I can see everything",
          "As a guardian, I want to see my child's deadlines and submission status, so I can support them",
        ],
        answer: 3,
        feedback: [
          "This has no actor goal or reason and cannot be tested meaningfully.",
          "Other learners' grades are not the guardian's to see.",
          "Teacher access exposes all learners and allows changes.",
          "Correct: it is scoped to the guardian's own child and states the reason.",
        ],
        explain: "Good stories name the actor, a narrowly scoped capability and the reason for it.",
      },
      {
        type: "multi",
        prompt: "Which facts belong on an enrolment record? Select all that apply.",
        options: [
          "The section the user belongs to",
          "The user's role in that section",
          "The text of the course's first lesson",
          "The enrolment's status, such as active or withdrawn",
        ],
        answers: [0, 1, 3],
        feedback: [
          "Correct: an enrolment links a user to a section.",
          "Correct: the role describes the user's relationship to that section.",
          "Lesson content belongs to the course and its activities.",
          "Correct: status changes over time and belongs to the enrolment.",
        ],
        explain: "An enrolment links a user and a section, and carries the role, status and dates of that relationship.",
      },
      {
        type: "debug",
        language: "sql",
        prompt: "This query should count every course's enrolments in 2026-spring, showing 0 for courses with none. Click the line that makes empty courses show 1 instead of 0.",
        code: `SELECT c.code, COUNT(*) AS learners
FROM courses c
LEFT JOIN enrollments e
  ON e.course_id = c.id AND e.term = '2026-spring'
GROUP BY c.id, c.code;`,
        answerLine: 1,
        fix: "SELECT c.code, COUNT(e.id) AS learners",
        explain: "COUNT(*) counts the row the LEFT JOIN creates for a course with no match. COUNT(e.id) skips NULLs, so empty courses show 0.",
      },
      {
        type: "single",
        prompt: "A learner made quiz attempts scoring 8, then 5. The grading method is \"highest attempt\". What is the grade, and what would it be under \"latest attempt\"?",
        options: ["8, and 5 under latest", "5, and 8 under latest", "6.5 under both", "8 under both"],
        answer: 0,
        feedback: [
          "Correct: highest picks 8; latest picks the second attempt, 5.",
          "This reverses the two methods.",
          "6.5 is an average, which neither method uses.",
          "Latest uses the most recent attempt, which scored 5.",
        ],
        explain: "The grading method decides which of several attempts becomes the grade.",
      },
      {
        type: "order",
        prompt: "Put the steps of handling a learner's request for a lesson in order.",
        items: [
          "Check the session to authenticate the learner",
          "Load the activity",
          "Check enrolment and permission",
          "Check release conditions",
          "Record tracking and respond",
        ],
        explain: "Identity, then resource, then permission and availability, then tracking and the response.",
      },
      {
        type: "scenario",
        scenario: "A learner signed in this morning. They open an activity in a course they are not enrolled in.",
        prompt: "Under this course's convention, which HTTP status should the platform return?",
        options: ["500 Internal Server Error", "403 Forbidden", "404 Not Found", "401 Unauthorized"],
        answer: 1,
        feedback: [
          "Nothing has gone wrong on the server; this is an expected refusal.",
          "Correct: the user is authenticated but not allowed.",
          "The activity exists. Some systems hide that with 404, but this course's convention is 403.",
          "401 is for missing or invalid authentication.",
        ],
        explain: "403 means the server knows who the user is and refuses the action.",
      },
      {
        type: "fill",
        prompt: "An operation that has the same effect whether it runs once or several times, such as a well-built reminder job, is called ____.",
        accept: ["idempotent"],
        explain: "Idempotent jobs can be retried safely, because rerunning them does not repeat effects such as sending an email twice.",
      },
      {
        type: "multi",
        prompt: "A nightly job sends final grades from the LMS to the SIS. Last night it stopped halfway through. Which design choices make it safe to run again? Select all that apply.",
        options: [
          "Record each grade as sent once the SIS confirms it",
          "On a rerun, skip grades the SIS has already confirmed",
          "Run it inside the instructor's export request so they see any errors",
          "Send every grade again, adding a new row in the SIS each time",
        ],
        answers: [0, 1],
        feedback: [
          "Correct: a record of what succeeded is what lets a rerun know where to resume.",
          "Correct: skipping confirmed work is what makes the job idempotent.",
          "Moving slow, retryable work into a request makes the instructor wait and does not stop duplicates.",
          "Appending on every run creates duplicate grades in the SIS, which is exactly what an idempotent job avoids.",
        ],
        explain: "An idempotent background job records what it has done and skips it on a rerun, so repeating the job never repeats an effect that already happened.",
      },
      {
        type: "code",
        language: "javascript",
        prompt: "Complete the first line of isComplete so that an activity with no criteria is reported as untracked: neither complete nor incomplete.",
        code: "if (!activity.criteria || activity.criteria.length === 0) return ____;",
        accept: ["null"],
        explain: "null means the activity is not tracked, so progress leaves it out. Returning false would show it as unfinished, and true would count it as done.",
      },
      {
        type: "scenario",
        scenario: "A course has 6 required activities and 3 optional ones. A learner has completed 3 required and all 3 optional activities. A new platform shows her progress as 67%.",
        prompt: "Which counting rule is the platform using?",
        options: [
          "Required completions divided by all activities",
          "Required completions divided by required activities",
          "All completions divided by all activities",
          "All completions divided by required activities",
        ],
        answer: 2,
        feedback: [
          "That gives 3 / 9, or 33%.",
          "That is the rule the course recommends, and it gives 3 / 6, or 50%.",
          "Correct: 6 / 9 is 67%, so optional work is being counted.",
          "That gives 6 / 6, or 100%, with half the required work still to do.",
        ],
        explain: "6 completions out of 9 activities is 67%. Progress should count required activities only: 3 / 6 = 50%.",
      },
      {
        type: "single",
        prompt: "Ms Okoye is an instructor in Year 9 Science and a learner in a staff training course. Which check correctly decides whether she may edit the training course?",
        options: [
          "Check her job title in her user profile, since teachers manage course content",
          "Check whether she holds an instructor role anywhere, since instructors may edit courses",
          "Allow it, because staff can edit all courses",
          "Check whether a role she holds in the training course grants course:edit",
        ],
        answer: 3,
        feedback: [
          "Job titles are not permission assignments.",
          "An instructor role in another course does not apply here.",
          "This ignores roles and scope and breaks least privilege.",
          "Correct: permissions depend on the roles assigned in the scope being accessed.",
        ],
        explain: "Scoped RBAC asks which roles apply in this course and whether they grant the specific permission.",
      },
      {
        type: "scenario",
        scenario: "In a weighted matrix, Platform C scores highest overall but has no documented data export, which the school made a must-have. Platform A is second, 0.1 ahead of Platform B.",
        prompt: "What should the recommendation say?",
        options: [
          "Exclude C, recommend A, and say whether plausible weights put B ahead",
          "Recommend A and leave out B, since mentioning a close runner-up confuses readers",
          "Lower the weight of data export until C passes, since it scored highest overall",
          "Recommend C, because its high score shows it is strongest on everything else",
        ],
        answer: 0,
        feedback: [
          "Correct: gates first, then the ranking, with an honest sensitivity check on a close result.",
          "A 0.1 lead is close; decision-makers need to know if the result depends on the weights.",
          "Must-haves are gates, not weighted criteria, and changing them after scoring corrupts the process.",
          "A failed must-have excludes an option regardless of its score.",
        ],
        explain: "Apply gates, compare remaining scores, and report sensitivity when the margin is small.",
      },
      {
        type: "short",
        prompt: "A colleague says: \"Open-source platforms are free, so self-hosting Moodle is obviously the cheapest choice.\" Respond in three or four sentences.",
        modelAnswer: "Open source means the licence lets anyone use, study and change the code, and Moodle has no licence fee, but that is not the same as having no cost. Self-hosting means paying for servers and, usually above all, staff time for security patches, upgrades, backups and support, plus training and migration. Moodle can also be hosted on MoodleCloud or by a partner, so self-hosting is only one route. The fair comparison is a total cost of ownership over several years, with the assumptions written down.",
        keyPoints: [
          "No licence fee does not mean no cost",
          "Self-hosting adds hosting and staff time for patches, upgrades and backups",
          "Open source and self-hosting are separate choices; hosted Moodle options exist",
          "Compare total cost of ownership with explicit assumptions",
        ],
        explain: "TCO, not the licence price, is the fair basis for comparing hosting models.",
      },
    ],
  },
};
