export default {
  id: "gradebook-workflow-design",
  code: "DFA-0785",
  track: "Educational Technology",
  version: 1,
  status: "published",
  title: "Gradebook Workflow Design",
  subtitle: "Model, calculate, release and audit grades learners can trust",
  summary: "Design a gradebook from the data model up: a tested calculation engine for weights, drop-lowest, late penalties and excused work, a guarded grading workflow with an audit trail, moderation, accessible release and clean exports.",
  description: `A gradebook looks like a spreadsheet of numbers, but it is really a small, high-stakes system. It records evidence of learning, turns that evidence into a grade through rules that must be applied identically to every learner, tells people what the grade means, and feeds results to other systems such as a student information system (SIS). When any of those steps is vague, learners lose marks they earned, staff argue about whose number is right, and nobody can say who changed what.

This course teaches you to design that system deliberately. You model grade items, categories, scores and status flags in JSON and SQL, then build a calculation engine in JavaScript with tests: weighted categories, renormalised weights, drop-lowest, capped late penalties, extra credit, and the crucial difference between *excused*, *missing* and *zero*. You learn why floating-point arithmetic quietly moves learners across grade boundaries, and how to stop it.

You then treat grading as a workflow: a state machine from draft to graded to released to amended, with role-based guards, an append-only audit log and protection against two markers overwriting each other. You design rubrics and moderation, anonymous marking, timely and accessible feedback, grade passback through LTI Assignment and Grade Services, and validated CSV exports. The capstone brings it all together in a tested gradebook prototype and a grading-policy document written for learners. All learner data in the course is synthetic.`,
  school: "education",
  level: "intermediate",
  audience: "Developers, learning technologists and technically minded educators who build, configure or integrate gradebooks in a learning platform and want grades that are correct, explainable and auditable.",
  updated: "2026-12",
  tags: [
    "gradebook",
    "grading",
    "assessment",
    "weighted grades",
    "state machine",
    "audit trail",
    "rubrics",
    "moderation",
    "anonymous marking",
    "feedback",
    "lti",
    "assignment and grade services",
    "sis export",
    "csv",
    "learning management system",
    "edtech",
  ],
  skills: [
    "Model gradebook data with items, categories, scores and status flags in JSON and SQL",
    "Implement and test a grade calculation engine with weights, drop-lowest, late penalties and excused work",
    "Avoid floating-point and rounding errors at letter-grade boundaries",
    "Implement a guarded grading workflow as a state machine with an append-only audit log",
    "Design rubrics, second marking and anonymous marking workflows",
    "Publish grades accessibly and export them safely to other systems",
  ],
  objectives: [
    "Design a gradebook data model that distinguishes missing, excused, exempt, late and ungraded work",
    "Implement a tested calculation engine that handles weighted categories, empty categories, drop-lowest, capped late penalties and extra credit",
    "Calculate final grades with integer arithmetic and a single, documented rounding step so letter boundaries behave predictably",
    "Implement grade workflow transitions with role-based guards and an append-only change log that prevents silent overwrites",
    "Evaluate marking quality using rubrics, second marking with discrepancy thresholds and anonymous marking",
    "Produce validated CSV exports and explain how LTI Assignment and Grade Services pass scores back to a platform",
    "Write a transparent grading policy that learners can use to check their own grade, with need-to-know access to grades",
  ],
  prerequisites: {
    courses: ["learning-platform-basics"],
    knowledge: [
      "JavaScript functions, arrays and objects (see the JavaScript Fundamentals course)",
      "Basic SQL: SELECT, WHERE, GROUP BY and aggregate functions (see the Databases and SQL course)",
    ],
  },
  resources: [
    {
      title: "1EdTech Learning Tools Interoperability Assignment and Grade Services 2.0",
      url: "https://www.imsglobal.org/spec/lti-ags/v2p0",
      note: "The specification for line items, scores and results passed between tools and platforms",
    },
    {
      title: "1EdTech LTI standard overview",
      url: "https://www.1edtech.org/standards/lti",
      note: "Where LTI and its services fit in the learning-platform ecosystem",
    },
    {
      title: "Moodle Docs: Grade aggregation",
      url: "https://docs.moodle.org/en/Grade_aggregation",
      note: "How an open-source LMS aggregates grades, including Natural and weighted mean methods and extra credit",
    },
    {
      title: "Moodle Docs: Rubrics",
      url: "https://docs.moodle.org/en/Rubrics",
      note: "Rubric scoring in an open-source LMS, including the option that changes how a total becomes a grade",
    },
    {
      title: "Protecting Student Privacy: FERPA",
      url: "https://studentprivacy.ed.gov/ferpa",
      note: "US Department of Education guidance on education records and school-official access",
    },
    {
      title: "WCAG 2.2 Understanding: Use of Color",
      url: "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html",
      note: "Why grade status must never be shown by colour alone",
    },
    {
      title: "RFC 4180: Common Format for CSV Files",
      url: "https://www.rfc-editor.org/info/rfc4180/",
      note: "Quoting and line-ending rules for CSV exports",
    },
    {
      title: "OWASP: CSV Injection",
      url: "https://community.owasp.org/attacks/CSV_Injection",
      note: "Why exported cells that start with = + - @ can be dangerous in spreadsheets",
    },
    {
      title: "What Every Programmer Should Know About Floating-Point Arithmetic",
      url: "https://floating-point-gui.de/",
      note: "Plain-language explanation of why 0.1 + 0.2 is not 0.3",
    },
  ],
  glossary: [
    {
      term: "Grade item",
      definition: "One gradable piece of work, such as a quiz or essay, with its maximum points, category and due date. A gradebook column.",
    },
    {
      term: "Grade entry",
      definition: "One learner's result for one grade item: points, status, flags, feedback and a version number.",
    },
    {
      term: "Category",
      definition: "A group of grade items, such as Quizzes or Labs, that is weighted or aggregated as a unit.",
    },
    {
      term: "Weighted categories",
      definition: "A calculation in which each category's percentage contributes a fixed share of the final grade, regardless of how many points it holds.",
    },
    {
      term: "Renormalisation",
      definition: "Rescaling the remaining category weights so they sum to 100% when one or more categories have nothing to count yet.",
    },
    {
      term: "Excused",
      definition: "A status that removes an item from a learner's calculation entirely, so it affects neither the points earned nor the points possible.",
    },
    {
      term: "Missing",
      definition: "A status meaning work was due and not submitted. Policy decides whether it counts as zero; it must never be confused with ungraded.",
    },
    {
      term: "Exempt",
      definition: "A status meaning the learner was never required to complete an item, for example because of recognised prior learning or an approved adjustment.",
    },
    {
      term: "Drop-lowest",
      definition: "A rule that ignores a learner's lowest n scores in a category, compared as percentages, before the category is calculated.",
    },
    {
      term: "Late penalty",
      definition: "A deduction applied to late work, usually per day and capped, which must never take a score below zero.",
    },
    {
      term: "Extra credit",
      definition: "Points that can raise a grade but do not add to the points possible.",
    },
    {
      term: "Grade boundary",
      definition: "The cut-off percentage at which a letter or band changes, such as 70% for a B. Rounding policy decides what happens just below it.",
    },
    {
      term: "State machine",
      definition: "A model with a finite set of states and explicitly allowed transitions between them, each guarded by conditions.",
    },
    {
      term: "Guard",
      definition: "A condition checked before a state transition is allowed, such as the actor's role or whether a reason was given.",
    },
    {
      term: "Append-only log",
      definition: "A record that only ever gains new entries. Past entries are never edited or deleted, so history can be reconstructed.",
    },
    {
      term: "Optimistic concurrency",
      definition: "A technique where each write states the version it was based on and is rejected if someone else has changed the record since.",
    },
    {
      term: "Rubric",
      definition: "A scoring guide listing criteria and performance levels. Analytic rubrics score each criterion; holistic rubrics give one overall level.",
    },
    {
      term: "Moderation",
      definition: "Quality assurance in which marks are sampled, second-marked or reviewed to check that marking is consistent and fair.",
    },
    {
      term: "Anonymous marking",
      definition: "Marking with learner identities hidden from markers until marks are finalised, to reduce bias.",
    },
    {
      term: "LTI Assignment and Grade Services (AGS)",
      definition: "The 1EdTech specification that lets an external tool create gradebook columns and post scores back to a learning platform.",
    },
    {
      term: "Student information system (SIS)",
      definition: "The institution's system of record for enrolments and official final grades, often fed by a gradebook export.",
    },
    {
      term: "Need-to-know access",
      definition: "Giving each person access only to the grade records their role legitimately requires.",
    },
  ],
  modules: [
    {
      id: "gradebook-purposes",
      title: "What a gradebook is for",
      summary: "The four jobs of a gradebook (recording, calculating, communicating and feeding back) and the people who depend on each one.",
      lessons: [
        {
          id: "four-jobs-of-a-gradebook",
          title: "The four jobs of a gradebook",
          objectives: [
            "Describe the four jobs a gradebook performs: recording, calculating, communicating and feeding back",
            "Explain how a failure in each job harms learners or staff",
            "Identify which fields of a grade record serve which job",
          ],
          body: `Ask five people what a gradebook is and you will hear "the place marks go", "the thing that works out final grades", "what students check on their phone" and "the export the registry needs by Friday". They are all right. A gradebook does four distinct jobs, and most gradebook bugs come from designing for one job and forgetting the others.

## Job 1: recording evidence

A gradebook is first a **record**. It stores what each learner did on each piece of assessed work: the points awarded, whether the work was submitted, when, who marked it and any feedback. A record must be *faithful*. If a learner submitted nothing, the record must say "not submitted", not show an empty cell that could also mean "not marked yet". Recording also includes facts that are not numbers: an approved extension, an excused absence, a note that the work was marked anonymously.

## Job 2: calculating

The gradebook **calculates** a course grade from individual results using rules: category weights, which items are dropped, how late work is penalised. Calculation must be *deterministic*, meaning the same inputs always give the same output, and *consistent*, meaning every learner is treated by the same rules. A formula typed differently into one row of a spreadsheet breaks both properties invisibly.

## Job 3: communicating

The gradebook **communicates** results to people who make decisions: learners deciding where to focus, tutors deciding whom to contact, an exam board confirming awards, a registrar recording a final grade. Communication needs the right information at the right time, presented so each audience can understand it. A bare "68%" tells a learner very little; "68%, with 2 of 10 labs still to be marked" tells them a lot.

## Job 4: feeding back

Finally, a gradebook is a **feedback channel**. Marks without comments tell learners *where* they are but not *how to improve*. A well-designed gradebook links each result to feedback, controls when that feedback is released, and makes it easy to find. This job is pedagogical, not administrative, and it is the one most often squeezed out.

:::example Worked example: one learner, four jobs
Amara (synthetic learner \`learner-0042\`) sees a course total of 61% two weeks before the end of term. Look at what each job contributes:

- **Recording:** her Lab 4 entry is marked *missing*, Lab 5 is *excused* after an approved illness, and Essay 1 is *graded* at 58 out of 100.
- **Calculating:** the 61% treats the missing lab as zero and leaves the excused lab out entirely, so neither its points nor its maximum count.
- **Communicating:** the learner view shows "Lab 4: missing, counts as 0 until submitted" next to the total, so Amara knows that one action would raise her grade.
- **Feeding back:** Essay 1 links to rubric comments explaining that her argument lacked evidence, which is her biggest lever for the next essay.

Remove any one job and the 61% becomes either wrong, confusing or useless.
:::

## What this means for the data

Each job needs its own fields. The record below is one learner's entry for one item. Notice how few of the fields are the score itself.

\`\`\`json
{
  "itemId": "lab-04",
  "learnerId": "learner-0042",
  "points": null,
  "status": "missing",
  "late": false,
  "markedBy": null,
  "feedback": null,
  "releasedAt": null,
  "version": 3
}
\`\`\`

\`points\` and \`status\` serve recording and calculation. \`feedback\` and \`releasedAt\` serve feedback and communication. \`markedBy\` and \`version\` support integrity, which you will build later in the course.

:::warning Common mistake
Treating the course percentage as *the* output of the gradebook. The percentage is one view of the data. If you design the schema around it, for instance by storing only running totals, you lose the evidence needed to explain, correct or audit any grade.
:::

## Real-world application

When institutions move between learning platforms, the hardest part of migrating grades is rarely the numbers. It is the meaning behind them: which blanks were excused, which zeros were penalties, which comments were released. A gradebook designed around all four jobs makes that meaning explicit, so it survives exports, audits and appeals.`,
          keyTerms: [
            {
              term: "Deterministic calculation",
              definition: "A calculation that always produces the same output for the same inputs.",
            },
            {
              term: "Grade entry",
              definition: "One learner's result for one grade item, including status, feedback and metadata, not only points.",
            },
            {
              term: "Release",
              definition: "The moment a grade or its feedback becomes visible to the learner.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Which job does this feature serve?",
            prompt: "Sort each gradebook feature into the job it mainly serves.",
            categories: ["Recording", "Calculating", "Communicating", "Feeding back"],
            items: [
              {
                text: "Storing that Lab 5 was excused after an approved absence",
                category: "Recording",
              },
              {
                text: "Keeping the submission timestamp for each piece of work",
                category: "Recording",
              },
              {
                text: "Applying category weights to produce a course percentage",
                category: "Calculating",
              },
              {
                text: "Ignoring each learner's lowest quiz score",
                category: "Calculating",
              },
              {
                text: "Showing the learner how many items are still unmarked next to their total",
                category: "Communicating",
              },
              {
                text: "Sending final grades to the registry for the official transcript",
                category: "Communicating",
              },
              {
                text: "Attaching rubric comments that explain how to improve the next essay",
                category: "Feeding back",
              },
              {
                text: "Prompting the learner to read their feedback before viewing the mark",
                category: "Feeding back",
              },
            ],
            explain: "Recording captures faithful evidence, calculating applies rules to it, communicating delivers results to people who make decisions, and feeding back helps learners improve. Many features touch more than one job, but each has a primary purpose.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A gradebook shows an empty cell for a learner's Lab 3. The tutor assumes it is unmarked. In fact the learner never submitted it, and the course total ignores it.",
              prompt: "Which job has failed first?",
              options: [
                "Recording",
                "Calculating",
                "None: an empty cell is a reasonable default",
                "Feeding back",
              ],
              answer: 0,
              feedback: [
                "Correct: the record does not distinguish 'not submitted' from 'not marked yet', so every later job inherits the ambiguity.",
                "The calculation does fail, but only because the record gave it nothing to work with. Fix the record and the calculation can follow a clear rule.",
                "An empty cell is exactly the ambiguity that causes this failure. Status must be explicit.",
                "Feedback cannot be given on work that was never submitted. The problem is upstream.",
              ],
              explain: "Recording must be faithful and explicit. An empty cell carries two different meanings, so calculation and communication cannot behave correctly.",
            },
            {
              type: "single",
              prompt: "Why should a gradebook store individual grade entries rather than only each learner's running total?",
              options: [
                "Totals change with every mark, so storing them would slow the database down",
                "Learners are not allowed to see totals, only the individual entries",
                "Without entries, a total cannot be explained, corrected or audited",
                "Running totals take more storage, because they are rewritten on every new mark",
              ],
              answer: 2,
              feedback: [
                "Databases store totals easily; the issue is whether a total alone can be explained.",
                "Learners normally can see totals. This is about explainability and audit.",
                "Correct: the total is a derived view. Keep the evidence and you can always recompute and explain it.",
                "Storage is not the issue: a total is one number. The issue is lost evidence.",
              ],
              explain: "Derived values such as totals should be computed from stored evidence, so any grade can be recomputed, explained and audited.",
            },
          ],
          takeaways: [
            "A gradebook records evidence, calculates grades, communicates results and feeds back to learners.",
            "Each job needs its own fields: status, feedback and release time matter as much as points.",
            "The course percentage is a derived view; the individual entries are the evidence.",
          ],
        },
        {
          id: "stakeholders-and-their-needs",
          title: "Stakeholders and what they need",
          objectives: [
            "Identify the main gradebook stakeholders: learners, instructors, moderators, registrars and parents or guardians",
            "Describe what each stakeholder needs to see or do, and when",
            "Explain why one data store with several role-specific views beats several copies of the data",
          ],
          body: `A gradebook serves people with very different needs. Designing well means knowing who they are, what each needs, when they need it, and what they must *not* see.

## The five main stakeholders

| Stakeholder | Main need | Typical access | Timing |
|---|---|---|---|
| **Learner** | Know where they stand and how to improve | Read their own released grades and feedback | As soon as results are released |
| **Instructor** (teacher, tutor, marker) | Enter marks and feedback efficiently and fairly | Read and write grades for their own sections | Throughout the marking period |
| **Moderator** (internal or external examiner) | Check that marking is consistent and fair | Read samples, second-mark, approve or query | Between marking and release |
| **Registrar** (records or exams office) | Receive official, final, validated grades | Read finalised grades; export to the student information system | At the end of a term or course |
| **Parent or guardian** | Understand a child's progress | Read a child's released grades, where law and policy allow | Regularly, in school settings |

Other people appear too: department heads who look at aggregate results, learning technologists who configure the system, and support staff who handle extensions. They mostly need *aggregate* or *configuration* access, not individual grades.

## Needs pull in different directions

These needs conflict, and the conflicts are design decisions:

- **Speed against accuracy.** Learners want results quickly. Moderators need time to sample and second-mark before release. A workflow with an explicit "ready for release" step lets marking finish early while release waits for moderation.
- **Detail against privacy.** Instructors need to see every learner in their section. A learner must see only their own row. A department head needs averages, not names.
- **Flexibility against consistency.** Instructors want to adjust a mark quickly. Registrars need a final grade that will not change silently after it has been sent.

## Parents and guardians: it depends on age and law

Whether parents can see grades depends on jurisdiction, the learner's age and institutional policy. In the United States, for example, the Family Educational Rights and Privacy Act (FERPA) gives parents rights over their child's education records, and those rights transfer to the student when they become an "eligible student": someone who has reached 18 or attends a postsecondary institution. Other countries have different rules. The design lesson is general: parental access must be a *configurable, policy-driven relationship*, never a hard-coded assumption.

:::example Worked example: one data store, many views
Hana (synthetic learner \`learner-0108\`) has a grade entry for Essay 2. The system stores that entry once. Each role sees a projection of it:

- **Hana** sees the released points, the feedback and the rubric levels, but not the marker's private notes.
- **Her instructor** sees everything, including private notes and the version history.
- **A moderator** sees the mark and rubric, but during anonymous marking sees \`candidate-7731\`, not Hana's name.
- **The registrar** sees only the final course grade once it is finalised.

Because every view reads the same stored entry, a correction appears in all of them at once.
:::

:::warning Common mistake
Building a separate spreadsheet or table for each audience: one for learners, one for the exam board, one for the registry. Copies drift apart. The learner sees 68 while the registry receives 66, and nobody knows which is authoritative. Store each fact once and derive role-specific views from it.
:::

## Real-world application

When you gather requirements for a gradebook feature, write one line per stakeholder: what they need, when, and what they must not see. A feature request such as "let instructors bulk-edit grades" looks simple until the registrar asks what happens to grades already sent, and the moderator asks whether bulk edits bypass second marking. Asking each stakeholder's question early saves a redesign later.

You will turn these needs into code in later modules: role-based guards on workflow transitions, need-to-know filters on grade views, and exports that only include finalised grades.`,
          keyTerms: [
            {
              term: "Moderator",
              definition: "A person who checks marking consistency by sampling, second-marking or reviewing marks before release.",
            },
            {
              term: "Registrar",
              definition: "The office responsible for official records, including final grades on a transcript.",
            },
            {
              term: "Eligible student (FERPA)",
              definition: "Under US FERPA, a student who has reached 18 or attends a postsecondary institution; parents' rights transfer to them.",
            },
            {
              term: "Projection",
              definition: "A role-specific view of stored data that shows only the fields that role needs.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match each stakeholder to their primary gradebook need",
            prompt: "Pair each stakeholder with the need that best describes their relationship with the gradebook.",
            pairs: [
              ["Learner", "See their own released grades and feedback to decide what to improve"],
              [
                "Instructor",
                "Enter marks and feedback for their sections efficiently and consistently",
              ],
              [
                "Moderator",
                "Sample and second-mark work to confirm marking is fair before release",
              ],
              ["Registrar", "Receive final, validated grades for the official record"],
              ["Parent or guardian", "Follow a child's progress where law and policy allow"],
              ["Department head", "Review aggregate results without needing individual names"],
            ],
            explain: "Each stakeholder needs a different slice of the same data at a different time. Good gradebook design derives each view from one stored record and limits each view to what that role needs.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A school keeps one gradebook for teachers and copies the final column into a separate spreadsheet for the exams office each Friday. A teacher corrects a grade on Monday. The transcript later shows the old grade.",
              prompt: "What is the underlying design problem?",
              options: [
                "Spreadsheets cannot store grades accurately",
                "Teachers should not be allowed to correct grades once the week has ended",
                "The same fact is stored twice, so the correction never reaches the copy",
                "The exams office should export on Mondays, after teachers make corrections",
              ],
              answer: 2,
              feedback: [
                "Spreadsheets store numbers fine. The issue is two unsynchronised copies.",
                "Corrections are legitimate whenever they happen. The problem is that they do not propagate.",
                "Correct: duplicated data drifts. Derive the exams office's view from the same store, or make corrections flow through a controlled amendment process.",
                "Changing the copy schedule only moves the gap; any correction after the copy is still lost.",
              ],
              explain: "Store each fact once and derive role-specific views from it. Copies always drift.",
            },
            {
              type: "multi",
              prompt: "Which statements about parental access to grades are sound design principles? Select all that apply.",
              options: [
                "Parental access should match the learner's own access exactly, at any age",
                "Parental access should be configurable and driven by policy",
                "Under US FERPA, parents' rights transfer to the student once the student becomes an eligible student",
                "Whether parents may see grades can depend on the learner's age and the jurisdiction",
                "Parents should be able to see draft marks before the learner does",
              ],
              answers: [1, 2, 3],
              feedback: [
                "This hard-codes an assumption that is false in many settings, including higher education.",
                "Correct: rules differ between institutions and countries, so access must be configurable.",
                "Correct: FERPA defines an eligible student as one who has reached 18 or attends a postsecondary institution.",
                "Correct: age and law both matter.",
                "Draft marks are not released to anyone outside marking; parents see at most what the policy releases.",
              ],
              explain: "Model parental access as a policy-driven relationship, not a fixed rule, because age and law change who may see grades.",
            },
          ],
          takeaways: [
            "Learners, instructors, moderators, registrars and parents need different data at different times.",
            "Store each fact once and derive role-specific projections from it.",
            "Parental access depends on age, law and policy, so it must be configurable.",
          ],
          resources: [
            {
              title: "Protecting Student Privacy: FERPA",
              url: "https://studentprivacy.ed.gov/ferpa",
              note: "Definitions of education records and eligible students",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "A learner sees '68%' and nothing else. Which gradebook job is being done poorly?",
            options: ["Recording", "Calculating", "Exporting", "Communicating"],
            answer: 3,
            feedback: [
              "The record may be perfect. The problem is how it is presented.",
              "The calculation may be correct. The learner simply cannot interpret it.",
              "Exporting is a form of communicating with other systems, but the learner-facing gap is communication to people.",
              "Correct: the number may be right, but without context (what is still unmarked, what counts as zero) the learner cannot act on it.",
            ],
            explain: "Communication means giving each audience enough context to understand and act on a result.",
          },
          {
            type: "multi",
            prompt: "Which fields mainly support the *feeding back* job? Select all that apply.",
            options: [
              "The learner id",
              "The category weight",
              "Rubric comments linked to the entry",
              "The time feedback becomes visible",
            ],
            answers: [2, 3],
            feedback: [
              "The learner id serves recording; every job uses it, but it is not feedback.",
              "Weights serve calculation.",
              "Correct: comments are the substance of feedback.",
              "Correct: feedback has to be released and found to be useful.",
            ],
            explain: "Feedback needs content (comments) and delivery (a controlled release time).",
          },
          {
            type: "scenario",
            scenario: "A moderator must check a sample of essays before results go to learners, but instructors want to finish marking early.",
            prompt: "Which design best satisfies both needs?",
            options: [
              "Separate 'marking finished' from 'released', so release can wait for moderation",
              "Let the moderator mark everything instead",
              "Prevent instructors from marking until the moderator has finished sampling",
              "Release each grade as soon as it is entered and let the moderator correct it afterwards",
            ],
            answer: 0,
            feedback: [
              "Correct: an explicit state between marking and release decouples the two activities.",
              "That does not scale and removes the point of moderation as an independent check.",
              "The moderator needs marks to sample, so this deadlocks the process.",
              "Releasing first means learners may see grades that later change, which undermines trust.",
            ],
            explain: "Workflow states such as 'ready for release' let different stakeholders' timing needs coexist.",
          },
          {
            type: "fill",
            prompt: "A role-specific view of stored data that shows only the fields that role needs is called a ____.",
            accept: ["projection", "view", "role view"],
            explain: "A projection (or view) derives what each role sees from the single stored record.",
          },
          {
            type: "single",
            prompt: "Which stakeholder normally needs aggregate results rather than named individual grades?",
            options: [
              "An instructor entering marks",
              "A department head reviewing pass rates",
              "A learner",
              "A moderator second-marking a script",
            ],
            answer: 1,
            feedback: [
              "Instructors need individual grades to mark.",
              "Correct: pass rates and averages answer their questions without exposing individuals.",
              "Learners need their own individual grades.",
              "Second-marking requires the individual piece of work and mark.",
            ],
            explain: "Need-to-know access means giving aggregate data where aggregate data answers the question.",
          },
          {
            type: "short",
            prompt: "Explain, in two or three sentences, why storing one record and deriving views is better than keeping separate copies for learners, moderators and the registry.",
            modelAnswer: "Copies drift: a correction made in one place does not reach the others, so different audiences see different grades and nobody knows which is authoritative. Storing each fact once and deriving views means every correction appears everywhere at once, and the history needed for audit lives in one place.",
            keyPoints: [
              "Copies drift apart after corrections",
              "One authoritative source",
              "Views stay consistent automatically",
              "Audit history lives in one place",
            ],
          },
        ],
      },
    },
    {
      id: "gradebook-data-model",
      title: "Modelling gradebook data",
      summary: "Model grade items, categories and entries in JSON and SQL, give every status a precise meaning, and query the difference between missing and ungraded work.",
      lessons: [
        {
          id: "items-categories-entries",
          title: "Items, categories and entries",
          objectives: [
            "Model a gradebook as categories, grade items and grade entries in JSON and SQL",
            "Explain why points and maximum points are stored instead of percentages",
            "Validate a grade item definition before it enters the gradebook",
          ],
          body: `Every gradebook, from a school's LMS to a university's assessment platform, is built from the same three building blocks. Get them right and calculation, workflow and export all become simpler.

## The three building blocks

- A **category** groups related work and usually carries a weight: Quizzes 20%, Labs 40%, Final project 40%.
- A **grade item** is one gradable piece of work: "Lab 4", worth 20 points, in the Labs category, due on 9 October. Items are the *columns* of the gradebook.
- A **grade entry** is one learner's result for one item: points awarded, status, lateness, feedback and a version number. Entries are the *cells*.

\`\`\`json
{
  "categories": [
    { "id": "quizzes", "name": "Quizzes", "weightBp": 2000 },
    { "id": "labs", "name": "Labs", "weightBp": 4000 },
    { "id": "project", "name": "Final project", "weightBp": 4000 }
  ],
  "items": [
    { "id": "quiz-01", "title": "Quiz 1", "categoryId": "quizzes", "maxPoints": 10, "dueAt": "2026-09-18T23:59:00Z", "extraCredit": false },
    { "id": "lab-04", "title": "Lab 4", "categoryId": "labs", "maxPoints": 20, "dueAt": "2026-10-09T23:59:00Z", "extraCredit": false }
  ],
  "entries": [
    { "itemId": "lab-04", "learnerId": "learner-0042", "status": "graded", "points": 17, "lateDays": 0, "feedback": "Clear method; check units in part 3.", "version": 2 }
  ]
}
\`\`\`

## Design decisions hidden in that JSON

**Store points and maximum points, not percentages.** "17 out of 20" can always be turned into 85%, but 85% cannot be turned back into points. Points-based calculations, drop-lowest rules and audits all need the raw numbers.

**Store weights as integers.** \`weightBp\` means *basis points*: hundredths of a percent, so 2000 means 20.00%. Integers add up exactly. Weights of 0.7, 0.2 and 0.1 stored as floating-point numbers and added in that order give 0.9999999999999999 in JavaScript, not 1. The lesson on rounding and floating point shows why.

**Use stable ids, not names.** Learners change names, items get renamed, and two learners can share a name. An id like \`learner-0042\` never changes, so entries keep pointing at the right person.

**Store timestamps with a time zone.** \`2026-10-09T23:59:00Z\` is unambiguous. "9 Oct 11:59pm" depends on where the server is, which matters a lot when you calculate lateness.

**Keep items separate from entries.** The maximum points belong to the item, not to each entry. If you copy them into every entry and later correct the item, some entries keep the old value.

## The same model in SQL

\`\`\`sql
CREATE TABLE categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  weight_bp INTEGER NOT NULL CHECK (weight_bp BETWEEN 0 AND 10000)
) STRICT;
CREATE TABLE grade_items (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  category_id TEXT NOT NULL REFERENCES categories(id),
  max_points INTEGER NOT NULL CHECK (max_points > 0),
  due_at TEXT NOT NULL,
  extra_credit INTEGER NOT NULL DEFAULT 0 CHECK (extra_credit IN (0, 1))
) STRICT;
CREATE TABLE grade_entries (
  item_id TEXT NOT NULL REFERENCES grade_items(id),
  learner_id TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('ungraded', 'graded', 'missing', 'excused', 'exempt')),
  points INTEGER CHECK (points >= 0),
  late_days INTEGER NOT NULL DEFAULT 0 CHECK (late_days >= 0),
  feedback TEXT,
  version INTEGER NOT NULL DEFAULT 1,
  PRIMARY KEY (item_id, learner_id),
  CHECK ((status = 'graded') = (points IS NOT NULL))
) STRICT;
\`\`\`

\`STRICT\` matters. In an ordinary SQLite table, a column declared \`INTEGER\` still accepts 7.5 and stores it as a decimal number. A strict table rejects it. SQLite also checks \`REFERENCES\` only when you run \`PRAGMA foreign_keys = ON\` on the connection.

The composite primary key \`(item_id, learner_id)\` guarantees one entry per learner per item, so a duplicate row cannot double-count. The last \`CHECK\` ties points to status: a graded entry must have points, and any other status must not. That one line makes "missing with 0 points" and "graded with no points" impossible to store.

:::example Worked example: validating an item before it is saved
An instructor creates "Quiz 3" with a maximum of 0 points in a category called "essays" that does not exist. If the system accepts it, every learner's percentage for that item becomes a division by zero, and the item silently belongs to nothing. A validation function catches both problems at the door and reports them together, so the instructor can fix everything in one go:

\`\`\`javascript
validateItem({ id: "quiz-03", title: "Quiz 3", categoryId: "essays", maxPoints: 0 }, ["quizzes", "labs"]);
// ["maxPoints", "categoryId"]
\`\`\`
:::

:::warning Common mistake
Allowing fractional maximum points such as 7.5 "just this once". Fractions push floating-point arithmetic into every later calculation. If you genuinely need half points, scale the item: make it worth 15 and award whole points.
:::

## Real-world application

Open-source platforms such as Moodle use this same structure: grade items grouped into categories, with grades stored per user per item. When you integrate with any LMS, your first job is to map its items, categories and entries onto your own model, so these three concepts transfer directly.`,
          keyTerms: [
            {
              term: "Grade item",
              definition: "One gradable piece of work with a maximum, a category and a due date; a gradebook column.",
            },
            {
              term: "Grade entry",
              definition: "One learner's result for one item; a gradebook cell.",
            },
            {
              term: "Basis points",
              definition: "Hundredths of a percent, so 10000 basis points is 100%. Storing weights this way keeps them as exact integers.",
            },
            {
              term: "Composite primary key",
              definition: "A primary key made of several columns, such as (item_id, learner_id), so each combination appears once.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Validate a grade item",
            prompt: `Write \`validateItem(item, categoryIds)\`. It returns an array of error codes, empty if the item is valid. Check all four rules and report every problem, not just the first:

- \`"id"\`: the id must be a non-empty string of lowercase letters, digits and hyphens only.
- \`"title"\`: the title must be a non-empty string (ignoring surrounding spaces).
- \`"maxPoints"\`: the maximum must be a whole number greater than 0.
- \`"categoryId"\`: the category id must appear in \`categoryIds\`.

Report codes in that order.`,
            starter: `function validateItem(item, categoryIds) {
  const errors = [];
  // Add one check per rule, pushing the matching error code.
  return errors;
}`,
            solution: `function validateItem(item, categoryIds) {
  const errors = [];
  if (typeof item.id !== "string" || !/^[a-z0-9-]+$/.test(item.id)) errors.push("id");
  if (typeof item.title !== "string" || item.title.trim() === "") errors.push("title");
  if (!Number.isInteger(item.maxPoints) || item.maxPoints <= 0) errors.push("maxPoints");
  if (!categoryIds.includes(item.categoryId)) errors.push("categoryId");
  return errors;
}`,
            tests: [
              {
                name: "a valid item has no errors",
                check: "validateItem({ id: \"quiz-01\", title: \"Quiz 1\", categoryId: \"quizzes\", maxPoints: 10 }, [\"quizzes\", \"labs\"]).length === 0",
              },
              {
                name: "zero maximum points is rejected",
                check: "JSON.stringify(validateItem({ id: \"quiz-02\", title: \"Quiz 2\", categoryId: \"quizzes\", maxPoints: 0 }, [\"quizzes\"])) === JSON.stringify([\"maxPoints\"])",
              },
              {
                name: "fractional maximum points are rejected",
                check: "validateItem({ id: \"quiz-03\", title: \"Quiz 3\", categoryId: \"quizzes\", maxPoints: 7.5 }, [\"quizzes\"]).includes(\"maxPoints\")",
              },
              {
                name: "unknown category is rejected",
                check: "JSON.stringify(validateItem({ id: \"essay-1\", title: \"Essay 1\", categoryId: \"essays\", maxPoints: 100 }, [\"quizzes\", \"labs\"])) === JSON.stringify([\"categoryId\"])",
              },
              {
                name: "all problems are reported in order",
                check: "JSON.stringify(validateItem({ id: \"Quiz 4\", title: \"  \", categoryId: \"x\", maxPoints: -1 }, [\"quizzes\"])) === JSON.stringify([\"id\", \"title\", \"maxPoints\", \"categoryId\"])",
              },
            ],
            hints: [
              "A regular expression such as /^[a-z0-9-]+$/ checks the id format.",
              "Number.isInteger(7.5) is false and Number.isInteger(10) is true.",
              "Use separate if statements, not else if, so every failing rule is reported.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why does the model store 17 points out of a maximum of 20 rather than 85%?",
              options: [
                "Percentages need decimal places, which make each entry larger to store",
                "Learners prefer to see points, and the stored value is what they see",
                "Points can be converted to a percentage, but not the other way round",
                "Percentages cannot represent extra credit above 100%",
              ],
              answer: 2,
              feedback: [
                "Storage size is not the concern here.",
                "Learner preference is a presentation choice; the stored model should keep the most information.",
                "Correct: the raw numbers keep every option open, including points-based totals and audits.",
                "Percentages above 100% are just numbers; the real issue is that 85% on its own loses the maximum.",
              ],
              explain: "Store the most informative form of the data and derive percentages when needed.",
            },
            {
              type: "scenario",
              scenario: "A team proposes storing each entry as { learnerId, itemId, points, maxPoints } so a report can read everything from one row.",
              prompt: "What risk does copying maxPoints into each entry create?",
              options: [
                "The learner id becomes ambiguous",
                "Entries become larger, so the gradebook needs more disk space for each learner",
                "None: copying the maximum makes each report faster and has no downside",
                "Correcting the item's maximum leaves old values in entries, so totals disagree",
              ],
              answer: 3,
              feedback: [
                "The learner id is unaffected.",
                "The extra space is trivial; the real cost is contradictory copies after a correction.",
                "Duplication may speed up a report, but it creates contradictory copies.",
                "Correct: the maximum is a fact about the item. Store it once, on the item.",
              ],
              explain: "Facts belong to the entity they describe. Copying them invites drift.",
            },
          ],
          takeaways: [
            "Categories group items, items are columns and entries are the cells holding each learner's result.",
            "Store points, maximums and weights as integers, with stable ids and time-zoned timestamps.",
            "Constraints such as a composite key and a status-points CHECK make invalid entries impossible to store.",
          ],
          resources: [
            {
              title: "Moodle Docs: Grade aggregation",
              url: "https://docs.moodle.org/en/Grade_aggregation",
              note: "How one open-source LMS groups items into categories and aggregates them",
            },
          ],
        },
        {
          id: "status-flags-and-meaning",
          title: "Status flags: missing, excused, exempt, late and incomplete",
          objectives: [
            "Define missing, excused, exempt, ungraded, late and incomplete precisely",
            "Explain how each status affects points earned and points possible",
            "Implement a function that turns an entry's status into its contribution to a calculation",
          ],
          body: `The most consequential design decision in a gradebook is not the formula. It is what each kind of blank means. A learner who was ill and a learner who did not bother can both have "no score". If the system treats them the same, one of them is treated unfairly.

## Statuses and flags

Some properties are **mutually exclusive**: an entry is either graded, ungraded, missing, excused or exempt. Model these as one \`status\` field. Other properties are **orthogonal**, meaning they combine freely with a status: work can be graded *and* late. Model those as separate flags.

| Status | Meaning | Earned | Possible |
|---|---|---|---|
| \`graded\` | Marked; points recorded | the points | the item maximum |
| \`ungraded\` | Submitted or due, not yet marked | not counted yet | not counted yet |
| \`missing\` | Due date passed and nothing submitted | 0 (by policy) | the item maximum |
| \`excused\` | Removed for this learner after an approved circumstance, such as illness | 0 | 0 |
| \`exempt\` | Never required of this learner, such as recognised prior learning or an approved adjustment | 0 | 0 |

**Late** is a flag with a number of days. It does not change the status; it changes the points through a penalty, covered in the calculation module.

**Incomplete** usually describes the *course outcome*, not an item: an agreed arrangement for the learner to finish outstanding work after the term, with a provisional grade such as "I" recorded until then. Keep it at course level, with its own deadline, so it cannot be mistaken for a missing item.

## Excused is not zero, and missing is not ungraded

Consider Lab 5, worth 20 points, for a learner who has earned 150 of 180 points on everything else:

- **Excused:** 150 / 180 = 83.3%. The lab disappears from both sides of the fraction.
- **Zero (missing):** 150 / 200 = 75.0%. The lab counts, with nothing earned.
- **Ungraded:** 150 / 180 = 83.3% *for now*, but the learner should see that one item is pending.

Excused and ungraded give the same number today, but they mean different things. An excused item will never count. An ungraded item will count once marked, and the provisional total may fall. The interface must make that difference visible.

:::example Worked example: turning a status into a contribution
A calculation engine should not contain status logic scattered through its formulas. Instead, one function converts each entry into a contribution, and everything downstream just adds numbers:

\`\`\`javascript
contribution({ status: "graded", points: 17 }, 20);   // { counts: true,  earned: 17, possible: 20, pending: false }
contribution({ status: "missing", points: null }, 20); // { counts: true,  earned: 0,  possible: 20, pending: false }
contribution({ status: "excused", points: null }, 20); // { counts: false, earned: 0,  possible: 0,  pending: false }
contribution({ status: "ungraded", points: null }, 20); // { counts: false, earned: 0,  possible: 0,  pending: true }
\`\`\`

If a new status is ever added, there is exactly one place to decide what it means. An unknown status should throw an error rather than silently count as zero.
:::

:::warning Common mistake
Recording missing work as a score of 0. It looks the same on the total, but the record now says "graded: 0", so you can no longer tell "submitted and scored nothing" from "never submitted". When the learner submits late, nobody knows the 0 should be replaced, and reports of missing work come back empty.
:::

## When does "ungraded" become "missing"?

A due date alone is not enough. Many institutions allow a grace period, extensions or late submission windows. A common approach is to keep entries \`ungraded\` until the submission window closes, then convert unsubmitted ones to \`missing\` in a single, logged batch action. That makes the change visible and reversible, instead of a silent side effect of the clock.

## Real-world application

Gradebook products use different words for these ideas: "excluded", "exempt", "dropped", "not counted", "no submission". When you integrate two systems, build a mapping table between their statuses and yours, and check it against the calculation each system performs. Two systems can both say "exempt" and calculate it differently.`,
          keyTerms: [
            {
              term: "Excused",
              definition: "Removed from a learner's calculation after an approved circumstance; affects neither earned nor possible points.",
            },
            {
              term: "Exempt",
              definition: "Never required of the learner, so it does not count.",
            },
            {
              term: "Missing",
              definition: "Due and not submitted; counts as zero under most policies, and stays distinguishable from a graded zero.",
            },
            {
              term: "Orthogonal flag",
              definition: "A property, such as late, that can combine with any status.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Turn a status into a contribution",
            prompt: `Write \`contribution(entry, maxPoints)\` returning \`{ counts, earned, possible, pending }\`:

- \`graded\`: counts, earns \`entry.points\`, possible is \`maxPoints\`.
- \`missing\`: counts, earns 0, possible is \`maxPoints\`.
- \`excused\` or \`exempt\`: does not count; earned and possible are 0.
- \`ungraded\`: does not count; earned and possible are 0; \`pending\` is \`true\`.

\`pending\` is \`false\` for every other status. Any other status must throw an \`Error\`.`,
            starter: `function contribution(entry, maxPoints) {
  // Every status currently counts as a zero. Fix this.
  return { counts: true, earned: entry.points || 0, possible: maxPoints, pending: false };
}`,
            solution: `function contribution(entry, maxPoints) {
  switch (entry.status) {
    case "graded":
      return { counts: true, earned: entry.points, possible: maxPoints, pending: false };
    case "missing":
      return { counts: true, earned: 0, possible: maxPoints, pending: false };
    case "excused":
    case "exempt":
      return { counts: false, earned: 0, possible: 0, pending: false };
    case "ungraded":
      return { counts: false, earned: 0, possible: 0, pending: true };
    default:
      throw new Error("Unknown status: " + entry.status);
  }
}`,
            tests: [
              {
                name: "graded counts its points",
                check: "(() => { const c = contribution({ status: \"graded\", points: 17 }, 20); return c.counts && c.earned === 17 && c.possible === 20 && !c.pending; })()",
              },
              {
                name: "missing counts as zero out of the maximum",
                check: "(() => { const c = contribution({ status: \"missing\", points: null }, 20); return c.counts && c.earned === 0 && c.possible === 20; })()",
              },
              {
                name: "excused and exempt are removed entirely",
                check: "[\"excused\", \"exempt\"].every((s) => { const c = contribution({ status: s, points: null }, 20); return !c.counts && c.earned === 0 && c.possible === 0 && !c.pending; })",
              },
              {
                name: "ungraded is pending and does not count",
                check: "(() => { const c = contribution({ status: \"ungraded\", points: null }, 20); return !c.counts && c.possible === 0 && c.pending === true; })()",
              },
              {
                name: "unknown statuses throw",
                check: "(() => { try { contribution({ status: \"absent\", points: null }, 20); return false; } catch (e) { return true; } })()",
              },
            ],
            hints: [
              "A switch statement on entry.status keeps one branch per meaning.",
              "Two case labels can share one return: case \"excused\": case \"exempt\": ...",
              "End with default: throw new Error(...).",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A learner has 150 of 180 points on other work. A 20-point lab is excused. What is their percentage?",
              options: ["83.3%", "81.1%", "75.0%", "It cannot be calculated until the lab is marked"],
              answer: 0,
              feedback: [
                "Correct: 150 / 180. The excused lab leaves both the numerator and denominator.",
                "That figure does not follow from any standard rule here.",
                "That is 150 / 200, which treats the lab as a zero.",
                "Excused work is never marked; it is simply removed.",
              ],
              explain: "Excused removes the item from earned and possible points alike.",
            },
            {
              type: "multi",
              prompt: "Which should be stored outside the single status field? Select all that apply.",
              options: ["Number of days late", "Excused", "Missing", "Late"],
              answers: [0, 3],
              feedback: [
                "Correct: the number of days late is extra data attached to the late flag.",
                "Excused is mutually exclusive with the other statuses.",
                "Missing excludes graded, ungraded and excused, so it belongs in status.",
                "Correct: late work can also be graded, so lateness is orthogonal to status.",
              ],
              explain: "Mutually exclusive conditions belong in one status field; conditions that combine freely are separate flags.",
            },
          ],
          takeaways: [
            "Excused and exempt remove an item from both earned and possible points; missing counts as zero out of the maximum.",
            "Ungraded is pending: it may give the same number today as excused, but it means something different.",
            "Put all status logic in one function so calculations only add numbers, and reject unknown statuses.",
          ],
        },
        {
          id: "querying-missing-vs-ungraded",
          title: "Querying missing and ungraded work in SQL",
          objectives: [
            "Explain how SQL aggregate functions treat NULL grades",
            "Calculate averages and pass rates that state clearly what they include",
            "Explain why a NULL grade is ambiguous and how a status column resolves it",
          ],
          body: `Reports are where gradebook ambiguity becomes visible to managers. "What is the average in CS101?" and "What is the pass rate?" sound simple. In SQL they depend entirely on how blanks are handled, and the defaults may not match your policy.

## The school dataset has a NULL problem

The Academy's \`school\` dataset has an \`enrollments\` table with a \`grade\` column from 0 to 100. Five rows have a NULL grade:

\`\`\`sql
SELECT term, COUNT(*) AS rows_with_null_grade
FROM enrollments
WHERE grade IS NULL
GROUP BY term;
-- 2025-autumn | 2
-- 2026-spring | 3
\`\`\`

The three spring rows are almost certainly *ungraded*: the term is still running. The two autumn rows are a mystery. The term is over, so each might be missing work, an excused learner, a withdrawal, or a marker who forgot. The data cannot tell you, because NULL only says "no value here", not *why*.

## How aggregates treat NULL

- \`COUNT(*)\` counts rows. \`COUNT(grade)\` counts rows where grade is not NULL.
- \`AVG(grade)\`, \`SUM\`, \`MIN\` and \`MAX\` skip NULLs entirely.
- Any comparison with NULL, such as \`grade >= 70\`, is neither true nor false, so the row fails a \`WHERE\` or \`CASE WHEN\` test.

So \`AVG(grade)\` quietly behaves as if NULL meant *excused*. That might be right for ungraded work, and is wrong for missing work under a "missing counts as zero" policy:

\`\`\`sql
SELECT c.code,
       ROUND(AVG(e.grade), 1) AS avg_ignoring_null,
       ROUND(AVG(COALESCE(e.grade, 0)), 1) AS avg_null_as_zero
FROM enrollments e
JOIN courses c ON c.id = e.course_id
WHERE e.term = '2025-autumn'
GROUP BY c.code
ORDER BY c.code;
-- CS101 | 70.3 | 52.8
-- DS150 | 90.0 | 45.0
-- (other courses have no NULLs, so both columns agree)
\`\`\`

Neither number is "correct". Each answers a different question. Your report must say which one it answers.

:::example Worked example: a pass rate that states its denominator
Suppose this synthetic college's pass mark is 70. For CS101 in autumn 2025 the grades are 88, 65, 58 and one NULL.

- Pass rate among **graded** learners: 1 of 3 = 33.3%.
- Pass rate among **enrolled** learners, treating NULL as not passing: 1 of 4 = 25.0%.

\`\`\`sql
SELECT ROUND(100.0 * SUM(CASE WHEN grade >= 70 THEN 1 ELSE 0 END) / COUNT(grade), 1) AS pass_rate_graded,
       ROUND(100.0 * SUM(CASE WHEN grade >= 70 THEN 1 ELSE 0 END) / COUNT(*), 1) AS pass_rate_enrolled
FROM enrollments
WHERE course_id = 1 AND term = '2025-autumn';
-- 33.3 | 25.0
\`\`\`

Note \`100.0\`: in SQLite, an integer divided by an integer is truncated, so \`100 * 1 / 3\` gives 33, and \`1 / 3\` gives 0.
:::

:::warning Common mistake
Writing \`WHERE grade = NULL\` to find blanks. It matches nothing, because a comparison with NULL is never true. Use \`grade IS NULL\`.
:::

## The fix is in the schema, not the query

Clever queries cannot recover meaning that was never stored. The real fix is a \`status\` column, as in the previous lesson, so every blank says *why* it is blank:

\`\`\`sql
SELECT status, COUNT(*) FROM grade_entries GROUP BY status;
-- example output from a larger synthetic course:
-- graded 412 | ungraded 37 | missing 9 | excused 4 | exempt 2
\`\`\`

With a status column, "average of graded work" and "average with missing as zero" are both easy, explicit queries, and a report of missing work for tutors to follow up is one \`WHERE status = 'missing'\` away.

## Real-world application

When a department asks for "the pass rate", ask two questions back: *pass rate of whom* (graded, enrolled, or completed learners) and *what happens to blanks*. Then put the answer in the report heading: "Pass rate among graded learners (pass mark 70); 1 learner ungraded." This one habit prevents most arguments about whose number is right.`,
          keyTerms: [
            {
              term: "NULL",
              definition: "SQL's marker for a missing or unknown value. It records that a value is absent, but not why.",
            },
            {
              term: "COUNT(column)",
              definition: "Counts only the rows where that column is not NULL, unlike COUNT(*), which counts all rows.",
            },
            {
              term: "Denominator",
              definition: "The group a rate is calculated over, such as graded learners or all enrolled learners.",
            },
          ],
          exercise: {
            type: "code",
            language: "sql",
            dataset: "school",
            title: "Course summary that separates graded from ungraded",
            prompt: `For the **2025-autumn** term, return one row per course with these columns, in this order:

1. the course \`code\`
2. \`enrolled\`: number of enrolment rows
3. \`graded\`: number of rows with a grade
4. \`ungraded\`: number of rows without a grade
5. \`average\`: average of the recorded grades, rounded to 1 decimal place
6. \`pass_rate\`: percentage of **graded** learners with a grade of 70 or more, rounded to 1 decimal place

The starter runs but gets three columns wrong. Fix it.`,
            starter: `SELECT c.code,
       COUNT(*) AS enrolled,
       COUNT(*) AS graded,
       0 AS ungraded,
       ROUND(AVG(e.grade), 1) AS average,
       100 * SUM(CASE WHEN e.grade >= 70 THEN 1 ELSE 0 END) / COUNT(*) AS pass_rate
FROM enrollments e
JOIN courses c ON c.id = e.course_id
WHERE e.term = '2025-autumn'
GROUP BY c.code
ORDER BY c.code;`,
            solution: `SELECT c.code,
       COUNT(*) AS enrolled,
       COUNT(e.grade) AS graded,
       COUNT(*) - COUNT(e.grade) AS ungraded,
       ROUND(AVG(e.grade), 1) AS average,
       ROUND(100.0 * SUM(CASE WHEN e.grade >= 70 THEN 1 ELSE 0 END) / COUNT(e.grade), 1) AS pass_rate
FROM enrollments e
JOIN courses c ON c.id = e.course_id
WHERE e.term = '2025-autumn'
GROUP BY c.code
ORDER BY c.code;`,
            hints: [
              "COUNT(e.grade) skips NULL grades; COUNT(*) does not.",
              "Ungraded is the difference between the two counts.",
              "Use 100.0 to force decimal division, divide by the number of graded rows, and wrap it in ROUND(..., 1).",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "In SQLite, grades in a course are 80, NULL and 60. What does AVG(grade) return?",
              options: ["46.7", "70", "NULL", "An error"],
              answer: 1,
              feedback: [
                "That would treat NULL as 0, which AVG does not do.",
                "Correct: AVG skips the NULL and averages 80 and 60.",
                "AVG returns NULL only when every value is NULL.",
                "NULLs in aggregates are normal and do not cause errors.",
              ],
              explain: "Aggregate functions other than COUNT(*) ignore NULLs, which silently treats blanks as excused.",
            },
            {
              type: "code",
              language: "sql",
              prompt: "Complete the query so it lists enrolments that have no grade yet.",
              code: `SELECT id, student_id, term
FROM enrollments
WHERE grade ____;`,
              accept: ["IS NULL", "is null"],
              explain: "Use IS NULL. A comparison such as grade = NULL is never true.",
            },
          ],
          takeaways: [
            "AVG, SUM, MIN and MAX skip NULLs; COUNT(column) counts non-NULL values and COUNT(*) counts rows.",
            "Every average or rate must state its denominator and how blanks are handled.",
            "NULL cannot tell missing from ungraded; a status column can.",
          ],
          resources: [
            {
              title: "SQLite: Aggregate functions",
              url: "https://www.sqlite.org/lang_aggfunc.html",
              note: "How AVG, COUNT and SUM treat NULL",
            },
            {
              title: "SQLite: NULL handling",
              url: "https://www.sqlite.org/nulls.html",
              note: "How NULL behaves in comparisons and expressions",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A learner has 120 of 150 points on graded work. A 50-point essay is marked missing under a policy where missing counts as zero.",
            prompt: "What percentage should the gradebook show?",
            options: ["80%", "It must show nothing until the essay is submitted", "60%", "75%"],
            answer: 2,
            feedback: [
              "That is 120 / 150, which treats the essay as excused.",
              "A provisional total is normal; it must just show that the essay is missing.",
              "Correct: 120 / 200. Missing work counts with zero earned out of its maximum.",
              "That figure does not correspond to this policy.",
            ],
            explain: "Missing adds the item's maximum to the possible points and nothing to the earned points.",
          },
          {
            type: "multi",
            prompt: "Which design choices make gradebook calculations safer? Select all that apply.",
            options: [
              "A CHECK constraint that requires points exactly when the status is graded",
              "Storing weights as integer basis points",
              "Storing only each learner's percentage for each item",
              "Storing maximum points on the item rather than copying them into each entry",
              "Rounding each entry's percentage before adding it to the total",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Correct: this makes 'missing with 0 points' impossible to store.",
              "Correct: integers add exactly.",
              "Percentages lose the raw points needed for points-based totals and audits.",
              "Correct: one fact, one place.",
              "Rounding early compounds errors; round once, at the end.",
            ],
            explain: "Exact integer storage, single sources of truth and database constraints prevent whole classes of calculation errors.",
          },
          {
            type: "debug",
            language: "sql",
            prompt: "This query should count each course's ungraded enrolments. Click the line with the bug.",
            code: `SELECT course_id,
       COUNT(*) AS ungraded
FROM enrollments
WHERE grade = NULL
GROUP BY course_id;`,
            answerLine: 4,
            fix: "WHERE grade IS NULL",
            explain: "Comparing with = NULL is never true, so the query returns no rows. Use IS NULL.",
          },
          {
            type: "single",
            prompt: "Why is it a mistake to record a missing assignment as 'graded' with 0 points?",
            options: [
              "Graded entries cannot be changed later, so a late submission could not replace it",
              "Zero is not a valid score for work that has been graded",
              "The total would be lower than under missing-as-zero",
              "It erases the difference between 'never submitted' and 'scored zero'",
            ],
            answer: 3,
            feedback: [
              "Graded entries can be amended; the problem is that the record no longer says the work was never submitted.",
              "Zero is a perfectly valid score for submitted work.",
              "The total is identical to missing-as-zero; the difference is what the record means.",
              "Correct: the totals may match, but the meaning is lost, so follow-up and late replacement break.",
            ],
            explain: "Status carries meaning that points alone cannot.",
          },
          {
            type: "fill",
            prompt: "Status that removes an item from a learner's calculation because they were never required to do it, for example because of recognised prior learning: ____.",
            accept: ["exempt"],
            explain: "Exempt means never required. Excused means required but removed after an approved circumstance.",
          },
          {
            type: "order",
            prompt: "Put these steps for turning unsubmitted work into 'missing' in a sensible order.",
            items: [
              "Keep entries as ungraded while the submission window is open",
              "Wait for the submission window, including any extensions, to close",
              "Run one batch action that marks unsubmitted entries as missing",
              "Log the batch action so it can be reviewed or reversed",
            ],
            explain: "Converting ungraded to missing should be an explicit, logged step after the window closes, not a silent effect of the clock.",
          },
        ],
      },
    },
    {
      id: "calculation-engine",
      title: "Building the calculation engine",
      summary: "Implement and test grade calculations in JavaScript: points-based and weighted totals, renormalised weights, drop-lowest, extra credit, capped late penalties, and rounding that behaves at grade boundaries.",
      lessons: [
        {
          id: "points-versus-weighted",
          title: "Points-based and weighted calculations",
          objectives: [
            "Calculate a course grade with a points-based method and with weighted categories",
            "Explain how each method lets some work dominate the grade",
            "Renormalise category weights when a category has nothing to count yet",
          ],
          body: `There are two dominant ways to turn item results into a course grade. Both are legitimate. They give different answers, and learners deserve to know which one their course uses.

## Points-based (total points)

Add up everything earned and divide by everything possible:

> course % = total earned / total possible × 100

Every point counts equally, so an item's influence depends on its size. A 100-point project outweighs ten 5-point quizzes put together. Moodle's aggregation method called *Natural* works this way.

## Weighted categories

Each category's *percentage* contributes a fixed share of the grade, however many points it holds:

> course % = Σ (category weight × category %) / Σ weights

Quizzes might be worth 20% of the grade whether there are three quizzes or thirty. Weighted categories let the course design, not item sizes, decide what matters.

:::example Worked example: one learner, two methods
Synthetic learner \`learner-0077\` has these results:

| Category | Weight | Earned | Possible | Category % |
|---|---|---|---|---|
| Quizzes | 20% | 24 | 30 | 80.0% |
| Labs | 40% | 70 | 80 | 87.5% |
| Final project | 40% | 81 | 100 | 81.0% |

**Points-based:** (24 + 70 + 81) / (30 + 80 + 100) = 175 / 210 = 83.3%.

**Weighted:** 0.2 × 80 + 0.4 × 87.5 + 0.4 × 81 = 16 + 35 + 32.4 = 83.4%.

The answers are close here, but change the project to 41 out of 100 and they diverge: 135 / 210 = 64.3% points-based against 67.4% weighted, because the 100-point project holds 48% of all points but only 40% of the weight.
:::

## The empty-category problem

In week three, no project work exists yet. If the engine treats the empty Final project category as 0%, our learner sees:

> 0.2 × 80 + 0.4 × 87.5 + 0.4 × 0 = 51%

That number is meaningless: it punishes the learner for work that has not been set. The fix is **renormalisation**: leave out categories with nothing to count and divide by the weights that remain.

> (0.2 × 80 + 0.4 × 87.5) / (0.2 + 0.4) = 51 / 0.6 = 85.0%

\`\`\`javascript
function weightedPercent(categories) {
  let weighted = 0;
  let usedWeight = 0;
  for (const c of categories) {
    if (c.possible === 0) continue;          // nothing to count yet
    weighted += c.weightBp * c.earned / c.possible;
    usedWeight += c.weightBp;
  }
  if (usedWeight === 0) return null;         // no evidence at all
  return 100 * weighted / usedWeight;
}
\`\`\`

Returning \`null\` when there is no evidence at all is deliberate. "No grade yet" is different from 0%, and the interface should say so rather than show a zero.

:::warning Common mistake
Renormalising a category that is empty because the learner *missed* everything in it. Missing work counts as zero out of the maximum, so that category is not empty: it has possible points and zero earned. Only categories with no counting items (nothing due yet, or everything excused) are renormalised away. This is why the status-to-contribution step from the previous module runs before any weighting.
:::

## A mid-term total is a projection

A renormalised grade answers "how am I doing on the work assessed so far?" It is not a prediction of the final grade. Label it that way: "Current grade, based on 60% of the course weight." Learners who see 85% in week three and 67% at the end feel misled unless the interface made the basis clear all along.

## Real-world application

Moodle documents several aggregation methods, including Natural (points) and weighted mean of grades, and lets course designers choose per category. Whatever your platform offers, write the chosen method into the course's grading policy, with a worked example like the one above. Learners can only check their own grade if they know the formula.`,
          keyTerms: [
            {
              term: "Points-based calculation",
              definition: "Total earned divided by total possible; each item's influence is proportional to its maximum.",
            },
            {
              term: "Weighted categories",
              definition: "Each category's percentage contributes a fixed share of the grade.",
            },
            {
              term: "Renormalisation",
              definition: "Dividing by the sum of the weights actually used, so categories with nothing to count do not act as zeros.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Weighted grade with renormalisation",
            prompt: `Write \`weightedPercent(categories)\`. Each category is \`{ weightBp, earned, possible }\`, where \`weightBp\` is the weight in basis points (2000 means 20%).

- Skip categories whose \`possible\` is 0, and divide by the sum of the weights you actually used.
- Return \`null\` if no category has anything possible.
- Otherwise return the percentage as a number from 0 to 100 (do not round it).`,
            starter: `function weightedPercent(categories) {
  let total = 0;
  for (const c of categories) {
    total += c.weightBp * c.earned / c.possible;
  }
  return total / 100;
}`,
            solution: `function weightedPercent(categories) {
  let weighted = 0;
  let usedWeight = 0;
  for (const c of categories) {
    if (c.possible === 0) continue;
    weighted += c.weightBp * c.earned / c.possible;
    usedWeight += c.weightBp;
  }
  if (usedWeight === 0) return null;
  return 100 * weighted / usedWeight;
}`,
            tests: [
              {
                name: "full weighting gives 83.4",
                check: "Math.abs(weightedPercent([{ weightBp: 2000, earned: 24, possible: 30 }, { weightBp: 4000, earned: 70, possible: 80 }, { weightBp: 4000, earned: 81, possible: 100 }]) - 83.4) < 1e-9",
              },
              {
                name: "an empty category is renormalised away",
                check: "Math.abs(weightedPercent([{ weightBp: 2000, earned: 24, possible: 30 }, { weightBp: 4000, earned: 70, possible: 80 }, { weightBp: 4000, earned: 0, possible: 0 }]) - 85) < 1e-9",
              },
              {
                name: "no evidence returns null",
                check: "weightedPercent([{ weightBp: 5000, earned: 0, possible: 0 }, { weightBp: 5000, earned: 0, possible: 0 }]) === null",
              },
              {
                name: "a category with zero earned still counts",
                check: "Math.abs(weightedPercent([{ weightBp: 5000, earned: 0, possible: 20 }, { weightBp: 5000, earned: 20, possible: 20 }]) - 50) < 1e-9",
              },
            ],
            hints: [
              "Keep two running totals: the weighted sum and the weight actually used.",
              "Use continue to skip a category whose possible is 0.",
              "The result is 100 × weighted / usedWeight.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Labs are weighted 50% and Exams 50%. Only labs have been marked so far, at 70%. What should a renormalised current grade show?",
              options: ["70%", "0%", "35%", "No grade until exams are marked"],
              answer: 0,
              feedback: [
                "Correct: the empty Exams category is left out, so 0.5 × 70 / 0.5 = 70%.",
                "Labs have been marked, so there is evidence to report.",
                "That treats the empty Exams category as 0%, which punishes the learner for work not yet set.",
                "A current grade is useful as long as it is labelled as based on the work assessed so far.",
              ],
              explain: "Renormalisation divides by the weights of categories that have something to count.",
            },
            {
              type: "scenario",
              scenario: "A course uses points-based totals. It has ten quizzes worth 5 points each and one exam worth 150 points.",
              prompt: "What share of the course grade does the exam effectively carry?",
              options: ["50%", "75%", "It depends on the weights set for each category", "90%"],
              answer: 1,
              feedback: [
                "That would be true only if the exam and the quizzes had equal points.",
                "Correct: 150 of 200 total points.",
                "In a points-based course, item sizes set the influence; there are no separate category weights.",
                "The quizzes hold 50 of the 200 points, so the exam is 75%.",
              ],
              explain: "In points-based grading, an item's influence equals its share of the total possible points.",
            },
          ],
          takeaways: [
            "Points-based totals weight items by size; weighted categories fix each category's share.",
            "Renormalise only categories with nothing to count, never categories where work is missing.",
            "Return 'no grade yet' rather than 0% when there is no evidence, and label current grades as provisional.",
          ],
          resources: [
            {
              title: "Moodle Docs: Grade aggregation",
              url: "https://docs.moodle.org/en/Grade_aggregation",
              note: "Natural, weighted mean and other aggregation methods",
            },
          ],
        },
        {
          id: "drop-lowest-and-extra-credit",
          title: "Drop-lowest and extra credit",
          objectives: [
            "Implement a drop-lowest rule that compares items by percentage, not raw points",
            "Handle edge cases: fewer items than the drop count, ties and extra-credit items",
            "Apply extra credit so it raises earned points without raising possible points",
          ],
          body: `Drop-lowest rules ("your lowest two quizzes don't count") and extra credit are popular because they forgive a bad day or reward effort. They are also where gradebook engines most often get the details wrong.

## Drop by percentage, not by points

Suppose a learner has three quizzes with different maximums:

| Quiz | Earned | Possible | % |
|---|---|---|---|
| A | 15 | 20 | 75% |
| B | 8 | 10 | 80% |
| C | 30 | 50 | 60% |

If the engine drops the item with the fewest *points*, it drops B (8 points), leaving (15 + 30) / 70 = 64.3%. But B was the learner's *best* performance. Dropping the lowest *percentage* removes C, leaving (15 + 8) / 30 = 76.7%. "Lowest" in every policy we know of means worst performance, so compare percentages.

## Edge cases every engine must decide

1. **Fewer items than the drop count.** A policy of "drop the lowest two" when only one quiz has been marked must not drop everything. A safe rule is to always keep at least one item: drop \`min(n, count - 1)\`.
2. **Only counting items can be dropped.** Excused and exempt items have already left the calculation; ungraded items are pending. Missing items count as zero, so they are often exactly what gets dropped, which is usually what the policy intends.
3. **Never drop extra credit.** Extra credit can only help, so dropping it as a "lowest" item would *lower* the grade.
4. **Ties.** Two items on the same percentage can have different maximums, and which one goes changes the result. Pick a documented, deterministic tie-breaker, such as item id, so the same data always gives the same grade.

## Extra credit

Extra credit adds to **earned** points but not to **possible** points. A category with 34 of 40 regular points and a 5-point bonus item scored 5 out of 5 gives (34 + 5) / 40 = 97.5%. Policy must also say whether a category can exceed 100%. Many courses cap it, so extra credit can repair lost marks but not create a total above the maximum. Moodle's documentation shows exactly this behaviour for its Natural method: extra credit adds to the total but not to the maximum, and the total stays within the maximum.

:::example Worked example: the full category calculation
\`\`\`javascript
function categoryPercent(items, dropLowest) {
  const regular = items.filter((i) => !i.extraCredit && i.possible > 0);
  const extra = items.filter((i) => i.extraCredit);
  // lowest percentage first; ties broken by id so results are reproducible
  regular.sort((a, b) => a.earned / a.possible - b.earned / b.possible || (a.id < b.id ? -1 : 1));
  const k = Math.max(0, Math.min(dropLowest, regular.length - 1));
  let earned = 0;
  let possible = 0;
  for (const i of regular.slice(k)) {
    earned += i.earned;
    possible += i.possible;
  }
  for (const i of extra) earned += i.earned;
  if (possible === 0) return null;
  return Math.min(100, 100 * earned / possible);
}

categoryPercent([
  { id: "quiz-a", earned: 15, possible: 20 },
  { id: "quiz-b", earned: 8, possible: 10 },
  { id: "quiz-c", earned: 30, possible: 50 },
], 1); // 76.666...
\`\`\`

Walk through it: the filter separates regular items from bonus items; the sort puts quiz C (60%) first; \`k\` is 1, so \`slice(1)\` keeps A and B; earned is 23, possible is 30.
:::

:::warning Common mistake
Sorting with \`a.earned - b.earned\`. It compiles, it runs and it passes a test where every quiz has the same maximum. It only fails when maximums differ, which is exactly when it matters. Always include a test with unequal maximums.
:::

## Real-world application

Drop-lowest interacts with fairness in subtle ways. A learner with an approved absence (excused) gets one fewer item, so their drop removes a *real* result, while a classmate with a missing quiz gets that zero dropped for free. Some institutions therefore apply drop rules before or after excusals deliberately, and say so in the policy. Whatever you choose, write the rule down and test it with both cases.`,
          keyTerms: [
            {
              term: "Drop-lowest",
              definition: "Ignoring a learner's n worst results in a category, compared by percentage.",
            },
            {
              term: "Extra credit",
              definition: "Points that add to earned but not to possible.",
            },
            {
              term: "Tie-breaker",
              definition: "A documented rule that decides between equal values so results are deterministic.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Category percentage with drop-lowest and extra credit",
            prompt: `Write \`categoryPercent(items, dropLowest)\`. Each item is \`{ id, earned, possible, extraCredit? }\` and already counts (statuses were resolved earlier).

- Drop the \`dropLowest\` regular items with the lowest **percentage**, but always keep at least one regular item. Break ties by \`id\` (alphabetical first is dropped first).
- Never drop extra-credit items. Their \`earned\` adds to the total; their \`possible\` does not.
- Cap the result at 100. Return \`null\` if there are no regular points possible.`,
            starter: `function categoryPercent(items, dropLowest) {
  const sorted = [...items].sort((a, b) => a.earned - b.earned);
  const kept = sorted.slice(dropLowest);
  let earned = 0;
  let possible = 0;
  for (const i of kept) {
    earned += i.earned;
    possible += i.possible;
  }
  return 100 * earned / possible;
}`,
            solution: `function categoryPercent(items, dropLowest) {
  const regular = items.filter((i) => !i.extraCredit && i.possible > 0);
  const extra = items.filter((i) => i.extraCredit);
  regular.sort((a, b) => a.earned / a.possible - b.earned / b.possible || (a.id < b.id ? -1 : 1));
  const k = Math.max(0, Math.min(dropLowest, regular.length - 1));
  let earned = 0;
  let possible = 0;
  for (const i of regular.slice(k)) {
    earned += i.earned;
    possible += i.possible;
  }
  for (const i of extra) earned += i.earned;
  if (possible === 0) return null;
  return Math.min(100, 100 * earned / possible);
}`,
            tests: [
              {
                name: "drops the lowest percentage, not the fewest points",
                check: "Math.abs(categoryPercent([{ id: \"a\", earned: 15, possible: 20 }, { id: \"b\", earned: 8, possible: 10 }, { id: \"c\", earned: 30, possible: 50 }], 1) - 76.66666666666667) < 1e-9",
              },
              {
                name: "never drops every item",
                check: "Math.abs(categoryPercent([{ id: \"a\", earned: 6, possible: 10 }], 2) - 60) < 1e-9",
              },
              {
                name: "extra credit adds to earned only",
                check: "Math.abs(categoryPercent([{ id: \"a\", earned: 18, possible: 20 }, { id: \"b\", earned: 16, possible: 20 }, { id: \"ec\", earned: 5, possible: 5, extraCredit: true }], 0) - 97.5) < 1e-9",
              },
              {
                name: "the result is capped at 100",
                check: "categoryPercent([{ id: \"a\", earned: 20, possible: 20 }, { id: \"ec\", earned: 5, possible: 5, extraCredit: true }], 0) === 100",
              },
              {
                name: "extra credit is never dropped",
                check: "categoryPercent([{ id: \"a\", earned: 10, possible: 10 }, { id: \"b\", earned: 9, possible: 10 }, { id: \"ec\", earned: 0, possible: 5, extraCredit: true }], 1) === 100",
              },
            ],
            hints: [
              "Split the items into regular and extra-credit lists with filter before sorting.",
              "Sort by a.earned / a.possible - b.earned / b.possible, and fall back to comparing ids when that is 0.",
              "The number to drop is Math.max(0, Math.min(dropLowest, regular.length - 1)).",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Quizzes: 9/10, 12/20 and 40/50. With 'drop the lowest one', which quiz is dropped?",
              options: ["9/10", "None, because the maximums differ", "12/20", "40/50"],
              answer: 2,
              feedback: [
                "9/10 is 90%, the best result, even though it has the fewest points.",
                "Comparing by percentage handles different maximums.",
                "Correct: 12/20 is 60%, the lowest percentage.",
                "40/50 is 80%; it is not the lowest percentage.",
              ],
              explain: "Drop-lowest compares percentages, so different maximums do not distort which result is worst.",
            },
            {
              type: "multi",
              prompt: "Which rules belong in a robust drop-lowest implementation? Select all that apply.",
              options: [
                "Always keep at least one regular item",
                "Never drop extra-credit items",
                "Count excused items as zero so they are dropped first",
                "Use a documented tie-breaker",
                "Drop the item with the fewest points earned",
              ],
              answers: [0, 1, 3],
              feedback: [
                "Correct: dropping everything leaves no evidence.",
                "Correct: dropping a bonus item can only lower the grade.",
                "Excused items have already left the calculation, so they are never counted as zero.",
                "Correct: ties must resolve the same way every time.",
                "Items have different maximums, so compare percentages, not points earned.",
              ],
              explain: "Drop rules apply to counting, regular items, keep at least one, and resolve ties deterministically.",
            },
          ],
          takeaways: [
            "Drop by lowest percentage, never by fewest points.",
            "Keep at least one item, never drop extra credit, and break ties deterministically.",
            "Extra credit raises earned points but not possible points; decide and document whether totals are capped.",
          ],
        },
        {
          id: "late-penalties",
          title: "Late penalties that are fair and bounded",
          objectives: [
            "Calculate days late from timestamps, including extensions",
            "Apply a per-day penalty that is capped and never takes a score below zero",
            "Explain why rounding direction in penalties is a policy decision",
          ],
          body: `Late penalties exist to keep deadlines meaningful and fair to learners who submitted on time. Badly implemented, they produce negative scores, punish learners with extensions, or depend on the server's time zone.

## A typical policy, stated precisely

"Work submitted after the deadline loses 5% of the item's maximum for each day or part day late, up to a maximum deduction of 30%. A score cannot fall below zero. Approved extensions move the deadline."

Every phrase maps to code:

- **"each day or part day"**: one minute late counts as one day, so round the lateness *up*: \`Math.ceil\`.
- **"5% of the item's maximum"**: the deduction depends on the maximum, not on the mark awarded. (Some policies deduct a percentage of the awarded mark instead, which penalises strong work more heavily in points. Either is defensible; the policy must say which.)
- **"up to 30%"**: cap the percentage *before* converting to points.
- **"cannot fall below zero"**: clamp the result with \`Math.max(0, ...)\`.
- **"extensions move the deadline"**: add the extension to the due date first, then measure lateness.

## Measure time in one zone

Store \`dueAt\` and \`submittedAt\` as ISO 8601 timestamps with a time zone, such as \`2026-10-09T23:59:00Z\`, and compare them as milliseconds. \`Date.parse\` turns an ISO timestamp with a zone into milliseconds since 1970 in UTC, so the comparison does not depend on where the server runs. Display deadlines to learners in their own time zone, but calculate in one.

:::example Worked example: a capped, bounded penalty
\`\`\`javascript
const DAY = 24 * 60 * 60 * 1000;

function latePoints(points, maxPoints, submittedAt, dueAt, policy) {
  const due = Date.parse(dueAt) + (policy.extensionDays || 0) * DAY;
  const diff = Date.parse(submittedAt) - due;
  const days = diff <= 0 ? 0 : Math.ceil(diff / DAY);
  const percent = Math.min(days * policy.perDayPercent, policy.capPercent);
  const deduction = Math.floor(maxPoints * percent / 100);
  return Math.max(0, points - deduction);
}

const policy = { perDayPercent: 5, capPercent: 30 };
latePoints(80, 100, "2026-10-12T10:00:00Z", "2026-10-09T23:59:00Z", policy); // 65
latePoints(20, 100, "2026-10-19T10:00:00Z", "2026-10-09T23:59:00Z", policy); // 0, not -10
\`\`\`

In the first call the work is 2 days, 10 hours and 1 minute late, which rounds up to 3 days: a 15% deduction, 15 points, so 80 becomes 65. In the second call the learner is 10 days late. 50% is capped to 30%, a 30-point deduction, and \`Math.max\` stops the score at 0 instead of -10.
:::

## Rounding direction is policy

\`Math.floor\` on the deduction means a 25-point item one day late loses 1 point (5% of 25 is 1.25, rounded down), which resolves the ambiguity in the learner's favour. Rounding the deduction up would cost 2 points. Neither is wrong, but the choice must be deliberate, documented and the same for everyone. Doing the arithmetic in integers (\`maxPoints * percent / 100\` with whole-number percentages, rounded once) keeps the result reproducible.

:::warning Common mistake
Applying the penalty to the *displayed* percentage after weighting, or applying it twice: once when the mark is entered and again in the course calculation. Late penalties belong at exactly one point in the pipeline, on the item's points, before categories are calculated. Store both the raw mark and the penalised mark, so a successful appeal or extension can remove the penalty without re-marking. In the \`grade_entries\` table, that means adding \`raw_points\`, \`submitted_at\` and \`extension_days\`, while \`points\` holds the penalised mark.
:::

## Penalties and statuses

Only graded work can be penalised. Excused and exempt items have no points to reduce, and an extension granted after submission should trigger a recalculation from the stored raw mark. Some policies also stop accepting work after a final cut-off, at which point the entry becomes missing. Model that as a status change, logged like any other, not as a 100% penalty.

## Real-world application

Learners appeal late penalties more than almost anything else. An engine that stores raw points, submission time, deadline, extension and the policy version used can answer any appeal in one line: "Submitted 2 days 10 hours late; 3 days at 5% of 100 = 15 points; policy v2." Without those inputs, nobody can explain the number.`,
          keyTerms: [
            {
              term: "Late penalty",
              definition: "A deduction for late work, usually per day and capped.",
            },
            {
              term: "Clamping",
              definition: "Limiting a value to a range, for example with Math.max(0, x) so a score cannot go below zero.",
            },
            {
              term: "ISO 8601",
              definition: "The international format for dates and times, such as 2026-10-09T23:59:00Z, where Z means UTC.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Implement a capped late penalty",
            prompt: `Write \`latePoints(points, maxPoints, submittedAt, dueAt, policy)\`. \`policy\` is \`{ perDayPercent, capPercent, extensionDays? }\`.

- The deadline is \`dueAt\` plus \`extensionDays\` whole days (default 0).
- Any part of a day late counts as a full day. On-time work has 0 days late.
- The penalty percentage is \`days × perDayPercent\`, capped at \`capPercent\`.
- The deduction is that percentage of \`maxPoints\`, **rounded down** to a whole number of points.
- The result can never be below 0.`,
            starter: `const DAY = 24 * 60 * 60 * 1000;

function latePoints(points, maxPoints, submittedAt, dueAt, policy) {
  const days = Math.round((Date.parse(submittedAt) - Date.parse(dueAt)) / DAY);
  const deduction = points * days * policy.perDayPercent / 100;
  return points - deduction;
}`,
            solution: `const DAY = 24 * 60 * 60 * 1000;

function latePoints(points, maxPoints, submittedAt, dueAt, policy) {
  const due = Date.parse(dueAt) + (policy.extensionDays || 0) * DAY;
  const diff = Date.parse(submittedAt) - due;
  const days = diff <= 0 ? 0 : Math.ceil(diff / DAY);
  const percent = Math.min(days * policy.perDayPercent, policy.capPercent);
  const deduction = Math.floor(maxPoints * percent / 100);
  return Math.max(0, points - deduction);
}`,
            tests: [
              {
                name: "on-time work is not penalised",
                check: "latePoints(80, 100, \"2026-10-09T20:00:00Z\", \"2026-10-09T23:59:00Z\", { perDayPercent: 5, capPercent: 30 }) === 80",
              },
              {
                name: "one minute late counts as one day",
                check: "latePoints(80, 100, \"2026-10-10T00:00:00Z\", \"2026-10-09T23:59:00Z\", { perDayPercent: 5, capPercent: 30 }) === 75",
              },
              {
                name: "the penalty is capped",
                check: "latePoints(80, 100, \"2026-10-19T10:00:00Z\", \"2026-10-09T23:59:00Z\", { perDayPercent: 5, capPercent: 30 }) === 50",
              },
              {
                name: "scores never go below zero",
                check: "latePoints(20, 100, \"2026-10-19T10:00:00Z\", \"2026-10-09T23:59:00Z\", { perDayPercent: 5, capPercent: 30 }) === 0",
              },
              {
                name: "extensions move the deadline and deductions round down",
                check: "latePoints(80, 100, \"2026-10-11T12:00:00Z\", \"2026-10-09T23:59:00Z\", { perDayPercent: 5, capPercent: 30, extensionDays: 2 }) === 80 && latePoints(20, 25, \"2026-10-10T08:00:00Z\", \"2026-10-09T23:59:00Z\", { perDayPercent: 5, capPercent: 30 }) === 19",
              },
            ],
            hints: [
              "Add policy.extensionDays * DAY to the parsed due date before measuring lateness.",
              "Math.ceil turns 2.1 days into 3; check for diff <= 0 first so on-time work stays at 0.",
              "Cap with Math.min, convert with Math.floor(maxPoints * percent / 100), then clamp with Math.max(0, ...).",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Policy: 10% of the maximum per day, capped at 50%. A 40-point item scored 15 is 7 days late. What is the penalised score?",
              options: ["-13", "8", "15", "0"],
              answer: 3,
              feedback: [
                "Scores must never go below zero.",
                "That would be a 7-point deduction, which matches neither the uncapped (28) nor the capped (20) penalty.",
                "The work was late, so a deduction applies.",
                "Correct: the penalty is capped at 50% of 40 = 20 points, and 15 - 20 is clamped to 0.",
              ],
              explain: "Cap the percentage first, convert to points, subtract, then clamp at zero.",
            },
            {
              type: "scenario",
              scenario: "A learner is granted a 3-day extension after submitting 2 days late. Their mark already shows a late penalty.",
              prompt: "What should the gradebook do?",
              options: [
                "Recalculate from the stored raw mark with the new deadline, and log it",
                "Leave the penalty, because the extension was approved after the work was submitted",
                "Ask the marker to re-mark the work from scratch under the new deadline",
                "Add 10% to the penalised mark to compensate for the earlier penalty",
              ],
              answer: 0,
              feedback: [
                "Correct: storing the raw mark makes the recalculation exact and auditable.",
                "An approved extension moves the deadline, whenever it is approved.",
                "Re-marking is unnecessary if the raw mark is stored.",
                "Ad hoc compensation is not the same as removing the penalty and is not reproducible.",
              ],
              explain: "Store raw marks and policy inputs so penalties can be recalculated when circumstances change.",
            },
          ],
          takeaways: [
            "Translate every phrase of the late policy into code: round days up, cap the percentage, round the deduction as documented, clamp at zero.",
            "Compare timestamps in UTC milliseconds and add extensions to the deadline first.",
            "Store the raw mark, timestamps and policy version so any penalty can be explained and recalculated.",
          ],
          resources: [
            {
              title: "MDN: Date.parse()",
              url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/parse",
              note: "How JavaScript parses ISO 8601 timestamps",
            },
          ],
        },
        {
          id: "rounding-and-boundaries",
          title: "Rounding, floating point and grade boundaries",
          objectives: [
            "Explain why floating-point arithmetic can move a learner across a grade boundary",
            "Calculate percentages with integer arithmetic and round once, at the end, using a documented rule",
            "Map a rounded percentage to a letter grade with correct boundary comparisons",
          ],
          body: `A learner who ends on 89.5% and a published rule that says "90% and above is an A" will ask one question: does 89.5 round up? If your system answers differently on different days, or differently from the policy, you have a fairness problem that no amount of careful marking can fix.

## Floating point is not decimal

JavaScript numbers are binary floating-point values. Most decimal fractions, such as 0.1 and 0.7, cannot be stored exactly, so arithmetic picks up tiny errors:

\`\`\`javascript
0.1 + 0.2;                       // 0.30000000000000004
75 * 0.1 + 79 * 0.2 + 96 * 0.7;  // 90.49999999999999, mathematically 90.5
Math.round(75 * 0.1 + 79 * 0.2 + 96 * 0.7); // 90, but half-up rounding of 90.5 gives 91
(1.005).toFixed(2);              // "1.00", because 1.005 is stored as slightly less
\`\`\`

The second line is a real weighting: categories worth 10%, 20% and 70%, with scores 75, 79 and 96. The true weighted grade is exactly 90.5. Floating point produces a value a hair below it, and rounding sends the learner down instead of up. Nothing crashes. The grade is simply wrong.

## Two rules that prevent it

**1. Work in integers for as long as possible.** Store points as whole numbers and weights as basis points. With weights of 1000, 2000 and 7000 basis points, the same grade is \`75 × 1000 + 79 × 2000 + 96 × 7000 = 905000\`, which is exactly 90.5% once you divide by 10000. Integer addition and multiplication are exact in JavaScript up to \`Number.MAX_SAFE_INTEGER\`, which a sum like this one comes nowhere near.

**2. Round once, at the end, with a named rule.** Rounding each category and then rounding again compounds errors and can disagree with a learner's own calculation. Keep full precision through the pipeline and round only the final value, using a rule the policy names, such as "half up to one decimal place".

## Rounding half up with integers

To turn earned/possible into tenths of a percent, rounded half up, without any floating-point division:

\`\`\`javascript
function toTenths(earned, possible) {
  // earned / possible * 1000, rounded half up, using integer arithmetic only
  return Math.floor((earned * 2000 + possible) / (2 * possible));
}
toTenths(17, 20);  // 850  (85.0%)
toTenths(2, 3);    // 667  (66.7%)
toTenths(201, 400); // 503 (50.25% rounds up to 50.3%)
\`\`\`

The trick is that rounding \`x\` half up equals \`floor(x + 0.5)\`, and \`(2a + b) / 2b\` is \`a / b + 0.5\` with both parts kept as integers. The naive \`Math.round(201 / 400 * 1000)\` returns 502, because the float sits just below 502.5.

## Exact weighted percentages

For weighted categories, the same idea extends to exact fractions. A weighted final is the sum of weight × earned ÷ possible over the categories, divided by the total weight. Give every category the same denominator, the least common multiple (lcm) of the possible totals, and the whole sum becomes one integer numerator over one integer denominator. Reduce them with a greatest common divisor (gcd), then round once with \`toTenths\`. Weights are whole numbers, such as 20, 40 and 40, and a category with nothing to count is left out, which renormalises the others. This is exact only while every number, including the numerator times 2000 inside \`toTenths\`, stays within \`Number.MAX_SAFE_INTEGER\`. The lcm of many unrelated totals can exceed it, so use \`BigInt\` in that case.

\`\`\`javascript
function gcd(a, b) {
  while (b !== 0) [a, b] = [b, a % b];
  return a;
}
function lcm(a, b) {
  return (a / gcd(a, b)) * b;
}
function weightedTenths(categories) {
  const counted = categories.filter((c) => c.possible > 0);
  if (counted.length === 0) return null;
  const common = counted.reduce((m, c) => lcm(m, c.possible), 1);
  let numerator = 0;
  let weightSum = 0;
  for (const c of counted) {
    numerator += c.weight * c.earned * (common / c.possible);
    weightSum += c.weight;
  }
  const denominator = common * weightSum;
  const g = gcd(numerator, denominator);
  return toTenths(numerator / g, denominator / g);
}

// learner-0077 from the weighted-categories lesson
const learner0077 = [
  { weight: 20, earned: 24, possible: 30 },
  { weight: 40, earned: 70, possible: 80 },
  { weight: 40, earned: 81, possible: 100 },
];
weightedTenths(learner0077); // 834 (83.4%)

// week three: the final project has nothing to count yet, so it is left out
weightedTenths([learner0077[0], learner0077[1], { weight: 40, earned: 0, possible: 0 }]); // 850 (85.0%)
\`\`\`

For learner-0077 the common denominator is lcm(30, 80, 100) = 1200. The numerator is 20 × 24 × 40 + 40 × 70 × 15 + 40 × 81 × 12 = 100080, the denominator is 1200 × 100 = 120000, and 100080 / 120000 is exactly 83.4%. The 10%, 20% and 70% example above gives exactly 905 tenths (90.5%), where floating point gave 90.49999999999999.

Test it like any other rule: \`weightedTenths(learner0077) === 834\`, the renormalised case \`=== 850\`, and a case that lands exactly on a half, such as the 90.5% example, which must round up. The capstone's integer-arithmetic requirement asks for exactly this technique.

:::example Worked example: boundaries with >=
Boundaries are lower limits, so compare with \`>=\` against the *rounded* value, checking from the highest band down:

\`\`\`javascript
const SCALE = [
  { letter: "A", minTenths: 900 },
  { letter: "B", minTenths: 800 },
  { letter: "C", minTenths: 700 },
  { letter: "D", minTenths: 600 },
  { letter: "F", minTenths: 0 },
];
function letterFor(tenths, scale) {
  for (const band of scale) if (tenths >= band.minTenths) return band.letter;
  throw new Error("No band for " + tenths);
}
letterFor(899, SCALE); // "B"  (89.9%)
letterFor(900, SCALE); // "A"  (90.0%)
\`\`\`

Under this policy a raw 89.95% rounds to 90.0% and earns an A, while 89.94% rounds to 89.9% and does not. That is a policy decision, and it must be written down. An alternative policy compares the unrounded value, so only 90.000% and above earn an A. Both are defensible. Mixing them is not.
:::

:::warning Common mistake
Writing \`tenths > band.minTenths\`. The learner on exactly 90.0% gets a B, and the test suite only notices if someone thought to test the boundary itself. For every boundary, test the value on it, one step below and one step above.
:::

## Real-world application

Boundary cases attract appeals and, in some institutions, discretionary review by an exam board. A system that stores the unrounded value, the rounding rule and the scale version can show exactly why a learner received a B on 89.94%. That transparency is what makes a boundary decision defensible.`,
          keyTerms: [
            {
              term: "Floating point",
              definition: "The binary number format JavaScript uses, which cannot store most decimal fractions exactly.",
            },
            {
              term: "Round half up",
              definition: "Rounding where a value exactly halfway, such as 90.5, goes to the larger neighbour.",
            },
            {
              term: "Grade boundary",
              definition: "The lowest percentage that earns a given letter or band.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Integer rounding and letter boundaries",
            prompt: `Write two functions.

1. \`toTenths(earned, possible)\` returns the percentage in **tenths of a percent**, rounded half up, as an integer. Use integer arithmetic so that 201 out of 400 (50.25%) gives 503.
2. \`letterFor(tenths, scale)\` returns the letter of the first band, checking from the top, whose \`minTenths\` the value reaches or exceeds.

\`SCALE\` is provided in the starter.`,
            starter: `const SCALE = [
  { letter: "A", minTenths: 900 },
  { letter: "B", minTenths: 800 },
  { letter: "C", minTenths: 700 },
  { letter: "D", minTenths: 600 },
  { letter: "F", minTenths: 0 },
];

function toTenths(earned, possible) {
  return Math.round(earned / possible * 1000);
}

function letterFor(tenths, scale) {
  for (const band of scale) {
    if (tenths > band.minTenths) return band.letter;
  }
  return "F";
}`,
            solution: `const SCALE = [
  { letter: "A", minTenths: 900 },
  { letter: "B", minTenths: 800 },
  { letter: "C", minTenths: 700 },
  { letter: "D", minTenths: 600 },
  { letter: "F", minTenths: 0 },
];

function toTenths(earned, possible) {
  return Math.floor((earned * 2000 + possible) / (2 * possible));
}

function letterFor(tenths, scale) {
  for (const band of scale) {
    if (tenths >= band.minTenths) return band.letter;
  }
  throw new Error("No band for " + tenths);
}`,
            tests: [
              {
                name: "simple percentages",
                check: "toTenths(17, 20) === 850 && toTenths(1, 3) === 333 && toTenths(2, 3) === 667",
              },
              {
                name: "exact halves round up despite floating point",
                check: "toTenths(201, 400) === 503 && toTenths(203, 400) === 508",
              },
              {
                name: "a value exactly on a boundary earns that band",
                check: "letterFor(900, SCALE) === \"A\" && letterFor(800, SCALE) === \"B\" && letterFor(600, SCALE) === \"D\"",
              },
              {
                name: "one step below a boundary falls to the next band",
                check: "letterFor(899, SCALE) === \"B\" && letterFor(599, SCALE) === \"F\" && letterFor(0, SCALE) === \"F\"",
              },
              {
                name: "89.95% rounds to 90.0% and earns an A",
                check: "letterFor(toTenths(1799, 2000), SCALE) === \"A\" && letterFor(toTenths(17989, 20000), SCALE) === \"B\"",
              },
            ],
            hints: [
              "Rounding x half up is Math.floor(x + 0.5). Here x is earned * 1000 / possible.",
              "Multiply through by 2 * possible: Math.floor((earned * 2000 + possible) / (2 * possible)).",
              "Boundaries are lower limits, so the comparison is >=.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why can Math.round(75 * 0.1 + 79 * 0.2 + 96 * 0.7) give 90 when the true weighted grade is 90.5?",
              options: [
                "JavaScript cannot multiply decimals, so it truncates each product",
                "Floating-point error makes the sum 90.49999999999999",
                "Math.round rounds halves down when the number is positive",
                "The weights do not add up to exactly 1, so the total is short",
              ],
              answer: 1,
              feedback: [
                "It can, but the results are binary approximations of decimal values.",
                "Correct: decimal fractions such as 0.1 and 0.7 are stored approximately, so the sum lands just below 90.5.",
                "Math.round(90.5) is 91. The problem is that the sum is not 90.5.",
                "The weights 0.1, 0.2 and 0.7 add to 1 mathematically; the issue is representation.",
              ],
              explain: "Use integers (basis points) and round once at the end with integer arithmetic.",
            },
            {
              type: "scenario",
              scenario: "A policy says: 'Final percentages are rounded half up to one decimal place before letter grades are assigned. 80.0% and above is a B.' A learner's unrounded grade is 79.96%.",
              prompt: "Which letter should they receive?",
              options: [
                "It depends on the time zone of the server",
                "B only if the exam board approves",
                "B, because 79.96% rounds to 80.0%",
                "C, because 79.96% is below 80%",
              ],
              answer: 2,
              feedback: [
                "Time zones affect lateness, not rounding.",
                "The policy is explicit, so no discretion is needed.",
                "Correct: the policy rounds first, and 80.0% meets the B boundary.",
                "That would follow a policy that compares the unrounded value, which this policy does not.",
              ],
              explain: "Apply the policy exactly as written: round, then compare with >=.",
            },
            {
              type: "single",
              prompt: "In the exact weighted calculation, why is each category's earned score multiplied by common ÷ possible?",
              options: [
                "So that categories with more possible points receive proportionally more of the weight",
                "So the result is already rounded half up before toTenths is called",
                "To give every category the same denominator, so the sum stays an exact integer",
                "So JavaScript switches from floating-point to integer arithmetic for the whole sum",
              ],
              answer: 2,
              feedback: [
                "That describes points-based grading; here the weights alone decide each category's share.",
                "No rounding happens until toTenths, which rounds once at the end.",
                "Correct: with one shared denominator, every term is a whole number, so the numerator is exact.",
                "JavaScript has one number type; the values stay exact only because every operation is on whole numbers.",
              ],
              explain: "Scaling each category to the lcm of the possible totals turns the weighted sum into one integer fraction, which toTenths rounds once.",
            },
          ],
          takeaways: [
            "Floating-point errors are tiny but can move a learner across a boundary.",
            "Keep points and weights as integers and round once, at the end, with a named rule.",
            "Boundaries are lower limits compared with >=; test on, just below and just above every boundary.",
          ],
          resources: [
            {
              title: "What Every Programmer Should Know About Floating-Point Arithmetic",
              url: "https://floating-point-gui.de/",
              note: "Why 0.1 + 0.2 is not 0.3",
            },
            {
              title: "MDN: Math.round()",
              url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/round",
              note: "How JavaScript rounds, including halves and negative numbers",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "Weights: Homework 30%, Exams 70%. A learner has 90% on homework. No exam has been sat yet.",
            prompt: "What current grade should a renormalising engine show?",
            options: [
              "63%",
              "27%",
              "No grade yet",
              "90%",
            ],
            answer: 3,
            feedback: [
              "That applies the 70% weight to the homework score, which is not any standard method.",
              "That treats the empty exam category as 0%.",
              "There is evidence from homework, so a current grade exists.",
              "Correct: the empty Exams category is excluded, so 0.3 × 90 / 0.3 = 90%.",
            ],
            explain: "Renormalisation divides by the weights of categories that contain counting items.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "This late-penalty function sometimes returns negative scores. Click the line with the bug.",
            code: `function latePoints(points, maxPoints, days, perDay, cap) {
  const percent = Math.min(days * perDay, cap);
  const deduction = Math.floor(maxPoints * percent / 100);
  return points - deduction;
}`,
            answerLine: 4,
            fix: "  return Math.max(0, points - deduction);",
            explain: "Without clamping, a low score with a large deduction goes below zero. Math.max(0, ...) enforces the 'never below zero' rule.",
          },
          {
            type: "code",
            language: "javascript",
            prompt: "Complete the comparator so drop-lowest sorts items by percentage, lowest first.",
            code: "items.sort((a, b) => a.earned / a.possible - ____);",
            accept: ["b.earned / b.possible", "b.earned/b.possible", "(b.earned / b.possible)", "(b.earned/b.possible)"],
            explain: "Comparing percentages, not raw points, means items with different maximums are judged fairly.",
          },
          {
            type: "single",
            prompt: "A category has 34 of 40 regular points and a 5-point extra-credit item scored 4. The category is not capped. What is the category percentage?",
            options: ["95.0%", "97.8%", "84.4%", "85.0%"],
            answer: 0,
            feedback: [
              "Correct: (34 + 4) / 40 = 95%. Extra credit adds to earned only.",
              "That does not follow from any of the rules here.",
              "That is 38 / 45, which wrongly adds the bonus maximum to possible.",
              "That ignores the extra credit entirely.",
            ],
            explain: "Extra credit increases earned points without increasing possible points.",
          },
          {
            type: "multi",
            prompt: "Which practices keep boundary decisions consistent? Select all that apply.",
            options: [
              "Round once at the end using a rule named in the policy",
              "Round each category, then round the total again",
              "Compare the rounded value to each boundary with >=",
              "Let markers adjust marks that land within 0.5 of a boundary",
            ],
            answers: [0, 2],
            feedback: [
              "Correct: one rounding step, documented, applied the same way for everyone.",
              "Double rounding compounds errors and can disagree with the policy.",
              "Correct: boundaries are lower limits.",
              "Discretion at the boundary is exactly what makes decisions differ between markers and learners.",
            ],
            explain: "A single named rounding step and >= comparisons make boundaries predictable; per-category rounding and ad hoc adjustment do not.",
          },
          {
            type: "fill",
            prompt: "In JavaScript, (1.005).toFixed(2) returns the string \"____\", because 1.005 is stored as slightly less than 1.005.",
            accept: ["1.00"],
            explain: "Decimal fractions are binary approximations, so toFixed sees a value just below 1.005.",
          },
          {
            type: "order",
            prompt: "Put these calculation steps in the order a well-structured engine runs them.",
            items: [
              "Resolve each entry's status into a contribution",
              "Apply late penalties to the points of entries resolved as graded",
              "Apply drop-lowest and extra credit within each category",
              "Combine categories with renormalised weights",
              "Round the final value once and map it to a letter",
            ],
            explain: "Statuses decide what counts, penalties adjust item points, category rules come next, weighting combines categories, and rounding happens once at the end.",
          },
        ],
      },
    },
    {
      id: "workflow-and-audit",
      title: "Grade workflow, audit and concurrency",
      summary: "Model grading as a state machine with role-based guards, record every change in an append-only log, and stop two markers from silently overwriting each other.",
      lessons: [
        {
          id: "grade-lifecycle-states",
          title: "The grade lifecycle as a state machine",
          objectives: [
            "Describe the states of a grade entry: draft, graded, released and amended",
            "Specify which role may make each transition, and when",
            "Explain why explicit states beat a collection of boolean flags",
          ],
          body: `A mark does not simply appear in a gradebook. It is drafted, completed, perhaps moderated, released to the learner and occasionally corrected. Each step changes who can see it and who can change it. Modelling those steps explicitly, as a **state machine**, turns a pile of special cases into a small table you can review and test.

## Why not just use flags?

A common first design adds booleans as needs appear: \`isDraft\`, \`isVisible\`, \`isFinal\`, \`wasChanged\`. Four booleans allow sixteen combinations, and most are nonsense: visible but still a draft, final but never marked. Every piece of code that reads the flags must defend against impossible combinations, and sooner or later one slips through and a learner sees a half-finished mark.

A state machine replaces the flags with **one state field** that can only hold a value from a fixed list, and **one table** of allowed transitions. Impossible combinations cannot be represented at all.

## A core lifecycle

| State | Meaning | Learner sees it? |
|---|---|---|
| \`draft\` | Marking in progress; the marker can change it freely | No |
| \`graded\` | Marking complete; waiting for review or release | No |
| \`released\` | Published to the learner | Yes, from the scheduled release time if one is set |
| \`amended\` | Changed after release, with a recorded reason | Yes, with a notice |

And the transitions:

| Action | From | To | Who | Guard |
|---|---|---|---|---|
| \`submit\` | draft | graded | marker or instructor | Points (or a non-graded status) are present |
| \`reopen\` | graded | draft | instructor | Not yet released |
| \`release\` | graded | released | instructor | Moderation, if required, is complete |
| \`amend\` | released, amended | amended | instructor | A reason is given; the learner is notified |

Notice what is *absent*. There is no transition from released back to draft. Once a learner has seen a mark, it can only change through an amendment, which leaves a visible trail. That single rule prevents the most damaging kind of grade change: a silent one.

A scheduled release time is not a transition guard. An instructor can release marks early, with a \`releaseAt\` time that controls when learners see them.

:::example Worked example: one essay's journey
1. A marker (\`staff-021\`) enters 58 for \`learner-0042\` and saves: **draft**.
2. They finish marking and submit: **graded**. The learner still sees "Marking in progress".
3. The module leader (\`staff-017\`) checks a sample, then releases the whole item at 09:00 on Monday: **released**. The learner sees 58 with feedback.
4. A week later the module leader finds criterion 3 was under-scored and amends to 63 with the reason "Marking error: criterion 3": **amended**. The learner is notified and sees both the new mark and that it was changed.

At every step the system knew exactly who could act, and nothing happened without leaving a record.
:::

## Variants you will meet

Real platforms add states for their own processes. Moodle's assignment marking workflow, for example, includes states such as "In review" and "Ready for release", with a separate capability controlling who may set them, so that moderation sits between marking and release. Some institutions add a \`finalised\` state after grades are sent to the student information system, after which only the registry can authorise amendments. The method is the same: list the states, list the transitions, and attach a guard to each.

:::warning Common mistake
Letting the interface decide what is allowed, for example by hiding the Release button from markers, while the server accepts any state change it receives. Anyone who calls the API directly bypasses the rule. Guards must be enforced where the state is stored, and the interface should simply reflect them.
:::

## Real-world application

A transition table is also a communication tool. Put it in front of an instructor, a moderator and someone from the registry and ask "is this how marking works here?" Disagreements surface in minutes, before any code is written. The table then becomes the specification your tests check, which you will implement in the next lesson.`,
          keyTerms: [
            {
              term: "State machine",
              definition: "A model with a finite set of states and an explicit list of allowed transitions.",
            },
            {
              term: "Transition",
              definition: "A named move from one state to another, such as release: graded to released.",
            },
            {
              term: "Guard",
              definition: "A condition that must hold for a transition to be allowed.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Allowed or forbidden?",
            prompt: "Using the transition table from this lesson, decide whether each request should be allowed.",
            categories: ["Allowed", "Forbidden"],
            items: [
              {
                text: "A marker submits a draft mark of 72, making it graded",
                category: "Allowed",
              },
              {
                text: "An instructor reopens a graded mark that has not been released",
                category: "Allowed",
              },
              {
                text: "An instructor amends a released mark with the reason 'Appeal upheld'",
                category: "Allowed",
              },
              {
                text: "An instructor amends an already amended mark, giving a new reason",
                category: "Allowed",
              },
              {
                text: "A marker releases a graded mark to the learner",
                category: "Forbidden",
              },
              {
                text: "An instructor moves a released mark back to draft to fix a typo",
                category: "Forbidden",
              },
              {
                text: "An instructor amends a released mark with an empty reason",
                category: "Forbidden",
              },
              {
                text: "An instructor releases a mark that is still a draft",
                category: "Forbidden",
              },
            ],
            explain: "Each transition has a from-state, a role and sometimes a reason guard. Released marks can only change through amend, which requires a reason; markers cannot release; drafts must be submitted before release.",
          },
          check: [
            {
              type: "single",
              prompt: "Why does the lifecycle have no transition from released back to draft?",
              options: [
                "Because released marks are final and the policy forbids correcting them",
                "So a released mark changes only through a recorded amendment",
                "To keep the state table shorter and simpler for developers to test",
                "Because the audit log has no way to record a released mark moving back to draft",
              ],
              answer: 1,
              feedback: [
                "Released marks can be corrected, through amend.",
                "Correct: amendments carry a reason and a notification; a silent return to draft would not.",
                "Brevity is not the reason; preventing silent changes is.",
                "The log could record such a move; the point is that a return to draft would bypass the amendment reason and notification.",
              ],
              explain: "Removing the backwards transition forces every post-release change through the amend path.",
            },
            {
              type: "scenario",
              scenario: "A gradebook stores isDraft, isVisible and isFinal as separate booleans. A bug sets isVisible = true while isDraft is still true.",
              prompt: "What does replacing the booleans with a single state field achieve?",
              options: [
                "It makes the database faster",
                "It lets markers release marks without needing an instructor to approve them",
                "Contradictory combinations, such as visible but draft, cannot be stored",
                "It removes the need for guards, since a single field cannot be set wrongly",
              ],
              answer: 2,
              feedback: [
                "Performance is not the benefit.",
                "Roles are a separate decision, enforced by guards.",
                "Correct: one field with a fixed set of values cannot hold contradictory combinations.",
                "Guards are still needed to control who can move between states and when.",
              ],
              explain: "Explicit states make invalid combinations unrepresentable, which removes a whole class of bugs.",
            },
          ],
          takeaways: [
            "Model grading as one state field plus a table of allowed transitions, not a set of booleans.",
            "Every transition has a from-state, a to-state, permitted roles and guards.",
            "Once released, a mark changes only through amend, which requires a reason and notifies the learner.",
          ],
          resources: [
            {
              title: "Finite-state machine (Wikipedia)",
              url: "https://en.wikipedia.org/wiki/Finite-state_machine",
              note: "Background on states, transitions and guards",
            },
            {
              title: "Moodle Docs: assign:reviewgrades capability",
              url: "https://docs.moodle.org/503/en/Capabilities/mod/assign:reviewgrades",
              note: "The capability that controls the 'In review' and 'Ready for release' marking workflow states",
            },
          ],
        },
        {
          id: "guarded-transitions",
          title: "Implementing guarded transitions",
          objectives: [
            "Implement a transition function driven by a declarative table",
            "Enforce role and reason guards and reject invalid transitions with clear errors",
            "Return a new record rather than mutating the old one, so history is preserved",
          ],
          body: `The transition table from the previous lesson is data. The best implementations keep it that way: one table that people can read, and one small function that enforces it. Adding a new state or role then means editing the table, not hunting through \`if\` statements across the codebase.

## Data-driven transitions

\`\`\`javascript
const TRANSITIONS = {
  submit:  { from: ["draft"], to: "graded", roles: ["marker", "instructor"] },
  reopen:  { from: ["graded"], to: "draft", roles: ["instructor"] },
  release: { from: ["graded"], to: "released", roles: ["instructor"] },
  amend:   { from: ["released", "amended"], to: "amended", roles: ["instructor"], needsReason: true },
};
\`\`\`

The enforcing function checks guards in a fixed order and stops at the first failure:

1. **Is the action known?** An unknown action is a bug in the caller, not something to ignore.
2. **Is the record in an allowed from-state?** Releasing a draft fails here.
3. **Does the actor's role permit it?** A marker releasing fails here.
4. **Are extra guards satisfied?** An amendment with a blank reason fails here.

Only if every guard passes does it produce the new record.

## Why return a new record?

The function returns \`{ ...record, state: rule.to, version: record.version + 1 }\` instead of changing \`record\` in place. That matters for two reasons:

- **The caller still has the old version**, so it can write both into the audit log: "state changed from graded to released".
- **A failed transition changes nothing.** Because the function throws before building the new object, there is no half-applied state.

The function also increases the version number on every successful change. That is a separate choice, which the concurrency lesson uses to detect conflicting edits.

:::example Worked example: tracing three calls
\`\`\`javascript
const marker = { id: "staff-021", role: "marker" };
const lead = { id: "staff-017", role: "instructor" };
const draft = { id: "essay-1:learner-0042", state: "draft", version: 1 };

const graded = applyTransition(draft, "submit", marker);
// { id: "essay-1:learner-0042", state: "graded", version: 2 }; draft is unchanged

applyTransition(graded, "release", marker);
// throws Error("marker may not release"): the role guard fails

applyTransition(graded, "amend", lead, "Typo");
// throws Error("Cannot amend from graded"): the from-state guard fails first
\`\`\`

The last call shows why guard order matters. The instructor is allowed to amend in general and did give a reason, but the record is not released yet, so the from-state check rejects it with the most useful message.
:::

:::warning Common mistake
Catching the error and carrying on: \`try { record = applyTransition(...) } catch {}\`. The user clicked Release, nothing happened, and no one was told. A rejected transition must reach the person who requested it with the reason, such as "Moderation must be completed before release", and be logged if it suggests a misconfigured role.
:::

## Guards that depend on time and other records

Real guards often need more context than the record and the actor. "Release only after moderation is complete" needs to know the moderation status of the whole item. "No amendments after the registry deadline" needs the current time. Pass that context in as arguments, such as \`now\` and \`moderationComplete\`, rather than reading a global clock or database inside the function. The function stays pure (same inputs, same output), so tests can check a 17:00 deadline by passing \`now\` as 16:59 and then 17:01.

## Real-world application

Bulk actions such as "release all marks for Essay 1" are just loops over the same function. Run every transition first, collect the failures, and either apply none (if your policy is all-or-nothing) or apply the successes and report the rest. Never let a bulk action skip the guards for speed. Bulk operations are exactly where a missing guard does the most damage.`,
          keyTerms: [
            {
              term: "Declarative table",
              definition: "Rules expressed as data that a single function interprets, rather than as scattered conditional code.",
            },
            {
              term: "Pure function",
              definition: "A function whose output depends only on its inputs and which changes nothing outside itself.",
            },
            {
              term: "Immutability",
              definition: "Producing a new value instead of modifying the existing one, so earlier versions remain available.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Enforce the transition table",
            prompt: `Complete \`applyTransition(record, action, actor, reason)\` using the \`TRANSITIONS\` table. Check guards in this order and \`throw new Error(...)\` at the first failure:

1. the action exists in the table as its own entry (check with \`Object.hasOwn(TRANSITIONS, action)\`, because a plain lookup also finds inherited names such as \`constructor\`);
2. \`record.state\` is in the rule's \`from\` list;
3. \`actor.role\` is in the rule's \`roles\` list;
4. if \`needsReason\` is set, \`reason\` is a string that is not blank.

On success, return a **new** object with the rule's \`to\` state and \`version\` increased by 1. Never modify \`record\`.`,
            starter: `const TRANSITIONS = {
  submit: { from: ["draft"], to: "graded", roles: ["marker", "instructor"] },
  reopen: { from: ["graded"], to: "draft", roles: ["instructor"] },
  release: { from: ["graded"], to: "released", roles: ["instructor"] },
  amend: { from: ["released", "amended"], to: "amended", roles: ["instructor"], needsReason: true },
};

function applyTransition(record, action, actor, reason) {
  const rule = TRANSITIONS[action];
  record.state = rule.to;
  return record;
}`,
            solution: `const TRANSITIONS = {
  submit: { from: ["draft"], to: "graded", roles: ["marker", "instructor"] },
  reopen: { from: ["graded"], to: "draft", roles: ["instructor"] },
  release: { from: ["graded"], to: "released", roles: ["instructor"] },
  amend: { from: ["released", "amended"], to: "amended", roles: ["instructor"], needsReason: true },
};

function applyTransition(record, action, actor, reason) {
  const rule = Object.hasOwn(TRANSITIONS, action) ? TRANSITIONS[action] : undefined;
  if (!rule) throw new Error("Unknown action: " + action);
  if (!rule.from.includes(record.state)) throw new Error("Cannot " + action + " from " + record.state);
  if (!rule.roles.includes(actor.role)) throw new Error(actor.role + " may not " + action);
  if (rule.needsReason && (typeof reason !== "string" || reason.trim() === "")) throw new Error("A reason is required to " + action);
  return { ...record, state: rule.to, version: record.version + 1 };
}`,
            tests: [
              {
                name: "a marker can submit a draft, producing a new record",
                check: "(() => { const r = { id: \"x\", state: \"draft\", version: 1 }; const n = applyTransition(r, \"submit\", { role: \"marker\" }); return n.state === \"graded\" && n.version === 2 && r.state === \"draft\" && r.version === 1; })()",
              },
              {
                name: "an inherited name such as constructor is an unknown action",
                check: "(() => { try { applyTransition({ state: \"draft\", version: 1 }, \"constructor\", { role: \"instructor\" }); return false; } catch (e) { return e.message.startsWith(\"Unknown action\"); } })()",
              },
              {
                name: "a marker cannot release",
                check: "(() => { try { applyTransition({ state: \"graded\", version: 2 }, \"release\", { role: \"marker\" }); return false; } catch (e) { return true; } })()",
              },
              {
                name: "a draft cannot be released",
                check: "(() => { try { applyTransition({ state: \"draft\", version: 1 }, \"release\", { role: \"instructor\" }); return false; } catch (e) { return true; } })()",
              },
              {
                name: "amend needs a non-blank reason",
                check: "(() => { try { applyTransition({ state: \"released\", version: 3 }, \"amend\", { role: \"instructor\" }, \"   \"); return false; } catch (e) { return true; } })()",
              },
              {
                name: "amended marks can be amended again",
                check: "(() => { const a = applyTransition({ state: \"released\", version: 3 }, \"amend\", { role: \"instructor\" }, \"Marking error\"); const b = applyTransition(a, \"amend\", { role: \"instructor\" }, \"Appeal upheld\"); return b.state === \"amended\" && b.version === 5; })()",
              },
            ],
            hints: [
              "Each guard is one if statement that throws. Check them in the order listed.",
              "rule.from.includes(record.state) and rule.roles.includes(actor.role) are the two membership checks.",
              "Build the result with { ...record, state: rule.to, version: record.version + 1 }.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "An instructor calls applyTransition on a graded record with action 'amend' and a valid reason. What happens?",
              options: [
                "It succeeds, because instructors may amend marks in their course",
                "It succeeds, because a reason was given",
                "It silently does nothing",
                "It throws, because amend is only allowed from released or amended",
              ],
              answer: 3,
              feedback: [
                "The role is permitted, but the from-state is not.",
                "The reason guard is never reached.",
                "Rejected transitions must throw so the caller is told.",
                "Correct: the from-state guard runs first and rejects it.",
              ],
              explain: "Guards are checked in order; the from-state check fails before role or reason are considered.",
            },
            {
              type: "multi",
              prompt: "Why should a transition function return a new record instead of modifying the existing one? Select all that apply.",
              options: [
                "It makes transitions faster",
                "A failed transition leaves no partial changes",
                "The caller can log both the old and the new state",
                "It stops two markers from saving conflicting edits",
                "Code still holding the old record sees the new state at once",
              ],
              answers: [1, 2],
              feedback: [
                "Creating a new object is not faster; correctness is the point.",
                "Correct: the function throws before anything is built.",
                "Correct: both versions are available for the audit log.",
                "A new object does not stop a second save. A version check inside the database UPDATE does that.",
                "The old object is untouched, so code holding it still sees the old state; that is what lets you log both.",
              ],
              explain: "Returning a new record keeps the old one available and leaves no half-applied change. Conflicts between users need a version check where the data is stored.",
            },
          ],
          takeaways: [
            "Keep transitions in a declarative table and enforce them with one small function.",
            "Check guards in a fixed order and throw a clear error at the first failure.",
            "Return a new record with an incremented version; pass time and other context in as arguments.",
          ],
        },
        {
          id: "append-only-audit-log",
          title: "An append-only audit trail",
          objectives: [
            "Design a grade-change log that records who, when, old value, new value and reason",
            "Implement an append-only log that requires a reason for changing an existing mark",
            "Reconstruct a current or historical value from the log",
          ],
          body: `When a learner asks "why did my mark change?", or an external examiner asks "who altered these grades after the board met?", the gradebook must answer from evidence, not memory. That evidence is an **audit trail**: an append-only log of every change.

## What every entry records

| Field | Why |
|---|---|
| \`seq\` | A strictly increasing sequence number, so order is unambiguous even if two changes share a timestamp |
| \`at\` | When the change happened, in UTC |
| \`actor\` | Who made it: a staff id, or a system id for automated changes such as a late-penalty recalculation |
| \`itemId\`, \`learnerId\` | What it applied to |
| \`oldValue\`, \`newValue\` | The mark before and after, or the status when there is no mark, such as \`excused\`, so the change can be understood without replaying everything |
| \`reason\` | Why: required for every change to an existing mark |

**Append-only** means entries are only ever added. No entry is edited or deleted, ever, including by administrators. A correction to a wrong correction is simply another entry.

## Preventing silent overwrites

A silent overwrite is a change that leaves no trace: a mark goes from 58 to 63 and nobody can tell it was ever 58. The log prevents this in two ways. First, every write goes through one function that updates the current value and appends the entry in the same transaction, so both happen or neither does. Second, changing an existing mark is rejected unless a reason is supplied, so "fixed it" cannot happen accidentally.

:::example Worked example: an append-only log in code
\`\`\`javascript
function currentValue(log, itemId, learnerId) {
  let value = null;
  for (const e of log) if (e.itemId === itemId && e.learnerId === learnerId) value = e.newValue;
  return value;
}

function appendChange(log, change) {
  if (!change.actor) throw new Error("actor is required");
  const oldValue = currentValue(log, change.itemId, change.learnerId);
  if (oldValue === change.newValue) throw new Error("No change to record");
  if (oldValue !== null && !(change.reason && change.reason.trim())) {
    throw new Error("A reason is required to change an existing mark");
  }
  const entry = { seq: log.length + 1, at: change.at, actor: change.actor, itemId: change.itemId,
    learnerId: change.learnerId, oldValue, newValue: change.newValue, reason: change.reason || "" };
  return [...log, entry];
}
\`\`\`

The first mark for \`learner-0042\` on Essay 1 (58) needs no reason, because there was nothing before it. Changing it to 63 requires one, and the entry stores 58 as \`oldValue\` automatically, so the caller cannot misreport the previous value. The function returns a new array, so even the in-memory log is never edited.

A status change is logged the same way. If a learner's lab is excused and the approval is later withdrawn, the call passes \`"missing"\` as \`newValue\` with a reason, and the entry stores \`"excused"\` as \`oldValue\`.
:::

## Enforcing it in the database

Application code can have bugs, so the database should refuse edits too. In PostgreSQL you would grant the application role \`INSERT\` and \`SELECT\` on the log table but not \`UPDATE\` or \`DELETE\`. SQLite has no user permissions, but triggers can block changes. You need three: one for updates, one for deletes and one for inserts that reuse an existing \`seq\`.

\`\`\`sql
CREATE TABLE grade_changes (
  seq INTEGER PRIMARY KEY AUTOINCREMENT,
  changed_at TEXT NOT NULL,
  actor_id TEXT NOT NULL,
  item_id TEXT NOT NULL,
  learner_id TEXT NOT NULL,
  old_status TEXT NOT NULL CHECK (old_status IN ('ungraded', 'graded', 'missing', 'excused', 'exempt')),
  new_status TEXT NOT NULL CHECK (new_status IN ('ungraded', 'graded', 'missing', 'excused', 'exempt')),
  old_points INTEGER,
  new_points INTEGER,
  reason TEXT NOT NULL DEFAULT '',
  CHECK ((old_status = 'graded') = (old_points IS NOT NULL)),
  CHECK ((new_status = 'graded') = (new_points IS NOT NULL)),
  CHECK (old_status = 'ungraded' OR length(trim(reason)) > 0)
) STRICT;
CREATE TRIGGER grade_changes_no_update BEFORE UPDATE ON grade_changes
BEGIN
  SELECT RAISE(ABORT, 'grade_changes is append-only');
END;
CREATE TRIGGER grade_changes_no_delete BEFORE DELETE ON grade_changes
BEGIN
  SELECT RAISE(ABORT, 'grade_changes is append-only');
END;
CREATE TRIGGER grade_changes_no_replace BEFORE INSERT ON grade_changes
WHEN EXISTS (SELECT 1 FROM grade_changes WHERE seq = NEW.seq)
BEGIN
  SELECT RAISE(ABORT, 'grade_changes is append-only');
END;
\`\`\`

The third trigger matters because \`INSERT OR REPLACE\` with an existing \`seq\` removes the old row and writes a new one. By default, SQLite does not fire delete triggers for that removal, so the first two triggers would miss it.

The table keeps status and points in separate columns, so a change from excused to missing is recorded even though both \`old_points\` and \`new_points\` are \`NULL\`. The last CHECK mirrors \`appendChange\`: a first result, where \`old_status\` is \`ungraded\`, may have an empty reason, but a change to an existing mark or status is refused without one. To log workflow steps such as release in the same table, add \`old_state\` and \`new_state\` columns, and let that CHECK accept an empty reason when neither mark nor status changes.

The current result is then the \`new_status\` and \`new_points\` of the latest entry: \`SELECT new_status, new_points FROM grade_changes WHERE item_id = ? AND learner_id = ? ORDER BY seq DESC LIMIT 1\`. Many systems also keep a \`grade_entries\` table with the current value for fast reads, updated in the same transaction as the log insert, so the two can never disagree.

:::warning Common mistake
Logging only the new value. "Set to 63 by staff-017" tells you nothing about what was overwritten, and reconstructing it means replaying every earlier entry, assuming none are missing. Store old and new values in every entry.
:::

## Going further: tamper evidence

An append-only table stops accidental edits but not someone with direct database access. Systems that need stronger guarantees can store, in each entry, a cryptographic hash of the previous entry plus its own content. Altering any past entry then breaks every hash after it, which makes tampering detectable. This is worth knowing about; most gradebooks rely on access control, backups and separation of duties instead.

## Real-world application

Audit logs contain personal data: who received which mark, and comments about their work. Apply the same need-to-know access to the log as to grades, and decide a retention period in line with your institution's records policy. An audit trail that anyone on staff can browse is itself a privacy problem.`,
          keyTerms: [
            {
              term: "Audit trail",
              definition: "A chronological record of changes showing who did what, when and why.",
            },
            {
              term: "Append-only",
              definition: "A store where entries can be added but never edited or deleted.",
            },
            {
              term: "Silent overwrite",
              definition: "A change that replaces a value without leaving any record of the previous value.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Build an append-only grade log",
            prompt: `Implement two functions.

- \`currentValue(log, itemId, learnerId)\` returns the \`newValue\` of the latest entry for that item and learner, or \`null\` if there is none.
- \`appendChange(log, change)\` returns a **new array** with one extra entry. \`change\` has \`at\`, \`actor\`, \`itemId\`, \`learnerId\`, \`newValue\` and optionally \`reason\`. Throw an \`Error\` if \`actor\` is missing, if \`newValue\` equals the current value, or if there is already a value and \`reason\` is missing or blank. The new entry must include \`seq\` (log length + 1), and \`oldValue\` taken from the current value.`,
            starter: `function currentValue(log, itemId, learnerId) {
  const last = log[log.length - 1];
  return last ? last.newValue : null;
}

function appendChange(log, change) {
  log.push({ ...change });
  return log;
}`,
            solution: `function currentValue(log, itemId, learnerId) {
  let value = null;
  for (const e of log) if (e.itemId === itemId && e.learnerId === learnerId) value = e.newValue;
  return value;
}

function appendChange(log, change) {
  if (!change.actor) throw new Error("actor is required");
  const oldValue = currentValue(log, change.itemId, change.learnerId);
  if (oldValue === change.newValue) throw new Error("No change to record");
  if (oldValue !== null && (typeof change.reason !== "string" || change.reason.trim() === "")) {
    throw new Error("A reason is required to change an existing mark");
  }
  const entry = { seq: log.length + 1, at: change.at, actor: change.actor, itemId: change.itemId, learnerId: change.learnerId, oldValue, newValue: change.newValue, reason: change.reason || "" };
  return [...log, entry];
}`,
            tests: [
              {
                name: "the first mark needs no reason and records oldValue null",
                check: "(() => { const log = appendChange([], { at: \"2026-10-20T09:14:03Z\", actor: \"staff-017\", itemId: \"essay-1\", learnerId: \"learner-0042\", newValue: 58 }); return log.length === 1 && log[0].seq === 1 && log[0].oldValue === null && log[0].newValue === 58; })()",
              },
              {
                name: "changing a mark records the old value",
                check: "(() => { let log = appendChange([], { at: \"t1\", actor: \"staff-017\", itemId: \"essay-1\", learnerId: \"learner-0042\", newValue: 58 }); log = appendChange(log, { at: \"t2\", actor: \"staff-017\", itemId: \"essay-1\", learnerId: \"learner-0042\", newValue: 63, reason: \"Criterion 3 under-scored\" }); return log[1].oldValue === 58 && log[1].seq === 2 && currentValue(log, \"essay-1\", \"learner-0042\") === 63; })()",
              },
              {
                name: "changing a mark without a reason is rejected",
                check: "(() => { const log = appendChange([], { at: \"t1\", actor: \"staff-017\", itemId: \"essay-1\", learnerId: \"learner-0042\", newValue: 58 }); try { appendChange(log, { at: \"t2\", actor: \"staff-017\", itemId: \"essay-1\", learnerId: \"learner-0042\", newValue: 63, reason: \" \" }); return false; } catch (e) { return true; } })()",
              },
              {
                name: "the original log array is never modified",
                check: "(() => { const first = appendChange([], { at: \"t1\", actor: \"staff-017\", itemId: \"essay-1\", learnerId: \"learner-0042\", newValue: 58 }); appendChange(first, { at: \"t2\", actor: \"staff-017\", itemId: \"essay-1\", learnerId: \"learner-0042\", newValue: 63, reason: \"Appeal\" }); return first.length === 1; })()",
              },
              {
                name: "current values are tracked per learner and item",
                check: "(() => { let log = appendChange([], { at: \"t1\", actor: \"s\", itemId: \"essay-1\", learnerId: \"learner-0042\", newValue: 58 }); log = appendChange(log, { at: \"t2\", actor: \"s\", itemId: \"essay-1\", learnerId: \"learner-0043\", newValue: 71 }); return currentValue(log, \"essay-1\", \"learner-0042\") === 58 && currentValue(log, \"lab-1\", \"learner-0042\") === null; })()",
              },
            ],
            hints: [
              "currentValue must filter by both itemId and learnerId, keeping the last match.",
              "Look up oldValue with currentValue before deciding whether a reason is needed.",
              "Return [...log, entry] instead of calling log.push.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which fields does an audit entry need so a change can be understood on its own, without replaying earlier entries?",
              options: [
                "Who, when, what it applied to, old value, new value and reason",
                "The whole gradebook as it was before the change",
                "Only the new value and the time",
                "Only the learner id and the reason",
              ],
              answer: 0,
              feedback: [
                "Correct: each entry is then self-explanatory.",
                "A full snapshot per change is wasteful; old and new values are enough.",
                "Without the old value and the actor, you cannot tell what was overwritten or by whom.",
                "This omits the values and the actor.",
              ],
              explain: "A good audit entry answers who, when, what, from what, to what and why.",
            },
            {
              type: "scenario",
              scenario: "An administrator wants to delete an audit entry because it records a mistaken mark that was later corrected.",
              prompt: "What should the system do?",
              options: [
                "Allow it, because administrators are trusted to tidy the log",
                "Refuse: the correction is already a later entry, and history stays intact",
                "Allow it if the learner agrees",
                "Edit the entry to show the correct mark, so the log agrees with the gradebook",
              ],
              answer: 1,
              feedback: [
                "Trust does not change the rule; deletion destroys evidence.",
                "Correct: append-only means no deletions or edits for anyone.",
                "Consent does not make destroying the record appropriate.",
                "Editing history is exactly what an append-only log forbids.",
              ],
              explain: "Mistakes are corrected by appending, never by editing or deleting the log.",
            },
          ],
          takeaways: [
            "Log every change to a mark or status with who, when, what, old value, new value and reason.",
            "Never edit or delete log entries; correct mistakes by appending new ones.",
            "Enforce append-only in the database as well as in code, and protect the log with need-to-know access.",
          ],
        },
        {
          id: "concurrent-markers",
          title: "Two markers, one mark: handling concurrency",
          objectives: [
            "Explain how a lost update happens when two people edit the same entry",
            "Implement optimistic concurrency control with a version number in SQL",
            "Relate version checks to the LTI rule about out-of-date score timestamps",
          ],
          body: `Marking is often shared. Two tutors split a pile of scripts, a moderator adjusts a mark while the original marker is still editing feedback, or an external tool posts a score while an instructor overrides it by hand. Without protection, the last save wins and the other change disappears without a trace.

## How a lost update happens

1. Tutor A opens Hana's (synthetic, \`learner-0108\`) Essay 2 entry. It shows 60, version 1.
2. Tutor B opens the same entry. It also shows 60, version 1.
3. A changes the mark to 72 and saves.
4. B, still looking at 60, changes it to 65 and saves.

The entry now says 65. A's work has vanished, and neither tutor knows. This is a **lost update**, and it happens in any system that saves "whatever the user sent".

## Optimistic concurrency control

The most common fix is **optimistic concurrency**: assume conflicts are rare, but check for them on every save. Each entry carries a \`version\`. A save says "change this entry *if it is still the version I read*", and the database increases the version when the change succeeds.

\`\`\`sql
UPDATE grade_entries
SET points = 72, version = version + 1
WHERE item_id = 'essay-2' AND learner_id = 'learner-0108' AND version = 1;
\`\`\`

If anyone has saved since you read the entry, the version no longer matches, the \`WHERE\` clause matches no rows, and nothing changes. Your application checks how many rows the update changed. Zero means "someone else changed this; reload and decide".

:::example Worked example: replaying the race with versions
- A saves 72 with \`version = 1\`. One row changes; the version becomes 2.
- B saves 65 with \`version = 1\`. Zero rows change, because the version is now 2.
- B's screen shows: "This mark was changed to 72 by another marker while you were editing. Review it before saving." B reloads, sees 72 at version 2, discusses it with A, and they agree on 70.
- B saves 70 with \`version = 2\`. One row changes; the version becomes 3.

Every change is deliberate, and the audit log shows 60, then 72, then 70, each with an actor.
:::

## Why not lock the entry instead?

**Pessimistic locking** marks an entry as "being edited by A" and blocks B until A finishes. It prevents conflicts but creates new problems: A goes to lunch with the entry locked, or closes the browser and the lock never releases. Locks need timeouts and override rules. Gradebook edits are short and conflicts are uncommon, so optimistic checks usually fit better. Locking can still make sense for long tasks, such as a moderator reviewing a whole sample.

:::warning Common mistake
Checking the version in application code and then saving in a separate step: \`if (entry.version === expected) { save(); }\`. Another save can land between the check and the write. The comparison must happen inside the single \`UPDATE ... WHERE version = ?\` statement, so the database performs the check and the write as one atomic operation.
:::

## The same idea in LTI grade passback

External tools that send scores through 1EdTech's LTI Assignment and Grade Services include a timestamp with each score. The specification requires timestamps to be strictly increasing for a given line item and user, and says the platform must not update a result if the last timestamp on record is later than the incoming score. It is the same principle as version checking: an out-of-date write must not overwrite a newer one. You will meet AGS again in the integrations module.

## Real-world application

Decide in advance how conflicts are resolved, and write it into your marking procedure: who wins when a moderator and a marker disagree, how the conflict is shown in the interface, and how it appears in the audit trail. Technology can detect a conflict reliably. Only people can resolve it fairly.`,
          keyTerms: [
            {
              term: "Lost update",
              definition: "A change that silently disappears because another save, based on older data, overwrote it.",
            },
            {
              term: "Optimistic concurrency",
              definition: "Each write states the version it was based on and is rejected if the stored version has changed.",
            },
            {
              term: "Pessimistic locking",
              definition: "Preventing others from editing a record while one user holds a lock on it.",
            },
          ],
          exercise: {
            type: "code",
            language: "sql",
            dataset: "school",
            title: "Stop a stale save",
            prompt: `The script creates a \`grade_entries\` table with one entry (60 points, version 1), and tutor A's guarded save (72, read at version 1) is already written.

The starter already contains tutor B's first save of **65**, written without a version condition.

1. Fix that save so it uses the **version 1** B originally read. It must change nothing, because A saved first.
2. Add B's save of **70** after reloading, based on **version 2**. It must succeed.

Both of B's saves must use the same guarded pattern as A's save. The script ends by selecting the entry; the result should be 70 points at version 3.`,
            starter: `CREATE TABLE grade_entries (
  item_id TEXT NOT NULL,
  learner_id TEXT NOT NULL,
  points INTEGER,
  version INTEGER NOT NULL,
  PRIMARY KEY (item_id, learner_id)
);
INSERT INTO grade_entries VALUES ('essay-2', 'learner-0108', 60, 1);

-- Tutor A's save, read at version 1
UPDATE grade_entries SET points = 72, version = version + 1
WHERE item_id = 'essay-2' AND learner_id = 'learner-0108' AND version = 1;

-- Tutor B's first save, read at version 1 (should change nothing)
UPDATE grade_entries SET points = 65, version = version + 1
WHERE item_id = 'essay-2' AND learner_id = 'learner-0108';

-- Tutor B's save after reloading at version 2

SELECT learner_id, points, version FROM grade_entries;`,
            solution: `CREATE TABLE grade_entries (
  item_id TEXT NOT NULL,
  learner_id TEXT NOT NULL,
  points INTEGER,
  version INTEGER NOT NULL,
  PRIMARY KEY (item_id, learner_id)
);
INSERT INTO grade_entries VALUES ('essay-2', 'learner-0108', 60, 1);

-- Tutor A's save, read at version 1
UPDATE grade_entries SET points = 72, version = version + 1
WHERE item_id = 'essay-2' AND learner_id = 'learner-0108' AND version = 1;

-- Tutor B's first save, read at version 1 (changes nothing)
UPDATE grade_entries SET points = 65, version = version + 1
WHERE item_id = 'essay-2' AND learner_id = 'learner-0108' AND version = 1;

-- Tutor B's save after reloading at version 2
UPDATE grade_entries SET points = 70, version = version + 1
WHERE item_id = 'essay-2' AND learner_id = 'learner-0108' AND version = 2;

SELECT learner_id, points, version FROM grade_entries;`,
            verify: "SELECT learner_id, points, version FROM grade_entries",
            hints: [
              "B's first UPDATE is missing the version condition, so it overwrites A's work.",
              "Add AND version = 1 to B's first save; it will then match no rows.",
              "B's second save is the same pattern with points = 70 and AND version = 2.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Tutor B sends UPDATE ... WHERE ... AND version = 4, but the stored version is 5. What happens?",
              options: [
                "The database raises a syntax error",
                "The version is reset to 4",
                "No rows change, and the application should tell B to reload",
                "B's change overwrites the newer one, because it arrived last",
              ],
              answer: 2,
              feedback: [
                "The statement is valid; it simply matches zero rows.",
                "Versions only ever increase on successful writes.",
                "Correct: the WHERE clause matches nothing, which signals a conflict.",
                "That is the lost update the version check prevents.",
              ],
              explain: "A version mismatch makes the guarded UPDATE a no-op, which the application reports as a conflict.",
            },
            {
              type: "scenario",
              scenario: "A developer writes: read the entry, compare its version in JavaScript, and if it matches, run an UPDATE without a version condition.",
              prompt: "What is wrong with this approach?",
              options: [
                "JavaScript cannot compare integers reliably",
                "Nothing: checking the version in JavaScript is equivalent to a guarded UPDATE",
                "It locks the row while JavaScript compares, so other markers must wait",
                "Another save can land between the check and the write",
              ],
              answer: 3,
              feedback: [
                "Integer comparison is exact; the problem is timing.",
                "It is not equivalent: there is a gap between check and write.",
                "There is no lock in this approach, which is part of the problem.",
                "Correct: the check and the write must be one atomic statement, or updates can still be lost.",
              ],
              explain: "Put the version condition in the UPDATE's WHERE clause so the database checks and writes atomically.",
            },
          ],
          takeaways: [
            "Without protection, the last save silently wins and earlier work is lost.",
            "Optimistic concurrency puts the expected version in the UPDATE's WHERE clause and treats zero changed rows as a conflict.",
            "LTI AGS applies the same principle with strictly increasing score timestamps.",
          ],
          resources: [
            {
              title: "Optimistic concurrency control (Wikipedia)",
              url: "https://en.wikipedia.org/wiki/Optimistic_concurrency_control",
              note: "Background on version-checked writes",
            },
            {
              title: "1EdTech LTI Assignment and Grade Services 2.0",
              url: "https://www.imsglobal.org/spec/lti-ags/v2p0",
              note: "See the score service rules on timestamps",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A released mark contains a typo: 85 should be 58. The instructor wants to fix it quickly by moving it back to draft.",
            prompt: "What should the workflow require instead?",
            options: [
              "An amend transition with a reason, logged and notified",
              "Leave it, because released marks cannot change once learners see them",
              "Edit the value directly in the database, since it is only a typo",
              "Reopen it to draft, fix the typo and release it again straight away",
            ],
            answer: 0,
            feedback: [
              "Correct: post-release changes go through amend, which leaves a visible trail.",
              "Released marks can be corrected, through the amend path.",
              "Direct edits bypass the guards and the audit log.",
              "There is deliberately no released-to-draft transition, because it would allow silent changes.",
            ],
            explain: "Released marks change only through amend, with a reason, a notification and a log entry.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "This transition function lets markers release grades. Click the line with the bug.",
            code: `function applyTransition(record, action, actor, reason) {
  const rule = Object.hasOwn(TRANSITIONS, action) ? TRANSITIONS[action] : undefined;
  if (!rule) throw new Error("Unknown action");
  if (!rule.from.includes(record.state)) throw new Error("Bad state");
  if (rule.roles.includes(actor.id)) throw new Error("Role not allowed");
  return { ...record, state: rule.to, version: record.version + 1 };
}`,
            answerLine: 5,
            fix: "  if (!rule.roles.includes(actor.role)) throw new Error(\"Role not allowed\");",
            explain: "The guard checks actor.id instead of actor.role and is missing the negation, so it never rejects unauthorised roles.",
          },
          {
            type: "multi",
            prompt: "Which are properties of a well-designed grade audit log? Select all that apply.",
            options: [
              "Administrators can edit entries to fix typos",
              "Only changes made by administrators are logged",
              "Entries are never edited or deleted",
              "Each entry stores both the old and the new value",
            ],
            answers: [2, 3],
            feedback: [
              "Even administrators append corrections; editing an entry would destroy the evidence it holds.",
              "Every change, by anyone or any automated process, must be logged.",
              "Correct: append-only.",
              "Correct: each entry explains itself.",
            ],
            explain: "Append-only, self-describing entries make every change accountable; corrections are new entries, whoever makes them.",
          },
          {
            type: "fill",
            prompt: "When two markers save the same entry and the second save silently replaces the first, the first change is called a lost ____.",
            accept: ["update"],
            explain: "A lost update happens when a save based on stale data overwrites a newer change.",
          },
          {
            type: "single",
            prompt: "According to LTI Assignment and Grade Services, what must a platform do with an incoming score whose timestamp is older than the last one on record for that user and line item?",
            options: [
              "Delete the line item",
              "Not update the result with it",
              "Apply it, because the tool is the authority on its own scores",
              "Average the old and new scores",
            ],
            answer: 1,
            feedback: [
              "Nothing in the rule involves deleting line items.",
              "Correct: the platform must not update a result if the last timestamp on record is later than the incoming score.",
              "Applying out-of-date scores would allow lost updates.",
              "The specification does not average scores.",
            ],
            explain: "Strictly increasing timestamps play the same role as version numbers: stale writes must not win.",
          },
          {
            type: "order",
            prompt: "Put the steps of a successful optimistic save in order.",
            items: [
              "Read the entry and note its version",
              "Edit the mark in the interface",
              "Send UPDATE ... WHERE version = the version you read, incrementing the version",
              "Check that exactly one row changed",
              "Append an audit entry with old and new values",
            ],
            explain: "Read, edit, write with a version guard, confirm the write happened, and log it (ideally in the same transaction as the update).",
          },
        ],
      },
    },
    {
      id: "rubrics-and-moderation",
      title: "Rubrics, moderation and anonymous marking",
      summary: "Design and score analytic and holistic rubrics, reconcile first and second marks with discrepancy thresholds, and run anonymous marking as a bias-reduction workflow.",
      lessons: [
        {
          id: "analytic-and-holistic-rubrics",
          title: "Analytic and holistic rubrics",
          objectives: [
            "Distinguish analytic from holistic rubrics and choose between them",
            "Write rubric level descriptors that describe observable qualities",
            "Calculate a grade from rubric selections, including normalisation against the minimum level",
          ],
          body: `A rubric is a scoring guide: a set of **criteria** (what you are judging), **levels** (how well it was done) and **descriptors** (what each level looks like). Rubrics make marking more consistent between markers, make expectations visible to learners before they start, and make feedback faster to write and easier to act on.

## Analytic and holistic

An **analytic rubric** scores each criterion separately: Argument, Use of evidence, Structure, Referencing. The grade combines the criterion scores. A **holistic rubric** has one scale for the whole piece: "A first-class answer is... A 2:1 answer is...". The marker reads the work and chooses the single best-fitting description.

| | Analytic | Holistic |
|---|---|---|
| Feedback | Detailed: shows strengths and weaknesses per criterion | General: one judgement |
| Speed | Slower to mark | Faster to mark |
| Consistency | Usually easier to align between markers | Depends heavily on calibration |
| Best for | Formative work, skills that can be separated | Integrated performances where the parts interact, such as a creative portfolio |

Neither is better in general. Choose analytic when learners need to know *what* to improve, and holistic when breaking the work into parts would distort the judgement.

## Writing descriptors that work

A good descriptor describes something a marker can *observe* in the work. "Excellent use of evidence" is not a descriptor; it just repeats the level name. Compare:

- **Weak:** "Good evidence."
- **Better:** "Supports each main claim with at least one relevant, cited source, and explains how the source supports the claim."

The better version tells the learner what to do and gives two markers the same thing to look for.

## Turning selections into a grade

The simplest calculation adds the points of the chosen levels and divides by the maximum possible total. That works when every criterion's lowest level is worth 0. When the lowest level is worth more than 0, a choice appears. Moodle, for example, has a rubric option for this. By default it divides the points chosen by the maximum points, so the lowest levels still earn marks if they are worth more than 0. With the option turned off, it normalises against the minimum: the sum of (chosen − minimum) divided by the sum of (maximum − minimum). This lesson's code and exercise use the normalised method.

:::example Worked example: why normalisation matters
Two criteria, each with levels worth 1, 2, 3 and 4 points. A marker selects 2 and 3.

- **Raw sum:** (2 + 3) / (4 + 4) = 62.5%.
- **Normalised:** ((2 − 1) + (3 − 1)) / ((4 − 1) + (4 − 1)) = 3 / 6 = 50%.

With normalisation, selecting the lowest level on every criterion gives 0%, not 25%. That is often the intended meaning ("met none of the criteria"), but learners who add up their level points will get 62.5% and be confused. Whichever method you use, show it to learners in the rubric itself.

\`\`\`javascript
function rubricScore(rubric, selections, maxPoints) {
  let gained = 0;
  let range = 0;
  for (const criterion of rubric) {
    const chosen = selections[criterion.id];
    if (chosen === undefined) throw new Error("No level selected for " + criterion.id);
    if (!criterion.levels.includes(chosen)) throw new Error("Invalid level for " + criterion.id);
    const min = Math.min(...criterion.levels);
    const max = Math.max(...criterion.levels);
    gained += chosen - min;
    range += max - min;
  }
  return maxPoints * gained / range;
}
\`\`\`
:::

**Weighting criteria** is done through the level points themselves. If Argument should count twice as much as Style, give its levels twice the point range: Argument 0, 4, 8, 12 and Style 0, 2, 4, 6.

:::warning Common mistake
Letting a marker submit a rubric with a criterion left unselected, which the engine then treats as zero. An unselected criterion is an *incomplete* marking, not a judgement of zero. Reject the submission until every criterion has a level, as the function above does.
:::

## Real-world application

Publish the rubric with the assignment brief, not with the marks. Learners use it to plan and self-assess, which is where much of its value lies. Then link each released grade to the selected levels and their descriptors, so feedback says exactly which descriptor the work matched and what the next level up looks like.`,
          keyTerms: [
            {
              term: "Analytic rubric",
              definition: "A rubric that scores each criterion separately.",
            },
            {
              term: "Holistic rubric",
              definition: "A rubric with a single scale applied to the work as a whole.",
            },
            {
              term: "Descriptor",
              definition: "The text describing what performance at a given level looks like for a criterion.",
            },
            {
              term: "Normalised rubric score",
              definition: "A score computed relative to the lowest and highest possible totals, so the lowest selections give 0%.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Score an analytic rubric",
            prompt: `Write \`rubricScore(rubric, selections, maxPoints)\`. \`rubric\` is an array of \`{ id, levels }\`, where \`levels\` lists the points available. \`selections\` maps criterion ids to the chosen points.

- Throw an \`Error\` if any criterion has no selection, or the selection is not one of its levels.
- Return \`maxPoints × Σ(chosen − min) / Σ(max − min)\`, without rounding.`,
            starter: `function rubricScore(rubric, selections, maxPoints) {
  let total = 0;
  let possible = 0;
  for (const criterion of rubric) {
    total += selections[criterion.id] || 0;
    possible += Math.max(...criterion.levels);
  }
  return maxPoints * total / possible;
}`,
            solution: `function rubricScore(rubric, selections, maxPoints) {
  let gained = 0;
  let range = 0;
  for (const criterion of rubric) {
    const chosen = selections[criterion.id];
    if (chosen === undefined) throw new Error("No level selected for " + criterion.id);
    if (!criterion.levels.includes(chosen)) throw new Error("Invalid level for " + criterion.id);
    const min = Math.min(...criterion.levels);
    const max = Math.max(...criterion.levels);
    gained += chosen - min;
    range += max - min;
  }
  return maxPoints * gained / range;
}`,
            tests: [
              {
                name: "normalises against the minimum level",
                check: "Math.abs(rubricScore([{ id: \"argument\", levels: [1, 2, 3, 4] }, { id: \"evidence\", levels: [1, 2, 3, 4] }], { argument: 2, evidence: 3 }, 100) - 50) < 1e-9",
              },
              {
                name: "lowest levels everywhere give 0",
                check: "rubricScore([{ id: \"argument\", levels: [1, 2, 3, 4] }, { id: \"evidence\", levels: [1, 2, 3, 4] }], { argument: 1, evidence: 1 }, 100) === 0",
              },
              {
                name: "weighted criteria via level points",
                check: "Math.abs(rubricScore([{ id: \"argument\", levels: [0, 4, 8, 12] }, { id: \"evidence\", levels: [0, 2, 4, 6] }, { id: \"style\", levels: [0, 1, 2] }], { argument: 8, evidence: 6, style: 1 }, 40) - 30) < 1e-9",
              },
              {
                name: "a missing selection is rejected",
                check: "(() => { try { rubricScore([{ id: \"argument\", levels: [0, 1, 2] }, { id: \"style\", levels: [0, 1, 2] }], { argument: 2 }, 10); return false; } catch (e) { return true; } })()",
              },
              {
                name: "an invalid level is rejected",
                check: "(() => { try { rubricScore([{ id: \"argument\", levels: [0, 1, 2] }], { argument: 5 }, 10); return false; } catch (e) { return true; } })()",
              },
            ],
            hints: [
              "Use Math.min(...criterion.levels) and Math.max(...criterion.levels) for each criterion.",
              "Accumulate chosen - min and max - min separately.",
              "Check selections[criterion.id] === undefined before using it.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which descriptor is most useful for the 'Use of evidence' criterion at the top level?",
              options: [
                "Uses evidence more effectively than at the level below, with fewer gaps in support",
                "Uses at least eight sources, including three peer-reviewed articles",
                "Supports every main claim with a relevant, cited source and explains how",
                "Excellent use of evidence",
              ],
              answer: 2,
              feedback: [
                "Relative wording cannot be applied without already knowing the level below.",
                "Counting sources is not quality; many irrelevant sources would satisfy it.",
                "Correct: it describes observable features that a learner can aim for and a marker can check.",
                "This repeats the level name and gives nothing to look for.",
              ],
              explain: "Good descriptors describe observable qualities of the work.",
            },
            {
              type: "scenario",
              scenario: "A creative portfolio is judged on how well its pieces work together as a coherent body of work. Splitting the judgement into separate criteria produces scores that markers feel misrepresent the portfolio.",
              prompt: "Which rubric type fits best?",
              options: ["Analytic", "A checklist of required files", "No rubric at all", "Holistic"],
              answer: 3,
              feedback: [
                "Analytic rubrics suit separable criteria, which this case lacks.",
                "A checklist confirms completeness but not quality.",
                "Without a rubric, consistency between markers depends entirely on individual judgement.",
                "Correct: when the parts interact, a single overall judgement against calibrated descriptions can be more valid.",
              ],
              explain: "Choose holistic rubrics for integrated performances and analytic rubrics when learners need criterion-level feedback.",
            },
          ],
          takeaways: [
            "Analytic rubrics give criterion-level feedback; holistic rubrics give one calibrated judgement.",
            "Descriptors should describe observable qualities, not repeat the level name.",
            "Decide whether rubric totals are normalised against the minimum level, and show the method to learners.",
          ],
          resources: [
            {
              title: "Moodle Docs: Rubrics",
              url: "https://docs.moodle.org/en/Rubrics",
              note: "Rubric options and how rubric scores are calculated",
            },
            {
              title: "Rubric (academic) (Wikipedia)",
              url: "https://en.wikipedia.org/wiki/Rubric_(academic)",
              note: "General background on rubric types",
            },
          ],
        },
        {
          id: "calibration-and-second-marking",
          title: "Calibration, second marking and discrepancy thresholds",
          objectives: [
            "Explain the role of calibration, second marking and sampling in moderation",
            "Apply a discrepancy threshold to decide when two marks need a third opinion",
            "Implement a reconciliation rule that escalates marks straddling a key boundary",
          ],
          body: `Two careful, experienced markers can award different marks to the same essay. Moderation does not pretend that difference away. It measures it, keeps it within agreed limits and resolves the cases where it matters.

## Before marking: calibration

**Calibration** (sometimes called standardisation) happens before the main marking. Markers independently mark the same small set of sample scripts, compare their marks and discuss the differences against the rubric until they share an interpretation. Calibration is cheap compared with fixing inconsistent marks afterwards, and it improves the rubric too: a descriptor that markers read differently is usually ambiguous.

## During and after marking: second marking

Institutions use several patterns, set out in their assessment regulations:

- **Blind double marking.** A second marker marks without seeing the first mark. It gives the most independent check, at the highest cost.
- **Non-blind second marking.** The second marker sees the first mark and comments. It is cheaper but anchored to the first opinion.
- **Sampling.** A moderator reviews a sample across the mark range, including fails and borderline cases, and checks the whole set for consistency rather than changing individual marks.

## Discrepancy thresholds

When two marks exist, a policy decides what happens next. A typical rule has three parts:

1. If the marks differ by **no more than a threshold**, such as 8 percentage points, they are reconciled automatically, for example by averaging.
2. If they differ by **more than the threshold**, they go to discussion or a third marker.
3. If they fall **on opposite sides of a critical boundary**, such as the pass mark, they are escalated *even if the difference is small*, because the consequences are large.

Thresholds and resolution methods vary between institutions; the numbers here are illustrations, not standards. What matters is that the rule is written down and applied by the system the same way every time.

:::example Worked example: three pairs of marks
Policy: threshold 8, pass mark 40, agreed mark is the average rounded half up.

| First | Second | Difference | Outcome |
|---|---|---|---|
| 62 | 66 | 4 | Agreed at 64 |
| 62 | 71 | 9 | Escalate: difference exceeds threshold |
| 38 | 43 | 5 | Escalate: straddles the pass mark |

\`\`\`javascript
function reconcile(markA, markB, policy) {
  if (Math.abs(markA - markB) > policy.threshold) return { status: "escalate", reason: "difference" };
  const low = Math.min(markA, markB);
  const high = Math.max(markA, markB);
  if (low < policy.passMark && high >= policy.passMark) return { status: "escalate", reason: "boundary" };
  return { status: "agreed", mark: Math.floor((markA + markB + 1) / 2) };
}
\`\`\`

\`Math.floor((a + b + 1) / 2)\` is the average of two integers rounded half up, with no floating-point division error: 63 and 66 give 65.
:::

:::warning Common mistake
Averaging every pair automatically. Averaging hides disagreement: a 50 and a 70 average to 60, a mark neither marker gave and neither believes. Large discrepancies are information. They signal an ambiguous rubric, an unusual piece of work or a marker who needs support, and they deserve a human conversation.
:::

## What the gradebook must record

Second marking adds data: both marks, who gave each, whether the second was blind, the reconciliation outcome and the agreed mark, with timestamps. Store these as separate fields or linked records, not by overwriting the first mark. The audit trail from the previous module captures each change. Only the agreed mark moves forward to release.

## Real-world application

Moderation data is also a quality signal. If one marker's marks are consistently escalated, or one criterion produces most discrepancies, that tells the module team where to focus calibration next time. Report these patterns to the team in aggregate, as a development tool, not as a league table of markers.`,
          keyTerms: [
            {
              term: "Calibration",
              definition: "Markers independently marking shared samples and discussing differences before main marking begins.",
            },
            {
              term: "Blind double marking",
              definition: "Second marking without seeing the first mark.",
            },
            {
              term: "Discrepancy threshold",
              definition: "The largest difference between two marks that can be reconciled without escalation.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Reconcile first and second marks",
            prompt: `Write \`reconcile(markA, markB, policy)\` where \`policy\` is \`{ threshold, passMark }\` and marks are integers.

- If the marks differ by **more than** \`threshold\`, return \`{ status: "escalate", reason: "difference" }\`.
- Otherwise, if one mark is below \`passMark\` and the other is at or above it, return \`{ status: "escalate", reason: "boundary" }\`.
- Otherwise return \`{ status: "agreed", mark }\` where \`mark\` is the average rounded half up to a whole number.`,
            starter: `function reconcile(markA, markB, policy) {
  return { status: "agreed", mark: Math.round((markA + markB) / 2) };
}`,
            solution: `function reconcile(markA, markB, policy) {
  if (Math.abs(markA - markB) > policy.threshold) return { status: "escalate", reason: "difference" };
  const low = Math.min(markA, markB);
  const high = Math.max(markA, markB);
  if (low < policy.passMark && high >= policy.passMark) return { status: "escalate", reason: "boundary" };
  return { status: "agreed", mark: Math.floor((markA + markB + 1) / 2) };
}`,
            tests: [
              {
                name: "close marks are averaged",
                check: "(() => { const r = reconcile(62, 66, { threshold: 8, passMark: 40 }); return r.status === \"agreed\" && r.mark === 64; })()",
              },
              {
                name: "halves round up",
                check: "reconcile(63, 66, { threshold: 8, passMark: 40 }).mark === 65",
              },
              {
                name: "large differences escalate",
                check: "(() => { const r = reconcile(62, 71, { threshold: 8, passMark: 40 }); return r.status === \"escalate\" && r.reason === \"difference\"; })()",
              },
              {
                name: "a difference equal to the threshold is agreed",
                check: "reconcile(60, 68, { threshold: 8, passMark: 40 }).status === \"agreed\"",
              },
              {
                name: "marks straddling the pass mark escalate",
                check: "(() => { const r = reconcile(38, 43, { threshold: 8, passMark: 40 }); const s = reconcile(40, 39, { threshold: 8, passMark: 40 }); return r.reason === \"boundary\" && s.reason === \"boundary\" && reconcile(40, 42, { threshold: 8, passMark: 40 }).status === \"agreed\"; })()",
              },
            ],
            hints: [
              "Check the difference first with Math.abs(markA - markB) > policy.threshold.",
              "A pair straddles the pass mark when the lower is below it and the higher is at or above it.",
              "Math.floor((a + b + 1) / 2) rounds the average of two integers half up.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Policy: threshold 10, pass mark 50. First mark 47, second mark 52. What happens?",
              options: [
                "Escalate, because the marks straddle the pass mark",
                "Agreed at 47, because the first marker decides",
                "Agreed at 50, because the difference is within the threshold",
                "Escalate, because the difference exceeds the threshold",
              ],
              answer: 0,
              feedback: [
                "Correct: a small difference still matters when it decides pass or fail.",
                "The policy does not give the first marker priority.",
                "The boundary rule overrides automatic averaging here.",
                "The difference is 5, within the threshold of 10.",
              ],
              explain: "Pairs that straddle a critical boundary are escalated regardless of the size of the difference.",
            },
            {
              type: "multi",
              prompt: "Which statements about calibration are accurate? Select all that apply.",
              options: [
                "It can reveal ambiguous rubric descriptors",
                "It replaces the need for any moderation afterwards",
                "Each marker calibrates alone against the published rubric",
                "Markers independently mark the same samples, then discuss differences",
              ],
              answers: [0, 3],
              feedback: [
                "Correct: descriptors that markers read differently show up quickly.",
                "Calibration reduces inconsistency but does not remove the need for checks afterwards.",
                "Calibration needs markers to compare judgements on the same samples; working alone cannot reveal differences.",
                "Correct: independent marking first, then discussion.",
              ],
              explain: "Calibration aligns markers early by comparing judgements on shared samples; moderation still checks the outcome.",
            },
          ],
          takeaways: [
            "Calibrate before marking; moderate during and after with second marking or sampling.",
            "Escalate pairs that differ by more than the threshold or straddle a critical boundary.",
            "Store both marks, who gave them and how they were reconciled; never overwrite the first mark.",
          ],
        },
        {
          id: "anonymous-marking",
          title: "Anonymous marking as a bias-reduction workflow",
          objectives: [
            "Explain why anonymous marking is used and what it can and cannot protect against",
            "Design an anonymous marking workflow with candidate numbers and a controlled reveal",
            "Identify data that would break anonymity if shown to markers",
          ],
          body: `Markers are human. Knowing whose work they are reading can influence judgement, through expectations formed by earlier work, familiarity, or assumptions linked to a name. **Anonymous marking** (also called blind marking) removes learner identity from the marking stage so that the mark reflects the work, not the person. It is a workflow, not a checkbox: anonymity has to be designed into every screen, file and export that markers touch.

## The workflow

1. **Assign candidate numbers.** Each learner on the item receives a pseudonymous identifier, such as \`candidate-7004\`. The mapping from learner to candidate is stored separately, and only a small group of administrators can read it.
2. **Strip identity from submissions.** Remove names from file names and metadata, and remind learners not to write their name in the work.
3. **Mark and moderate by candidate number.** Marks, rubric selections, second marks and feedback all attach to the candidate number.
4. **Apply individual adjustments automatically.** Late penalties and approved adjustments are applied by the system using the hidden mapping, so markers never need to see them.
5. **Reveal identities after marks are finalised.** A named role performs the reveal, which is a logged transition, after moderation and before release.

:::example Worked example: assigning candidate numbers reproducibly
\`\`\`javascript
// Small seeded generator so this example is reproducible.
function mulberry32(seed) {
  return function () {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function assignCandidateNumbers(learnerIds, seed) {
  const rand = mulberry32(seed);
  const numbers = learnerIds.map((_, i) => 7001 + i);
  for (let i = numbers.length - 1; i > 0; i--) {   // Fisher-Yates shuffle
    const j = Math.floor(rand() * (i + 1));
    [numbers[i], numbers[j]] = [numbers[j], numbers[i]];
  }
  const map = {};
  learnerIds.forEach((id, i) => { map[id] = "candidate-" + numbers[i]; });
  return map;
}
\`\`\`

Shuffling matters. If candidate numbers followed the class list, \`candidate-7001\` would always be the first learner alphabetically, and a marker could reverse the mapping. A seeded generator makes the example reproducible; in production use an unpredictable source such as the Web Crypto API's \`crypto.getRandomValues\`, and protect the stored mapping with need-to-know access.
:::

## What breaks anonymity

Anonymity fails through side channels more often than through the main screen:

- **Names in files**, such as \`Amara_Okafor_essay.docx\`, or in document properties.
- **Visible adjustments.** A marker who sees "extension: 14 days (health)" may recognise the learner, and has learned private information they do not need.
- **Previous marks** for the same candidate, which invite anchoring on past performance.
- **Small groups**, where a marker can guess identities from topic choice or style. Anonymity is weaker here, and the policy should say so honestly.
- **Exports and notifications** that include names, such as an email to the marker saying "Amara has submitted".

## Where anonymity does not fit

Some assessments cannot be anonymous: live presentations, practical observations, vivas, or work where ongoing dialogue between tutor and learner *is* the feedback. Policies usually list these exceptions explicitly. For anonymous items, decide in advance how a marker raises a concern that needs identity, such as suspected plagiarism: it goes to the administrator who holds the mapping, not back to the marker with a name attached.

:::warning Common mistake
Revealing identities before moderation is complete "to save time". Moderators then see names too, and the bias protection is lost precisely at the stage that checks fairness. Make the reveal a guarded transition that requires moderation to be complete.
:::

## Real-world application

Anonymous marking reduces one source of bias. It does not fix ambiguous rubrics, inconsistent markers or assessment designs that disadvantage some learners. Treat it as one layer alongside calibration, clear descriptors and moderation, and monitor outcomes in aggregate to check whether the layers are working.`,
          keyTerms: [
            {
              term: "Anonymous marking",
              definition: "Marking with learner identities hidden from markers until marks are finalised.",
            },
            {
              term: "Candidate number",
              definition: "A pseudonymous identifier used in place of a learner's identity during marking.",
            },
            {
              term: "Side channel",
              definition: "An indirect route by which hidden information leaks, such as a name in a file name.",
            },
          ],
          exercise: {
            type: "classify",
            title: "What can a marker see during anonymous marking?",
            prompt: "Sort each piece of information by whether a marker should see it while marks are anonymous.",
            categories: ["Visible to markers", "Hidden until reveal"],
            items: [
              {
                text: "The candidate number, such as candidate-7004",
                category: "Visible to markers",
              },
              {
                text: "The submitted work, with names removed from the file and its metadata",
                category: "Visible to markers",
              },
              {
                text: "The rubric and its level descriptors",
                category: "Visible to markers",
              },
              {
                text: "The learner's name and email address",
                category: "Hidden until reveal",
              },
              {
                text: "Details of an approved extension and its reason",
                category: "Hidden until reveal",
              },
              {
                text: "The same learner's marks on earlier assignments",
                category: "Hidden until reveal",
              },
              {
                text: "The learner's profile photo",
                category: "Hidden until reveal",
              },
              {
                text: "The mapping between learner ids and candidate numbers",
                category: "Hidden until reveal",
              },
            ],
            explain: "Markers need the work, the rubric and a stable pseudonym. Identity, personal circumstances and past performance are hidden, and adjustments are applied by the system rather than by the marker.",
          },
          check: [
            {
              type: "scenario",
              scenario: "Candidate numbers are assigned in class-list order: the first learner alphabetically is candidate-7001, the second candidate-7002, and so on.",
              prompt: "What is the problem?",
              options: [
                "There is no problem as long as names are hidden from markers",
                "Anyone with the class list can reverse the mapping",
                "Sequential numbers slow the database down when scripts are sorted",
                "Candidate numbers must start at 1 for the SIS to accept them",
              ],
              answer: 1,
              feedback: [
                "Hiding names is pointless if the number reveals them.",
                "Correct: a predictable mapping is not anonymous. Shuffle with an unpredictable source.",
                "Performance is not the issue.",
                "The starting number is irrelevant to anonymity.",
              ],
              explain: "Candidate numbers must not be derivable from information markers can obtain.",
            },
            {
              type: "single",
              prompt: "When should identities be revealed in an anonymous marking workflow?",
              options: [
                "As soon as each first mark is entered, so records stay complete",
                "Not until learners have been told their marks, so no marker can be biased",
                "After marking and moderation, as a logged step by a named role",
                "Before second marking, so the second marker can see the first marker's context",
              ],
              answer: 2,
              feedback: [
                "Revealing early exposes second marking and moderation to bias.",
                "Marks must be attached to learners before release; anonymity protects marking, not release.",
                "Correct: the reveal comes after the stages anonymity protects.",
                "Second marking benefits most from anonymity.",
              ],
              explain: "Reveal is a guarded, logged step after moderation and before release.",
            },
          ],
          takeaways: [
            "Anonymous marking is a workflow: candidate numbers, stripped submissions, automatic adjustments and a guarded reveal.",
            "Side channels such as file names, visible extensions and previous marks break anonymity.",
            "Anonymity reduces one source of bias; combine it with calibration, clear rubrics and moderation.",
          ],
          resources: [
            {
              title: "MDN: Crypto.getRandomValues()",
              url: "https://developer.mozilla.org/en-US/docs/Web/API/Crypto/getRandomValues",
              note: "Unpredictable random values for assigning candidate numbers",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "A rubric has two criteria with levels worth 1 to 4. A marker selects 3 and 4. Using normalisation against the minimum level, what percentage is that?",
            options: ["87.5%", "75.0%", "100%", "83.3%"],
            answer: 3,
            feedback: [
              "That is the raw sum, 7 / 8, without normalisation.",
              "That does not follow from either method.",
              "Only the highest level on both criteria would give 100%.",
              "Correct: ((3 − 1) + (4 − 1)) / ((4 − 1) + (4 − 1)) = 5 / 6.",
            ],
            explain: "Normalisation subtracts each criterion's minimum from both the selection and the maximum.",
          },
          {
            type: "scenario",
            scenario: "Policy: threshold 6, pass mark 40. First mark 55, second mark 63.",
            prompt: "What should the system do?",
            options: [
              "Escalate for discussion or third marking",
              "Agree at 59, the average of the two marks",
              "Agree at 55, since the first marker decides",
              "Agree at 63",
            ],
            answer: 0,
            feedback: [
              "Correct: the difference of 8 exceeds the threshold of 6.",
              "Averaging is only automatic within the threshold.",
              "The policy does not favour the first mark.",
              "The policy does not favour the higher mark.",
            ],
            explain: "Differences above the threshold always go to a human resolution step.",
          },
          {
            type: "multi",
            prompt: "Which of these leak identity during anonymous marking? Select all that apply.",
            options: [
              "A marker notification saying 'Amara has submitted'",
              "A shuffled candidate number",
              "A submission file named with the learner's full name",
              "An extension reason visible on the marking screen",
              "A rubric score shown next to the candidate number",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Correct: notifications must use candidate numbers too.",
              "A shuffled pseudonym is the intended identifier.",
              "Correct: file names are a common side channel.",
              "Correct: it reveals personal circumstances and can identify the learner.",
              "A score attached to a candidate number reveals nothing about who the learner is.",
            ],
            explain: "Anonymity must hold across files, notifications and every screen markers use.",
          },
          {
            type: "fill",
            prompt: "Before main marking, markers independently mark the same sample scripts and discuss differences. This process is called ____.",
            accept: ["calibration", "standardisation", "standardization"],
            explain: "Calibration aligns markers' interpretations of the rubric before marking starts.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "This reconciliation rule should escalate pairs that straddle the pass mark. Click the line with the bug.",
            code: `function reconcile(a, b, policy) {
  if (Math.abs(a - b) > policy.threshold) return { status: "escalate" };
  const low = Math.min(a, b);
  const high = Math.max(a, b);
  if (low <= policy.passMark && high > policy.passMark) return { status: "escalate" };
  return { status: "agreed", mark: Math.floor((a + b + 1) / 2) };
}`,
            answerLine: 5,
            fix: "  if (low < policy.passMark && high >= policy.passMark) return { status: \"escalate\" };",
            explain: "A mark equal to the pass mark is a pass, so the straddle test is low < passMark and high >= passMark. The buggy version treats 40 as failing and misses a 39 and 40 pair.",
          },
          {
            type: "short",
            prompt: "Explain when you would choose a holistic rubric over an analytic one, and what you would do to keep holistic marking consistent.",
            modelAnswer: "Choose a holistic rubric when the qualities being judged interact so strongly that scoring them separately would misrepresent the work, such as a portfolio judged as a coherent whole. Because a single judgement depends heavily on interpretation, keep it consistent through calibration on shared samples, clear level descriptions with exemplars, and moderation by sampling or second marking.",
            keyPoints: [
              "Holistic suits integrated performances where parts interact",
              "Analytic gives criterion-level feedback",
              "Calibration on shared samples",
              "Moderation or second marking checks consistency",
            ],
          },
        ],
      },
    },
    {
      id: "feedback-and-integrations",
      title: "Feedback, release and integrations",
      summary: "Release timely, actionable feedback in an accessible form, receive scores from external tools through LTI Assignment and Grade Services, and export validated grades to a student information system.",
      lessons: [
        {
          id: "feedback-release-and-presentation",
          title: "Timely feedback, release scheduling and accessible presentation",
          objectives: [
            "Describe what makes feedback timely and actionable, and how the gradebook supports it",
            "Design release scheduling so every learner receives results at the same, predictable time",
            "Build a grade table that conveys status in text and structure, not colour alone",
          ],
          body: `A mark tells a learner where they are. Feedback tells them where to go next. The gradebook cannot write good feedback, but it decides whether feedback arrives in time to be used, whether learners can find it, and whether everyone can perceive it.

## Timely and actionable

Feedback is **timely** when it arrives before the learner's next similar task, so they can use it. Feedback on Essay 1 that arrives after Essay 2 is due is a post-mortem, not guidance. The gradebook supports timeliness by making turnaround visible: due dates for marking, dashboards showing what is still unmarked, and reminders to markers rather than to learners.

Feedback is **actionable** when it names a specific next step. "Good work" is pleasant but gives no direction. "Your argument is clear; to reach the next level, support each claim with a cited source, as described in the Evidence row of the rubric" tells the learner exactly what to do. Linking comments to rubric descriptors, as you did in the previous module, makes this easier for markers.

## Release scheduling

Releasing marks one at a time, as each is finished, creates problems: learners compare notes on who has heard, marks may change after moderation, and some learners receive results late at night with no support available. Most courses instead **release an item to everyone at once**, at a scheduled time, after moderation.

\`\`\`javascript
function visibleToLearner(entry, item, now) {
  if (entry.state !== "released" && entry.state !== "amended") return false;
  return Date.parse(now) >= Date.parse(item.releaseAt);
}

visibleToLearner({ state: "released" }, { releaseAt: "2026-11-09T09:00:00Z" }, "2026-11-09T08:59:59Z"); // false
visibleToLearner({ state: "released" }, { releaseAt: "2026-11-09T09:00:00Z" }, "2026-11-09T09:00:00Z"); // true
\`\`\`

Visibility depends on the workflow state *and* the release time, checked on the server, with \`now\` passed in so it can be tested. Choose release times when support is available, and consider releasing feedback slightly before the mark, so learners read the comments instead of skipping straight to the number.

## Accessible presentation

Many gradebooks show status with colour alone: red for missing, amber for late, green for graded. A learner who cannot distinguish those colours, or who uses a screen reader, gets no status at all. WCAG 2.2 Success Criterion 1.4.1, *Use of Color*, requires that colour is not the only visual means of conveying information. Write the status as text, and use colour only as reinforcement.

Grade tables also need real table structure so assistive technology can announce headers with each cell:

\`\`\`html
<table>
  <caption>Your grades for CS101, autumn 2026</caption>
  <thead>
    <tr><th scope="col">Item</th><th scope="col">Status</th><th scope="col">Score</th><th scope="col">Feedback</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Lab 4</th><td>Missing (counts as 0)</td><td>0 / 20</td><td>Not submitted</td></tr>
    <tr><th scope="row">Lab 5</th><td>Excused</td><td>Not counted</td><td>Approved absence</td></tr>
    <tr><th scope="row">Essay 1</th><td>Graded</td><td>58 / 100</td><td><a href="#essay-1-feedback">Read feedback for Essay 1</a></td></tr>
  </tbody>
</table>
\`\`\`

The \`caption\` names the table. \`th\` with \`scope="col"\` marks column headers, and \`th\` with \`scope="row"\` marks each row's item name, so a screen reader can announce "Lab 4, Status, Missing (counts as 0)". The feedback link text says where it goes, rather than "click here".

:::example Worked example: one learner's view, redesigned
Before: a row of coloured circles, a percentage, and an icon that opens feedback in a pop-up. After: a captioned table with a text status in every row, scores shown as "earned / possible", excused items labelled "Not counted" rather than left blank, a line above the table reading "Current grade 61%, based on work marked so far (2 items still being marked)", and descriptive feedback links. Nothing about the calculation changed. The learner can now understand and act on it, whatever device or assistive technology they use.
:::

:::warning Common mistake
Showing an excused item as a blank cell. Sighted learners guess, screen-reader users hear nothing, and both assume something is wrong. Every status deserves words: "Excused: not counted".
:::

## Real-world application

Test the learner view with a screen reader and with colour removed (most operating systems have a greyscale display filter) before each term. Both take minutes, and they catch the most common failures. The [Digital Classroom Accessibility](#/course/digital-classroom-accessibility) course covers accessible design in depth.`,
          keyTerms: [
            {
              term: "Actionable feedback",
              definition: "Feedback that names a specific next step the learner can take.",
            },
            {
              term: "Scheduled release",
              definition: "Making an item's results visible to all learners at one planned time, usually after moderation.",
            },
            {
              term: "Use of Color (WCAG 1.4.1)",
              definition: "The requirement that colour is not the only visual means of conveying information.",
            },
          ],
          exercise: {
            type: "code",
            language: "html",
            title: "Build an accessible grade table",
            prompt: `Rewrite the colour-coded grid as an accessible table for synthetic learner Amara. It must have:

- a \`caption\` describing the table;
- a header row with at least four column headers using \`th scope="col"\` (Item, Status, Score, Feedback);
- at least three rows whose first cell is a \`th scope="row"\` with the item name;
- statuses written as text in \`td\` cells, including one row whose status is **Missing** and one whose status is **Excused**.`,
            starter: `<div class="grades">
  <div class="row"><span>Lab 4</span><span class="dot red"></span><span>0</span></div>
  <div class="row"><span>Lab 5</span><span class="dot grey"></span><span></span></div>
  <div class="row"><span>Essay 1</span><span class="dot green"></span><span>58</span></div>
</div>`,
            solution: `<table>
  <caption>Amara's grades for CS101, autumn 2026</caption>
  <thead>
    <tr>
      <th scope="col">Item</th>
      <th scope="col">Status</th>
      <th scope="col">Score</th>
      <th scope="col">Feedback</th>
    </tr>
  </thead>
  <tbody>
    <tr><th scope="row">Lab 4</th><td>Missing (counts as 0)</td><td>0 / 20</td><td>Not submitted</td></tr>
    <tr><th scope="row">Lab 5</th><td>Excused</td><td>Not counted</td><td>Approved absence</td></tr>
    <tr><th scope="row">Essay 1</th><td>Graded</td><td>58 / 100</td><td><a href="#essay-1-feedback">Read feedback for Essay 1</a></td></tr>
  </tbody>
</table>`,
            checks: [
              {
                description: "The table has a caption",
                selector: "table caption",
              },
              {
                description: "At least four column headers use scope=\"col\"",
                selector: "th[scope=\"col\"]",
                min: 4,
              },
              {
                description: "At least three row headers use scope=\"row\"",
                selector: "tbody th[scope=\"row\"]",
                min: 3,
              },
              {
                description: "A status cell says Missing in text",
                selector: "td",
                text: "Missing",
              },
              {
                description: "A status cell says Excused in text",
                selector: "td",
                text: "Excused",
              },
            ],
            hints: [
              "Start with <table>, then <caption> as its first child.",
              "Put the column headers in <thead> as <th scope=\"col\"> elements.",
              "In each body row, make the item name a <th scope=\"row\"> and write the status as words in a <td>.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A gradebook shows each item's status only as a coloured dot: red for missing, amber for late, green for graded.",
              prompt: "Which change best addresses WCAG 2.2 Use of Color?",
              options: [
                "Add a colour legend at the bottom of the page",
                "Add the status as text in each row, keeping colour as reinforcement",
                "Remove the dots and show only the score",
                "Use brighter, more saturated colours",
              ],
              answer: 1,
              feedback: [
                "A legend still requires matching colours, which some users cannot do.",
                "Correct: colour is then no longer the only means of conveying status.",
                "This removes the status information entirely, including the difference between missing and excused.",
                "Brighter colours still rely on colour perception alone.",
              ],
              explain: "Information conveyed by colour must also be available another way, such as text.",
            },
            {
              type: "single",
              prompt: "Why do many courses release an item's marks to all learners at one scheduled time?",
              options: [
                "It lets the gradebook recalculate every total overnight before learners look",
                "It is required by LTI so that tools can sync scores",
                "Marks can be moderated first and everyone hears at once",
                "It hides the marks from instructors until the release time",
              ],
              answer: 2,
              feedback: [
                "Totals can be recalculated at any time; scheduled release is a decision about people, not computation.",
                "LTI does not set release policy.",
                "Correct: scheduled release supports fairness, moderation and learner wellbeing, and support can be ready.",
                "Instructors see marks throughout; release controls learner visibility.",
              ],
              explain: "Scheduled release decouples finishing marking from publishing results.",
            },
          ],
          takeaways: [
            "Feedback is useful when it is timely (before the next similar task) and actionable (a specific next step).",
            "Release items to everyone at a scheduled time after moderation, enforced on the server.",
            "Show status in words and use real table structure; never rely on colour alone.",
          ],
          resources: [
            {
              title: "WCAG 2.2 Understanding: Use of Color",
              url: "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html",
              note: "Success Criterion 1.4.1 explained",
            },
            {
              title: "W3C WAI Tables Tutorial",
              url: "https://www.w3.org/WAI/tutorials/tables/",
              note: "Captions, header cells and scope",
            },
          ],
        },
        {
          id: "lti-grade-passback",
          title: "Grade passback with LTI Assignment and Grade Services",
          objectives: [
            "Describe the roles of the line item, score and result services in LTI Assignment and Grade Services",
            "Read a score message and explain its progress fields and timestamp",
            "Implement platform-side handling of incoming scores that ignores out-of-date updates",
          ],
          body: `Many graded activities happen outside the learning platform: a coding sandbox, a simulation, a publisher's quiz engine. Those **tools** need to put scores into the **platform's** gradebook. Copying numbers by hand is slow and error-prone. 1EdTech's **LTI Assignment and Grade Services** (AGS), part of LTI Advantage, standardises this passback. This lesson is an orientation from the gradebook's point of view; the [Learning Content Interoperability](#/course/learning-content-interoperability) course covers LTI launches, security and the other services in depth.

## Three services

AGS 2.0 defines three services, each authorised by its own OAuth 2.0 scope:

| Service | What it does | Scope |
|---|---|---|
| **Line item** | Lets the tool read and manage gradebook columns ("line items") | \`https://purl.imsglobal.org/spec/lti-ags/scope/lineitem\` (or \`lineitem.readonly\`) |
| **Score** | Lets the tool post a learner's score to a line item (write-only) | \`https://purl.imsglobal.org/spec/lti-ags/scope/score\` |
| **Result** | Lets the tool read the current results from the platform (read-only) | \`https://purl.imsglobal.org/spec/lti-ags/scope/result.readonly\` |

A **line item** is AGS's name for a gradebook column. It has fields such as \`label\`, \`scoreMaximum\`, \`resourceId\` and \`tag\`, and the platform assigns its \`id\`, which is the line item's URL. When a learner launches the tool, the launch message can include the claim \`https://purl.imsglobal.org/spec/lti-ags/claim/endpoint\`, carrying the granted scopes, the \`lineitems\` container URL and, when the link maps to exactly one column, a \`lineitem\` URL.

## Posting a score

The tool posts to the line item URL with \`/scores\` appended, using the media type \`application/vnd.ims.lis.v1.score+json\` and an OAuth 2.0 bearer token:

\`\`\`text
POST https://lms.example.edu/api/lti/courses/cs101/lineitems/42/scores
Content-Type: application/vnd.ims.lis.v1.score+json
Authorization: Bearer <access token>
\`\`\`

\`\`\`json
{
  "userId": "lti-user-9f3a",
  "scoreGiven": 83,
  "scoreMaximum": 100,
  "comment": "All test cases passed except edge case 4.",
  "timestamp": "2026-11-03T10:15:00.250Z",
  "activityProgress": "Completed",
  "gradingProgress": "FullyGraded"
}
\`\`\`

The \`userId\` is the LTI user identifier from the launch, not a name or email, which keeps personal data out of the message. Two fields describe progress rather than the score:

- \`activityProgress\` is the learner's status in the activity: \`Initialized\`, \`Started\`, \`InProgress\`, \`Submitted\` or \`Completed\`.
- \`gradingProgress\` is the status of grading: \`FullyGraded\`, \`Pending\`, \`PendingManual\`, \`Failed\` or \`NotReady\`.

These map neatly onto the statuses you designed earlier. A sensible gradebook design treats only \`FullyGraded\` scores as final marks, and records \`PendingManual\` as "submitted, awaiting a human marker", which is the \`ungraded\` status, not a zero.

## Timestamps protect against stale scores

Every score carries a \`timestamp\` with sub-second precision and a time zone. The specification requires timestamps to be strictly increasing for a given line item and user, and the platform must not update a result if the last timestamp on record is later than the incoming score. Network retries and queues can deliver messages out of order. The timestamp rule makes sure an old score arriving late cannot overwrite a newer one, which is the optimistic concurrency principle from the integrity lessons applied across systems.

:::example Worked example: two scores arrive out of order
A coding tool sends a provisional score of 6 at 10:15:00.000 and, after re-running the tests, a corrected 9 at 10:20:00.000. A retry delays the first message. The platform receives the 9 first and stores it with timestamp 10:20. When the 6 arrives, its timestamp (10:15) is earlier than the one on record, so the platform leaves the result at 9 and logs the ignored message. Without the timestamp check, the learner's grade would silently drop to 6.
:::

:::warning Common mistake
Letting tool scores overwrite instructor overrides. If an instructor adjusts a mark by hand and the tool later re-posts its own score, which wins? AGS does not decide your gradebook's precedence rules for you. Decide them explicitly (for example, "manual overrides are kept and the tool score is stored alongside"), and record both in the audit trail.
:::

## Real-world application

When you evaluate a tool for your platform, ask three questions. Does it use AGS, or a proprietary passback? Does it send \`gradingProgress\` honestly, so pending manual marking is not shown as zero? And how does it behave when the platform rejects or ignores a score? The answers decide how much manual reconciliation your staff will face at the end of term.`,
          keyTerms: [
            {
              term: "Line item",
              definition: "In LTI AGS, a gradebook column that a tool can read or manage.",
            },
            {
              term: "Score service",
              definition: "The AGS service a tool uses to post a learner's score to a line item.",
            },
            {
              term: "gradingProgress",
              definition: "The AGS score field stating whether grading is complete, pending, pending manual marking, failed or not ready.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Receive a score on the platform side",
            prompt: `Write \`receiveScore(current, score)\`, where \`current\` is the stored entry (or \`null\`) and \`score\` is an incoming AGS-style score.

- Throw an \`Error\` if \`userId\` or \`timestamp\` is missing, if \`activityProgress\` or \`gradingProgress\` is not an allowed value, or if \`scoreGiven\` is present and not \`null\` without a \`scoreMaximum\` greater than 0.
- If \`current\` exists and its timestamp is the same as or later than the incoming one, return \`{ applied: false, entry: current }\`.
- Otherwise return \`{ applied: true, entry }\`, where \`entry\` has \`userId\`, \`timestamp\`, and either \`status: "graded"\` with the score values (when \`gradingProgress\` is \`FullyGraded\` and \`scoreGiven\` is present and not \`null\`) or \`status: "ungraded"\` with \`scoreGiven\` and \`scoreMaximum\` set to \`null\`.`,
            starter: `const ACTIVITY = ["Initialized", "Started", "InProgress", "Submitted", "Completed"];
const GRADING = ["FullyGraded", "Pending", "PendingManual", "Failed", "NotReady"];

function receiveScore(current, score) {
  // Accepts everything and always overwrites. Add validation and the timestamp rule.
  const entry = {
    userId: score.userId,
    scoreGiven: score.scoreGiven,
    scoreMaximum: score.scoreMaximum,
    status: "graded",
    timestamp: score.timestamp,
  };
  return { applied: true, entry };
}`,
            solution: `const ACTIVITY = ["Initialized", "Started", "InProgress", "Submitted", "Completed"];
const GRADING = ["FullyGraded", "Pending", "PendingManual", "Failed", "NotReady"];

function receiveScore(current, score) {
  if (!score.userId) throw new Error("userId is required");
  if (!score.timestamp) throw new Error("timestamp is required");
  if (!ACTIVITY.includes(score.activityProgress)) throw new Error("Invalid activityProgress");
  if (!GRADING.includes(score.gradingProgress)) throw new Error("Invalid gradingProgress");
  if (score.scoreGiven != null && !(score.scoreMaximum > 0)) throw new Error("scoreMaximum is required with scoreGiven");
  if (current && Date.parse(current.timestamp) >= Date.parse(score.timestamp)) {
    return { applied: false, entry: current };
  }
  const graded = score.gradingProgress === "FullyGraded" && score.scoreGiven != null;
  const entry = {
    userId: score.userId,
    scoreGiven: graded ? score.scoreGiven : null,
    scoreMaximum: graded ? score.scoreMaximum : null,
    status: graded ? "graded" : "ungraded",
    timestamp: score.timestamp,
  };
  return { applied: true, entry };
}`,
            tests: [
              {
                name: "a fully graded score is applied",
                check: "(() => { const r = receiveScore(null, { userId: \"lti-user-9f3a\", scoreGiven: 8, scoreMaximum: 10, activityProgress: \"Completed\", gradingProgress: \"FullyGraded\", timestamp: \"2026-11-03T10:15:00.250Z\" }); return r.applied && r.entry.status === \"graded\" && r.entry.scoreGiven === 8; })()",
              },
              {
                name: "a score awaiting manual marking is stored as ungraded",
                check: "(() => { const r = receiveScore(null, { userId: \"lti-user-9f3a\", activityProgress: \"Submitted\", gradingProgress: \"PendingManual\", timestamp: \"2026-11-03T10:15:00.250Z\" }); return r.applied && r.entry.status === \"ungraded\" && r.entry.scoreGiven === null; })()",
              },
              {
                name: "a null scoreGiven means there is no score",
                check: "(() => { const r = receiveScore(null, { userId: \"u\", scoreGiven: null, activityProgress: \"Completed\", gradingProgress: \"FullyGraded\", timestamp: \"2026-11-03T10:15:00.000Z\" }); return r.applied && r.entry.status === \"ungraded\" && r.entry.scoreGiven === null; })()",
              },
              {
                name: "an older timestamp does not overwrite a newer result",
                check: "(() => { const current = { userId: \"u\", scoreGiven: 9, scoreMaximum: 10, status: \"graded\", timestamp: \"2026-11-03T10:20:00.000Z\" }; const r = receiveScore(current, { userId: \"u\", scoreGiven: 6, scoreMaximum: 10, activityProgress: \"Completed\", gradingProgress: \"FullyGraded\", timestamp: \"2026-11-03T10:15:00.000Z\" }); return r.applied === false && r.entry.scoreGiven === 9; })()",
              },
              {
                name: "invalid progress values are rejected",
                check: "(() => { try { receiveScore(null, { userId: \"u\", activityProgress: \"Done\", gradingProgress: \"FullyGraded\", timestamp: \"2026-11-03T10:15:00.000Z\" }); return false; } catch (e) { return true; } })()",
              },
              {
                name: "scoreGiven without scoreMaximum is rejected",
                check: "(() => { try { receiveScore(null, { userId: \"u\", scoreGiven: 5, activityProgress: \"Completed\", gradingProgress: \"FullyGraded\", timestamp: \"2026-11-03T10:15:00.000Z\" }); return false; } catch (e) { return true; } })()",
              },
            ],
            hints: [
              "Validate first: each failed check throws before anything is stored.",
              "Compare Date.parse(current.timestamp) >= Date.parse(score.timestamp) to detect stale or duplicate scores.",
              "Only FullyGraded with a scoreGiven that is not null becomes status graded; score.scoreGiven != null covers both null and undefined.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A tool posts a score with gradingProgress 'PendingManual' and no scoreGiven. How should the gradebook record it?",
              options: [
                "Reject the message, because a score must include scoreGiven",
                "As excused",
                "As a zero until the marker updates it with the real score",
                "As submitted and awaiting a human marker, not as zero",
              ],
              answer: 3,
              feedback: [
                "A score without scoreGiven is meaningful: it reports progress.",
                "Excused means removed from the calculation permanently, which is not what is happening.",
                "Recording zero would show a failing mark for work that has not been marked.",
                "Correct: PendingManual means grading is not finished, so the entry is pending.",
              ],
              explain: "Map AGS progress fields onto gradebook statuses so pending work is never shown as zero.",
            },
            {
              type: "fill",
              prompt: "In LTI AGS, a tool posts scores to the line item URL with the path ____ appended.",
              accept: ["/scores", "scores"],
              explain: "The score service endpoint is the line item resource URL with /scores appended.",
            },
          ],
          takeaways: [
            "AGS has three services: line items (gradebook columns), scores (tool writes) and results (tool reads).",
            "Map activityProgress and gradingProgress onto your statuses; PendingManual is ungraded, not zero.",
            "Never let a score with an older timestamp overwrite a newer result, and decide how tool scores interact with manual overrides.",
          ],
          resources: [
            {
              title: "1EdTech LTI Assignment and Grade Services 2.0",
              url: "https://www.imsglobal.org/spec/lti-ags/v2p0",
              note: "The specification, including the score and result services",
            },
            {
              title: "1EdTech LTI overview",
              url: "https://www.1edtech.org/standards/lti",
              note: "How AGS fits into LTI Advantage",
            },
          ],
        },
        {
          id: "sis-csv-export",
          title: "Exporting grades to a student information system",
          objectives: [
            "List the checks a grade export should pass before it leaves the gradebook",
            "Produce CSV that follows RFC 4180 quoting rules",
            "Defend exported files against spreadsheet formula injection",
          ],
          body: `At the end of a course, final grades leave the gradebook for the **student information system** (SIS), the institution's system of record for transcripts. Many SIS integrations still run on files, often CSV, uploaded by the registry or picked up by a scheduled job. An export is the last point at which the gradebook can catch errors before they become official.

## Validate before you export

An export should refuse to run, or run only with a clear exceptions report, unless these hold:

1. **Every grade is final.** Only entries in a final, released state are exported. Draft or ungraded entries are listed as exceptions.
2. **Every enrolled learner is present.** Compare the export against the SIS enrolment list: no missing learners, no extra ones, no duplicates.
3. **Every grade is on the scale.** The SIS accepts a fixed set of values, such as A to F and I for incomplete. "B+" or "89.5" will be rejected or, worse, misread.
4. **Every identifier matches the SIS format.** The gradebook's internal \`learner-0042\` is not the SIS id. Map it explicitly, and validate the format.
5. **Only necessary data is included.** The SIS needs the id, course and final grade, perhaps a note. It does not need comments, rubric selections or item-level marks. Exporting less is safer.

Alongside the file, produce a short summary (row count, grade distribution, exceptions) that the registrar can check against expectations before uploading.

## CSV is simple until it isn't

RFC 4180 describes the common CSV format: each record on its own line ending in CRLF, an optional header line, fields separated by commas, and fields that contain commas, double quotes or line breaks enclosed in double quotes, with any double quote inside such a field written twice. Receiving systems vary, so always follow the SIS's own import specification, but RFC 4180 is the sensible default.

\`\`\`text
sis_id,course_code,final_grade,note
S0000042,CS101,B,
S0000043,CS101,I,"Incomplete, agreed: due 2027-01-15"
S0000108,CS101,A,"Appeal note: ""criterion 3"" re-marked"
\`\`\`

The second note contains a comma, so it is quoted. The third contains double quotes, so it is quoted and each inner quote is doubled.

## Formula injection

When someone opens a CSV in a spreadsheet program, a cell that starts with \`=\`, \`+\`, \`-\` or \`@\` may be interpreted as a formula. OWASP lists these characters, plus tab, carriage return, line feed and the full-width forms ＝ ＋ － ＠, as dangerous leading characters. A note field containing text typed by anyone, even a learner via a request form, could then run a formula on a registry officer's machine. OWASP's guidance is to neutralise such cells, for example by prefixing a single quote, and to quote and escape fields properly. It also warns that these defences are not fully reliable in every spreadsheet program, so the safest export contains as little free text as possible.

:::example Worked example: a field-escaping function
\`\`\`javascript
function csvField(value) {
  let s = value === null || value === undefined ? "" : String(value);
  const risky = ["=", "+", "-", "@", "\\t", "\\r", "\\n", "＝", "＋", "－", "＠"];
  if (risky.includes(s.charAt(0))) s = "'" + s;
  if (s.includes(",") || s.includes('"') || s.includes("\\n") || s.includes("\\r")) {
    s = '"' + s.split('"').join('""') + '"';
  }
  return s;
}

csvField("Incomplete, agreed"); // "Incomplete, agreed" wrapped in quotes
csvField("=HYPERLINK(...)");    // '=HYPERLINK(...) prefixed with a single quote
\`\`\`

Neutralise first, then quote: the prefixed value may itself need quoting. Apply this to text fields only. Grades and ids are validated against strict formats, so they can never start with a dangerous character in the first place.
:::

:::warning Common mistake
Building CSV with \`row.join(",")\` and no escaping. It works in every test until a note contains a comma, at which point every later column shifts by one and the SIS records a learner's note as their grade, or rejects the whole file at 4 pm on results day.
:::

## Real-world application

Treat the export as part of the workflow, not an afterthought. Log each export as an event (who ran it, when, how many rows, a checksum of the file), and lock the exported grades, or move them to a finalised state, so any later change must go through an amendment that the registry is told about. That closes the loop opened in the stakeholders lesson: the registrar receives one authoritative grade, and any change afterwards is visible.`,
          keyTerms: [
            {
              term: "Student information system (SIS)",
              definition: "The institution's system of record for enrolments and official grades.",
            },
            {
              term: "RFC 4180",
              definition: "The document describing the common CSV format, including quoting and CRLF line endings.",
            },
            {
              term: "CSV injection",
              definition: "Text in an exported cell that a spreadsheet interprets as a formula, because it starts with a character such as =.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Validated, escaped SIS export",
            prompt: `Complete \`csvField(value)\` and \`exportCsv(records)\`.

\`csvField\`: convert \`null\`/\`undefined\` to an empty string; if the value starts with \`=\`, \`+\`, \`-\`, \`@\`, a full-width form (\`＝\`, \`＋\`, \`－\`, \`＠\`), tab, carriage return or line feed, prefix a single quote; then, if it contains a comma, double quote, line feed or carriage return, wrap it in double quotes and double any inner quotes.

\`exportCsv\`: throw an \`Error\` if a record's \`sisId\` is not \`S\` followed by exactly 7 digits, or its \`grade\` is not in \`GRADES\`. Return the header plus one line per record, every line ending in \`\\r\\n\`.`,
            starter: `const COLUMNS = ["sisId", "courseCode", "grade", "note"];
const HEADER = "sis_id,course_code,final_grade,note";
const GRADES = ["A", "B", "C", "D", "F", "I"];

function csvField(value) {
  return String(value);
}

function exportCsv(records) {
  const lines = [HEADER];
  for (const r of records) {
    lines.push(COLUMNS.map((c) => csvField(r[c])).join(","));
  }
  return lines.join("\\n");
}`,
            solution: `const COLUMNS = ["sisId", "courseCode", "grade", "note"];
const HEADER = "sis_id,course_code,final_grade,note";
const GRADES = ["A", "B", "C", "D", "F", "I"];

function csvField(value) {
  let s = value === null || value === undefined ? "" : String(value);
  const risky = ["=", "+", "-", "@", "\\t", "\\r", "\\n", "＝", "＋", "－", "＠"];
  if (risky.includes(s.charAt(0))) s = "'" + s;
  if (s.includes(",") || s.includes("\\"") || s.includes("\\n") || s.includes("\\r")) {
    s = "\\"" + s.split("\\"").join("\\"\\"") + "\\"";
  }
  return s;
}

function exportCsv(records) {
  const lines = [HEADER];
  for (const r of records) {
    if (!/^S[0-9]{7}$/.test(r.sisId)) throw new Error("Invalid SIS id: " + r.sisId);
    if (!GRADES.includes(r.grade)) throw new Error("Invalid grade for " + r.sisId);
    lines.push(COLUMNS.map((c) => csvField(r[c])).join(","));
  }
  return lines.join("\\r\\n") + "\\r\\n";
}`,
            tests: [
              {
                name: "plain rows use a header and CRLF line endings",
                check: "exportCsv([{ sisId: \"S0000042\", courseCode: \"CS101\", grade: \"B\", note: \"\" }]) === \"sis_id,course_code,final_grade,note\\r\\nS0000042,CS101,B,\\r\\n\"",
              },
              {
                name: "fields containing commas or quotes are quoted and quotes doubled",
                check: "csvField(\"Incomplete, agreed\") === \"\\\"Incomplete, agreed\\\"\" && csvField(\"Marked \\\"late\\\"\") === \"\\\"Marked \\\"\\\"late\\\"\\\"\\\"\"",
              },
              {
                name: "cells starting with formula characters are neutralised",
                check: "csvField(\"=1+1\") === \"'=1+1\" && csvField(\"@SUM(A1)\") === \"'@SUM(A1)\" && csvField(\"-2\") === \"'-2\"",
              },
              {
                name: "line feed and full-width formula characters are neutralised",
                check: "csvField(\"\\n=1+1\") === \"\\\"'\\n=1+1\\\"\" && csvField(\"＝1+1\") === \"'＝1+1\" && csvField(\"＠x\") === \"'＠x\"",
              },
              {
                name: "invalid SIS ids are rejected",
                check: "(() => { try { exportCsv([{ sisId: \"42\", courseCode: \"CS101\", grade: \"B\", note: \"\" }]); return false; } catch (e) { return true; } })()",
              },
              {
                name: "grades outside the scale are rejected",
                check: "(() => { try { exportCsv([{ sisId: \"S0000042\", courseCode: \"CS101\", grade: \"B+\", note: \"\" }]); return false; } catch (e) { return true; } })()",
              },
            ],
            hints: [
              "Check s.charAt(0) against a list of dangerous first characters before quoting.",
              "To double quotes, use s.split('\"').join('\"\"') and then wrap the result in quotes.",
              "Validate sisId with /^S[0-9]{7}$/ and join lines with \"\\r\\n\", adding a final \"\\r\\n\".",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Under RFC 4180, how is the field  She said \"no\"  written in a CSV file?",
              options: [
                "\"She said \"\"no\"\"\"",
                "She said no",
                "She said \\\"no\\\"",
                "'She said \"no\"'",
              ],
              answer: 0,
              feedback: [
                "Correct: the field is wrapped in double quotes and each inner quote is doubled.",
                "Removing characters changes the data.",
                "CSV does not use backslash escapes.",
                "Single quotes have no quoting meaning in CSV.",
              ],
              explain: "Fields containing double quotes are enclosed in double quotes, and inner quotes are doubled.",
            },
            {
              type: "multi",
              prompt: "Which checks should run before final grades are exported to the SIS? Select all that apply.",
              options: [
                "Every grade is a value the SIS scale accepts",
                "Every enrolled learner appears exactly once",
                "Every exported grade is in a final, released state",
                "Every rubric comment is included in case the registry needs it",
                "Every learner's email address is included for matching",
              ],
              answers: [0, 1, 2],
              feedback: [
                "Correct: off-scale values are rejected or misread.",
                "Correct: compare against the SIS enrolment list for missing or duplicate learners.",
                "Correct: drafts and ungraded entries are exceptions, not exports.",
                "Export only what the SIS needs; comments are unnecessary personal data in this context.",
                "Match on the SIS learner id; email addresses are extra personal data the SIS does not need.",
              ],
              explain: "Validate completeness, state and format, and minimise the data that leaves the gradebook.",
            },
          ],
          takeaways: [
            "Validate state, completeness, scale and identifiers before any grade leaves the gradebook.",
            "Follow RFC 4180 quoting: wrap fields containing commas, quotes or line breaks, and double inner quotes.",
            "Neutralise cells starting with formula characters, export minimal data, and log and lock each export.",
          ],
          resources: [
            {
              title: "RFC 4180: Common Format for CSV Files",
              url: "https://www.rfc-editor.org/info/rfc4180/",
              note: "Quoting and line-ending rules",
            },
            {
              title: "OWASP: CSV Injection",
              url: "https://community.owasp.org/attacks/CSV_Injection",
              note: "Dangerous leading characters and mitigations",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "An item's marks are all released, but its releaseAt is set to Monday 09:00. A learner checks on Sunday evening.",
            prompt: "Using the visibility rule from this module, what does the learner see?",
            options: [
              "Their mark, because the state is released",
              "No mark yet, because the release time has not been reached",
              "An error message",
              "A zero until Monday",
            ],
            answer: 1,
            feedback: [
              "State alone is not enough when a release time is scheduled.",
              "Correct: visibility requires both a released state and the release time to have passed.",
              "Not yet visible is a normal state, not an error.",
              "Showing zero would misrepresent a marked piece of work.",
            ],
            explain: "Learner visibility combines workflow state with the scheduled release time, checked on the server.",
          },
          {
            type: "multi",
            prompt: "Which are AGS 2.0 services? Select all that apply.",
            options: [
              "Line item service",
              "Result service",
              "Transcript service",
              "Score service",
              "Membership service",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Correct: it manages gradebook columns.",
              "Correct: tools read results through it.",
              "AGS has no transcript service; transcripts belong to the SIS.",
              "Correct: tools post scores through it.",
              "Course membership comes from Names and Role Provisioning Services, a separate LTI Advantage service, not AGS.",
            ],
            explain: "AGS 2.0 defines line item, score and result services.",
          },
          {
            type: "single",
            prompt: "Which gradingProgress value tells the platform that a human still needs to mark the work?",
            options: ["NotReady", "Completed", "PendingManual", "FullyGraded"],
            answer: 2,
            feedback: [
              "NotReady means no grading process is happening; it does not specifically signal manual marking.",
              "Completed is an activityProgress value, describing the learner's activity, not grading.",
              "Correct: PendingManual means grading requires manual intervention.",
              "FullyGraded means grading is complete.",
            ],
            explain: "activityProgress describes the learner; gradingProgress describes the grading process.",
          },
          {
            type: "code",
            language: "html",
            prompt: "Complete the header cell so screen readers know it labels a column.",
            code: "<th ____>Status</th>",
            accept: ["scope=\"col\"", "scope='col'", "scope=col"],
            explain: "scope=\"col\" associates the header with every cell in its column.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "This export function produces broken CSV when a note contains a comma. Click the line with the bug.",
            code: `function exportRow(r) {
  const fields = [r.sisId, r.courseCode, r.grade, r.note];
  return fields.join(",");
}`,
            answerLine: 3,
            fix: "  return fields.map(csvField).join(\",\");",
            explain: "Fields are joined without escaping, so a comma inside the note splits it into two columns. Escape each field first.",
          },
          {
            type: "fill",
            prompt: "WCAG 2.2 Success Criterion 1.4.1, which says colour must not be the only visual means of conveying information, is called Use of ____.",
            accept: ["color", "colour"],
            explain: "Use of Color requires a non-colour way to convey the same information, such as text.",
          },
        ],
      },
    },
    {
      id: "policy-fairness-privacy",
      title: "Policy, fairness and privacy",
      summary: "Write grading policies learners can check their grade against, give each role need-to-know access to grades, avoid public ranking, and review the whole course.",
      lessons: [
        {
          id: "transparent-grading-policy",
          title: "Writing a transparent grading policy",
          objectives: [
            "List what a learner-facing grading policy must state for learners to verify their own grade",
            "Explain calculation rules to learners with worked examples",
            "Keep the published policy and the calculation engine in step through versioning and tests",
          ],
          body: `Everything you have built so far (weights, renormalisation, drop rules, late penalties, rounding, workflow) is a policy decision expressed in code. Learners cannot see the code. A **grading policy** is how they see the decisions. The test of a good policy is simple: given their own marks, can a learner calculate their own grade and get the same answer as the system?

## What a learner-facing policy states

1. **Components and weights.** Which categories exist, what each is worth and how many items each contains.
2. **Calculation method.** Points-based or weighted, and what happens to categories with nothing marked yet ("Your current grade is based only on work marked so far").
3. **Status meanings.** What missing, excused, exempt, ungraded and incomplete mean for the learner's grade, in plain words, and how to request an excusal.
4. **Drop rules and extra credit.** How many items are dropped, that the comparison is by percentage, and whether totals can exceed 100%.
5. **Late work.** Penalty per day, the cap, how part days count, what an extension does, and when work stops being accepted.
6. **Rounding and boundaries.** The rounding rule, the step at which it happens, and the boundary table.
7. **Release and amendments.** When results are released, how learners are told about a change after release, and how to query a mark or appeal.

## Explain with worked examples, not formulas alone

"Final grade = Σ wᵢ pᵢ / Σ wᵢ over non-empty categories" is precise and almost useless to most learners. A worked example in the same policy makes it usable.

:::example Worked example: a policy section on late work
**Late work.** If you submit after the deadline without an approved extension, we deduct 5% of the assignment's maximum marks for each day or part of a day late, up to a maximum deduction of 30%. Your mark cannot go below zero.

*Example:* Lab 6 is marked out of 20 and due at 23:59 on Friday. You submit at 08:00 on Sunday, which is 1 day and just over 8 hours late, so it counts as 2 days. The deduction is 2 × 5% = 10% of 20 = 2 marks. If your work earned 17, your recorded mark is 15. Your feedback shows both numbers.

*If you have an extension,* the deadline moves by the number of days approved, and lateness is measured from the new deadline. If an extension is approved after you have submitted, we recalculate your mark automatically and notify you.
:::

Notice the features: second person, short sentences, the rule first, then a concrete calculation with numbers a learner can check, then the edge case people actually ask about.

## Show the calculation in the gradebook too

The policy describes the rules; the learner's gradebook view should apply them visibly. A "How this was calculated" panel listing each category's earned and possible points, its percentage, its weight and its contribution lets a learner check the arithmetic in seconds. If a rule is applied, such as a dropped quiz or a late deduction, say so on that line. Hidden adjustments, even generous ones, erode trust when learners discover them.

## Keep policy and code in step

A policy that says "rounded half up to one decimal place" while the code uses floating-point \`Math.round\` is a fairness bug waiting for an appeal. Three practices keep them aligned:

- **Version the policy** and record the policy version with each calculation, so a grade can be explained under the rules that applied at the time.
- **Turn the policy's worked examples into tests.** The late-work example above becomes \`latePoints(17, 20, "...Sun 08:00", "...Fri 23:59", policy) === 15\`. If the code and the policy ever disagree, a test fails.
- **Change policies before term, not during.** If a change is unavoidable, apply it only from a stated date, tell learners, and never apply it retrospectively to their disadvantage.

:::warning Common mistake
Writing the policy for staff and hoping learners understand it. Policies written in institutional language ("in accordance with the regulations, non-submission attracts a mark of zero") answer the question an administrator asks, not the one a learner asks ("what happens if I miss Lab 4?"). Write for the learner, and test the draft by asking two or three learners to calculate a grade from it.
:::

## Real-world application

Many grade complaints are not about marking judgement at all. They are about a rule the learner did not know or misunderstood. A clear policy with worked examples, matched by a visible calculation panel, turns many of those complaints into a self-service check, and makes the remaining ones faster to resolve because both sides are reading the same rules.`,
          keyTerms: [
            {
              term: "Grading policy",
              definition: "The published rules that turn marks into grades, written so learners can verify their own grade.",
            },
            {
              term: "Policy version",
              definition: "An identifier for a specific edition of the grading rules, recorded with each calculation.",
            },
            {
              term: "Calculation panel",
              definition: "A learner-facing breakdown showing how each category contributes to the grade.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Draft a learner-facing policy section",
            prompt: "Choose one rule from your own context or the course examples: missing versus excused work, drop-lowest, or rounding at grade boundaries. Write the section of a grading policy that explains it to learners, in 120 to 200 words, including one worked example with numbers a learner could check.",
            guidance: `A strong answer:

- addresses the learner as "you" in short, plain sentences, defining any term such as *excused* the first time it appears;
- states the rule first, then a worked example with real numbers (for instance 150 of 180 points with a 20-point lab excused gives 83.3%, not 75%);
- covers the edge case learners actually ask about (an extension approved after submission, a drop when only one quiz is marked, a grade of exactly 89.95%);
- says what the learner should do if they think the rule was applied wrongly;
- could be turned directly into an automated test of the calculation engine.`,
          },
          check: [
            {
              type: "single",
              prompt: "What is the most useful test of whether a grading policy is transparent enough?",
              options: [
                "It cites the institution's regulations for every rule it contains",
                "It states every rule in precise mathematical notation so nothing is ambiguous",
                "It is shorter than one page",
                "A learner can reproduce their own grade from their marks and the policy",
              ],
              answer: 3,
              feedback: [
                "Citations help staff but do not make the rules usable for learners.",
                "Notation alone is precise but inaccessible to many learners; pair it with examples.",
                "Length matters less than whether every rule that affects the grade is explained.",
                "Correct: transparency means learners can verify their grade independently.",
              ],
              explain: "If learners can reproduce the calculation, the policy and the system are aligned and understandable.",
            },
            {
              type: "scenario",
              scenario: "Halfway through term, a course team decides to change the late penalty from 5% per day to 10% per day.",
              prompt: "What is the fairest way to handle the change?",
              options: [
                "Apply it only to work due after a stated date, announce it and version it",
                "Change the code now and update the written policy document at the end of term",
                "Apply it only to learners who have already been late this term, as a deterrent",
                "Apply it to all work submitted this term, so every learner is treated the same",
              ],
              answer: 0,
              feedback: [
                "Correct: prospective, announced and versioned.",
                "A silent change breaks the link between policy and code.",
                "Targeting individuals breaks consistency.",
                "Retrospective changes that disadvantage learners are unfair.",
              ],
              explain: "Policy changes should be prospective, communicated and recorded with each grade calculation.",
            },
          ],
          takeaways: [
            "A transparent policy lets learners reproduce their own grade from their marks.",
            "Explain every rule with a worked example, and show the calculation in the learner's view.",
            "Version the policy, turn its examples into tests and never change rules retrospectively to learners' disadvantage.",
          ],
        },
        {
          id: "need-to-know-access",
          title: "Need-to-know access and avoiding public ranking",
          objectives: [
            "Apply need-to-know access so each role sees only the grade records it requires",
            "Explain the privacy obligations that apply to grades in different jurisdictions, in general terms",
            "Replace public ranking with criterion-referenced and suppressed aggregate reporting",
          ],
          body: `Grades are personal data about performance, and often sensitive to the person they describe. A gradebook that calculates perfectly but shows grades to the wrong people has failed its learners as surely as one with a wrong formula.

## The law, in outline

Rules differ by jurisdiction, so treat this as orientation, not legal advice.

- In the **United States**, FERPA governs education records. It permits disclosure to school officials, including teachers, whom the institution has determined to have **legitimate educational interests**, and requires institutions to use reasonable methods to ensure officials access only the records in which they have such interests.
- In the **UK and the EU**, grades about identifiable people are personal data under the UK GDPR and the GDPR. The principles include **data minimisation** (process only what is necessary for the purpose) and integrity and confidentiality (protect data against unauthorised access).

Both point to the same design principle: **need-to-know access**. Each role gets the records its job requires, and nothing else.

## Need-to-know in practice

| Role | Sees | Does not see |
|---|---|---|
| Learner | Their own released grades and feedback | Anyone else's grades; unreleased marks |
| Instructor | All entries, in every state, for their own sections | Other sections' learners |
| Registrar | Final (released or amended) grades for official records | Drafts, private marker notes |
| Department head | Aggregates: averages, distributions, pass rates | Named individual grades, unless a specific case requires it |
| Unknown or unconfigured role | Nothing | Everything |

The last row matters most. Access must **default to deny**: if the code does not recognise a role, it returns nothing, rather than falling through to "show everything".

:::example Worked example: a need-to-know filter
\`\`\`javascript
const VISIBLE_TO_LEARNERS = ["released", "amended"];

function gradesFor(viewer, records) {
  switch (viewer.role) {
    case "learner":
      return records.filter((r) => r.learnerId === viewer.id && VISIBLE_TO_LEARNERS.includes(r.state));
    case "instructor":
      return records.filter((r) => (viewer.sectionIds || []).includes(r.sectionId));
    case "registrar":
      return records.filter((r) => VISIBLE_TO_LEARNERS.includes(r.state));
    default:
      return [];   // default deny
  }
}
\`\`\`

The filter runs on the server, before any data leaves it. Filtering in the browser, after sending every grade, only hides data that has already been disclosed.

This short example checks state only. Where an item has a scheduled \`releaseAt\`, the learner branch, and any average shown to learners, must also apply \`visibleToLearner\` from the lesson on release scheduling, with \`now\` passed in.
:::

## Avoid public ranking

Ranking learners publicly, by posting a leaderboard, projecting a sorted class list or listing "top scorers" in a newsletter, discloses each learner's grade to their peers and turns a measure of learning into a competition that not everyone chose to enter. It also adds little information: knowing you are 14th says less about what to improve than knowing which rubric criteria you met.

Better alternatives:

- **Criterion-referenced feedback.** Show each learner their performance against the rubric and the boundaries, not against classmates.
- **Personal progress.** Show how the learner's own results have changed over time.
- **Suppressed aggregates.** If you show a class average or distribution, show it only when the group is large enough that no individual can be singled out. With three learners in a section, an average plus your own mark can reveal a classmate's. Choose a minimum group size, apply it everywhere aggregates appear, and return "not shown" below it.

\`\`\`javascript
function sectionAverage(records, sectionId, minGroup) {
  const rows = records.filter((r) => r.sectionId === sectionId && VISIBLE_TO_LEARNERS.includes(r.state));
  const learners = new Set(rows.map((r) => r.learnerId));
  if (learners.size < minGroup) return null;   // too few people to show safely
  return rows.reduce((a, r) => a + r.points, 0) / rows.length;
}
\`\`\`

Count people, not records. Five released items from one learner are still one person, and their average is that learner's own mean.

:::warning Common mistake
Granting every staff member "teacher" access to the whole course site so they can help out. Need-to-know means section-level or task-level permissions, reviewed each term. Access that was right for a substitute tutor in October is not right in March.
:::

## Real-world application

Log access to grade records, not just changes, and review the logs for unusual patterns, such as one account viewing hundreds of learners' grades outside its sections. Logging access is proportionate monitoring of *staff use of a sensitive system*. It is not monitoring of learners, and it should be disclosed in staff guidance. The [Privacy-Aware Learning Analytics](#/course/privacy-aware-learning-analytics) course goes deeper into proportionate data use.`,
          keyTerms: [
            {
              term: "Need-to-know access",
              definition: "Giving each role access only to the records its job requires.",
            },
            {
              term: "Default deny",
              definition: "An access rule that returns nothing unless access is explicitly granted.",
            },
            {
              term: "Data minimisation",
              definition: "Processing only the personal data necessary for a purpose; a principle of the GDPR and UK GDPR.",
            },
            {
              term: "Suppression threshold",
              definition: "A minimum group size below which aggregates are not shown, so individuals cannot be identified.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Need-to-know grade access",
            prompt: `Using the synthetic \`RECORDS\` in the starter, write:

- \`gradesFor(viewer, records)\`: learners see their own records in \`released\` or \`amended\` states; instructors see every record in their \`sectionIds\`; registrars see all \`released\` or \`amended\` records; any other role sees nothing.
- \`sectionAverage(records, sectionId, minGroup)\`: the mean \`points\` of released or amended records in that section, or \`null\` if they come from fewer than \`minGroup\` different learners.

These records have no scheduled release time, so their state alone decides what a learner can see.`,
            starter: `const RECORDS = [
  { learnerId: "learner-0042", itemId: "essay-1", sectionId: "cs101-a", state: "released", points: 58 },
  { learnerId: "learner-0042", itemId: "essay-2", sectionId: "cs101-a", state: "draft", points: 61 },
  { learnerId: "learner-0043", itemId: "essay-1", sectionId: "cs101-a", state: "amended", points: 72 },
  { learnerId: "learner-0108", itemId: "essay-1", sectionId: "cs101-b", state: "released", points: 80 },
  { learnerId: "learner-0115", itemId: "essay-1", sectionId: "cs101-b", state: "graded", points: 66 },
];
const VISIBLE_TO_LEARNERS = ["released", "amended"];

function gradesFor(viewer, records) {
  // Everyone currently sees everything.
  return records;
}

function sectionAverage(records, sectionId, minGroup) {
  const marks = records.filter((r) => r.sectionId === sectionId).map((r) => r.points);
  return marks.reduce((a, b) => a + b, 0) / marks.length;
}`,
            solution: `const RECORDS = [
  { learnerId: "learner-0042", itemId: "essay-1", sectionId: "cs101-a", state: "released", points: 58 },
  { learnerId: "learner-0042", itemId: "essay-2", sectionId: "cs101-a", state: "draft", points: 61 },
  { learnerId: "learner-0043", itemId: "essay-1", sectionId: "cs101-a", state: "amended", points: 72 },
  { learnerId: "learner-0108", itemId: "essay-1", sectionId: "cs101-b", state: "released", points: 80 },
  { learnerId: "learner-0115", itemId: "essay-1", sectionId: "cs101-b", state: "graded", points: 66 },
];
const VISIBLE_TO_LEARNERS = ["released", "amended"];

function gradesFor(viewer, records) {
  switch (viewer.role) {
    case "learner":
      return records.filter((r) => r.learnerId === viewer.id && VISIBLE_TO_LEARNERS.includes(r.state));
    case "instructor":
      return records.filter((r) => (viewer.sectionIds || []).includes(r.sectionId));
    case "registrar":
      return records.filter((r) => VISIBLE_TO_LEARNERS.includes(r.state));
    default:
      return [];
  }
}

function sectionAverage(records, sectionId, minGroup) {
  const rows = records.filter((r) => r.sectionId === sectionId && VISIBLE_TO_LEARNERS.includes(r.state));
  if (new Set(rows.map((r) => r.learnerId)).size < minGroup) return null;
  return rows.reduce((a, r) => a + r.points, 0) / rows.length;
}`,
            tests: [
              {
                name: "a learner sees only their own released grades",
                check: "(() => { const v = gradesFor({ id: \"learner-0042\", role: \"learner\" }, RECORDS); return v.length === 1 && v[0].learnerId === \"learner-0042\" && v[0].state === \"released\"; })()",
              },
              {
                name: "an instructor sees every state, but only in their own sections",
                check: "(() => { const v = gradesFor({ id: \"staff-017\", role: \"instructor\", sectionIds: [\"cs101-a\"] }, RECORDS); return v.length === 3 && v.every((r) => r.sectionId === \"cs101-a\"); })()",
              },
              {
                name: "the registrar sees released and amended grades only",
                check: "(() => { const v = gradesFor({ id: \"reg-02\", role: \"registrar\" }, RECORDS); return v.length === 3 && v.every((r) => r.state === \"released\" || r.state === \"amended\"); })()",
              },
              {
                name: "unknown roles see nothing",
                check: "gradesFor({ id: \"x\", role: \"department-head\" }, RECORDS).length === 0",
              },
              {
                name: "averages are suppressed for small groups",
                check: "sectionAverage(RECORDS, \"cs101-b\", 5) === null && Math.abs(sectionAverage(RECORDS, \"cs101-a\", 2) - 65) < 1e-9",
              },
              {
                name: "many records from one learner do not count as a group",
                check: "sectionAverage([1, 2, 3, 4, 5].map((n) => ({ learnerId: \"learner-0042\", itemId: \"lab-\" + n, sectionId: \"cs101-c\", state: \"released\", points: 50 + n })), \"cs101-c\", 5) === null",
              },
            ],
            hints: [
              "A switch on viewer.role with a default that returns [] gives you default deny.",
              "Instructors are filtered by section, not by state: (viewer.sectionIds || []).includes(r.sectionId).",
              "In sectionAverage, filter by section and state first, then count different learners with new Set(rows.map((r) => r.learnerId)).size.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A new 'teaching assistant' role is added to the system, but the grade filter has no case for it. What should the filter return for that role?",
              options: [
                "Only aggregate statistics, which are safe to share",
                "Nothing, until access is explicitly configured",
                "Everything, so the assistant can help",
                "The same as an instructor, since assistants help teach",
              ],
              answer: 1,
              feedback: [
                "Even aggregates should be granted deliberately.",
                "Correct: default deny means unrecognised roles get no access.",
                "Defaulting to everything is how accidental disclosures happen.",
                "Guessing a role's access is not the same as configuring it.",
              ],
              explain: "Access must be granted explicitly; unknown roles see nothing.",
            },
            {
              type: "scenario",
              scenario: "A tutor wants to motivate a class of 12 by projecting a leaderboard of everyone's quiz scores at the start of each lesson.",
              prompt: "What is the best alternative?",
              options: [
                "Show the leaderboard but only the top five names, so nobody is shamed",
                "Email the leaderboard privately to each learner instead of projecting it",
                "Give each learner private progress feedback and share only suppressed aggregates",
                "Show the leaderboard with learner ids instead of names, so it is anonymous",
              ],
              answer: 2,
              feedback: [
                "Showing the top five still publicly ranks and discloses grades.",
                "Emailing still discloses every grade to every learner.",
                "Correct: criterion-referenced, private feedback avoids disclosure and is more actionable.",
                "In a class of 12, ids are easily linked to people.",
              ],
              explain: "Avoid public ranking; use private, criterion-referenced feedback and suppressed aggregates.",
            },
          ],
          takeaways: [
            "Give each role need-to-know access, enforced on the server, with default deny for unknown roles.",
            "FERPA, the GDPR and the UK GDPR all point towards limited, purpose-bound access to grades.",
            "Replace public ranking with private, criterion-referenced feedback and suppressed aggregates.",
          ],
          resources: [
            {
              title: "Protecting Student Privacy: FERPA",
              url: "https://studentprivacy.ed.gov/ferpa",
              note: "Education records and school officials with legitimate educational interests",
            },
          ],
        },
        {
          id: "course-summary-and-revision",
          title: "Course summary and revision",
          objectives: [
            "Recall the key design decisions from each module of the course",
            "Check your readiness for the capstone against a revision checklist",
            "Choose a next course that builds on gradebook workflow design",
          ],
          body: `You have designed a gradebook from its purpose down to its exports. This lesson pulls the threads together so you can check what you know before the capstone.

## Module recap

**1. What a gradebook is for.** A gradebook records evidence, calculates grades, communicates results and feeds back to learners. Learners, instructors, moderators, registrars and parents need different views of the same data at different times, so you store each fact once and derive role-specific projections.

**2. Modelling gradebook data.** Categories group items; items are columns with a maximum and a due date; entries are cells with points, status, flags and a version. Points and weights are stored as integers. Missing, excused, exempt and ungraded mean different things, and one function turns each status into a contribution. In SQL, NULL cannot say *why* a value is absent, so averages and pass rates must state their denominators.

**3. The calculation engine.** Points-based totals weight items by size; weighted categories fix each category's share and renormalise when a category has nothing to count. Drop-lowest compares percentages, keeps at least one item and never drops extra credit. Late penalties round days up, cap the percentage, round the deduction as documented and clamp at zero. Integer arithmetic and one final rounding step stop floating-point errors from moving learners across boundaries, which are compared with \`>=\`.

**4. Workflow, audit and concurrency.** A state machine (draft, graded, released, amended) replaces boolean flags. A declarative transition table, enforced by one guarded function, controls who may do what. An append-only log records who, when, old value, new value and reason, so nothing changes silently. Optimistic concurrency puts the expected version in the \`UPDATE\`, so two markers cannot overwrite each other.

**5. Rubrics, moderation and anonymous marking.** Analytic rubrics score each criterion; holistic rubrics give one calibrated judgement. Descriptors describe observable qualities. Calibration aligns markers; discrepancy thresholds and boundary checks decide when two marks need a third opinion. Anonymous marking uses shuffled candidate numbers, closes side channels and reveals identities only after moderation.

**6. Feedback, release and integrations.** Feedback should be timely and actionable, released at a scheduled time, and presented with text statuses and real table structure. LTI AGS lets tools post scores through line item, score and result services, with progress fields and strictly increasing timestamps. SIS exports are validated, escaped according to RFC 4180, protected against formula injection and logged.

**7. Policy, fairness and privacy.** A transparent policy lets learners reproduce their own grade, with worked examples that double as tests. Access follows need-to-know with default deny, and public ranking gives way to private, criterion-referenced feedback and suppressed aggregates.

## Revision checklist

Tick each item honestly. If you cannot, revisit the lesson named in brackets.

- I can explain the difference between excused, missing and ungraded, with numbers. (Status flags)
- I can write a SQL query whose average and pass rate state their denominators. (Querying missing and ungraded work)
- I can implement weighted categories with renormalisation, and explain when *not* to renormalise. (Points-based and weighted calculations)
- I can implement drop-lowest with unequal maximums and extra credit. (Drop-lowest and extra credit)
- I can implement a capped late penalty that never goes below zero. (Late penalties)
- I can round half up with integer arithmetic and test a boundary on, below and above. (Rounding and boundaries)
- I can implement guarded transitions and an append-only log. (Guarded transitions; Audit trail)
- I can write a version-checked \`UPDATE\`. (Concurrency)
- I can score a rubric and reconcile two marks against a threshold. (Rubrics; Second marking)
- I can explain what AGS's \`gradingProgress\` and timestamps mean for a gradebook. (Grade passback)
- I can produce an escaped, validated CSV export. (SIS export)
- I can write a policy section a learner could check their grade against. (Grading policy)

:::tip Self-test prompts
Answer these without looking back, then check your answers against the lessons:

1. A learner has 120 of 150 points and a 30-point item is excused. What is their percentage? What if it were missing?
2. Why is \`a.earned - b.earned\` the wrong comparator for drop-lowest?
3. What does \`Math.round(75 * 0.1 + 79 * 0.2 + 96 * 0.7)\` return, and why is that a problem?
4. Which transition is deliberately missing from the lifecycle, and why?
5. Two markers give 47 and 52 with a threshold of 10 and a pass mark of 50. What happens?
6. An AGS score arrives with a timestamp older than the one on record. What must the platform do?
7. Which leading characters make a CSV cell dangerous, according to OWASP?
:::

:::example Worked answers to check against
1. 80% excused (120/150); 66.7% missing (120/180). 2. It drops the fewest points, not the worst performance. 3. 90, because the float sum is 90.49999999999999; half-up rounding of the true 90.5 gives 91. 4. Released back to draft, so post-release changes must go through a recorded amendment. 5. Escalate: the marks straddle the pass mark. 6. Not update the result. 7. =, +, -, @ and their full-width forms, tab, carriage return and line feed.
:::

:::warning Common mistake
Rereading your notes and mistaking familiarity for understanding. Recognising an idea is not the same as being able to use it. Answer the prompts from memory first, then check: anything you got wrong or hesitated over is what to revisit before the capstone.
:::

## Where to go next

- [Learning Content Interoperability](#/course/learning-content-interoperability): LTI launches, security and the rest of LTI Advantage, alongside related interoperability standards.
- [Learning Event Data Models](#/course/learning-event-data-models): model the activity events that sit behind grades, such as attempts and submissions.
- [Privacy-Aware Learning Analytics](#/course/privacy-aware-learning-analytics): proportionate, privacy-preserving use of grade and activity data.
- [Educational App Usability Testing](#/course/educational-app-usability-testing): test your gradebook views with real learners and staff.
- [Build an Educational Tool Pilot](#/course/build-an-educational-tool-pilot): take a prototype like your capstone into a real pilot.
- [Databases and SQL](#/course/databases-sql): deepen the SQL behind gradebook reporting, constraints and transactions.`,
          keyTerms: [
            {
              term: "Revision checklist",
              definition: "A list of capabilities to check honestly before moving on, each linked to the lesson that teaches it.",
            },
            {
              term: "Self-test",
              definition: "Answering questions from memory before checking, which shows what you can actually recall rather than what merely looks familiar.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Plan your capstone",
            prompt: "Before starting the capstone, write a short plan: which rules your gradebook prototype will support (weights, drop-lowest, late penalties, excused handling), the states and roles in your workflow, the three boundary or edge cases you expect to be hardest to get right, and how you will test each one.",
            guidance: `A strong plan:

- names concrete rules with numbers (for example, "Quizzes 20%, drop lowest 1; late penalty 5% per day capped at 30%; half-up rounding to one decimal");
- lists states, transitions and which role may perform each;
- identifies genuine edge cases, such as an empty category, a drop when only one item is marked, a score of exactly 89.95%, a stale concurrent save or a note containing a comma;
- pairs each edge case with a specific test and its expected result;
- mentions synthetic data only, with invented learner ids.`,
          },
          check: [
            {
              type: "multi",
              prompt: "Which of these would you expect in a well-designed gradebook prototype? Select all that apply.",
              options: [
                "One function that turns each status into a contribution",
                "A public leaderboard to motivate learners",
                "An append-only change log with reasons",
                "A transition table enforced by guarded functions",
              ],
              answers: [0, 2, 3],
              feedback: [
                "Correct: status logic lives in one place.",
                "Public ranking discloses grades and is avoided in favour of private, criterion-referenced feedback.",
                "Correct: every change is accountable.",
                "Correct: workflow rules are data, enforced consistently.",
              ],
              explain: "The course's design principles: explicit statuses, guarded workflows, auditable changes and need-to-know presentation.",
            },
          ],
          takeaways: [
            "A trustworthy gradebook combines a clear data model, a tested engine, a guarded workflow and an audit trail.",
            "Fairness depends as much on transparent policy, moderation and privacy as on correct arithmetic.",
            "Use the checklist and self-test to find gaps before the capstone.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "multi",
            prompt: "Which belong in a learner-facing grading policy? Select all that apply.",
            options: [
              "Category weights and how empty categories are handled",
              "The markers' private notes on last year's scripts",
              "The rounding rule and boundary table",
              "What missing, excused and exempt mean for the grade",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Correct: learners need these to reproduce their grade.",
              "Markers' notes on individual scripts are personal data about past learners, not rules for calculating a grade.",
              "Correct: boundaries decide letters.",
              "Correct: status meanings change the arithmetic.",
            ],
            explain: "A policy must contain every rule that affects the grade, and nothing that discloses other people's data.",
          },
          {
            type: "scenario",
            scenario: "A department head asks for every learner's named grades across all modules to 'get a feel for how things are going'.",
            prompt: "What is the need-to-know response?",
            options: [
              "Refuse to provide any information",
              "Provide named grades only for failing learners, since they need support",
              "Export all named grades, since senior staff are entitled to see every record",
              "Give aggregates with small groups suppressed, and named data only when justified",
            ],
            answer: 3,
            feedback: [
              "Aggregate information is legitimate and useful for this role.",
              "Named failing grades are still sensitive and not needed to 'get a feel'.",
              "Seniority does not by itself create a need for named data.",
              "Correct: aggregates answer the question without unnecessary disclosure.",
            ],
            explain: "Match the data to the purpose: aggregates for oversight, named records only where a role genuinely needs them.",
          },
          {
            type: "single",
            prompt: "Under US FERPA, what condition allows teachers and other school officials to access a learner's education records without consent?",
            options: [
              "The institution has determined they have a legitimate educational interest",
              "The records are older than one year and no longer sensitive",
              "They work at the same institution",
              "The learner is under 18, so the school acts for the parents",
            ],
            answer: 0,
            feedback: [
              "Correct: FERPA allows disclosure to school officials with legitimate educational interests, with reasonable methods to limit access.",
              "The age of a record is not the condition.",
              "Working at the institution is not enough on its own.",
              "Age affects who holds the rights, not whether officials need a legitimate interest.",
            ],
            explain: "FERPA ties school-official access to legitimate educational interest, which is need-to-know in legal form.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "This access filter discloses grades to roles it does not recognise. Click the line with the bug.",
            code: `function gradesFor(viewer, records) {
  if (viewer.role === "learner") {
    return records.filter((r) => r.learnerId === viewer.id && r.state === "released");
  }
  return records;
}`,
            answerLine: 5,
            fix: "  return [];",
            explain: "Any non-learner role, including unrecognised ones, falls through to every record. Default deny means returning nothing unless access is explicitly granted.",
          },
          {
            type: "fill",
            prompt: "Not showing a class average when the group is too small to protect individuals is called ____.",
            accept: ["suppression", "small-group suppression", "small group suppression", "suppressing"],
            explain: "Suppression below a minimum group size prevents individuals being identified from aggregates.",
          },
          {
            type: "short",
            prompt: "A learner disputes their final grade. List what your gradebook should be able to show to resolve the dispute quickly.",
            modelAnswer: "It should show each item's raw mark and status, any late penalty with the submission time, deadline and extension, any dropped items, the category calculations and weights, the unrounded total, the rounding rule and boundary applied, the policy version in force, and the audit log of every change with who, when, old and new values and reasons.",
            keyPoints: [
              "Raw marks and statuses per item",
              "Penalty inputs and drop decisions",
              "Category calculation, unrounded total and rounding rule",
              "Policy version",
              "Audit log of changes with reasons",
            ],
          },
        ],
      },
    },
  ],
  project: {
    title: "Gradebook prototype with a tested engine, workflow and audit log",
    brief: `A small (synthetic) college is replacing a spreadsheet gradebook for its course **CS101 Introduction to Programming**. Last term the spreadsheet treated an excused lab as zero for one learner, two tutors overwrote each other's marks, and a note containing a comma corrupted the registry upload. You have been asked to build a working prototype that shows how a gradebook should behave, and a grading policy that learners can check their grades against.

The course has three weighted categories: **Quizzes 20%** (six 10-point quizzes, lowest one dropped), **Labs 40%** (five 20-point labs, late penalty 5% of the maximum per day or part day, capped at 30%) and **Final project 40%** (one 100-point item). Labs also has one optional 5-point extra-credit lab. It adds to earned points only, never to possible points, and a category is capped at 100%. In code, a \`categoryResult\` function returns \`{ earned, possible }\` for each category, with \`earned = Math.min(earned, possible)\`, to which you add the category's \`weight\` before calling \`weightedTenths\`. Final grades are rounded half up to one decimal place, then mapped to A (90.0 and above), B (80.0), C (70.0), D (60.0) and F.

Build the prototype in JavaScript (Node.js, using \`node:test\` or plain assertions) with a SQLite schema. You do not need a user interface. Keep everything in one folder: \`schema.sql\`, \`data/\` (synthetic fixtures), \`src/\` (engine, workflow, log, export), \`test/\`, \`POLICY.md\` (written for learners) and \`README.md\`. Use **synthetic data only**: invented learner ids such as \`learner-0042\` and staff ids such as \`staff-017\`, never real people.`,
    requirements: [
      "schema.sql defines categories, grade_items, grade_entries and grade_changes; grade_entries has a composite primary key, a status CHECK (ungraded, graded, missing, excused, exempt) and a CHECK that points are present exactly when the status is graded; it also stores raw points before any late penalty, the submission time and extension days, so that a penalty can be recalculated from the item's due date; grade_changes is append-only, enforced by triggers that also block INSERT OR REPLACE on an existing row",
      "Fixtures contain at least 12 synthetic learners and every item in the brief, including the optional extra-credit lab, and include at least one excused, one exempt, one missing, one ungraded, one late and one extra-credit case",
      "The calculation engine supports weighted categories with renormalisation of categories that have nothing to count, drop-lowest by percentage (keeping at least one item and never dropping extra credit), capped late penalties that never go below zero and respect extensions, and excused, exempt, missing and ungraded semantics",
      "Final percentages are computed with integer arithmetic (the exact-fraction method in the lesson \"Rounding, floating point and grade boundaries\") and rounded once, half up, to one decimal place; letters are assigned with >= comparisons against the boundary table",
      "Grade entries follow a state machine (draft, graded, released, amended) implemented as a declarative transition table with role guards; amend requires a non-blank reason; transitions return new records with an incremented version",
      "Every change to a mark or status and every workflow transition is appended to a log with sequence number, time, actor, item, learner, old and new points, old and new status, old and new workflow state, and reason (required when an existing mark or status changes, and for every amend); saves use an expected version and are rejected when stale",
      "exportCsv produces an RFC 4180 file with a header and CRLF line endings, exports only released or amended final grades, rejects invalid ids, off-scale grades and missing learners, quotes fields containing commas, quotes or line breaks, and neutralises cells starting with =, +, -, @, their full-width forms, tab, carriage return or line feed",
      "POLICY.md explains every rule above to learners in plain language, with at least one worked example per rule, and each worked example also exists as an automated test",
      "The test suite has at least 25 tests, including every test case listed for this project, and runs with a single command documented in README.md",
    ],
    milestones: [
      {
        id: "data-model-and-fixtures",
        title: "Data model and synthetic fixtures",
        description: "Write schema.sql and the JSON fixtures. Decide your status values, flags and integer units (points, basis points, tenths) before writing any calculation code.",
        checks: [
          "schema.sql runs on an empty SQLite database without errors",
          "Inserting a missing entry with points = 0 fails with a CHECK constraint error",
          "UPDATE, DELETE and INSERT OR REPLACE on an existing grade_changes row are rejected by triggers",
          "Fixtures load and include every status listed in the requirements",
        ],
      },
      {
        id: "calculation-engine",
        title: "Tested calculation engine",
        description: "Implement status contributions, late penalties, drop-lowest with extra credit, renormalised weighting, integer rounding and letters, in that pipeline order. Write the boundary and edge-case tests first.",
        checks: [
          "An excused lab is removed from both earned and possible points, while a missing lab counts as zero out of its maximum",
          "A learner with no final project marked gets a renormalised current grade, not a grade with the project as 0%",
          "Drop-lowest removes the lowest percentage even when maximums differ",
          "89.95% earns an A and 89.94% earns a B under the published rounding rule",
        ],
      },
      {
        id: "workflow-and-audit",
        title: "Workflow state machine and audit log",
        description: "Implement the transition table, the guarded transition function, the append-only log and optimistic version checks. Connect them so that every successful transition, mark change or status change appends a log entry.",
        checks: [
          "A marker cannot release a grade, and the attempt throws a clear error",
          "Amending a released grade without a reason is rejected",
          "A save based on a stale version is rejected and the stored mark is unchanged",
          "Replaying the log reproduces every current mark, status and workflow state",
        ],
      },
      {
        id: "export-and-policy",
        title: "SIS export and learner policy",
        description: "Implement the validated CSV export and write POLICY.md for learners. Turn each worked example in the policy into a test.",
        checks: [
          "The export of the fixture data opens correctly in a spreadsheet, with notes containing commas kept in one column",
          "An export containing a draft grade or a learner with no final grade is refused with a list of exceptions",
          "Every rule in POLICY.md has a worked example, and each example has a matching passing test",
        ],
      },
      {
        id: "review-and-readme",
        title: "Review, README and limitations",
        description: "Run the whole suite, review the code against the requirements, and document how to run it, the design decisions and the known limitations.",
        checks: [
          "The documented single command runs all tests and they pass",
          "README.md explains the integer units, the rounding rule and the transition table",
          "README.md lists at least two known limitations or next steps",
        ],
      },
    ],
    testCases: [
      {
        name: "Excused is not zero",
        steps: "Give learner-0042 66 of 80 points on four labs, with no extra credit, and mark the fifth 20-point lab excused; then change it to missing, giving a reason.",
        expected: "The Labs category is 82.5% when the lab is excused and 66.0% when it is missing. The log entry for the change shows the old status excused and the new status missing.",
      },
      {
        name: "Empty category is renormalised",
        steps: "Calculate a current grade for a learner with Quizzes 80% (40 of 50 after the drop) and Labs 87.5% (70 of 80 on four labs, the fifth ungraded, no extra credit) and no Final project marks.",
        expected: "The current grade is 85.0%, not 51.0%, and is labelled as based on 60% of the course weight.",
      },
      {
        name: "Drop-lowest uses percentages",
        steps: "As a separate unit test of the drop-lowest function, not using the CS101 items, pass it items scored 15/20, 8/10 and 30/50 with drop-lowest 1.",
        expected: "The 30/50 item is dropped and the category is 76.7% after rounding for display.",
      },
      {
        name: "Late penalty is capped and clamped",
        steps: "Submit a lab that earned 5 of 20 points 10 days late under a 5% per day policy capped at 30%.",
        expected: "The penalised mark is 0, not -1 (the deduction is 6), and the entry stores raw points 5, points 0, the submission time and extension days 0. Recalculating from those fields and the lab's due date gives 10 days late and the same mark.",
      },
      {
        name: "Boundary rounding",
        steps: "As a unit test of the rounding and letter functions, calculate letters for the fractions 1799/2000 (89.95%) and 8994/10000 (89.94%).",
        expected: "89.95% rounds to 90.0% and earns an A; 89.94% rounds to 89.9% and earns a B.",
      },
      {
        name: "Stale save is rejected",
        steps: "Two tutors read a learner's Final project entry at version 1; the first saves 72; the second then saves 65 based on version 1.",
        expected: "The second save is rejected, the stored mark stays 72 at version 2, and only one change is logged.",
      },
      {
        name: "CSV export escapes and neutralises",
        steps: "Export a learner whose note is \"Incomplete, agreed\" and another whose note starts with =.",
        expected: "The first note is wrapped in double quotes; the second is prefixed with a single quote; every line ends in CRLF.",
      },
    ],
    rubric: [
      {
        criterion: "Data model and constraints",
        levels: {
          excellent: "Statuses, flags and integer units are modelled precisely; the database rejects invalid combinations and edits to the log; fixtures exercise every status.",
          proficient: "The model is sound with minor gaps, such as one missing constraint or a status that is only enforced in code.",
          developing: "Statuses are ambiguous (for example, missing stored as 0), percentages replace points, or the log can be edited.",
        },
      },
      {
        criterion: "Calculation correctness",
        levels: {
          excellent: "Every rule is implemented in a clear pipeline, uses integer arithmetic with one final rounding step, and passes boundary tests on, below and above each boundary.",
          proficient: "Rules are correct for typical cases, with one edge case (such as drop count larger than the item count) unhandled.",
          developing: "Results are wrong for excused work, empty categories, unequal maximums or boundaries, or rounding happens more than once.",
        },
      },
      {
        criterion: "Workflow and audit integrity",
        levels: {
          excellent: "Transitions are table-driven with role and reason guards; every change is logged with old and new values; stale saves are rejected atomically.",
          proficient: "Guards and logging work, but one path (such as bulk release) bypasses a guard or is not logged.",
          developing: "State is held in booleans, released grades can change silently, or concurrent saves overwrite each other.",
        },
      },
      {
        criterion: "Export and integration safety",
        levels: {
          excellent: "The export validates state, completeness, scale and ids, follows RFC 4180, neutralises formula characters and includes only necessary fields.",
          proficient: "The export escapes correctly but misses one validation, such as completeness against the enrolment list.",
          developing: "Fields are joined without escaping, drafts can be exported, or unnecessary personal data is included.",
        },
      },
      {
        criterion: "Learner-facing policy",
        levels: {
          excellent: "POLICY.md is plain, second-person and complete; every rule has a worked example a learner can check; examples match passing tests.",
          proficient: "The policy covers every rule, but some explanations rely on formulas or staff language rather than worked examples.",
          developing: "Rules are missing, examples disagree with the code, or the document is written for staff rather than learners.",
        },
      },
      {
        criterion: "Testing and privacy practice",
        levels: {
          excellent: "At least 25 focused tests cover every listed case and edge cases; all data is synthetic; README documents how to run tests and known limitations.",
          proficient: "Tests cover the listed cases with a few gaps in edge cases; data is synthetic.",
          developing: "Few tests, tests that only cover happy paths, or fixtures that resemble real people.",
        },
      },
    ],
    estimatedMinutes: 360,
    stretch: [
      "Add second marking: store both marks, reconcile them with a discrepancy threshold and a pass-mark boundary rule, and log the outcome",
      "Add anonymous marking with shuffled candidate numbers and a guarded, logged reveal transition",
      "Write a mock LTI AGS score endpoint that validates progress values and ignores out-of-date timestamps",
      "Build an accessible learner view in HTML with a captioned table, text statuses and a 'How this was calculated' panel",
      "Make the change log tamper-evident by storing a hash of the previous entry in each new entry",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "single",
        prompt: "Which gradebook job fails when a learner sees a correct total but cannot tell that two items are still unmarked?",
        options: ["Exporting", "Communicating", "Recording", "Calculating"],
        answer: 1,
        feedback: [
          "Exporting concerns other systems, not this learner's understanding.",
          "Correct: the number is right but lacks the context the learner needs.",
          "The record may be accurate; the problem is presentation.",
          "The calculation may be correct.",
        ],
        explain: "Communicating means presenting results with the context each audience needs to act on them.",
      },
      {
        type: "scenario",
        scenario: "A learner has 90 of 120 points on graded work. A 30-point item is excused, and a 10-point quiz is missing under a missing-as-zero policy.",
        prompt: "What is the learner's points-based percentage?",
        options: ["60.0%", "56.3%", "69.2%", "75.0%"],
        answer: 2,
        feedback: [
          "That does not correspond to any of the rules.",
          "That treats the excused item as zero too: 90 / 160.",
          "Correct: 90 / (120 + 10) = 69.2%. The excused item leaves both sides; the missing quiz adds 10 possible points.",
          "That ignores the missing quiz.",
        ],
        explain: "Excused removes an item entirely; missing adds its maximum to possible points with nothing earned.",
      },
      {
        type: "code",
        language: "sql",
        prompt: "Complete the query so it counts only enrolments that have a grade.",
        code: `SELECT course_id, COUNT(____) AS graded
FROM enrollments
GROUP BY course_id;`,
        accept: ["grade"],
        explain: "COUNT(grade) counts non-NULL grades; COUNT(*) would count every enrolment.",
      },
      {
        type: "scenario",
        scenario: "Weights: Quizzes 25%, Labs 25%, Exam 50%. A learner has Quizzes 80% and Labs 60%. The exam has not been sat.",
        prompt: "What renormalised current grade should the gradebook show?",
        options: ["No grade until the exam", "35%", "50%", "70%"],
        answer: 3,
        feedback: [
          "There is evidence, so a labelled current grade is appropriate.",
          "That treats the empty exam as 0%.",
          "That does not follow from the weights.",
          "Correct: (0.25 × 80 + 0.25 × 60) / 0.5 = 70%.",
        ],
        explain: "Divide by the weights of categories that have something to count.",
      },
      {
        type: "scenario",
        scenario: "A category has six 10-point quizzes and drops the lowest one by percentage. A learner scored 8, 7 and 6. One quiz is excused, and two are missing under a missing-as-zero policy.",
        prompt: "What is the learner's category percentage?",
        options: ["75.0%", "42.0%", "52.5%", "70.0%"],
        answer: 2,
        feedback: [
          "That leaves out both missing quizzes and then drops the 6: 15 / 20. Missing quizzes count as zero, so one of them is the lowest.",
          "That counts the excused quiz as a third zero, then drops one zero: 21 / 50.",
          "Correct: the excused quiz leaves the calculation, one missing zero is dropped, and the other still counts: 21 / 40.",
          "That leaves out both missing quizzes: 21 / 30. Only one of them can be dropped.",
        ],
        explain: "Resolve statuses first: excused leaves and missing becomes zero. Then drop the lowest percentage from what still counts.",
      },
      {
        type: "debug",
        language: "javascript",
        prompt: "This letter function gives a B to a learner on exactly 90.0%. Click the line with the bug.",
        code: `function letterFor(tenths, scale) {
  for (const band of scale) {
    if (tenths > band.minTenths) return band.letter;
  }
  throw new Error("No band");
}`,
        answerLine: 3,
        fix: "    if (tenths >= band.minTenths) return band.letter;",
        explain: "Boundaries are lower limits, so the comparison must be >=.",
      },
      {
        type: "single",
        prompt: "Why does the course recommend computing grades with integers and rounding once at the end?",
        options: [
          "Float sums can land just below a half and round the wrong way",
          "Integers use less memory, which matters for large gradebooks",
          "Rounding is not allowed by most policies until the end of the year",
          "JavaScript stores decimals as text, so arithmetic on them is slow",
        ],
        answer: 0,
        feedback: [
          "Correct: sums such as 75 × 0.1 + 79 × 0.2 + 96 × 0.7 carry tiny representation errors that can move a learner across a boundary.",
          "Memory is not the concern.",
          "Policies almost always define rounding; the point is to do it once, exactly.",
          "JavaScript stores decimals as binary approximations, not text; the approximation is the problem.",
        ],
        explain: "Exact integer arithmetic and a single, named rounding step make boundary outcomes predictable.",
      },
      {
        type: "order",
        prompt: "Put the grade lifecycle states in the order a mark normally passes through them.",
        items: ["draft", "graded", "released", "amended"],
        explain: "A mark is drafted, completed (graded), published (released) and, only if it must change after release, amended.",
      },
      {
        type: "scenario",
        scenario: "Two markers read the same entry at version 3. Marker A saves successfully. Marker B then sends UPDATE ... WHERE ... AND version = 3.",
        prompt: "What happens, and what should the application do?",
        options: [
          "The database locks the row until A logs out",
          "No rows change, and the app asks B to reload",
          "Both marks are kept and averaged automatically by the database",
          "B's save overwrites A's change, because B saved last",
        ],
        answer: 1,
        feedback: [
          "Optimistic concurrency does not hold locks.",
          "Correct: the version is now 4, so the guarded update matches nothing.",
          "Concurrency control detects conflicts; it does not invent marks.",
          "That is the lost update the version check prevents.",
        ],
        explain: "Optimistic concurrency turns a stale save into a detectable no-op that people then resolve.",
      },
      {
        type: "multi",
        prompt: "Which fields should every grade-change log entry contain? Select all that apply.",
        options: [
          "The old and new values",
          "The learner's current course percentage",
          "The reason",
          "Who made the change",
        ],
        answers: [0, 2, 3],
        feedback: [
          "Correct: each entry should explain itself.",
          "A derived total can be recomputed from the entries and would go stale in the log; it is not part of the change.",
          "Correct: reasons are required for changes to existing marks.",
          "Correct: accountability needs an actor.",
        ],
        explain: "Who, when, what, old value, new value and reason, and nothing unnecessary.",
      },
      {
        type: "scenario",
        scenario: "Policy: discrepancy threshold 8, pass mark 40. First mark 37, second mark 41.",
        prompt: "What should happen?",
        options: [
          "Agree at 41",
          "Agree at 37",
          "Escalate: the marks straddle the pass mark",
          "Agree at 39, the average, since the gap is within 8",
        ],
        answer: 2,
        feedback: [
          "The policy does not prefer the higher mark.",
          "The policy does not prefer the first mark.",
          "Correct: a small difference still decides pass or fail, so it needs a human decision.",
          "Averaging would decide pass or fail automatically on a contested pair.",
        ],
        explain: "Pairs that straddle a critical boundary are escalated regardless of the size of the difference.",
      },
      {
        type: "single",
        prompt: "During anonymous marking, a marker suspects plagiarism and needs to know whose script it is. What should happen?",
        options: [
          "The marker looks up the candidate number in the class list",
          "The system reveals every identity on that item at once",
          "The learner's name is added to the script for the rest of marking",
          "The concern goes to the administrator who holds the mapping",
        ],
        answer: 3,
        feedback: [
          "Markers must not be able to derive identity from the class list.",
          "One concern does not justify ending anonymity for every learner.",
          "That breaks anonymity for the marker and for moderators.",
          "Correct: the administrator can act on the concern without returning a name to the marker.",
        ],
        explain: "Anonymous workflows route identity questions to the role that holds the mapping, so marking stays anonymous.",
      },
      {
        type: "fill",
        prompt: "In LTI Assignment and Grade Services, a gradebook column is called a line ____.",
        accept: ["item"],
        explain: "Line items are gradebook columns that tools can read or manage through the line item service.",
      },
      {
        type: "multi",
        prompt: "Which practices make an SIS CSV export safe and correct? Select all that apply.",
        options: [
          "Neutralise text cells that start with =, +, - or @",
          "Quote fields containing commas, quotes or line breaks, doubling inner quotes",
          "Include every rubric comment so the registry has full context",
          "Export only released or amended final grades",
        ],
        answers: [0, 1, 3],
        feedback: [
          "Correct: OWASP's formula-injection guidance.",
          "Correct: RFC 4180 quoting.",
          "Comments are unnecessary personal data for the SIS.",
          "Correct: drafts must never reach the system of record.",
        ],
        explain: "Validate, escape, neutralise and minimise what leaves the gradebook.",
      },
      {
        type: "short",
        prompt: "Explain how need-to-know access and the avoidance of public ranking work together to protect learners, giving one design example of each.",
        modelAnswer: "Need-to-know access limits who can see individual grades: learners see only their own released grades, instructors only their sections, and unknown roles nothing, enforced on the server with default deny. Avoiding public ranking limits what learners learn about each other: instead of a leaderboard, each learner sees their own performance against the rubric, and any class aggregate is suppressed below a minimum group size. Together they keep grades confidential while still giving useful, criterion-referenced feedback.",
        keyPoints: [
          "Role-based, server-side filtering with default deny",
          "Learners see only their own released grades",
          "No leaderboards or sorted class lists",
          "Criterion-referenced feedback and suppressed aggregates",
        ],
      },
    ],
  },
};
