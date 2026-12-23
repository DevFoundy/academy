export default {
  id: "build-an-educational-tool-pilot",
  code: "DFA-0790",
  track: "Educational Technology",
  version: 1,
  status: "published",
  title: "Build an Educational Tool Pilot",
  subtitle: "Design, build, test and evaluate an edtech pilot, end to end",
  summary: "The capstone of the Educational Technology track: find a real teaching problem, design a bounded pilot with pre-registered success criteria, build and test a small tool responsibly, run it with schools, evaluate it honestly and make a go/no-go decision.",
  description: `Most educational technology is never evaluated properly. A tool gets built because someone was excited about it, a few enthusiastic teachers try it, everyone agrees it "went well", and nobody can say whether learners benefited, what it cost, or whether it should continue. This course teaches the alternative: a **pilot**, a small, time-boxed, ethically run trial designed to answer specific questions and end in a clear decision.

You will work through the whole life cycle. You start with discovery, finding a real teaching or learning problem with teachers and learners instead of starting from a solution. You then design the pilot with a logic model, measurable indicators, a risk register and go/no-go criteria written *before* any data arrives. You lay responsible foundations (a mini data protection impact assessment, WCAG 2.2 AA accessibility requirements, safeguarding, consent and procurement), then build a lean, tested tool with a minimal event-logging plan and feature flags. You run the pilot in real school timetables, evaluate it with mixed methods (including effect sizes computed carefully and qualitative coding), decide against your pre-registered criteria, and report honestly to teachers, leaders and funders.

The course integrates the whole Educational Technology track and links back to sibling courses rather than re-teaching them: [Privacy-Aware Learning Analytics](#/course/privacy-aware-learning-analytics) and [Adaptive Learning Prototype Design](#/course/adaptive-learning-prototype-design) are recommended companions. Many lessons include runnable JavaScript or Python exercises that build the working parts of a pilot toolkit: risk scoring, indicator checks, an event validator, feature flags, a practice engine, data-quality checks, Cohen's d and Cohen's kappa. All learner data in this course is synthetic. If your web development is rusty, [JavaScript Fundamentals](#/course/javascript-fundamentals), [HTML and CSS Foundations](#/course/html-css-foundations) and [Git and GitHub](#/course/git-and-github) are good preparation.

The capstone is the largest project in the track. You design, build, test and evaluate a small educational tool pilot (with real participants only where you have ethical approval, otherwise as a rigorous simulation with synthetic data) and finish with a pilot report and a go/no-go recommendation.`,
  school: "education",
  level: "advanced",
  audience: "Developers, learning technologists, teachers who code and edtech founders who want to take a small educational tool from idea to an honest, evidence-based decision.",
  updated: "2026-12",
  tags: [
    "edtech",
    "pilot",
    "logic model",
    "theory of change",
    "evaluation",
    "effect size",
    "cohen's d",
    "dpia",
    "wcag 2.2",
    "safeguarding",
    "feature flags",
    "usability testing",
    "mixed methods",
    "go/no-go",
    "pilot report",
  ],
  skills: [
    "Run discovery research with educators and learners and write an evidence-based problem statement",
    "Design a pilot with a logic model, measurable indicators, a risk register and pre-registered go/no-go criteria",
    "Produce a mini-DPIA, accessibility requirements and a safeguarding and consent plan for a school pilot",
    "Build and test a lean pilot tool with minimal event logging and feature flags",
    "Evaluate a pilot with mixed methods, effect sizes, fidelity measures and qualitative coding",
    "Make and communicate an honest go, iterate or stop decision to different audiences",
  ],
  objectives: [
    "Write a problem statement for a teaching or learning problem, supported by triangulated evidence from interviews and observation",
    "Design a pilot logic model with indicators, thresholds, a scored risk register and a go/no-go criteria document written before data collection",
    "Audit a pilot's data flows, accessibility and safeguarding arrangements against a mini-DPIA, WCAG 2.2 AA and a consent plan",
    "Implement and test a core pilot feature, an event-logging plan and feature flags in JavaScript",
    "Calculate and interpret effect sizes, design effects and inter-rater agreement on synthetic pilot data without overclaiming",
    "Evaluate pilot evidence against pre-registered criteria and recommend go, iterate or stop with a sustainability and exit plan",
    "Write a pilot report that states limitations honestly and adapts its message for teachers, leaders and funders",
  ],
  prerequisites: {
    courses: [
      "learning-platform-basics",
      "digital-classroom-accessibility",
      "learning-event-data-models",
      "educational-app-usability-testing",
    ],
    knowledge: [
      "Building small web apps with HTML, CSS and JavaScript (see JavaScript Fundamentals, HTML and CSS Foundations and Git and GitHub if you need a refresher)",
      "Reading short Python scripts that use lists, dictionaries and the statistics module",
      "Basic descriptive statistics: mean, standard deviation and percentages",
    ],
  },
  resources: [
    {
      title: "Web Content Accessibility Guidelines (WCAG) 2.2",
      url: "https://www.w3.org/TR/WCAG22/",
      note: "W3C Recommendation; the AA level is the usual target for a school pilot",
    },
    {
      title: "What's new in WCAG 2.2",
      url: "https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/",
      note: "W3C WAI summary of the nine success criteria added in 2.2",
    },
    {
      title: "Data protection impact assessments (ICO)",
      url: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/data-protection-impact-assessments-dpias/",
      note: "UK regulator's guidance on when and how to carry out a DPIA",
    },
    {
      title: "GDPR Article 35: Data protection impact assessment",
      url: "https://gdpr-info.eu/art-35-gdpr/",
      note: "The legal text behind DPIAs",
    },
    {
      title: "Student Privacy Policy Office (US Department of Education)",
      url: "https://studentprivacy.ed.gov/",
      note: "FERPA guidance and resources for schools and vendors",
    },
    {
      title: "Learning Tools Interoperability (1EdTech)",
      url: "https://www.1edtech.org/standards/lti",
      note: "The LTI standard for launching tools from a learning platform",
    },
    {
      title: "Feature Toggles (aka Feature Flags)",
      url: "https://martinfowler.com/articles/feature-toggles.html",
      note: "Pete Hodgson's article on toggle types and managing toggle debt",
    },
    {
      title: "What Works Clearinghouse",
      url: "https://ies.ed.gov/ncee/wwc/",
      note: "US Institute of Education Sciences reviews of education research and its evidence standards",
    },
    {
      title: "Preregistration (Center for Open Science)",
      url: "https://www.cos.io/initiatives/prereg",
      note: "Why and how to register analysis plans before seeing data",
    },
    {
      title: "BERA Ethical Guidelines for Educational Research (fifth edition, 2024)",
      url: "https://www.bera.ac.uk/publication/ethical-guidelines-for-educational-research-fifth-edition-2024",
      note: "British Educational Research Association guidance on consent, children and harm",
    },
  ],
  glossary: [
    {
      term: "Pilot",
      definition: "A small, time-boxed trial of a tool in real settings, designed to answer specific questions and end in a decision.",
    },
    {
      term: "Solutionism",
      definition: "Starting from a technology and looking for a problem it can solve, instead of starting from a real, evidenced need.",
    },
    {
      term: "Job story",
      definition: "A need written as \"When [situation], I want to [motivation], so I can [outcome]\", focused on context rather than personas.",
    },
    {
      term: "Problem statement",
      definition: "A concise description of who has a problem, when it happens, what it costs and what evidence supports it.",
    },
    {
      term: "Logic model",
      definition: "A diagram or table linking a programme's inputs, activities, outputs and outcomes, with the assumptions between them.",
    },
    {
      term: "Theory of change",
      definition: "An explanation of how and why an intervention is expected to lead to its intended outcomes.",
    },
    {
      term: "Indicator",
      definition: "A measurable signal, with a data source and a threshold, that shows whether an outcome or output has been reached.",
    },
    {
      term: "Risk register",
      definition: "A list of risks with likelihood, impact, owner, mitigation and a trigger for action.",
    },
    {
      term: "Go/no-go criteria",
      definition: "Decision rules, written before data collection, that say what results lead to continuing, iterating or stopping.",
    },
    {
      term: "DPIA",
      definition: "Data protection impact assessment: a structured process to identify and reduce the privacy risks of processing personal data.",
    },
    {
      term: "Data minimisation",
      definition: "Collecting only the personal data that is adequate, relevant and necessary for a stated purpose.",
    },
    {
      term: "Pseudonymous identifier",
      definition: "An identifier such as learner-0042 that replaces a name, with the lookup key held separately and securely.",
    },
    {
      term: "Feature flag",
      definition: "A configuration switch that turns a feature on or off for some users or sites without deploying new code.",
    },
    {
      term: "Kill switch",
      definition: "A feature flag that disables a feature everywhere immediately when something goes wrong.",
    },
    {
      term: "Small-cell suppression",
      definition: "Hiding counts below a threshold (for example fewer than 5) so that individuals cannot be identified from aggregate reports.",
    },
    {
      term: "Implementation fidelity",
      definition: "The degree to which a pilot was delivered as intended, including adherence, dosage, quality and participant responsiveness.",
    },
    {
      term: "Effect size",
      definition: "A standardised measure of the size of a difference, such as Cohen's d, that does not depend on sample size.",
    },
    {
      term: "Cohen's d",
      definition: "The difference between two group means divided by their pooled standard deviation.",
    },
    {
      term: "Hedges' g",
      definition: "Cohen's d multiplied by a small-sample correction factor that reduces its upward bias.",
    },
    {
      term: "Design effect",
      definition: "The factor, 1 + (m - 1) x ICC, by which clustering inflates variance and shrinks the effective sample size.",
    },
    {
      term: "Cohen's kappa",
      definition: "A measure of agreement between two coders that corrects for the agreement expected by chance.",
    },
    {
      term: "Novelty effect",
      definition: "A temporary boost in engagement or performance caused by something being new rather than by its lasting value.",
    },
    {
      term: "Pre-registration",
      definition: "Publicly or internally recording hypotheses, measures and decision rules before seeing outcome data.",
    },
    {
      term: "Total cost of ownership",
      definition: "All the costs of running a tool over its life, including licences, hosting, support, training and staff time.",
    },
  ],
  modules: [
    {
      id: "discovery",
      title: "Discovery: find a real problem",
      summary: "Find a genuine teaching or learning problem with educators and learners, avoid solutionism, and write a problem statement backed by triangulated evidence.",
      lessons: [
        {
          id: "start-with-the-problem",
          title: "Start with the problem, not the product",
          objectives: [
            "Explain why solution-first edtech projects tend to fail in classrooms",
            "Distinguish evidence about a problem from assumptions about a solution",
            "Identify the stakeholders whose problem a school pilot must understand",
          ],
          body: `Educational technology has a long history of tools that worked in a demo and disappeared within a year. Very often the cause is not bad engineering. It is that the tool answered a question nobody in the classroom was asking. The habit of starting from a technology and looking for somewhere to apply it is sometimes called **solutionism**, and it is the first thing a pilot has to guard against.

## Why solution-first projects fail

A solution-first project starts with a sentence like "we should build an AI tutor" or "students need a gamified app". Everything that follows is shaped by that choice. Interviews turn into sales conversations ("Would you use an app that...?"), polite teachers say yes, and the team builds. When the tool reaches a real classroom, it collides with constraints nobody asked about: a 50-minute lesson, 30 shared laptops that take five minutes to log in, a scheme of work that is already full, and a teacher who must justify every minute to their head of department.

A problem-first project starts with a sentence like "Year 7 teachers say they cannot find out which pupils misunderstood fractions until the end-of-unit test". That sentence can be tested. You can ask whether it is true, how often it happens, who it affects and what it costs. Only once you understand the problem do you ask whether technology is even the right response. Sometimes it is not: a change of routine, a paper exit ticket or a timetable adjustment can solve the problem more cheaply than any software.

## Who has the problem?

A school pilot has more stakeholders than most software projects, and each sees a different problem:

| Stakeholder | What they care about | What they can tell you |
|---|---|---|
| Learners | Understanding, confidence, fairness, not being embarrassed | What is confusing, boring or stressful |
| Teachers | Workload, lesson time, behaviour, curriculum coverage | Where learning breaks down and what they already try |
| School leaders | Outcomes, cost, staff time, risk, inspection | Priorities, budget, what counts as success |
| Parents and carers | Safety, privacy, screen time, progress | Home context, device access, concerns |
| IT and data protection staff | Security, devices, networks, legal duties | What can actually be installed and approved |

You do not have to solve everyone's problem, but you do have to know who you are serving and who can stop you.

:::example Reframing a solution into a problem
A small team arrives with the idea: "An adaptive app for fractions practice." Instead of building it, they rewrite the idea as questions:

1. **Who struggles, and when?** Year 7 pupils, in the first weeks of the fractions unit.
2. **How do teachers find out now?** Marked homework, returned a week later, and the end-of-unit test.
3. **What does the delay cost?** Misconceptions such as "add the numerators and add the denominators" harden before anyone corrects them.
4. **What have teachers already tried?** Mini whiteboards, which work but leave no record, and online quizzes that pupils could guess through.

The idea is still on the table, but the problem is now "teachers learn about misconceptions too late to act on them". That problem might be solved by an app, by better use of mini whiteboards, or by a five-question exit ticket. Discovery decides which.
:::

## Evidence versus assumption

During discovery, keep two lists apart. **Evidence** is something you observed or were told by someone with direct experience: "In two of three lessons observed, the teacher marked homework from the previous week." **Assumptions** are beliefs you have not yet checked: "Pupils will enjoy practising on their phones." Assumptions are not bad; every design rests on them. They become dangerous when they are treated as facts and never tested.

:::warning Common mistake
Asking people whether they like your idea is not discovery. "Would you use an app that gives instant feedback?" invites a polite yes and tells you nothing about behaviour. Ask about the past instead: "Tell me about the last time you found out a class had misunderstood something. What did you do next?"
:::

## Real-world application

Many school districts and academy trusts now ask edtech suppliers to state the problem a product addresses and the evidence for it before they will consider a pilot. A team that can show a clear, evidenced problem statement, written with teachers rather than for them, starts its approval conversations with far more credibility than one that arrives with a feature list. The rest of this course builds on that problem statement: the pilot goals, the indicators, the logging plan and the final go/no-go decision all trace back to it.`,
          keyTerms: [
            {
              term: "Solutionism",
              definition: "Starting from a technology and searching for a problem it might solve, instead of starting from an evidenced need.",
            },
            {
              term: "Stakeholder",
              definition: "Anyone who is affected by, or can affect, the pilot: learners, teachers, leaders, families, IT and data protection staff.",
            },
            {
              term: "Assumption",
              definition: "A belief the design depends on that has not yet been checked against evidence.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "From discovery notes to a problem statement",
            prompt: `A discovery team has written these notes about Year 7 fractions teaching:

1. In 3 of 4 observed lessons, homework was returned at least a week after it was set.
2. Two teachers described finding the same misconception in the end-of-unit test for several pupils.
3. Pupils will practise more if they earn badges.
4. Teachers will check a dashboard every evening.
5. A pupil said she stopped asking questions in class because she did not want to look slow.
6. An app will be quicker than mini whiteboards.

First, label each note as **evidence about the problem** or an **untested assumption about a solution**, with a few words on why. Then draft a problem statement of two or three sentences that says who has the problem, when it happens and what it costs, uses only the evidence, and leaves room for a non-technical solution.`,
            guidance: `A strong response:

- labels notes 1, 2 and 5 as **evidence** (observed, or first-hand accounts of what happened) and notes 3, 4 and 6 as **assumptions** (predictions about how people will behave with a tool that does not exist yet)
- names **who** has the problem (Year 7 pupils and their maths teachers) and **when** (during the fractions unit, between practice and the end-of-unit test)
- states **what the delay costs**: pupils practise the wrong method, and some stop asking questions, so the teacher learns of the problem even later
- uses only the evidence, with **no product or feature** in the statement, so a paper exit ticket or a change of routine could also solve it
- ideally names one thing that is **still unknown**`,
            keyPoints: [
              "Sorts notes 1, 2 and 5 as evidence and 3, 4 and 6 as assumptions, with reasons",
              "Names who has the problem and when it happens",
              "States what the delay costs learners or teachers",
              "Uses only evidence and names no product or feature",
              "Leaves room for a non-technical solution",
            ],
            modelAnswer: `**Evidence:** note 1 (observed in lessons), note 2 (teachers' first-hand accounts) and note 5 (a pupil's own account). **Assumptions:** notes 3, 4 and 6, which predict how people would behave with a tool that does not exist yet.

**Problem statement:** Year 7 maths teachers often find out that several pupils share a fractions misconception only when homework comes back a week or more later, or at the end-of-unit test. By then pupils have practised the wrong method, and some pupils who are unsure stop asking questions in class, so the teacher hears about the problem even later. We do not yet know how quickly teachers could act on earlier information.`,
          },
          check: [
            {
              type: "single",
              prompt: "Which discovery question is most likely to produce useful evidence?",
              options: [
                "Tell me about the last time you discovered a class had misunderstood a topic. What happened next?",
                "How much would your school be willing to pay each year for a tool that gave you faster feedback on pupils?",
                "Would you use an app that shows you which pupils are struggling, if it were free and easy to set up?",
                "Do you think technology could help with marking?",
              ],
              answer: 0,
              feedback: [
                "Correct: it asks about a specific past event, which reveals real behaviour and constraints.",
                "Pricing comes much later. It also assumes a tool is the answer.",
                "This is a leading, hypothetical question. People tend to say yes to be polite.",
                "This asks for an opinion about a solution, not for evidence about the problem.",
              ],
              explain: "Questions about specific past behaviour reveal what actually happens. Hypothetical questions about your idea mostly reveal politeness.",
            },
            {
              type: "scenario",
              scenario: "A founder says: \"We already know the problem. Students are bored, so we are building a game. We just need schools to pilot it.\"",
              prompt: "What is the most useful response?",
              options: [
                "Build a smaller game first and see if teachers like it",
                "Treat \"students are bored\" as an assumption and find out when and why disengagement happens",
                "Start the pilot immediately, because enthusiasm from schools will confirm that the problem is real and worth solving",
                "Survey students asking whether they would like a game",
              ],
              answer: 1,
              feedback: [
                "Building a smaller version still starts from the solution rather than the problem.",
                "Correct: the claimed problem is untested, and the solution may not match its real cause.",
                "A pilot of an unvalidated idea mostly measures novelty and politeness.",
                "Students saying they would like a game is not evidence that boredom is the cause of poor learning.",
              ],
              explain: "\"Students are bored\" may be true, but its causes and contexts are unknown. Discovery tests the problem before the team commits to a solution.",
            },
          ],
          takeaways: [
            "Solution-first projects collide with classroom constraints nobody asked about.",
            "Write the problem as something testable: who, when, what it costs.",
            "Keep evidence and assumptions in separate lists, and test the assumptions.",
            "Technology is one possible response to a problem, not the starting point.",
          ],
        },
        {
          id: "discovery-interviews-and-observation",
          title: "Interviews, observation and job stories",
          objectives: [
            "Plan discovery interviews that ask about past behaviour rather than hypothetical use",
            "Run a classroom observation with consent and minimal, de-identified notes",
            "Write job stories that capture the situation, motivation and outcome of a need",
          ],
          body: `Discovery research in schools uses two main methods: **interviews**, which tell you what people think and remember, and **observation**, which shows you what actually happens. Each corrects the other. Teachers often underestimate how long routine tasks take, and observers often misread what they see without the teacher's explanation. You need both.

## Interviews that reveal behaviour

A discovery interview is not a pitch and not a survey read aloud. It is a guided conversation about recent, concrete experiences. A short guide keeps you on track:

1. **Context.** "Walk me through a typical fractions lesson with this class."
2. **Recent event.** "Think about the last time you realised several pupils had the same misconception. How did you find out?"
3. **Current workaround.** "What did you do about it? How long did that take?"
4. **Cost.** "What happens if you don't catch it?"
5. **Constraints.** "What would make any new routine impossible in your classroom?"

Follow-ups such as "Can you give me an example?" and "What happened next?" do more work than any prepared question. Avoid leading questions ("Wouldn't it be useful if...?"), double-barrelled questions ("Is the feedback slow and unhelpful?") and hypotheticals about your idea.

Interviewing **learners** needs extra care. Children may say what they think an adult wants to hear, and there is a clear power imbalance. Talk to them in pairs or small groups in a familiar space, with a member of school staff aware of the session, use simple language, and make it genuinely easy to say "I don't want to answer that". Before any interview with pupils, agree with the school what consent from parents or carers is needed, and ask each pupil for their own assent (see the safeguarding and consent lesson).

## Observation with consent

Observing a lesson is a privilege, not a right. Agree the purpose with the teacher, follow the school's visitor and safeguarding procedures, and make sure families have been informed in the way the school requires. Then collect as little as possible:

- Take **written field notes**, not video or audio, unless you have a specific need and explicit consent for it.
- Record **what happens**, not judgements about individuals.
- Never write pupils' names. Use positions or neutral labels such as "pupil A (front table)".
- Note **times**: how long did logging in, handing out sheets or marking take?

A structured note template helps you compare lessons later. Here is one de-identified observation record stored as JSON:

\`\`\`json
{
  "observationId": "obs-02",
  "site": "school-B",
  "date": "2026-10-14",
  "lessonFocus": "adding fractions",
  "consent": { "teacher": true, "schoolNotice": true },
  "events": [
    { "minute": 3, "note": "Teacher returns homework set 8 days earlier" },
    { "minute": 11, "note": "Pupil A adds numerators and denominators; not noticed until minute 32" },
    { "minute": 40, "note": "Mini whiteboards used; teacher scans 28 boards in about 40 seconds; nothing recorded" }
  ],
  "identifiers": "none recorded"
}
\`\`\`

Notice what is absent: no names, no photos, no judgements about ability. The record still contains the evidence that matters: feedback delay, an uncorrected misconception and a workaround that leaves no record.

## Job stories

Personas ("Sarah, 34, maths teacher, loves technology") often encourage stereotypes. **Job stories** focus on the situation instead. The format is:

> When [situation], I want to [motivation], so I can [expected outcome].

:::example From notes to a job story
Interview and observation notes from three schools all mention marked homework returning a week late and misconceptions surfacing in the end-of-unit test. The team writes:

> When I start the second lesson of a new fractions topic, I want to know which misconceptions are common in this class, so I can reteach them before they harden.

The story names the moment (the second lesson), the motivation (knowing which misconceptions are common) and the outcome (reteaching in time). It says nothing about apps, dashboards or AI. Several solutions could satisfy it, and the pilot can compare them.
:::

:::warning Common mistake
Recording a lesson "just in case" collects far more personal data than discovery needs, including images of children who never agreed to take part. If you cannot explain exactly why you need a recording and how you will protect and delete it, take written notes instead.
:::

## How many is enough?

Discovery is not a statistical survey. You are looking for patterns, not percentages. Interviewing five to eight teachers across at least two or three schools, plus a few lesson observations and some small-group conversations with learners, usually reveals the main patterns. Stop when new sessions mostly repeat what you have heard, and make sure you have deliberately included sceptical teachers and schools with weaker infrastructure, not only the enthusiasts who volunteered first.`,
          keyTerms: [
            {
              term: "Discovery interview",
              definition: "A conversation about recent, concrete experiences that reveals behaviour, workarounds and constraints.",
            },
            {
              term: "Field notes",
              definition: "Written, de-identified records of what was observed, with times, instead of recordings.",
            },
            {
              term: "Job story",
              definition: "A need written as \"When [situation], I want to [motivation], so I can [outcome]\".",
            },
            {
              term: "Leading question",
              definition: "A question that suggests the answer the interviewer wants, such as \"Wouldn't it be useful if...?\".",
            },
          ],
          exercise: {
            type: "classify",
            title: "Strong or weak discovery questions",
            prompt: "Sort each interview question into a strong discovery question or a weak one (leading, hypothetical or double-barrelled).",
            categories: ["Strong discovery question", "Weak question"],
            items: [
              {
                text: "When did you last change a lesson plan because of what pupils got wrong? What did you change?",
                category: "Strong discovery question",
              },
              {
                text: "Wouldn't instant feedback save you a lot of time?",
                category: "Weak question",
              },
              {
                text: "Walk me through what happens between setting homework and returning it.",
                category: "Strong discovery question",
              },
              {
                text: "Is the current marking process slow and frustrating?",
                category: "Weak question",
              },
              {
                text: "If we built an app, how often would your class use it?",
                category: "Weak question",
              },
              {
                text: "What have you already tried to find out about misconceptions earlier? What happened?",
                category: "Strong discovery question",
              },
            ],
            explain: "Strong questions ask about specific past behaviour and workarounds. Weak questions lead the answer, ask about two things at once, or ask people to predict how they would use something that does not exist.",
          },
          check: [
            {
              type: "multi",
              prompt: "You are planning a classroom observation for discovery. Which practices are appropriate? Select all that apply.",
              options: [
                "Video the lesson in case something interesting happens",
                "Agree the purpose with the teacher and follow the school's visitor procedures",
                "Record times for routine tasks such as logging in",
                "Use neutral labels such as \"pupil A\" instead of names",
                "Ask the teacher to point out the pupils who struggle most so you can note their names",
              ],
              answers: [1, 2, 3],
              feedback: [
                "No: a recording \"just in case\" collects images of children without a specific purpose or consent.",
                "Yes: observation depends on the teacher's agreement and the school's safeguarding rules.",
                "Yes: timings are useful, non-personal evidence about classroom constraints.",
                "Yes: discovery does not need names, so do not collect them.",
                "No: discovery is about the classroom problem, not individual pupils, so names add risk without adding evidence.",
              ],
              explain: "Collect the least data that answers your discovery questions, with consent and the school's procedures, and avoid recordings unless they are necessary and agreed.",
            },
            {
              type: "single",
              prompt: "Which is a well-formed job story?",
              options: [
                "Ms Okafor is a 34-year-old maths teacher who likes technology",
                "The app sends push notifications to pupils when a check is due",
                "When I start the second lesson of a new topic, I want to see which misconceptions are common, so I can reteach them before they harden",
                "As a teacher, I want a dashboard with charts",
              ],
              answer: 2,
              feedback: [
                "This is a persona description, not a need.",
                "This is a requirement for a particular solution.",
                "Correct: it names a situation, a motivation and an outcome, without prescribing a solution.",
                "This names a feature, not the situation or the outcome the teacher needs.",
              ],
              explain: "Job stories describe the situation, motivation and outcome, which leaves room for different solutions.",
            },
          ],
          takeaways: [
            "Interviews reveal beliefs and memories; observation reveals behaviour. Use both.",
            "Ask about recent, specific events and follow up with \"What happened next?\".",
            "Observe with consent, follow the school's procedures and take de-identified written notes.",
            "Job stories capture situation, motivation and outcome without prescribing a solution.",
          ],
        },
        {
          id: "problem-statement-with-evidence",
          title: "Synthesise findings into a problem statement",
          objectives: [
            "Code discovery notes into themes and check how many independent sources support each",
            "Apply triangulation to decide which themes are strong enough to act on",
            "Write a problem statement that states who, when, cost, evidence and unknowns",
          ],
          body: `After a few weeks of discovery you have a pile of interview notes, observation records, documents and conversations. Synthesis turns that pile into a short, defensible claim about the problem. The goal is not to prove your hunch right; it is to see which patterns the evidence actually supports.

## From notes to themes

Start by breaking notes into small observations, one per sticky note or spreadsheet row, each tagged with its **source** ("interview-03") and **source type** (interview, observation, artefact such as a homework export or scheme of work). Then group similar observations into **themes**. This is often called affinity mapping. Name each theme as a statement about the problem, such as "feedback arrives too late to act on", not as a topic like "feedback".

## Triangulation

A theme mentioned by one enthusiastic teacher is a lead, not a finding. **Triangulation** means looking for support from several independent sources and, ideally, several kinds of evidence. A theme raised in interviews, visible in observations and confirmed by an artefact is much stronger than one that appears ten times in a single long interview.

Two rules make the count honest:

- **Count distinct sources, not mentions.** If interview-01 mentions late feedback four times, that is still one source.
- **Prefer more than one source type.** Interviews alone tell you what people say. Pair them with observation or artefacts.

This is easy to compute once notes are structured:

\`\`\`javascript
const notes = [
  { source: "interview-01", sourceType: "interview", theme: "feedback arrives too late" },
  { source: "interview-01", sourceType: "interview", theme: "feedback arrives too late" },
  { source: "obs-02", sourceType: "observation", theme: "feedback arrives too late" },
  { source: "interview-05", sourceType: "interview", theme: "pupils want games" },
];

function sourceCount(notes, theme) {
  const sources = new Set(notes.filter((n) => n.theme === theme).map((n) => n.source));
  return sources.size;
}

console.log(sourceCount(notes, "feedback arrives too late")); // 2, not 3
\`\`\`

The repeated mention from interview-01 counts once. In the exercise you will extend this into a full triangulation check.

## Writing the problem statement

A good problem statement is short enough to read aloud and specific enough to test. Include:

1. **Who** has the problem, and in what setting.
2. **When** it happens.
3. **What it costs** learners or teachers.
4. **The evidence**, summarised with sources.
5. **What you do not yet know.**

:::example A problem statement with evidence
**Problem.** In Year 7 maths at three schools (synthetic case), teachers usually find out about common fractions misconceptions one to two weeks after they appear, through returned homework or the end-of-unit test. By then, pupils have practised the wrong method, and reteaching takes lesson time teachers say they do not have.

**Evidence.** Seven of eight teacher interviews described late discovery of misconceptions. In three of four observed lessons, homework was returned at least a week after it was set. A homework export (anonymised, provided by school A) showed a median turnaround of nine days. Mini whiteboards gave instant information in two observed lessons but left no record.

**Unknowns.** Whether earlier information would change what teachers do in the next lesson; whether pupils with limited home internet access could take part in any out-of-class practice; how much teacher time any new routine would need.
:::

The unknowns matter as much as the claims. They become the questions your pilot is designed to answer.

:::warning Common mistake
Sneaking the solution into the problem statement: "Teachers lack an adaptive practice app." Nobody lacks a specific product. Write the problem so that a non-technical solution could, in principle, solve it. If your tool is the best answer, the pilot will show it.
:::

## Checking your statement with participants

Before moving on, take the draft statement back to a few of the teachers you interviewed. Ask: "Is this accurate? What is missing? What is overstated?" This step, sometimes called member checking, catches misreadings and builds the trust you will need when you ask the same teachers to join a pilot. Record what changed and why. A problem statement that teachers recognise as their own is the foundation for everything in the next module.`,
          keyTerms: [
            {
              term: "Affinity mapping",
              definition: "Grouping small observations from research into themes based on their similarity.",
            },
            {
              term: "Triangulation",
              definition: "Checking a finding against several independent sources and, ideally, several types of evidence.",
            },
            {
              term: "Problem statement",
              definition: "A short claim about who has a problem, when, what it costs, the evidence for it and what is still unknown.",
            },
            {
              term: "Member checking",
              definition: "Sharing a draft finding with participants to check that it represents their experience accurately.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Triangulate discovery themes",
            prompt: `Each note has a \`source\`, a \`sourceType\` and a \`theme\`. Write \`triangulate(notes, minSources)\` that returns the themes strong enough to act on.

A theme qualifies when it is supported by **at least \`minSources\` distinct sources** and **at least 2 distinct source types**. Return an array of objects \`{ theme, sources, types }\`, where \`sources\` and \`types\` are the distinct counts. Sort by \`sources\` descending, then by theme name alphabetically.`,
            starter: `const notes = [
  { source: "interview-01", sourceType: "interview", theme: "feedback arrives too late" },
  { source: "interview-01", sourceType: "interview", theme: "feedback arrives too late" },
  { source: "interview-03", sourceType: "interview", theme: "feedback arrives too late" },
  { source: "obs-02", sourceType: "observation", theme: "feedback arrives too late" },
  { source: "export-a", sourceType: "artefact", theme: "feedback arrives too late" },
  { source: "interview-02", sourceType: "interview", theme: "homework not completed" },
  { source: "interview-04", sourceType: "interview", theme: "homework not completed" },
  { source: "export-a", sourceType: "artefact", theme: "homework not completed" },
  { source: "interview-05", sourceType: "interview", theme: "pupils want games" },
  { source: "interview-06", sourceType: "interview", theme: "pupils want games" },
  { source: "obs-01", sourceType: "observation", theme: "login takes too long" },
  { source: "obs-02", sourceType: "observation", theme: "login takes too long" },
];

function triangulate(notes, minSources) {
  // Count distinct sources and source types per theme,
  // keep themes that meet both rules, then sort.
  return [];
}`,
            solution: `const notes = [
  { source: "interview-01", sourceType: "interview", theme: "feedback arrives too late" },
  { source: "interview-01", sourceType: "interview", theme: "feedback arrives too late" },
  { source: "interview-03", sourceType: "interview", theme: "feedback arrives too late" },
  { source: "obs-02", sourceType: "observation", theme: "feedback arrives too late" },
  { source: "export-a", sourceType: "artefact", theme: "feedback arrives too late" },
  { source: "interview-02", sourceType: "interview", theme: "homework not completed" },
  { source: "interview-04", sourceType: "interview", theme: "homework not completed" },
  { source: "export-a", sourceType: "artefact", theme: "homework not completed" },
  { source: "interview-05", sourceType: "interview", theme: "pupils want games" },
  { source: "interview-06", sourceType: "interview", theme: "pupils want games" },
  { source: "obs-01", sourceType: "observation", theme: "login takes too long" },
  { source: "obs-02", sourceType: "observation", theme: "login takes too long" },
];

function triangulate(notes, minSources) {
  const byTheme = {};
  for (const n of notes) {
    if (!byTheme[n.theme]) byTheme[n.theme] = { sources: new Set(), types: new Set() };
    byTheme[n.theme].sources.add(n.source);
    byTheme[n.theme].types.add(n.sourceType);
  }
  const result = [];
  for (const theme of Object.keys(byTheme)) {
    const sources = byTheme[theme].sources.size;
    const types = byTheme[theme].types.size;
    if (sources >= minSources && types >= 2) result.push({ theme, sources, types });
  }
  result.sort((a, b) => b.sources - a.sources || a.theme.localeCompare(b.theme));
  return result;
}`,
            tests: [
              {
                name: "two themes meet the rules with minSources 3",
                check: "triangulate(notes, 3).length === 2",
              },
              {
                name: "strongest theme first, with 4 distinct sources and 3 types",
                check: "triangulate(notes, 3)[0].theme === 'feedback arrives too late' && triangulate(notes, 3)[0].sources === 4 && triangulate(notes, 3)[0].types === 3",
              },
              {
                name: "repeated mentions from one source count once",
                check: "triangulate([{source:'a',sourceType:'interview',theme:'x'},{source:'a',sourceType:'interview',theme:'x'},{source:'b',sourceType:'observation',theme:'x'}], 2)[0].sources === 2",
              },
              {
                name: "themes from a single source type are excluded",
                check: "triangulate([{source:'a',sourceType:'interview',theme:'y'},{source:'b',sourceType:'interview',theme:'y'},{source:'c',sourceType:'interview',theme:'y'}], 2).length === 0",
              },
              {
                name: "ties are sorted alphabetically",
                check: "triangulate([{source:'a',sourceType:'interview',theme:'zeta'},{source:'b',sourceType:'artefact',theme:'zeta'},{source:'c',sourceType:'interview',theme:'alpha'},{source:'d',sourceType:'artefact',theme:'alpha'}], 2).map(t => t.theme).join(',') === 'alpha,zeta'",
              },
            ],
            hints: [
              "Use one Set for sources and one Set for source types per theme; a Set ignores duplicates.",
              "After counting, filter with sources >= minSources && types >= 2.",
              "Sort with (a, b) => b.sources - a.sources || a.theme.localeCompare(b.theme).",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "One teacher mentions \"pupils forget their passwords\" eleven times in a 40-minute interview. No other source mentions it. How strong is this theme?",
              options: [
                "Proven, and ready to act on straight away",
                "A well-established theme across the interview data",
                "Irrelevant, and safe to set aside in the analysis",
                "A lead worth checking, supported by one source",
              ],
              answer: 3,
              feedback: [
                "One teacher's account, however expert, is a single source; corroborate it in other interviews or observations before acting on it.",
                "It isn't established across the data: all eleven mentions come from one person, so this is still one source.",
                "Logins can matter a great deal for classroom feasibility, so do not dismiss the theme; check it with other sources.",
                "Correct: count distinct sources. One source is a lead to check in other interviews or observations.",
              ],
              explain: "Triangulation counts independent sources and types of evidence, not the number of times something is said.",
            },
          ],
          takeaways: [
            "Break notes into tagged observations and group them into themes phrased as problem statements.",
            "Count distinct sources and source types, not mentions, before treating a theme as a finding.",
            "A problem statement names who, when, cost, evidence and unknowns, and leaves room for non-technical solutions.",
            "Check the draft with participants before designing the pilot.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A district technology lead says: \"We have a budget for a VR headset pilot. Find a subject where it could help.\"",
            prompt: "What is the main risk in this framing?",
            options: [
              "It is solution-first, so the pilot may test the headsets rather than a real teaching problem",
              "VR headsets cost too much for most school budgets",
              "The district lead should not be involved in pilots",
              "There is no risk if teachers volunteer",
            ],
            answer: 0,
            feedback: [
              "Correct: starting from the technology invites solutionism; discovery should come first.",
              "Cost is a real question, but the framing problem exists whatever the price.",
              "Leaders are important stakeholders; the issue is the order of decisions, not their involvement.",
              "Volunteer enthusiasm does not create a real problem for the tool to solve.",
            ],
            explain: "When the technology is fixed before the problem is known, the project looks for somewhere to apply it, which is the definition of solutionism.",
          },
          {
            type: "multi",
            prompt: "Which of these make a discovery interview with learners more ethical and more useful? Select all that apply.",
            options: [
              "Asking \"You'd like an app for this, wouldn't you?\"",
              "Making it easy to decline any question",
              "Talking with pupils in pairs or small groups in a familiar space",
              "Making sure a member of school staff knows the session is happening",
              "Interviewing each pupil alone in a quiet office so classmates cannot hear",
            ],
            answers: [1, 2, 3],
            feedback: [
              "No: this is a leading question about a solution.",
              "Yes: a genuine option to decline respects the child and improves honesty.",
              "Yes: groups in a familiar space reduce the power imbalance and pressure on each child.",
              "Yes: sessions with children follow the school's safeguarding procedures. Staff awareness is not enough alone: agree parental consent with the school and ask each pupil for assent.",
              "No: a one-to-one session with an unfamiliar adult in a closed room increases the power imbalance and pressure on the child; talk with pupils in pairs or small groups in a familiar space.",
            ],
            explain: "Learner interviews need care for power imbalance and safeguarding, and should avoid leading questions just like teacher interviews.",
          },
          {
            type: "fill",
            prompt: "Checking a finding against several independent sources and types of evidence is called ____.",
            accept: ["triangulation", "triangulating"],
            explain: "Triangulation strengthens a finding by showing it holds across different sources and methods.",
          },
          {
            type: "order",
            prompt: "Put these discovery activities in a sensible order.",
            items: [
              "Interview teachers and observe lessons with consent",
              "Break notes into tagged observations",
              "Group observations into themes and count distinct sources",
              "Draft a problem statement with evidence and unknowns",
              "Check the draft with the teachers you interviewed",
            ],
            explain: "You collect evidence, structure it, look for triangulated themes, write the statement, then check it with participants before designing a pilot.",
          },
          {
            type: "single",
            prompt: "Which problem statement leaves room for a non-technical solution?",
            options: [
              "Pupils need gamified fractions practice on their phones to stay motivated between lessons",
              "Teachers learn of common fractions misconceptions weeks after they appear",
              "The school has no learning analytics dashboard showing how pupils are doing in fractions",
              "Teachers lack an adaptive fractions app that adjusts practice to each pupil's level",
            ],
            answer: 1,
            feedback: [
              "This prescribes a solution and a device.",
              "Correct: it describes the problem, which could be addressed by an app, a new routine or an exit ticket.",
              "This also names a missing product.",
              "This names a missing product, so it presumes the solution.",
            ],
            explain: "A problem statement describes the need. A statement about a missing product has already chosen the answer.",
          },
          {
            type: "short",
            prompt: "Explain why classroom observation and teacher interviews should be used together in discovery.",
            modelAnswer: "Interviews tell you what teachers believe, remember and care about, including reasons and constraints you cannot see. Observation shows what actually happens, such as how long routines take, which people often misjudge. Each corrects the other's blind spots, and agreement between them is stronger evidence.",
            keyPoints: [
              "Interviews reveal beliefs, reasons and constraints",
              "Observation reveals actual behaviour and timings",
              "Combining them corrects blind spots and supports triangulation",
            ],
          },
        ],
      },
    },
    {
      id: "pilot-design",
      title: "Pilot design",
      summary: "Turn a problem statement into a bounded pilot: questions, scope and MVP cut lines, a logic model with measurable indicators, a scored risk register and go/no-go criteria written before data arrives.",
      lessons: [
        {
          id: "pilot-versus-product",
          title: "Pilot versus product: questions, scope and cut lines",
          objectives: [
            "Explain how a pilot differs from a product launch in purpose, scale and duration",
            "Write pilot questions about feasibility, acceptability, usability and early promise",
            "Draw an MVP cut line that keeps only what the pilot questions and safety require",
          ],
          body: `A product is meant to last and grow. A **pilot** is meant to end. It is a small, time-boxed trial in real settings, designed to answer specific questions so that you can decide what to do next. Confusing the two causes most pilot failures: teams build product-scale software for a six-week trial, or they run a "pilot" that never ends because nobody defined what it was supposed to find out.

## What a pilot can and cannot answer

A pilot with a few classes over a few weeks is good at answering questions like these:

- **Feasibility.** Can the tool run in real school conditions: shared devices, patchy Wi-Fi, 50-minute lessons, cover teachers?
- **Acceptability.** Do teachers and learners find it worth their time? Do they keep using it when nobody is watching?
- **Usability.** Can people complete the core tasks without help?
- **Fidelity.** Is it used as intended, and if not, how and why does use differ?
- **Early signals of promise.** Do short-term outcomes move in the expected direction?

It is poor at answering "Does this tool improve attainment?" with confidence. That needs more classes, longer time and a comparison group, as you will see in the evaluation module. Saying so at the start protects everyone from overclaiming at the end.

:::example Pilot questions for the fractions case
The team's problem statement says teachers discover misconceptions too late. Their pilot questions are:

1. Can teachers run a five-minute practice check at the start of a lesson, including login, in at least 80% of planned lessons?
2. Do teachers use the misconception summary to change what they teach in the same or next lesson?
3. Do pupils complete the check without adult help, including pupils who use assistive technology?
4. Over six weeks, do pupils' scores on a short fractions quiz improve, and how does that compare with classes not using the tool? (Exploratory only.)

Notice that question 4 is labelled exploratory. The team will report it but will not base the go/no-go decision mainly on it.
:::

:::example The same questions in a different setting
A further-education college wants to pilot a phone-based vocabulary tool for adults on an evening English course. Its pilot questions follow the same pattern: can learners log in and finish a practice set in the 15-minute break; do they keep using it between weekly classes when nobody prompts them; can tutors read the weekly summary in under five minutes? Attendance on evening courses varies from week to week, so the team plans to report how many learners each week's figures are based on.
:::

## Scale and duration

Pilots in schools are usually measured in classes and weeks. A typical first pilot might involve two to four schools, six to ten classes and six to ten teaching weeks inside one term. Smaller is fine for a first feasibility trial. Bigger rarely helps until feasibility is known, because problems found in week one would affect every site at once.

Always define the **end**: a date when the pilot stops, data collection closes and the decision is made. A pilot without an end date tends to drift into an unsupported product.

## The MVP cut line

A **minimum viable product (MVP)** for a pilot is the smallest version that can answer the pilot questions safely. Draw an explicit **cut line**: list every feature anyone has suggested, then keep a feature above the line only if one of these is true:

1. It is needed to answer a pilot question.
2. It is needed for safety, privacy, accessibility or legal compliance.
3. Without it, teachers could not run the pilot in a normal lesson.

Everything else goes below the line, into a backlog that the pilot's evidence will later reprioritise. Some features can be replaced by manual work during a pilot: instead of building automated weekly reports, a team member can prepare them by hand for six teachers. This "concierge" approach tells you whether the report is valued before you spend weeks automating it.

:::warning Common mistake
Cutting accessibility, privacy or safeguarding features "because it is only a pilot". Real pupils use a pilot, so every legal and ethical duty applies from day one. What you cut is convenience and polish, never protection.
:::

## A one-page requirements sheet

Turn everything above the cut line into a one-page requirements sheet that the team builds and tests against:

| Part | What it says | Fractions example |
|---|---|---|
| Functional requirements | What the tool does for each user | A teacher sees the three most common misconceptions in the class within one minute of the check closing |
| Non-functional requirements | Qualities the whole tool needs: accessibility, privacy, performance, reliability, supported devices | Core tasks meet WCAG 2.2 AA; no direct identifiers are stored; 30 pupils can log in within two minutes on the school network |
| Acceptance criteria | How each requirement is checked before launch | Tested with a seeded class of 30 synthetic learners; keyboard and screen reader test passed |

Link each requirement to the pilot question or duty that justifies it, so anything without a link can be questioned. The sheet guides the build and testing in modules 4 and 5, and it belongs in the capstone repository with the prototype.

## Real-world application

Funders and school leaders increasingly ask for a one-page pilot charter: the problem, pilot questions, sites, dates, scope and cut line, and who decides at the end. Writing it forces the team to agree what success means before anyone is emotionally invested in the result. It also gives teachers a clear promise about how long the pilot will take and what will happen to their data afterwards. The next lessons fill in the rest of the charter: the logic model, indicators, risks and decision criteria.`,
          keyTerms: [
            {
              term: "Pilot",
              definition: "A small, time-boxed trial in real settings, designed to answer specific questions and end in a decision.",
            },
            {
              term: "Feasibility",
              definition: "Whether a tool can actually be run in real conditions, with the time, devices and staff available.",
            },
            {
              term: "Minimum viable product (MVP)",
              definition: "The smallest version of a tool that can answer the pilot questions safely.",
            },
            {
              term: "Cut line",
              definition: "An explicit boundary in a prioritised feature list; features below it are left out of the pilot.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Above or below the cut line?",
            prompt: "The fractions pilot will run for six weeks in eight classes. Its questions are about feasibility, teacher use of misconception summaries, pupil independence and early signals of promise. Sort each proposed feature.",
            categories: ["Above the line (in the pilot)", "Below the line (cut for now)"],
            items: [
              {
                text: "Five-question practice check with immediate feedback",
                category: "Above the line (in the pilot)",
              },
              {
                text: "Keyboard operation and screen-reader labels for every question",
                category: "Above the line (in the pilot)",
              },
              {
                text: "Class summary of the most common wrong answers",
                category: "Above the line (in the pilot)",
              },
              {
                text: "Leaderboard comparing pupils across schools",
                category: "Below the line (cut for now)",
              },
              {
                text: "Parent mobile app with push notifications",
                category: "Below the line (cut for now)",
              },
              {
                text: "Way for teachers to withdraw a pupil and delete their data",
                category: "Above the line (in the pilot)",
              },
              {
                text: "Automated termly PDF reports for governors",
                category: "Below the line (cut for now)",
              },
            ],
            explain: "Features stay above the line when a pilot question, safety, legal duty or basic classroom operation needs them. Leaderboards, parent apps and governor reports may matter later, but none is needed to answer this pilot's questions.",
          },
          check: [
            {
              type: "single",
              prompt: "Which question is a six-week, eight-class pilot best placed to answer?",
              options: [
                "Will the tool work just as well when it is rolled out to schools across the whole country?",
                "Is the tool more effective than the competing fractions products that schools already pay for?",
                "Can teachers run the practice check, including login, in most planned lessons?",
                "Does using the tool for six weeks raise pupils' results in the national fractions exams?",
              ],
              answer: 2,
              feedback: [
                "A few schools cannot represent every context; that needs staged scale-up.",
                "A pilot of one tool is not designed to compare it with alternatives, and six weeks is too short to show a difference.",
                "Correct: feasibility in real lessons is exactly what a small pilot can establish.",
                "Exam outcomes are distant and need much larger, longer studies.",
              ],
              explain: "Small pilots answer feasibility, acceptability, usability and early-promise questions. Claims about attainment or generalisation need bigger designs.",
            },
            {
              type: "scenario",
              scenario: "The team is behind schedule. Someone suggests dropping alt text, keyboard support and the data-deletion feature, \"because it's only a pilot with eight classes\".",
              prompt: "What should the team do?",
              options: [
                "Delay the pilot until the whole backlog, including theming, is built",
                "Drop them but ask teachers not to include disabled pupils",
                "Drop them for the pilot and add them before the wider rollout if the pilot results are good",
                "Keep them, and cut convenience features such as theming or extra question types instead",
              ],
              answer: 3,
              feedback: [
                "Over-correction: the cut line exists to avoid building everything first.",
                "Excluding disabled pupils is discriminatory and would also bias the evidence.",
                "Real pupils would be excluded or put at risk during the pilot itself.",
                "Correct: legal, accessibility and privacy duties apply to real pupils from day one.",
              ],
              explain: "The cut line removes polish and convenience, never protection or access.",
            },
          ],
          takeaways: [
            "A pilot is time-boxed and question-driven; define its end before it starts.",
            "Small pilots answer feasibility, acceptability, usability, fidelity and early promise, not proof of impact.",
            "Keep a feature only if a pilot question, safety, legal duty or basic operation needs it.",
            "Never cut accessibility, privacy or safeguarding to save time.",
          ],
        },
        {
          id: "logic-model-and-indicators",
          title: "Logic models, indicators and success criteria",
          objectives: [
            "Build a logic model linking inputs, activities, outputs and outcomes with explicit assumptions",
            "Write indicators with a data source, a direction and a threshold",
            "Evaluate observed results against indicator thresholds in JavaScript",
          ],
          body: `A **theory of change** explains why your pilot should work. A **logic model** lays that explanation out as a chain you can check, link by link. Without one, a pilot collects whatever data is easy and then searches it for good news. With one, every measurement has a reason.

## The chain

A logic model usually has four columns, read left to right:

| Inputs | Activities | Outputs | Outcomes |
|---|---|---|---|
| What you invest | What people do | Direct, countable products of the activities | Changes you hope those products cause |
| Tool, training time, devices, support | Teachers run 5-minute checks; pupils answer; teachers read summaries | Checks completed per class; summaries viewed | Short term: teachers reteach misconceptions sooner. Medium term: fewer misconceptions in the unit test |

Between each column sits an **assumption**. For example: "If teachers see a summary of common wrong answers, they will change their next lesson." That assumption may be false. Teachers might lack time, or the summary might be too vague to act on. Writing it down tells you to measure it, for example with a short teacher log or interview question.

Keep the outcomes realistic for the pilot's length. Long-term outcomes, such as improved exam grades, belong in the model as the eventual aim but should not be pilot success criteria.

## Logic model as data

Writing the model as structured data makes it easy to check that every outcome has an indicator and every indicator has a data source:

\`\`\`json
{
  "outputs": [
    { "id": "checks-run", "statement": "Teachers run the practice check in planned lessons" }
  ],
  "outcomes": [
    { "id": "act-on-summary", "term": "short", "statement": "Teachers change instruction in response to the summary" }
  ],
  "assumptions": [
    "Login and check fit inside the first 10 minutes of a lesson",
    "Summaries name misconceptions clearly enough to act on"
  ],
  "indicators": [
    { "id": "lessons-with-check", "measures": "checks-run", "source": "event log (class level)", "direction": "higher", "threshold": 0.8, "amberMargin": 0.1 },
    { "id": "median-setup-minutes", "measures": "checks-run", "source": "teacher log", "direction": "lower", "threshold": 5, "amberMargin": 2 },
    { "id": "lessons-adapted", "measures": "act-on-summary", "source": "teacher log", "direction": "higher", "threshold": 0.5, "amberMargin": 0.15 }
  ]
}
\`\`\`

## Indicators and thresholds

An **indicator** is a measurable signal with four parts: what it measures, its **data source**, the **direction** that counts as good (higher or lower) and a **threshold**. Many teams add an **amber margin**, a band just short of the threshold that means "close, look closer" rather than a clear pass or fail.

:::example Evaluating indicators by hand
Suppose after six weeks the observed values are: lessons-with-check 0.74, median-setup-minutes 6.5, lessons-adapted unknown (teacher logs were not returned).

- **lessons-with-check:** higher is better, threshold 0.8, margin 0.1. 0.74 is below 0.8 but at least 0.7, so it is **near**.
- **median-setup-minutes:** lower is better, threshold 5, margin 2. 6.5 is above 5 but no more than 7, so it is **near**.
- **lessons-adapted:** no value, so **no data**. That is a finding in itself: the data collection method failed and must change.

None of these is a clean pass, and the team learns where to look: setup time, and why logs were not returned.
:::

In the exercise you will automate exactly these rules, so the evaluation can be re-run whenever new data arrives without anyone being tempted to reinterpret thresholds.

:::warning Common mistake
Measuring only outputs. "Pupils completed 4,312 questions" sounds impressive but says nothing about whether teachers acted on the information or whether misconceptions fell. Usage is an output; your success criteria should also include at least one outcome indicator.
:::

## Choosing good thresholds

A threshold should be set **before** the pilot from something meaningful: what teachers say would make the tool worth their time, what the current routine achieves, or what the next stage of rollout would require. "Set check use at 80% because below that, teachers say it is not a routine" is defensible. "Set it at whatever we got" is not, and the next lesson shows how to lock thresholds in a go/no-go document so they cannot quietly move.`,
          keyTerms: [
            {
              term: "Theory of change",
              definition: "An explanation of how and why an intervention should lead to its intended outcomes.",
            },
            {
              term: "Logic model",
              definition: "A chain of inputs, activities, outputs and outcomes, with the assumptions between them.",
            },
            {
              term: "Indicator",
              definition: "A measurable signal with a data source, a good direction and a threshold.",
            },
            {
              term: "Amber margin",
              definition: "A band just short of a threshold meaning \"near\": not a pass, but worth investigating rather than failing outright.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Evaluate indicators against thresholds",
            prompt: `Write \`evaluateIndicators(indicators, observed)\`. Each indicator has \`id\`, \`direction\` (\`"higher"\` or \`"lower"\`), \`threshold\` and \`amberMargin\`. \`observed\` maps indicator ids to values.

Return an object mapping each indicator id to one of \`"met"\`, \`"near"\`, \`"not met"\` or \`"no data"\`:

- Missing, \`null\` or \`undefined\` value: \`"no data"\`.
- \`"higher"\`: value >= threshold is met; value >= threshold - amberMargin is near; otherwise not met.
- \`"lower"\`: value <= threshold is met; value <= threshold + amberMargin is near; otherwise not met.`,
            starter: `const indicators = [
  { id: "lessons-with-check", direction: "higher", threshold: 0.8, amberMargin: 0.1 },
  { id: "median-setup-minutes", direction: "lower", threshold: 5, amberMargin: 2 },
  { id: "lessons-adapted", direction: "higher", threshold: 0.5, amberMargin: 0.15 },
];

function evaluateIndicators(indicators, observed) {
  const result = {};
  // Fill in result[indicator.id] for every indicator.
  return result;
}`,
            solution: `const indicators = [
  { id: "lessons-with-check", direction: "higher", threshold: 0.8, amberMargin: 0.1 },
  { id: "median-setup-minutes", direction: "lower", threshold: 5, amberMargin: 2 },
  { id: "lessons-adapted", direction: "higher", threshold: 0.5, amberMargin: 0.15 },
];

function evaluateIndicators(indicators, observed) {
  const result = {};
  for (const ind of indicators) {
    const value = observed[ind.id];
    if (value === undefined || value === null) {
      result[ind.id] = "no data";
    } else if (ind.direction === "higher") {
      if (value >= ind.threshold) result[ind.id] = "met";
      else if (value >= ind.threshold - ind.amberMargin) result[ind.id] = "near";
      else result[ind.id] = "not met";
    } else {
      if (value <= ind.threshold) result[ind.id] = "met";
      else if (value <= ind.threshold + ind.amberMargin) result[ind.id] = "near";
      else result[ind.id] = "not met";
    }
  }
  return result;
}`,
            tests: [
              {
                name: "higher-is-better indicator above threshold is met",
                check: "evaluateIndicators(indicators, { 'lessons-with-check': 0.85 })['lessons-with-check'] === 'met'",
              },
              {
                name: "value inside the amber margin is near",
                check: "evaluateIndicators(indicators, { 'lessons-with-check': 0.74 })['lessons-with-check'] === 'near'",
              },
              {
                name: "lower-is-better indicator works in the opposite direction",
                check: "(() => { const r = evaluateIndicators(indicators, { 'median-setup-minutes': 4 }); const s = evaluateIndicators(indicators, { 'median-setup-minutes': 6.5 }); const t = evaluateIndicators(indicators, { 'median-setup-minutes': 9 }); return r['median-setup-minutes'] === 'met' && s['median-setup-minutes'] === 'near' && t['median-setup-minutes'] === 'not met'; })()",
              },
              {
                name: "missing values report no data",
                check: "evaluateIndicators(indicators, { 'lessons-adapted': null })['lessons-adapted'] === 'no data' && evaluateIndicators(indicators, {})['lessons-with-check'] === 'no data'",
              },
              {
                name: "a value of zero is data, not missing",
                check: "evaluateIndicators(indicators, { 'lessons-adapted': 0 })['lessons-adapted'] === 'not met'",
              },
            ],
            hints: [
              "Check for null and undefined explicitly; a plain truthiness check would treat 0 as missing.",
              "Handle the two directions in separate branches so the comparisons stay readable.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "In the logic model \"teachers read the misconception summary\" → \"teachers reteach misconceptions sooner\", what is the most important thing to write between the two?",
              options: [
                "The assumption that reading the summary changes how teachers teach",
                "The long-term goal of better exam results, so the chain shows where it is heading",
                "The number of summary views needed before teachers can be expected to change anything",
                "The training session teachers attend",
              ],
              answer: 0,
              feedback: [
                "Correct: making the assumption explicit tells you what to measure to test the link.",
                "Long-term goals belong at the end of the chain, not between these two links.",
                "A usage target is an output measure; it does not state why reading should lead to changed teaching.",
                "Training is an input or activity at the start of the chain, not the link between these two steps.",
              ],
              explain: "Each arrow in a logic model hides an assumption. Writing it down turns it into something the pilot can test.",
            },
            {
              type: "single",
              prompt: "Which set of success criteria best fits a six-week pilot?",
              options: [
                "Teachers give the tool an average satisfaction rating of at least 4 out of 5 in the end-of-pilot survey",
                "At least 80% of planned lessons use the check, and half of teachers report adapting a lesson",
                "Pupils complete as many practice questions as possible, with the total reported to the school each week",
                "National exam results rise by one grade",
              ],
              answer: 1,
              feedback: [
                "Satisfaction is not the same as use or benefit, and this criterion includes no outcome.",
                "Correct: it combines a measurable output with a short-term outcome, both with thresholds.",
                "An output with no threshold and no link to outcomes invites cherry-picking.",
                "Too distant and too large for a six-week pilot.",
              ],
              explain: "Good pilot success criteria are measurable, have thresholds set in advance and include at least one outcome, not just usage.",
            },
          ],
          takeaways: [
            "A logic model links inputs, activities, outputs and outcomes, with an explicit assumption at each link.",
            "Every indicator needs a data source, a good direction and a threshold set before the pilot.",
            "Amber margins and \"no data\" results are informative, not failures to hide.",
            "Include at least one outcome indicator; usage alone is not success.",
          ],
        },
        {
          id: "risk-register-and-go-no-go",
          title: "Risk registers and go/no-go criteria",
          objectives: [
            "Build a risk register with likelihood, impact, owner, mitigation and trigger",
            "Score and rank risks in JavaScript and flag risks that lack an owner",
            "Write a go/no-go criteria document with must-pass gates and decision rules",
          ],
          body: `Two documents turn a hopeful plan into a responsible one. The **risk register** lists what could go wrong and who will act. The **go/no-go criteria** say, before any results exist, what evidence will lead to continuing, iterating or stopping.

## The risk register

Each risk gets a row with:

- **Description**, written as cause and effect: "Shared laptops take more than five minutes to log in, so checks eat lesson time."
- **Likelihood** and **impact**, each scored 1 (very low) to 5 (very high).
- **Score**: likelihood multiplied by impact, from 1 to 25.
- **Owner**: one named role responsible for watching and acting.
- **Mitigation**: what you do now to reduce the risk.
- **Trigger**: the observable signal that the risk is happening and the contingency starts.

| id | Risk | L | I | Score | Owner | Mitigation | Trigger |
|---|---|---|---|---|---|---|---|
| R1 | Slow logins on shared laptops eat lesson time | 4 | 4 | 16 | Tech lead | Class codes instead of passwords; test on site devices | Median setup over 5 minutes in week 1 |
| R2 | A pupil discloses a safeguarding concern in a free-text answer | 2 | 5 | 10 | Pilot lead | No free-text fields; school procedure briefed | Any concern reported |
| R3 | Teachers stop using the tool after week 2 | 3 | 4 | 12 | Teacher liaison | Weekly check-in; 5-minute routine | Two consecutive weeks under 50% of planned checks |
| R4 | Data stored outside the agreed region | 1 | 5 | 5 | Unassigned | Hosting contract specifies region | Any change of provider |

Notice R4 has no owner. A risk without an owner is a risk nobody is watching, so the register should flag it, however low its score.

## Scoring and ranking

Score bands help you decide where to spend effort. A common scheme on 1 to 5 scales is: 15 or more is **high**, 8 to 14 is **medium**, below 8 is **low**. The bands are a convention you choose and document, not a law. What matters is that you apply them consistently and that high-impact risks involving children's safety or data are never dismissed simply because they look unlikely.

\`\`\`javascript
function band(score) {
  if (score >= 15) return "high";
  if (score >= 8) return "medium";
  return "low";
}

console.log(band(4 * 4)); // "high"   (R1)
console.log(band(2 * 5)); // "medium" (R2)
\`\`\`

## Go/no-go criteria

The go/no-go document is the pilot's contract with itself. Write it before the pilot starts, share it with school leaders and, ideally, record it with a date stamp somewhere it cannot be quietly edited. It has two parts.

**Gates** are must-pass conditions. If any gate fails, the decision is "stop or fix before continuing", whatever the other results say. Typical gates: no unresolved serious safeguarding incident; no personal data breach caused by the tool; the tool meets the agreed accessibility level.

**Success criteria** are the indicators and thresholds from your logic model. The document says how they combine into a decision:

:::example A go/no-go rule set
- **No-go:** any gate fails, or fewer than half of the success criteria are met or near.
- **Go** (proceed to a larger pilot): all gates pass and every success criterion is met.
- **Iterate:** all gates pass but some criteria are only near or not met. Run a revised pilot focused on the weak links.
- **Decision owner:** the head of maths at the lead school, advised by the pilot team.
- **Date:** within two weeks of the pilot's end.
:::

Being explicit about the decision owner matters. A team that built the tool has an obvious conflict of interest in judging it, so the decision should sit with someone who can say no.

:::warning Common mistake
Moving the goalposts. After seeing that check use reached 72%, a team argues that the 80% threshold "was always a stretch target". Once thresholds change after the data is seen, the pilot can no longer fail, which means it can no longer tell you anything. If a threshold was genuinely wrong, report the original result against the original threshold, and explain separately why you would set it differently next time.
:::

## Real-world application

Funders of education innovation often ask for exactly these artefacts in a grant application, and some research funders expect evaluation plans to be pre-registered. Even for an internal pilot, a dated go/no-go document protects teachers' time: they know their effort feeds a real decision, not a marketing case study.`,
          keyTerms: [
            {
              term: "Risk register",
              definition: "A table of risks with likelihood, impact, score, owner, mitigation and trigger.",
            },
            {
              term: "Trigger",
              definition: "An observable signal that a risk is happening, which starts the contingency plan.",
            },
            {
              term: "Gate",
              definition: "A must-pass condition in a go/no-go document; failing any gate overrides other results.",
            },
            {
              term: "Go/no-go criteria",
              definition: "Decision rules written before the pilot that map results to continue, iterate or stop.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Score and rank a risk register",
            prompt: `Write \`scoreRisks(risks)\`. Each risk has \`id\`, \`likelihood\` (1-5), \`impact\` (1-5) and \`owner\` (a string, possibly empty).

Return a **new** array of objects \`{ id, score, rating, needsOwner }\` where:

- \`score\` = likelihood x impact
- \`rating\` is \`"high"\` for 15 or more, \`"medium"\` for 8-14, otherwise \`"low"\`
- \`needsOwner\` is \`true\` when the owner is missing or blank (only spaces)

Sort by score, highest first; break ties by \`id\` alphabetically. Do not modify the input.`,
            starter: `const register = [
  { id: "R1", likelihood: 4, impact: 4, owner: "Tech lead" },
  { id: "R2", likelihood: 2, impact: 5, owner: "Pilot lead" },
  { id: "R3", likelihood: 3, impact: 4, owner: "Teacher liaison" },
  { id: "R4", likelihood: 1, impact: 5, owner: "" },
];

function scoreRisks(risks) {
  return [];
}`,
            solution: `const register = [
  { id: "R1", likelihood: 4, impact: 4, owner: "Tech lead" },
  { id: "R2", likelihood: 2, impact: 5, owner: "Pilot lead" },
  { id: "R3", likelihood: 3, impact: 4, owner: "Teacher liaison" },
  { id: "R4", likelihood: 1, impact: 5, owner: "" },
];

function scoreRisks(risks) {
  const scored = risks.map((r) => {
    const score = r.likelihood * r.impact;
    let rating = "low";
    if (score >= 15) rating = "high";
    else if (score >= 8) rating = "medium";
    const needsOwner = !r.owner || r.owner.trim() === "";
    return { id: r.id, score, rating, needsOwner };
  });
  return scored.sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
}`,
            tests: [
              {
                name: "ranks risks by score",
                check: "scoreRisks(register).map(r => r.id).join(',') === 'R1,R3,R2,R4'",
              },
              {
                name: "computes score and rating bands",
                check: "(() => { const s = scoreRisks(register); return s[0].score === 16 && s[0].rating === 'high' && s[1].rating === 'medium' && s[3].rating === 'low'; })()",
              },
              {
                name: "flags missing or blank owners",
                check: "scoreRisks(register).find(r => r.id === 'R4').needsOwner === true && scoreRisks([{ id: 'X', likelihood: 1, impact: 1, owner: '   ' }])[0].needsOwner === true && scoreRisks(register)[0].needsOwner === false",
              },
              {
                name: "breaks ties by id",
                check: "scoreRisks([{ id: 'B', likelihood: 2, impact: 3, owner: 'a' }, { id: 'A', likelihood: 3, impact: 2, owner: 'a' }]).map(r => r.id).join(',') === 'A,B'",
              },
              {
                name: "does not modify the input array",
                check: "(() => { const copy = register.map(r => r.id).join(','); scoreRisks(register); return register.map(r => r.id).join(',') === copy && register[0].score === undefined; })()",
              },
            ],
            hints: [
              "Use map to build new objects, then sort the new array; map never changes the original.",
              "Blank owners: check !r.owner || r.owner.trim() === \"\".",
              "Sort with b.score - a.score || a.id.localeCompare(b.id).",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "Halfway through the pilot, check use is at 70% against an 80% threshold. A team member proposes changing the threshold to 70% \"to be realistic\".",
              prompt: "What is the right response?",
              options: [
                "Change it to 70% now, and note in the report that the threshold was revised mid-pilot",
                "Extend the pilot by a few weeks and judge use against the 80% threshold at the new end date",
                "Keep the 80% threshold, report against it, and discuss a better threshold for next time",
                "Leave the check-use indicator out of the report and present the remaining results",
              ],
              answer: 2,
              feedback: [
                "Changing the threshold after seeing the data moves the goalposts, even if the change is noted. Realism is an argument for next time.",
                "Extending until the target is hit is another way of moving the goalposts.",
                "Correct: changing thresholds after seeing the data removes the pilot's ability to fail.",
                "Leaving out an unfavourable indicator is selective reporting; report against every pre-set threshold.",
              ],
              explain: "Pre-registered thresholds only work if they stay fixed. Report honestly against them and learn for the next round.",
            },
            {
              type: "single",
              prompt: "A risk has likelihood 1 and impact 5 (pupil data stored outside the agreed region) and no owner. What should happen?",
              options: [
                "Raise its likelihood score to 3 so that it reaches the high-priority band",
                "Close it, because a score of 1 x 5 = 5 is below the register's action threshold",
                "Leave it unowned until it happens, then assign whoever is available",
                "Assign an owner, even though its score is low",
              ],
              answer: 3,
              feedback: [
                "Scores should reflect honest estimates, not be inflated to get attention.",
                "A low score does not make a severe-impact risk safe to ignore.",
                "By the time it happens, nobody will be ready to act.",
                "Correct: every risk needs an owner, and high-impact data risks deserve attention whatever their likelihood.",
              ],
              explain: "Ownership and triggers are what make a risk register work. Severe-impact risks need watching even when they are unlikely.",
            },
          ],
          takeaways: [
            "Score risks as likelihood x impact, rank them, and give every risk an owner and a trigger.",
            "Never dismiss severe-impact risks to children's safety or data just because they seem unlikely.",
            "Go/no-go criteria combine must-pass gates with success thresholds, written and dated before the pilot.",
            "Do not move thresholds after seeing the data; report against the originals.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "What most clearly distinguishes a pilot from a product launch?",
            options: [
              "A pilot is time-boxed and designed to answer specific questions that lead to a decision",
              "A pilot is a launch to a smaller number of schools",
              "A pilot can leave its privacy checks until the full launch, because few pupils take part",
              "A pilot is for free tools, while a launch is for paid ones",
            ],
            answer: 0,
            feedback: [
              "Correct: the defined end, the questions and the decision are what make it a pilot.",
              "A small launch is still a launch; a pilot is defined by its questions and its decision.",
              "Privacy law applies to any processing of real people's data, however few people are involved.",
              "Paid and free tools can both be piloted.",
            ],
            explain: "A pilot is a bounded learning exercise that ends in a decision, not just a small launch.",
          },
          {
            type: "multi",
            prompt: "Which are outcomes rather than outputs in the fractions pilot? Select all that apply.",
            options: [
              "Teachers reteach common misconceptions sooner",
              "Number of times the summary page was opened",
              "Number of practice checks completed",
              "Fewer pupils show the add-the-denominators misconception in the unit test",
            ],
            answers: [0, 3],
            feedback: [
              "Yes: a change in teacher practice is an outcome.",
              "No: page views are an output (usage), not a change caused by it.",
              "No: completed checks are a direct, countable product of the activity, so an output.",
              "Yes: a change in pupils' understanding is an outcome.",
            ],
            explain: "Outputs count what was done. Outcomes are the changes those outputs are supposed to cause.",
          },
          {
            type: "code",
            prompt: "Complete the condition so a lower-is-better indicator is \"near\" when it is above the threshold but within the amber margin. The variables are value, threshold and amberMargin.",
            language: "javascript",
            code: `if (value <= threshold) status = "met";
else if (value <= ____) status = "near";
else status = "not met";`,
            accept: ["threshold + amberMargin", "amberMargin + threshold", "threshold+amberMargin", "(threshold + amberMargin)", "(amberMargin + threshold)"],
            explain: "For lower-is-better indicators the amber band sits above the threshold, so the upper bound is threshold + amberMargin.",
          },
          {
            type: "debug",
            prompt: "This risk-scoring function ranks risks wrongly. Click the faulty line.",
            language: "javascript",
            code: `function scoreRisks(risks) {
  return risks
    .map((r) => ({ id: r.id, score: r.likelihood + r.impact }))
    .sort((a, b) => b.score - a.score);
}`,
            answerLine: 3,
            fix: "    .map((r) => ({ id: r.id, score: r.likelihood * r.impact }))",
            explain: "Risk score is likelihood multiplied by impact. Adding them makes a 1 x 5 risk equal to a 3 x 3 risk and compresses the scale.",
          },
          {
            type: "scenario",
            scenario: "All gates pass. Of four success criteria, two are met, one is near and one is not met. The go/no-go document says: go if all criteria are met; no-go if any gate fails or fewer than half are met or near; otherwise iterate.",
            prompt: "What does the document say the decision should be?",
            options: ["Extend the pilot until all are met", "Iterate", "No-go", "Go"],
            answer: 1,
            feedback: [
              "The document does not allow open-ended extension; that would be moving the goalposts.",
              "Correct: gates pass, three of four are met or near, but not all are met.",
              "No-go requires a gate failure or fewer than half met or near; neither applies.",
              "Go requires every criterion to be met.",
            ],
            explain: "Applying the pre-registered rules mechanically gives \"iterate\". That is the point of writing them down first.",
          },
          {
            type: "fill",
            prompt: "A must-pass condition in a go/no-go document, such as \"no personal data breach caused by the tool\", is called a ____.",
            accept: ["gate", "gates", "must-pass gate"],
            explain: "Gates override other results: failing one means stopping or fixing before continuing.",
          },
          {
            type: "short",
            prompt: "Why should the go/no-go decision owner usually be someone outside the team that built the tool?",
            modelAnswer: "The building team has a conflict of interest: they are invested in the tool succeeding and may interpret ambiguous results favourably. Someone with authority but no stake in the tool, such as a school leader, can apply the pre-registered criteria more impartially and is able to say no.",
            keyPoints: [
              "The building team has a conflict of interest",
              "Ambiguous results tend to be read favourably by those invested",
              "An independent owner with authority can apply the criteria and stop the pilot",
            ],
          },
        ],
      },
    },
    {
      id: "responsible-foundations",
      title: "Responsible foundations",
      summary: "Lay the legal and ethical groundwork before any learner touches the tool: privacy by design and a mini-DPIA, WCAG 2.2 AA accessibility requirements, safeguarding, consent, ethics review and school procurement.",
      lessons: [
        {
          id: "privacy-by-design-mini-dpia",
          title: "Privacy by design and a mini-DPIA",
          objectives: [
            "Explain data protection by design and by default for a school pilot",
            "Build a data inventory that records purpose, category and retention for every field",
            "Carry out a mini-DPIA that describes processing, tests necessity and mitigates risks to learners",
          ],
          body: `A pilot processes personal data about children from its first login. Data protection law treats children's data with particular care, and schools are accountable for every tool they let in. This lesson gives you a pilot-sized version of the core practices. For the full treatment of privacy in learning analytics, including de-identification and aggregation techniques, see [Privacy-Aware Learning Analytics](#/course/privacy-aware-learning-analytics).

## Who is responsible for what

Under the UK GDPR and EU GDPR, the organisation that decides why and how personal data is processed is the **controller**. In most school pilots that is the school or trust. A company or team that processes the data on the school's instructions is a **processor**, and Article 28 requires a written contract setting out what the processor may do, including what happens to the data when the service ends. In the United States, FERPA governs how schools handle education records. COPPA puts duties on operators of online services, which may include you, when they collect personal information from children under 13. Check the current FTC rule, amended in 2025, with the school. The details differ, but the practical message is the same: the school must be able to explain and justify every piece of data the tool collects. The US Department of Education's Student Privacy Policy Office publishes guidance for schools and vendors.

## Privacy by design and by default

Article 25 of the GDPR requires **data protection by design and by default**. For a pilot, that translates into concrete engineering choices:

- **Collect the minimum.** Every field must serve a pilot question or the running of the tool.
- **Pseudonymise early.** The tool stores \`learner-0042\`, not "Amara Okafor". The teacher holds the lookup list, ideally inside the school's own systems.
- **Default to private.** Summaries are visible to the class teacher only; nothing is public or shared across schools by default.
- **Set retention up front.** Decide when data is deleted, and build the deletion, before the pilot starts.
- **Avoid free text from children** unless you need it, because it invites personal disclosures you then have to protect and act on.

## The data inventory

A data inventory lists every field the tool stores, with its purpose, category and retention. It turns privacy from a feeling into something you can audit.

\`\`\`json
[
  { "name": "learnerId", "category": "pseudonymous", "purpose": "link attempts to a learner within a class", "retentionDays": 120 },
  { "name": "classCode", "category": "pseudonymous", "purpose": "group learners for teacher summaries", "retentionDays": 120 },
  { "name": "joiningCodeHash", "category": "pseudonymous", "purpose": "let a learner sign in with the code on their card", "retentionDays": 120 },
  { "name": "itemId", "category": "learning", "purpose": "identify the question answered", "retentionDays": 120 },
  { "name": "answerChoice", "category": "learning", "purpose": "detect common misconceptions", "retentionDays": 120 },
  { "name": "email", "category": "direct-identifier", "purpose": "", "retentionDays": null }
]
\`\`\`

The last row should jump out. Nobody can say why the tool needs pupils' email addresses, and nobody has said when they would be deleted. The right fix is usually to remove the field, not to invent a purpose for it.

## A mini-DPIA

A **data protection impact assessment (DPIA)** is required under Article 35 when processing is likely to result in a high risk to people's rights and freedoms. Regulators' guidance lists innovative technology and processing children's data among the factors that point towards needing one, so many schools ask for a DPIA for any new edtech tool. Article 35(7) sets out the minimum content: a systematic description of the processing and its purposes, an assessment of necessity and proportionality, an assessment of the risks to individuals, and the measures to address those risks. Article 35(9) adds that, where appropriate, the controller should seek the views of the people affected or their representatives.

:::example Mini-DPIA extract for the fractions pilot
**Processing.** Eight classes, about 220 pupils aged 11-12, answer five multiple-choice fractions questions at the start of some lessons. The tool stores pseudonymous learner ids, class codes, hashed joining codes for sign-in, item ids, answer choices and timestamps for 120 days.

**Necessity and proportionality.** Answer choices are needed to detect misconceptions. Timestamps are needed for the setup-time indicator. Names and emails are not needed and are not collected.

| Risk to learners | Likelihood | Severity | Mitigation |
|---|---|---|---|
| Pupils labelled "struggling" in front of peers | Medium | Medium | Summaries show patterns by misconception, not ranked pupil lists; teacher view only |
| Data reused for teacher performance management | Low | High | Contract and DPIA limit purpose to the pilot; no teacher-level comparisons produced |
| Breach exposes linkable data | Low | High | Pseudonyms only in the tool; lookup list stays in the school; encryption in transit and at rest |

**Views sought.** Draft shared with the school's data protection officer and discussed with a parent representative and the school council.
:::

:::warning Common mistake
Treating pseudonymous data as anonymous. If the school can link \`learner-0042\` back to a child, the data is still personal data and the law still applies. Pseudonymisation reduces risk; it does not remove your obligations.
:::

The DPIA is a living document. Update it when the tool changes, for example when a feature flag turns on a new data field, and keep it with the pilot's other design records.`,
          keyTerms: [
            {
              term: "Controller",
              definition: "The organisation that decides why and how personal data is processed; usually the school or trust in a pilot.",
            },
            {
              term: "Processor",
              definition: "An organisation that processes personal data on the controller's documented instructions, under a contract.",
            },
            {
              term: "Data inventory",
              definition: "A list of every stored field with its category, purpose and retention period.",
            },
            {
              term: "DPIA",
              definition: "Data protection impact assessment: describes processing, tests necessity and proportionality, assesses risks and records mitigations.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Audit a data inventory",
            prompt: `Write \`auditInventory(fields)\` that returns a list of issues as \`{ field, issue }\` objects, in the order of the input fields. For each field, check these rules in this order and report every one that applies:

1. Blank or missing \`purpose\`: issue \`"no-purpose"\`.
2. \`retentionDays\` not a positive number: issue \`"no-retention"\`.
3. \`category\` is \`"direct-identifier"\`: issue \`"remove-or-justify"\`.
4. \`category\` is \`"free-text"\`: issue \`"safeguarding-review"\`.

Fields with no problems produce no issues.`,
            starter: `const inventory = [
  { name: "learnerId", category: "pseudonymous", purpose: "link attempts within a class", retentionDays: 120 },
  { name: "answerChoice", category: "learning", purpose: "detect misconceptions", retentionDays: 120 },
  { name: "email", category: "direct-identifier", purpose: "", retentionDays: null },
  { name: "comment", category: "free-text", purpose: "pupil reflection", retentionDays: 30 },
];

function auditInventory(fields) {
  const issues = [];
  return issues;
}`,
            solution: `const inventory = [
  { name: "learnerId", category: "pseudonymous", purpose: "link attempts within a class", retentionDays: 120 },
  { name: "answerChoice", category: "learning", purpose: "detect misconceptions", retentionDays: 120 },
  { name: "email", category: "direct-identifier", purpose: "", retentionDays: null },
  { name: "comment", category: "free-text", purpose: "pupil reflection", retentionDays: 30 },
];

function auditInventory(fields) {
  const issues = [];
  for (const f of fields) {
    if (!f.purpose || f.purpose.trim() === "") issues.push({ field: f.name, issue: "no-purpose" });
    if (typeof f.retentionDays !== "number" || !(f.retentionDays > 0)) issues.push({ field: f.name, issue: "no-retention" });
    if (f.category === "direct-identifier") issues.push({ field: f.name, issue: "remove-or-justify" });
    if (f.category === "free-text") issues.push({ field: f.name, issue: "safeguarding-review" });
  }
  return issues;
}`,
            tests: [
              {
                name: "finds four issues in the sample inventory",
                check: "auditInventory(inventory).length === 4",
              },
              {
                name: "email gets three issues in rule order",
                check: "auditInventory(inventory).filter(i => i.field === 'email').map(i => i.issue).join(',') === 'no-purpose,no-retention,remove-or-justify'",
              },
              {
                name: "free text is flagged for safeguarding review",
                check: "auditInventory(inventory).some(i => i.field === 'comment' && i.issue === 'safeguarding-review')",
              },
              {
                name: "zero or text retention is not valid",
                check: "auditInventory([{ name: 'a', category: 'learning', purpose: 'x', retentionDays: 0 }, { name: 'b', category: 'learning', purpose: 'x', retentionDays: '90' }]).length === 2",
              },
              {
                name: "a clean inventory has no issues",
                check: "auditInventory(inventory.slice(0, 2)).length === 0",
              },
            ],
            hints: [
              "Use four independent if statements, not else-if, so one field can collect several issues.",
              "typeof f.retentionDays !== \"number\" catches null, undefined and strings.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A tool stores learner-0042 instead of a name, and the teacher keeps a list linking ids to pupils. Is the stored data personal data?",
              options: [
                "Not during the pilot, but it becomes so if kept for later analysis",
                "No: without names in the tool it is anonymous, so data protection law no longer applies",
                "Yes: it is pseudonymous, and the school can re-identify pupils with its list",
                "If the tool also stores emails, but not otherwise",
              ],
              answer: 2,
              feedback: [
                "The data is personal throughout the pilot.",
                "Anonymous data cannot be linked back to a person by anyone with reasonable means; here the school can.",
                "Correct: pseudonymisation reduces risk but the data remains personal data, so data protection law still applies.",
                "Re-identification through the teacher's list is enough; emails are not required.",
              ],
              explain: "Pseudonymous data that can be linked back to individuals is still personal data, with all the duties that brings.",
            },
            {
              type: "multi",
              prompt: "Which belong in a DPIA according to Article 35(7)? Select all that apply.",
              options: [
                "The signed consent of each person whose data is processed",
                "A systematic description of the processing and its purposes",
                "An assessment of risks to the people whose data is processed",
                "An assessment of necessity and proportionality",
              ],
              answers: [1, 2, 3],
              feedback: [
                "No: a DPIA assesses the processing. Article 35(7) does not ask for consent forms, and consent may not be the lawful basis.",
                "Yes: the article requires a systematic description of the processing and its purposes.",
                "Yes: the article requires a risk assessment, and then the measures to address those risks.",
                "Yes: the article requires an assessment of whether the processing is necessary and proportionate.",
              ],
              explain: "Article 35(7) requires a description, a necessity and proportionality assessment, a risk assessment and the measures to address those risks.",
            },
          ],
          takeaways: [
            "In most school pilots the school is the controller and the tool provider is a processor under contract.",
            "Every stored field needs a purpose, a category and a retention period; remove fields you cannot justify.",
            "A mini-DPIA describes processing, tests necessity, assesses risks to learners and records mitigations.",
            "Pseudonymous data is still personal data.",
          ],
          resources: [
            {
              title: "GDPR Article 25: Data protection by design and by default",
              url: "https://gdpr-info.eu/art-25-gdpr/",
              note: "Legal text",
            },
            {
              title: "GDPR Article 28: Processor",
              url: "https://gdpr-info.eu/art-28-gdpr/",
              note: "What a controller-processor contract must cover",
            },
          ],
        },
        {
          id: "accessibility-requirements",
          title: "Accessibility requirements: WCAG 2.2 AA from day one",
          objectives: [
            "Turn WCAG 2.2 AA into testable acceptance criteria for a pilot feature",
            "Identify WCAG 2.2 criteria that matter most for practice and quiz tools",
            "Build an accessible practice question with labels, a legend and a status region",
          ],
          body: `A pilot that excludes disabled learners is not a smaller version of a fair product; it is an unfair one, and its evidence is biased because it never saw the pupils who would struggle most. Set **WCAG 2.2 level AA** as the pilot's accessibility target from the first sprint. For the foundations of accessible teaching materials and classroom practice, see [Digital Classroom Accessibility](#/course/digital-classroom-accessibility). This lesson focuses on turning the standard into requirements a pilot team can build and test.

## From standard to acceptance criteria

WCAG success criteria are written to be technology-neutral, so teams often fail to apply them. Translate the relevant ones into acceptance criteria for each user story:

| User story | Acceptance criteria (WCAG 2.2 reference) |
|---|---|
| A pupil answers a practice question | Every option has a programmatic label (1.3.1, 4.1.2); all of it works with a keyboard alone (2.1.1); focus is visible and not hidden by sticky headers (2.4.7, 2.4.11) |
| A pupil sees feedback | Feedback is announced to screen readers without moving focus (4.1.3 Status Messages); it does not rely on colour alone (1.4.1); text contrast is at least 4.5:1 (1.4.3) |
| A pupil works on a timed check | The pupil can turn off, adjust or extend the time limit (2.2.1) |
| A pupil signs in | Sign-in does not require remembering or transcribing a password unless an alternative or support such as paste is available (3.3.8) |

## What WCAG 2.2 added

WCAG 2.2 became a W3C Recommendation in 2023 and added nine success criteria (and removed 4.1.1 Parsing as obsolete). Several matter directly for edtech:

- **2.5.8 Target Size (Minimum), AA:** pointer targets are at least 24 by 24 CSS pixels, or have enough spacing, with some exceptions. Small answer bubbles on tablets fail this easily.
- **2.5.7 Dragging Movements, AA:** anything done by dragging, such as ordering fractions on a number line, must also be possible with single pointer actions like tapping.
- **2.4.11 Focus Not Obscured (Minimum), AA:** a focused control is not entirely hidden by other content such as a sticky toolbar.
- **3.3.8 Accessible Authentication (Minimum), AA:** no cognitive function test, such as recalling a password, unless an alternative or assistance exists. Class codes that can be pasted, or sign-in through the school's single sign-on, help here.
- **3.2.6 Consistent Help (A)** and **3.3.7 Redundant Entry (A):** help appears in a consistent place, and learners are not asked to re-enter information they already gave.

## A worked example

:::example An accessible practice question
\`\`\`html
<main>
  <h1>Fractions check</h1>
  <form>
    <fieldset>
      <legend>What is 1/4 + 1/4?</legend>
      <input type="radio" id="q1-a" name="q1" value="a">
      <label for="q1-a">2/8</label>
      <input type="radio" id="q1-b" name="q1" value="b">
      <label for="q1-b">1/2</label>
      <input type="radio" id="q1-c" name="q1" value="c">
      <label for="q1-c">1/8</label>
    </fieldset>
    <button type="submit">Check answer</button>
  </form>
  <p role="status" aria-live="polite"></p>
</main>
\`\`\`
The \`fieldset\` and \`legend\` give the radio group its question as an accessible name. Each \`label\` is tied to its input by \`for\` and \`id\`, which also makes the text clickable, enlarging the target. The status paragraph is empty at load and filled by script after checking, so screen readers announce the feedback without focus moving away from the form.
:::

Markup is only half the job. The question also has to be clear: if one option were "2/4", which is correct but unsimplified, the item would be ambiguous for every learner, and a screen reader user would have no extra visual cues to guess the author's intent. Accessibility and clear content design go together, and testing with real learners finds problems like this that automated checkers never will.

## Testing and the accessibility statement

Automated checkers catch only part of WCAG. Combine them with keyboard-only testing, a screen reader pass (for example NVDA on Windows or VoiceOver on macOS and iOS), zoom to 200% and 400%, and, where possible, sessions with disabled learners. Then publish an **accessibility statement** for the pilot: the standard you target, known limitations and workarounds, how to request alternatives, and a contact. The W3C WAI provides guidance and a generator for such statements.

:::warning Common mistake
Planning to "fix accessibility after the pilot". Retrofitting is expensive, and in the meantime the pilot either excludes disabled pupils or embarrasses them in front of classmates. Excluding them also biases the evidence: you would be evaluating the tool only on learners it already suits.
:::`,
          keyTerms: [
            {
              term: "WCAG 2.2 AA",
              definition: "The Web Content Accessibility Guidelines version 2.2 at conformance level AA, the usual target for education services.",
            },
            {
              term: "Acceptance criteria",
              definition: "Testable conditions a feature must meet before it is considered done.",
            },
            {
              term: "Status message",
              definition: "A change in content, such as feedback, announced to assistive technology without moving focus (WCAG 4.1.3).",
            },
            {
              term: "Accessibility statement",
              definition: "A public page stating the accessibility standard targeted, known limitations, alternatives and a contact.",
            },
          ],
          exercise: {
            type: "code",
            language: "html",
            title: "Make a practice question accessible",
            prompt: `The starter question is inaccessible: no page language, no heading, options with no labels, no group label and feedback that screen readers will not announce. Fix it so that:

- the \`html\` element has a \`lang\` attribute
- the page has an \`h1\`
- the options are in a \`fieldset\` with a \`legend\` containing the question
- each of the three radio inputs has an \`id\` and a matching \`label for\`
- there is an empty feedback element with \`role="status"\` or \`aria-live="polite"\`
- the button is a real \`button\` element`,
            starter: `<!doctype html>
<html>
<head><title>Fractions check</title></head>
<body>
  <div class="big">Fractions check</div>
  <p>What is 1/4 + 1/4?</p>
  <input type="radio" name="q1" value="a"> 2/8
  <input type="radio" name="q1" value="b"> 1/2
  <input type="radio" name="q1" value="c"> 1/8
  <div class="btn" onclick="check()">Check</div>
  <div id="feedback"></div>
</body>
</html>`,
            solution: `<!doctype html>
<html lang="en">
<head><title>Fractions check</title></head>
<body>
  <main>
    <h1>Fractions check</h1>
    <form>
      <fieldset>
        <legend>What is 1/4 + 1/4?</legend>
        <input type="radio" id="q1-a" name="q1" value="a">
        <label for="q1-a">2/8</label>
        <input type="radio" id="q1-b" name="q1" value="b">
        <label for="q1-b">1/2</label>
        <input type="radio" id="q1-c" name="q1" value="c">
        <label for="q1-c">1/8</label>
      </fieldset>
      <button type="submit">Check answer</button>
    </form>
    <p id="feedback" role="status" aria-live="polite"></p>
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
                description: "The page has an h1 heading",
                selector: "h1",
              },
              {
                description: "The question is a fieldset with a legend",
                selector: "fieldset > legend",
                text: "1/4",
              },
              {
                description: "All three radio inputs have an id",
                selector: "input[type=radio][id]",
                min: 3,
              },
              {
                description: "Three labels are associated with inputs",
                selector: "label[for]",
                min: 3,
              },
              {
                description: "A status region will announce feedback",
                selector: "[role=status], [aria-live=polite]",
              },
              {
                description: "The control is a real button",
                selector: "button",
              },
            ],
            hints: [
              "Wrap the radios in <fieldset> and move the question text into <legend>.",
              "Give each input an id such as q1-a and add <label for=\"q1-a\">2/8</label>.",
              "Replace the clickable div with <button type=\"submit\">.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A fractions activity asks pupils to drag fraction cards onto a number line. Which WCAG 2.2 criterion is most directly at stake?",
              options: [
                "1.4.3 Contrast (Minimum) for the card labels",
                "2.2.1 Timing Adjustable",
                "3.2.6 Consistent Help",
                "2.5.7 Dragging Movements",
              ],
              answer: 3,
              feedback: [
                "Contrast matters everywhere but is not specific to dragging.",
                "Timing applies only if the task has a time limit.",
                "Consistent Help is about where help appears, not interaction method.",
                "Correct: the task must also be possible with single pointer actions, such as tap-to-select, tap-to-place.",
              ],
              explain: "2.5.7, added in WCAG 2.2, requires an alternative to dragging for people who cannot perform precise drag gestures.",
            },
            {
              type: "single",
              prompt: "Why is a status region with role=\"status\" better than moving focus to the feedback text?",
              options: [
                "Screen readers announce it without moving the learner's place in the form",
                "It keeps the feedback visually hidden so sighted pupils are not distracted while answering",
                "It gives the feedback text stronger visual emphasis",
                "Keyboard users cannot submit the form unless a status region is present on the page",
              ],
              answer: 0,
              feedback: [
                "Correct: status messages are announced without disrupting the user's position (WCAG 4.1.3).",
                "The feedback remains visible to everyone.",
                "role=\"status\" has no visual effect.",
                "Submission works with a real button regardless of the status region.",
              ],
              explain: "Status messages inform assistive technology users of changes without moving focus, which keeps their place in the task.",
            },
          ],
          takeaways: [
            "Set WCAG 2.2 AA as the pilot target and turn it into acceptance criteria per user story.",
            "Watch the 2.2 additions: target size, dragging alternatives, focus not obscured and accessible authentication.",
            "Use fieldset, legend, labels and a status region for practice questions.",
            "Combine automated checks with keyboard, screen reader and learner testing, and publish an accessibility statement.",
          ],
          resources: [
            {
              title: "Understanding SC 2.5.8 Target Size (Minimum)",
              url: "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html",
              note: "W3C WAI explanation and exceptions",
            },
            {
              title: "Understanding SC 4.1.3 Status Messages",
              url: "https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html",
              note: "How to announce feedback without moving focus",
            },
            {
              title: "Developing an Accessibility Statement (W3C WAI)",
              url: "https://www.w3.org/WAI/planning/statements/",
              note: "Guidance and generator",
            },
          ],
        },
        {
          id: "safeguarding-consent-ethics-procurement",
          title: "Safeguarding, consent, ethics review and procurement",
          objectives: [
            "Design a pilot that follows the school's safeguarding procedures and limits disclosure risks",
            "Distinguish research consent and assent from the lawful basis for processing data",
            "Plan the ethics, procurement and IT approvals a school pilot needs, and their lead times",
          ],
          body: `Privacy and accessibility protect learners' data and access. **Safeguarding** protects learners themselves. Add consent, ethics review and school procurement, and you have the approvals that decide whether your pilot starts on time or at all.

## Safeguarding by design

Safeguarding means protecting children from harm and acting when there are concerns. Schools have statutory duties; in England, for example, the Department for Education's *Keeping children safe in education* guidance requires every school to have a designated safeguarding lead. Your tool and your team must fit into the school's procedures, not create a parallel system.

Design choices reduce risk:

- **No direct messaging** between pilot staff and pupils, and no pupil-to-pupil chat, unless it is essential and moderated under the school's policy.
- **No free-text fields** for pupils unless a pilot question needs them. If you must have them, agree with the school who reads them, how quickly, and how concerns are passed to the designated safeguarding lead.
- **Visitors follow the school's rules.** Anyone observing or supporting lessons goes through the school's checks and is never alone with pupils.
- **A clear route for concerns.** Everyone on the pilot team knows that a concern goes to the school's designated safeguarding lead, immediately, and is not investigated by the team.

## Consent and assent

Two different things are often called "consent", and mixing them causes real problems.

1. **The lawful basis for processing personal data.** For a school using a tool as part of teaching, this is often not consent at all; the school decides the basis, usually with its data protection officer.
2. **Consent to take part in research or evaluation activities**, such as interviews, surveys or observation. This is an ethical requirement. For children, it usually means informed consent from parents or carers plus the child's own **assent**: an age-appropriate explanation and a genuine choice.

Whatever the model, participation must be voluntary, people must be able to withdraw without penalty, and you need a working process for withdrawal, including deleting the learner's evaluation data where possible. A pupil who opts out of the evaluation must still be taught well; the lesson cannot depend on the pilot.

:::example A consent plan for the fractions pilot
- **Using the tool in lessons:** part of normal teaching, under the school's lawful basis, described in a notice to families with an opportunity to raise concerns.
- **Evaluation activities** (pupil survey, small-group interviews): opt-in consent from parents or carers, plus pupil assent at the start of each session, with a "skip" option on every question.
- **Teacher interviews and logs:** written consent from each teacher, with the right to withdraw.
- **Withdrawal:** the teacher marks a pupil as withdrawn; their evaluation records are excluded and deleted within 10 school days.
:::

## Ethics review

Is your pilot research? It matters, because research with children usually needs review by an ethics committee (in universities, a research ethics committee; in the US, an institutional review board). In the US, the Common Rule defines research as a systematic investigation designed to contribute to generalisable knowledge. An internal evaluation for one school's decision may fall outside that definition, while the same pilot written up for publication may not. Do not decide this yourself: ask the relevant committee or the school's leadership, and record the answer. The British Educational Research Association's ethical guidelines are a useful reference for consent, harm and power in educational research even when formal review is not required.

## Procurement and IT approval

Schools and districts rarely let a tool in without checks, and those checks take time:

- **Data protection:** DPIA, data processing agreement, hosting location, retention and deletion terms.
- **Security:** a supplier security questionnaire, authentication method, encryption, incident response contacts.
- **IT:** network allowlisting of your domains, compatibility with managed devices and browsers, single sign-on configuration.
- **Accessibility:** your accessibility statement and evidence of testing.
- **Commercial:** even free pilots often need a signed agreement.

Ask each school for its process at the first meeting and plan backwards from the pilot start date. Approvals commonly take several weeks and can stall at the end of a term.

:::note Piloting an AI tool
If the tool uses AI, for example to write feedback or to judge pupils' answers, add four things to your approvals and DPIA: who checks the AI's output before it reaches pupils, and how often (human oversight); how pupils and teachers are told that AI is involved and what it can get wrong; extra data risks, such as pupils' work being sent to a model provider or used to train its models; and whether the use is regulated. The [European Commission's AI Act page](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai), for example, lists several education uses as high-risk in Annex III, point 3, including AI used to decide admission, to evaluate learning outcomes (including to steer what a learner does next), to assess the level of education a person can access, or to monitor behaviour in tests. Rules and their start dates differ between countries and are still changing, so ask the school's data protection officer which apply before the pilot starts.
:::

:::warning Common mistake
Letting enthusiastic teachers bypass approval: "Just send me the link and I'll use it with my class." It feels faster, but it leaves the teacher exposed, the school unaware of its data obligations and your evidence tainted if the pilot is later stopped. Every site goes through the same approvals.
:::`,
          keyTerms: [
            {
              term: "Safeguarding",
              definition: "Protecting children from harm and acting on concerns through the school's procedures.",
            },
            {
              term: "Designated safeguarding lead",
              definition: "The staff member in an English school responsible for safeguarding; pilot concerns go to them.",
            },
            {
              term: "Assent",
              definition: "A child's own agreement to take part, given after an age-appropriate explanation, alongside parental consent.",
            },
            {
              term: "Ethics review",
              definition: "Independent review of a study's risks, consent and safeguards by a committee such as a research ethics committee or IRB.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Which responsibility does this belong to?",
            prompt: "Sort each pilot situation into the area it mainly belongs to.",
            categories: ["Safeguarding", "Consent and ethics", "Procurement and IT"],
            items: [
              {
                text: "A pupil types \"I don't feel safe at home\" into a feedback box",
                category: "Safeguarding",
              },
              {
                text: "A parent asks how to withdraw their child from the pupil survey",
                category: "Consent and ethics",
              },
              {
                text: "The school firewall blocks the tool's API domain",
                category: "Procurement and IT",
              },
              {
                text: "A researcher wants to publish the pilot results in a journal",
                category: "Consent and ethics",
              },
              {
                text: "A pilot volunteer offers to message pupils privately with study tips",
                category: "Safeguarding",
              },
              {
                text: "The trust needs a security questionnaire and signed data processing agreement",
                category: "Procurement and IT",
              },
            ],
            explain: "Disclosures and adult-child contact are safeguarding matters for the school's procedures. Withdrawal and publication raise consent and ethics review. Network access, security questionnaires and agreements are procurement and IT approval.",
          },
          check: [
            {
              type: "scenario",
              scenario: "During a pilot session, a pupil tells a member of your team something that suggests they may be at risk of harm.",
              prompt: "What should the team member do?",
              options: [
                "Promise to keep it secret so the pupil keeps trusting the pilot team",
                "Pass the concern immediately to the school's designated safeguarding lead, following the school's procedure",
                "Note it in the pilot dataset for the evaluation",
                "Ask the pupil detailed questions to find out what happened",
              ],
              answer: 1,
              feedback: [
                "Never promise secrecy about safeguarding concerns.",
                "Correct: concerns go straight to the designated safeguarding lead under the school's procedures.",
                "A safeguarding concern is not evaluation data and must not be stored in the pilot dataset.",
                "Investigating is not the team's role and can harm any later process.",
              ],
              explain: "Pilot teams do not investigate safeguarding concerns. They pass them on immediately through the school's procedure.",
            },
            {
              type: "single",
              prompt: "Which statement about consent in a school pilot is accurate?",
              options: [
                "Children's views are not sought, because their parents give consent on their behalf",
                "Parental consent is the lawful basis a school uses when pupils' data is processed by a classroom tool",
                "The lawful basis for processing data and consent to join evaluation activities are different things",
                "Once a family consents, the pupil stays in the evaluation until the pilot ends",
              ],
              answer: 2,
              feedback: [
                "Children's own assent is an important part of ethical practice, alongside any parental consent.",
                "Schools often rely on other lawful bases for teaching tools; this is decided with the data protection officer.",
                "Correct: the school's lawful basis for using a tool in teaching is separate from ethical consent to research activities.",
                "Participants must be able to withdraw without penalty.",
              ],
              explain: "Keep the data protection lawful basis and research consent and assent separate, and make withdrawal genuinely possible.",
            },
          ],
          takeaways: [
            "Design out safeguarding risks: no private adult-pupil messaging, minimal free text, and a clear route to the designated safeguarding lead.",
            "Keep the lawful basis for processing separate from consent and assent for evaluation activities.",
            "Ask an ethics committee or school leadership whether your pilot counts as research; do not decide alone.",
            "Start procurement and IT approvals early; they take weeks and apply to every site.",
          ],
          resources: [
            {
              title: "Keeping children safe in education (GOV.UK)",
              url: "https://www.gov.uk/government/publications/keeping-children-safe-in-education--2",
              note: "Statutory safeguarding guidance for schools in England",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A pilot tool's data inventory includes pupils' dates of birth \"in case we want to analyse by age later\".",
            prompt: "What is the best action?",
            options: [
              "Keep it for now and delete it at the end of the five-year retention period",
              "Keep it and use age in months as a covariate when comparing pupils' rates of progress",
              "Keep it, but encrypt the field and give the key to the evaluation team",
              "Remove the field: it has no current purpose, and year group gives approximate age",
            ],
            answer: 3,
            feedback: [
              "A long retention period makes the problem worse: the field has no current purpose, so it should not be collected at all.",
              "No pilot question uses age in months, and collecting data for possible future analysis conflicts with data minimisation.",
              "Encryption reduces the impact of a breach but does not justify collecting data with no current purpose.",
              "Correct: data minimisation means not collecting data \"in case\". Year group is already known.",
            ],
            explain: "Under data protection by design, fields without a current, specific purpose should not be collected.",
          },
          {
            type: "multi",
            prompt: "Which are new success criteria introduced in WCAG 2.2 at level AA? Select all that apply.",
            options: [
              "3.3.8 Accessible Authentication (Minimum)",
              "2.5.7 Dragging Movements",
              "2.5.8 Target Size (Minimum)",
              "1.4.3 Contrast (Minimum)",
              "2.4.13 Focus Appearance",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes: new in 2.2, at AA.",
              "Yes: new in 2.2, at AA.",
              "Yes: new in 2.2, at AA, with a 24 by 24 CSS pixel minimum.",
              "No: contrast minimum has been in WCAG since 2.0.",
              "No: it is new in 2.2, but at level AAA, not AA.",
            ],
            explain: "WCAG 2.2 added nine criteria; 2.5.7, 2.5.8, 2.4.11 and 3.3.8 are among those at level AA.",
          },
          {
            type: "fill",
            prompt: "WCAG 2.2 Target Size (Minimum) requires pointer targets of at least 24 by 24 CSS ____, unless an exception applies.",
            accept: ["pixels", "pixel", "px"],
            explain: "Success criterion 2.5.8 sets a 24 by 24 CSS pixel minimum, with exceptions such as sufficient spacing and inline targets.",
          },
          {
            type: "single",
            prompt: "In a typical school pilot, who is the data controller?",
            options: [
              "The school or trust, which decides why and how pupils' data is processed",
              "The tool provider, because it designed the processing",
              "The pupils' parents",
              "The hosting company",
            ],
            answer: 0,
            feedback: [
              "Correct: the school decides the purpose and means; the tool provider usually acts as its processor.",
              "The provider acts on the school's instructions, so it is usually a processor, not the controller.",
              "Parents have rights over their children's data but do not control the processing.",
              "Hosting providers are typically sub-processors.",
            ],
            explain: "The controller decides the purposes and means of processing. In school pilots that is normally the school or trust.",
          },
          {
            type: "order",
            prompt: "Put these pilot preparation steps in a sensible order.",
            items: [
              "Draft the data inventory and mini-DPIA",
              "Get the school's sign-off on the DPIA, consent and safeguarding processes, and IT approval",
              "Once IT has approved the tool, check it on the school's own devices and network",
              "Start the pilot with the first class",
            ],
            explain: "The school can only sign off a DPIA that exists, so the inventory and mini-DPIA come first. IT approval comes before the tool goes onto school devices, and the device check must pass before any pupil uses it.",
          },
          {
            type: "short",
            prompt: "Explain why excluding pupils who use assistive technology from a pilot is both an ethical problem and an evidence problem.",
            modelAnswer: "Ethically, it denies disabled pupils the same opportunity as their peers and may be discriminatory. For evidence, it biases the sample: the pilot only sees learners the tool already suits, so feasibility and outcome results overstate how well it would work for a whole class.",
            keyPoints: [
              "Exclusion is unfair and may be discriminatory",
              "It biases the sample towards learners the tool suits",
              "Results then overstate feasibility and benefit for whole classes",
            ],
          },
        ],
      },
    },
    {
      id: "architecture-and-build",
      title: "Architecture and build",
      summary: "Choose a lean architecture for a pilot, design a minimal data model and event-logging plan, decide on integration and feature flags, and build a core feature with tests.",
      lessons: [
        {
          id: "lean-pilot-architecture",
          title: "A lean architecture for a pilot",
          objectives: [
            "Compare static-plus-small-API, local-first and hosted-platform architectures for a pilot",
            "Record an architecture decision with its context, options and consequences",
            "Implement an offline outbox that queues events and syncs them in order",
          ],
          body: `A pilot needs just enough architecture to run safely for a few weeks in a handful of schools, and to be thrown away or rebuilt if the decision is "stop" or "change direction". Over-engineering is expensive; under-engineering, such as losing a class's data because the Wi-Fi dropped, can end a pilot in its first week.

## Three common shapes

| Option | How it works | Good when | Watch out for |
|---|---|---|---|
| Static front end + small API | HTML, CSS and JavaScript served as static files; a small API (a few serverless functions or one small service) writes to a managed database | Teachers need summaries across devices; several schools; you need central monitoring | Hosting region and contracts; authentication; an outage stops every class |
| Local-first | All data lives in the browser (for example IndexedDB) and syncs to a server when possible, or never | Very patchy connectivity; tiny feasibility trials; strong privacy needs | Shared devices and cleared browsers lose data; teacher summaries are harder |
| Built on an existing platform | The pilot runs inside the school's learning platform as a quiz or plug-in | The platform already does most of the job; approval is quicker | Limited control over data and design; you may only get coarse logs |

For the fractions pilot, the team chooses a **static front end plus a small API**, with a local **outbox** in the browser. Teachers need a class summary on their own laptop, so data must reach a server, but classroom Wi-Fi is unreliable, so answers are queued locally and sent when the connection allows.

## Record the decision

An **architecture decision record (ADR)** is a short document that captures one significant decision. It protects the pilot when someone later asks "Why didn't you just use X?", and it is exactly the kind of evidence a school's IT team wants to see.

:::example An ADR for the fractions pilot
**ADR-003: Queue answers locally and sync in order.**

**Context.** Observations at two schools found Wi-Fi drops of several minutes during lessons. Losing answers would corrupt the misconception summary and frustrate pupils.

**Options.** (1) Require a live connection and show an error. (2) Fully local-first with no server. (3) Static front end with a local outbox that retries sending queued events.

**Decision.** Option 3. Events are stored in an in-browser queue with unique ids, sent in order, and removed only after the server confirms them. The server ignores duplicate ids.

**Consequences.** Summaries may lag by a few minutes during outages. Events are lost if a shared device's browser storage is cleared before syncing, so the teacher view shows "answers waiting to sync" per class.
:::

## Idempotency: why every event needs an id

Networks fail in awkward ways. A request can reach the server, but the reply can be lost, so the browser retries and the server receives the same answer twice. If the server simply counted every request, the summary would double-count. The fix is to give every event a unique id when it is created and to make the server **idempotent**: receiving the same event twice has the same effect as receiving it once.

\`\`\`javascript
const received = new Map();

function receive(event) {
  if (received.has(event.id)) return "duplicate ignored";
  received.set(event.id, event);
  return "stored";
}

console.log(receive({ id: "evt-001", type: "answer.submitted" })); // stored
console.log(receive({ id: "evt-001", type: "answer.submitted" })); // duplicate ignored
console.log(received.size); // 1
\`\`\`

The browser side must also keep its queue in order and stop at the first failure, so that events are never applied out of sequence. You will build that outbox in the exercise. In a real browser you would persist the queue in IndexedDB; here it lives in memory so you can test the logic.

The exercise also uses a synchronous \`send\`. A real send is asynchronous: make \`flush\` \`async\` and write \`if (!(await send(next))) break;\`, and do not start a second flush while one is running. Without \`await\`, \`send\` returns a Promise, which counts as true, so failed events are deleted. If \`send\` uses \`fetch\`, return \`response.ok\`, and return \`false\` if \`fetch\` throws: \`fetch\` does not reject on error statuses such as 401 or 500. Decide too what happens to an event the server rejects permanently. Set it aside and report it, or it will block the queue.

## Who can see what

A class code identifies a class. It must never, on its own, give access to results.

- Teachers sign in before they see any summary.
- Pupils sign in with the class code plus a private **joining code**. The teacher gives each pupil a printed card with their joining code.
- A school's single sign-on is another route, but it sends the server an account identifier for each pupil. If you use it, map that identifier to the \`learnerId\` on the server, and add it to your data inventory, DPIA and data model.
- The server works out the pseudonymous \`learnerId\` from that sign-in. It never trusts a \`learnerId\` sent by the browser, so a pupil can write only their own answers.
- On every request, the server checks which class the caller may write to or read.
- Limit repeated attempts, so that codes cannot be guessed.

:::warning Common mistake
Choosing the architecture you would want for a national product: microservices, a message bus, real-time dashboards. Each component adds hosting costs, security review and failure modes, and a pilot with eight classes gains nothing from them. Choose the simplest design that meets the pilot's questions and protections, and write down what you would change at scale.
:::

## Hosting and data location

Wherever the API runs, confirm where data is stored and who can access it, because the school's DPIA and contract depend on it. Use a provider whose region and terms you can state precisely, encrypt data in transit and at rest, and keep production credentials out of the code repository. Keep the hosting bill visible too: the cost of running the pilot becomes evidence in the sustainability decision at the end.`,
          keyTerms: [
            {
              term: "Local-first",
              definition: "An architecture where data lives primarily on the user's device and syncs to a server when possible.",
            },
            {
              term: "Architecture decision record (ADR)",
              definition: "A short document recording one significant decision: context, options, decision and consequences.",
            },
            {
              term: "Idempotent",
              definition: "An operation that has the same effect whether it is applied once or several times.",
            },
            {
              term: "Outbox",
              definition: "A local queue of events waiting to be sent to a server, removed only after the server confirms receipt.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Build an offline outbox",
            prompt: `Write \`createOutbox()\` that returns an object with three methods:

- \`add(event)\`: queue an event (each has a unique \`id\`). Ignore it if an event with the same id is already queued **or has already been sent**.
- \`flush(send)\`: send queued events **in order** by calling \`send(event)\`, which returns \`true\` on success and \`false\` on failure. Remove each event that succeeds. Stop at the first failure, leaving it and later events queued. Return the number sent.
- \`pending()\`: return the number of queued events.`,
            starter: `function createOutbox() {
  return {
    add(event) {},
    flush(send) {
      return 0;
    },
    pending() {
      return 0;
    },
  };
}`,
            solution: `function createOutbox() {
  const queue = [];
  const sentIds = new Set();
  return {
    add(event) {
      if (sentIds.has(event.id)) return;
      if (queue.some((e) => e.id === event.id)) return;
      queue.push(event);
    },
    flush(send) {
      let sent = 0;
      while (queue.length > 0) {
        const next = queue[0];
        if (!send(next)) break;
        queue.shift();
        sentIds.add(next.id);
        sent++;
      }
      return sent;
    },
    pending() {
      return queue.length;
    },
  };
}`,
            tests: [
              {
                name: "flushes all queued events when sending succeeds",
                check: "(() => { const o = createOutbox(); o.add({ id: 'e1' }); o.add({ id: 'e2' }); o.add({ id: 'e3' }); return o.flush(() => true) === 3 && o.pending() === 0; })()",
              },
              {
                name: "ignores a duplicate id that is still queued",
                check: "(() => { const o = createOutbox(); o.add({ id: 'e1' }); o.add({ id: 'e1' }); return o.pending() === 1; })()",
              },
              {
                name: "stops at the first failure and keeps the rest queued",
                check: "(() => { const o = createOutbox(); ['e1', 'e2', 'e3'].forEach(id => o.add({ id })); const n = o.flush(e => e.id !== 'e2'); return n === 1 && o.pending() === 2; })()",
              },
              {
                name: "sends in order across retries",
                check: "(() => { const o = createOutbox(); const log = []; ['e1', 'e2', 'e3'].forEach(id => o.add({ id })); let online = false; o.flush(e => { if (online) log.push(e.id); return online; }); online = true; o.flush(e => { log.push(e.id); return true; }); return log.join(',') === 'e1,e2,e3'; })()",
              },
              {
                name: "ignores an event that was already sent",
                check: "(() => { const o = createOutbox(); o.add({ id: 'e1' }); o.flush(() => true); o.add({ id: 'e1' }); return o.pending() === 0; })()",
              },
            ],
            hints: [
              "Keep an array for the queue and a Set of ids that have been sent.",
              "In flush, look at queue[0]; only shift it off after send returns true.",
              "Use break to stop at the first failure.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why must the server ignore events whose id it has already stored?",
              options: [
                "To keep the event table small enough for the summary queries to stay fast during lessons",
                "Retries after a lost reply can deliver the same event twice and double-count answers",
                "Because event ids are pseudonyms, so storing one twice would leak which pupil sent it",
                "Because a repeated id means a pupil submitted the same answer twice on purpose",
              ],
              answer: 1,
              feedback: [
                "Storage is a minor benefit; correctness is the point.",
                "Correct: idempotent handling makes retries safe.",
                "Event ids identify events, not pupils, and storing a duplicate leaks nothing.",
                "A repeated id comes from the outbox retrying after a lost reply, not from a pupil answering again.",
              ],
              explain: "When a reply is lost, the client cannot tell whether the event arrived, so it retries. Idempotent servers turn that into a harmless duplicate.",
            },
          ],
          takeaways: [
            "Pick the simplest architecture that answers the pilot questions and meets its protections.",
            "Record significant decisions in short ADRs with context, options and consequences.",
            "Give every event a unique id, queue it locally and make the server idempotent.",
            "Know where data is hosted; the DPIA and contracts depend on it.",
          ],
          resources: [
            {
              title: "Offline and background operation (MDN)",
              url: "https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Offline_and_background_operation",
              note: "Browser techniques for working without a connection",
            },
          ],
        },
        {
          id: "data-model-and-event-logging",
          title: "A minimal data model and event-logging plan",
          objectives: [
            "Design a minimal data model for a pilot using pseudonymous identifiers",
            "Write an event-logging plan in which every event serves a named indicator, pilot question or tool function",
            "Validate events against the plan in JavaScript, rejecting fields that are not allowed",
          ],
          body: `Logging is where good privacy intentions most often collapse. It is tempting to "log everything and decide later". For a pilot, the opposite rule works better: **log only what answers a pilot question or keeps the tool running**, and make the logging plan explicit enough that code can enforce it. For the theory and standards behind learning events, including xAPI's actor-verb-object statements and Caliper, see [Learning Event Data Models](#/course/learning-event-data-models). This lesson applies those ideas to the narrow needs of a pilot.

## A minimal data model

The fractions pilot needs five entities:

| Entity | Key fields | Notes |
|---|---|---|
| Class | classCode, siteId | Class codes are random, such as \`K7Q-M4X\`, not "Mr Smith's set 3" |
| Learner | learnerId, classCode, joiningCodeHash | Pseudonymous, such as \`learner-0042\`; the teacher holds the lookup. The joining code is for sign-in only: store a hash of it, and never put it in an event |
| Item | itemId, correct choice, misconception tags | Content, not personal data |
| Session | sessionId, learnerId, start and end time | One practice check |
| Attempt | sessionId, itemId, choice, correct | The core learning evidence |

Nothing here records names, emails, free text or device fingerprints. Each choice is deliberate. Add each of these fields, including session ids and timestamps, to your data inventory.

## From indicators to events

Work backwards from the logic model. For each indicator, ask which event, if any, provides the data:

\`\`\`json
{
  "allowedFields": ["eventId", "learnerId", "classCode", "sessionId", "itemId", "choice", "correct", "timestamp"],
  "events": {
    "session.started": { "required": ["eventId", "learnerId", "classCode", "sessionId", "timestamp"], "serves": ["lessons-with-check", "median-setup-minutes"] },
    "answer.submitted": { "required": ["eventId", "learnerId", "sessionId", "itemId", "choice", "correct", "timestamp"], "serves": ["misconception-summary"] },
    "session.completed": { "required": ["eventId", "learnerId", "sessionId", "timestamp"], "serves": ["completion-rate"] },
    "summary.viewed": { "required": ["eventId", "classCode", "timestamp"], "serves": ["teacher-uses-summary"] }
  }
}
\`\`\`

Every event names what it **serves**: an indicator from the logic model, a tool function or a further pilot question. Here, \`misconception-summary\` is the teacher's class summary, \`completion-rate\` asks whether pupils finish the check and \`teacher-uses-summary\` asks whether the summary is opened. The third indicator, \`lessons-adapted\`, comes from the teacher's log, so it needs no event. An event that serves nothing is a candidate for deletion. Notice that \`summary.viewed\` records the class, not which teacher looked or for how long: the pilot needs to know whether summaries are used, not to monitor teachers.

:::example Tracing one indicator
The indicator **median-setup-minutes** (lower is better, threshold 5) needs the time from the start of the lesson to the first \`session.started\` event in each class. The plan already records \`timestamp\` and \`classCode\` on \`session.started\`. The lesson start time comes from the teacher's short log, not from tracking anything else. No new event is needed, and no keystrokes, mouse movements or idle times are collected.
:::

## Enforcing the plan in code

A plan in a document is easy to drift from. A plan in code can reject events that break it, both in the browser before sending and on the server before storing. The checks are simple:

1. Is the event name in the plan?
2. Are all required fields present?
3. Are there any fields that are not in the allowed list?
4. Is the timestamp a valid UTC time?

Rejecting unknown fields is the important privacy control. If a developer adds \`pupilName\` "for debugging", validation fails immediately rather than months later in an audit.

:::warning Common mistake
Collecting fine-grained behavioural data such as keystrokes, time on each screen or tab switches "to measure engagement". It is invasive, it is rarely tied to any indicator, and it tends to be read as surveillance by teachers and families. If engagement matters, define it through events that already serve the pilot, such as sessions completed, and ask people directly in interviews.
:::

## Why write the plan early

Teams that write their event plan down early find later stages much easier. The DPIA can quote it. The data-pipeline tests in the next module can check against it. The evaluation can trust that each indicator has exactly one, documented source. And when the pilot ends, the plan tells you precisely what data exists to be returned or deleted.`,
          keyTerms: [
            {
              term: "Event-logging plan",
              definition: "A specification of which events a tool records, their required fields and the indicator, pilot question or tool function each serves.",
            },
            {
              term: "Allowed-field list",
              definition: "The complete set of fields any event may contain; anything else is rejected.",
            },
            {
              term: "Class code",
              definition: "A random code that groups learners without revealing a teacher's or class's name.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Validate events against the logging plan",
            prompt: `Write \`validateEvent(event, plan)\`. An event is an object with a \`name\` and other fields. Return an array of error strings (empty when the event is valid):

- \`"unknown-event"\` if \`plan.events[event.name]\` does not exist (return immediately with just this error).
- \`"missing:<field>"\` for each required field that is absent, in the order the plan lists them.
- \`"forbidden:<field>"\` for each field (other than \`name\`) not in \`plan.allowedFields\`, in the order they appear in the event.
- \`"bad-timestamp"\` if \`timestamp\` is present but is not a string ending in \`"Z"\` that \`Date.parse\` can read.`,
            starter: `const plan = {
  allowedFields: ["eventId", "learnerId", "classCode", "sessionId", "itemId", "choice", "correct", "timestamp"],
  events: {
    "session.started": { required: ["eventId", "learnerId", "classCode", "sessionId", "timestamp"] },
    "answer.submitted": { required: ["eventId", "learnerId", "sessionId", "itemId", "choice", "correct", "timestamp"] },
  },
};

function validateEvent(event, plan) {
  return [];
}`,
            solution: `const plan = {
  allowedFields: ["eventId", "learnerId", "classCode", "sessionId", "itemId", "choice", "correct", "timestamp"],
  events: {
    "session.started": { required: ["eventId", "learnerId", "classCode", "sessionId", "timestamp"] },
    "answer.submitted": { required: ["eventId", "learnerId", "sessionId", "itemId", "choice", "correct", "timestamp"] },
  },
};

function validateEvent(event, plan) {
  const spec = plan.events[event.name];
  if (!spec) return ["unknown-event"];
  const errors = [];
  for (const field of spec.required) {
    if (!(field in event)) errors.push("missing:" + field);
  }
  for (const field of Object.keys(event)) {
    if (field !== "name" && !plan.allowedFields.includes(field)) errors.push("forbidden:" + field);
  }
  if ("timestamp" in event) {
    const ts = event.timestamp;
    if (typeof ts !== "string" || !ts.endsWith("Z") || Number.isNaN(Date.parse(ts))) errors.push("bad-timestamp");
  }
  return errors;
}`,
            tests: [
              {
                name: "a valid event has no errors",
                check: "validateEvent({ name: 'session.started', eventId: 'e1', learnerId: 'learner-0042', classCode: 'K7Q-M4X', sessionId: 's1', timestamp: '2026-11-03T09:05:00Z' }, plan).length === 0",
              },
              {
                name: "unknown events are rejected on their own",
                check: "validateEvent({ name: 'mouse.moved', x: 3 }, plan).join(',') === 'unknown-event'",
              },
              {
                name: "missing required fields are listed in plan order",
                check: "validateEvent({ name: 'session.started', eventId: 'e1', timestamp: '2026-11-03T09:05:00Z' }, plan).join(',') === 'missing:learnerId,missing:classCode,missing:sessionId'",
              },
              {
                name: "fields outside the allowed list are forbidden",
                check: "validateEvent({ name: 'session.started', eventId: 'e1', learnerId: 'learner-0042', classCode: 'K7Q-M4X', sessionId: 's1', timestamp: '2026-11-03T09:05:00Z', pupilName: 'Amara' }, plan).join(',') === 'forbidden:pupilName'",
              },
              {
                name: "timestamps must be valid UTC strings",
                check: "validateEvent({ name: 'session.started', eventId: 'e1', learnerId: 'l', classCode: 'c', sessionId: 's', timestamp: '03/11/2026 09:05' }, plan).includes('bad-timestamp') && validateEvent({ name: 'session.started', eventId: 'e1', learnerId: 'l', classCode: 'c', sessionId: 's', timestamp: 1762160700000 }, plan).includes('bad-timestamp')",
              },
            ],
            hints: [
              "Look up the spec first and return [\"unknown-event\"] straight away if it is missing.",
              "Use the in operator to test whether a field exists on the event.",
              "Object.keys(event) gives fields in insertion order; skip \"name\".",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A developer wants to add a \"tab.switched\" event to measure whether pupils are distracted. What does the logging plan approach suggest?",
              options: [
                "Add it now without telling schools, and decide after the pilot whether it is worth analysing",
                "Add it, because extra behavioural data may explain results that the planned indicators miss",
                "Add it only if it serves a pre-defined indicator and passes privacy review",
                "Add it but give it a neutral name such as focus.changed so it seems less intrusive",
              ],
              answer: 2,
              feedback: [
                "Silent collection undermines trust and breaks data minimisation.",
                "More data adds risk and rarely answers the pilot's questions.",
                "Correct: events must serve an indicator, and invasive tracking needs strong justification it is unlikely to have.",
                "Renaming does not change what is collected.",
              ],
              explain: "Every event should trace to an indicator. Behavioural tracking like tab switches is invasive and seldom tied to a pilot question.",
            },
            {
              type: "single",
              prompt: "Why validate events against an allowed-field list rather than only checking required fields?",
              options: [
                "Required fields are optional in JSON",
                "It is the only way to check timestamps",
                "Allowed-field lists keep each event small, which matters when the outbox syncs over weak Wi-Fi",
                "Required-field checks never catch extra fields such as a pupil's name added by mistake",
              ],
              answer: 3,
              feedback: [
                "JSON has no concept of required fields; the plan defines them.",
                "Timestamp checks are separate.",
                "Size is a side effect, not the reason.",
                "Correct: an allow-list blocks any field not in the plan, which is the privacy control.",
              ],
              explain: "Required-field checks ensure completeness; an allow-list ensures nothing extra, such as personal data, slips in.",
            },
          ],
          takeaways: [
            "Model only the entities the pilot needs, with pseudonymous ids and random class codes.",
            "Every event in the logging plan names the indicator, pilot question or tool function it serves.",
            "Enforce the plan in code: reject unknown events, missing fields and fields outside an allow-list.",
            "Do not collect invasive behavioural data to proxy engagement.",
          ],
        },
        {
          id: "integration-and-feature-flags",
          title: "Integration choices and feature flags",
          objectives: [
            "Choose between a standalone tool and LTI integration for a pilot",
            "Explain the main types of feature flag and why pilots use them",
            "Implement deterministic, class-level feature-flag bucketing with a kill switch",
          ],
          body: `Two decisions shape how a pilot fits into school life: how learners reach the tool, and how you change its behaviour safely while the pilot runs.

## Standalone or integrated?

A **standalone** tool is a website pupils open directly, usually with a class code and a private joining code, or the school's single sign-on. An **integrated** tool launches from inside the school's learning platform, usually through the **Learning Tools Interoperability (LTI)** standard from 1EdTech. LTI 1.3 builds on OAuth 2.0 and OpenID Connect, and the LTI Advantage services add capabilities such as deep linking content into a course, returning scores to the gradebook and retrieving class membership. The details belong in [Learning Content Interoperability](#/course/learning-content-interoperability), and how schools set up and run their platforms is covered in [Learning Platform Basics](#/course/learning-platform-basics). The pilot question is which to choose:

| Consideration | Standalone with class codes | LTI integration |
|---|---|---|
| Time to build | Days | Weeks, including platform registration and testing |
| School approval | Usually simpler | Needs the platform administrator's cooperation at each site |
| Sign-in for pupils | Class code plus joining code, or school single sign-on | Seamless from the platform |
| Rostering | Teacher hands out joining cards; no roster import | Membership available from the platform |
| Data shared with you | Only what the tool collects | Platform may send identifiers and roles; minimise what you store |

For a first feasibility pilot, standalone is usually the right choice: it keeps the build small and avoids depending on each school's platform configuration. If the pilot succeeds, integration becomes a likely requirement for scale, and a second pilot can test it. Rostering standards such as 1EdTech's OneRoster matter at that stage too.

## Why feature flags?

A **feature flag** (or toggle) is configuration that switches behaviour on or off without deploying new code. Pete Hodgson's widely cited article distinguishes release toggles, experiment toggles, operational toggles and permission toggles. Pilots use all four:

- **Release:** a new summary design is built but switched off until it is tested.
- **Experiment:** half of the classes see version A of the feedback and half see version B. With only a few classes, a percentage hash can split very unevenly, so assign classes to the two versions from a recorded random list, balanced within each school.
- **Operational:** a **kill switch** disables a feature everywhere in seconds if it misbehaves.
- **Permission:** a feature is enabled only for sites that have completed approval.

## Bucketing classes, not learners

When a flag splits users into groups, the split must be **deterministic**: the same class gets the same answer every time, on every device. A common technique is to hash the flag name together with an identifier and take the result modulo 100 to get a bucket from 0 to 99.

In schools, bucket by **class**, not by learner. If half the pupils in a class see a new feedback design, they will compare screens, the teacher has to manage two versions, and the comparison is contaminated. Assigning whole classes keeps each classroom consistent, at a statistical cost you will meet in the evaluation module: you have far fewer independent units.

:::example Deterministic bucketing
\`\`\`javascript
function fnv1a(text) {
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash >>> 0;
}

const bucket = fnv1a("summary-v2:class-007") % 100;
console.log(bucket); // 12, every time, on every device
\`\`\`
With a 50% rollout, class-007 is in bucket 12, so it sees the new summary. Changing the flag name reshuffles the buckets, which is what you want for a new, independent experiment.
:::

:::warning Common mistake
Leaving flags in place forever. Every flag doubles the number of states the code can be in, and old flags make bugs hard to reproduce. Give each flag an owner and a removal date, and delete it when the pilot decision is made. Also, never use a flag to quietly turn on data collection that is not in the DPIA: flags change behaviour, not the rules.
:::

## Flags and evidence

Flag states are part of your evidence. If the summary design changed in week 3 for some classes, the evaluation must know which classes saw what and when. Log flag assignments at class level, keep a dated record of every change, and include it in the pilot report.`,
          keyTerms: [
            {
              term: "LTI",
              definition: "Learning Tools Interoperability: a 1EdTech standard for launching external tools from a learning platform.",
            },
            {
              term: "Feature flag",
              definition: "Configuration that switches behaviour on or off for some users or sites without deploying new code.",
            },
            {
              term: "Kill switch",
              definition: "An operational flag that disables a feature everywhere immediately.",
            },
            {
              term: "Deterministic bucketing",
              definition: "Assigning units to groups with a hash so the same unit always lands in the same group.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Class-level feature flags with a kill switch",
            prompt: `Using the provided \`fnv1a\` hash, write \`isEnabled(flag, context)\`. A flag has \`name\`, \`enabled\` (the kill switch), \`sites\` (an array of allowed site ids, or \`null\` for all sites) and \`percentage\` (0-100). The context has \`site\` and \`classCode\`.

Return \`false\` if the kill switch is off, or if \`sites\` is an array that does not include \`context.site\`. Otherwise compute \`bucket = fnv1a(flag.name + ":" + context.classCode) % 100\` and return \`bucket < flag.percentage\`.`,
            starter: `function fnv1a(text) {
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash >>> 0;
}

function isEnabled(flag, context) {
  return false;
}`,
            solution: `function fnv1a(text) {
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash >>> 0;
}

function isEnabled(flag, context) {
  if (!flag.enabled) return false;
  if (Array.isArray(flag.sites) && !flag.sites.includes(context.site)) return false;
  const bucket = fnv1a(flag.name + ":" + context.classCode) % 100;
  return bucket < flag.percentage;
}`,
            tests: [
              {
                name: "100% rollout is on for an allowed site",
                check: "isEnabled({ name: 'summary-v2', enabled: true, sites: ['school-a'], percentage: 100 }, { site: 'school-a', classCode: 'class-001' }) === true",
              },
              {
                name: "kill switch turns the feature off",
                check: "isEnabled({ name: 'summary-v2', enabled: false, sites: null, percentage: 100 }, { site: 'school-a', classCode: 'class-001' }) === false",
              },
              {
                name: "sites not on the list are excluded",
                check: "isEnabled({ name: 'summary-v2', enabled: true, sites: ['school-a'], percentage: 100 }, { site: 'school-b', classCode: 'class-001' }) === false",
              },
              {
                name: "bucketing is deterministic and uses the class code",
                check: "isEnabled({ name: 'summary-v2', enabled: true, sites: null, percentage: 13 }, { site: 'x', classCode: 'class-007' }) === true && isEnabled({ name: 'summary-v2', enabled: true, sites: null, percentage: 12 }, { site: 'x', classCode: 'class-007' }) === false",
              },
              {
                name: "a 50% rollout splits 200 classes roughly in half",
                check: "(() => { let on = 0; for (let i = 0; i < 200; i++) { if (isEnabled({ name: 'summary-v2', enabled: true, sites: null, percentage: 50 }, { site: 'x', classCode: 'class-' + String(i).padStart(3, '0') })) on++; } return on > 70 && on < 130; })()",
              },
            ],
            hints: [
              "Check the kill switch first, then the site list, then the bucket.",
              "Array.isArray(flag.sites) distinguishes a list from null.",
              "class-007 lands in bucket 12 for this flag name, so it is on when percentage > 12.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "The team wants to compare two feedback designs. A developer proposes assigning each pupil randomly so that every class has a mix.",
              prompt: "What is the main problem with pupil-level assignment here?",
              options: [
                "Pupils in the same class see different versions, compare them and the teacher has to manage both, contaminating the comparison",
                "Pupil-level assignment gives too few pupils in each group",
                "Teachers could not see which version each pupil had",
                "Randomising individual pupils is unethical in a school setting",
              ],
              answer: 0,
              feedback: [
                "Correct: in classrooms, contamination between conditions is a real risk, so whole classes are usually assigned together.",
                "Pupil-level assignment gives more independent units, not fewer; the problem is contamination.",
                "The tool can show teachers each pupil's version; the problem is that both versions run in one room.",
                "Randomisation can be appropriate with proper ethics and consent; the issue is the unit.",
              ],
              explain: "Assigning at class level keeps each classroom consistent and avoids contamination, though it reduces the number of independent units.",
            },
          ],
          takeaways: [
            "Standalone tools with class codes are usually faster for a first pilot; LTI integration often matters at scale.",
            "Pilots use release, experiment, operational (kill switch) and permission flags.",
            "Bucket deterministically and by class, not by learner, to avoid contamination.",
            "Log flag changes as evidence, and remove flags when the decision is made.",
          ],
          resources: [
            {
              title: "Learning Tools Interoperability (1EdTech)",
              url: "https://www.1edtech.org/standards/lti",
              note: "Overview of LTI and LTI Advantage",
            },
          ],
        },
        {
          id: "build-core-feature-with-tests",
          title: "Build the core feature with tests",
          objectives: [
            "Separate a pilot's core logic into pure functions that are easy to test",
            "Write unit tests that cover normal cases, edge cases and privacy rules",
            "Implement the misconception summary feature in JavaScript",
          ],
          body: `Every pilot has one feature that carries its theory of change. For the fractions pilot it is the **misconception summary**: a short list telling the teacher which misconceptions are common in the class, so they can reteach them. If that feature is wrong, the pilot tests the wrong thing. It deserves the most careful code and the most tests. The summary is only as good as the quiz items behind it: for writing distractors that diagnose specific misconceptions, see [Interactive Quiz Authoring](#/course/interactive-quiz-authoring) and [Misconception Diagnosis](#/course/misconception-diagnosis).

## Keep the core pure

Put the logic in **pure functions**: they take data in and return data out, with no network calls, no storage and no user interface. Pure functions are easy to test, easy to reason about and easy to reuse on the server and in the browser. The user interface then becomes a thin layer that calls them.

For the summary, items carry metadata linking each wrong option (a **distractor**) to the misconception it reveals. This is the part teachers help write, and it is the real intellectual content of the tool:

\`\`\`json
{
  "f1": { "prompt": "1/4 + 1/4 = ?", "correct": "b", "misconceptions": { "a": "add-denominators", "c": "multiply-instead" } },
  "f2": { "prompt": "1/3 + 1/6 = ?", "correct": "a", "misconceptions": { "b": "add-denominators", "d": "ignore-denominators" } }
}
\`\`\`

## A feedback function and its tests

Here is a smaller pure function the tool uses to give pupils immediate feedback, with a tiny test runner. You do not need a framework to start testing; a few lines of code are enough to make expectations executable.

\`\`\`javascript
const items = {
  f1: { correct: "b", misconceptions: { a: "add-denominators", c: "multiply-instead" } },
};

const hints = {
  "add-denominators": "Check the denominators: when they are the same, they stay the same.",
  "multiply-instead": "This question asks you to add, not multiply.",
};

function feedbackFor(itemId, choice) {
  const item = items[itemId];
  if (!item) return { ok: false, message: "Unknown question" };
  if (choice === item.correct) return { ok: true, message: "Correct" };
  const tag = item.misconceptions[choice];
  return { ok: false, message: tag ? hints[tag] : "Not quite. Try working it through again." };
}

let failures = 0;
function test(name, condition) {
  if (!condition) failures++;
  console.log((condition ? "pass " : "FAIL ") + name);
}

test("correct answer", feedbackFor("f1", "b").ok === true);
test("tagged distractor gives a targeted hint", feedbackFor("f1", "a").message.startsWith("Check the denominators"));
test("untagged wrong answer gives a general hint", feedbackFor("f1", "d").message.startsWith("Not quite"));
test("unknown item is handled", feedbackFor("zz", "a").ok === false);
console.log(failures === 0 ? "all tests passed" : failures + " failed");
\`\`\`

The four tests cover the normal case, the targeted case, the fallback and a defensive case. Notice that the feedback describes the mathematics, not the pupil: it never says "you are bad at fractions".

## What to test in the summary

:::example Designing tests before code
Before writing the summary function, the team lists its rules as test cases:

1. Count **distinct learners**, not attempts. A pupil who makes the same mistake on three items counts once per misconception.
2. Correct answers never count.
3. Wrong answers with no misconception tag do not count (they are noise for this feature).
4. Attempts on unknown items are ignored rather than crashing the summary.
5. Order by the number of learners, highest first, then by name so the output is stable.

Each rule becomes a test. Rule 1 is the one most likely to be broken, because the obvious implementation counts attempts.
:::

Rule 1 matters for the theory of change. A summary that says "add-denominators: 40" when 40 attempts came from 8 pupils would mislead the teacher into thinking most of the class needed reteaching.

:::warning Common mistake
Testing only the happy path with the sample data you used while building. The bugs that hurt pilots live at the edges: an empty class, an item that was edited mid-pilot, a pupil who answered twice because of a retry. Write at least one test for each rule and each edge you can think of, and add a test every time the pilot finds a bug.
:::

## Real-world application

Teams that test the core feature well can change it confidently during the pilot, behind a feature flag, when teachers ask for improvements. Teams that do not test it tend to freeze the code out of fear, or ship a fix that silently breaks the summary for half the classes. In the exercise you will build the summary itself and make it pass a set of tests based on the rules above.`,
          keyTerms: [
            {
              term: "Pure function",
              definition: "A function whose output depends only on its inputs and which has no side effects.",
            },
            {
              term: "Distractor",
              definition: "A wrong option in a multiple-choice item, ideally designed to reveal a specific misconception.",
            },
            {
              term: "Unit test",
              definition: "An automated check of one small piece of code, such as a single function, against an expected result.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Build the misconception summary",
            prompt: `Write \`summarise(attempts, items)\`. Each attempt is \`{ learnerId, itemId, choice }\`. Return an array of \`{ misconception, learners }\` where \`learners\` is the number of **distinct learners** who chose a distractor tagged with that misconception.

Ignore correct answers, untagged wrong answers and attempts on unknown items. Sort by \`learners\` descending, then by \`misconception\` alphabetically.`,
            starter: `const items = {
  f1: { correct: "b", misconceptions: { a: "add-denominators", c: "multiply-instead" } },
  f2: { correct: "a", misconceptions: { b: "add-denominators", d: "ignore-denominators" } },
};

const attempts = [
  { learnerId: "learner-0001", itemId: "f1", choice: "a" },
  { learnerId: "learner-0001", itemId: "f2", choice: "b" },
  { learnerId: "learner-0002", itemId: "f1", choice: "a" },
  { learnerId: "learner-0003", itemId: "f1", choice: "c" },
  { learnerId: "learner-0003", itemId: "f2", choice: "d" },
  { learnerId: "learner-0004", itemId: "f1", choice: "b" },
  { learnerId: "learner-0004", itemId: "f2", choice: "c" },
  { learnerId: "learner-0005", itemId: "zz", choice: "a" },
];

function summarise(attempts, items) {
  return [];
}`,
            solution: `const items = {
  f1: { correct: "b", misconceptions: { a: "add-denominators", c: "multiply-instead" } },
  f2: { correct: "a", misconceptions: { b: "add-denominators", d: "ignore-denominators" } },
};

const attempts = [
  { learnerId: "learner-0001", itemId: "f1", choice: "a" },
  { learnerId: "learner-0001", itemId: "f2", choice: "b" },
  { learnerId: "learner-0002", itemId: "f1", choice: "a" },
  { learnerId: "learner-0003", itemId: "f1", choice: "c" },
  { learnerId: "learner-0003", itemId: "f2", choice: "d" },
  { learnerId: "learner-0004", itemId: "f1", choice: "b" },
  { learnerId: "learner-0004", itemId: "f2", choice: "c" },
  { learnerId: "learner-0005", itemId: "zz", choice: "a" },
];

function summarise(attempts, items) {
  const learnersByTag = {};
  for (const a of attempts) {
    const item = items[a.itemId];
    if (!item || a.choice === item.correct) continue;
    const tag = item.misconceptions[a.choice];
    if (!tag) continue;
    if (!learnersByTag[tag]) learnersByTag[tag] = new Set();
    learnersByTag[tag].add(a.learnerId);
  }
  return Object.keys(learnersByTag)
    .map((tag) => ({ misconception: tag, learners: learnersByTag[tag].size }))
    .sort((x, y) => y.learners - x.learners || x.misconception.localeCompare(y.misconception));
}`,
            tests: [
              {
                name: "returns three misconceptions for the sample class",
                check: "summarise(attempts, items).length === 3",
              },
              {
                name: "counts distinct learners, not attempts",
                check: "summarise(attempts, items)[0].misconception === 'add-denominators' && summarise(attempts, items)[0].learners === 2",
              },
              {
                name: "ties are sorted alphabetically",
                check: "summarise(attempts, items).slice(1).map(s => s.misconception).join(',') === 'ignore-denominators,multiply-instead'",
              },
              {
                name: "correct, untagged and unknown-item answers are ignored",
                check: "summarise([{ learnerId: 'l1', itemId: 'f1', choice: 'b' }, { learnerId: 'l2', itemId: 'f2', choice: 'c' }, { learnerId: 'l3', itemId: 'nope', choice: 'a' }], items).length === 0",
              },
              {
                name: "an empty class gives an empty summary",
                check: "Array.isArray(summarise([], items)) && summarise([], items).length === 0 && summarise([{ learnerId: 'l9', itemId: 'f1', choice: 'c' }], items)[0].learners === 1",
              },
            ],
            hints: [
              "Keep a Set of learner ids per misconception tag.",
              "Skip attempts where the item is unknown, the choice is correct, or the choice has no tag.",
              "Convert to an array of objects, then sort with a tie-breaker.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why does the summary count distinct learners rather than attempts?",
              options: [
                "Attempt counts are personal data, whereas a count of distinct learners is anonymous",
                "One pupil repeating a mistake would otherwise look like many pupils needing help",
                "Teachers find smaller numbers less alarming, so a learner count avoids over-reacting",
                "Counting attempts would make the summary query too slow for a class",
              ],
              answer: 1,
              feedback: [
                "Privacy is not the reason: both counts come from the same pseudonymous event data, and the choice depends on what the teacher's decision needs.",
                "Correct: the teacher's decision depends on how many pupils hold the misconception.",
                "The aim is accuracy, not smaller numbers.",
                "Performance is not the reason.",
              ],
              explain: "The summary informs a teaching decision about how many pupils need help, so it must count pupils, not attempts.",
            },
            {
              type: "multi",
              prompt: "Which make the core logic easier to test? Select all that apply.",
              options: [
                "Passing items and attempts in as arguments, not reading them from the page",
                "Mixing the summary calculation into the button click handler",
                "Keeping it in pure functions with no network or storage calls",
                "Relying on clicking through the check in the browser as a pupil would",
              ],
              answers: [0, 2],
              feedback: [
                "Yes: inputs passed as arguments can be supplied directly by a test.",
                "No: logic inside UI handlers is hard to test in isolation.",
                "Yes: pure functions can be tested with plain data.",
                "No: click-through testing is useful, but it is slow and cannot isolate the summary logic the way unit tests on pure functions can.",
              ],
              explain: "Pure functions that take their inputs as arguments are easy to test. Rules written as tests and regression tests then keep the most important feature safe to change.",
            },
          ],
          takeaways: [
            "The core feature carries the theory of change, so it gets the most careful code and tests.",
            "Keep core logic in pure functions; the UI is a thin layer around them.",
            "Turn each rule and edge case into a test, and add a test for every bug found.",
            "Write feedback about the work, never labels about the learner.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A feasibility pilot will run in two schools for six weeks. Teachers need a class summary on their own laptops. Wi-Fi drops for a few minutes most lessons.",
            prompt: "Which architecture fits best?",
            options: [
              "Require a live connection and ask teachers to restart the lesson whenever Wi-Fi drops",
              "A microservice platform with a real-time message bus so summaries update instantly",
              "A static front end and small API, with a local outbox that syncs when online",
              "Fully local-first with no server at all",
            ],
            answer: 2,
            feedback: [
              "Lost lesson time would undermine feasibility and frustrate pupils.",
              "Far more complexity and cost than a two-school, six-week pilot needs.",
              "Correct: data reaches the teacher's device, and the outbox queues answers through outages.",
              "Without a server, summaries cannot reach the teacher's own laptop easily.",
            ],
            explain: "Choose the simplest architecture that meets the pilot's needs: here, central summaries plus resilience to short outages.",
          },
          {
            type: "fill",
            prompt: "A server that stores an event once no matter how many times the same event id is received is said to be ____.",
            accept: ["idempotent", "idempotence"],
            explain: "Idempotent processing makes client retries safe.",
          },
          {
            type: "scenario",
            scenario: "A teacher of class 7A is signed in. She edits the address in her browser so that it asks for the summary of class 7B, which she does not teach.",
            prompt: "What should happen?",
            options: [
              "The server returns the summary, because the class code in the address is valid",
              "The server checks which classes she teaches and refuses the request",
              "The browser compares the class codes and hides the summary if they differ",
              "The server returns the summary, because she has signed in as a teacher",
            ],
            answer: 1,
            feedback: [
              "A class code identifies a class. It must never give access to results on its own.",
              "Correct: the server checks on every request which class the caller may read.",
              "By then the data has already reached her browser. The check belongs on the server.",
              "Signing in shows who she is, not which classes she may see.",
            ],
            explain: "The server decides access on every request, from the signed-in user, not from anything the browser sends.",
          },
          {
            type: "multi",
            prompt: "Which events or fields should a fractions practice pilot avoid logging? Select all that apply.",
            options: [
              "The answer choice for each item",
              "Pupils' full names inside events",
              "Keystroke timings while pupils type",
              "Which item each answer belongs to",
            ],
            answers: [1, 2],
            feedback: [
              "No: answer choices drive the misconception summary.",
              "Yes: names are unnecessary; use pseudonymous ids.",
              "Yes: invasive and not linked to any indicator.",
              "No: without the item id the misconception summary cannot be built.",
            ],
            explain: "Log what serves an indicator. Answer choices do; keystrokes, names and tab switches do not.",
          },
          {
            type: "debug",
            prompt: "This flag check should disable the feature when the kill switch is off, but the feature stays on. Click the faulty line.",
            language: "javascript",
            code: `function isEnabled(flag, context) {
  if (flag.enabled) return false;
  if (Array.isArray(flag.sites) && !flag.sites.includes(context.site)) return false;
  const bucket = fnv1a(flag.name + ":" + context.classCode) % 100;
  return bucket < flag.percentage;
}`,
            answerLine: 2,
            fix: "  if (!flag.enabled) return false;",
            explain: "The condition is inverted: it disables the feature when the switch is on. It should return false when enabled is false.",
          },
          {
            type: "single",
            prompt: "Why do pilots usually assign feature-flag variants by class rather than by learner?",
            options: [
              "To cut the number of database lookups the flag service has to make",
              "To keep the new feature hidden from teachers until the pilot ends",
              "To comply with data protection rules against assigning pupils to variants one by one",
              "To keep each classroom consistent and avoid contamination between conditions",
            ],
            answer: 3,
            feedback: [
              "Lookup cost is trivial either way; class-level assignment is about how teaching happens.",
              "Hiding the feature from teachers is not the aim; teachers usually need to see what their class sees.",
              "No law forbids individual assignment; it is sometimes used, with ethics approval and consent.",
              "Correct: pupils in one room would otherwise compare versions and teachers would juggle both.",
            ],
            explain: "Class-level assignment matches how teaching happens and keeps the comparison clean, at the cost of fewer independent units.",
          },
          {
            type: "single",
            prompt: "For a first feasibility pilot, when is a standalone tool with class codes usually preferable to LTI integration?",
            options: [
              "When speed of build and approval matter more than single sign-on",
              "When the pilot needs richer personal data than the learning platform would pass on",
              "When the school's platform cannot be configured, since otherwise LTI is required",
              "When the school has no reliable internet, so the tool has to run offline",
            ],
            answer: 0,
            feedback: [
              "Correct: standalone keeps the build small and avoids depending on each platform's configuration.",
              "Neither choice should be driven by collecting more data.",
              "LTI is valuable, often at scale, but a first pilot does not need it even where the platform supports it.",
              "Both options need connectivity at some point.",
            ],
            explain: "LTI adds weeks of work and per-site dependencies. A first pilot can often test feasibility without it and leave integration for the next stage.",
          },
          {
            type: "short",
            prompt: "Explain how an event-logging plan supports privacy and evaluation at the same time.",
            modelAnswer: "Each event in the plan names the indicator it serves, so the evaluation knows exactly where every measure comes from. Because events and fields are listed explicitly and enforced with validation and an allow-list, nothing outside the plan, such as names or behavioural tracking, can be collected by accident, which supports data minimisation and the DPIA.",
            keyPoints: [
              "Events trace to indicators, giving each measure a documented source",
              "Allow-lists and validation block unplanned fields",
              "The plan supports data minimisation and the DPIA",
            ],
          },
        ],
      },
    },
    {
      id: "quality-and-testing",
      title: "Quality and testing",
      summary: "Make the pilot trustworthy before launch: unit and accessibility testing, classroom usability testing, a readiness gate, data-pipeline validation with synthetic data, and a plan for failure modes and support.",
      lessons: [
        {
          id: "unit-and-accessibility-testing",
          title: "A testing strategy: unit tests and accessibility checks",
          objectives: [
            "Plan a proportionate testing strategy for a pilot across logic, devices and assistive technology",
            "Combine automated accessibility checks with manual keyboard and screen reader testing",
            "Find and fix an edge-case bug using failing unit tests",
          ],
          body: `A pilot does not need the test suite of a mature product, but it does need confidence in the parts that could harm learners, mislead teachers or corrupt the evidence. Testing effort should follow risk.

## Where to spend testing effort

| Layer | What to test | How |
|---|---|---|
| Core logic | Scoring, feedback, misconception summary, flag bucketing | Automated unit tests on pure functions |
| Data | Events match the logging plan; nothing forbidden is sent | Validation tests; pipeline checks with synthetic data |
| Interface | Core tasks work on the school's actual devices and browsers | Manual checks on a device matrix |
| Accessibility | Keyboard, screen reader, zoom, contrast, target size | Automated checker plus manual testing |
| Classroom flow | 30 pupils signing in at once, a cover teacher running the lesson | Rehearsal on site (next lesson) |

Unit tests give the best return for core logic: they run in seconds and catch the subtle errors that make summaries and scores wrong. Manual testing is unavoidable for the interface, because the real constraints are physical: a sticky trackpad on an old laptop, a tablet in a protective case, a screen reader on a school-managed device with restricted settings.

## Edge cases that matter in classrooms

Most scoring bugs live at the edges. In a classroom, the edges are not rare:

- A pupil opens the check and answers nothing before the bell (zero answers).
- A pupil skips a question (a missing answer is not a wrong answer).
- A retry sends the same answer twice.
- An item is corrected mid-pilot, so older attempts refer to an old version.

:::example A bug found by tests
The first version of the session score looked like this:

\`\`\`javascript
function sessionScore(attempts) {
  const correct = attempts.filter((a) => a.correct).length;
  return { answered: attempts.length, correct, percent: Math.round((correct / attempts.length) * 100) };
}

console.log(sessionScore([{ choice: "b", correct: true }, { choice: null, correct: false }]));
// { answered: 2, correct: 1, percent: 50 }  - the skipped item counts as answered
console.log(sessionScore([]));
// { answered: 0, correct: 0, percent: NaN } - NaN would break the teacher's summary
\`\`\`

Two tests expose two bugs: skipped items are counted as answered, and an empty session produces \`NaN\`. Both would have reached teachers, and the \`NaN\` would have appeared as a blank or broken class average. You will fix this function in the exercise.
:::

## Accessibility testing

Automated checkers such as axe-core or WAVE are worth running on every page, ideally in continuous integration, because they catch missing labels, missing alternative text, some contrast failures and invalid ARIA quickly. But they can only detect a portion of WCAG issues. They cannot tell whether a label is meaningful, whether the focus order makes sense or whether feedback is announced at the right moment.

Add a short manual protocol for each release of the pilot:

1. **Keyboard only.** Complete a practice check without a mouse. Can you reach and operate everything? Is focus always visible and never hidden behind a sticky bar?
2. **Screen reader.** Complete the check with NVDA or VoiceOver. Are the question, options and feedback announced clearly and in order?
3. **Zoom and reflow.** At 200% and 400% zoom, is anything cut off or overlapping?
4. **Touch.** On a tablet, are answer targets comfortably large (at least the 24 by 24 CSS pixel minimum of WCAG 2.2)?
5. **Time.** If anything is timed, can it be extended or turned off?

Record results in a simple table per release, so the accessibility statement stays accurate.

:::warning Common mistake
Reading a clean automated report as "accessible". A page can pass every automated rule and still be unusable with a screen reader, for example if feedback appears silently or the focus jumps to the top after each answer. Treat automated results as the floor, not the finish line.
:::

## Testing on the school's devices

Before launch, run the full flow on the devices pupils will actually use, logged in as a pupil account with the school's restrictions. Managed devices often block pop-ups, third-party cookies, downloads or particular domains. Discovering that in the first live lesson costs the pilot a week of goodwill.`,
          keyTerms: [
            {
              term: "Edge case",
              definition: "An input at the boundary of normal operation, such as an empty session or a skipped answer.",
            },
            {
              term: "Device matrix",
              definition: "The list of devices, browsers and assistive technologies a tool is tested on.",
            },
            {
              term: "Automated accessibility checker",
              definition: "A tool that scans pages for detectable WCAG failures; it finds only a subset of issues.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Fix the session score",
            prompt: `The starter \`sessionScore(attempts)\` has two bugs that the tests expose. Each attempt has \`choice\` (\`null\` if skipped) and \`correct\`.

Fix it so that:
- \`answered\` counts only attempts whose \`choice\` is not \`null\`
- \`correct\` counts correct attempts
- \`percent\` is the rounded percentage of **answered** items that were correct, and \`0\` when nothing was answered.`,
            starter: `function sessionScore(attempts) {
  const correct = attempts.filter((a) => a.correct).length;
  return { answered: attempts.length, correct, percent: Math.round((correct / attempts.length) * 100) };
}`,
            solution: `function sessionScore(attempts) {
  const answered = attempts.filter((a) => a.choice !== null).length;
  const correct = attempts.filter((a) => a.choice !== null && a.correct).length;
  const percent = answered === 0 ? 0 : Math.round((correct / answered) * 100);
  return { answered, correct, percent };
}`,
            tests: [
              {
                name: "normal session",
                check: "(() => { const s = sessionScore([{ choice: 'a', correct: true }, { choice: 'b', correct: false }, { choice: 'c', correct: true }, { choice: 'a', correct: true }]); return s.answered === 4 && s.correct === 3 && s.percent === 75; })()",
              },
              {
                name: "skipped items are not counted as answered",
                check: "(() => { const s = sessionScore([{ choice: 'b', correct: true }, { choice: null, correct: false }]); return s.answered === 1 && s.percent === 100; })()",
              },
              {
                name: "an empty session gives 0, not NaN",
                check: "(() => { const s = sessionScore([]); return s.answered === 0 && s.correct === 0 && s.percent === 0; })()",
              },
              {
                name: "all skipped gives 0",
                check: "sessionScore([{ choice: null, correct: false }, { choice: null, correct: false }]).percent === 0",
              },
            ],
            hints: [
              "Filter on a.choice !== null to count answered items.",
              "Guard the division: when answered is 0, return 0.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "An automated checker reports zero errors on the practice page. What can you conclude?",
              options: [
                "The page meets WCAG 2.2 AA",
                "Detectable issues are fixed, but manual keyboard and screen reader testing is still needed",
                "Screen reader users will be able to complete the check, because the tool found no missing labels",
                "No further accessibility work is needed for the pilot",
              ],
              answer: 1,
              feedback: [
                "Conformance needs manual evaluation of criteria tools cannot judge.",
                "Correct: automated tools find only part of the issues; manual testing covers the rest.",
                "Tools cannot judge announcement timing, meaningful labels or focus order.",
                "Real assistive technology testing is still required.",
              ],
              explain: "Automated accessibility checks are a floor. Many WCAG criteria require human judgement.",
            },
          ],
          takeaways: [
            "Spend testing effort where errors would harm learners, mislead teachers or corrupt evidence.",
            "Unit-test the core logic, especially classroom edge cases such as empty and skipped sessions.",
            "Pair automated accessibility checks with keyboard, screen reader, zoom and touch testing.",
            "Test on the school's own managed devices before the first live lesson.",
          ],
          resources: [
            {
              title: "Evaluating Web Accessibility Overview (W3C WAI)",
              url: "https://www.w3.org/WAI/test-evaluate/",
              note: "Approaches and tools for accessibility evaluation",
            },
          ],
        },
        {
          id: "usability-and-readiness",
          title: "Usability testing before launch and the readiness gate",
          objectives: [
            "Plan pre-launch usability tests that rehearse real classroom conditions",
            "Rate usability findings by severity and decide what must be fixed before launch",
            "Implement a pilot-readiness gate that separates blockers from warnings",
          ],
          body: `Usability testing tells you whether people can use the tool. Pilot readiness tells you whether the whole system, including people, devices, approvals and support, is ready for real lessons. You need both before the first class logs in. For methods such as think-aloud sessions, task design and recruiting, see [Educational App Usability Testing](#/course/educational-app-usability-testing). This lesson focuses on what is specific to a pilot launch.

## Test the classroom, not just the screen

Lab-style usability tests with one participant at a time are valuable, but a pilot also needs a **classroom rehearsal**: running a full lesson segment in a real room, with real devices, under realistic time pressure. Things that never appear in one-to-one tests appear immediately:

- Thirty pupils typing the class code at once, with several mistyping it.
- A teacher trying to project the summary while also answering questions.
- A pupil using a screen reader who needs the check to start without a mouse.
- The bell going two minutes before the last pupils finish.

Plan two kinds of session before launch:

1. **Teacher walkthroughs** (one or two teachers each): set up a class, run a check and read the summary, while thinking aloud. Time the setup.
2. **A classroom rehearsal** with one consenting class, ideally the teacher who will run the pilot, with a team member observing silently and timing each phase. Hold it only after the school has signed off the DPIA, IT approval, safeguarding briefing and consent arrangements, or use made-up accounts that record nothing about real pupils.

## Rating severity

Each problem found gets a severity rating so you can decide what to fix. A common scale, described by the Nielsen Norman Group, runs from 0 (not a usability problem) to 4 (usability catastrophe). Severity combines how often the problem occurs, how badly it affects people when it does, and whether they can work around it.

:::example Triage after a rehearsal
| Finding | Severity | Decision |
|---|---|---|
| Class codes like \`7O-I10\` were mistyped by 6 of 28 pupils (O and 0, I and 1 confused) | 3 | Fix before launch: remove ambiguous characters from codes |
| Screen reader announced feedback only after focus left the button | 4 | Fix before launch: use a status region |
| Teacher could not find the summary from the home page within 1 minute | 3 | Fix before launch: add a direct link |
| Pupils wanted a progress bar | 1 | Log for later; not needed for any pilot question |
| Summary colours hard to distinguish when projected | 2 | Fix during the first week, and use labels as well as colour meanwhile |
:::

A severity 4 problem that affects pupils who use assistive technology is a blocker, even if only one pupil in the class experiences it.

## The readiness gate

Pilot readiness is a checklist with two levels. **Must** items are gates: if any is not done, you do not launch. **Should** items are important but can be completed with a workaround or shortly after launch.

| Item | Level |
|---|---|
| DPIA signed off by the school | must |
| Safeguarding briefing completed for all pilot staff | must |
| Consent and withdrawal process live | must |
| All severity 3 and 4 usability findings fixed | must |
| Tool tested on the school's devices and network | must |
| Support contacts and incident process shared with teachers | must |
| Teacher quick-start guide printed | should |
| Accessibility statement published | must |
| Dashboard for pilot monitoring finished | should |

:::warning Common mistake
Launching on the planned date because "the school is expecting us", with a must item still open. A delayed start costs a week. A launch without signed approvals, a working withdrawal process or a fix for a blocking accessibility bug can end the pilot and damage the school's trust in every future project. Agree with schools in advance that the readiness gate decides the start date.
:::

## Real-world application

A readiness review meeting a week before launch, attended by the pilot lead, a teacher and the school's data protection or IT contact, walks through the checklist item by item. Writing the gate as code, as you will in the exercise, means the same rule is applied at every site and the launch decision is recorded with the evidence that supported it.`,
          keyTerms: [
            {
              term: "Classroom rehearsal",
              definition: "A realistic run-through of a pilot lesson in a real room, with real devices and time pressure.",
            },
            {
              term: "Severity rating",
              definition: "A score for a usability problem combining frequency, impact and persistence, often on a 0 to 4 scale.",
            },
            {
              term: "Readiness gate",
              definition: "A checklist of must and should items; any open must item blocks launch.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Implement the readiness gate",
            prompt: `Write \`readinessGate(checklist)\`. Each item has \`id\`, \`level\` (\`"must"\` or \`"should"\`) and \`done\` (boolean).

Return \`{ ready, blockers, warnings }\`:
- \`blockers\`: ids of must items not done, in checklist order
- \`warnings\`: ids of should items not done, in checklist order
- \`ready\`: \`true\` only if there are no blockers

An empty checklist is **not** ready: return \`ready: false\` with the blocker \`"empty-checklist"\`.`,
            starter: `const checklist = [
  { id: "dpia-signed", level: "must", done: true },
  { id: "safeguarding-briefing", level: "must", done: true },
  { id: "severity-3-4-fixed", level: "must", done: false },
  { id: "quick-start-printed", level: "should", done: false },
  { id: "devices-tested", level: "must", done: true },
];

function readinessGate(checklist) {
  return { ready: true, blockers: [], warnings: [] };
}`,
            solution: `const checklist = [
  { id: "dpia-signed", level: "must", done: true },
  { id: "safeguarding-briefing", level: "must", done: true },
  { id: "severity-3-4-fixed", level: "must", done: false },
  { id: "quick-start-printed", level: "should", done: false },
  { id: "devices-tested", level: "must", done: true },
];

function readinessGate(checklist) {
  if (checklist.length === 0) return { ready: false, blockers: ["empty-checklist"], warnings: [] };
  const blockers = checklist.filter((i) => i.level === "must" && !i.done).map((i) => i.id);
  const warnings = checklist.filter((i) => i.level === "should" && !i.done).map((i) => i.id);
  return { ready: blockers.length === 0, blockers, warnings };
}`,
            tests: [
              {
                name: "an open must item blocks launch",
                check: "(() => { const r = readinessGate(checklist); return r.ready === false && r.blockers.join(',') === 'severity-3-4-fixed'; })()",
              },
              {
                name: "open should items are warnings, not blockers",
                check: "readinessGate(checklist).warnings.join(',') === 'quick-start-printed'",
              },
              {
                name: "ready when every must item is done",
                check: "(() => { const r = readinessGate(checklist.map(i => i.level === 'must' ? { ...i, done: true } : i)); return r.ready === true && r.blockers.length === 0 && r.warnings.length === 1; })()",
              },
              {
                name: "an empty checklist is not ready",
                check: "(() => { const r = readinessGate([]); return r.ready === false && r.blockers[0] === 'empty-checklist'; })()",
              },
            ],
            hints: ["Handle the empty checklist first.", "Use filter then map to collect ids in order."],
          },
          check: [
            {
              type: "scenario",
              scenario: "A rehearsal finds that the feedback is not announced to a pupil using a screen reader. Only one pupil in the pilot classes uses one.",
              prompt: "How should the team treat this finding?",
              options: [
                "As low severity, because it affects one pupil",
                "Log it for the next version and give that pupil a printed copy meanwhile",
                "As a blocker to fix before launch",
                "Ask the pupil to sit the pilot out and use the usual paper task",
              ],
              answer: 2,
              feedback: [
                "Severity reflects impact on the people affected, not just how many there are.",
                "A paper substitute still excludes the pupil from the core feature for the whole pilot.",
                "Correct: the pupil cannot use the core feature, and a failure like that is a top-severity issue.",
                "Excluding the pupil is unfair and biases the evidence.",
              ],
              explain: "A problem that completely blocks some learners is a launch blocker, however few are affected.",
            },
            {
              type: "single",
              prompt: "What does a classroom rehearsal reveal that one-to-one usability sessions usually miss?",
              options: [
                "Whether individual buttons are labelled clearly enough for pupils to understand them",
                "Whether pupils understand the fractions content",
                "How much hosting the tool needs per school",
                "Problems that appear only at class scale, such as 30 simultaneous logins",
              ],
              answer: 3,
              feedback: [
                "Labels can be checked in one-to-one sessions or automatically.",
                "Rehearsals test the tool, not the pupils.",
                "Hosting capacity is planned and load-tested separately; it is not a usability finding.",
                "Correct: concurrency, noise, projection and timing problems show up only in a real lesson.",
              ],
              explain: "Classroom rehearsals expose system-level problems that individual sessions cannot.",
            },
          ],
          takeaways: [
            "Combine teacher walkthroughs with a classroom rehearsal on real devices before launch.",
            "Rate findings by severity; anything that blocks a learner from the core feature is a blocker.",
            "A readiness gate separates must items, which block launch, from should items.",
            "Agree with schools that the gate, not the calendar, decides the start date.",
          ],
          resources: [
            {
              title: "Severity Ratings for Usability Problems (Nielsen Norman Group)",
              url: "https://www.nngroup.com/articles/how-to-rate-the-severity-of-usability-problems/",
              note: "The 0 to 4 severity scale and how to apply it",
            },
          ],
        },
        {
          id: "data-pipeline-and-failure-modes",
          title: "Validate the data pipeline and plan for failure",
          objectives: [
            "Test the data pipeline end to end with seeded synthetic data before real learners use it",
            "Write data-quality checks for duplicates, unknown learners, ordering and unclosed sessions",
            "List failure modes with detection, response and support routes",
          ],
          body: `Your evaluation will only be as good as the data the pipeline delivers. If events are duplicated, lost or attributed to the wrong class, every indicator built on them is wrong, and you may not notice until the final report. The time to find out is **before** the pilot, using synthetic data.

## Synthetic data for pipeline tests

Generate realistic fake events with a **seeded** random number generator, so every run produces the same data and failures are reproducible. Deliberately inject the problems you expect in real classrooms:

\`\`\`python
import random

random.seed(7)
roster = [f"learner-{n:04d}" for n in range(1, 29)]
events = []
for i, learner in enumerate(roster):
    session = f"s-{i:03d}"
    events.append({"event_id": f"e{i}-start", "learner_id": learner, "session_id": session,
                   "type": "session.started", "ts": "2026-11-03T09:05:00Z"})
    if random.random() > 0.1:
        events.append({"event_id": f"e{i}-end", "learner_id": learner, "session_id": session,
                       "type": "session.completed", "ts": "2026-11-03T09:11:00Z"})

events.append(dict(events[0]))  # injected duplicate from a network retry
print(len(roster), "learners,", len(events), "events")
\`\`\`

Because the seed is fixed, the same learners drop out every time, so a test that expects a certain number of unclosed sessions is stable. Run the synthetic events through the real pipeline (browser outbox, API, database, summary queries) and compare what comes out with what you put in.

## Data-quality checks

The same checks then run on real data every day of the pilot:

| Check | What it catches | Typical cause |
|---|---|---|
| Duplicate event ids | Double-counted answers | Retries without idempotent storage |
| Unknown learner ids | Events that belong to no rostered learner | Typos in codes, test accounts, stale caches |
| Out-of-order timestamps within a session | Events applied in the wrong sequence | Device clocks, outbox bugs |
| Unclosed sessions | Started but never completed | Bell, crash, lost connection, or pupils giving up |

:::example Reading a quality report
After the first real week at school B, the report shows 3 duplicates, 0 unknown learners, 0 out-of-order events and 11 unclosed sessions out of 56. The duplicates are harmless because the server is idempotent, but they confirm retries are happening. The unclosed sessions matter more: 20% of checks were not finished. The team checks the teacher log and finds that two lessons started the check with only four minutes left. That is a feasibility finding, not just a data issue, and it goes into the weekly review.
:::

Unclosed sessions illustrate an important point: data-quality problems are often **evidence** about the pilot. Do not silently "clean" them away.

## Failure modes and support

A **failure mode** list asks, for each part of the system, "How could this fail, how would we know, and what would we do?" Keep it short and practical:

| Failure | Detection | Response | Owner |
|---|---|---|---|
| API down during a lesson | Health check alert; outbox shows pending events | Pupils keep answering offline; status message to teachers; restore within the lesson if possible | Tech lead |
| Single sign-on fails at a school | Teacher reports via support channel | Fall back to class codes and joining cards, which are prepared in advance | Pilot lead |
| Wrong data appears in a summary | Daily quality report; teacher report | Disable the summary with its kill switch; investigate; tell affected teachers | Tech lead |
| Suspected personal data breach | Any team member | Follow the incident plan; inform the school (the controller) immediately | Pilot lead |

Support routes should match the urgency: something in a live lesson needs an answer in minutes, not tomorrow. The next module covers support channels in more detail.

:::warning Common mistake
Deleting or "fixing" problem records before anyone has looked at them. Removing unclosed sessions makes completion look perfect and hides a real feasibility problem. Flag problems, count them, investigate them, and record any correction you make so the evaluation can account for it.
:::`,
          keyTerms: [
            {
              term: "Seeded random generator",
              definition: "A random number generator started from a fixed seed so it produces the same sequence every run.",
            },
            {
              term: "Data-quality check",
              definition: "An automated test on collected data for problems such as duplicates, unknown ids or impossible sequences.",
            },
            {
              term: "Failure mode",
              definition: "A specific way a part of the system can fail, listed with how it is detected and handled.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Write a data-quality report",
            prompt: `Write \`quality_report(events, roster)\` that returns a dictionary with four counts:

- \`"duplicates"\`: events whose \`event_id\` has already appeared earlier in the list
- \`"unknown_learners"\`: events whose \`learner_id\` is not in \`roster\`
- \`"out_of_order"\`: events whose \`ts\` is earlier than the previous event **in the same session** (in list order). ISO timestamps in the same format can be compared as strings.
- \`"unclosed_sessions"\`: sessions with a \`"session.started"\` event but no \`"session.completed"\` event

Count duplicates once each, and skip duplicates when checking the other rules.`,
            starter: `roster = {"learner-0001", "learner-0002", "learner-0003"}

events = [
    {"event_id": "e1", "learner_id": "learner-0001", "session_id": "s1", "type": "session.started", "ts": "2026-11-03T09:05:00Z"},
    {"event_id": "e2", "learner_id": "learner-0001", "session_id": "s1", "type": "session.completed", "ts": "2026-11-03T09:11:00Z"},
    {"event_id": "e2", "learner_id": "learner-0001", "session_id": "s1", "type": "session.completed", "ts": "2026-11-03T09:11:00Z"},
    {"event_id": "e3", "learner_id": "learner-0002", "session_id": "s2", "type": "session.started", "ts": "2026-11-03T09:06:00Z"},
    {"event_id": "e4", "learner_id": "learner-0002", "session_id": "s2", "type": "answer.submitted", "ts": "2026-11-03T09:04:00Z"},
    {"event_id": "e5", "learner_id": "learner-9999", "session_id": "s3", "type": "session.started", "ts": "2026-11-03T09:07:00Z"},
]

def quality_report(events, roster):
    return {"duplicates": 0, "unknown_learners": 0, "out_of_order": 0, "unclosed_sessions": 0}
`,
            solution: `roster = {"learner-0001", "learner-0002", "learner-0003"}

events = [
    {"event_id": "e1", "learner_id": "learner-0001", "session_id": "s1", "type": "session.started", "ts": "2026-11-03T09:05:00Z"},
    {"event_id": "e2", "learner_id": "learner-0001", "session_id": "s1", "type": "session.completed", "ts": "2026-11-03T09:11:00Z"},
    {"event_id": "e2", "learner_id": "learner-0001", "session_id": "s1", "type": "session.completed", "ts": "2026-11-03T09:11:00Z"},
    {"event_id": "e3", "learner_id": "learner-0002", "session_id": "s2", "type": "session.started", "ts": "2026-11-03T09:06:00Z"},
    {"event_id": "e4", "learner_id": "learner-0002", "session_id": "s2", "type": "answer.submitted", "ts": "2026-11-03T09:04:00Z"},
    {"event_id": "e5", "learner_id": "learner-9999", "session_id": "s3", "type": "session.started", "ts": "2026-11-03T09:07:00Z"},
]

def quality_report(events, roster):
    seen = set()
    last_ts = {}
    started = set()
    completed = set()
    report = {"duplicates": 0, "unknown_learners": 0, "out_of_order": 0, "unclosed_sessions": 0}
    for e in events:
        if e["event_id"] in seen:
            report["duplicates"] += 1
            continue
        seen.add(e["event_id"])
        if e["learner_id"] not in roster:
            report["unknown_learners"] += 1
        sid = e["session_id"]
        if sid in last_ts and e["ts"] < last_ts[sid]:
            report["out_of_order"] += 1
        last_ts[sid] = e["ts"]
        if e["type"] == "session.started":
            started.add(sid)
        elif e["type"] == "session.completed":
            completed.add(sid)
    report["unclosed_sessions"] = len(started - completed)
    return report
`,
            tests: [
              {
                name: "counts the duplicate once",
                check: "quality_report(events, roster)['duplicates'] == 1",
              },
              {
                name: "finds the unknown learner",
                check: "quality_report(events, roster)['unknown_learners'] == 1",
              },
              {
                name: "finds the out-of-order event",
                check: "quality_report(events, roster)['out_of_order'] == 1",
              },
              {
                name: "finds two unclosed sessions",
                check: "quality_report(events, roster)['unclosed_sessions'] == 2",
              },
              {
                name: "a clean log reports all zeros",
                check: "quality_report(events[:2], roster) == {'duplicates': 0, 'unknown_learners': 0, 'out_of_order': 0, 'unclosed_sessions': 0}",
              },
            ],
            hints: [
              "Keep a set of seen event ids and use continue to skip duplicates.",
              "Store the last timestamp per session in a dictionary.",
              "Unclosed sessions are the set difference started - completed.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why seed the random generator when creating synthetic test data?",
              options: [
                "So every run produces the same data and test results are reproducible",
                "Because unseeded random data could by chance recreate a real pupil's record",
                "To make the pipeline run faster",
                "So the generated answers follow the realistic patterns of pupils' misconceptions",
              ],
              answer: 0,
              feedback: [
                "Correct: a fixed seed means a failing test fails the same way every time.",
                "Synthetic records are not linked to real pupils, seeded or not.",
                "Seeding does not change performance.",
                "Realism comes from the generator's design, not the seed.",
              ],
              explain: "Reproducibility is what makes synthetic data useful for testing.",
            },
            {
              type: "scenario",
              scenario: "The daily quality report shows that 20% of sessions at one school were started but never completed.",
              prompt: "What is the best next step?",
              options: [
                "Delete the unclosed sessions so that the completion rate reflects real use",
                "Investigate with the teacher, as it may be a feasibility finding",
                "Exclude them from analysis, because completed sessions are what measure learning",
                "Mark the sessions as completed, since pupils probably finished offline",
              ],
              answer: 1,
              feedback: [
                "Deleting them hides a real problem and biases the completion indicator.",
                "Correct: check the teacher log and talk to the teacher; data problems are often evidence about how the pilot is running.",
                "Unfinished sessions may reveal timing or usability problems.",
                "Guessing a completion that was not recorded falsifies the records and corrupts the evidence.",
              ],
              explain: "Flag and investigate data-quality problems; they often reveal feasibility issues.",
            },
          ],
          takeaways: [
            "Test the whole pipeline with seeded synthetic data, including injected problems, before launch.",
            "Run the same quality checks daily on real data: duplicates, unknown ids, ordering and unclosed sessions.",
            "Treat data-quality problems as possible evidence, and never clean them silently.",
            "List failure modes with detection, response and an owner.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "multi",
            prompt: "Which of these require manual accessibility testing because automated checkers cannot reliably judge them? Select all that apply.",
            options: [
              "Whether feedback is announced at the right moment by a screen reader",
              "Whether a label actually describes its option meaningfully",
              "Whether an image has an alt attribute at all",
              "Whether focus order makes sense through the check",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Yes: timing and clarity of announcements need a human with a screen reader.",
              "Yes: tools can check that a label exists, not that it is meaningful.",
              "No: a missing alt attribute is easy for automated tools to detect.",
              "Yes: logical focus order needs human judgement.",
            ],
            explain: "Automated tools detect presence and syntax. Humans judge meaning, order and timing.",
          },
          {
            type: "debug",
            prompt: "This function should return 0 for an empty session, but it returns NaN. Click the faulty line.",
            language: "javascript",
            code: `function percentCorrect(attempts) {
  const answered = attempts.filter((a) => a.choice !== null);
  const correct = answered.filter((a) => a.correct).length;
  return Math.round((correct / answered.length) * 100);
}`,
            answerLine: 4,
            fix: "  return answered.length === 0 ? 0 : Math.round((correct / answered.length) * 100);",
            explain: "Dividing 0 by 0 gives NaN. Guard the division when nothing was answered.",
          },
          {
            type: "scenario",
            scenario: "One week before launch, every must item on the readiness checklist is done except the school's sign-off of the DPIA, which is promised \"next week\". The pilot is due to start on Monday.",
            prompt: "What should happen?",
            options: [
              "Start with half the classes",
              "Start on Monday and file the DPIA when it arrives",
              "Delay the start until the DPIA is signed off, as agreed in the readiness gate",
              "Start but collect no data until it is signed",
            ],
            answer: 2,
            feedback: [
              "Half the classes would still process data without approval.",
              "Processing children's data before the school has approved it is exactly what the gate prevents.",
              "Correct: an open must item blocks launch.",
              "The tool processes personal data as soon as pupils use it.",
            ],
            explain: "Must items are gates. The start date moves; the gate does not.",
          },
          {
            type: "fill",
            prompt: "A random generator started from a fixed value so that it produces the same sequence every time is called ____.",
            accept: [
              "seeded",
              "a seeded generator",
              "seeded random generator",
              "a seeded random generator",
              "seeded random number generator",
              "a seeded random number generator",
            ],
            explain: "Seeding makes synthetic test data reproducible.",
          },
          {
            type: "single",
            prompt: "On a 0 to 4 severity scale, how should a usability problem that stops some pupils completing the core task with no workaround be rated?",
            options: [
              "1, cosmetic, since pupils can still ask the teacher for help",
              "2, minor, since it affects some pupils rather than all of them",
              "0, not a problem",
              "4, a catastrophe that must be fixed before launch",
            ],
            answer: 3,
            feedback: [
              "Cosmetic problems do not stop task completion, and relying on the teacher is not a workaround in the tool.",
              "Minor problems slow people down but do not stop them; severity is about impact on those affected, not only how many.",
              "It clearly is a problem.",
              "Correct: blocking the core task with no workaround is the highest severity.",
            ],
            explain: "Severity combines frequency, impact and persistence; total blocking of the core task is the top of the scale.",
          },
          {
            type: "order",
            prompt: "Order these pre-launch quality activities from earliest to latest.",
            items: [
              "Hold teacher walkthroughs and a classroom rehearsal",
              "Rate each finding from 0 to 4 for severity",
              "Fix the severity 3 and 4 findings",
              "Review the readiness gate, which requires those fixes, and set the launch date",
            ],
            explain: "Findings come from the walkthroughs and rehearsal; rating them tells you which must be fixed; and the readiness gate lists fixed severity 3 and 4 findings as a must item, so it comes last.",
          },
        ],
      },
    },
    {
      id: "running-the-pilot",
      title: "Running the pilot",
      summary: "Select sites without bias, fit the pilot into school terms, onboard and support teachers, monitor with minimal aggregate data and handle incidents calmly.",
      lessons: [
        {
          id: "site-selection-and-timeline",
          title: "Site selection and timelines that fit school terms",
          objectives: [
            "Select pilot sites and classes that reveal problems rather than hide them",
            "Plan a pilot timeline around terms, breaks, assessments and approval lead times",
            "Calculate available teaching weeks in JavaScript, excluding breaks",
          ],
          body: `Where and when you run a pilot shapes what it can tell you. Pick only enthusiastic teachers in well-equipped schools and the pilot will look easy. Start in the last weeks of a term and it will look hard for reasons that have nothing to do with the tool.

## Choosing sites

The schools that volunteer first are usually the most confident with technology, the best resourced and the most enthusiastic. That is useful for a very first feasibility trial, but if every site looks like that, your results will not transfer to the schools you eventually want to serve. This is **selection bias**: the way participants are chosen makes the results unrepresentative.

Aim for **deliberate variety** on the factors your discovery work showed to matter:

- Device access and network reliability.
- School size, context and pupil needs, including pupils with special educational needs and disabilities and those learning in an additional language.
- Teacher experience and attitudes, including at least one sceptical but willing teacher.
- Timetable patterns, such as lesson length.

Also consider **comparison classes**: classes that do not use the tool but are similar enough to give context. Where a school has several parallel classes, a teacher might use the tool with one class while a colleague continues as normal with another. The evaluation module discusses what such comparisons can and cannot show.

## Readiness at each site

Before committing, check each site has: a named contact with authority, at least one participating teacher with time protected for training, a timetable slot that allows a five-minute check, devices the tool has been tested on, and a realistic path through approvals. A site that cannot meet these is not a failure; it is information about the conditions the tool needs.

## Fitting school terms

School years have rhythms that a pilot must respect:

- **The first weeks of a year** are for routines and relationships; teachers are least willing to try new things then.
- **Assessment and exam periods** take over timetables and attention.
- **Breaks and holidays** interrupt use; half-terms and public holidays differ between regions and countries.
- **The end of a term** is crowded with events, reports and absences.
- **Approvals** often stall in the last weeks before a long holiday.

:::example A timeline for a spring-term pilot
| When | Activity |
|---|---|
| 10-8 weeks before start | Recruit sites; begin approvals and DPIA |
| 6-4 weeks before | Teacher walkthroughs; fix findings; classroom rehearsal |
| 2 weeks before | Readiness review; teacher training; baseline quiz in pilot and comparison classes |
| Weeks 1-2 | Launch; daily quality checks; weekly ten-minute check-ins |
| Half-term break | No pilot activity; review early data; fix issues behind flags |
| Weeks 3-8 | Steady running; interviews in week 6 |
| Week 9 | End-of-pilot quiz; surveys; final interviews |
| 2 weeks after | Analysis; go/no-go meeting; report |

The **baseline** quiz before the start is easy to forget and impossible to recreate later. Plan it, with the same quiz in comparison classes.
:::

## Counting teaching weeks

A spring term on the calendar might be twelve weeks, but after a half-term break and a week of mock exams, the real number of pilot weeks might be nine. Count the weeks your indicators depend on before you set thresholds such as "at least 12 checks per class". In the exercise you will write a function that counts teaching weeks between two dates, excluding breaks, using UTC dates so results do not shift with time zones.

\`\`\`javascript
const day = 24 * 60 * 60 * 1000;
const start = Date.parse("2027-01-04T00:00:00Z");
const next = new Date(start + 7 * day).toISOString().slice(0, 10);
console.log(next); // "2027-01-11", the next Monday
\`\`\`

:::warning Common mistake
Running every pilot class with the teacher who designed the tool alongside the team. The tool works because its champion makes it work, and nobody learns whether an ordinary teacher with a full timetable can use it. Include classes where the teacher received only the standard training, and treat the differences as evidence.
:::`,
          keyTerms: [
            {
              term: "Selection bias",
              definition: "Distortion in results caused by how participants or sites were chosen.",
            },
            {
              term: "Comparison class",
              definition: "A similar class that does not use the tool, providing context for the pilot classes' results.",
            },
            {
              term: "Baseline",
              definition: "A measurement taken before the pilot starts, used to judge change over time.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Count teaching weeks",
            prompt: `Write \`teachingWeeks(start, end, breaks)\`. \`start\` is a Monday and \`end\` a later date, both as \`"YYYY-MM-DD"\` strings. \`breaks\` is an array of \`{ from, to }\` date strings (inclusive).

Count the Mondays from \`start\` up to and including \`end\`, stepping 7 days at a time, that do **not** fall inside any break. Return 0 if \`end\` is before \`start\`. Use UTC: \`Date.parse(s + "T00:00:00Z")\`.`,
            starter: `function teachingWeeks(start, end, breaks) {
  const day = 24 * 60 * 60 * 1000;
  return 0;
}`,
            solution: `function teachingWeeks(start, end, breaks) {
  const day = 24 * 60 * 60 * 1000;
  const toTime = (s) => Date.parse(s + "T00:00:00Z");
  const last = toTime(end);
  let count = 0;
  for (let t = toTime(start); t <= last; t += 7 * day) {
    const inBreak = breaks.some((b) => t >= toTime(b.from) && t <= toTime(b.to));
    if (!inBreak) count++;
  }
  return count;
}`,
            tests: [
              {
                name: "12 Mondays in a term with no breaks",
                check: "teachingWeeks('2027-01-04', '2027-03-26', []) === 12",
              },
              {
                name: "a half-term break removes a week",
                check: "teachingWeeks('2027-01-04', '2027-03-26', [{ from: '2027-02-15', to: '2027-02-19' }]) === 11",
              },
              {
                name: "several breaks, including one covering the start",
                check: "teachingWeeks('2027-01-04', '2027-03-26', [{ from: '2027-01-01', to: '2027-01-08' }, { from: '2027-02-15', to: '2027-02-19' }]) === 10",
              },
              {
                name: "end before start gives 0",
                check: "teachingWeeks('2027-03-01', '2027-02-01', []) === 0",
              },
            ],
            hints: [
              "Convert each date string to milliseconds with Date.parse(s + \"T00:00:00Z\").",
              "Loop from the start time while t <= end time, adding 7 days each time.",
              "Use breaks.some(...) to test whether a Monday is inside any break.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "Six schools volunteer for the pilot. All have one laptop per pupil, fast Wi-Fi and a digital-learning lead who loves the idea.",
              prompt: "What is the main risk of running the pilot only in these schools?",
              options: [
                "Selection bias: results may not transfer to schools with fewer devices or sceptical staff",
                "Enthusiastic schools will refuse to collect data",
                "Six schools is too many for any pilot",
                "Little risk: well-equipped schools give cleaner data, so their results are the best estimate for rollout",
              ],
              answer: 0,
              feedback: [
                "Correct: the pilot would only show how the tool works in ideal conditions.",
                "Enthusiasm usually helps data collection.",
                "Six can be reasonable; the problem is their similarity.",
                "Results would be accurate for these schools but unrepresentative of others.",
              ],
              explain: "Deliberately include variety on the factors that matter, so the pilot reveals problems that wider rollout would meet.",
            },
          ],
          takeaways: [
            "Avoid selection bias: choose sites with deliberate variety, including a sceptical but willing teacher.",
            "Check each site's readiness: contact, protected teacher time, timetable slot, tested devices, approval path.",
            "Plan around terms, breaks and assessments, and schedule the baseline before launch.",
            "Count real teaching weeks before setting thresholds that depend on them.",
          ],
        },
        {
          id: "onboarding-training-and-support",
          title: "Onboarding teachers and running support",
          objectives: [
            "Design teacher onboarding that respects workload and prepares the first lesson",
            "Set up support channels with response targets that match classroom urgency",
            "Plan light-touch teacher check-ins and logs that serve the evaluation",
          ],
          body: `Teachers make or break a pilot. They decide, lesson by lesson, whether the tool is worth five minutes of precious time. Onboarding and support are not extras around the pilot; they are part of the intervention, and the evaluation must describe them because any future rollout would need to reproduce them.

## Onboarding that respects workload

Teachers' time is the scarcest input in your logic model. Design onboarding around what they need for their first lesson:

1. **A short, hands-on session** (30 to 45 minutes), ideally in their own classroom on their own devices. They set up their class, run a check as pupils, and read a summary of sample data.
2. **A one-page quick-start guide**: how to start a check, what to do if login fails, how to read the summary, who to contact.
3. **A first-lesson script**: exact words for introducing the tool to pupils, including what data is collected and what happens if they want to opt out of the evaluation.
4. **Clear expectations**: how often to use the tool, what to log, how long the pilot lasts, and that it is fine to report problems or stop.

Paying for cover or providing time in lieu for training and interviews is good practice where budgets allow. It is also honest about the real cost of the intervention.

## Support channels

Problems in a live lesson cannot wait for an email reply tomorrow. Set up channels by urgency:

| Situation | Channel | Response target |
|---|---|---|
| Tool not working during a lesson | Phone or instant message to a named on-call person during school hours | Minutes |
| Something is wrong in the summary | Support form or email | By the end of the next school day |
| Question about how to use a feature | Quick-start guide, FAQ, weekly check-in | Next check-in |
| Safeguarding concern | The school's designated safeguarding lead, immediately | Immediately, via the school's procedure |
| Suspected data breach | Pilot lead and the school's data protection contact | Immediately |

Every support contact is also data: log the date, site, category and resolution (without pupil details). Patterns in support requests are some of the most useful feasibility evidence you will collect.

:::example A weekly check-in
Each Friday, the teacher liaison spends ten minutes with each pilot teacher, in person or online:

- How many lessons included a check this week? (Confirms the event data.)
- Did the summary change anything you taught? Can you give an example? (Serves the **lessons-adapted** indicator.)
- What got in the way?
- Anything to fix before Monday?

Answers go into a short structured log. Because the questions are the same every week, they can be compared across weeks and schools, and the examples become material for the qualitative analysis later.
:::

## Champions and fairness

A **champion** teacher at each school can help colleagues and pass on problems. Champions are valuable, but watch two risks: the champion quietly doing everyone else's setup (so the pilot hides the real workload), and the champion's enthusiasm pressuring colleagues to report positively. Make it explicit that honest negative feedback is as valuable as praise.

:::warning Common mistake
Over-supporting the pilot. If the team fixes every problem within minutes, rewrites lesson plans for teachers and sits in on every lesson, the pilot runs beautifully and proves only that it works with a dedicated team in the room. Record every support action, and plan the support level you could actually sustain at scale. If you must provide more during the pilot, report that honestly as part of the intervention.
:::

## Communication cadence

Agree a predictable rhythm: weekly check-ins with teachers, a short fortnightly update to school leaders, and a note to families at the start and end. Tell participants what you have changed because of their feedback. Nothing builds trust faster than seeing a problem you reported fixed by the next week.`,
          keyTerms: [
            {
              term: "First-lesson script",
              definition: "A short, ready-to-use script for introducing the tool and the pilot to pupils.",
            },
            {
              term: "Response target",
              definition: "The time within which a support request of a given urgency should receive a response.",
            },
            {
              term: "Champion",
              definition: "A teacher at a site who supports colleagues and relays problems to the pilot team.",
            },
          ],
          exercise: {
            type: "match",
            title: "Route each support request",
            prompt: "Match each situation reported during the pilot to the right route and response.",
            pairs: [
              [
                "The class code is rejected and 28 pupils are waiting",
                "On-call phone or instant message; response in minutes",
              ],
              [
                "The summary shows a misconception no pupil seems to have",
                "Support form; investigate by the end of the next school day",
              ],
              ["A teacher asks how to print the summary", "Quick-start guide or weekly check-in"],
              [
                "A pupil's answer suggests they may be at risk",
                "The school's designated safeguarding lead, immediately",
              ],
              [
                "A spreadsheet of pseudonym mappings was emailed to the wrong person",
                "Pilot lead and the school's data protection contact, immediately",
              ],
            ],
            explain: "Live-lesson failures need minutes; data accuracy problems need prompt investigation; how-to questions can wait for guides or check-ins. Safeguarding goes straight to the school's procedure, and possible data breaches go to the pilot lead and the school's data protection contact immediately.",
          },
          check: [
            {
              type: "single",
              prompt: "Why should the evaluation record the support the pilot team provided?",
              options: [
                "To show the school how much effort the team put in, which supports a positive go decision",
                "Because support is part of the intervention, and a rollout would need to reproduce it",
                "To identify which individual pupils needed the most help so the school can follow them up",
                "So that support time can be charged to the school afterwards",
              ],
              answer: 1,
              feedback: [
                "The purpose is evidence, not credit.",
                "Correct: results achieved with intensive support may not hold with the support available at scale.",
                "Support logs should avoid pupil details.",
                "Charging is not the purpose; the log is evidence about what a rollout would need.",
              ],
              explain: "If outcomes depend on support that cannot be sustained, the go/no-go decision must know that.",
            },
            {
              type: "multi",
              prompt: "Which belong in good teacher onboarding for a pilot? Select all that apply.",
              options: [
                "A full guide to every feature, to be read before the first lesson",
                "A hands-on session on the teacher's own devices",
                "A first-lesson script including how pupils can opt out of the evaluation",
                "Clear expectations about how often to use the tool and what to log",
                "A briefing for pupils on what the evaluation hopes to find, so they know what to aim for",
              ],
              answers: [1, 2, 3],
              feedback: [
                "No: teachers need only what the first lesson requires; a one-page quick-start guide respects their workload.",
                "Yes: practising on real devices surfaces problems early.",
                "Yes: it helps teachers explain the pilot honestly to pupils.",
                "Yes: clear expectations make fidelity measurable and fair.",
                "No: telling pupils the hoped-for result invites them to perform for it, which biases the evidence.",
              ],
              explain: "Onboarding should prepare the first lesson with minimal reading and clear, honest expectations.",
            },
          ],
          takeaways: [
            "Onboarding and support are part of the intervention; describe them in the evaluation.",
            "Prepare the first lesson: hands-on setup, a quick-start guide and a pupil-facing script.",
            "Match support channels to urgency, and route safeguarding and data incidents to the right people.",
            "Avoid over-supporting the pilot beyond what could be sustained at scale.",
          ],
        },
        {
          id: "monitoring-and-incidents",
          title: "Monitoring with minimal data and handling incidents",
          objectives: [
            "Design pilot monitoring that uses aggregate, class-level data rather than individual surveillance",
            "Apply small-cell suppression to weekly usage reports in JavaScript",
            "Follow an incident process, including personal data breach notification duties",
          ],
          body: `During the pilot you need to know whether it is running: are checks happening, is the system healthy, is anything going wrong? You do **not** need to watch individual pupils or teachers. Proportionate monitoring answers operational questions with the least personal data possible. For the deeper techniques of privacy-preserving analytics, see [Privacy-Aware Learning Analytics](#/course/privacy-aware-learning-analytics).

## What to monitor

| Question | Data | Level |
|---|---|---|
| Is the system up? | Health checks, error rates, outbox backlog | Technical, no personal data |
| Are checks happening? | Sessions started per class per week | Class level |
| Is data arriving correctly? | Daily quality report | Counts only |
| Are teachers using summaries? | Summary views per class per week | Class level |
| Is anything going wrong for people? | Support requests by category | No pupil details |

Set **alert thresholds** for operational problems, such as an error rate above 2% for five minutes or an outbox backlog that keeps growing, so someone acts before teachers have to report problems.

Notice what is missing: no per-pupil league tables, no "least active learners" lists, no per-teacher usage rankings for leaders. Those views invite exactly the misuse the DPIA promised to prevent, such as using pilot data in performance management.

## Small-cell suppression

Even aggregate data can identify people when groups are small. If a weekly report shows "class 7F: 1 learner used the tool", everyone in the room may know who that was. **Small-cell suppression** hides counts below a threshold, often called *k*. A threshold of 5 is common in education reporting, though the right value depends on context and your organisation's policy.

:::example A suppressed weekly report
This example and the exercise use short labels such as 7F so you can follow them easily. In a real pilot, each class would appear under its random class code.

Raw distinct-learner counts for week 3: class 7F 24, class 7G 3, class 8B 0. With k = 5, the report shows 7F as 24, 7G as "fewer than 5" and 8B as "fewer than 5". A zero is suppressed too, because "nobody used it" can be as revealing as "one person did", and because consistent rules are harder to reverse-engineer than ad hoc ones. The monitoring question (is 7G using the tool?) is still answered: barely, which prompts a check-in with the teacher.

A real report must start from the class list, so that a class with no sessions at all still appears.
:::

## Incident handling

An **incident** is any event that harms or could harm people, data or the pilot's ability to run: a security problem, a data breach, a safeguarding concern, a tool failure that disrupts lessons, or a serious error in feedback. Keep a simple, rehearsed process:

1. **Contain.** Stop the harm, for example with a kill switch or by revoking access.
2. **Assess.** What happened, to whose data or which lessons, and how serious is it?
3. **Notify.** Tell the people who must know, in the agreed order.
4. **Recover.** Restore service and correct data, keeping a record of what changed.
5. **Learn.** Hold a short blameless review and update the risk register.

For **personal data breaches**, the law sets duties. Under the GDPR, a processor must notify the controller without undue delay after becoming aware of a breach, and the controller must notify the supervisory authority without undue delay and, where feasible, within 72 hours, unless the breach is unlikely to result in a risk to people. In a school pilot, the school is normally the controller, so your job is to tell the school immediately and help it decide. Do not contact families or regulators on the school's behalf unless your agreement says so.

\`\`\`javascript
const incident = {
  id: "INC-004",
  detected: "2026-11-12T10:20:00Z",
  type: "possible personal data breach",
  summary: "Pseudonym lookup list emailed to the wrong staff member at school B",
  contained: "Recipient confirmed deletion at 10:45",
  notified: ["school B data protection lead 10:30", "pilot lead 10:25"],
  pupilDetailsInLog: false,
};
console.log(incident.id, "-", incident.type);
\`\`\`

:::warning Common mistake
Responding to a quiet week by adding more tracking. If usage drops, the answer is usually a conversation with the teacher, not keystroke logging or screen recording. Invasive monitoring rarely explains why a routine failed, and it damages the trust the pilot depends on.
:::`,
          keyTerms: [
            {
              term: "Proportionate monitoring",
              definition: "Monitoring that answers operational questions with the least personal data, usually at class level.",
            },
            {
              term: "Small-cell suppression",
              definition: "Hiding counts below a threshold k so that individuals cannot be identified from aggregate reports.",
            },
            {
              term: "Incident",
              definition: "An event that harms or could harm people, data or the pilot's ability to run.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Weekly usage with small-cell suppression",
            prompt: `Write \`weeklyUsage(sessions, k)\`. Each session is \`{ classCode, week, learnerId }\`. Return one row per class and week that appears in the data: \`{ classCode, week, learners, suppressed }\`.

- \`learners\` is the number of **distinct** learners for that class and week, or \`null\` when that number is below \`k\`.
- \`suppressed\` is \`true\` when the count was hidden.

Sort rows by \`classCode\` alphabetically, then by \`week\` ascending.

The sample data uses short labels such as \`"7F"\` in place of random class codes, so the output is easy to check.`,
            starter: `const sessions = [
  { classCode: "7F", week: 3, learnerId: "learner-0001" },
  { classCode: "7F", week: 3, learnerId: "learner-0002" },
  { classCode: "7F", week: 3, learnerId: "learner-0003" },
  { classCode: "7F", week: 3, learnerId: "learner-0004" },
  { classCode: "7F", week: 3, learnerId: "learner-0005" },
  { classCode: "7F", week: 3, learnerId: "learner-0005" },
  { classCode: "7G", week: 3, learnerId: "learner-0101" },
  { classCode: "7G", week: 3, learnerId: "learner-0102" },
  { classCode: "7F", week: 2, learnerId: "learner-0001" },
];

function weeklyUsage(sessions, k) {
  return [];
}`,
            solution: `const sessions = [
  { classCode: "7F", week: 3, learnerId: "learner-0001" },
  { classCode: "7F", week: 3, learnerId: "learner-0002" },
  { classCode: "7F", week: 3, learnerId: "learner-0003" },
  { classCode: "7F", week: 3, learnerId: "learner-0004" },
  { classCode: "7F", week: 3, learnerId: "learner-0005" },
  { classCode: "7F", week: 3, learnerId: "learner-0005" },
  { classCode: "7G", week: 3, learnerId: "learner-0101" },
  { classCode: "7G", week: 3, learnerId: "learner-0102" },
  { classCode: "7F", week: 2, learnerId: "learner-0001" },
];

function weeklyUsage(sessions, k) {
  const groups = new Map();
  for (const s of sessions) {
    const key = s.classCode + "|" + s.week;
    if (!groups.has(key)) groups.set(key, { classCode: s.classCode, week: s.week, ids: new Set() });
    groups.get(key).ids.add(s.learnerId);
  }
  const rows = [];
  for (const g of groups.values()) {
    const count = g.ids.size;
    const suppressed = count < k;
    rows.push({ classCode: g.classCode, week: g.week, learners: suppressed ? null : count, suppressed });
  }
  return rows.sort((a, b) => a.classCode.localeCompare(b.classCode) || a.week - b.week);
}`,
            tests: [
              {
                name: "one row per class and week, sorted",
                check: "weeklyUsage(sessions, 5).map(r => r.classCode + ':' + r.week).join(',') === '7F:2,7F:3,7G:3'",
              },
              {
                name: "counts distinct learners",
                check: "weeklyUsage(sessions, 5)[1].learners === 5 && weeklyUsage(sessions, 5)[1].suppressed === false",
              },
              {
                name: "small counts are suppressed",
                check: "(() => { const r = weeklyUsage(sessions, 5); return r[0].learners === null && r[0].suppressed === true && r[2].learners === null; })()",
              },
              {
                name: "a lower k reveals small counts",
                check: "weeklyUsage(sessions, 2)[2].learners === 2 && weeklyUsage(sessions, 2)[0].suppressed === true",
              },
            ],
            hints: [
              "Group by a combined key such as classCode + \"|\" + week, with a Set of learner ids per group.",
              "A count is suppressed when it is below k: set learners to null.",
              "Sort with a.classCode.localeCompare(b.classCode) || a.week - b.week.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A school leader asks for a weekly list of the ten least active pupils in the pilot. What is the best response?",
              options: [
                "Add keystroke tracking to find out why they are inactive",
                "Send the list, since the leader is responsible for the school",
                "Explain that the DPIA covers class-level monitoring only, and offer class-level usage",
                "Send the list with learner ids instead of names, so the leader cannot see who the pupils are",
              ],
              answer: 2,
              feedback: [
                "Invasive tracking would make the problem worse.",
                "Authority does not change the agreed purpose of processing.",
                "Correct: individual ranking was not a purpose of the pilot and invites misuse.",
                "The school can re-identify learner ids, so this is still a list of named pupils.",
              ],
              explain: "Stick to the purposes agreed in the DPIA. Pilot monitoring answers operational questions at class level.",
            },
            {
              type: "single",
              prompt: "Your team discovers that a file of pseudonym mappings was sent to the wrong person. In a school pilot where the school is the controller, what is your first duty?",
              options: [
                "Record it in the risk register and report it at the next weekly check-in",
                "Notify the regulator yourself within 72 hours without telling the school",
                "Email all affected families directly to apologise and explain",
                "Contain it and tell the school without undue delay",
              ],
              answer: 3,
              feedback: [
                "Recording it is right, but waiting for the next check-in breaks the duty to notify without undue delay.",
                "Regulator notification is the controller's decision and duty.",
                "Communication with families is the school's decision.",
                "Correct: as processor you contain and notify the controller, which assesses whether to notify the regulator.",
              ],
              explain: "Processors notify controllers without undue delay; controllers notify the supervisory authority within 72 hours where feasible if the breach poses a risk.",
            },
          ],
          takeaways: [
            "Monitor the system and class-level usage, never individual pupils or teacher rankings.",
            "Suppress small counts, including zeros, so aggregate reports cannot identify people.",
            "Follow a rehearsed incident process: contain, assess, notify, recover, learn.",
            "In a school pilot, tell the school (the controller) about any possible breach immediately.",
          ],
          resources: [
            {
              title: "GDPR Article 33: Notification of a personal data breach",
              url: "https://gdpr-info.eu/art-33-gdpr/",
              note: "Legal text on breach notification duties and the 72-hour timeline",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Which timing is usually worst for starting a school pilot?",
            options: [
              "The last three weeks of a term, just before a long holiday",
              "Two weeks after the start of a spring term, once timetables have settled",
              "Early in a term, once class routines are established and devices work",
              "After a half-term break, with a clear run of teaching weeks ahead",
            ],
            answer: 0,
            feedback: [
              "Correct: end-of-term disruption and approval stalls make it hard to start or learn anything.",
              "This can work well once routines settle.",
              "Established routines make adoption easier.",
              "A clear run of weeks is ideal.",
            ],
            explain: "Pilots need an uninterrupted run of ordinary teaching weeks.",
          },
          {
            type: "multi",
            prompt: "Which practices help the pilot reveal problems that a wider rollout would face? Select all that apply.",
            options: [
              "Recording all support actions the team provides",
              "Including a school with weaker devices and network",
              "Having the tool's designer co-teach every pilot lesson",
              "Including a sceptical but willing teacher",
              "Choosing the schools whose teachers asked to join first",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Yes: support is part of the intervention and must be described.",
              "Yes: infrastructure variety exposes feasibility limits.",
              "No: the designer's presence makes the tool work in ways a rollout could not reproduce.",
              "Yes: sceptics reveal what an ordinary adoption looks like.",
              "No: the keenest volunteers are the least typical sites, so they hide the problems a rollout would meet.",
            ],
            explain: "Variety and honest accounting of support make pilot results transferable.",
          },
          {
            type: "fill",
            prompt: "Hiding aggregate counts below a threshold k so individuals cannot be identified is called small-cell ____.",
            accept: ["suppression"],
            explain: "Small-cell suppression protects individuals in small groups in aggregate reports.",
          },
          {
            type: "order",
            prompt: "Put the incident process steps in order.",
            items: ["Contain", "Assess", "Notify", "Recover", "Learn"],
            explain: "Stop the harm first, understand it, tell the right people, restore service and data, then review and update the risk register.",
          },
          {
            type: "code",
            prompt: "Complete the line so that counts below k are hidden.",
            language: "javascript",
            code: `const suppressed = ____;
const learners = suppressed ? null : count;`,
            accept: ["count < k", "k > count"],
            explain: "A count is suppressed when it is below the threshold k.",
          },
          {
            type: "scenario",
            scenario: "Week 4 usage at one school drops sharply. A developer suggests adding screen recording to see what pupils are doing.",
            prompt: "What should the team do first?",
            options: [
              "Send pupils reminder notifications at home",
              "Talk to the teacher in the weekly check-in and look at class-level data and support logs",
              "Add screen recording for that school",
              "Leave the school's data out of the analysis until usage recovers",
            ],
            answer: 1,
            feedback: [
              "Home notifications are a new intervention and may not be appropriate.",
              "Correct: a conversation usually explains a routine breaking down, with no extra data collection.",
              "Screen recording is invasive, outside the DPIA and unlikely to explain the cause.",
              "Leaving out weeks with problems hides evidence and biases results.",
            ],
            explain: "Proportionate monitoring escalates to conversation, not surveillance.",
          },
        ],
      },
    },
    {
      id: "evaluation",
      title: "Evaluation",
      summary: "Evaluate the pilot with mixed methods: usage, outcomes, surveys and interviews, comparison designs and their limits, effect sizes computed and interpreted carefully, implementation fidelity, qualitative coding and guarding against overclaiming.",
      lessons: [
        {
          id: "mixed-methods-and-fidelity",
          title: "A mixed-methods evaluation plan and implementation fidelity",
          objectives: [
            "Map each evaluation question to quantitative and qualitative data sources",
            "Design short, fair surveys for teachers and pupils",
            "Measure implementation fidelity, including dosage, and calculate it per class",
          ],
          body: `No single kind of data can answer a pilot's questions. Usage logs show **what** happened but not **why**. Outcome measures show whether scores changed but not what caused the change. Interviews explain experiences but cannot tell you how common they are. A **mixed-methods** evaluation combines these sources deliberately, so that each fills the gaps of the others. For a fuller treatment of evaluation designs beyond pilots, see [Evaluating Learning Interventions](#/course/evaluating-learning-interventions).

## The evaluation matrix

Start from the pilot questions and list, for each, the sources that will answer it. This **evaluation matrix** becomes the backbone of your analysis and report.

| Pilot question | Usage data | Outcome measure | Survey | Interviews and logs |
|---|---|---|---|---|
| Can teachers run the check in most lessons? | Sessions per class per week | | Teacher survey: setup difficulty | Weekly check-in log |
| Do teachers act on the summary? | Summary views | | Teacher survey | Examples from check-ins and interviews |
| Can pupils use it independently? | Unclosed sessions | | Pupil survey: "I could do the check without help" | Rehearsal and observation notes |
| Do short-term outcomes move? | | Baseline and end quiz, pilot and comparison classes | | Teacher views on what changed |

Where two sources point the same way, confidence rises. Where they disagree, for example high summary views but no examples of changed teaching, you have found something to investigate.

## Surveys that work in schools

Surveys are cheap to run and easy to get wrong. For a pilot:

- **Keep them short.** Five to ten items for pupils; a few more for teachers.
- **One idea per item.** "The tool was quick and useful" is double-barrelled; split it.
- **Use clear, age-appropriate language,** and test the wording with a few pupils first.
- **Use balanced response scales,** such as a five-point agreement scale, plus "I don't know".
- **Make pupil surveys anonymous** and voluntary, and say how answers will be used.
- **Reuse established instruments where they fit.** A validated scale beats a home-made one, as long as it measures what your logic model needs.

## Implementation fidelity

Before you interpret outcomes, you need to know what was actually delivered. **Implementation fidelity** is the degree to which the pilot happened as intended. Evaluators commonly look at several dimensions:

- **Adherence:** were the core components delivered as designed?
- **Dosage (exposure):** how much of the intervention did classes receive?
- **Quality of delivery:** how well was it delivered?
- **Participant responsiveness:** how engaged were teachers and pupils?

Fidelity changes how you read results. If outcomes did not improve but most classes ran only a third of the planned checks, the pilot has not tested the theory of change; it has tested a much weaker version of it. Conversely, adaptations are not always failures: a teacher who ran the check at the end of lessons instead of the start may have found a better fit. Record adaptations and the reasons for them.

:::example Dosage by class
Short labels such as 7F stand in for the random class codes here and in the exercise. Over eight teaching weeks, each class planned 16 checks. Delivered: 7F 15, 7G 9, 8B 4, 8C 13. Dosage is delivered divided by planned: 0.94, 0.56, 0.25 and 0.81. With bands of high (0.8 or more), medium (0.5 to under 0.8) and low (under 0.5), two classes are high, one medium and one low. Class 8B's outcomes say little about the tool, because the class barely received it. The check-in log explains why: the class's lessons moved to a room without devices in week 3.
:::

:::warning Common mistake
Analysing outcomes as if every class received the full intervention. Reporting "the tool had no effect" when a third of classes barely used it confuses a failure of implementation with a failure of the idea. Always report fidelity alongside outcomes, and be cautious about any analysis that splits results by fidelity, because classes with high fidelity may differ in other ways too.
:::

## What funders expect

Funders and research organisations in education increasingly expect evaluations to include an implementation and process evaluation alongside impact measures, precisely because implementation explains so much of the variation in results. Even for a small pilot, a fidelity table by class is one of the most useful pages in the final report.`,
          keyTerms: [
            {
              term: "Mixed methods",
              definition: "An evaluation design that deliberately combines quantitative and qualitative data to answer its questions.",
            },
            {
              term: "Evaluation matrix",
              definition: "A table mapping each evaluation question to the data sources that will answer it.",
            },
            {
              term: "Implementation fidelity",
              definition: "The degree to which an intervention was delivered as intended: adherence, dosage, quality and responsiveness.",
            },
            {
              term: "Dosage",
              definition: "How much of the intervention participants actually received, such as checks delivered divided by checks planned.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Calculate dosage by class",
            prompt: `Write \`fidelity(classes)\`. Each class has \`classCode\`, \`planned\` and \`delivered\`. Return \`{ rows, high, medium, low }\` where:

- \`rows\` has one \`{ classCode, dosage, band }\` per class, in input order
- \`dosage\` is \`delivered / planned\` rounded to 2 decimal places (use \`Math.round(x * 100) / 100\`), capped at 1
- \`band\` is \`"high"\` for 0.8 or more, \`"medium"\` for 0.5 to under 0.8, otherwise \`"low"\`
- \`high\`, \`medium\` and \`low\` count the classes in each band.

A class with \`planned\` of 0 gets dosage 0 and band \`"low"\`.`,
            starter: `const classes = [
  { classCode: "7F", planned: 16, delivered: 15 },
  { classCode: "7G", planned: 16, delivered: 9 },
  { classCode: "8B", planned: 16, delivered: 4 },
  { classCode: "8C", planned: 16, delivered: 13 },
];

function fidelity(classes) {
  return { rows: [], high: 0, medium: 0, low: 0 };
}`,
            solution: `const classes = [
  { classCode: "7F", planned: 16, delivered: 15 },
  { classCode: "7G", planned: 16, delivered: 9 },
  { classCode: "8B", planned: 16, delivered: 4 },
  { classCode: "8C", planned: 16, delivered: 13 },
];

function fidelity(classes) {
  const result = { rows: [], high: 0, medium: 0, low: 0 };
  for (const c of classes) {
    const raw = c.planned > 0 ? Math.min(1, c.delivered / c.planned) : 0;
    const dosage = Math.round(raw * 100) / 100;
    let band = "low";
    if (dosage >= 0.8) band = "high";
    else if (dosage >= 0.5) band = "medium";
    result[band]++;
    result.rows.push({ classCode: c.classCode, dosage, band });
  }
  return result;
}`,
            tests: [
              {
                name: "computes dosage per class",
                check: "fidelity(classes).rows.map(r => r.dosage).join(',') === '0.94,0.56,0.25,0.81'",
              },
              {
                name: "assigns bands",
                check: "fidelity(classes).rows.map(r => r.band).join(',') === 'high,medium,low,high'",
              },
              {
                name: "counts classes per band",
                check: "(() => { const f = fidelity(classes); return f.high === 2 && f.medium === 1 && f.low === 1; })()",
              },
              {
                name: "caps dosage at 1 and handles planned 0",
                check: "(() => { const f = fidelity([{ classCode: 'X', planned: 10, delivered: 12 }, { classCode: 'Y', planned: 0, delivered: 0 }]); return f.rows[0].dosage === 1 && f.rows[1].dosage === 0 && f.rows[1].band === 'low'; })()",
              },
            ],
            hints: [
              "Guard against dividing by zero before rounding.",
              "Math.min(1, delivered / planned) caps the dosage.",
              "Use result[band]++ to count each band.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "End-of-pilot quiz scores did not improve more in pilot classes than in comparison classes. Fidelity data shows that half the pilot classes received under a third of the planned checks.",
              prompt: "What is the most defensible conclusion?",
              options: [
                "Fidelity data should be left out of the report because it complicates the message",
                "The tool does not work",
                "Half the classes did not receive the intended intervention, so the outcome result is inconclusive",
                "The tool works: the high-fidelity classes probably improved, and the low-fidelity ones hid that effect",
              ],
              answer: 2,
              feedback: [
                "Leaving it out would mislead readers.",
                "This confuses an implementation failure with a failure of the idea.",
                "Correct: low dosage means the theory of change was not properly tested; investigate why delivery fell short, because that is itself a key finding.",
                "This claims a result that was not shown, and high-fidelity classes may differ in other ways.",
              ],
              explain: "Interpret outcomes in the light of fidelity. Low delivery makes outcome results uninformative about the intended intervention, and why delivery fell short is a feasibility finding.",
            },
            {
              type: "single",
              prompt: "Which pupil survey item is best written?",
              options: [
                "The fractions check was fun and helped me learn",
                "Don't you agree the check was useful?",
                "Rate the pedagogical efficacy of the formative assessment tool",
                "I could start the fractions check without help",
              ],
              answer: 3,
              feedback: [
                "Double-barrelled: fun and helpful are two different things.",
                "Leading question.",
                "Jargon pupils cannot reasonably answer.",
                "Correct: one idea, plain language, about the pupil's own experience.",
              ],
              explain: "Survey items should express one idea in plain, age-appropriate language without suggesting an answer.",
            },
          ],
          takeaways: [
            "Build an evaluation matrix that maps each pilot question to several data sources.",
            "Keep surveys short, one idea per item, age-appropriate, anonymous for pupils and voluntary.",
            "Measure fidelity (adherence, dosage, quality, responsiveness) before interpreting outcomes.",
            "Low dosage means the pilot did not test the intended intervention; report it alongside outcomes.",
          ],
        },
        {
          id: "comparison-designs",
          title: "Comparison designs and their limits",
          objectives: [
            "Explain the threats to validity in a pre/post design without a comparison group",
            "Calculate a difference-in-differences estimate and state its key assumption",
            "Use the design effect to explain why randomised trials are hard at pilot scale",
          ],
          body: `"Scores went up by 4 marks after the pilot" sounds like evidence that the tool works. It might be. But scores also go up because pupils are taught fractions anyway, because they have seen the quiz before, and for several other reasons. Comparison designs try to separate the effect of the tool from everything else that changes over time. Each has strengths and limits, and a pilot report must be honest about which one it used.

## Pre/post without a comparison group

Measuring the same pupils before and after is the simplest design. Its threats to validity are serious:

- **Maturation and teaching:** pupils learn fractions during the unit regardless of the tool.
- **Testing effects:** taking the same or a similar quiz twice improves scores through familiarity.
- **Regression to the mean:** if you selected classes because they scored unusually low, they tend to score closer to average next time anyway.
- **History:** other events, such as a revision session or a new textbook, happen at the same time.
- **Attrition:** if lower-attaining pupils are more often absent from the final quiz, the average rises without anyone improving.

A pre/post change is useful as a description, and as a check that outcomes are moving in the expected direction. It is not an estimate of the tool's effect.

## Comparison groups and difference-in-differences

A **quasi-experimental** design adds comparison classes that did not use the tool but were measured at the same times. The simplest analysis is **difference-in-differences (DiD)**: the change in pilot classes minus the change in comparison classes.

:::example A difference-in-differences estimate
| | Baseline mean | End mean | Change |
|---|---|---|---|
| Pilot classes | 9.1 | 13.5 | +4.4 |
| Comparison classes | 9.4 | 11.8 | +2.4 |

DiD = 4.4 - 2.4 = **2.0 marks**. The comparison classes absorbed the ordinary teaching, maturation and testing effects, so the remaining 2.0 marks is a better estimate of the tool's contribution than the raw 4.4.
:::

DiD rests on the **parallel trends** assumption: without the tool, both groups would have changed by the same amount. That fails if pilot teachers were more enthusiastic, if pilot classes were taught by more experienced teachers, or if comparison classes reached fractions later in the term. Choose comparison classes that are as similar as possible, collect the same baseline, and describe the differences you know about.

## Baseline equivalence and attrition

A comparison is only as fair as the groups are similar at the start and stay similar to the end. Report two things alongside any comparison:

- **Baseline equivalence.** Give each group's baseline mean and the difference between them in standard deviation units: the difference in baseline means divided by the pooled standard deviation. The larger that gap, the less any end-score or difference-in-differences comparison can be trusted. The What Works Clearinghouse, listed in this course's resources, has formal standards for judging baseline equivalence and attrition in the studies it reviews.
- **Attrition, overall and by group.** Count, for each group, how many pupils had a baseline score but no end score. Overall attrition shrinks the sample. **Differential attrition**, where one group loses more pupils or different pupils, can create a difference on its own: if lower-attaining pupils in pilot classes miss the end quiz more often, pilot averages rise for reasons that have nothing to do with the tool.

:::example Attrition in a different setting
An adult-education college pilots a vocabulary app in four evening English classes and compares them with four classes that do not use it. By week 10, 9 of 40 pilot learners and 4 of 38 comparison learners have stopped attending. If the learners who left the pilot classes were those who found the course hardest, the pilot learners who remain look stronger than the group that started. The report gives the number who left each group and compares their baseline scores with those who stayed.
:::

## Why randomised trials are hard in pilots

A **randomised controlled trial (RCT)** assigns units to conditions by chance, which balances known and unknown differences on average and supports causal claims. RCTs are valuable, but pilots are rarely the place for them.

**Sample size.** To detect a standardised effect *d* with 80% power at the conventional 5% significance level, you need roughly 15.7 / d² pupils per group if pupils are randomised individually. For d = 0.2, that is about 393 pupils per group.

**Clustering.** Pupils are taught in classes, so you usually randomise classes, not pupils. Pupils in the same class resemble each other, which reduces the information each provides. The **design effect** measures this: DEFF = 1 + (m - 1) x ICC, where m is the class size and ICC is the intraclass correlation, the share of variation in scores that lies between classes. Intraclass correlations for attainment are often substantial when pupils are grouped by class or school.

\`\`\`javascript
function designEffect(m, icc) {
  return 1 + (m - 1) * icc;
}

const deff = designEffect(28, 0.2);
console.log(deff.toFixed(1)); // "6.4"
console.log(Math.round(224 / deff)); // 35: eight classes of 28 carry the information of about 35 independent pupils
console.log(Math.ceil((393 * deff) / 28)); // 90 classes per group for d = 0.2
\`\`\`

With eight classes, your pilot has the statistical information of a few dozen independent pupils, which is far too little to detect realistic effects reliably. Add contamination between classes in the same school, the ethics of withholding a potentially useful tool, and the time needed, and it becomes clear why the pilot's job is to establish feasibility and early promise, so that a later, properly powered trial is worth running.

:::warning Common mistake
Running a significance test on pupil-level data when classes were assigned to conditions. It treats 224 pupils as independent when they are really eight clusters, so standard errors are far too small and "significant" results appear from noise. If you analyse outcomes statistically, account for clustering, or report descriptive results and effect sizes with honest uncertainty.
:::`,
          keyTerms: [
            {
              term: "Threat to validity",
              definition: "A reason other than the intervention that could explain an observed change.",
            },
            {
              term: "Difference-in-differences",
              definition: "The change in the intervention group minus the change in the comparison group over the same period.",
            },
            {
              term: "Parallel trends",
              definition: "The assumption that, without the intervention, both groups would have changed by the same amount.",
            },
            {
              term: "Design effect",
              definition: "1 + (m - 1) x ICC: the factor by which clustering inflates variance and reduces effective sample size.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Difference-in-differences and the design effect",
            prompt: `Write three functions:

- \`diffInDiff(pilot, comparison)\`: each argument is \`{ pre, post }\` (group means). Return \`(pilot.post - pilot.pre) - (comparison.post - comparison.pre)\`.
- \`designEffect(m, icc)\`: return \`1 + (m - 1) * icc\`.
- \`effectiveN(n, m, icc)\`: return \`n / designEffect(m, icc)\`.`,
            starter: `function diffInDiff(pilot, comparison) {
  return pilot.post - pilot.pre;
}

function designEffect(m, icc) {
  return 1;
}

function effectiveN(n, m, icc) {
  return n;
}`,
            solution: `function diffInDiff(pilot, comparison) {
  return (pilot.post - pilot.pre) - (comparison.post - comparison.pre);
}

function designEffect(m, icc) {
  return 1 + (m - 1) * icc;
}

function effectiveN(n, m, icc) {
  return n / designEffect(m, icc);
}`,
            tests: [
              {
                name: "difference-in-differences for the worked example",
                check: "Math.abs(diffInDiff({ pre: 9.1, post: 13.5 }, { pre: 9.4, post: 11.8 }) - 2.0) < 1e-9",
              },
              {
                name: "a comparison group that improved more gives a negative estimate",
                check: "diffInDiff({ pre: 10, post: 12 }, { pre: 10, post: 13 }) === -1",
              },
              {
                name: "design effect for classes of 28 with ICC 0.2",
                check: "Math.abs(designEffect(28, 0.2) - 6.4) < 1e-9 && designEffect(28, 0) === 1",
              },
              {
                name: "effective sample size shrinks with clustering",
                check: "Math.abs(effectiveN(224, 28, 0.2) - 35) < 1e-9 && effectiveN(100, 1, 0.5) === 100",
              },
            ],
            hints: [
              "Compute each group's change first, then subtract.",
              "When m is 1 or the ICC is 0, the design effect is 1 and nothing is lost.",
            ],
          },
          check: [
            {
              type: "multi",
              prompt: "A pre/post design without a comparison group shows an average gain of 4 marks. Which could explain the gain without the tool? Select all that apply.",
              options: [
                "Lower-attaining pupils were more often absent from the final quiz",
                "Pupils used the tool more often in the final weeks of the unit",
                "Pupils were taught fractions during the unit anyway",
                "Pupils had seen a similar quiz at baseline",
                "Classes that used the tool most had the largest gains",
              ],
              answers: [0, 2, 3],
              feedback: [
                "Yes: attrition changes who is measured.",
                "No: more use of the tool is not an explanation without the tool.",
                "Yes: maturation and ordinary teaching.",
                "Yes: testing effects.",
                "No: this is a pattern in the data, not an explanation of the gain without the tool; it points towards the tool, though it does not prove an effect.",
              ],
              explain: "Maturation, testing and attrition are classic threats to validity in uncontrolled pre/post designs.",
            },
            {
              type: "single",
              prompt: "Eight classes of 28 pupils, with an intraclass correlation of 0.2, have roughly how many pupils' worth of independent information?",
              options: ["About 35", "About 1,434", "About 8", "224"],
              answer: 0,
              feedback: [
                "Correct: 224 / (1 + 27 x 0.2) = 224 / 6.4 = 35.",
                "This multiplies by the design effect instead of dividing.",
                "Each class carries more information than one pupil, though much less than 28.",
                "This ignores clustering entirely.",
              ],
              explain: "Effective sample size is the actual sample size divided by the design effect.",
            },
          ],
          takeaways: [
            "Uncontrolled pre/post changes describe change; they do not estimate the tool's effect.",
            "Difference-in-differences uses comparison classes but relies on the parallel trends assumption.",
            "Clustering shrinks effective sample size by the design effect, 1 + (m - 1) x ICC.",
            "Pilots establish feasibility and early promise; well-powered trials come later.",
          ],
        },
        {
          id: "effect-sizes-carefully",
          title: "Effect sizes, explained carefully",
          objectives: [
            "Calculate Cohen's d with a pooled standard deviation and apply Hedges' small-sample correction",
            "Explain why effect sizes from small pilots are highly uncertain",
            "Interpret an effect size in context rather than with generic labels",
          ],
          body: `An **effect size** expresses a difference in standard units, so that results measured on different scales can be discussed together. It is the right thing to report from a pilot alongside raw differences, as long as you calculate it correctly and interpret it with humility.

## Cohen's d

**Cohen's d** divides the difference between two group means by a **pooled standard deviation**, a weighted average of the two groups' spreads:

- Pooled SD = square root of ((n1 - 1) x s1² + (n2 - 1) x s2²) / (n1 + n2 - 2)
- d = (mean1 - mean2) / pooled SD

Here s1 and s2 are the **sample** standard deviations (dividing by n - 1). In Python, that is \`statistics.stdev\`; \`statistics.pstdev\` divides by n and gives a slightly different answer.

**Hedges' g** multiplies d by a correction factor, approximately J = 1 - 3 / (4(n1 + n2) - 9), because d slightly overestimates the true effect in small samples. With pilot-sized groups, the correction is noticeable, so reporting g is good practice.

:::example Computing d and g on synthetic end-of-pilot scores
\`\`\`python
from math import sqrt
from statistics import mean, stdev

pilot = [14, 12, 15, 11, 16, 13, 12, 17, 14, 10, 15, 13]       # synthetic, out of 20
comparison = [12, 11, 13, 10, 14, 12, 9, 15, 11, 12, 13, 10]

n1, n2 = len(pilot), len(comparison)
pooled = sqrt(((n1 - 1) * stdev(pilot) ** 2 + (n2 - 1) * stdev(comparison) ** 2) / (n1 + n2 - 2))
d = (mean(pilot) - mean(comparison)) / pooled
g = d * (1 - 3 / (4 * (n1 + n2) - 9))

se = sqrt((n1 + n2) / (n1 * n2) + d ** 2 / (2 * (n1 + n2)))
print(f"d = {d:.2f}, g = {g:.2f}")
print(f"approximate 95% interval for d: {d - 1.96 * se:.2f} to {d + 1.96 * se:.2f}")
\`\`\`
Output: d = 0.87, g = 0.84, and an approximate 95% interval from 0.03 to 1.71.
:::

Look at that interval. With 12 pupils per group, the data are consistent with an effect that is barely above zero and with one that is enormous. The point estimate of 0.87 is the least important number on the screen. Report the interval, and say plainly that the pilot cannot pin down the size of any effect. (In a real pilot, pupils are also clustered in classes, which widens the uncertainty further, as the previous lesson showed.)

## Pre/post effect sizes are a different quantity

You will often see effect sizes computed from the same pupils' baseline and end scores. That number mixes the tool's effect with ordinary learning, testing effects and the other threats from the previous lesson, and different formulas (dividing by the baseline SD or by the SD of the differences) give different answers. It is not comparable with a between-group d, and it should never be reported as "the tool's effect size".

## Interpreting the number

Cohen offered 0.2, 0.5 and 0.8 as rough labels for small, medium and large effects, while warning that they were conventions for when nothing better is available. In education they can mislead. Matthew Kraft (2020, *Educational Researcher*) argued that effects that are small by Cohen's standards are large relative to the impacts of most field-based education interventions, and proposed empirically based benchmarks for causal studies with standardised achievement outcomes. Two further cautions apply:

- **The measure matters.** Effects on a short quiz written by the pilot team, closely aligned with what the tool practises, tend to be larger than effects on broad standardised tests. Say which you used.
- **Cost and scale matter.** A small effect from a five-minute routine with no licence cost can be more valuable than a larger effect from an expensive programme.

:::warning Common mistake
Writing "the tool had a large effect (d = 0.87)". The design was not randomised, the sample was tiny, the interval nearly reaches zero, the measure was a researcher-made quiz and the label comes from generic benchmarks. A defensible sentence is: "Pilot classes scored higher than comparison classes on the end quiz (d = 0.87, 95% interval roughly 0.03 to 1.71). The design and sample size do not allow us to estimate the tool's effect; the direction is encouraging enough to justify a larger evaluation."
:::`,
          keyTerms: [
            {
              term: "Cohen's d",
              definition: "The difference between two group means divided by their pooled standard deviation.",
            },
            {
              term: "Pooled standard deviation",
              definition: "A weighted combination of two groups' sample standard deviations, weighted by n - 1.",
            },
            {
              term: "Hedges' g",
              definition: "Cohen's d multiplied by a small-sample correction, approximately 1 - 3 / (4(n1 + n2) - 9).",
            },
            {
              term: "Confidence interval",
              definition: "A range of values consistent with the data at a stated confidence level, showing the uncertainty of an estimate.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Compute Cohen's d and Hedges' g",
            prompt: `Write \`cohens_d(a, b)\`, which returns \`(mean(a) - mean(b)) / pooled_sd\` using **sample** standard deviations, and \`hedges_g(a, b)\`, which returns \`cohens_d(a, b) * (1 - 3 / (4 * (len(a) + len(b)) - 9))\`.

Use the \`statistics\` module. The synthetic data is provided.`,
            starter: `from math import sqrt
from statistics import mean, stdev

pilot = [14, 12, 15, 11, 16, 13, 12, 17, 14, 10, 15, 13]
comparison = [12, 11, 13, 10, 14, 12, 9, 15, 11, 12, 13, 10]

def cohens_d(a, b):
    return mean(a) - mean(b)

def hedges_g(a, b):
    return cohens_d(a, b)
`,
            solution: `from math import sqrt
from statistics import mean, stdev

pilot = [14, 12, 15, 11, 16, 13, 12, 17, 14, 10, 15, 13]
comparison = [12, 11, 13, 10, 14, 12, 9, 15, 11, 12, 13, 10]

def cohens_d(a, b):
    n1, n2 = len(a), len(b)
    pooled = sqrt(((n1 - 1) * stdev(a) ** 2 + (n2 - 1) * stdev(b) ** 2) / (n1 + n2 - 2))
    return (mean(a) - mean(b)) / pooled

def hedges_g(a, b):
    return cohens_d(a, b) * (1 - 3 / (4 * (len(a) + len(b)) - 9))
`,
            tests: [
              {
                name: "Cohen's d for the pilot data is about 0.87",
                check: "abs(cohens_d(pilot, comparison) - 0.8704) < 0.001",
              },
              {
                name: "Hedges' g is slightly smaller, about 0.84",
                check: "abs(hedges_g(pilot, comparison) - 0.8404) < 0.001",
              },
              {
                name: "identical groups give 0",
                check: "abs(cohens_d([1, 2, 3], [1, 2, 3])) < 1e-12",
              },
              {
                name: "a one-SD shift gives d = 1",
                check: "abs(cohens_d([2, 3, 4], [1, 2, 3]) - 1.0) < 1e-12",
              },
              {
                name: "swapping the groups flips the sign",
                check: "abs(cohens_d(comparison, pilot) + cohens_d(pilot, comparison)) < 1e-12",
              },
            ],
            hints: [
              "Pooled SD: sqrt(((n1 - 1) * s1**2 + (n2 - 1) * s2**2) / (n1 + n2 - 2)).",
              "stdev uses n - 1, which is what the pooled formula expects.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A pilot reports d = 0.87 with a 95% interval of 0.03 to 1.71. What is the most accurate reading?",
              options: [
                "The wide interval shows that the tool has no real effect on learning",
                "The direction is encouraging, but the size of any effect is very uncertain",
                "The pilot shows the tool has a large effect on pupils' learning",
                "The true effect is very likely to lie close to the reported estimate of 0.87",
              ],
              answer: 1,
              feedback: [
                "A wide interval means uncertainty, not absence of an effect; this one runs from almost nothing to very large.",
                "Correct: the interval spans tiny to enormous effects.",
                "d = 0.87 is above Cohen's 0.8 label for large, but that label ignores the uncertainty, the design and the measure; the interval includes tiny effects.",
                "A point estimate from 24 pupils is far from exact; the interval says the true effect could be anywhere from tiny to very large.",
              ],
              explain: "With small samples, the interval matters more than the point estimate.",
            },
            {
              type: "single",
              prompt: "Why is an effect size computed from the same pupils' baseline and end scores not \"the tool's effect size\"?",
              options: [
                "Because it comes out smaller than the tool's real effect, so it undersells the pilot",
                "Because an effect size needs two independent groups and cannot be computed from one group's scores",
                "It includes ordinary learning, testing effects and other changes over time, not just the tool",
                "Because baseline scores are confidential",
              ],
              answer: 2,
              feedback: [
                "It more often flatters the tool, because ordinary learning over the same weeks is counted in.",
                "They can be computed, but they measure something different.",
                "Correct: without a comparison group, the change mixes many causes.",
                "Confidentiality is not the issue.",
              ],
              explain: "Pre/post effect sizes describe change over time, which has many causes besides the tool.",
            },
          ],
          takeaways: [
            "Cohen's d divides a mean difference by the pooled sample standard deviation; Hedges' g corrects small-sample bias.",
            "Report intervals: in pilot-sized samples they are wide, and they matter more than the point estimate.",
            "Pre/post effect sizes are not estimates of the tool's effect.",
            "Interpret effects in context (measure, design, cost), not with generic small/medium/large labels.",
          ],
          resources: [
            {
              title: "Interpreting Effect Sizes of Education Interventions (Kraft, EdWorkingPaper)",
              url: "https://edworkingpapers.com/ai19-10",
              note: "Working-paper version of the 2020 Educational Researcher article",
            },
          ],
        },
        {
          id: "qualitative-coding-and-overclaiming",
          title: "Qualitative coding and avoiding overclaiming",
          objectives: [
            "Code interview and log data with a codebook and check agreement between coders",
            "Calculate Cohen's kappa for two coders in JavaScript",
            "Identify novelty effects, observer effects and other reasons pilots overclaim",
          ],
          body: `Interviews, open survey answers and teachers' weekly logs explain the numbers. Without careful analysis, though, qualitative data turns into a handful of favourite quotes chosen to support what the team already believed. Systematic coding keeps it honest.

## From transcripts to codes

**Coding** means labelling segments of text with short codes that capture what they are about. A **codebook** lists each code with a definition, inclusion and exclusion rules and an example:

| Code | Definition | Example |
|---|---|---|
| time-pressure | Lesson time or setup time limits use | "By the time they'd all logged in, half the starter was gone" |
| summary-acted-on | Teacher describes changing teaching because of the summary | "I saw 12 of them adding denominators, so I redid it on Tuesday" |
| access-barrier | Devices, network or accounts stop use | "The trolley laptops weren't charged" |
| workload | Pilot adds to teacher workload beyond lesson time | "The Friday check-ins were another thing on the list" |

Codes can be **deductive**, coming from the logic model (does the summary-acted-on link happen?), or **inductive**, emerging from the data (nobody predicted the charging trolley). Most pilot analyses use both. Codes are then grouped into **themes**, patterns of meaning across the data. Braun and Clarke's widely used approach to thematic analysis treats themes as actively constructed by the analyst, which is one reason to document decisions in a codebook and analysis notes.

## Checking agreement

When two people code the same segments independently, you can see whether the codebook is clear. **Percentage agreement** is easy to compute but flattering, because some agreement happens by chance. **Cohen's kappa** corrects for that:

kappa = (po - pe) / (1 - pe)

where po is the observed proportion of agreement and pe is the agreement expected by chance, the sum over codes of the product of each coder's proportion for that code.

:::example Kappa by hand
Two coders label ten log entries. They agree on 8, so po = 0.8. Coder A used time-pressure 4 times, summary-acted-on 3, access-barrier 2 and workload 1; coder B used them 4, 3, 2 and 1 times as well, but not always on the same entries. Chance agreement pe = 0.4 x 0.4 + 0.3 x 0.3 + 0.2 x 0.2 + 0.1 x 0.1 = 0.30. So kappa = (0.8 - 0.3) / (1 - 0.3) = 0.71. That is reasonable agreement, but the two disagreements should be discussed and the codebook definitions sharpened.
:::

Agreement statistics are a tool for improving the codebook, not a certificate of truth. Many qualitative researchers use discussion of disagreements rather than kappa alone; what matters is that the process is documented.

## Negative cases and quotes

Look actively for **negative cases**: data that contradict the emerging story. If most teachers acted on the summary but two never did, those two may explain the conditions the tool needs. When you quote participants, remove details that could identify them or their school, and never quote pupils in a way that could embarrass them.

## Why pilots overclaim

Pilots are especially prone to looking better than they are:

- **Novelty effect.** New things attract attention and effort for a while. Usage and enthusiasm in weeks 1 and 2 are a poor guide to week 10. Plot usage by week and look for decline.
- **Observer effects.** People may change their behaviour when they know they are being studied, an idea often associated with the Hawthorne studies (whose original findings are disputed). Teachers who know the team will ask on Friday may use the tool more than they would otherwise.
- **Demand characteristics and politeness.** Teachers who like the team say positive things in interviews. Independent interviewers and anonymous surveys help.
- **Selection.** Volunteer sites and enthusiastic champions are not typical.
- **Selective reporting.** Highlighting the indicators that went well and quietly dropping the rest.

:::warning Common mistake
Using causal language the design cannot support. "The tool improved fractions scores" claims cause. With a non-randomised design of eight classes, write "Pilot classes improved more than comparison classes" and explain the limitations. Causal verbs with the tool as the subject ("the tool improved", "led to", "caused", "raised") should be reserved for designs that can support them. Describing what groups did, such as "pilot classes improved more than comparison classes", is fine.
:::`,
          keyTerms: [
            {
              term: "Codebook",
              definition: "A list of codes with definitions, inclusion and exclusion rules and examples, used to label qualitative data consistently.",
            },
            {
              term: "Cohen's kappa",
              definition: "Agreement between two coders corrected for chance: (po - pe) / (1 - pe).",
            },
            {
              term: "Negative case",
              definition: "Data that contradicts the emerging explanation and should be examined rather than ignored.",
            },
            {
              term: "Novelty effect",
              definition: "A temporary rise in engagement or performance because something is new.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Calculate Cohen's kappa",
            prompt: `Write \`cohensKappa(coderA, coderB)\`. Both are arrays of code labels of equal length, one label per segment.

- \`po\` = proportion of segments where the labels match
- \`pe\` = sum, over every label used by either coder, of (A's proportion for that label) x (B's proportion for that label)
- return \`(po - pe) / (1 - pe)\`

If \`pe\` is 1 (both coders used a single identical label throughout), return 1.`,
            starter: `const coderA = ["time-pressure", "time-pressure", "summary-acted-on", "access-barrier", "summary-acted-on", "time-pressure", "workload", "summary-acted-on", "access-barrier", "time-pressure"];
const coderB = ["time-pressure", "summary-acted-on", "summary-acted-on", "access-barrier", "summary-acted-on", "time-pressure", "workload", "time-pressure", "access-barrier", "time-pressure"];

function cohensKappa(coderA, coderB) {
  let agree = 0;
  for (let i = 0; i < coderA.length; i++) if (coderA[i] === coderB[i]) agree++;
  return agree / coderA.length;
}`,
            solution: `const coderA = ["time-pressure", "time-pressure", "summary-acted-on", "access-barrier", "summary-acted-on", "time-pressure", "workload", "summary-acted-on", "access-barrier", "time-pressure"];
const coderB = ["time-pressure", "summary-acted-on", "summary-acted-on", "access-barrier", "summary-acted-on", "time-pressure", "workload", "time-pressure", "access-barrier", "time-pressure"];

function cohensKappa(coderA, coderB) {
  const n = coderA.length;
  let agree = 0;
  for (let i = 0; i < n; i++) if (coderA[i] === coderB[i]) agree++;
  const po = agree / n;
  const labels = new Set([...coderA, ...coderB]);
  let pe = 0;
  for (const label of labels) {
    const pA = coderA.filter((x) => x === label).length / n;
    const pB = coderB.filter((x) => x === label).length / n;
    pe += pA * pB;
  }
  if (pe === 1) return 1;
  return (po - pe) / (1 - pe);
}`,
            tests: [
              {
                name: "kappa for the two coders is about 0.71",
                check: "Math.abs(cohensKappa(coderA, coderB) - 0.7143) < 0.001",
              },
              {
                name: "perfect agreement gives 1",
                check: "Math.abs(cohensKappa(['x', 'y', 'x', 'y'], ['x', 'y', 'x', 'y']) - 1) < 1e-9",
              },
              {
                name: "agreement at chance level gives 0",
                check: "Math.abs(cohensKappa(['x', 'x', 'y', 'y'], ['x', 'y', 'x', 'y'])) < 1e-9",
              },
              {
                name: "a single shared label throughout returns 1",
                check: "cohensKappa(['x', 'x'], ['x', 'x']) === 1",
              },
            ],
            hints: [
              "Compute po first, as the starter already does.",
              "Collect every label used by either coder with a Set.",
              "For each label, multiply the two coders' proportions and add them up to get pe.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "Weekly sessions per class were high in weeks 1-2 and fell steadily to about half by week 8. Interviews in week 2 were very positive.",
              prompt: "What should the report do?",
              options: [
                "Report weeks 1-2 in detail, because they show the tool's potential before routines interfered",
                "Report average usage across all eight weeks, with the strongest week 2 quotes as illustration",
                "Leave usage out because it is declining",
                "Show usage by week, discuss a possible novelty effect, and weight later evidence more",
              ],
              answer: 3,
              feedback: [
                "Cherry-picking the best weeks is selective reporting.",
                "An average hides the decline, and early quotes may reflect novelty.",
                "Hiding unfavourable data is overclaiming by omission.",
                "Correct: the trend matters for sustainability, and early enthusiasm may be novelty, so later-week evidence and interviews say more about sustained use.",
              ],
              explain: "Novelty effects show up as early peaks. Report trends, not just averages, and favour later evidence for sustained use.",
            },
            {
              type: "single",
              prompt: "Which sentence fits a non-randomised pilot with eight classes?",
              options: [
                "Pilot classes improved more than comparison classes; the design cannot show the tool caused it",
                "The tool raised fractions attainment, as pilot classes improved more than comparison classes",
                "The tool is proven to work in schools",
                "The tool caused a large improvement in learning compared with ordinary fractions teaching",
              ],
              answer: 0,
              feedback: [
                "Correct: descriptive language with an honest limitation.",
                "Causal language the design cannot support.",
                "\"Proven\" is not justified by any single small study.",
                "Causal and overstated.",
              ],
              explain: "Match the strength of the language to the strength of the design.",
            },
          ],
          takeaways: [
            "Code qualitative data with a documented codebook, using deductive and inductive codes.",
            "Cohen's kappa corrects percentage agreement for chance; use disagreements to sharpen the codebook.",
            "Look for negative cases and de-identify quotes.",
            "Watch for novelty, observer effects, politeness, selection and selective reporting, and match language to design.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Summary views are high, but no teacher can give an example of changing their teaching because of the summary. What does this disagreement between sources suggest?",
            options: [
              "The interview data is probably wrong, because logs record what teachers did rather than what they recall",
              "The output (views) is happening but the assumed link to the outcome may not be; investigate why",
              "The summaries are working because they are viewed",
              "Nothing; sources often disagree",
            ],
            answer: 1,
            feedback: [
              "Logs show views, not whether anything changed.",
              "Correct: this is exactly the assumption the logic model flagged as needing a test.",
              "Views are an output, not evidence of changed teaching.",
              "Disagreement between sources is a finding worth investigating.",
            ],
            explain: "Mixed methods are valuable precisely when sources disagree: here the output-to-outcome link is in doubt.",
          },
          {
            type: "code",
            prompt: "Complete the difference-in-differences calculation. The group means are pilotPre, pilotPost, comparisonPre and comparisonPost.",
            language: "javascript",
            code: "const did = (pilotPost - pilotPre) - (____);",
            accept: ["comparisonPost - comparisonPre", "comparisonPost-comparisonPre"],
            explain: "DiD subtracts the comparison group's change from the pilot group's change.",
          },
          {
            type: "fill",
            prompt: "The design effect for clustered samples is 1 + (m - 1) x ____, where m is the cluster size.",
            accept: [
              "ICC",
              "intraclass correlation",
              "the intraclass correlation",
              "rho",
              "intraclass correlation coefficient",
            ],
            explain: "The intraclass correlation measures how similar members of the same cluster are.",
          },
          {
            type: "debug",
            prompt: "This function should compute Cohen's d with a pooled standard deviation, but the pooling is wrong. Click the faulty line.",
            language: "python",
            code: `def cohens_d(a, b):
    n1, n2 = len(a), len(b)
    pooled = sqrt((stdev(a) ** 2 + stdev(b) ** 2) / (n1 + n2 - 2))
    return (mean(a) - mean(b)) / pooled`,
            answerLine: 3,
            fix: "    pooled = sqrt(((n1 - 1) * stdev(a) ** 2 + (n2 - 1) * stdev(b) ** 2) / (n1 + n2 - 2))",
            explain: "Each variance must be weighted by its degrees of freedom (n - 1) before dividing by n1 + n2 - 2.",
          },
          {
            type: "multi",
            prompt: "Which are reasons pilot results tend to look better than later rollouts? Select all that apply.",
            options: [
              "Volunteer sites and enthusiastic champions",
              "Teachers being polite to a team they like",
              "Novelty effects in the first weeks",
              "Pre-registered go/no-go criteria",
              "Reporting intervals around effect estimates",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes: selection makes pilot sites atypical.",
              "Yes: demand characteristics inflate interview positivity.",
              "Yes: engagement often falls as novelty fades.",
              "No: pre-registration guards against overclaiming.",
              "No: intervals show uncertainty; they make results look less certain, not better.",
            ],
            explain: "Novelty, selection and politeness inflate pilot results; pre-registration is one of the defences.",
          },
          {
            type: "scenario",
            scenario: "A team computes d = 1.3 by comparing the same pupils' baseline and end quiz scores, with no comparison group, and wants to headline it as the tool's effect size.",
            prompt: "What is the best advice?",
            options: [
              "Divide it by two to be conservative",
              "Present it as Hedges' g instead",
              "Do not present it as the tool's effect: it includes ordinary learning and testing effects; describe the change and use a comparison group for effect estimates",
              "Present it, because 1.3 is a large effect by Cohen's labels",
            ],
            answer: 2,
            feedback: [
              "Arbitrary adjustments are not a method.",
              "The small-sample correction does not address the missing comparison.",
              "Correct: a pre/post effect size describes change with many causes.",
              "Generic labels do not fix a design problem.",
            ],
            explain: "Effect sizes estimate a tool's effect only when the comparison isolates the tool.",
          },
          {
            type: "short",
            prompt: "Explain why implementation fidelity must be reported alongside outcome results.",
            modelAnswer: "Outcomes can only be attributed to the intervention as designed if it was actually delivered. If dosage or adherence was low, poor outcomes may reflect implementation failure rather than a flaw in the idea, and good outcomes may come from adaptations. Fidelity also reveals feasibility problems and the conditions the tool needs.",
            keyPoints: [
              "Outcomes depend on what was actually delivered",
              "Low fidelity confuses implementation failure with idea failure",
              "Fidelity data reveals feasibility problems and adaptations",
            ],
          },
        ],
      },
    },
    {
      id: "decisions-and-iteration",
      title: "Decisions and iteration",
      summary: "Synthesise the evidence, make the go/no-go decision against pre-registered criteria, plan the next iteration, and face sustainability: cost, support, ownership and a clean exit with data return.",
      lessons: [
        {
          id: "synthesis-and-go-no-go",
          title: "Synthesising evidence and making the go/no-go decision",
          objectives: [
            "Build an evidence synthesis table that rates each criterion and the strength of its evidence",
            "Apply pre-registered gates and decision rules in JavaScript",
            "Run a decision meeting that records the decision, the reasons and any dissent",
          ],
          body: `At the end of the pilot you have indicator results, fidelity tables, effect sizes with wide intervals, coded interviews, support logs and incident records. The temptation is to tell a story with the best bits. The discipline is to go back to the go/no-go document you wrote before the pilot and apply it.

## The evidence synthesis table

For each criterion in the go/no-go document, write one row: the result, the evidence behind it, how strong that evidence is and what it means. Rating **evidence strength** separately from the result stops a weak measurement from carrying a strong conclusion.

:::example Synthesis for the fractions pilot
| Criterion | Threshold | Result | Status | Evidence strength | Notes |
|---|---|---|---|---|---|
| Gate: no serious safeguarding incident | none | none | pass | Strong: incident log, school confirmation | |
| Gate: no personal data breach caused by the tool | none | one breach caused by human error (lookup list emailed to the wrong person), not by the tool; contained and assessed by the school | pass | Strong: incident log reviewed with school | Gate passes as worded, but the incident is reported in full; lookup-list handling changed |
| Gate: WCAG 2.2 AA met for core tasks | met | met after week 1 fix | pass | Moderate: manual audit plus one assistive technology user | |
| Lessons with a check | 0.8 | 0.74 | near | Strong: event data matches teacher logs | Two classes lost device access in week 3 |
| Median setup minutes | 5 or fewer | 4.5 | met | Moderate: teacher logs, 80% returned | |
| Lessons adapted from summary | 0.5 | 0.55 | met | Moderate: check-in logs plus interview examples | Examples credible and specific |
| End quiz: pilot vs comparison | exploratory | d = 0.4, interval -0.3 to 1.1 | not used for decision | Weak: 8 classes, non-randomised | Direction encouraging, size unknown |

Gates pass. Two of three success criteria are met and one is near. The data-breach gate passes only because of its narrow wording; next time, word it as "no personal data breach in the pilot's processing", so that a process failure cannot pass on a technicality. Under the rules written before the pilot (go only if all are met; no-go if any gate fails or fewer than half are met or near; otherwise iterate), the decision is **iterate**.
:::

The exploratory outcome measure does not enter the decision, because the go/no-go document said it would not. It does enter the report and the plan for the next stage.

## Applying the rules mechanically

Rules written in advance only protect you if you apply them exactly. Encoding them, as you will in the exercise, makes the decision reproducible and removes the temptation to argue a "near" into a "met". Treat **no data** as not met: if you could not measure a criterion, you cannot claim it.

\`\`\`javascript
const statuses = ["met", "near", "met"];
const metOrNear = statuses.filter((s) => s === "met" || s === "near").length;
console.log(metOrNear + " of " + statuses.length + " met or near"); // 3 of 3
console.log(statuses.every((s) => s === "met") ? "go" : "not all met"); // not all met
\`\`\`

## The decision meeting

The decision owner named in the go/no-go document chairs a short meeting with the pilot team, at least one participating teacher and, where appropriate, the school's data protection or IT contact. The agenda:

1. Walk through the synthesis table, gates first.
2. Apply the rules and state the resulting decision.
3. Discuss anything the rules did not anticipate (for example, a serious incident that did not formally fail a gate as worded).
4. Record the decision, the reasons, the evidence relied on and any **dissent**.

The owner can depart from the rule-based result, but only openly: the record must say what the rules produced, what was decided instead and why. A documented departure is honest; a silent one is moving the goalposts.

## Three kinds of decision

- **Go** means scale to the next stage, usually a larger pilot or an evaluation that can estimate impact, not "roll out everywhere".
- **Iterate** means the idea is promising but specific links in the logic model are weak. The next pilot targets those links.
- **No-go** means stop. That is a successful pilot outcome when the evidence says the tool does not fit, because it saves schools from adopting something that would waste their time.

:::warning Common mistake
Treating "iterate" as a polite word for "go". If the next round changes nothing and asks no new questions, it is not iteration; it is an unplanned extension. Iteration must name what will change, which weak link it addresses and how the next pilot will tell whether the change worked.
:::`,
          keyTerms: [
            {
              term: "Evidence synthesis table",
              definition: "A table listing each criterion's threshold, result, status and evidence strength, used to make the decision.",
            },
            {
              term: "Evidence strength",
              definition: "A rating of how trustworthy the evidence behind a result is, separate from the result itself.",
            },
            {
              term: "Dissent",
              definition: "A recorded disagreement with the decision by a participant in the decision meeting.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Apply the go/no-go rules",
            prompt: `Write \`decide(gates, statuses)\`. \`gates\` is an array of \`{ id, passed }\`. \`statuses\` is an array of success-criterion results, each \`"met"\`, \`"near"\`, \`"not met"\` or \`"no data"\`.

Return \`{ decision, failedGates, metOrNear, total }\`:
- \`failedGates\`: ids of gates that did not pass
- \`metOrNear\`: number of statuses that are \`"met"\` or \`"near"\`; \`total\`: number of statuses
- \`decision\`: \`"no-go"\` if any gate failed or \`metOrNear\` is less than half of \`total\`; otherwise \`"go"\` if every status is \`"met"\`; otherwise \`"iterate"\`.

"No data" counts as not met. With no statuses at all, the decision is \`"no-go"\`.`,
            starter: `const gates = [
  { id: "no-safeguarding-incident", passed: true },
  { id: "no-data-breach", passed: true },
  { id: "wcag-aa-core", passed: true },
];

function decide(gates, statuses) {
  return { decision: "go", failedGates: [], metOrNear: 0, total: statuses.length };
}`,
            solution: `const gates = [
  { id: "no-safeguarding-incident", passed: true },
  { id: "no-data-breach", passed: true },
  { id: "wcag-aa-core", passed: true },
];

function decide(gates, statuses) {
  const failedGates = gates.filter((g) => !g.passed).map((g) => g.id);
  const total = statuses.length;
  const metOrNear = statuses.filter((s) => s === "met" || s === "near").length;
  let decision;
  if (total === 0 || failedGates.length > 0 || metOrNear < total / 2) decision = "no-go";
  else if (statuses.every((s) => s === "met")) decision = "go";
  else decision = "iterate";
  return { decision, failedGates, metOrNear, total };
}`,
            tests: [
              {
                name: "the worked example gives iterate",
                check: "decide(gates, ['near', 'met', 'met']).decision === 'iterate'",
              },
              {
                name: "all met and gates pass gives go",
                check: "decide(gates, ['met', 'met', 'met']).decision === 'go'",
              },
              {
                name: "a failed gate overrides everything",
                check: "(() => { const r = decide([{ id: 'g1', passed: true }, { id: 'no-data-breach', passed: false }], ['met', 'met']); return r.decision === 'no-go' && r.failedGates.join(',') === 'no-data-breach'; })()",
              },
              {
                name: "no data counts against the criteria",
                check: "(() => { const r = decide(gates, ['no data', 'no data', 'near']); return r.decision === 'no-go' && r.metOrNear === 1 && r.total === 3; })()",
              },
              {
                name: "exactly half met or near is iterate, and no statuses is no-go",
                check: "decide(gates, ['met', 'not met']).decision === 'iterate' && decide(gates, []).decision === 'no-go'",
              },
            ],
            hints: [
              "Collect failed gate ids with filter and map.",
              "Check the no-go conditions first, then go, then fall through to iterate.",
              "\"Fewer than half\" means metOrNear < total / 2.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "The rules produce \"iterate\", but the funder would prefer a \"go\" headline. The decision owner is considering calling the near-miss criterion \"effectively met\".",
              prompt: "What is the honest way to handle this?",
              options: [
                "Drop the near criterion from the table, since a near miss adds noise rather than information",
                "Relabel the criterion as effectively met, since 0.74 is within measurement error of 0.8",
                "Report the full result to the funder but give teachers a shorter summary that says go",
                "Report the rule-based result, and record openly any decision that departs from it",
              ],
              answer: 3,
              feedback: [
                "Dropping inconvenient criteria is selective reporting.",
                "This silently moves the goalposts.",
                "Participants deserve the same honest account as the funder.",
                "Correct: departures from pre-registered rules can happen, but only transparently: what the rules said, what was decided and why.",
              ],
              explain: "The value of pre-registered rules comes from applying them openly, including recording any departure.",
            },
          ],
          takeaways: [
            "Synthesise evidence criterion by criterion, rating evidence strength separately from results.",
            "Apply the pre-registered rules exactly; treat \"no data\" as not met.",
            "Record the decision, reasons, evidence and dissent; any departure from the rules must be explicit.",
            "Go, iterate and no-go are all legitimate outcomes; iteration must name what changes and why.",
          ],
        },
        {
          id: "iteration-sustainability-and-exit",
          title: "Iteration, sustainability and a clean exit",
          objectives: [
            "Plan the next iteration around the weakest links in the logic model",
            "Calculate total cost of ownership and cost per learner per year",
            "Plan ownership, support and an exit that returns or deletes data properly",
          ],
          body: `Whatever the decision, the pilot is not finished when the meeting ends. An iterate decision needs a focused plan. A go decision needs a sustainable way to run the tool. And every decision, including no-go, needs a clean exit for the pilot's data and commitments.

## Planning the next iteration

Go back to the logic model and mark each link green, amber or red using the synthesis. Plan changes for the amber and red links only, and write new pilot questions that test them.

:::example From synthesis to an iteration plan
The weakest link was "lessons with a check" (0.74 against 0.8), mainly because two classes lost device access. The team plans:

- **Change:** a paper fallback version of the five-question check that teachers can photograph and upload, so the summary still works without devices.
- **New pilot question:** with a paper fallback, do classes without reliable devices reach 80% of planned checks?
- **Keep the same:** the summary design and logging plan, because those links held, so the next round can be compared with this one.
- **New risk:** photographs of pupils' work could include names; the upload must crop or the sheet must use learner codes only. The DPIA is updated before the change.
:::

Change as little as possible between rounds. If you change everything, you cannot tell which change mattered.

## Total cost of ownership

A pilot often hides costs: the team's time, free hosting credits, enthusiastic teachers giving up lunch breaks. Decision makers need the **total cost of ownership (TCO)**, all costs over a realistic period, including the ones that never appear on an invoice:

- **One-off costs:** setup, integration, initial training, accessibility audit.
- **Annual costs:** hosting, licences, support staff, updates and security reviews.
- **Staff time:** teacher hours for training and running the routine, valued at a realistic hourly cost.

\`\`\`javascript
// all amounts in local currency units
const oneOff = 6000;
const annual = 3000 + 1200; // hosting and support
const teacherHours = 40 * 8; // 8 teachers, 40 hours a year each
const hourlyCost = 30;
const years = 3;
const learners = 220;

const tco = oneOff + years * (annual + teacherHours * hourlyCost);
console.log(tco); // 47400
console.log((tco / (learners * years)).toFixed(2)); // "71.82" per learner per year
\`\`\`

Teacher time is the largest cost in that example, which is common and easily missed. It also suggests where iteration could reduce cost: a shorter routine, or less data entry.

## Ownership and support after the pilot

Ask early: **who will own this?** If the answer is "the pilot team, indefinitely, for free", the tool is not sustainable. Options include the school or trust running it with internal IT, a supplier providing it under contract, or folding the useful idea into an existing platform. Each needs a named owner, a support model with response times, a budget line, and a plan for when the champion teacher leaves.

## A clean exit

Every pilot ends, even successful ones, because the pilot version is replaced by something else. Plan the exit from the start and carry it out deliberately:

1. **Tell participants** what is happening, when the tool will stop and what happens to their data.
2. **Return or delete data** as the contract with the school requires. Under the GDPR, Article 28 requires processor contracts to cover deleting or returning all personal data to the controller at the end of the service, and deleting existing copies unless law requires storage.
3. **Keep only what is justified,** such as aggregated, de-identified results for the report, as agreed in the DPIA.
4. **Close accounts and access:** revoke credentials, remove integrations and allowlist entries, shut down hosting.
5. **Confirm in writing** to the school what was deleted, returned and retained, and when.

:::warning Common mistake
Leaving a "stopped" pilot quietly running: the site still up, the database still holding pupils' pseudonymous records, a teacher still using it with a new class. Unmaintained tools become security risks and processing without a valid agreement. Shut down deliberately and confirm it.
:::`,
          keyTerms: [
            {
              term: "Total cost of ownership",
              definition: "All costs of running a tool over a period, including one-off, annual and staff-time costs.",
            },
            {
              term: "Exit plan",
              definition: "The planned steps to end a pilot: informing participants, returning or deleting data, closing access and confirming in writing.",
            },
            {
              term: "Data return",
              definition: "Handing personal data back to the controller at the end of a service, as required by the processor contract.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Cost per learner per year",
            prompt: `Write \`costPerLearnerPerYear(plan)\`. The plan has \`oneOff\`, \`annual\` (an object of yearly costs, such as \`{ hosting: 3000, support: 1200 }\`), \`teacherHoursPerYear\`, \`hourlyCost\`, \`learners\` and \`years\`.

Total cost of ownership = oneOff + years x (sum of annual costs + teacherHoursPerYear x hourlyCost). Return TCO divided by (learners x years), rounded to 2 decimal places with \`Math.round(x * 100) / 100\`. Return \`null\` if \`learners\` or \`years\` is not positive.`,
            starter: `const plan = {
  oneOff: 6000,
  annual: { hosting: 3000, support: 1200 },
  teacherHoursPerYear: 320,
  hourlyCost: 30,
  learners: 220,
  years: 3,
};

function costPerLearnerPerYear(plan) {
  return plan.oneOff / plan.learners;
}`,
            solution: `const plan = {
  oneOff: 6000,
  annual: { hosting: 3000, support: 1200 },
  teacherHoursPerYear: 320,
  hourlyCost: 30,
  learners: 220,
  years: 3,
};

function costPerLearnerPerYear(plan) {
  if (!(plan.learners > 0) || !(plan.years > 0)) return null;
  const annualTotal = Object.values(plan.annual).reduce((sum, v) => sum + v, 0);
  const tco = plan.oneOff + plan.years * (annualTotal + plan.teacherHoursPerYear * plan.hourlyCost);
  return Math.round((tco / (plan.learners * plan.years)) * 100) / 100;
}`,
            tests: [
              {
                name: "worked example gives 71.82",
                check: "costPerLearnerPerYear(plan) === 71.82",
              },
              {
                name: "teacher time is included",
                check: "costPerLearnerPerYear({ ...plan, teacherHoursPerYear: 0 }) === 28.18",
              },
              {
                name: "any number of annual cost lines is summed",
                check: "costPerLearnerPerYear({ oneOff: 0, annual: { a: 100, b: 200, c: 700 }, teacherHoursPerYear: 0, hourlyCost: 0, learners: 10, years: 1 }) === 100",
              },
              {
                name: "invalid learners or years give null",
                check: "costPerLearnerPerYear({ ...plan, learners: 0 }) === null && costPerLearnerPerYear({ ...plan, years: 0 }) === null",
              },
            ],
            hints: [
              "Object.values(plan.annual).reduce((s, v) => s + v, 0) sums the annual lines.",
              "Check the learners and years guard before any division.",
            ],
          },
          check: [
            {
              type: "multi",
              prompt: "Which belong in a pilot's exit plan? Select all that apply.",
              options: [
                "Returning or deleting personal data as the contract requires",
                "Confirming in writing what was deleted, returned and retained",
                "Revoking credentials and shutting down hosting",
                "Keeping the database running in case the data is useful later",
                "Archiving the pupil-level data with the team so the findings can be re-checked later",
              ],
              answers: [0, 1, 2],
              feedback: [
                "Yes: Article 28 contracts cover return or deletion at the end of the service.",
                "Yes: the school needs a record for its own accountability.",
                "Yes: abandoned systems become security risks.",
                "No: retaining data \"in case\" breaks the agreed purpose and retention.",
                "No: keep only what is justified, such as aggregated, de-identified results agreed in the DPIA; pupil-level data is returned or deleted as the contract requires.",
              ],
              explain: "A clean exit informs people, returns or deletes data, closes access and confirms it in writing.",
            },
            {
              type: "single",
              prompt: "In the cost example, why does teacher time matter so much?",
              options: [
                "It is often the largest cost and invisible on invoices, so leaving it out flatters the tool",
                "Licence costs are usually waived during a pilot",
                "Because funders usually reimburse schools for teacher time on pilots",
                "Teachers are paid extra for pilot work, so their time is the largest line on the project invoice",
              ],
              answer: 0,
              feedback: [
                "Correct: staff time is a real opportunity cost that decision makers need to see.",
                "Licences may or may not cost money, and a waived licence makes staff time even more important to show.",
                "Funding arrangements vary; staff time is a real cost whoever pays for it.",
                "Teacher time is usually not invoiced at all, which is exactly why it gets left out.",
              ],
              explain: "Total cost of ownership includes staff time, which is often the biggest and least visible cost.",
            },
          ],
          takeaways: [
            "Iterate on the weakest logic-model links only, with new pilot questions, and keep everything else stable.",
            "Calculate total cost of ownership, including teacher time, and cost per learner per year.",
            "Name an owner, a support model and a budget before calling a tool sustainable.",
            "Every pilot needs a deliberate exit: inform, return or delete data, close access, confirm in writing.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "All gates pass and all three success criteria are met. The exploratory end-quiz comparison shows d = 0.1 with an interval from -0.5 to 0.7.",
            prompt: "Under rules that use only the gates and success criteria, what is the decision, and what should the report say about the quiz?",
            options: [
              "No-go, with the quiz comparison reported as evidence of no effect",
              "Go; report the quiz result as exploratory and inconclusive",
              "Iterate, and report d = 0.1 as too small an effect to go ahead",
              "Go, and leave the quiz result out of the final report altogether",
            ],
            answer: 1,
            feedback: [
              "The quiz was not a decision criterion, and an interval from -0.5 to 0.7 is inconclusive, not evidence of no effect.",
              "Correct: the rules give go, and exploratory results are reported without driving the decision.",
              "The rules did not include the effect size, and an interval this wide cannot show that the effect is small.",
              "Leaving out a pre-specified result is selective reporting, even when it is inconclusive.",
            ],
            explain: "Apply the rules as written, and report every pre-specified result, including inconclusive exploratory ones.",
          },
          {
            type: "single",
            prompt: "What does a good iteration plan change?",
            options: [
              "Everything, to make the most of the next round",
              "Whatever teachers request most often",
              "Only the parts linked to weak logic-model links, with a new pilot question to test each change",
              "Nothing; it just extends the pilot",
            ],
            answer: 2,
            feedback: [
              "Changing everything makes it impossible to tell what worked.",
              "Requests matter, but changes should target the evidence of weak links.",
              "Correct: targeted changes can be evaluated.",
              "That is an extension, not an iteration.",
            ],
            explain: "Iteration targets weak links and keeps the rest stable so the next round is comparable.",
          },
          {
            type: "fill",
            prompt: "All costs of running a tool over a period, including staff time, are called the total cost of ____.",
            accept: ["ownership"],
            explain: "Total cost of ownership includes one-off, annual and staff-time costs.",
          },
          {
            type: "code",
            prompt: "Complete the condition so that a failed gate leads to no-go. failedGates is an array of the ids of the gates that failed.",
            language: "javascript",
            code: "if (____ || metOrNear < total / 2) decision = \"no-go\";",
            accept: [
              "failedGates.length > 0",
              "failedGates.length>0",
              "failedGates.length !== 0",
              "failedGates.length >= 1",
              "failedGates.length != 0",
              "failedGates.length",
            ],
            explain: "Any failed gate overrides the success criteria.",
          },
          {
            type: "multi",
            prompt: "Which are signs that a tool is not yet sustainable? Select all that apply.",
            options: [
              "Its costs leave out teacher time",
              "It depends on one champion teacher setting it up for colleagues",
              "Only the pilot team can run or fix it",
              "There is a named owner with a support budget",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes: hidden costs make the decision unreliable.",
              "Yes: it will fail when that teacher moves on.",
              "Yes: no owner beyond the pilot team means no future.",
              "No: this is a sign of sustainability.",
            ],
            explain: "Sustainability needs an owner, a support model, a budget and honest costs, independent of individual enthusiasts.",
          },
          {
            type: "short",
            prompt: "Explain why a no-go decision can be a successful pilot outcome.",
            modelAnswer: "A pilot exists to answer questions and support a decision. If the evidence shows the tool does not fit real classrooms or does not deliver its intended benefits, stopping saves schools time and money and protects learners from an ineffective tool. The pilot has succeeded at its job of producing a trustworthy decision, and its findings can inform better alternatives.",
            keyPoints: [
              "A pilot's purpose is a trustworthy decision, not a positive result",
              "Stopping saves time, money and learners' time",
              "Findings inform better alternatives",
            ],
          },
        ],
      },
    },
    {
      id: "reporting-and-communication",
      title: "Reporting and communication",
      summary: "Write the pilot report for teachers, leaders and funders, state limitations honestly, share results ethically, and review the whole course.",
      lessons: [
        {
          id: "writing-the-pilot-report",
          title: "Writing the pilot report for different audiences",
          objectives: [
            "Structure a pilot report so that every finding traces back to a pilot question",
            "Adapt the same evidence for teachers, school leaders and funders",
            "Present charts and numbers honestly, including uncertainty and unfavourable results",
          ],
          body: `The pilot report is the product of the pilot. Code will be rewritten or retired; the report is what informs the next decision, the next funder and the next team that tries something similar. It needs one honest core and several ways in, because teachers, leaders and funders ask different questions of the same evidence.

## The core report

A clear structure lets readers find what they need and lets reviewers check that nothing was left out:

1. **Summary** (one page): the problem, what was piloted, the decision and the three or four findings that drove it.
2. **The problem**: the problem statement and its evidence from discovery.
3. **The pilot**: questions, logic model, sites, dates, scope, the go/no-go criteria as written beforehand.
4. **What actually happened**: fidelity by class, adaptations, support provided, incidents, changes made during the pilot (including feature flag changes).
5. **Findings by pilot question**: each question answered with its evidence and its strength.
6. **Limitations** (next lesson).
7. **Decision and recommendation**: the rule-based result, the decision taken, any departure and dissent.
8. **Costs and sustainability**: total cost of ownership, ownership and support model.
9. **Next steps**: the iteration plan or exit.
10. **Appendices**: logic model, go/no-go document, DPIA summary, accessibility statement, data dictionary, instruments.

Organising findings **by pilot question**, not by data source, keeps the report focused on what the pilot set out to learn. It also makes gaps obvious: a question with no answer is visible, not buried.

## One evidence base, three audiences

| Audience | Their question | Format | What to lead with |
|---|---|---|---|
| Teachers | "What does this mean for my lessons?" | One page or a short slide set, shared in a meeting | What worked in classrooms, what changes next, what is asked of them, thanks |
| School leaders | "Should we continue, at what cost and risk?" | Two-page decision brief | The decision, costs including staff time, risks, what they need to approve |
| Funders | "Was the money well spent and is the evidence credible?" | Full report with methods and appendices | Evidence quality, limitations, value for money, the next evaluation stage |

The message must stay consistent across versions. A teacher one-pager that says "pupils loved it" while the full report says "usage halved by week 8" is not adaptation; it is spin.

:::example A leadership brief summary
**Decision: iterate.** The pilot ran in 8 Year 7 classes across 3 schools for 9 weeks. Teachers ran the five-minute check in 74% of planned lessons (target 80%), mainly because two classes lost device access. 6 of 8 teachers gave specific examples of reteaching a misconception the summary revealed. End-of-pilot quiz results were higher in pilot classes than comparison classes, but the study was too small to estimate the tool's effect.

**Next:** a second 8-week pilot in spring testing a paper fallback for classes without reliable devices. **Cost:** about 72 (in local currency) per pupil per year over three years, of which most is teacher time. **Approval needed:** continued data processing under the updated DPIA.
:::

## Honest charts and numbers

- **Bar charts start at zero.** A truncated axis turns a 2-mark difference into a visual chasm.
- **Show uncertainty.** Plot intervals for effect sizes and means.
- **Show every class,** not only the best ones, and label comparison groups clearly.
- **Show trends over time** for usage, so novelty effects are visible.
- **Give raw numbers with percentages:** "6 of 8 teachers" is more honest than "75% of teachers" for a small sample.
- **Make charts accessible:** text alternatives, labels rather than colour alone, and the underlying table.

:::warning Common mistake
Leading with the most flattering statistic. "Pupils answered over 4,000 questions!" is an output, chosen because it is big. Lead with the decision and the evidence for the pilot questions. Usage counts belong in the section on what happened, with context.
:::

## Real-world application

Evidence-focused funders and repositories of education research generally expect reports to describe the intervention, implementation, methods and limitations in enough detail for others to judge and, ideally, repeat the work. A pilot report written to that standard, even for a small internal project, can be shared with other schools considering similar tools and becomes the starting point for any later, larger evaluation.`,
          keyTerms: [
            {
              term: "Decision brief",
              definition: "A short document for leaders that leads with the decision, costs, risks and approvals needed.",
            },
            {
              term: "Spin",
              definition: "Presenting results more favourably than the evidence supports, through emphasis, omission or wording.",
            },
            {
              term: "Data dictionary",
              definition: "An appendix defining every field and measure in the pilot data, with sources and units.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Write the leadership brief",
            prompt: `Your pilot is finished. Using the synthesis below, write a leadership brief of about 120 words for the head teacher, who must decide whether to continue. Before you write, note in one line each how the teachers' one-page summary and the funder's report would lead differently.

| Item | Result |
|---|---|
| Scope | 8 Year 7 classes in 3 schools, 9 weeks |
| Rule-based decision | Iterate: all gates passed; 2 of 3 success criteria met, 1 near |
| Check use in planned lessons | 74% (target 80%); two classes lost device access for three weeks |
| Teachers giving a specific reteaching example | 6 of 8 (target 5 of 8) |
| Pupils starting the check without help | 89% (target 85%) |
| End-quiz comparison (exploratory) | Pilot classes higher; interval includes zero |
| Cost per pupil per year, over 3 years | About 72 in local currency, mostly teacher time |
| Approval needed | Continued data processing under the updated DPIA |
| Proposed next step | An 8-week spring pilot testing a paper fallback for classes without reliable devices |`,
            guidance: `A strong brief:

- **leads with the decision** (iterate) and the rule that produced it
- gives the two or three findings that drove it, with **raw numbers** such as "6 of 8 teachers"
- describes the quiz result as **inconclusive**, not as evidence that the tool works
- states the **cost including teacher time** and the **approval needed**
- says **what happens next**
- leaves methods detail, transcripts and codebooks to the full report

For the other audiences: the teachers' summary leads with what worked in their lessons, what changes next and what is asked of them; the funder's report leads with evidence quality, methods, limitations and value for money. The message stays the same in all three.`,
            keyPoints: [
              "Leads with the decision and the rule behind it",
              "Uses raw numbers for the findings that drove the decision",
              "Describes the quiz comparison as inconclusive",
              "States cost including teacher time and the approval needed",
              "States the next step and keeps methods detail out",
            ],
            modelAnswer: `**Decision: iterate.** Over 9 weeks in 8 Year 7 classes, the pilot passed every gate and met two of three success criteria. 6 of 8 teachers gave specific examples of reteaching a misconception the summary revealed, and 89% of pupils started the check without help. Use reached 74% of planned lessons against a target of 80%, mainly because two classes lost device access for three weeks. End-of-pilot quiz scores were higher in pilot classes, but the result is inconclusive and does not show the tool's effect. **Next:** an 8-week spring pilot testing a paper fallback for classes without reliable devices. **Cost:** about 72 per pupil per year over three years, mostly teacher time. **Approval needed:** continued data processing under the updated DPIA.

*Teachers' summary* would lead with what worked in lessons and what changes next; the *funder's report* with evidence quality, limitations and value for money.`,
          },
          check: [
            {
              type: "single",
              prompt: "Why organise findings by pilot question rather than by data source?",
              options: [
                "It makes the report shorter, because each data source would otherwise need its own chapter",
                "Funders expect findings by question and usually turn down reports organised by source",
                "It avoids having to describe the data sources in the methods",
                "It ties findings to what the pilot set out to learn and shows unanswered questions",
              ],
              answer: 3,
              feedback: [
                "Length is not the main reason.",
                "Funders have no such rule; the structure serves the reader.",
                "Sources are still described openly in the methods, whichever structure you use.",
                "Correct: each question gets an answer with its evidence and strength.",
              ],
              explain: "Structuring by question links every finding to the pilot's purpose and exposes gaps.",
            },
            {
              type: "single",
              prompt: "For a pilot with 8 teachers, which phrasing is most honest?",
              options: [
                "6 of 8 teachers gave an example of reteaching from the summary",
                "75% of teachers transformed their practice after using the summary",
                "Most teachers loved the tool and said they would recommend it to others",
                "Teachers overwhelmingly reported success when reteaching with the summary",
              ],
              answer: 0,
              feedback: [
                "Correct: raw numbers and a specific, observable claim.",
                "A percentage of 8 overstates precision, and \"transformed\" overclaims.",
                "Vague and emotional rather than evidential.",
                "Overstated and unspecific.",
              ],
              explain: "With small samples, give raw counts and describe exactly what was observed.",
            },
          ],
          takeaways: [
            "The core report traces every finding back to a pilot question and includes what actually happened.",
            "Adapt format and emphasis for teachers, leaders and funders, but keep one consistent message.",
            "Charts start at zero, show uncertainty, show every class and show trends over time.",
            "Lead with the decision and evidence, not the most flattering statistic.",
          ],
        },
        {
          id: "limitations-and-ethical-sharing",
          title: "Honest limitations and sharing results ethically",
          objectives: [
            "Write a limitations section that states each limitation and its consequence for interpretation",
            "Match the strength of a claim to the study design and its uncertainty in JavaScript",
            "Share results with participants and the public without identifying people or schools",
          ],
          body: `Every pilot has limitations. Readers trust a report more when it names them clearly, and they are right to: a report that claims no weaknesses is either naive or hiding something. The aim is not to apologise for the pilot but to tell readers exactly how far they can rely on each finding.

## Writing limitations that help readers

A useful limitation has two parts: **what** the limitation is, and **so what**, its consequence for interpreting the results. Cover the main categories:

| Category | Example limitation | Consequence |
|---|---|---|
| Design | Comparison classes were not randomly assigned | Differences in outcomes may reflect differences between teachers or classes, not the tool |
| Sample | 8 classes in 3 schools, all volunteers | Results may not transfer to less confident schools; effect estimates are very uncertain |
| Measures | End quiz written by the pilot team, aligned with the tool's items | Outcome differences may overstate effects on broader fractions understanding |
| Implementation | Two classes had low dosage after losing device access | Outcomes for those classes say little about the intended intervention |
| Duration | 9 weeks | Novelty may inflate engagement; long-term retention not measured |
| Researcher involvement | The team that built the tool ran the evaluation | Risk of bias in interpretation, mitigated by pre-registered criteria and an independent decision owner |

Avoid the vague catch-all ("more research is needed"). Say what research, answering which question.

## Reporting null and negative results

If the pilot found no difference, or found a problem, report it with the same care as a positive result. Null and negative results stop other schools from wasting time on the same idea and help the field build an accurate picture. An inconclusive interval is not "no effect"; describe it as what it is: the pilot could not tell.

## Matching claims to evidence

The strength of the words you use should follow from two things: the **design** and the **uncertainty**.

:::example Choosing the strength of a claim
- A randomised design with an interval for the effect that excludes zero can support **causal** language, cautiously: "The tool improved quiz scores in this trial."
- A non-randomised comparison with an interval excluding zero supports **associational** language: "Pilot classes scored higher than comparison classes."
- A pre/post change without a comparison supports **descriptive** language only: "Scores rose over the pilot period."
- Any design with a wide interval that includes zero is **inconclusive**: "The pilot could not tell whether the tool affected quiz scores."
:::

The inconclusive rule is about **wide** intervals, which is what pilot-sized samples almost always produce. A narrow interval around zero is different. If a well-powered study gives an interval that sits close to zero and excludes every effect you would care about (your smallest important effect, decided in advance), you can report that the tool made no meaningful difference. A small pilot will rarely be precise enough for that, so in a pilot report "could not tell" is usually the honest wording.

Encoding this rule, as you will in the exercise, is a useful check on draft reports: every quantitative claim can be tagged with the strength it is allowed to carry.

## Sharing results ethically

- **Participants first.** Teachers, pupils and families should hear the results before the public or a conference audience does, in a form they can understand.
- **Protect identities.** Do not name schools, teachers or pupils without explicit consent. Watch for indirect identification: "the only all-girls school in the trust" names a school without naming it. Suppress small numbers in tables.
- **Quotes with care.** Remove identifying details; never use a pupil's words in a way that could embarrass them; check teacher quotes with the teacher if they could be recognised.
- **Data sharing.** Share aggregated results or synthetic datasets that mimic the structure of the real data. Do not publish pupil-level records, even pseudonymised ones, unless that was agreed in consent and the DPIA, which is rarely appropriate for a school pilot.
- **Declare interests.** If the team or its organisation benefits commercially from the tool, say so.
- **No marketing without consent.** A school that took part in a pilot did not agree to appear in sales material.

:::warning Common mistake
Publishing a case study that names the school and quotes a teacher's praise, months after a pilot whose consent covered only internal evaluation. Even if everyone was happy at the time, it breaks the agreement under which they took part. Ask again, in writing, for any new use.
:::`,
          keyTerms: [
            {
              term: "Limitation",
              definition: "A weakness in design, sample, measures or implementation, stated with its consequence for interpreting results.",
            },
            {
              term: "Null result",
              definition: "A finding of no detectable difference, which should be reported with the same care as a positive one.",
            },
            {
              term: "Indirect identification",
              definition: "Revealing who someone is through a combination of details rather than their name.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Match claim strength to evidence",
            prompt: `Write \`claimStrength(finding)\`. A finding has \`design\` (\`"randomised"\`, \`"comparison"\` or \`"pre-post"\`) and an interval \`ciLow\` to \`ciHigh\` for the difference or effect.

Return:
- \`"inconclusive"\` if the interval includes zero (\`ciLow <= 0 && ciHigh >= 0\`), whatever the design (this function assumes pilot-sized, wide intervals; the lesson explains the narrow-interval exception)
- otherwise \`"causal"\` for randomised, \`"associational"\` for comparison, and \`"descriptive"\` for pre-post or any other design.`,
            starter: `function claimStrength(finding) {
  return "causal";
}`,
            solution: `function claimStrength(finding) {
  if (finding.ciLow <= 0 && finding.ciHigh >= 0) return "inconclusive";
  if (finding.design === "randomised") return "causal";
  if (finding.design === "comparison") return "associational";
  return "descriptive";
}`,
            tests: [
              {
                name: "a non-randomised comparison excluding zero is associational",
                check: "claimStrength({ design: 'comparison', ciLow: 0.1, ciHigh: 1.2 }) === 'associational'",
              },
              {
                name: "an interval including zero is inconclusive, even when randomised",
                check: "claimStrength({ design: 'randomised', ciLow: -0.3, ciHigh: 1.1 }) === 'inconclusive'",
              },
              {
                name: "pre-post changes are descriptive only",
                check: "claimStrength({ design: 'pre-post', ciLow: 2.0, ciHigh: 4.5 }) === 'descriptive'",
              },
              {
                name: "a randomised effect below zero is still causal (a harmful effect)",
                check: "claimStrength({ design: 'randomised', ciLow: -0.9, ciHigh: -0.2 }) === 'causal'",
              },
              {
                name: "unknown designs default to descriptive",
                check: "claimStrength({ design: 'case study', ciLow: 1, ciHigh: 2 }) === 'descriptive'",
              },
            ],
            hints: [
              "Check the interval first: it overrides the design.",
              "Then branch on the design, with descriptive as the default.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which limitation statement is most useful to readers?",
              options: [
                "This study has some limitations",
                "The end quiz was written by the pilot team and aligned with the tool's items, so differences may overstate effects on broader fractions understanding",
                "The sample was small",
                "More research is needed",
              ],
              answer: 1,
              feedback: [
                "Vague; readers cannot act on it.",
                "Correct: it names the limitation and its consequence for interpretation.",
                "True but missing the consequence.",
                "A catch-all that says nothing specific.",
              ],
              explain: "Good limitations say what the weakness is and how it should change the reader's interpretation.",
            },
            {
              type: "scenario",
              scenario: "A marketing colleague wants to publish a case study naming one pilot school and quoting a teacher. The pilot consent covered internal evaluation only.",
              prompt: "What should happen?",
              options: [
                "Publish once the pilot's data retention period has ended, as the evaluation data is then closed",
                "Publish without the school's name but with the quote and the trust's name, which is less identifying",
                "Ask the school and teacher for new written consent for this use, and accept a refusal",
                "Publish, because the teacher's comments were positive and the consent covered evaluation",
              ],
              answer: 2,
              feedback: [
                "Retention periods do not create consent for new uses.",
                "The trust name plus a quote may still identify the school and teacher.",
                "Correct: a new use needs new consent.",
                "Positive feedback is not consent to publicity, and consent to evaluation does not cover promotion.",
              ],
              explain: "Participants agreed to a specific use. Any new use, especially promotional, needs fresh, explicit consent.",
            },
          ],
          takeaways: [
            "State each limitation and its consequence for interpretation.",
            "Report null and negative results with the same care as positive ones.",
            "Let design and uncertainty set the strength of every claim.",
            "Share with participants first, protect identities, share only aggregated or synthetic data and seek new consent for new uses.",
          ],
        },
        {
          id: "course-summary-and-revision",
          title: "Course summary and revision",
          objectives: [
            "Summarise how each stage of a pilot builds on the previous one",
            "Check your readiness for the capstone using the revision checklist",
          ],
          body: `This course followed one pilot from a classroom problem to an honest decision. Each stage produced an artefact that the next stage depended on. Use this recap to revise, then test yourself with the prompts at the end.

## Module recap

**1. Discovery.** Start from a problem, not a product. Interview teachers and learners about past behaviour, observe lessons with consent and minimal de-identified notes, and write job stories. Triangulate themes by counting distinct sources and source types, and write a problem statement with who, when, cost, evidence and unknowns.

**2. Pilot design.** A pilot is time-boxed and question-driven. Draw an MVP cut line that keeps only what pilot questions, safety and basic operation need. Build a logic model with explicit assumptions and indicators that have a source, direction and threshold. Score a risk register (likelihood x impact, owner, trigger) and write go/no-go criteria with gates before any data exists.

**3. Responsible foundations.** The school is usually the controller. Keep a data inventory, minimise and pseudonymise, and complete a mini-DPIA. Target WCAG 2.2 AA from day one with testable acceptance criteria. Design out safeguarding risks, separate the lawful basis from research consent and assent, seek ethics advice and start procurement early.

**4. Architecture and build.** Choose the simplest architecture that meets the pilot's needs; record decisions in ADRs. Use event ids, an outbox and idempotent storage. Write an event-logging plan where every event serves a named indicator, pilot question or tool function, enforced with an allow-list. Use class-level, deterministic feature flags with a kill switch. Keep the core feature in pure, well-tested functions.

**5. Quality and testing.** Test where errors would harm learners or evidence. Pair automated accessibility checks with manual testing. Rehearse in a real classroom, rate findings by severity and launch only through the readiness gate. Validate the pipeline with seeded synthetic data and plan failure modes.

**6. Running the pilot.** Choose varied sites to avoid selection bias and fit the timeline to school terms, with a baseline. Onboard teachers with respect for their workload, route support by urgency and record it as part of the intervention. Monitor at class level with small-cell suppression and handle incidents by containing, assessing, notifying, recovering and learning.

**7. Evaluation.** Use an evaluation matrix and mixed methods. Report fidelity before outcomes. Understand the limits of pre/post designs, use difference-in-differences with care and respect the design effect. Compute Cohen's d and Hedges' g with intervals, code qualitative data with a codebook and kappa, and guard against novelty effects and overclaiming.

**8. Decisions and iteration.** Synthesise evidence criterion by criterion, apply the pre-registered rules and record any departure openly. Iterate on weak links only, calculate total cost of ownership including teacher time, name an owner and exit cleanly with data returned or deleted.

**9. Reporting and communication.** Structure the report by pilot question, adapt it for teachers, leaders and funders without changing the message, state limitations with their consequences, match claims to design and share results ethically.

## Revision checklist

- I can turn a solution idea into a testable problem statement with evidence.
- I can draw a logic model and write indicators with thresholds and amber margins.
- I can score risks and write gates and decision rules before data collection.
- I can complete a data inventory and mini-DPIA, and list WCAG 2.2 AA acceptance criteria.
- I can design an event-logging plan and validate events against it.
- I can implement class-level feature flags, an outbox and a tested core feature.
- I can run a readiness gate and data-quality checks.
- I can calculate dosage, difference-in-differences, design effect, Cohen's d, Hedges' g and kappa.
- I can apply go/no-go rules, cost a tool per learner per year and plan an exit.
- I can write limitations with consequences and choose claim strength from design and uncertainty.

## Self-test prompts

1. Why is "teachers lack an adaptive app" a poor problem statement?
2. What is the difference between an output and an outcome? Give one of each for a pilot you know.
3. Why should a go/no-go decision owner usually be independent of the build team?
4. What does Article 35(7) require a DPIA to contain?
5. Why bucket feature flags by class rather than by learner, and what does that cost statistically?
6. Why might 20% unclosed sessions be evidence rather than noise?
7. Eight classes of 25 with an ICC of 0.15: what is the design effect and the effective sample size?
8. Why is a pre/post effect size not the tool's effect?
9. What makes "iterate" different from "extend"?
10. When can you use the word "caused" in a pilot report?

## Where to go next

- [Adaptive Learning Prototype Design](#/course/adaptive-learning-prototype-design): design the adaptive logic your next pilot might test.
- [Privacy-Aware Learning Analytics](#/course/privacy-aware-learning-analytics): go deeper into de-identification, aggregation and analytics governance.
- [Learning Content Interoperability](#/course/learning-content-interoperability): prepare for LTI integration if your pilot scales.
- [Gradebook Workflow Design](#/course/gradebook-workflow-design): if your tool needs to return results to teachers' gradebooks.
- [Technical Documentation](#/course/technical-documentation): write the guides, READMEs and decision records a sustainable tool needs.
- [Cybersecurity Fundamentals](#/course/cybersecurity-fundamentals): strengthen the security side of running a service for schools.`,
          keyTerms: [
            {
              term: "Pilot artefact",
              definition: "A document or component produced at one stage of the pilot that later stages depend on, such as the logic model or logging plan.",
            },
            {
              term: "Revision checklist",
              definition: "A list of capabilities to confirm before attempting the capstone.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Plan your capstone pilot",
            prompt: "Describe the educational tool pilot you will design for the capstone. State the problem you will address and how you will find evidence for it, your two or three pilot questions, the riskiest assumption in your logic model, whether you will run it with real participants (with which approvals) or as a rigorous simulation with synthetic data, and the gates in your go/no-go criteria.",
            guidance: `A strong answer:

- states a **problem**, not a product, with a realistic plan to gather evidence (interviews, observation or, in a simulation, clearly labelled synthetic personas and data)
- gives **pilot questions** a small pilot can answer: feasibility, acceptability, usability, fidelity or early promise
- names the **riskiest assumption** between an output and an outcome and how it will be measured
- is explicit about **ethics**: approvals, consent and assent if real participants are involved, or why a simulation is the responsible choice
- lists **gates** (safeguarding, data protection, accessibility) and at least two success criteria with thresholds set now, before any data exists`,
          },
          check: [
            {
              type: "order",
              prompt: "Put the pilot artefacts in the order they are usually produced.",
              items: [
                "Problem statement with evidence",
                "Logic model and indicators",
                "Go/no-go criteria and risk register",
                "Mini-DPIA and accessibility requirements",
                "Tested prototype and event-logging plan",
                "Evaluation analysis",
                "Pilot report with a decision",
              ],
              explain: "Each artefact depends on the previous ones: the problem shapes the logic model, which defines the criteria; responsible foundations come before building; evaluation follows the run; the report records the decision.",
            },
          ],
          takeaways: [
            "A pilot is a chain of artefacts, from problem statement to decision, each depending on the last.",
            "Pre-registered criteria, minimal data and honest reporting run through every stage.",
            "Use the revision checklist and self-test prompts before starting the capstone.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Which statement belongs in the leadership brief rather than only in the funder report?",
            options: [
              "The interview transcripts",
              "The full codebook used for the qualitative analysis, so leaders can check the themes",
              "The formula for the design effect, so leaders can see how precise the estimates are",
              "The decision, the cost per pupil including teacher time, and approvals needed",
            ],
            answer: 3,
            feedback: [
              "Transcripts are not shared and would risk identification.",
              "Codebooks belong in appendices of the full report.",
              "Methods detail belongs in the full report.",
              "Correct: leaders need the decision, cost, risks and approvals.",
            ],
            explain: "Leadership briefs lead with what leaders must decide and what it will cost.",
          },
          {
            type: "multi",
            prompt: "Which practices make charts in a pilot report honest? Select all that apply.",
            options: [
              "Starting bar chart axes at zero",
              "Showing usage by week rather than only an average",
              "Showing intervals around estimates",
              "Showing only the three best classes",
              "Using 3D bars so that differences are easier to see",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes: truncated axes exaggerate differences.",
              "Yes: trends reveal novelty effects.",
              "Yes: uncertainty is part of the result.",
              "No: cherry-picking classes misleads.",
              "No: 3D effects distort how bar heights are perceived and add no information.",
            ],
            explain: "Honest charts avoid visual exaggeration, show uncertainty and include all the relevant data.",
          },
          {
            type: "scenario",
            scenario: "A non-randomised pilot with comparison classes finds an end-quiz difference with an interval from -0.2 to 0.9.",
            prompt: "Which sentence fits the evidence?",
            options: [
              "The pilot could not tell whether the tool affected quiz scores",
              "The tool had no effect on quiz scores",
              "The tool improved quiz scores",
              "Pilot classes scored higher than comparison classes, showing the tool works",
            ],
            answer: 0,
            feedback: [
              "Correct: a wide interval that includes zero is inconclusive.",
              "Inconclusive is not the same as no effect.",
              "Causal language is not supported.",
              "This overclaims: the interval includes zero and the design is not randomised.",
            ],
            explain: "When a wide interval like this one includes zero, the honest description is inconclusive, whatever the design.",
          },
          {
            type: "fill",
            prompt: "Revealing who someone is through a combination of details, without naming them, is called ____ identification.",
            accept: ["indirect", "jigsaw"],
            explain: "Indirect identification happens when details such as \"the only all-girls school in the trust\" point to a specific person or school.",
          },
          {
            type: "single",
            prompt: "What should participants receive before results are presented at a public conference?",
            options: [
              "The raw pupil-level dataset",
              "A clear account of the results in a form they can understand",
              "A promise of the full report once the conference is over",
              "A copy of the slides the team will present",
            ],
            answer: 1,
            feedback: [
              "Pupil-level data should not be distributed.",
              "Correct: participants should hear results first.",
              "Participants gave their time and data, so they should hear the results before the conference, not after it.",
              "Conference slides are written for researchers; participants need an account in a form they can understand.",
            ],
            explain: "Ethical sharing puts participants first and uses formats they can understand.",
          },
          {
            type: "short",
            prompt: "Write one limitation for a pilot in which the team that built the tool also ran the evaluation, including its consequence and one mitigation.",
            modelAnswer: "The evaluation was carried out by the team that built the tool, so interpretation may be biased towards positive findings, and teachers may have been more positive in interviews with the people who made it. This was partly mitigated by pre-registered go/no-go criteria, an independent decision owner and anonymous surveys.",
            keyPoints: [
              "Names the conflict of interest",
              "States the consequence: possible bias in interpretation or responses",
              "Gives a mitigation such as pre-registration, an independent owner or anonymous surveys",
            ],
          },
        ],
      },
    },
  ],
  project: {
    title: "Educational tool pilot: from problem to decision",
    brief: `Design, build, test and evaluate a small educational tool pilot, and finish with a pilot report and a go/no-go recommendation. This is the capstone of the Educational Technology track, and it uses everything you have learned in it.

**Choose your route.**

- **Real pilot:** only if you have ethical access to learners: the agreement of a school or other education provider, its approvals (data protection, safeguarding, IT) and, where your work counts as research, ethics review. Keep it small, for example one to three classes over a few weeks.
- **Rigorous simulation:** if you do not have that access, which is the responsible default. Recruit adult volunteers (colleagues, classmates) to role-play teachers and learners for discovery and usability sessions, and generate **synthetic learner data** with a seeded generator for the pilot run. Make the simulation honest: model realistic problems such as missed lessons, device failures, dropping usage and unclosed sessions, and label every dataset and quote as synthetic.

**If you choose the simulation route,** remember that you write the generator, so the simulated outcomes can only show the assumptions you built into it. Commit the data generator and its parameters, including any effect you build in, in the same tagged commit as the go/no-go document, before you generate the pilot data. State in the report that outcome and effect-size results are a rehearsal of the analysis, not evidence about the tool.

**Pick a narrow problem** such as feedback on a specific skill, retrieval practice for one topic, or a teacher's need to see misconceptions early. The tool should be small: a static web front end, optionally with a small API or local-first storage, that delivers one core feature well.

**Core path and full path.** The full path below, with all eight deliverables, is a substantial project of roughly 50 hours. The core path is what the course's estimate of about 25 hours covers: complete deliverables 1 to 4, 7 and 8, run the evaluation on a seeded synthetic dataset you generate (no multi-week run), and reduce discovery to three interviews or role-played sessions and one observation. Deliverables 5 and 6 and the full discovery sample are then stretch goals. Say in your README which path you took.

**Deliverables** (in one repository or folder, with a README that links them):

1. Problem statement with evidence and job stories
2. Logic model, indicators with thresholds, scored risk register and go/no-go criteria (dated before any pilot data exists)
3. Mini-DPIA with data inventory, and an accessibility statement targeting WCAG 2.2 AA
4. A working, tested prototype with a one-page requirements sheet, an event-logging plan, event validation and at least one feature flag
5. A usability test report with severity-rated findings and fixes
6. The pilot run or simulation, with daily data-quality checks and class-level monitoring
7. An evaluation analysis: fidelity, indicator results, an effect size with an interval (if you have a comparison), coded qualitative data and a novelty check
8. A final pilot report with a leadership brief, limitations, costs and a go/no-go recommendation

Use synthetic identifiers such as \`learner-0042\` everywhere. Never collect real learner data without the approvals listed above, and never use invasive monitoring such as keystroke logging or default webcam recording.`,
    requirements: [
      "The problem statement names who, when, cost and unknowns, and cites at least three distinct sources across at least two source types (real or clearly labelled simulated)",
      "The logic model links inputs, activities, outputs and outcomes with at least two explicit assumptions, and every indicator has a data source, direction and threshold",
      "The go/no-go document is dated before the pilot run and contains at least two gates, at least three success criteria and decision rules for go, iterate and no-go",
      "The risk register scores at least six risks as likelihood x impact, and every risk has an owner, a mitigation and a trigger",
      "The data inventory lists every stored field with category, purpose and retention, and contains no direct identifiers; the mini-DPIA covers the four Article 35(7) elements",
      "The core feature is implemented as pure functions with at least eight automated unit tests that pass, including edge cases",
      "Every logged event is listed in an event-logging plan that names the indicator, pilot question or tool function it serves, and an allow-list validator rejects unplanned fields",
      "Teacher views require sign-in, a class code alone never gives access to results, and the server checks on every request which class the caller may read or write; a local-only prototype documents this design instead",
      "The prototype meets WCAG 2.2 AA for its core tasks as shown by an automated check plus a documented keyboard and screen reader test, and an accessibility statement is published with it",
      "The evaluation reports fidelity by class before outcomes, and any effect size is reported with an interval and claim language matched to the design",
      "The final report applies the pre-registered rules, states the resulting decision, lists limitations with consequences, includes total cost of ownership and describes the exit or next iteration",
      "In the simulation route, the data generator and its parameters (including any built-in effect) are committed with the go/no-go document, and the report labels simulated outcomes and effect sizes as a rehearsal of the analysis, not evidence about the tool",
    ],
    milestones: [
      {
        id: "discovery",
        title: "Discovery and problem statement",
        description: "Run interviews and observations (or role-played equivalents), code notes into themes and write the problem statement.",
        checks: [
          "At least five interviews or simulated sessions and two observations (core path: three and one) are documented with de-identified notes",
          "Themes are triangulated with distinct source counts",
          "The problem statement leaves room for a non-technical solution",
        ],
      },
      {
        id: "pilot-design",
        title: "Pilot design and pre-registration",
        description: "Write pilot questions, the MVP cut line, logic model, indicators, risk register and go/no-go criteria.",
        checks: [
          "The cut line lists features above and below it with reasons",
          "The go/no-go document is dated and stored where it cannot be silently edited, such as a tagged commit",
          "Risk scoring runs in code and flags any risk without an owner",
        ],
      },
      {
        id: "responsible-foundations",
        title: "Responsible foundations",
        description: "Complete the data inventory, mini-DPIA, accessibility requirements, safeguarding and consent plan, and an approvals plan.",
        checks: [
          "The inventory audit reports no unresolved issues",
          "Each user story has WCAG 2.2 acceptance criteria",
          "The consent plan separates the lawful basis from evaluation consent and assent, and includes withdrawal",
        ],
      },
      {
        id: "build",
        title: "Architecture and build",
        description: "Write an ADR, build the core feature with tests, the event-logging plan and validator, and a class-level feature flag with a kill switch.",
        checks: [
          "All unit tests pass from a single command",
          "Sending an event with an unplanned field is rejected",
          "Turning the kill switch off disables the flagged feature for every class",
          "A request for another class's summary is refused by the server, or a local-only prototype documents how a server would refuse it",
        ],
      },
      {
        id: "quality",
        title: "Quality, usability and readiness",
        description: "Run accessibility checks, a usability test with at least three participants and a classroom-style rehearsal, then pass the readiness gate. On the core path, the accessibility checks are required and the usability test and rehearsal are stretch goals.",
        checks: [
          "Full path: usability findings are rated 0 to 4 and all severity 3 and 4 findings are fixed or justified",
          "Seeded synthetic data runs through the whole pipeline and the quality report matches the injected problems",
          "The readiness gate shows no blockers on the launch date",
        ],
      },
      {
        id: "pilot-run",
        title: "Pilot run or simulation",
        description: "Run the pilot or the simulation for the planned number of weeks with monitoring, support logging and incident handling. This milestone is part of the full path; the core path uses a seeded synthetic dataset instead.",
        checks: [
          "Weekly class-level usage reports apply small-cell suppression",
          "Support requests and any incidents are logged without pupil details",
          "The simulation, if used, includes realistic failures and declining usage, and is labelled synthetic throughout",
        ],
      },
      {
        id: "evaluation",
        title: "Evaluation analysis",
        description: "Analyse fidelity, indicators, outcomes, surveys and qualitative data.",
        checks: [
          "A fidelity table by class appears before any outcome analysis",
          "Effect sizes (if any) include Hedges' g and an interval, with the design stated",
          "At least two coders, or two coding passes, are compared with Cohen's kappa and the codebook is revised",
        ],
      },
      {
        id: "decision-and-report",
        title: "Decision and pilot report",
        description: "Apply the go/no-go rules, write the full report and the leadership brief, and plan the exit or next iteration.",
        checks: [
          "The decision matches the pre-registered rules, or the report records an explicit, reasoned departure",
          "The report includes limitations with consequences and total cost of ownership per learner per year",
          "The exit plan states what data is returned, deleted or retained and when",
        ],
      },
    ],
    testCases: [
      {
        name: "Pre-registration holds",
        steps: "Compare the date of the go/no-go document (for example its commit) with the first pilot or simulation data. Then compare its thresholds with those used in the final report.",
        expected: "The document predates all pilot data and the thresholds in the report are identical, or any change is declared and explained.",
      },
      {
        name: "Simulation is pre-committed and labelled",
        steps: "In the simulation route, compare the commit that adds the data generator and its parameters with the commit of the go/no-go document and the first analysis output. Then read the report's description of the outcome results.",
        expected: "The generator and its parameters are committed no later than the go/no-go document and before any analysis, and the report says the simulated outcomes rehearse the analysis rather than provide evidence about the tool.",
      },
      {
        name: "Forbidden field is rejected",
        steps: "Send an event to the validator that includes a field named pupilName in addition to the required fields.",
        expected: "The event is rejected with an error naming the forbidden field, and nothing is stored.",
      },
      {
        name: "Another class's results are refused",
        steps: "Sign in as the teacher of one class and request the summary of a second class. Then request a summary with only a class code and no sign-in. For a local-only prototype, walk through both requests in your documented design.",
        expected: "The server refuses both requests and returns no results. A local-only prototype's design says which check refuses each one.",
      },
      {
        name: "Kill switch works",
        steps: "With the flagged feature on at 100%, turn the kill switch off and load the tool as two different classes.",
        expected: "The feature is disabled for both classes without a new deployment.",
      },
      {
        name: "Keyboard-only core task",
        steps: "Complete the core learner task using only the keyboard, then with a screen reader.",
        expected: "Every step can be completed, focus is always visible and feedback is announced without moving focus.",
      },
      {
        name: "Data-quality report catches injected problems",
        steps: "Run the pipeline on the seeded synthetic dataset that contains known duplicates, unknown learners and unclosed sessions.",
        expected: "The quality report's counts exactly match the number of problems injected.",
      },
      {
        name: "Decision follows the rules",
        steps: "Feed the final gate results and criterion statuses into the decision function and compare its output with the report's decision.",
        expected: "They match, or the report records the rule-based result, the decision taken and the reason for the departure.",
      },
    ],
    rubric: [
      {
        criterion: "Problem discovery and framing",
        levels: {
          excellent: "The problem statement is specific, triangulated across several source types, checked with participants and leaves room for non-technical solutions; unknowns become pilot questions.",
          proficient: "The problem is evidenced from more than one source and states who, when and cost, but triangulation or unknowns are thin.",
          developing: "The problem is assumed or describes a missing product; evidence is anecdotal or from a single source.",
        },
      },
      {
        criterion: "Pilot design and pre-registration",
        levels: {
          excellent: "Logic model assumptions are explicit and measured; indicators have justified thresholds; gates and decision rules are dated before data and applied unchanged.",
          proficient: "Logic model, indicators and go/no-go criteria are complete, with minor gaps in justification or dating.",
          developing: "Indicators lack thresholds, criteria were written after data was seen, or outcomes are missing.",
        },
      },
      {
        criterion: "Privacy, safeguarding and ethics",
        levels: {
          excellent: "Data inventory is minimal and fully justified; mini-DPIA addresses real risks to learners with concrete mitigations; consent, assent, withdrawal and safeguarding routes are clear; synthetic data is used and labelled wherever real access is not approved.",
          proficient: "DPIA and inventory are complete; consent and safeguarding are addressed, with some generic mitigations.",
          developing: "Unnecessary personal data is collected, approvals are missing, or monitoring is invasive.",
        },
      },
      {
        criterion: "Accessibility",
        levels: {
          excellent: "WCAG 2.2 AA acceptance criteria per story; automated and manual testing documented, including assistive technology; an accurate accessibility statement lists known limitations.",
          proficient: "Core tasks pass automated checks and keyboard testing; statement published, with gaps in screen reader testing.",
          developing: "Accessibility is untested or deferred; core tasks fail keyboard or screen reader use.",
        },
      },
      {
        criterion: "Engineering quality",
        levels: {
          excellent: "Lean architecture with ADRs; core logic in pure functions with thorough edge-case tests; event plan enforced by an allow-list; idempotent sync; access to results checked on the server for each class, or that design fully documented for a local-only prototype; class-level flags with a kill switch.",
          proficient: "Working prototype with passing unit tests, an event plan, a flag and access checks for results (or their documented design); some edge cases or decisions are undocumented.",
          developing: "Prototype is fragile or untested; logging is unplanned or collects unnecessary data; or a class code alone opens results.",
        },
      },
      {
        criterion: "Quality assurance and pilot operations",
        levels: {
          excellent: "Usability findings are severity-rated and fixed; readiness gate is applied; pipeline validated with seeded synthetic data; monitoring uses suppression; support and incidents are logged and handled. Core path: judge only the accessibility checks, the readiness gate and pipeline validation with seeded synthetic data.",
          proficient: "Usability testing and a readiness check are done; monitoring and support exist but are partly informal. Core path: the accessibility checks and readiness gate are done, but the synthetic data validation is partial.",
          developing: "No usability testing or readiness gate; data quality is unchecked; support is ad hoc. Core path: no accessibility check or readiness gate, or data quality is unchecked.",
        },
      },
      {
        criterion: "Evaluation rigour",
        levels: {
          excellent: "Mixed methods mapped in an evaluation matrix; fidelity reported first; effect sizes with intervals and clustering acknowledged; qualitative coding with a codebook and agreement check; novelty and other biases examined.",
          proficient: "Usage, outcomes and qualitative data are analysed; effect sizes or comparisons are reported with some acknowledgement of uncertainty.",
          developing: "Analysis is limited to usage counts or uncontrolled pre/post changes presented as effects.",
        },
      },
      {
        criterion: "Decision, sustainability and reporting",
        levels: {
          excellent: "Decision follows the pre-registered rules transparently; limitations have consequences; claims match design; TCO includes staff time; audience versions are consistent; exit or iteration plan is concrete.",
          proficient: "Report is complete with a clear recommendation and limitations; costs or audience adaptation are partial.",
          developing: "Recommendation is not linked to criteria, limitations are vague, or claims overstate the evidence.",
        },
      },
    ],
    estimatedMinutes: 1500,
    stretch: [
      "Add an LTI 1.3 launch to the prototype and pilot it as a second iteration, comparing setup time with class codes",
      "Run a second iteration that changes only the weakest logic-model link and compare the two rounds",
      "Simulate a cluster-randomised design with synthetic data and show how the design effect changes the detectable effect size",
      "Publish an aggregated, synthetic version of your dataset with a data dictionary so others can reproduce your analysis",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario: "A founder asks you to \"pilot our AI essay-feedback tool in three schools to prove it raises grades\".",
        prompt: "Which response reflects the course?",
        options: [
          "Agree, and choose the three schools most excited about AI, so that the tool is well used",
          "Decline, because AI tools are too risky to pilot with pupils",
          "Confirm the problem first, and test feasibility and early promise, not proof of impact",
          "Agree, and measure grades before and after in the three schools to show the effect",
        ],
        answer: 2,
        feedback: [
          "Choosing only enthusiasts introduces selection bias.",
          "AI tools can be piloted responsibly; the issue is framing and evidence.",
          "Correct: problem first, realistic pilot questions and honesty about what a pilot can show.",
          "An uncontrolled pre/post change cannot prove the tool raised grades.",
        ],
        explain: "Pilots answer feasibility and early-promise questions about an evidenced problem; proving impact needs larger, controlled designs.",
      },
      {
        type: "multi",
        prompt: "Which statements about triangulating discovery themes are correct? Select all that apply.",
        options: [
          "Support from more than one type of evidence strengthens a theme",
          "A theme mentioned many times by one teacher is strongly supported",
          "Count mentions across all interviews, since frequency shows importance",
          "Themes should be checked with participants before designing the pilot",
        ],
        answers: [0, 3],
        feedback: [
          "Yes: for example interviews plus observation.",
          "No: that is one source, however often it is mentioned.",
          "No: count distinct sources, not mentions; repeated mentions from one source are not independent.",
          "Yes: member checking catches misreadings.",
        ],
        explain: "Triangulation looks for independent support across sources and types, and member checking confirms the reading.",
      },
      {
        type: "single",
        prompt: "In a logic model, which is an outcome?",
        options: [
          "Number of practice checks completed by pupils each week",
          "Hours of teacher training delivered before the pilot",
          "Number of summary page views",
          "Teachers reteach common misconceptions sooner",
        ],
        answer: 3,
        feedback: [
          "An output: a countable product of the activities.",
          "An input or activity.",
          "An output measuring usage.",
          "Correct: a change in practice caused by the outputs.",
        ],
        explain: "Outcomes are changes the outputs are meant to cause; outputs count what was done.",
      },
      {
        type: "code",
        prompt: "Complete the risk score.",
        language: "javascript",
        code: "const score = risk.likelihood ____ risk.impact;",
        accept: ["*"],
        explain: "Risk score is likelihood multiplied by impact.",
      },
      {
        type: "scenario",
        scenario: "A data inventory includes pupils' home postcodes \"to analyse disadvantage later\". No pilot question uses them.",
        prompt: "What should happen?",
        options: [
          "Remove the field; no pilot question needs it",
          "Keep it for five years in case it becomes useful",
          "Keep it but hash each postcode before storing it",
          "Keep it but store it encrypted with restricted access",
        ],
        answer: 0,
        feedback: [
          "Correct: it fails data minimisation; no current purpose means no collection.",
          "Long retention makes the problem worse.",
          "Hashed postcodes can often be re-identified and still lack a purpose.",
          "Encryption does not justify collecting unnecessary data.",
        ],
        explain: "Under data protection by design, collect only what serves a stated purpose.",
      },
      {
        type: "fill",
        prompt: "WCAG 2.2 success criterion 2.5.7 requires an alternative to ____ movements, such as single taps.",
        accept: ["dragging", "drag"],
        explain: "2.5.7 Dragging Movements (AA) requires that dragging tasks can also be done with single pointer actions.",
      },
      {
        type: "single",
        prompt: "Why does every event in the logging plan name the indicator it serves?",
        options: [
          "So that events can be sorted by indicator in the database",
          "So each measure has a documented source and events with no purpose can be removed",
          "Because the DPIA requires a field naming the indicator in each event",
          "So the evaluation can compare usage between teachers and flag those who fall behind",
        ],
        answer: 1,
        feedback: [
          "Sorting is not the point; the link exists for evaluation and minimisation.",
          "Correct: traceability supports both evaluation and minimisation.",
          "The DPIA records purposes, but no rule requires such a field; the link lives in the logging plan.",
          "Ranking teachers is exactly the misuse to avoid.",
        ],
        explain: "Indicator-to-event traceability serves evaluation and privacy at once.",
      },
      {
        type: "debug",
        prompt: "This readiness gate should block launch if any must item is open, but it launches anyway. Click the faulty line.",
        language: "javascript",
        code: `function readinessGate(items) {
  const blockers = items.filter((i) => i.level === "must" && !i.done).map((i) => i.id);
  const warnings = items.filter((i) => i.level === "should" && !i.done).map((i) => i.id);
  return { ready: warnings.length === 0, blockers, warnings };
}`,
        answerLine: 4,
        fix: "  return { ready: blockers.length === 0, blockers, warnings };",
        explain: "Readiness depends on blockers (open must items), not warnings.",
      },
      {
        type: "single",
        prompt: "A weekly usage report shows class 7G with 2 active learners. With a suppression threshold of 5, what should it show?",
        options: ["2", "The two learner ids, so the teacher can follow up", "\"Fewer than 5\" instead of 2", "0"],
        answer: 2,
        feedback: [
          "Small counts can identify individuals.",
          "Listing ids defeats the purpose of aggregation.",
          "Correct: counts below k are suppressed.",
          "Showing 0 would be false.",
        ],
        explain: "Small-cell suppression hides counts below the threshold to protect individuals.",
      },
      {
        type: "single",
        prompt: "Ten classes of 30 pupils with an intraclass correlation of 0.1 have a design effect of about:",
        options: ["1.1", "0.39", "30", "3.9"],
        answer: 3,
        feedback: [
          "This forgets to multiply by m - 1.",
          "The design effect is never below 1 for positive ICC.",
          "This treats the class as a single pupil.",
          "Correct: 1 + 29 x 0.1 = 3.9.",
        ],
        explain: "Design effect = 1 + (m - 1) x ICC = 1 + 29 x 0.1 = 3.9, so 300 pupils carry about 77 pupils' worth of information.",
      },
      {
        type: "multi",
        prompt: "Which are correct about Cohen's d and Hedges' g? Select all that apply.",
        options: [
          "A pre/post d without a comparison group estimates the tool's effect",
          "In pilot-sized samples, the interval around d is usually wide",
          "d divides the mean difference by a pooled sample standard deviation",
          "g applies a small-sample correction that makes it slightly smaller than d",
        ],
        answers: [1, 2, 3],
        feedback: [
          "No: it mixes the tool with ordinary learning and testing effects.",
          "Yes: small samples give very uncertain estimates.",
          "Yes: weighted by n - 1.",
          "Yes: J = 1 - 3 / (4(n1 + n2) - 9).",
        ],
        explain: "Compute d and g correctly, report intervals, and do not treat pre/post changes as effects.",
      },
      {
        type: "order",
        prompt: "Order the steps for making the go/no-go decision.",
        items: [
          "Check every gate",
          "Rate each success criterion as met, near, not met or no data",
          "Apply the pre-registered decision rules",
          "Discuss anything the rules did not anticipate",
          "Record the decision, reasons and any dissent",
        ],
        explain: "Gates first, then criteria, then the rules; exceptions are discussed openly and everything is recorded.",
      },
      {
        type: "scenario",
        scenario: "The pilot decision is no-go. The tool's hosting is still running and its database still holds pseudonymous records from three schools.",
        prompt: "What should the team do?",
        options: [
          "Carry out the exit plan: tell participants, return or delete data, and close hosting",
          "Keep the database on secure hosting, in case the project restarts with the same schools",
          "Delete the code repository and close pupil sign-in, but leave the database in place",
          "Wait for each school to request deletion, since the schools decide what happens to data",
        ],
        answer: 0,
        feedback: [
          "Correct: every pilot needs a deliberate exit.",
          "Retention \"in case\" breaks the agreed purpose and retention.",
          "The personal data is the main risk; it must be handled.",
          "The team should not wait: unmaintained systems with personal data are a security and legal risk, and the exit plan already says what happens.",
        ],
        explain: "Exit deliberately: inform, return or delete data, close access and confirm.",
      },
      {
        type: "single",
        prompt: "Which report sentence matches a non-randomised comparison whose interval excludes zero?",
        options: [
          "The tool caused higher scores, because the interval for the difference excludes zero",
          "Pilot classes scored higher; the design cannot show the tool caused this",
          "The tool had no effect",
          "The pilot could not tell whether there was any difference between the two groups of classes",
        ],
        answer: 1,
        feedback: [
          "Causal language needs a randomised design.",
          "Correct: associational language with an honest limitation.",
          "The interval excludes zero, so this is not supported.",
          "The difference was detected; its cause is what remains uncertain.",
        ],
        explain: "Match claim strength to design and uncertainty: associational for non-randomised comparisons.",
      },
      {
        type: "short",
        prompt: "Explain how pre-registered go/no-go criteria protect teachers, learners and decision makers in a pilot.",
        modelAnswer: "Writing gates, thresholds and decision rules before data exists means results cannot be reinterpreted to fit what the team hopes. Teachers know their effort feeds a real decision, learners are protected by must-pass gates on safety, privacy and accessibility, and decision makers get a trustworthy, reproducible recommendation, including a genuine possibility of stopping.",
        keyPoints: [
          "Criteria fixed before data prevent moving the goalposts",
          "Gates protect learners' safety, privacy and access",
          "Decision makers get a trustworthy recommendation that can be no-go",
        ],
      },
    ],
  },
};
