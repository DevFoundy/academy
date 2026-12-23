export default {
  id: "curriculum-mapping-studio",
  version: 1,
  status: "published",
  code: "DFA-0768",
  track: "Instructional Design",
  school: "education",
  level: "advanced",
  title: "Curriculum Mapping Studio",
  subtitle: "Map a programme, find its gaps and plan evidence-based change",
  summary:
    "Build a programme curriculum map with I/R/M coding, analyse it for gaps, sequence and assessment problems, and use it with colleagues to review and improve a whole programme.",
  description: `A single course can be well designed and still let its learners down, because learners do not experience courses one at a time. They experience a programme: a sequence of courses over months or years that is supposed to add up to a set of promises. A curriculum map is how a programme team checks whether it does. It records which courses introduce, reinforce and assess each programme outcome, and in what order, so that gaps, repetition and sequencing problems become visible and discussable.

This course takes you through the whole job. You will start with what mapping is for and the levels it works at, then write a compact set of programme outcomes and trace them down to courses and modules. You will build a course-by-outcome matrix with Introduced, Reinforced and Mastered codes, collect data from course leads, and set evidence standards so that a code means the same thing to everyone. You will then analyse the map for gaps, redundancy, overload and sequence errors, treat prerequisites as a dependency graph, and, if you write some JavaScript, automate the checks with optional guided exercises. A module on assessment maps shows where each outcome is actually assessed, how load bunches across a term and how signature and capstone assessments complete the chain of evidence.

The later modules widen the lens. You will map inclusion and accessibility across a programme, run mapping work with course leads, students, employers and quality staff, choose tools and visualisations that make map data readable, and use maps to drive periodic review and curriculum change.

The capstone asks you to produce a full curriculum map for a programme, with an analysis report and recommendations that a programme team could act on.`,
  audience:
    "Instructional designers, programme leaders, curriculum and quality staff, and experienced teachers or trainers who design, review or accredit programmes made up of several courses.",
  updated: "2026-12",
  tags: [
    "instructional design",
    "curriculum mapping",
    "curriculum design",
    "programme outcomes",
    "graduate attributes",
    "irm coding",
    "alignment",
    "assessment mapping",
    "programme review",
    "accreditation",
    "prerequisites",
    "curriculum analysis",
  ],
  skills: [
    "Write compact programme outcomes and trace them through course and module outcomes",
    "Build a course-by-outcome curriculum map with Introduced, Reinforced and Mastered codes",
    "Set decision rules and evidence standards so that colleagues code a map consistently",
    "Analyse a map for gaps, redundancy, overload, sequence errors and prerequisite problems",
    "Map where outcomes are assessed and identify assessment bunching across a term",
    "Audit a programme map for inclusion and accessibility",
    "Facilitate mapping work with course leads, students and other stakeholders",
    "Turn map findings into prioritised, evidence-based curriculum recommendations",
  ],
  objectives: [
    "Select the purpose, level and scope of a curriculum map for a given programme decision",
    "Write a set of six to ten programme outcomes and trace each one to the course and module outcomes that serve it",
    "Build a course-by-outcome map using Introduced, Reinforced and Mastered codes with written decision rules and evidence standards",
    "Analyse a curriculum map to identify gaps, redundancy, overload, sequence errors and prerequisite chain problems",
    "Construct an assessment map that shows where and when each programme outcome is assessed and diagnose assessment bunching",
    "Audit a programme map for inclusion and accessibility and propose changes that remove barriers",
    "Plan mapping activities and visualisations that course leads, students and reviewers can use",
    "Recommend prioritised curriculum changes from a map analysis and justify each one with evidence from the map",
  ],
  prerequisites: {
    courses: ["writing-measurable-learning-outcomes", "aligning-practice-and-assessment"],
    knowledge: [
      "Experience of designing, teaching or reviewing at least one course that sits inside a larger programme",
      "Confident writing measurable learning outcomes and checking that an assessment matches an outcome",
      "Comfortable reading tables and simple spreadsheets",
      "No coding needed: optional JavaScript exercises in modules 4 and 8 include starters, hints and full solutions",
    ],
  },
  resources: [
    { title: "Curriculum mapping (Wikipedia)", url: "https://en.wikipedia.org/wiki/Curriculum_mapping", note: "Overview of curriculum mapping, its purposes and common approaches" },
    { title: "Constructive alignment (Wikipedia)", url: "https://en.wikipedia.org/wiki/Constructive_alignment", note: "Biggs's principle that outcomes, activities and assessment should line up, the basis of every map" },
    { title: "Educational aims and objectives (Wikipedia)", url: "https://en.wikipedia.org/wiki/Educational_aims_and_objectives", note: "How aims, goals and objectives relate at different levels of a curriculum" },
    { title: "Directed acyclic graph (Wikipedia)", url: "https://en.wikipedia.org/wiki/Directed_acyclic_graph", note: "The graph structure behind prerequisite chains, with topological ordering explained" },
    { title: "Educational assessment (Wikipedia)", url: "https://en.wikipedia.org/wiki/Educational_assessment", note: "Background on the purposes and types of assessment that an assessment map records" },
    { title: "Heat map (Wikipedia)", url: "https://en.wikipedia.org/wiki/Heat_map", note: "The visual form many teams use to present curriculum map data" },
    { title: "Universal Design for Learning Guidelines (CAST)", url: "https://udlguidelines.cast.org/", note: "CAST's framework for inclusive design, used when mapping inclusion across a programme" },
    { title: "Program evaluation (Wikipedia)", url: "https://en.wikipedia.org/wiki/Program_evaluation", note: "Wider context for using maps in programme review and improvement" },
  ],
  glossary: [
    { term: "Curriculum map", definition: "A structured record of how the parts of a curriculum relate to its outcomes: which courses teach, practise and assess each outcome, and in what order." },
    { term: "Programme", definition: "A planned set of courses that leads to an award or a recognised completion, such as a degree, diploma, apprenticeship or academy." },
    { term: "Programme outcome", definition: "A statement of what learners will be able to do on completing the whole programme, written so that the performance can be observed and assessed." },
    { term: "Graduate attribute", definition: "A broad quality an institution expects all its graduates to develop, whatever their programme, such as communication or ethical judgement. Programmes interpret attributes through their own outcomes." },
    { term: "Outcome hierarchy", definition: "The nested set of programme, course and module outcomes, in which each lower-level outcome contributes to at least one outcome above it." },
    { term: "External reference point", definition: "A standard from outside the programme that its outcomes must meet or reflect, such as a professional body's competence framework or a national qualifications framework." },
    { term: "Vertical alignment", definition: "Coherence across stages of a programme: each stage builds on what earlier stages actually taught and prepares learners for later stages and the programme outcomes." },
    { term: "Horizontal alignment", definition: "Coherence within one stage of a programme: courses taken at the same time hold consistent expectations and connect with each other, and each course's outcomes, activities and assessment match." },
    { term: "I/R/M coding", definition: "Recording, for each course and outcome, whether the course Introduces, Reinforces or Masters that outcome. A blank cell means the course does not address it." },
    { term: "Decision rule", definition: "A written test that tells a coder which code to give a cell, such as \"Code M only if a summative assessment in the course requires the outcome at programme standard\"." },
    { term: "Evidence standard", definition: "An agreement about which documents or artefacts must support a code, so that a code means the same thing whoever entered it." },
    { term: "Calibration", definition: "A short exercise in which several people code the same sample independently, compare results and refine the decision rules until they agree." },
    { term: "Coverage profile", definition: "For one outcome, the set of stages (Introduced, Reinforced, Mastered) that appear anywhere in the programme." },
    { term: "Curriculum gap", definition: "An outcome that the programme promises but does not teach, practise or assess well enough, for example one that is never coded M." },
    { term: "Redundancy", definition: "Repetition of the same outcome at the same stage in several courses without added depth, which uses time without building capability." },
    { term: "Outcome overload", definition: "A course claiming to address so many programme outcomes that it cannot plausibly develop or assess them all." },
    { term: "Sequence error", definition: "An outcome that a map shows being mastered in an earlier course than the one where it is introduced, or otherwise met in an order that cannot work." },
    { term: "Prerequisite chain", definition: "A series of courses in which each must be completed before the next can be taken, forming a path through the programme." },
    { term: "Directed acyclic graph (DAG)", definition: "A set of nodes joined by one-way arrows with no route that leads back to its start. Prerequisite structures should form one." },
    { term: "Assessment map", definition: "A map that records which assessment tasks give evidence for each outcome, when they fall and how much they count." },
    { term: "Assessment bunching", definition: "Several significant assessment deadlines falling in the same short period, raising learner workload and lowering the quality of evidence." },
    { term: "Signature assessment", definition: "A common, programme-designed task that every learner completes at a set point, scored with a shared rubric, to give evidence for named programme outcomes." },
    { term: "Capstone", definition: "A culminating course or project near the end of a programme in which learners integrate and demonstrate several programme outcomes together." },
    { term: "Universal Design for Learning (UDL)", definition: "CAST's framework for designing learning that offers multiple means of engagement, representation, and action and expression from the start." },
    { term: "Stakeholder", definition: "Anyone who affects or is affected by a programme and its map, such as course leads, students, employers, professional bodies and quality staff." },
    { term: "Heat map", definition: "A grid in which colour or shading shows the value in each cell, often used to show coverage or assessment load across a curriculum map." },
    { term: "Periodic review", definition: "A scheduled, structured evaluation of a whole programme, often every few years, that checks it still meets its outcomes, standards and learners' needs." },
    { term: "Assessment format profile", definition: "A count of a programme's summative tasks by format at each stage, used to see whether the programme relies on one format." },
    { term: "Accommodation", definition: "An individual change to how a learner is taught or assessed that removes a barrier without changing the outcome or the standard; also called a reasonable adjustment." },
    { term: "Flexible assessment", definition: "Options built into an assessment's design for every learner, such as a longer window or a choice of format, while the outcome and criteria stay fixed." },
    { term: "Decision log", definition: "A record of disputed map cells, the agreed codes, the reasons, and an owner and date for anything unresolved." },
    { term: "Student-facing map", definition: "A plain-language version of a curriculum map that shows learners where they meet, practise and are assessed on each outcome." },
    { term: "Single source of truth", definition: "The one authoritative copy of a map, from which every other copy, chart and report is produced." },
    { term: "Outcome coverage chart", definition: "A chart with one bar per outcome, split into the number of courses coding it I, R and M." },
    { term: "Effect evidence", definition: "Evidence that a curriculum change achieved its purpose, judged against a baseline, as distinct from evidence that the change was carried out." },
  ],
  modules: [
    {
      id: "what-mapping-is-for",
      title: "What curriculum mapping is for",
      summary: "See what questions a curriculum map answers, choose the right level to map at, and distinguish horizontal from vertical alignment across a programme.",
      lessons: [
        {
          id: "why-map-a-curriculum",
          title: "Why programmes map their curriculum",
          objectives: [
            "Identify the purpose a curriculum map serves in a described situation",
            "Explain how a programme-wide view reveals problems that no single course lead can see",
            "Choose the primary purpose for a new mapping project and describe how it shapes the map",
          ],
          body: `A programme is more than a list of courses. Learners experience it as a sequence over months or years, and the promises a programme makes, its **programme outcomes**, are only kept if the courses add up to them. A **curriculum map** is a structured record of how the parts of a curriculum relate to those outcomes: which courses teach, practise and assess each outcome, and in what order.

Most maps start as a grid, with courses down the side and outcomes across the top. The grid is a means, not the point. The point is to answer questions that nobody can answer from a course list or from any one course handbook.

## Five purposes of a curriculum map

| Purpose | Question the map answers | Typical user |
|---|---|---|
| Alignment evidence | Does every programme outcome have courses that teach and assess it? | Programme leader, quality office |
| Gap and overlap detection | Which outcomes are missing, thin, or repeated without progression? | Curriculum team |
| Sequencing | Do learners meet each outcome in a workable order, from first contact to mastery? | Course leads, timetablers |
| Accreditation and review | Can we show an external panel how the programme meets its standards? | Review panel, professional body |
| Student-facing transparency | Can learners see why each course exists and how it builds towards the award? | Students, personal tutors |

The purposes overlap, but they pull in different directions. A map for an accreditation panel needs traceable evidence and careful wording. A map for students needs plain language and a picture of the journey. A map for a redesign needs to be quick to change. Decide which purpose comes first before you design the map, because it decides the level of detail, who you involve and how you present the result.

## Where these ideas come from

Curriculum mapping is a well-established practice rather than a single tested method. Ronald Harden's guide for medical educators (AMEE Guide No. 21, 2001) set out the case for maps as a way to make a curriculum transparent to teachers, students, managers and others, showing how outcomes, content, assessment and resources relate. Much of the rest of this course, including the I, R and M codes, the six-to-ten outcome range and the data collection methods, is common practitioner convention. It is useful and widely shared, but it is not the result of controlled studies, so adapt it to your institution.

## Worked example: a college media diploma

:::example Quayhaven College's creative media diploma
Quayhaven College (a fictional further education college) runs a two-year diploma in creative media production. It has twelve units taught by six tutors. Students say in surveys that the second year "repeats the first". The external examiner notes that writing for an audience, one of the diploma's seven outcomes, is assessed in only one unit.

The curriculum manager asks each tutor to list, for their units, which of the seven outcomes they teach and where they assess them. Laid out as one grid, three problems are visible within an hour:

1. Two first-year units and one second-year unit all introduce basic camera operation, at the same level, with near-identical projects. That explains the survey comment.
2. Writing for an audience appears in four units but is assessed only in the final major project. Learners get no assessed feedback on it before the unit that decides their grade.
3. Editing software is taught in unit 9, but unit 4 sets an edited short film as its assessment.

None of this was hidden from individual tutors. Each knew their own units well. What nobody had was the view across units, and that is what the map supplied.
:::

The team fixed the camera overlap in a single meeting, because two tutors could finally see each other's units side by side and agree who would teach what. That is the most useful thing a map does: it puts everyone's knowledge on one page so the team can discuss it and decide.

## Misconception: "A curriculum map is a form you fill in for the review panel"

Many teams first meet mapping when an accreditation or review asks for a mapping table. Someone fills it in alone, the night before the deadline, ticking every box that looks plausible, and nobody opens it again. A map built like that is worse than no map. It claims coverage that does not exist, so it hides exactly the gaps it was meant to reveal, and it teaches staff that mapping is paperwork.

A map is worth building only when the people who teach the programme build it together, argue about what each entry means and act on what it shows. The panel's table then becomes a by-product of work the team needed anyway. Treat the grid as the record of a conversation about the curriculum, not as a substitute for that conversation.

## In practice

Curriculum maps are common in higher education, where programme approval and periodic review usually ask how each outcome is met. Experienced practitioners start small: one programme, its outcomes, its core courses and one question the team genuinely wants answered, such as "Why do students struggle in the final project?". A map that answers one real question earns the time to build a fuller one.`,
          keyTerms: [
            { term: "Curriculum map", definition: "A structured record of which courses teach, practise and assess each outcome, and in what order." },
            { term: "Programme outcome", definition: "What learners will be able to do on completing the whole programme." },
            { term: "Alignment evidence", definition: "A traceable record showing that each outcome is taught and assessed somewhere in the programme." },
          ],
          exercise: {
            type: "classify",
            title: "Which purpose is the map serving?",
            prompt: "Each statement describes why someone wants a curriculum map. Sort each one by the main purpose it serves.",
            categories: ["Alignment evidence", "Gap and overlap detection", "Sequencing", "Accreditation and review", "Student-facing transparency"],
            items: [
              { text: "The quality office asks for proof that every programme outcome is assessed somewhere", category: "Alignment evidence" },
              { text: "A programme leader wants to confirm that each course outcome links to a programme outcome", category: "Alignment evidence" },
              { text: "Tutors suspect three units teach the same referencing skills at the same level", category: "Gap and overlap detection" },
              { text: "Employers say graduates cannot negotiate with clients, and the team wants to see where that is taught", category: "Gap and overlap detection" },
              { text: "Course leads want to check that statistics is taught before the research methods project needs it", category: "Sequencing" },
              { text: "A timetabler asks which courses must run before others in a new part-time route", category: "Sequencing" },
              { text: "A professional body's panel visits next year and will check the programme against its standards", category: "Accreditation and review" },
              { text: "The five-yearly internal review asks how the programme has changed since its last approval", category: "Accreditation and review" },
              { text: "First-year students ask why they have to take a course on professional ethics", category: "Student-facing transparency" },
              { text: "Personal tutors want a one-page picture of how the programme builds towards the final project", category: "Student-facing transparency" },
            ],
            explain:
              "The same grid can serve all five purposes, but each purpose asks a different question. Alignment evidence asks whether each outcome is taught and assessed; gap detection asks what is missing or repeated; sequencing asks about order; accreditation and review ask about external standards and change over time; transparency asks what learners can see and understand.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A programme leader is asked by a professional body to submit a mapping table in six weeks. She plans to complete it herself from the course handbooks, because \"the tutors are busy and it's only for the panel\".",
              prompt: "What is the strongest advice?",
              options: [
                "Complete it alone from the handbooks, ticking only outcomes that appear in them word for word.",
                "Send each course lead a blank grid by email and merge what comes back the week before the deadline.",
                "Run a short mapping session with the course leads, and use the results for the team's own decisions too.",
                "Send the course handbooks instead of a table, since the panel can read every outcome there for itself.",
              ],
              answer: 2,
              feedback: [
                "Handbook wording often differs from what is taught and assessed, and working alone loses the conversation that makes mapping useful.",
                "Leads would code without shared rules or discussion, so the merged codes would not mean the same thing.",
                "Correct: a map built with the teaching team is more accurate, and the panel's table becomes a by-product of work the team can use.",
                "The panel asked for a map precisely because handbooks do not show the view across courses.",
              ],
              explain: "A map built alone for a panel tends to claim coverage that does not exist. Building it with the people who teach turns it into evidence and a basis for decisions.",
            },
            {
              type: "single",
              prompt: "Why did the Quayhaven map reveal problems that the six tutors had not spotted?",
              options: [
                "It recorded each unit's outcomes in more detail than the unit handbooks did.",
                "It laid every unit side by side, so problems between units became visible.",
                "It used a scoring system that rated the quality of teaching in each unit.",
                "It was prepared by the external examiner, who was independent of the tutors.",
              ],
              answer: 1,
              feedback: [
                "The value came from seeing units together, not from extra detail about any one unit.",
                "Correct: the value of a map is the view across courses, which no single course lead has.",
                "A curriculum map records what is taught and assessed, not how well it is taught.",
                "The tutors supplied the information; the examiner only flagged one symptom.",
              ],
              explain: "Gaps, overlaps and order problems sit between courses, so they appear only when all courses are laid out together.",
            },
          ],
          takeaways: [
            "A curriculum map records which courses teach, practise and assess each outcome, and in what order.",
            "Maps serve five main purposes: alignment evidence, gap and overlap detection, sequencing, accreditation and review, and student transparency.",
            "Choose the primary purpose first, because it shapes detail, involvement and presentation.",
            "A map built alone for a panel hides problems; a map built with the teaching team reveals and fixes them.",
          ],
          resources: [
            { title: "Curriculum mapping (Wikipedia)", url: "https://en.wikipedia.org/wiki/Curriculum_mapping", note: "Overview of curriculum mapping and its uses" },
            { title: "Harden (2001), AMEE Guide No. 21: Curriculum mapping", url: "https://doi.org/10.1080/01421590120036547", note: "Medical Teacher 23(2), 123–137; a foundational guide to the purposes and design of curriculum maps" },
          ],
        },
        {
          id: "levels-of-a-map",
          title: "Programme, course and module maps",
          objectives: [
            "Distinguish what a programme-level, course-level and module-level map records",
            "Select the level of map that answers a given curriculum question",
            "Explain why each level should map only to the level directly above it",
          ],
          body: `Maps exist at different levels of a curriculum, and each level answers different questions. Choosing the wrong level is the most common reason a mapping project produces a huge spreadsheet and no decisions.

## A note on words

Institutions use these words differently. In this course a **programme** is the whole award, such as a degree, a diploma or a year-long apprenticeship. A **course** is one unit of study inside it, with its own outcomes and assessment; many universities call this a module or a unit. A **module** is a section of a course, such as a block of weeks or a topic. When you join a team, find its house terms and translate.

## Three levels

| Level | Rows | Columns | Typical question | Usual owner |
|---|---|---|---|---|
| Programme map | Courses, in the order learners take them | Programme outcomes | Does each programme outcome progress from introduction to mastery across the courses? | Programme leader and team |
| Course map | Modules or weeks of one course | Course outcomes, each tagged with the programme outcome it serves | Is each course outcome taught and practised before it is assessed? | Course lead |
| Module map | Lessons or activities | Module outcomes | Does each activity build towards a module outcome? | Designer or teacher |

The module-level map is close to the alignment matrix taught in [Aligning Practice and Assessment](#/course/aligning-practice-and-assessment), and many teams keep it inside their design documents rather than calling it a curriculum map. This course concentrates on the programme map and on zooming into course maps when the programme map raises a question.

## Map each level to the one above

A good rule is that each level maps only to the level directly above it. Module outcomes map to course outcomes. Course outcomes map to programme outcomes. The programme map then records, for each course, which programme outcomes it serves and how far.

This keeps the work manageable. A programme with 24 courses and 8 programme outcomes has 192 cells, which a team can discuss in an afternoon. The same programme might have 400 lesson outcomes. Mapping every one of them against 8 programme outcomes produces 3,200 cells that nobody will read, and the lesson-level detail adds noise rather than insight.

## Worked example: zooming in on engineering design

:::example Northmoor University's civil engineering degree
Northmoor University (fictional) runs a three-year civil engineering degree with 24 courses. Employers on the advisory board say graduates find open-ended design work hard. The programme team starts at the programme level, looking only at the column for the outcome "Develop and justify design solutions to open-ended engineering problems".

| Course | Year | Design outcome |
|---|---|---|
| Design Studio 1 | 1 | Introduced |
| Structures 2 | 2 | (blank) |
| Geotechnics 2 | 2 | (blank) |
| Group Design Project | 3 | Mastered |

The programme map raises a sharp question: where is design practised in year 2? The team now zooms in, building course maps for the two year-2 courses only.

The Structures 2 course map shows a week-8 mini-project in which students choose and justify a beam arrangement. The course lead had not coded it because she thought of it as "analysis". After discussion, the team agrees it is genuine design practice at a higher level of complexity than year 1, and recodes the cell as Reinforced. Geotechnics 2 really has no design work, so the team adds a small foundation-design task there.

The programme map found the question. The course maps answered it. Nobody had to map 400 lesson outcomes.
:::

## Misconception: "More detail makes a better map"

It feels thorough to map every lesson against every programme outcome, and some software makes it easy. In practice the extra detail hides the pattern you need to see. A programme outcome is too broad to be "met" by one lesson, so lesson-level codes are mostly guesses, and the grid becomes too large to discuss. Detail is useful when it answers a question. Start at the programme level, then zoom into the specific courses where the programme map raises a question.

## In practice

Programme maps usually appear in programme approval documents, review submissions and programme handbooks. Course maps live in course handbooks and are owned by course leads. Module and lesson maps sit in design documents and storyboards. Designers working on a programme often keep all three linked, so that a change in one course outcome can be traced up to the programme outcome it serves and down to the activities that build it.`,
          keyTerms: [
            { term: "Programme map", definition: "A map with courses as rows and programme outcomes as columns." },
            { term: "Course map", definition: "A map of one course, with its modules or weeks as rows and its course outcomes as columns." },
            { term: "Zooming in", definition: "Moving from a programme map to course maps for the specific courses where the programme map raises a question." },
          ],
          exercise: {
            type: "classify",
            title: "Which level answers the question?",
            prompt: "Sort each curriculum question by the level of map that is best placed to answer it.",
            categories: ["Programme map", "Course map", "Module map"],
            items: [
              { text: "Is the research ethics outcome assessed in any year-2 course?", category: "Programme map" },
              { text: "Which programme outcomes have no course that takes them to mastery?", category: "Programme map" },
              { text: "Do any two courses introduce the same outcome at the same level?", category: "Programme map" },
              { text: "In the Marketing Analytics course, is data cleaning practised before the week-10 assignment?", category: "Course map" },
              { text: "Which weeks of the Contract Law course prepare students for its negotiation exercise?", category: "Course map" },
              { text: "Does each of this course's outcomes link to a programme outcome?", category: "Course map" },
              { text: "Does the third activity in this lesson build towards the lesson's outcome on reading a payslip?", category: "Module map" },
              { text: "Which activities in the two-week block on fractions give practice in converting fractions to decimals?", category: "Module map" },
            ],
            explain:
              "Questions across several courses belong to the programme map. Questions about order and preparation inside one course belong to its course map. Questions about individual activities and lessons belong to a module map or the design document.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A new programme leader wants to \"do the mapping properly\" and asks every course lead to map each of their lesson outcomes against all ten programme outcomes. The programme has 30 courses.",
              prompt: "What is the best advice?",
              options: [
                "Go ahead, because mapping every lesson outcome is the only way to be sure nothing is missed.",
                "Map lesson outcomes against course outcomes only, and leave programme outcomes until later.",
                "Map lesson outcomes for year 1 first, then years 2 and 3 once that is complete.",
                "Map the 30 courses against the ten outcomes, then zoom in where needed.",
              ],
              answer: 3,
              feedback: [
                "Lesson-level codes against broad programme outcomes are mostly guesses, and thousands of cells hide the patterns you need.",
                "Without programme outcomes there is nothing to check coverage and progression against.",
                "Staging the work still produces far more detail than the question needs, and delays any programme view.",
                "Correct: 300 cells can be discussed and acted on, and zooming in gives detail where it is needed.",
              ],
              explain: "Each level should map to the level directly above it. Start at the programme level and zoom in where needed.",
            },
            {
              type: "single",
              prompt: "A journalism degree's programme map codes \"Write for a professional audience\" as I in year 1 and M in year 3, with every year-2 cell blank. What should the team do next?",
              options: [
                "Build year-2 course maps to check whether writing is practised but uncoded",
                "Map every lesson in every year of the degree against the writing outcome to find where it is taught",
                "Recode the year-2 courses as R, since students must practise writing somewhere",
                "Remove the year-3 M, since nothing in year 2 prepares students for it",
              ],
              answer: 0,
              feedback: [
                "Correct: the programme map has raised a question, and course maps for the year-2 courses can answer it.",
                "Lesson-level mapping of the whole degree is far more work than the question needs; zoom into year 2 only.",
                "Codes must rest on evidence; assuming practice exists would hide a possible gap.",
                "The M may be well evidenced; the question is what happens before it, not whether to delete it.",
              ],
              explain: "When a programme map raises a question, zoom into course maps for the courses concerned rather than guessing or mapping everything.",
            },
          ],
          takeaways: [
            "Programme maps show courses against programme outcomes; course maps show the inside of one course; module maps show activities.",
            "Map each level only to the level directly above it to keep the work manageable.",
            "Start at the programme level and zoom into course maps where the programme map raises a question.",
          ],
        },
        {
          id: "horizontal-and-vertical-alignment",
          title: "Horizontal and vertical alignment",
          objectives: [
            "Distinguish horizontal from vertical alignment problems in a described programme",
            "Explain why a programme can fail even when every course is internally well aligned",
            "Propose a fix for a horizontal or vertical alignment problem found in a map",
          ],
          body: `In [Aligning Practice and Assessment](#/course/aligning-practice-and-assessment) you checked that a course's outcomes, practice and assessment all target the same performance. That is alignment inside one course. A programme needs alignment in two more directions, and curriculum maps exist largely to check them.

## Two directions

**Vertical alignment** is coherence across stages over time. Each stage of the programme builds on what earlier stages actually taught, and prepares learners for later stages and, finally, the programme outcomes. Vertical questions read down a column of the map: does this outcome move from introduction to mastery in a workable order?

**Horizontal alignment** is coherence within one stage. Courses that learners take at the same time hold consistent expectations, use compatible vocabulary and methods, and connect where they should. Some institutions also count alignment within a single course (outcomes, activities and assessment matching) as horizontal, and this course does too, because a mismatch inside one course shows up when you read across its stage. Horizontal questions read across a band of the map: do the courses in this term or year work together?

| Direction | Reads the map | Example question | Typical symptom when it fails |
|---|---|---|---|
| Vertical | Down a column, stage by stage | Is referencing practised in year 2 before the year-3 dissertation demands it? | Learners meet a demand they were never prepared for, or repeat the same content each year |
| Horizontal | Across courses in the same stage | Do the two first-term courses define "evidence" in the same way? | Learners get contradictory instructions, or two courses in one term both rely on a skill neither teaches |

Institutions use the terms slightly differently. Some use "vertical" for the outcome hierarchy (module to course to programme) rather than progression over time. The two ideas meet at the same place, because progression over time should end at the programme outcomes. Whichever usage your team prefers, write it down.

## Worked example: data skills in a secondary school

:::example Pellridge Academy's geography curriculum, Years 7 to 9
Pellridge Academy (a fictional secondary school) maps one skill across its geography curriculum: interpreting graphs and data.

| Year | Geography unit | Graph skill expected |
|---|---|---|
| 7 | Weather and climate | Read and draw bar charts and line graphs |
| 8 | Rivers and flooding | Draw and interpret hydrographs |
| 9 (autumn) | Development | Draw scatter graphs with a line of best fit and describe correlation |

Reading down the column, the vertical problem is clear: nothing in Years 7 or 8 prepares learners for scatter graphs, yet Year 9 expects them.

The department then reads across Year 9 and finds a horizontal problem as well. The maths department teaches scatter graphs and correlation in the spring term of Year 9, after geography has already assessed them. The two subjects are teaching the same skill in the wrong order for each other, and using different words: maths says "correlation", geography's worksheets say "relationship".

The fix uses both directions. Geography moves the Development unit to the summer term, after maths has taught scatter graphs, and adopts the maths department's vocabulary. A short Year 8 task on plotting paired data closes the vertical gap.
:::

## Misconception: "If every course is well aligned, the programme is aligned"

It is tempting to assume that a programme of well-designed courses must be well designed. It is not so. Each course can have measurable outcomes, matched practice and valid assessment, and the programme can still fail. Outcomes can be introduced in three courses and mastered in none. A year-2 course can assume skills that year 1 never taught. Two courses in the same term can each assume the other will cover a method. These problems live between courses, so course-level review cannot find them. That is the job of the programme map.

## In practice

Programme teams usually check vertical alignment by reading each outcome column from first stage to last, and horizontal alignment by meeting as a stage team, such as all first-year course leads, with the map on screen. Schools often call these "progression" and "cross-curricular" mapping. In training academies the same checks apply to cohorts that take several courses in parallel. Mapping works best as a standing item in these meetings, not a once-a-year exercise.`,
          keyTerms: [
            { term: "Vertical alignment", definition: "Coherence across stages over time, so that each stage builds on earlier ones and leads towards the programme outcomes." },
            { term: "Horizontal alignment", definition: "Coherence within one stage, so that courses taken together are consistent and connected." },
            { term: "Progression", definition: "The planned increase in depth, complexity or independence as learners meet an outcome again in later stages." },
          ],
          exercise: {
            type: "classify",
            title: "Vertical or horizontal?",
            prompt: "Sort each problem found in a programme map by the kind of alignment it shows has failed.",
            categories: ["Vertical alignment problem", "Horizontal alignment problem"],
            items: [
              { text: "The final-year dissertation requires statistical testing, but no earlier course teaches it", category: "Vertical alignment problem" },
              { text: "Report writing is introduced at the same basic level in year 1, year 2 and year 3", category: "Vertical alignment problem" },
              { text: "An apprenticeship's month-9 project assumes safe isolation procedures that are taught only in month 11", category: "Vertical alignment problem" },
              { text: "Two first-term courses give students conflicting referencing styles for their assignments", category: "Horizontal alignment problem" },
              { text: "Both second-year courses in the spring term expect students to use a database tool that neither course teaches", category: "Horizontal alignment problem" },
              { text: "In the same term, one course calls the method \"root cause analysis\" and another calls the same method \"fault tracing\" without linking them", category: "Horizontal alignment problem" },
              { text: "A course's outcome asks students to design a survey, but its only assessment is a multiple-choice test on survey terms", category: "Horizontal alignment problem" },
            ],
            explain:
              "Vertical problems appear when you read an outcome down the stages: missing preparation, no progression, or the wrong order over time. Horizontal problems appear within one stage: courses taken together that conflict or leave a shared need unmet, or a course whose own outcome, practice and assessment do not match.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A business degree's quality review finds that every course has measurable outcomes and matching assessments. The review concludes: \"The programme is well aligned.\" Final-year students, however, struggle with the capstone consultancy project, which asks them to analyse a client's finances.",
              prompt: "What is the most likely explanation?",
              options: [
                "The capstone's own outcomes must be badly written, since the other courses passed review.",
                "Earlier courses may never build financial analysis, a vertical gap that course reviews cannot see.",
                "One or more courses may set assessments that do not match their own stated outcomes.",
                "The review should have used a longer and more detailed checklist when it looked at each course.",
              ],
              answer: 1,
              feedback: [
                "Possible, but the review found course outcomes well written; the more likely problem lies between courses.",
                "Correct: each course can be aligned internally while the programme fails to build the skill the capstone needs.",
                "The review found each course's assessments matched its outcomes, so look between courses.",
                "A longer course-level checklist still would not show what happens between courses.",
              ],
              explain: "Programme-level problems such as missing preparation live between courses. Only a programme map, read vertically, reveals them.",
            },
            {
              type: "single",
              prompt: "At Pellridge Academy, maths teaches scatter graphs in the spring of Year 9 but geography assesses them in the autumn. What kind of problem is this, and what fixes it?",
              options: [
                "A vertical problem, fixed by teaching scatter graphs to everyone in Year 7",
                "A problem inside the geography unit, fixed by rewriting its Year 9 outcome",
                "A horizontal problem, fixed by reordering units and agreeing shared words with maths",
                "A sequence problem, fixed by moving the geography assessment into Year 10",
              ],
              answer: 2,
              feedback: [
                "Teaching scatter graphs three years early ignores the real issue: two courses in the same year in the wrong order for each other.",
                "The geography outcome is reasonable; the problem is its timing relative to maths.",
                "Correct: the two subjects in the same year need to coordinate order and language.",
                "That corrects the order only by delaying geography into the next year, and it leaves the two subjects using different words. Agreeing order and language within Year 9 fixes both.",
              ],
              explain: "Courses running in the same stage are a horizontal relationship. Reordering and shared vocabulary restore alignment.",
            },
          ],
          takeaways: [
            "Vertical alignment reads down a column: does each outcome progress across stages in a workable order?",
            "Horizontal alignment reads across a stage: do courses taken together agree and connect?",
            "A programme of individually well-aligned courses can still be misaligned, because the problems live between courses.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "A school of nursing wants a map mainly so that first-year students can see how each course leads to registration. Which design choice follows from that purpose?",
            options: [
              "Record every lesson outcome with a reference to its evidence",
              "Plain language and a visual journey from first course to placement",
              "Include only the outcomes that the professional body checks at its accreditation visit",
              "Keep the map private to the programme team to avoid confusing students",
            ],
            answer: 1,
            feedback: [
              "Detailed evidence suits an accreditation panel, not first-year students.",
              "Correct: a map for students needs plain words and a picture of how the programme builds.",
              "Students need to see the whole journey, not just the outcomes one external body checks.",
              "A map for students has to be shared with students.",
            ],
            explain: "The primary purpose shapes the map's detail, language and presentation. Student-facing maps prioritise clarity over evidence detail.",
          },
          {
            type: "multi",
            prompt: "Which of these problems can a programme-level map reveal that a review of each course on its own would miss? Select all that apply.",
            options: [
              "An outcome introduced in three courses and taken to mastery in none",
              "A course whose assessments do not match that course's own outcomes",
              "A year-2 course that assumes a skill no year-1 course teaches",
              "Two courses in the same term relying on a method that neither teaches",
              "A course whose stated workload is too high for its own credit value",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Yes: this pattern only appears when you read an outcome across all courses.",
              "No: this sits inside one course, so a review of that course can find it.",
              "Yes: missing preparation between stages is a vertical problem visible only across courses.",
              "Yes: a shared gap between parallel courses is a horizontal problem visible only across courses.",
              "No: a course's own review compares its workload with its credit value.",
            ],
            explain: "Programme maps reveal problems that live between courses: coverage, progression and coordination. Problems inside a single course or lesson are found by reviewing it directly.",
          },
          {
            type: "scenario",
            scenario:
              "An apprenticeship provider runs an 18-month software support apprenticeship of nine courses. The manager wants to know why apprentices fail the end-point observation on diagnosing network faults. She asks whether to map every lesson in the apprenticeship.",
            prompt: "What should the designer do first?",
            options: [
              "Map every lesson outcome against the apprenticeship's outcomes so nothing is missed.",
              "Rewrite the end-point observation, since a high failure rate suggests it is too hard.",
              "Redesign the course just before the observation to add more fault-finding practice.",
              "Map the nine courses, read the fault-diagnosis column, then zoom in.",
            ],
            answer: 3,
            feedback: [
              "Lesson-level mapping produces a huge grid and buries the pattern you need.",
              "The assessment may be fine; first check whether the skill is built before it is assessed.",
              "This may be the eventual fix, but first find where fault diagnosis is introduced and practised.",
              "Correct: start at the programme level with one column, then zoom in where it raises questions.",
            ],
            explain: "A programme map answers the cross-course question quickly. Course maps then supply detail only where it is needed.",
          },
          {
            type: "order",
            prompt: "Put these steps for starting a mapping project in a sensible order.",
            items: [
              "Agree the main question or purpose the map must serve",
              "Choose the level and scope: which outcomes and which courses",
              "Gather course leads to record how each course addresses each outcome",
              "Read the map for patterns that answer the question",
              "Zoom into course maps where the programme map raises a question",
            ],
            explain: "Purpose decides level and scope. Data then comes from the people who teach. Reading the map comes before zooming in, because the programme map shows where detail is needed.",
          },
          {
            type: "fill",
            prompt: "Reading one outcome down the map from the first stage to the last, to check that it progresses in a workable order, is a check of ____ alignment.",
            accept: ["vertical", "vertical alignment"],
            explain: "Vertical alignment is coherence across stages over time. Horizontal alignment is coherence within a single stage.",
          },
          {
            type: "short",
            prompt: "A colleague says: \"Every course in our programme passed its course review, so we don't need a curriculum map.\" In two or three sentences, explain why they may be wrong, with one example of a problem only a map would reveal.",
            modelAnswer:
              "Course reviews check alignment inside each course, but many programme problems live between courses. For example, an outcome might be introduced in several courses but never taken to mastery, or a final-year course might assume a skill that no earlier course teaches. Only a map that lays all courses side by side shows these patterns.",
            keyPoints: [
              "States that course-level reviews check each course in isolation",
              "Explains that some problems lie between courses (coverage, progression or coordination)",
              "Gives a concrete example such as a missing mastery stage, missing preparation or a clash between parallel courses",
            ],
          },
        ],
      },
    },
    {
      id: "programme-outcomes",
      title: "Programme outcomes",
      summary: "Write programme outcomes and interpret graduate attributes, trace outcomes from programme to course to module, and keep the set small and anchored to external reference points.",
      lessons: [
        {
          id: "programme-outcomes-and-graduate-attributes",
          title: "Writing programme outcomes and graduate attributes",
          objectives: [
            "Distinguish graduate attributes, programme outcomes and course outcomes in a programme specification",
            "Rewrite vague or topic-based programme outcomes as broad but observable exit performances",
            "Explain how a programme interprets an institution-wide graduate attribute through its own outcomes",
          ],
          body: `Every map has outcomes along the top. If those outcomes are vague, every code in the grid becomes an opinion, and the map cannot settle any argument. Writing good programme outcomes is therefore the first practical step in mapping.

## A short recap

[Writing Measurable Learning Outcomes](#/course/writing-measurable-learning-outcomes) taught the core skills: describe what the learner will be able to do, use an observable verb at a deliberate level of Bloom's revised taxonomy, and add conditions and criteria where they matter. All of that still applies. What changes at programme level is scope.

## What makes a programme outcome different

A **programme outcome** describes the graduate at the exit point of the whole programme. Compared with a course outcome, it is:

- **Integrative.** It combines knowledge, skill and judgement in one realistic performance, such as "plan and evaluate a data analysis for a real stakeholder".
- **Broad in scope, but still observable.** It covers a large capability, yet someone could still watch or inspect a performance and agree whether it meets the standard.
- **Evidenced late.** It is usually demonstrated in final-stage courses, capstones or signature assessments, not in one early course.
- **Distinctive.** It says what makes a graduate of this programme different from a graduate of a neighbouring one.

**Graduate attributes** sit one level higher. They are qualities an institution expects of all its graduates, whatever they study: communication, digital capability, ethical judgement, collaboration. A graduate attribute is not mapped directly, because "communication" means something different to a nurse and to an engineer. Instead, each programme interprets the attribute through one or more of its own programme outcomes.

| Level | Example (data science degree) |
|---|---|
| Graduate attribute | Communicates effectively with diverse audiences |
| Programme outcome | Present the findings and limitations of a data analysis to a non-specialist audience in writing and in speech |
| Course outcome (Data Visualisation, year 2) | Design a chart that answers a stated question and label it for a non-specialist reader |

## Worked example: rewriting a draft set

:::example Kestrel University's data science degree
Kestrel University (fictional) is approving a new three-year data science degree. The draft programme specification lists these outcomes. The design team reviews each one.

| Draft | Problem | Rewrite |
|---|---|---|
| Understand machine learning | Unobservable verb; a topic, not a performance | Select, train and evaluate a machine learning model for a stated problem, and justify the choice of model and metric |
| Python, R and SQL | A list of tools, not an outcome | Write and test reproducible code to collect, clean and analyse data |
| Be an ethical data scientist | An attribute, not yet a performance | Identify ethical, legal and privacy risks in a proposed data project and recommend proportionate safeguards |
| Communicate findings | Too thin to show what level is expected | Present the findings and limitations of an analysis to a non-specialist audience in writing and in speech |
| Complete a final-year project | An activity, not a capability | Plan and carry out an independent data project for a real stakeholder, from question to evaluated recommendation |

Notice two things. The rewrites are longer, but each still names one integrated performance. And the tool list did not vanish: Python, R and SQL now appear in course outcomes, where specific tools belong.
:::

## Misconception: "Programme outcomes should be vague because they are high level"

Writers often believe that the higher the level, the more general the language must be, and produce outcomes such as "appreciate the role of data in society". Broad and vague are different things. A broad outcome covers a large capability. A vague outcome leaves people unable to agree what achieving it looks like. Vague programme outcomes do real harm to a map: when course leads code against "appreciate the role of data", every course claims it, nobody can say where it is mastered, and the map shows complete coverage of an outcome nobody can assess. Keep the scope broad and the verb observable.

## In practice

Programme outcomes appear in programme specifications, approval documents and the opening pages of programme handbooks. Graduate attributes usually come from an institution's strategy and are fixed above programme level. Designers typically draft programme outcomes with the programme leader, test each one with the question "What would a graduate do to show this?", and record which graduate attribute each one interprets. That record later lets the institution see, across many programmes, how its attributes are being developed.`,
          keyTerms: [
            { term: "Programme outcome", definition: "A broad but observable statement of what graduates of the whole programme can do at exit." },
            { term: "Graduate attribute", definition: "An institution-wide quality expected of all graduates, interpreted by each programme through its own outcomes." },
            { term: "Integrative outcome", definition: "An outcome that combines knowledge, skill and judgement in one realistic performance." },
          ],
          exercise: {
            type: "classify",
            title: "Sort the statements by level",
            prompt: "These statements come from one university's documents for a three-year degree in environmental management. Sort each by what kind of statement it is.",
            categories: ["Graduate attribute", "Programme outcome", "Course outcome", "Not an outcome (topic or activity)"],
            items: [
              { text: "Graduates act with integrity and social responsibility", category: "Graduate attribute" },
              { text: "Graduates are digitally capable and adaptable", category: "Graduate attribute" },
              { text: "Design and justify an environmental management plan for a real site, balancing ecological, legal and community needs", category: "Programme outcome" },
              { text: "Evaluate the environmental impact of a proposed development using recognised assessment methods", category: "Programme outcome" },
              { text: "Identify twenty common plant species in a woodland survey using a field key", category: "Course outcome" },
              { text: "Calculate a site's water balance from given rainfall and runoff data", category: "Course outcome" },
              { text: "Year 2 field trip to the estuary", category: "Not an outcome (topic or activity)" },
              { text: "Environmental law and policy", category: "Not an outcome (topic or activity)" },
            ],
            explain:
              "Graduate attributes are institution-wide qualities. Programme outcomes are broad, integrative, observable exit performances. Course outcomes are narrower and tied to one course's content and tools. Topics and activities describe content or events, not capabilities.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A programme leader proposes the programme outcome \"Students will appreciate the importance of sustainability\" because \"programme outcomes are meant to be high level\".",
              prompt: "What is the main problem with this outcome for mapping?",
              options: [
                "It covers too broad a topic, so it should be split into one outcome for each year.",
                "It is too long and detailed to fit in the programme specification alongside the other outcomes.",
                "Nobody can agree what achieving it looks like, so every course will claim it.",
                "Programme outcomes must always name the tools graduates will use.",
              ],
              answer: 2,
              feedback: [
                "Splitting by year keeps the same unobservable verb. The trouble is that achievement cannot be judged.",
                "Length is not the issue; the statement is actually short.",
                "Correct: a vague outcome turns every code into an opinion and gives false coverage.",
                "Tools belong in course outcomes, if anywhere.",
              ],
              explain: "Broad scope is fine at programme level, but the outcome must still name an observable performance so codes mean something.",
            },
            {
              type: "single",
              prompt: "An institution lists \"collaboration\" as a graduate attribute. How should a nursing degree handle it in its curriculum map?",
              options: [
                "Add \"Collaboration\" as a column and ask every course whether it involves group work",
                "Express it as an observable nursing outcome, such as safe team handover, and map that",
                "Copy the institution's wording in as a programme outcome, so it matches exactly",
                "Map it only in the courses that set group assignments or team projects",
              ],
              answer: 1,
              feedback: [
                "\"Involves group work\" is an activity count, not evidence that a nursing-specific capability is built.",
                "Correct: the programme interprets the attribute in its own terms, as an observable outcome it can map and assess.",
                "The generic wording gives coders no nursing behaviour to look for.",
                "Group assignments are an activity; they do not show what collaborative capability is expected.",
              ],
              explain: "Graduate attributes are interpreted by each programme through its own observable outcomes, which are then mapped.",
            },
          ],
          takeaways: [
            "Programme outcomes describe the graduate at exit: integrative, broad in scope, still observable and usually evidenced late.",
            "Graduate attributes are institution-wide; each programme interprets them through its own outcomes before mapping.",
            "Vague programme outcomes produce false coverage, because every course can claim them.",
          ],
          resources: [
            { title: "Educational aims and objectives (Wikipedia)", url: "https://en.wikipedia.org/wiki/Educational_aims_and_objectives", note: "How aims and objectives relate at different levels" },
          ],
        },
        {
          id: "the-outcome-hierarchy",
          title: "The outcome hierarchy from programme to module",
          objectives: [
            "Trace a programme outcome down to the course and module outcomes that serve it",
            "Identify orphan course outcomes and unsupported programme outcomes in a traceability table",
            "Apply a contribution test to decide whether a course outcome genuinely serves a programme outcome",
          ],
          body: `A map records courses against programme outcomes, but the codes in it are only as good as the links behind them. Those links run through the **outcome hierarchy**: programme outcomes at the top, course outcomes beneath them, and module outcomes beneath those. [Writing Measurable Learning Outcomes](#/course/writing-measurable-learning-outcomes) introduced this hierarchy for a single course. At programme scale it becomes the backbone of the map.

## How the links work

Each lower-level outcome should contribute to at least one outcome above it. The relationship is many-to-many: one programme outcome is served by outcomes in several courses, and one course outcome can occasionally serve two programme outcomes. When a course lead codes a cell in the programme map, they are really claiming: "One or more of my course outcomes contributes to this programme outcome."

Writing those links down in a **traceability table** turns the claim into something others can check.

| Programme outcome | Course | Course outcome | Module outcomes that build it |
|---|---|---|---|
| PO3 | Course name | The course outcome, written in full | The module outcomes, written in full or referenced by number |

## The contribution test

How do you decide whether a course outcome really serves a programme outcome? Ask one question: **"If learners achieved this course outcome, would they be measurably closer to the programme outcome?"** A course outcome on calculating pipe pressure loss passes the test for an outcome about diagnosing network faults. A course outcome on writing a professional email does not, even though both involve "working in the industry".

## Two kinds of broken link

A traceability table quickly shows two problems:

- **Orphan course outcomes** serve no programme outcome. Either the course is teaching something the programme does not need, or the programme outcomes are missing something important.
- **Unsupported programme outcomes** have no course outcome beneath them. The programme promises something no course commits to teaching.

## Worked example: an apprenticeship in a water utility

:::example Tarnside Water's network operations apprenticeship
Tarnside Water (a fictional utility) runs an 18-month apprenticeship for network technicians, with six courses. The design team traces programme outcome PO2: "Diagnose faults in a water distribution network from pressure, flow and telemetry data, and recommend a repair."

| Course | Course outcome | Module outcomes that build it |
|---|---|---|
| Hydraulics Fundamentals | Calculate pressure and flow in a simple pipe network | Read a network schematic; apply the pressure-loss formula |
| Telemetry and Data | Interpret telemetry trends to spot abnormal pressure or flow | Navigate the telemetry dashboard; compare a trend with a normal day |
| Field Diagnostics | Locate a fault on site and recommend a repair, justifying it with data | Use a listening stick; record findings on the job sheet |

PO2 is well supported. The team then checks the other direction and finds an orphan: the Customer Contact course has the outcome "Write a planned-interruption notice in plain English". It serves no programme outcome. The team discusses it. Customer notices are part of the job and appear in the national apprenticeship standard, so the gap is in the programme outcomes, not the course. They add PO6: "Communicate planned and unplanned work to customers clearly and accurately." The orphan now has a parent, and the map gains a column it had been missing.
:::

## Misconception: "Link each course outcome to every programme outcome it touches"

Course leads, keen to show their course matters, often link one outcome to four or five programme outcomes: "Writing a lab report involves communication, data analysis, scientific method and professionalism." Every link is defensible in isolation, but together they inflate the map. Every course appears to serve every outcome, real gaps disappear, and nobody can tell where an outcome is actually developed. Link each course outcome to the one or two programme outcomes it most directly builds, using the contribution test, and record incidental connections in a note rather than in the grid.

## In practice

Traceability tables are often required in programme approval and accreditation, because they let a reviewer follow any programme outcome down to concrete teaching and back up again. Designers keep them in a spreadsheet or curriculum management system next to the map, and update them whenever a course outcome changes. The table is also the quickest induction for a new course lead: it shows exactly what their course is expected to contribute.`,
          keyTerms: [
            { term: "Traceability table", definition: "A table linking each programme outcome to the course and module outcomes that serve it." },
            { term: "Orphan course outcome", definition: "A course outcome that serves no programme outcome." },
            { term: "Contribution test", definition: "Asking whether achieving a course outcome would leave learners measurably closer to a programme outcome." },
          ],
          exercise: {
            type: "match",
            title: "Which programme outcome does it serve?",
            prompt: "A two-year hospitality management diploma has five programme outcomes. Match each course outcome to the programme outcome it most directly serves.",
            pairs: [
              ["Build a weekly staff rota that meets demand forecasts and working-time rules", "PO1: Plan and manage staffing for a hospitality operation"],
              ["Calculate the gross profit margin on a menu and adjust prices to meet a target", "PO2: Control costs and revenue using financial data"],
              ["Carry out a food safety inspection of a kitchen using the hazard checklist", "PO3: Maintain legal and safe operating standards"],
              ["Respond to a guest complaint in a role-play using the service recovery steps", "PO4: Deliver and improve the guest experience"],
              ["Write a proposal for a new seasonal event, with costs and a marketing plan", "PO5: Develop and justify new products and services"],
            ],
            explain:
              "Each course outcome makes the learner measurably closer to one programme outcome. A rota builds staffing capability, margin calculation builds financial control, an inspection builds legal and safe operation, complaint handling builds the guest experience, and an event proposal builds new product development.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "In a traceability table for a journalism degree, the course outcome \"Use the university's library catalogue to find three academic sources\" is linked to no programme outcome.",
              prompt: "What should the team do first?",
              options: [
                "Link it to every programme outcome in the traceability table.",
                "Delete the course outcome and remove library catalogue practice from the course.",
                "Link it to the closest programme outcome on research, so that the table has no empty entries.",
                "Decide whether it serves an existing outcome or belongs at module level.",
              ],
              answer: 3,
              feedback: [
                "Linking to everything inflates the map and hides real gaps.",
                "It may be a useful enabling skill; decide its place before deleting it.",
                "Forcing a link hides the question of whether this is really a module-level skill.",
                "Correct: an orphan prompts a discussion about where the outcome belongs, not an automatic fix.",
              ],
              explain: "An orphan means either the programme outcomes miss something important or the course outcome sits at the wrong level. Discussion decides which.",
            },
            {
              type: "single",
              prompt: "Which course outcome passes the contribution test for the programme outcome \"Diagnose faults in a water distribution network from pressure, flow and telemetry data\"?",
              options: [
                "Interpret telemetry trends to spot abnormal pressure or flow",
                "Write a planned-interruption notice for customers",
                "Produce a monthly summary chart of pressure and flow readings",
                "Complete the company's health and safety induction before working on site",
              ],
              answer: 0,
              feedback: [
                "Correct: achieving it brings learners directly closer to diagnosing faults from data.",
                "Useful for the job, but it serves a communication outcome, not diagnosis.",
                "Charting data is related, but it does not require spotting or interpreting abnormal behaviour.",
                "Required for work, but it does not move learners closer to this outcome.",
              ],
              explain: "The contribution test asks whether achieving the course outcome would leave learners measurably closer to the programme outcome.",
            },
          ],
          takeaways: [
            "The outcome hierarchy links module outcomes to course outcomes to programme outcomes; map codes rest on these links.",
            "A traceability table makes each link visible and checkable.",
            "Orphan course outcomes and unsupported programme outcomes both signal a problem worth discussing.",
            "Link each course outcome to the one or two programme outcomes it most directly builds.",
          ],
        },
        {
          id: "mappable-sets-and-reference-points",
          title: "A mappable outcome set and external reference points",
          objectives: [
            "Revise an outcome set to between six and ten mappable programme outcomes",
            "Build a crosswalk between programme outcomes and an external standard",
            "Justify why external standards should be cross-referenced rather than copied into the map",
          ],
          body: `A programme outcome set has to do two jobs. It must say everything important about the graduate, and it must be small enough that a team can map, discuss and assess it. Most well-mapped programmes settle on somewhere between six and ten programme outcomes.

## Why six to ten

The range is a working convention, not a rule, but the reasons behind it are practical:

- **Too few** (two or three) and each outcome is so broad that coding becomes guesswork. Nearly every course can claim to serve "Practise professionally".
- **Too many** (twenty or more) and outcomes fragment into topics. The map becomes too wide to read, every outcome needs its own mastery evidence, and courses claim long lists of outcomes they cannot really develop.
- **Six to ten** fits on one screen, lets a team hold the whole set in mind during a meeting, and gives each outcome room for a clear progression.

## Shaping the set

| Problem in the draft set | Technique | Example |
|---|---|---|
| Two outcomes overlap | Merge them | "Write reports" and "Present data in writing" become one written communication outcome |
| One outcome contains two performances | Split it, or move one part down | "Design and build" may need two outcomes if they are assessed separately |
| An outcome names a specific tool or topic | Move it to course level | "Use the site levelling instrument" belongs in a surveying course |
| An outcome cannot be assessed within the programme | Rewrite or move it to a goal statement | "Become a lifelong learner" becomes "Plan and evaluate their own professional development" |

## External reference points

Programmes rarely write outcomes in a vacuum. **External reference points** are standards from outside the programme that the outcomes must meet or reflect. Common kinds include a professional or regulatory body's competence framework, a national qualifications framework's level descriptors, a discipline's published standards, employer or industry standards, and the institution's own graduate attributes.

The tool for working with them is a **crosswalk**: a table that links each clause of the external standard to the programme outcomes that address it. Every clause should be addressed by at least one programme outcome. A programme outcome may address several clauses.

## Worked example: a construction supervision diploma

:::example Brackwater College's site supervision diploma
Brackwater College (fictional) runs a two-year diploma in construction site supervision. A professional body's competence framework, with 34 competence statements, is its main external reference point. The first draft of the programme simply copied all 34 statements in as programme outcomes. Course leads were asked to code a 14-course by 34-outcome map, gave up halfway, and the half-finished grid showed nothing useful.

The design team starts again. It groups the 34 statements into eight programme outcomes, each an integrated exit performance, such as "Plan and supervise a sequence of site works safely, coordinating trades and resolving conflicts". It then builds a crosswalk.

| Competence statement (abridged) | Programme outcome(s) |
|---|---|
| C4 Prepare short-term work programmes | PO2 |
| C11 Carry out site risk assessments | PO3 |
| C12 Brief operatives on safe systems of work | PO3, PO5 |
| C27 Maintain site records | PO6 |

Two checks follow. Every one of the 34 statements appears in the crosswalk, so the programme can show the professional body full coverage. And each of the eight outcomes traces back to several statements, so nothing in the outcome set lacks a reason to exist. The map is now 14 by 8, and course leads finish it in one workshop.
:::

## Misconception: "The external standard should be our list of programme outcomes"

Copying a competence framework straight into the map feels safe, because it looks like guaranteed compliance. It usually backfires. External standards are written for a different purpose, often to describe a qualified practitioner rather than a graduate, and they can run to dozens of statements that overlap. The result is an unmappable grid and outcomes that do not describe this programme. Write your own compact set, then show compliance through the crosswalk. Reviewers from professional bodies are generally used to seeing exactly that.

## In practice

Crosswalks appear in accreditation submissions, apprenticeship approvals and periodic reviews. Teams usually maintain one crosswalk per external reference point and check them whenever a standard is revised, because a change to an external framework can create a gap the programme map would otherwise hide.`,
          keyTerms: [
            { term: "External reference point", definition: "A standard from outside the programme that its outcomes must meet or reflect." },
            { term: "Crosswalk", definition: "A table linking each clause of an external standard to the programme outcomes that address it." },
            { term: "Mappable outcome set", definition: "A compact set of programme outcomes, typically six to ten, that a team can code, discuss and assess." },
          ],
          exercise: {
            type: "reflect",
            title: "Review an outcome set and draft a crosswalk",
            prompt: `Choose a programme you know, or invent a realistic one. Then complete two short tables.

**Table 1: outcome set review.** List the programme's outcomes (or your draft of them). For each, note any problem and your fix.

| Programme outcome | Problem (overlap, compound, too specific, not assessable, none) | Revised outcome |
|---|---|---|

**Table 2: crosswalk.** Pick one external reference point that applies (a professional framework, qualification level descriptors, an employer standard or your institution's graduate attributes). Choose at least five of its clauses and show which programme outcomes address each.

| External clause (abridged) | Programme outcome(s) | Strength of link (direct or partial) |
|---|---|---|

Finish with two sentences: is your revised set between six and ten outcomes, and does every external clause you chose have at least one programme outcome?`,
            guidance: `A strong answer:

- Ends with six to ten programme outcomes, each naming one integrated, observable exit performance.
- Gives a specific reason for each change, using the techniques in the lesson: merging overlaps, splitting compound outcomes, moving tool- or topic-specific statements to course level, and rewriting outcomes that cannot be assessed within the programme.
- Names a real kind of external reference point and keeps the programme's own outcomes rather than copying the external clauses in.
- Links every chosen external clause to at least one programme outcome, and is honest about partial links rather than claiming everything is direct.
- Notices if any external clause has no programme outcome, and treats that as a gap to fix rather than hiding it.`,
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A sports coaching degree has 26 programme outcomes, including \"Use video analysis software\", \"Coach effectively\" and \"Plan coaching sessions\". Course leads say the map takes too long to complete and \"everything maps to everything\".",
              prompt: "Which revision is most likely to help?",
              options: [
                "Merge overlaps, move tool-specific outcomes down, aim for six to ten.",
                "Keep all 26 but ask course leads to code only the outcomes they consider most important.",
                "Group the 26 under five headings and keep every one of them as a column in the map.",
                "Replace the outcomes with the sports body's full list of coaching standards.",
              ],
              answer: 0,
              feedback: [
                "Correct: these techniques produce a compact set that course leads can code meaningfully.",
                "Partial coding leaves the map incomplete and still too wide to read.",
                "Headings help reading, but the team must still code 26 overlapping columns.",
                "Copying an external list usually makes the set larger and less specific to the programme.",
              ],
              explain: "A mappable set has six to ten integrated outcomes. Tool and topic outcomes belong at course level.",
            },
            {
              type: "single",
              prompt: "What does a crosswalk let a programme show an accreditation panel?",
              options: [
                "That every course in the programme assesses every competence statement in the standard",
                "That the programme's outcomes are identical, word for word, to the external standard",
                "That each clause of the standard is assessed to mastery in a named course",
                "That each clause of the standard is addressed by at least one programme outcome",
              ],
              answer: 3,
              feedback: [
                "A crosswalk links standards to programme outcomes, not to every course; and no course should assess everything.",
                "The point of a crosswalk is that the outcomes can differ from the standard while still covering it.",
                "A crosswalk links clauses to programme outcomes. Showing where each is assessed needs the course map and assessment map.",
                "Correct: the crosswalk demonstrates coverage while the programme keeps its own compact outcomes.",
              ],
              explain: "A crosswalk shows that each external clause is addressed by the programme's outcomes, so the outcome set can stay compact.",
            },
          ],
          takeaways: [
            "Six to ten programme outcomes is a practical range: broad enough to be integrative, few enough to map and assess.",
            "Merge overlaps, split compound outcomes and move tool- or topic-specific statements to course level.",
            "Show compliance with external standards through a crosswalk rather than copying them into the map.",
          ],
          resources: [
            { title: "Curriculum mapping (Wikipedia)", url: "https://en.wikipedia.org/wiki/Curriculum_mapping", note: "Background on mapping curricula to standards" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario:
              "A university requires every programme to show how it develops the graduate attribute \"Global citizenship\". An architecture programme's map currently has a column headed \"Global citizenship\", and every course has ticked it.",
            prompt: "What is the best way to improve this?",
            options: [
              "Keep the wording and ask each course to tick it where global examples appear.",
              "Express it as an observable architecture outcome and map that.",
              "Keep the column but ask courses to tick it only if they have international students.",
              "Rename the column \"Internationalisation\" so that course leads find it clearer.",
            ],
            answer: 1,
            feedback: [
              "Mentioning global examples does not show what learners can do.",
              "Correct: an observable, discipline-specific outcome can be coded and assessed meaningfully.",
              "Having international students is a fact about enrolment, not evidence that a capability is developed.",
              "A new name does not make the column observable or codeable.",
            ],
            explain: "Graduate attributes are interpreted through observable programme outcomes, which are what the map should record.",
          },
          {
            type: "single",
            prompt: "Which is the best-written programme outcome for a three-year software engineering degree?",
            options: [
              "Understand software engineering principles and their importance in industry",
              "Use Java, Git and agile methods confidently across a wide range of individual and team projects",
              "Specify, build, test and deploy software that meets a client's documented requirements",
              "Complete the second-year group project and the final-year individual research project",
            ],
            answer: 2,
            feedback: [
              "\"Understand\" is unobservable, so nobody could agree when it had been achieved.",
              "Tools belong in course outcomes, and \"confidently\" cannot be observed.",
              "Correct: it is broad and integrative, yet names an observable exit performance.",
              "This is an activity, not a capability at exit.",
            ],
            explain: "A programme outcome is broad in scope but still names one integrated, observable performance at exit.",
          },
          {
            type: "multi",
            prompt: "A traceability table for an accounting diploma shows the following. Which entries signal a problem the team should discuss? Select all that apply.",
            options: [
              "PO4 \"Prepare statutory accounts for a small company\" has no course outcome beneath it",
              "Course outcome \"Reconcile a bank statement with the cash book\" links to PO2 on record-keeping",
              "The course outcome \"Use the college's virtual learning environment\" links to no programme outcome",
              "The course outcome \"Draft a covering email\" is linked to all seven programme outcomes",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Yes: an unsupported programme outcome means no course commits to teaching it.",
              "No: this is a sensible, direct link that passes the contribution test.",
              "Yes: this is an orphan; it is probably an induction skill that does not belong among course outcomes.",
              "Yes: linking one outcome to everything inflates the map and fails the contribution test for most links.",
            ],
            explain: "Unsupported programme outcomes, orphans and over-linked course outcomes all weaken the map. A single direct link is healthy.",
          },
          {
            type: "order",
            prompt: "Put these steps for aligning a new programme with a professional body's framework in a sensible order.",
            items: [
              "List the clauses of the professional framework",
              "Draft six to ten programme outcomes, informed by those clauses, that describe the graduate at exit",
              "Build a crosswalk linking each clause to the programme outcomes that address it",
              "Revise the outcome set where a clause has no matching outcome",
              "Map the courses against the final programme outcomes",
            ],
            explain: "You need the clauses in front of you to draft outcomes that cover them, as the Brackwater team did. The crosswalk then checks the draft outcomes against every clause, gaps are fixed, and only the final outcomes are used for the course map.",
          },
          {
            type: "fill",
            prompt: "A table that links each clause of an external standard to the programme outcomes that address it is called a ____.",
            accept: ["crosswalk", "cross-walk", "cross walk", "crosswalk table"],
            explain: "A crosswalk demonstrates coverage of an external standard without copying its clauses into the programme outcomes.",
          },
          {
            type: "scenario",
            scenario:
              "A course lead links her course outcome \"Write a laboratory report on a titration experiment\" to five of a chemistry degree's eight programme outcomes, arguing that report writing \"touches on almost everything\".",
            prompt: "What is the best response?",
            options: [
              "Accept all five links, because each one can be defended on its own.",
              "Keep all five links but mark three of them as minor contributions.",
              "Ask the other course leads to link their own outcomes to five programme outcomes too, for consistency.",
              "Apply the contribution test and keep only the one or two outcomes it most directly builds.",
            ],
            answer: 3,
            feedback: [
              "Defensible links in isolation add up to an inflated map that hides real gaps.",
              "Weighting weak links still overstates where the outcome is built.",
              "Spreading the inflation makes the map meaningless.",
              "Correct: the contribution test keeps the strongest links and stops the map claiming false coverage.",
            ],
            explain: "Linking each course outcome to the one or two programme outcomes it most directly builds keeps the map honest.",
          },
        ],
      },
    },
    {
      id: "building-the-map",
      title: "Building the map",
      summary: "Lay out a course-by-outcome matrix, code it with Introduced, Reinforced and Mastered using written decision rules, and collect data with evidence standards that make every code mean the same thing.",
      lessons: [
        {
          id: "course-by-outcome-matrix",
          title: "The course-by-outcome matrix",
          objectives: [
            "Set up a course-by-outcome matrix with rows, columns and supporting fields suited to a programme",
            "Explain why a tick-based map cannot show progression",
            "Decide how optional courses and alternative routes should appear in a programme map",
          ],
          body: `The workhorse of curriculum mapping is a simple grid: courses down the side, programme outcomes across the top, and one entry in each cell. The design decisions you make before anyone fills it in decide whether the grid can answer your questions.

## The template

| Course | Stage | Core or optional | PO1 | PO2 | PO3 | PO4 | PO5 | PO6 | Evidence notes |
|---|---|---|---|---|---|---|---|---|---|
| Course name | Year and term | Core | | | | | | | Where the evidence for each code can be found |

Each design choice has a reason:

- **Rows in the order learners take courses.** Group by stage (year, term or month) so you can read progression down each column.
- **A stage column.** Sorting and analysis depend on knowing when each course runs.
- **Core or optional.** Optional courses cannot be relied on to deliver an outcome unless every route through the programme includes one that does.
- **Short column labels with a key.** Use PO1 to PO8 as headings and print the full outcome text in a key beside the grid. Long headings make the grid unreadable; missing text makes people code from memory.
- **One entry per cell.** A cell records how far one course takes one outcome. Free text in cells cannot be sorted, counted or compared.
- **An evidence notes column.** It records where the evidence for each code lives, such as an assessment brief or a week of the course. The last lesson in this module shows why this matters.

## Why ticks are not enough

Many first maps use ticks: a tick means "this course addresses this outcome". Tick maps are quick, but they answer only one question, whether an outcome appears somewhere. They cannot show whether learners meet it for the first time, practise it or demonstrate it at the standard the programme promises. A column full of ticks may be three introductions and no mastery.

## Worked example: a sport science degree

:::example Larkmoor University's sport and exercise science degree
Larkmoor University (fictional) maps its three-year degree: nine core courses, two optional courses and seven programme outcomes. The first draft uses ticks, shown here as "Yes". Here is part of it.

| Course | Stage | Core or optional | PO3 Analyse performance data | PO5 Design a training programme |
|---|---|---|---|---|
| Foundations of Exercise Physiology | Y1 T1 | Core | Yes | |
| Research Skills | Y1 T2 | Core | Yes | |
| Strength and Conditioning | Y2 T1 | Core | | Yes |
| Performance Analysis | Y2 T2 | Optional | Yes | |
| Applied Coaching Practice | Y3 T1 | Core | | Yes |
| Dissertation | Y3 | Core | Yes | |

Read as ticks, both outcomes look covered. Two questions break that confidence. First, how far does each course take the outcome? The ticks cannot say. Second, the only year-2 course for PO3 is optional, so learners who skip Performance Analysis meet performance data in year 1 and then not again until the dissertation. The team decides to replace ticks with stage codes, taught in the next lesson, and to check PO3 for learners who take the other optional course.
:::

## Misconception: "Optional courses count towards coverage"

When a map lists every course, an outcome supported only by optional courses looks covered. But coverage is a promise to every learner, not to the average one. If a learner can graduate without taking any course that develops an outcome, the programme has not kept its promise to that learner. Either mark optional courses clearly and check each route through the programme separately, or make sure every route includes at least one course that takes each outcome to mastery.

## In practice

Most teams build the first matrix in a shared spreadsheet, because everyone already knows how to use one. Others use a curriculum management system or a learning platform's outcomes tool; module 8 compares the options. Whatever the tool, set the rows, columns, key and codes before anyone enters data. Changing the structure after twenty people have filled it in is slow and causes mistakes.`,
          keyTerms: [
            { term: "Course-by-outcome matrix", definition: "A grid with courses as rows, programme outcomes as columns and one code per cell." },
            { term: "Tick map", definition: "A map that records only whether a course addresses an outcome, without showing how far." },
            { term: "Route", definition: "One valid combination of core and optional courses that a learner can take to complete the programme." },
          ],
          exercise: {
            type: "order",
            title: "Set up the matrix",
            prompt: "Put these steps for setting up a programme's course-by-outcome matrix in a sensible order.",
            items: [
              "Confirm the final list of programme outcomes and give each a short label",
              "List every course, with its stage and whether it is core or optional",
              "Sort the rows into the order learners take the courses",
              "Agree the codes and what each one means",
              "Add an evidence notes column and a key with the full outcome text",
              "Share the template with course leads for data collection",
            ],
            explain:
              "Outcomes and courses come first, because they define the grid. Sorting the rows makes progression readable. Codes must be agreed before anyone enters data, and the evidence column and key make the grid checkable before it goes out.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "In a law degree's map, the outcome \"Negotiate a settlement on behalf of a client\" is ticked only in two optional final-year courses: Mediation and Commercial Disputes. Students must choose one of four optional courses.",
              prompt: "What does this mean for coverage?",
              options: [
                "Coverage is adequate if both options run every year and have spaces.",
                "Coverage is complete as long as most students choose one of those two courses.",
                "Coverage is not guaranteed: learners on the other two options never meet it.",
                "Optional courses should be removed from the map, since they distort coverage.",
              ],
              answer: 2,
              feedback: [
                "Availability is not the same as every learner meeting the outcome.",
                "Coverage is a promise to every learner, not most of them.",
                "Correct: some routes miss the outcome entirely, so the team must fix those routes or add the outcome elsewhere.",
                "Optional courses belong on the map; they just need to be marked and checked by route.",
              ],
              explain: "An outcome is covered only if every route through the programme develops it. Optional courses need route-by-route checks.",
            },
            {
              type: "single",
              prompt: "Why do the Larkmoor team decide to replace ticks with stage codes?",
              options: [
                "Ticks cannot show how far each course takes an outcome",
                "Stage codes show which courses assess each outcome and how heavily",
                "The university's quality regulations do not allow tick maps",
                "Stage codes are quicker for busy course leads to fill in",
              ],
              answer: 0,
              feedback: [
                "Correct: a tick only says an outcome appears, not how far the course takes it.",
                "Codes show the stage reached, not assessment weighting.",
                "Nothing in the example mentions a regulation.",
                "Stage codes take more thought, not less; they are worth it because they show progression.",
              ],
              explain: "Tick maps show presence, not progression. Stage codes record how far each course takes each outcome.",
            },
          ],
          takeaways: [
            "Order rows as learners take courses, label columns briefly with a full-text key, and allow one code per cell.",
            "Tick maps show only presence; they cannot show progression towards mastery.",
            "Coverage is a promise to every learner, so check optional courses route by route.",
            "Fix the matrix structure before collecting data.",
          ],
        },
        {
          id: "irm-coding",
          title: "Introduced, Reinforced, Mastered",
          objectives: [
            "Apply written decision rules to code course descriptions as Introduced, Reinforced, Mastered or blank",
            "Distinguish a code based on learner performance and evidence from one based on teaching time",
            "Resolve a contested code by referring to the decision rules and the evidence",
          ],
          body: `A widely used coding scheme for curriculum maps records how far each course takes each outcome in three stages: **Introduced**, **Reinforced** and **Mastered**, usually abbreviated to I, R and M. A blank cell means the course does not address the outcome. Some programmes use other labels, such as Introduced, Developed and Mastered, or a numeric scale from 1 to 3. The labels matter much less than the written rules behind them.

## The codes and their decision rules

A **decision rule** is a test that tells a coder which code to give. Without written rules, one course lead's "Reinforced" is another's "Mastered", and the map measures people's optimism rather than the curriculum.

| Code | Meaning | Decision rule: code it only if… |
|---|---|---|
| (blank) | The course does not address the outcome | The outcome is not explicitly taught, practised or assessed. A passing mention, a reading or an optional extra does not count |
| I, Introduced | Learners are taught the outcome explicitly at a basic level | The course teaches it and gives at least one practice task, at a basic level and with support. Any assessment is formative or low-stakes |
| R, Reinforced | Learners practise the outcome again, with less support | Learners practise it in a more complex or varied context than before and receive feedback. It may be assessed, but not yet at the full programme standard |
| M, Mastered | Learners demonstrate the outcome at programme standard | A summative assessment in this course requires the whole outcome, performed independently, at the standard the programme outcome states |

Three further rules keep the map consistent:

1. **One code per cell: the highest stage the course reaches.** If a course introduces and reinforces an outcome, code R.
2. **When in doubt between two codes, choose the lower and add a note.** Disputed cells are discussed, not argued away.
3. **M must name its assessment.** If nobody can point to the summative task, the code is not M.

## Worked example: a culinary diploma

:::example Saltmarsh Culinary Institute's costed menu outcome
Saltmarsh Culinary Institute (fictional) runs a two-year diploma. One programme outcome reads: "Plan, cost and produce a menu for a live service, meeting a target food cost."

| Course | What happens | Code | Reason |
|---|---|---|---|
| Kitchen Foundations (Y1) | Tutor demonstrates costing one dish; learners cost two dishes in class with a worked template | I | Explicit teaching at a basic level, supported practice, no summative assessment |
| Pastry (Y1) | Costing is mentioned in one lecture | blank | A mention is not teaching or practice |
| Restaurant Operations (Y2) | Learners plan and cost a three-course menu; tutor gives written feedback | R | Further practice in a more complex task, with feedback, not yet assessed at standard |
| Final Service Project (Y2) | Learners plan, cost and cook a menu for a public service, assessed against the food-cost target | M | Summative, whole outcome, independent, at programme standard |

One cell is disputed. The Food Science lead wants M, because the end-of-course exam includes a question on calculating food cost. The team checks the rule: M requires the whole outcome, performed at programme standard. One calculation question assesses a small part of it. The cell is recorded as R with a note, and the lead is satisfied, because the note records the exam question as useful reinforcement.
:::

## Misconception: "M means the topic is taught in depth"

Course leads often code M where they spend the most teaching time: "We give menu costing four weeks, so we must master it." Teaching time describes the teacher's effort, not the learner's performance. A course can spend four weeks on a topic and never ask learners to perform the outcome independently, in which case the honest code is R or even I. Codes describe what learners do and what evidence exists, which is why the rules above are written in terms of practice, feedback and assessment.

## In practice

Teams usually print the decision rules on the same page as the blank map, so that everyone codes with the rules in front of them. Where a programme uses a different scheme, such as I/D/M or a 1 to 3 scale, the same approach applies: write a rule for each level in terms of learner performance and evidence. Some teams allow combined codes such as "I/R" in a cell. That records more detail but makes analysis harder, so agree it in advance if you need it.`,
          keyTerms: [
            { term: "I/R/M coding", definition: "Recording whether each course Introduces, Reinforces or Masters each outcome." },
            { term: "Decision rule", definition: "A written test that tells a coder which code to give a cell." },
            { term: "Highest-stage rule", definition: "Recording only the highest stage a course reaches for an outcome, so each cell holds one code." },
          ],
          exercise: {
            type: "reflect",
            title: "Code a small map and log a dispute",
            prompt: `A psychology degree has three programme outcomes:

            - **PO1** Conduct and report an original small-scale research project, justifying the methods used.
            - **PO2** Communicate research findings to non-specialist audiences in writing and speech.
            - **PO3** Work ethically with research participants and data.

            The course descriptions are:

            - **Research Skills (year 1):** lectures and a guided exercise on choosing between interviews and surveys, with a practice proposal marked for feedback only. An online ethics unit ends with a practice task: anonymising a small dataset, with automatic feedback.
            - **Academic Communication (year 1):** learners write a blog post summarising a published study for the public, with tutor feedback; it is worth 20% of the course grade. One reading covers the ethics of reporting research.
            - **Methods in Practice (year 2):** learners design and pilot a survey on a new topic and get written feedback on their methods. A tutor must approve their ethics form before the pilot. They present their results in a five-minute talk with peer feedback only.
            - **Group Project (year 2):** groups design and run a study and submit one group report, which is marked summatively. Each learner also submits a marked individual reflection on the ethical issues the group met.
            - **Dissertation (year 3):** an individual project, designed, run and written up with a justification of the methods, marked summatively. The marking scheme includes the ethics application. Learners also present an individual poster, which is assessed, at a public open day.

            1. Code the 5 × 3 grid with I, R, M or blank, using the lesson's decision rules.
            2. For each cell, write the rule that decided it in a few words, and name the assessment for every M.
            3. Log one disputed cell: the two codes someone could argue for, the rule that settles it, and your decision or "refer to the workshop".`,
            guidance: `A strong answer:

            - **Every code follows a written rule.** Readings and passing mentions are left blank; I needs teaching plus practice with low-stakes assessment; R needs further practice in a new context with feedback; M needs a named summative task requiring the whole outcome, done independently.
            - **One code per cell**, the highest stage the course reaches.
            - **Group work does not earn M** for an individual outcome.
            - **Doubt is resolved downwards with a note**, not argued away.
            - **The dispute log is specific**: the cell, both positions, the rule and the outcome.`,
            modelAnswer: `| Course | PO1 | PO2 | PO3 |
            |---|---|---|---|
            | Research Skills (Y1) | I: taught, practice proposal, feedback only | blank: not addressed | I: taught, practice task, automatic feedback |
            | Academic Communication (Y1) | blank | I (note): basic practice with tutor support; 20% may not be "low-stakes" | blank: a reading does not count |
            | Methods in Practice (Y2) | R: new topic, written feedback | R: spoken, new context, peer feedback | R: real ethics form with tutor approval |
            | Group Project (Y2) | R: summative, but a group report | blank | R: marked reflection, but not ethical practice |
            | Dissertation (Y3) | **M: dissertation** | **M: assessed open-day poster** | **M: ethics application in the dissertation marking scheme** |

            **Disputed cell: Group Project, PO1.** The course lead argues M because the report is marked summatively. The decision rule says M requires the whole outcome performed independently, and one group report cannot show that for each learner. Decision: R, with a note that an individual methods justification would make M possible.

            **Also flagged:** Academic Communication, PO2. A 20% assessment is arguably not low-stakes, but the task is basic, supported practice. It meets neither the R rule (a more complex or varied context than before) nor the M rule, so the code is I with a note. I would ask the workshop to agree a threshold for "low-stakes".`
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A course lead wants to code M for the outcome \"Present a clinical case to a multidisciplinary team\". Her course spends six weeks on presentation skills, but the only summative assessment is a written exam.",
              prompt: "Using the decision rules, what is the right code?",
              options: [
                "M, because six weeks is a substantial amount of teaching time.",
                "M, because the exam might include a question about presenting.",
                "Blank, because the course's main focus is on something else.",
                "R at most, because no summative task requires learners to present.",
              ],
              answer: 3,
              feedback: [
                "Teaching time describes the teacher's effort, not evidence of learner performance.",
                "A written exam cannot require learners to present to a team; M must name a summative task that requires the whole outcome.",
                "The course does teach and practise presenting, so blank understates it.",
                "Correct: practice with feedback supports R, but without a summative presentation the cell cannot be M.",
              ],
              explain: "M requires a named summative assessment of the whole outcome at programme standard. Teaching time alone never justifies M.",
            },
            {
              type: "single",
              prompt: "A course introduces an outcome in week 2 and reinforces it with feedback in week 9. Under the highest-stage rule, what goes in the cell?",
              options: [
                "I",
                "R",
                "R with an I written in brackets",
                "Leave it blank and explain in the notes",
              ],
              answer: 1,
              feedback: [
                "I understates how far the course takes the outcome.",
                "Correct: one code per cell, the highest stage reached, which is R.",
                "One cell takes one code, the highest stage reached. A second code in brackets is hard to count or check.",
                "The course clearly addresses the outcome, so a blank would be wrong.",
              ],
              explain: "The highest-stage rule records one code per cell: the furthest the course takes the outcome.",
            },
          ],
          takeaways: [
            "I, R and M record how far a course takes an outcome; a blank means it is not addressed.",
            "Write decision rules in terms of learner practice, feedback and assessment, not teaching time.",
            "Record one code per cell, choose the lower code when in doubt, and make every M name its summative assessment.",
          ],
        },
        {
          id: "collecting-map-data",
          title: "Collecting data and setting evidence standards",
          objectives: [
            "Choose between a survey, a workshop and a document review for collecting map data in a given situation",
            "Write an evidence standard that states what documentation supports each code",
            "Plan a calibration exercise that checks whether coders apply the decision rules consistently",
          ],
          body: `A map is only as good as its data, and the data comes from people. How you collect it decides whether the codes describe the curriculum or describe how each course lead felt on the afternoon they filled in the form.

## Three ways to collect map data

| Method | How it works | Strengths | Weaknesses |
|---|---|---|---|
| Survey | Each course lead completes a form for their own courses | Fast to send; reaches part-time and remote staff; easy to repeat | Self-report inflates codes; leads interpret rules differently; no discussion of disputed cells |
| Workshop | The team codes together, course by course, with the map on screen | Disagreements surface and get resolved; shared understanding grows | Needs everyone in the room for hours; loud voices can dominate |
| Document review | A designer codes from course handbooks, assessment briefs and rubrics | Grounded in evidence; independent of optimism | Documents may be out of date; misses what happens in class |

Most mature teams combine them. A common pattern is to pre-fill a draft map by document review, send each course lead their rows to check, and then hold a shorter workshop that deals only with disputed or surprising cells.

## Evidence standards

Decision rules say which code to give. An **evidence standard** says what must exist to support that code, so that anyone can check it. A simple standard looks like this:

| Code | Evidence required |
|---|---|
| I | A named session, week or resource where the outcome is taught, and a named practice task |
| R | A named practice task in a harder or new context, and a record that feedback is given |
| M | A named summative assessment, with the rubric criterion or marking guidance that addresses the outcome |

The evidence notes column in the matrix records these references: "Assessment 2 brief, criterion 3", not "assessed somewhere".

## Calibration

Even with written rules, coders drift apart. **Calibration** checks agreement before the full map is coded. Choose three sample courses. Ask four or five people to code them independently, using the rules and the evidence. Compare the results cell by cell, discuss every disagreement, and tighten the wording of any rule that caused it. Repeat until disagreements are rare and explainable. Calibration takes an hour or two and saves far more time later.

## Worked example: an architectural technology diploma

:::example Fenwick Polytechnic's first attempt and second attempt
Fenwick Polytechnic (fictional) runs a three-year diploma in architectural technology with 14 course leads, several of them part-time practitioners. The first attempt used a survey. Within a week the results were in, and the map showed every outcome mastered in at least four courses. One lead had coded M in every cell of his row. Another had left her whole row blank because she was unsure what the codes meant.

The second attempt changed method. The team first spent an hour calibrating on three courses, which exposed a disagreement about whether a group project could count as M for an individual outcome. The team added a rule: M requires individual evidence of the outcome. A designer then pre-filled the map from course handbooks and assessment briefs using the refined rules, recording an evidence reference for every code. Course leads checked their rows, and a two-hour workshop went on the 30 or so cells where they disagreed with the pre-fill. The finished map had far fewer Ms, and every one of them named its assessment.
:::

## Misconception: "A survey is the fastest way to get an accurate map"

Surveys are the fastest way to get a complete map. They are rarely the fastest way to get an accurate one. Self-reported codes tend to drift upwards, because course leads naturally want their courses to look important, and nobody reconciles different readings of the rules. The time saved in collection is lost in cleaning, chasing and arguing later, or worse, in decisions based on false coverage. If you must use a survey, attach the decision rules, require an evidence reference for every code, and follow up with a short calibration.

## In practice

Designers often run mapping data collection as a small project with a timeline: decision rules, calibration, pre-fill, checks by course leads, a workshop on disputed cells, then sign-off. Keeping a log of disputed cells and how they were resolved is good practice; it explains the map to reviewers and to the next programme leader.`,
          keyTerms: [
            { term: "Evidence standard", definition: "An agreement about which documents or artefacts must support each code." },
            { term: "Calibration", definition: "Several people code the same sample independently, compare results and refine the rules until they agree." },
            { term: "Document review", definition: "Coding a map from course handbooks, assessment briefs and rubrics rather than from self-report." },
          ],
          exercise: {
            type: "match",
            title: "Choose the right collection practice",
            prompt: "Match each data collection practice to the situation where it helps most.",
            pairs: [
              ["Online survey to each course lead", "A first quick picture of a large programme taught by part-time staff on several sites"],
              ["Facilitated mapping workshop", "A team that needs to resolve disputed codes and agree what they mean together"],
              ["Document review of handbooks, briefs and rubrics", "Pre-filling a draft map grounded in evidence before course leads check it"],
              ["Calibration on three sample courses", "Testing whether different coders apply the decision rules in the same way"],
              ["Evidence notes column with document references", "Letting a reviewer verify any code without having to ask the course lead"],
            ],
            explain:
              "Surveys reach many people quickly but need checking. Workshops resolve disagreement. Document review grounds codes in evidence. Calibration tests consistency between coders. Evidence references make each code verifiable later.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A programme leader has three weeks to map a 20-course programme before a review. She plans to email a form to course leads and use whatever comes back.",
              prompt: "Which plan is most likely to give an accurate map in the time available?",
              options: [
                "Send the form without the decision rules, to keep it short and simple for busy staff.",
                "Send leads the decision rules and a blank row each, then merge the returns without a workshop.",
                "Wait until after the review, then map the whole programme properly with everyone next year.",
                "Pre-fill from assessment briefs, have leads check rows, resolve disputes in a workshop.",
              ],
              answer: 3,
              feedback: [
                "Without rules, leads will interpret codes differently and the map will need extensive cleaning.",
                "Rules help, but unchecked self-coding tends to drift upwards and disputes stay hidden.",
                "The review still needs a map; a combined method fits the time available.",
                "Correct: document pre-fill grounds the codes, the rules keep checks consistent, and the workshop resolves disagreements quickly.",
              ],
              explain: "Combining document review, checks by course leads and a short workshop balances speed with accuracy.",
            },
            {
              type: "single",
              prompt: "During calibration, two coders give different codes to the same group project: one codes M, the other R. What should happen next?",
              options: [
                "Record the lower code, add a note and move on without changing the rules",
                "Accept the code given by the more senior of the two coders",
                "Discuss it and, if a rule caused it, rewrite that rule",
                "Remove the group project from the map to avoid the dispute",
              ],
              answer: 2,
              feedback: [
                "Taking the lower code is right when in doubt, but if a rule caused the dispute, it needs rewriting.",
                "Seniority does not resolve an ambiguous rule; the next coder will hit the same problem.",
                "Correct: calibration exists to find and fix ambiguous rules before the full map is coded.",
                "The project is real teaching and assessment; it belongs on the map.",
              ],
              explain: "Disagreements in calibration reveal ambiguous rules. Fixing the rule makes every later code more consistent.",
            },
          ],
          takeaways: [
            "Surveys are fast but inflate codes; workshops resolve disagreement; document review grounds codes in evidence. Combine them.",
            "An evidence standard says what documentation supports each code, and the evidence column records it.",
            "Calibrate on a small sample before coding the whole programme, and rewrite any rule that causes disagreement.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario:
              "A map row reads: Research Skills (year 1): PO1 I, PO2 blank. Fieldwork (year 2): PO1 R, PO2 I. Dissertation (year 3): PO1 M, PO2 R. PO1 is research; PO2 is public communication.",
            prompt: "What does reading down the PO2 column show?",
            options: [
              "PO2 is never taken to mastery in the three courses shown",
              "PO2 is introduced repeatedly without any reinforcement",
              "PO2 is assessed at programme standard before it is introduced",
              "PO2 is missing from two of the three courses, so it is a gap",
            ],
            answer: 0,
            feedback: [
              "Correct: the column goes blank, I, R, with no M, so check whether any course should take it to mastery.",
              "There is one I, followed by an R.",
              "No M appears, so nothing comes before its introduction.",
              "A blank in year 1 is normal. PO2 appears later, but stops at R.",
            ],
            explain: "Read each column in teaching order and ask whether it reaches M.",
          },
          {
            type: "single",
            prompt: "A tick map shows the outcome \"Lead a team through a project\" ticked in five of a programme's twelve courses. What can you conclude?",
            options: [
              "The outcome is mastered by all learners by the end of the programme",
              "The outcome is over-taught and should be cut from three courses",
              "It appears in five courses, but you cannot tell if any reaches mastery",
              "The outcome is taught and assessed in five different courses",
            ],
            answer: 2,
            feedback: [
              "Ticks do not show mastery, and they say nothing about individual learners.",
              "Five ticks might be one introduction and four reinforcements, which could be healthy.",
              "Correct: ticks show presence only, not how far each course takes the outcome.",
              "A tick does not distinguish teaching from assessment.",
            ],
            explain: "Tick maps cannot show progression or assessment. Stage codes such as I, R and M are needed for that.",
          },
          {
            type: "scenario",
            scenario:
              "A course spends one session introducing negotiation and then sets a summative role-play in which each learner negotiates a contract alone, assessed against the programme's negotiation rubric at final-year standard.",
            prompt: "Under the lesson's decision rules, how should the cell be coded?",
            options: [
              "I, because there is only one teaching session before the role-play",
              "R, because learners practise negotiating in a role-play that is marked with a rubric",
              "Blank, because a single session is too little teaching to count",
              "M: the summative role-play requires it at programme standard",
            ],
            answer: 3,
            feedback: [
              "The highest-stage rule records the furthest stage the course reaches, which here is the summative task.",
              "The role-play is summative and at programme standard, so it goes beyond reinforcement.",
              "The course clearly teaches and assesses the outcome.",
              "Correct: M depends on the assessment evidence, not teaching time. The team may still question whether one session prepares learners well enough.",
            ],
            explain: "M requires a summative assessment of the whole outcome at programme standard. Whether the preparation is enough is a separate question the map helps raise.",
          },
          {
            type: "multi",
            prompt: "Which of these belong in an evidence standard for curriculum map codes? Select all that apply.",
            options: [
              "For M, the summative task and the rubric criterion that judges the outcome",
              "For any code, the number of hours the course lead spends preparing the topic",
              "For R, a named practice task in a harder context, with feedback recorded",
              "For any code, the course lead's confidence in the code, rated out of ten",
            ],
            answers: [0, 2],
            feedback: [
              "Yes: M must point to the assessment and criterion that show the outcome.",
              "No: preparation time describes the teacher's effort, not learner evidence.",
              "Yes: R needs evidence of further practice and feedback.",
              "No: confidence is self-report, which is exactly what evidence standards are meant to replace.",
            ],
            explain: "Evidence standards name the documents or artefacts that support a code, focused on learner practice, feedback and assessment.",
          },
          {
            type: "order",
            prompt: "Put these steps of a combined data collection process in order.",
            items: [
              "Write the decision rules and evidence standard",
              "Calibrate the rules on three sample courses and refine their wording",
              "Pre-fill a draft map of every course from handbooks, briefs and rubrics, using the refined rules",
              "Send each course lead their rows to check against the rules",
              "Hold a workshop on disputed cells and record how each was resolved",
            ],
            explain: "Rules come first so that everything else uses them. Calibration tests and tightens them before the full map is coded, the pre-fill applies the refined rules to every course, course leads check their rows, and the workshop resolves what remains.",
          },
          {
            type: "fill",
            prompt: "An exercise in which several people code the same sample courses independently, compare their codes and refine the rules until they agree is called ____.",
            accept: ["calibration", "a calibration", "calibration exercise", "a calibration exercise"],
            explain: "Calibration finds ambiguous rules before the full map is coded, which makes every later code more consistent.",
          },
          {
            type: "single",
            prompt: "A digital marketing diploma's map shows the outcome \"Plan a paid advertising campaign within a budget\" coded R or M only in two optional courses. What should the team do?",
            options: [
              "Nothing, because two courses already take the outcome to R or M",
              "Make sure every route includes a course taking it to M",
              "Add another option that also takes the outcome to M",
              "Delete the outcome, since it is only taught in optional courses",
            ],
            answer: 1,
            feedback: [
              "Learners who take neither option never reach the outcome.",
              "Correct: coverage must hold for every route, so routes without the outcome need fixing.",
              "Learners who choose neither of the mastery options would still miss it. Every route needs one.",
              "The outcome may be important; the fix is to reach it on every route, not to drop it.",
            ],
            explain: "Coverage is a promise to every learner. Outcomes carried only by optional courses must be checked route by route.",
          },
        ],
      },
    },
    {
      id: "analysing-coverage-and-sequence",
      title: "Analysing coverage and sequence",
      summary: "Read a map for gaps, redundancy and overload, check that outcomes are introduced before they are mastered, treat prerequisites as a dependency graph, and optionally automate the checks in JavaScript.",
      lessons: [
        {
          id: "gaps-redundancy-overload",
          title: "Reading a map for gaps, redundancy and overload",
          objectives: [
            "Identify gaps, redundancy and overload by reading the columns and rows of a coded map",
            "Explain why an overloaded row can hide gaps elsewhere in the map",
            "Distinguish a healthy blank cell from a genuine curriculum gap",
          ],
          body: `A coded map is evidence. Analysis turns it into findings a team can act on. Most of the important patterns can be read by eye, as long as you know where to look: columns tell you about outcomes, and rows tell you about courses.

## Patterns to look for

| Pattern | Where you see it | What it may mean | First question to ask |
|---|---|---|---|
| Empty column | An outcome with no codes at all | A true gap, or an outcome nobody needs | Is this outcome still a promise we intend to keep? |
| No M in a column | Codes stop at I or R | Learners are never asked to demonstrate the outcome at programme standard | Where should the summative evidence come from? |
| Repeated I | Several courses all code I | No progression: learners keep starting again | Can later courses build on the first introduction? |
| Many Ms | Three or more courses code M | Repeated assessment at the same standard, or inflated codes | Does each M add new evidence, or repeat the same task? |
| Long blank stretch | I early, M late, nothing between | Skills fade before learners must demonstrate them | Where could reinforcement fit in between? |
| Overloaded row | One course codes most or all outcomes, often several Ms | Inflated codes, or a course trying to do too much | Can this course really develop and assess all of these? |
| Empty row | A course with no codes | The course serves no programme outcome | Why does the course exist, or which outcome is missing? |

**Gap** and **redundancy** are column findings. **Overload** is a row finding. Read the rows first, because an overloaded row can hide problems in the columns.

## Worked example: an online MBA

:::example Open Pathways Business School's part-time MBA
Open Pathways Business School (fictional) runs a part-time online MBA of eight courses, one per term. Its seven outcomes are: PO1 strategic analysis, PO2 financial decision-making, PO3 leading people, PO4 marketing, PO5 data-informed decisions, PO6 ethical leadership and PO7 communicating with senior audiences.

| Course | Term | PO1 | PO2 | PO3 | PO4 | PO5 | PO6 | PO7 |
|---|---|---|---|---|---|---|---|---|
| Management Foundations | 1 | I | I | I | | I | I | I |
| Accounting for Managers | 2 | | R | | | I | | |
| Leading People | 3 | R | M | M | M | M | M | M |
| Marketing Management | 4 | | | | I | | | R |
| Corporate Finance | 5 | | M | | | R | | |
| Data and Decisions | 6 | | R | | | I | | |
| Operations | 7 | R | M | | | | | |
| Strategy Capstone | 8 | M | | R | | | | M |

**Rows first.** Leading People codes M for six of seven outcomes, including marketing and finance. Its course lead confirms that the only summative task is a reflective essay on leadership. After applying the decision rules, the row becomes: PO1 blank, PO3 R, PO6 R, PO7 R, everything else blank. PO3 drops to R because writing about leading people is not leading them.

**Then columns.** With the overload removed, four problems appear that the inflated row had been hiding:

1. **PO6 ethical leadership** now has I and R but no M. It is a mastery gap.
2. **PO5 data-informed decisions** is introduced three times (terms 1, 2 and 6), reinforced once and never mastered. It shows both redundancy and a gap.
3. **PO4 marketing** has only an introduction in term 4. Learners meet it once and are never asked to demonstrate it.
4. **PO3 leading people** has I in term 1 and R in terms 3 and 8, but no M. It is a second mastery gap.

PO2 finance has M in two courses. The team checks whether both tasks add new evidence: Corporate Finance assesses investment appraisal and Operations assesses cost control, so both stay, recorded as complementary evidence.
:::

## Misconception: "Every blank cell is a gap"

New mappers often try to fill the grid, treating every blank as a weakness. A healthy map has plenty of blanks. Not every course should touch every outcome, and a course that addresses two outcomes well is better than one that claims seven. A gap is a column finding: an outcome that, across the whole programme, lacks introduction, reinforcement or mastery. A blank in one cell is just a course doing its own job.

## In practice

Teams usually present analysis as a short list of findings, each with the pattern, the evidence from the map and the question it raises, rather than as a marked-up grid. Findings are prompts for discussion with the course leads concerned, not verdicts. Sometimes the map is wrong and the course is fine; sometimes the course needs to change. Either way, the conversation improves the curriculum or the map, and often both.`,
          keyTerms: [
            { term: "Curriculum gap", definition: "An outcome that, across the whole programme, lacks introduction, reinforcement or mastery." },
            { term: "Redundancy", definition: "The same outcome repeated at the same stage in several courses without added depth." },
            { term: "Outcome overload", definition: "A course claiming more outcomes, or more mastery, than it can plausibly develop and assess." },
          ],
          exercise: {
            type: "reflect",
            title: "Read a map and report three findings",
            prompt: `This is a coded map for a three-stage marketing programme.

            | Course | Stage | PO1 | PO2 | PO3 | PO4 | PO5 | PO6 |
            |---|---|---|---|---|---|---|---|
            | Study Skills | 1 | I | | I | | | I |
            | Intro to Marketing | 1 | I | I | | | | |
            | Business Communication | 1 | I | | I | | | |
            | Consumer Behaviour | 2 | R | R | R | | | |
            | Digital Channels | 2 | | R | | I | | |
            | Brand Management | 2 | | | | | | |
            | Marketing Analytics | 3 | R | | R | R | | |
            | Capstone Campaign | 3 | M | M | R | M | | M |

            Write three findings for the programme team. For each one:

            1. Name the pattern, such as a gap, redundancy or overload.
            2. Give the cell evidence: the courses, outcomes and codes.
            3. Write the first question you would ask the team, rather than a conclusion.

            Then say which finding you would raise first, and why.`,
            guidance: `A strong answer:

            - **Each finding cites cells**, for example "PO5: no codes in any course", not "some outcomes are weak".
            - **Patterns are named correctly**: an empty column, a column with no M, repeated I, a long blank stretch, an overloaded row or an empty row.
            - **Questions are open**, because a pattern is a prompt, not a verdict. An empty row may be a missing outcome rather than a pointless course.
            - **The priority is justified** by the risk to learners or to a promise the programme makes, such as an outcome that is never assessed.`,
            modelAnswer: `1. **Empty column (gap): PO5** has no codes in any course. *Question:* is PO5 still a promise we intend to keep, and if so, which course should introduce it?
            2. **No M (gap): PO3** reaches R in Consumer Behaviour, Marketing Analytics and the Capstone, but no course assesses it at programme standard. *Question:* where should the summative evidence for PO3 come from?
            3. **Repeated I (redundancy): PO1** is coded I in all three stage 1 courses. *Question:* can Intro to Marketing and Business Communication build on Study Skills' introduction instead of starting again?

            Other patterns I would note: Brand Management is an empty row, PO6 has a long blank stretch from stage 1 to the Capstone, and the Capstone carries four Ms.

            **Raise first:** PO5 and PO3, because the programme promises outcomes that no assessment currently demonstrates; that affects every graduate and any accreditation review.`
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A programme map shows a capstone course coding M for all eight programme outcomes. The capstone's only summative task is a 20-minute presentation marked against a single holistic grade.",
              prompt: "What should the analyst do first?",
              options: [
                "Check which outcomes the presentation evidences, recode the rest, then reread.",
                "Accept all eight M codes and start analysing the columns for gaps.",
                "Change all eight codes to R until the capstone is next reviewed.",
                "Add M codes to other final-year courses for the same eight outcomes.",
              ],
              answer: 0,
              feedback: [
                "Correct: an inflated row hides gaps, so it is checked and corrected before the columns are analysed.",
                "Capstones often integrate several outcomes, but a single holistic grade on one presentation is unlikely to evidence all eight.",
                "Blanket recoding is as unevidenced as blanket M. Check each outcome against the task.",
                "Adding codes elsewhere without evidence spreads the inflation instead of fixing it.",
              ],
              explain: "Overloaded rows hide gaps. Check them against the evidence first, then read the columns.",
            },
            {
              type: "single",
              prompt: "In the corrected MBA map, why is PO5 (data-informed decisions) both a redundancy finding and a gap?",
              options: [
                "It is coded M in too many courses across the programme",
                "Introduced three times, and no course takes it to M",
                "It appears only in optional courses that some learners skip",
                "It is still coded in the overloaded Leading People row",
              ],
              answer: 1,
              feedback: [
                "After correction, PO5 has no M at all.",
                "Correct: repeated introductions show redundancy, and the missing M is a gap.",
                "All eight MBA courses are core.",
                "After correction, Leading People no longer codes PO5.",
              ],
              explain: "A column can show more than one pattern. Repeated Is show no progression; a missing M shows a mastery gap.",
            },
          ],
          takeaways: [
            "Read rows first for overload, because inflated rows hide gaps; then read columns for gaps and redundancy.",
            "A gap is a column finding about an outcome across the whole programme, not a blank in one cell.",
            "Present findings as questions for the course leads concerned, with the evidence from the map.",
          ],
        },
        {
          id: "map-data-coverage-and-gaps",
          title: "From matrix to data: coverage and gaps",
          objectives: [
            "Represent a curriculum map as structured data with consistent codes",
            "Compute a coverage profile for each outcome and list the outcomes never coded M",
            "Explain when automated checks add value over reading a map by eye",
          ],
          body: `Reading a map by eye works well for an eight-course programme. It works less well for a forty-course programme with several routes, or when you need to rerun the same checks every time a course changes. At that point it helps to treat the map as data and let a short program, or a spreadsheet formula, do the counting.

## A map as data

The grid you have been drawing translates directly into a structure that code can read. Each course is a key, and its value lists the outcomes it addresses with their codes. Blank cells are simply left out.

\`\`\`json
{
  "Business Foundations": { "PO1": "I", "PO2": "I", "PO4": "I" },
  "Data for Decisions": { "PO2": "R", "PO3": "I" },
  "Marketing Practice": { "PO1": "R", "PO4": "R" },
  "Final Project": { "PO1": "M", "PO2": "M", "PO3": "R" }
}
\`\`\`

Before any analysis, clean the data. Codes must use exactly the agreed values, here the capital letters I, R and M. Course names must be spelled the same way everywhere. A stray lowercase "m" or a course called "Final project" in one place and "Final Project" in another will quietly produce wrong answers.

## Two basic checks

The **coverage profile** of an outcome is the set of stages that appear for it anywhere in the programme. In the data above, PO1 has the profile I, R, M: complete. PO3 has I, R: no mastery. An outcome that appears nowhere has no profile at all.

The simplest gap check follows from the profile: **which outcomes are never coded M?** In the data above, with five programme outcomes, the answer is PO3, PO4 and PO5. PO5 never appears in the data, which is easy to miss when you only look at what is there. That is why the gap check needs the full list of programme outcomes, not just the map.

## Worked example: checking a cyber security diploma

:::example Merrowgate Institute's cyber security diploma
Merrowgate Institute of Technology (fictional) runs a two-year diploma in cyber security with 22 courses across three routes. The map lives in a spreadsheet maintained by the programme administrator. Every term, two or three courses change, and the programme leader wants to know at once whether any outcome has lost its mastery evidence.

The team exports the spreadsheet as data in the shape above and runs two checks. The coverage check shows that PO7, "Respond to a security incident following an agreed playbook", now has the profile I, R. The gap check confirms it: PO7 is never coded M. The reason is a recent change: the incident-response simulation that used to be summative was made formative to reduce assessment load. Nobody had connected that decision to the programme outcome. The finding goes to the next programme meeting with a clear question: where should PO7's summative evidence come from now?
:::

## You do not need code to do this

Everything above can be done in a spreadsheet. With codes in a grid, a formula such as =COUNTIF(B2:B23,"M") counts the M codes in one outcome's column, and a zero flags a gap. Conditional formatting can shade I, R and M cells in different colours so patterns stand out. The optional exercise below does the same checks in JavaScript, for those who want to automate them. If you do not code, read the prompt and the hints to see the logic, and skip the exercise without penalty.

## Misconception: "Automation will find the problems for us"

Automated checks are fast and consistent, but they only count codes. They cannot tell whether a code is honest, whether two Ms repeat the same task, or whether an outcome still matters. A program will happily report full coverage for a map full of inflated Ms. Run checks to find where to look, then look: open the evidence, talk to the course lead, and decide. The judgement stays with people.

## In practice

Teams that maintain maps over years usually keep the data in one place, such as a spreadsheet, a database or a curriculum management system, and rerun the same checks whenever a course changes. A short script or a saved set of formulas turns a once-a-year mapping exercise into a routine check that catches problems like Merrowgate's before learners meet them.`,
          keyTerms: [
            { term: "Coverage profile", definition: "For one outcome, the set of stages (I, R, M) that appear anywhere in the programme." },
            { term: "Gap check", definition: "Listing the programme outcomes that are never coded M, using the full outcome list rather than only the outcomes in the map." },
            { term: "Data cleaning", definition: "Making codes and names consistent before analysis so that counts are correct." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Optional: compute coverage and find gaps",
            prompt: `**Optional, for learners who write some JavaScript.** If you don't code, read the hints and the solution to see how the checks work, or skip this exercise. Nothing later depends on it.

A map is an object whose keys are course names. Each value is an object whose keys are outcome ids and whose values are the codes \`"I"\`, \`"R"\` or \`"M"\`. Blank cells are left out. For example:

\`\`\`javascript
{ "Course A": { "PO1": "I", "PO2": "R" }, "Course B": { "PO1": "M" } }
\`\`\`

Write two functions.

1. \`coverage(map)\` returns an object with one key for each outcome that appears anywhere in the map. Each value is an array of the stages present for that outcome, each listed once, always in the order \`"I"\`, \`"R"\`, \`"M"\`. For the example above, \`coverage\` returns \`{ PO1: ["I", "M"], PO2: ["R"] }\`.
2. \`findGaps(map, outcomes)\` takes the map and an array of all the programme's outcome ids. It returns an array of the outcomes that no course codes \`"M"\`, in the same order as \`outcomes\`. Outcomes that never appear in the map count as gaps.

The starter includes a sample map and outcome list you can use to try your functions. Keep the sample data as given: some tests use it.`,
            starter: `const MAP = {
  "Business Foundations": { PO1: "I", PO2: "I", PO4: "I" },
  "Data for Decisions": { PO2: "R", PO3: "I" },
  "Marketing Practice": { PO1: "R", PO4: "R" },
  "Final Project": { PO1: "M", PO2: "M", PO3: "R" },
};
const OUTCOMES = ["PO1", "PO2", "PO3", "PO4", "PO5"];
const STAGES = ["I", "R", "M"];

function coverage(map) {
  // 1. Make an empty object to collect the codes seen for each outcome.
  // 2. Loop over each course, then over each outcome in that course's row,
  //    and record the code.
  // 3. For each outcome, keep only the STAGES that were seen, in STAGES order.
  return {};
}

function findGaps(map, outcomes) {
  // Keep the outcomes whose coverage profile does not include "M".
  return [];
}

console.log(coverage(MAP));
console.log(findGaps(MAP, OUTCOMES));`,
            solution: `const MAP = {
  "Business Foundations": { PO1: "I", PO2: "I", PO4: "I" },
  "Data for Decisions": { PO2: "R", PO3: "I" },
  "Marketing Practice": { PO1: "R", PO4: "R" },
  "Final Project": { PO1: "M", PO2: "M", PO3: "R" },
};
const OUTCOMES = ["PO1", "PO2", "PO3", "PO4", "PO5"];
const STAGES = ["I", "R", "M"];

function coverage(map) {
  const seen = {};
  for (const course of Object.keys(map)) {
    const row = map[course];
    for (const outcome of Object.keys(row)) {
      if (!seen[outcome]) seen[outcome] = [];
      seen[outcome].push(row[outcome]);
    }
  }
  const result = {};
  for (const outcome of Object.keys(seen)) {
    result[outcome] = STAGES.filter((stage) => seen[outcome].includes(stage));
  }
  return result;
}

function findGaps(map, outcomes) {
  const profile = coverage(map);
  return outcomes.filter((outcome) => !(profile[outcome] || []).includes("M"));
}

console.log(coverage(MAP));
console.log(findGaps(MAP, OUTCOMES));`,
            tests: [
              { name: "coverage lists I, R and M for a complete outcome", check: "JSON.stringify(coverage(MAP).PO1) === JSON.stringify(['I', 'R', 'M'])" },
              { name: "coverage reports a partial profile", check: "JSON.stringify(coverage(MAP).PO4) === JSON.stringify(['I', 'R'])" },
              { name: "coverage always orders stages I, R, M", check: "JSON.stringify(coverage({ A: { PO1: 'M' }, B: { PO1: 'I' } }).PO1) === JSON.stringify(['I', 'M'])" },
              { name: "coverage lists each stage only once", check: "JSON.stringify(coverage({ A: { PO1: 'R' }, B: { PO1: 'R' } }).PO1) === JSON.stringify(['R'])" },
              { name: "coverage includes only outcomes that appear in the map", check: "Object.keys(coverage(MAP)).length === 4 && coverage(MAP).PO5 === undefined" },
              { name: "findGaps lists outcomes never coded M, in list order", check: "JSON.stringify(findGaps(MAP, OUTCOMES)) === JSON.stringify(['PO3', 'PO4', 'PO5'])" },
              { name: "findGaps returns an empty array when every outcome is mastered", check: "JSON.stringify(findGaps({ A: { PO1: 'M', PO2: 'M' } }, ['PO1', 'PO2'])) === JSON.stringify([])" },
            ],
            hints: [
              "Object.keys(map) gives the course names. For each course, map[course] is that course's row, and Object.keys(row) gives the outcomes it codes.",
              "Collect every code you see in an object such as seen = {}. Before pushing to seen[outcome], create the array if it does not exist yet: if (!seen[outcome]) seen[outcome] = [];",
              "To get the stages in the right order without duplicates, filter the STAGES array rather than sorting what you collected: STAGES.filter((stage) => seen[outcome].includes(stage)).",
              "For findGaps, call coverage(map) once, then use outcomes.filter(...). An outcome that never appears has no entry, so use (profile[outcome] || []) before calling .includes(\"M\").",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A programme administrator runs a gap check on the map data and reports: \"No gaps: every outcome in the map has at least one M.\" The programme has nine outcomes, but only eight appear in the data.",
              prompt: "What has gone wrong?",
              options: [
                "Nothing: if an outcome is missing from the data, it does not need checking.",
                "The check should have flagged any outcome with fewer than two M codes.",
                "The administrator should have read the map by eye instead of using a check.",
                "The check must start from all nine outcomes; the missing one is the worst gap.",
              ],
              answer: 3,
              feedback: [
                "An outcome missing from the data is not taught or assessed anywhere, which is the most serious gap.",
                "One M is enough to show mastery. The problem is which outcomes the check looked at.",
                "Automation is fine here; it just needs the right input.",
                "Correct: a gap check needs the full outcome list, because an outcome with no codes never appears in the map data.",
              ],
              explain: "Outcomes with no codes are absent from the map data, so a gap check must start from the full list of programme outcomes.",
            },
            {
              type: "single",
              prompt: "An automated check reports full coverage: every outcome has I, R and M somewhere. What is the best next step?",
              options: [
                "Spot-check the evidence behind M codes and find overloaded rows",
                "Report to the programme team that the programme has no gaps or other problems",
                "Delete the I codes, since mastery is all that matters in the end",
                "Run the same automated check again on the same data to confirm it",
              ],
              answer: 0,
              feedback: [
                "Correct: automation shows where to look; people still check evidence and judge.",
                "Counting codes cannot show whether they are accurate; inflated codes produce exactly this result.",
                "Introduction and reinforcement are what make mastery possible; they matter.",
                "Running the same count twice gives the same answer; it does not test the codes.",
              ],
              explain: "Automated checks count codes. Judgement about whether the codes are honest stays with people and the evidence.",
            },
          ],
          takeaways: [
            "A map translates directly into data: each course lists the outcomes it codes, and blanks are left out.",
            "Clean codes and names before analysis, and start gap checks from the full list of programme outcomes.",
            "Spreadsheet formulas or a short script can rerun checks whenever a course changes.",
            "Automation shows where to look; it cannot judge whether codes are honest.",
          ],
        },
        {
          id: "mastery-before-introduction",
          title: "Sequence: mastery before introduction",
          objectives: [
            "Identify outcomes that a map shows mastered in an earlier course than the one where they are introduced",
            "Diagnose likely causes of a sequence error, such as a reordered course or a missing entry requirement",
            "Check a map's sequence in a given course order, by eye or with an optional script",
          ],
          body: `Coverage asks whether each stage appears. Sequence asks whether the stages appear in an order that can work. A column with I, R and M looks complete, but if the M comes first, learners are asked to demonstrate an outcome at programme standard before anyone has taught it.

## Sequence patterns

Sort the map's rows into the order learners take courses, then read each column from top to bottom.

| Pattern | Example column, top to bottom | Why it matters |
|---|---|---|
| M before I | M, blank, I, R | Learners are assessed at programme standard before they are taught |
| R before I | R, I, M | "Practice with less support" happens before first teaching |
| I after M | I, R, M, I | The outcome is introduced again after mastery, which is either redundancy or a sign the mastery evidence is weak |
| I and M in parallel courses | I and M in two courses in the same term | Order within the term decides whether this works; the map alone cannot tell |

The first pattern is the most serious, and the easiest to check: for each outcome, find the earliest course coded I and the earliest course coded M. If the M comes first, there is a sequence error.

## Common causes

Sequence errors rarely come from bad design. They usually come from change:

- **A course moved.** A timetable change or restructure moves a course to a different stage, and the courses that depended on it are not updated.
- **Rows sorted wrongly.** The map lists courses alphabetically or by code, so the order on screen is not the order learners experience.
- **A wrong code.** A course coded I is really R, because the real introduction happens earlier, often in a course nobody coded.
- **An unstated entry requirement.** The outcome is assumed from prior learning, such as a school qualification. If that is intended, add a row for entry requirements so the map shows it.

## Worked example: a teacher education degree

:::example Fernhollow University's primary education degree
Fernhollow University (fictional) runs a three-year degree for trainee primary teachers. Last year, to ease first-year workload, the course Assessment for Learning moved from year 1 term 1 to year 2 term 1. The map, sorted by stage, now reads like this for two outcomes.

| Course | Stage | PO2 Use assessment information to adapt teaching | PO4 Plan a sequence of lessons |
|---|---|---|---|
| Foundations of Teaching | Y1 T1 | | I |
| School Placement 1 | Y1 T3 | M | R |
| Assessment for Learning | Y2 T1 | I | |
| School Placement 2 | Y2 T3 | R | M |
| Professional Practice 3 | Y3 | M | R |

PO4 is fine: I, R, M in order. PO2 has a sequence error. School Placement 1 assesses PO2 at programme standard in year 1, but learners now meet it for the first time in year 2. Trainees on placement were being judged on a skill that had been moved out of their reach.

The team considers three fixes: move Assessment for Learning back, recode Placement 1 so that it assesses PO2 only at a first-year standard, or bring a short introduction to PO2 into Foundations of Teaching. They choose the third, which keeps the workload reduction, and recode Placement 1 as R with a year-1 criterion.
:::

## Misconception: "If the column has I, R and M, the outcome is fine"

Coverage and sequence are different checks. A column can contain all three stages and still be unworkable, because the order is wrong. It is easy to stop after the coverage check, see a complete profile and move on. Always read each column top to bottom in learner order as a separate step, and recheck sequence whenever a course moves.

## In practice

Programme teams typically run a sequence check whenever a course changes stage, a new route is added or a course is withdrawn. The optional exercise below automates the M-before-I check, using the map data from the previous lesson plus a list of courses in learner order. In a spreadsheet you can do the same by sorting the rows by stage and scanning each column, or by recording the stage number of the first I and first M for each outcome and comparing them.`,
          keyTerms: [
            { term: "Sequence error", definition: "An outcome mastered in an earlier course than the one where it is introduced, or met in another unworkable order." },
            { term: "Learner order", definition: "The order in which learners actually take courses, which the map's rows must follow for sequence checks." },
            { term: "Entry requirement row", definition: "A row added to a map to show outcomes deliberately assumed from prior learning." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Optional: find outcomes mastered before they are introduced",
            prompt: `**Optional, for learners who write some JavaScript.** If you don't code, read the hints and the solution to follow the logic, or skip this exercise.

The map uses the same shape as before: course name, then outcome id, then a code \`"I"\`, \`"R"\` or \`"M"\`. For example:

\`\`\`javascript
{ "Course A": { "PO1": "I", "PO2": "R" }, "Course B": { "PO1": "M" } }
\`\`\`

The keys of the map are **not** in learner order. Instead, \`courseOrder\` is an array of every course name in the order learners take them.

Write \`sequenceProblems(map, courseOrder)\`. It returns an array of the outcomes for which the earliest course coded \`"M"\` comes **before** the earliest course coded \`"I"\` in \`courseOrder\`.

- Only flag an outcome if it has at least one \`"I"\` and at least one \`"M"\`. (Outcomes mastered but never introduced are a different check.)
- Ignore \`"R"\` codes.
- Return the outcomes in alphabetical order, using \`.sort()\`.

The starter includes a map based on Fernhollow University's map from the lesson. Keep the sample data as given: some tests use it.`,
            starter: `const FERNHOLLOW = {
  "Professional Practice 3": { PO1: "M", PO2: "M", PO3: "R" },
  "Foundations of Teaching": { PO1: "I", PO3: "I" },
  "School Placement 1": { PO2: "M", PO3: "R" },
  "Assessment for Learning": { PO2: "I", PO4: "I" },
  "School Placement 2": { PO4: "M", PO1: "R" },
};
const ORDER = [
  "Foundations of Teaching",
  "School Placement 1",
  "Assessment for Learning",
  "School Placement 2",
  "Professional Practice 3",
];

function sequenceProblems(map, courseOrder) {
  // 1. Walk through courseOrder, keeping each course's position (0, 1, 2...).
  // 2. Record the position of the FIRST "I" and the FIRST "M" for each outcome.
  // 3. Flag outcomes that have both, where the first "M" comes before the first "I".
  return [];
}

console.log(sequenceProblems(FERNHOLLOW, ORDER));`,
            solution: `const FERNHOLLOW = {
  "Professional Practice 3": { PO1: "M", PO2: "M", PO3: "R" },
  "Foundations of Teaching": { PO1: "I", PO3: "I" },
  "School Placement 1": { PO2: "M", PO3: "R" },
  "Assessment for Learning": { PO2: "I", PO4: "I" },
  "School Placement 2": { PO4: "M", PO1: "R" },
};
const ORDER = [
  "Foundations of Teaching",
  "School Placement 1",
  "Assessment for Learning",
  "School Placement 2",
  "Professional Practice 3",
];

function sequenceProblems(map, courseOrder) {
  const firstI = {};
  const firstM = {};
  courseOrder.forEach((course, position) => {
    const row = map[course] || {};
    for (const outcome of Object.keys(row)) {
      if (row[outcome] === "I" && firstI[outcome] === undefined) firstI[outcome] = position;
      if (row[outcome] === "M" && firstM[outcome] === undefined) firstM[outcome] = position;
    }
  });
  const problems = [];
  for (const outcome of Object.keys(firstM)) {
    if (firstI[outcome] !== undefined && firstM[outcome] < firstI[outcome]) {
      problems.push(outcome);
    }
  }
  return problems.sort();
}

console.log(sequenceProblems(FERNHOLLOW, ORDER));`,
            tests: [
              { name: "finds the Fernhollow sequence error", check: "JSON.stringify(sequenceProblems(FERNHOLLOW, ORDER)) === JSON.stringify(['PO2'])" },
              { name: "uses courseOrder, not the order of the map's keys", check: "JSON.stringify(sequenceProblems(FERNHOLLOW, ORDER.slice().reverse())) === JSON.stringify(['PO1', 'PO2', 'PO4'])" },
              { name: "ignores outcomes that are mastered but never introduced", check: "JSON.stringify(sequenceProblems({ A: { PO1: 'M' } }, ['A'])) === JSON.stringify([])" },
              { name: "ignores R codes", check: "JSON.stringify(sequenceProblems({ A: { PO1: 'R' }, B: { PO1: 'I' }, C: { PO1: 'M' } }, ['A', 'B', 'C'])) === JSON.stringify([])" },
              { name: "compares the earliest I with the earliest M", check: "JSON.stringify(sequenceProblems({ A: { PO3: 'I' }, B: { PO3: 'M' }, C: { PO3: 'I' } }, ['A', 'B', 'C'])) === JSON.stringify([])" },
              { name: "returns problems in alphabetical order", check: "JSON.stringify(sequenceProblems({ A: { PO5: 'M', PO2: 'M' }, B: { PO5: 'I', PO2: 'I' } }, ['A', 'B'])) === JSON.stringify(['PO2', 'PO5'])" },
            ],
            hints: [
              "courseOrder.forEach((course, position) => { ... }) gives you each course name with its position: 0 for the first course, 1 for the second, and so on.",
              "Inside the loop, const row = map[course] || {}; gives that course's codes. Loop over Object.keys(row) to see each outcome and its code.",
              "Keep two objects, firstI and firstM. Only record a position if none is recorded yet: if (row[outcome] === \"I\" && firstI[outcome] === undefined) firstI[outcome] = position;",
              "After the loop, go through the outcomes in firstM. Push an outcome if firstI[outcome] !== undefined and firstM[outcome] < firstI[outcome]. Finally return problems.sort().",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A programme map is sorted alphabetically by course name. The analyst reads each column top to bottom and finds no outcomes with M above I.",
              prompt: "Can the analyst conclude there are no sequence errors?",
              options: [
                "Yes, because every column has been read from top to bottom.",
                "Yes, as long as every outcome has an I somewhere in its column.",
                "No, because sequence checks only work on tick maps, not coded ones.",
                "No, because alphabetical order is not the order learners take courses.",
              ],
              answer: 3,
              feedback: [
                "Reading every column in the wrong order proves nothing about sequence.",
                "Having an I somewhere does not show that it comes before the M in learner order.",
                "Sequence checks need stage codes; tick maps cannot show sequence at all.",
                "Correct: sequence depends on the order learners take courses, so the rows must follow that order.",
              ],
              explain: "A sequence check reads each column in learner order. Any other row order gives meaningless results.",
            },
            {
              type: "single",
              prompt: "A map shows an outcome on basic algebra coded M in a first-term course and never coded I. The programme requires a school mathematics qualification for entry. What is the best way to record this?",
              options: [
                "Add an entry requirement row: it is assumed from prior learning",
                "Delete the M, because nothing can be mastered in the first term of a programme",
                "Code I in the first-term course instead, even though it assesses at programme standard",
                "Leave it as it is, because sequence checks ignore outcomes with no I",
              ],
              answer: 0,
              feedback: [
                "Correct: an entry requirement row makes the assumption visible and checkable.",
                "The course may genuinely assess the outcome; the issue is showing where the earlier learning comes from.",
                "Coding I would misrepresent what the course does.",
                "The automated check skips it, but the team still needs the map to explain where the outcome was introduced.",
              ],
              explain: "When learning is deliberately assumed from before the programme, an entry requirement row records that assumption.",
            },
          ],
          takeaways: [
            "Sequence is a separate check from coverage: read each column top to bottom in learner order.",
            "M before I is the most serious sequence error; R before I and I after M also deserve questions.",
            "Most sequence errors come from change, such as a moved course, so recheck sequence after every restructure.",
          ],
        },
        {
          id: "prerequisite-chains",
          title: "Prerequisite chains as a dependency graph",
          objectives: [
            "Represent a programme's prerequisites as a directed graph and identify cycles",
            "Check whether a timetable respects every prerequisite and find the longest prerequisite chain",
            "Judge whether a prerequisite is justified by outcomes in the map",
          ],
          body: `Prerequisites are the rules that say one course must be completed before another can start. Each rule is small, but together they form a structure that decides how learners can move through a programme, how long the shortest route is, and what happens when someone fails or joins late. The clearest way to see that structure is as a graph.

## Prerequisites as a graph

Draw each course as a **node** and each prerequisite as an arrow, or **directed edge**, from the earlier course to the later one: "Intro Accounting → Financial Accounting 2" means Intro Accounting must come first. Follow the arrows and you trace a **prerequisite chain**.

A workable prerequisite structure must be a **directed acyclic graph**, or DAG: a set of one-way arrows with no route that leads back to where it started. If following the arrows can bring you back to a course, there is a **cycle**, and no learner can ever satisfy it. The simplest cycle is two courses that each require the other.

Any order in which every course comes after all of its prerequisites is called a **topological order**. A DAG always has at least one; a graph with a cycle has none. Your timetable must be one of these orders.

## Four checks

1. **No cycles.** Follow every chain. If you return to a course, the rules are impossible.
2. **The timetable respects every arrow.** For each prerequisite, the earlier course must run in an earlier stage.
3. **The longest chain fits.** The longest chain sets the minimum number of stages a learner needs. Check it against the programme length, and especially against part-time routes, where learners take fewer courses per stage.
4. **Each prerequisite is justified.** A prerequisite should exist because the earlier course builds an outcome the later course genuinely needs. The map shows whether it does.

## Worked example: a part-time accounting degree

:::example Thornbury University's part-time accounting degree
Thornbury University (fictional) offers its accounting degree part-time, with learners taking two courses per term. A review lists the prerequisites:

| Course | Prerequisites |
|---|---|
| Intro Accounting | none |
| Business Maths | none |
| Financial Accounting 2 | Intro Accounting |
| Management Accounting | Intro Accounting, Business Maths |
| Advanced Financial Reporting | Financial Accounting 2, Management Accounting |
| Audit and Assurance | Advanced Financial Reporting |
| Business Law | Corporate Tax |
| Corporate Tax | Business Law |

The checks find three problems.

- **A cycle.** Business Law requires Corporate Tax, and Corporate Tax requires Business Law. A catalogue edit had added the reverse rule by mistake. Nobody could enrol in either course without special permission, which advisers had been granting quietly every term.
- **A long chain.** Intro Accounting → Financial Accounting 2 → Advanced Financial Reporting → Audit and Assurance is four courses long, so it needs at least four terms. That fits the part-time route, but a learner who fails Intro Accounting in their first term loses a term on every later course in the chain.
- **An unjustified link.** The map shows that Management Accounting needs only the costing and budgeting outcomes from Intro Accounting, not anything from Business Maths beyond what the entry requirement already covers. Removing the Business Maths prerequisite lets learners move Business Maths to a later term, and means those who postpone it are no longer delayed on Management Accounting.
:::

## Misconception: "More prerequisites protect standards"

Adding a prerequisite feels like a safe way to make sure learners are ready. Each one has a cost, though. It lengthens chains, delays learners who fail or join mid-year, and makes part-time and flexible routes harder to build. A prerequisite protects standards only when the later course genuinely needs an outcome the earlier course builds. Use the map to check that, and remove the rest. Where readiness matters but a full prerequisite is too blunt, a short diagnostic task or a recommended preparation resource often does the job.

## In practice

Prerequisite rules usually live in a student records system or course catalogue, separately from the curriculum map, which is why they drift apart. Teams that review both together catch cycles, unjustified links and over-long chains before learners hit them. Advisers and timetablers are useful people to involve: they know which rules cause the most exceptions.`,
          keyTerms: [
            { term: "Directed acyclic graph (DAG)", definition: "Nodes joined by one-way arrows with no route that leads back to its start." },
            { term: "Cycle", definition: "A route through the arrows that returns to its starting course, making the prerequisites impossible to satisfy." },
            { term: "Topological order", definition: "Any order of courses in which every course comes after all of its prerequisites." },
            { term: "Prerequisite chain", definition: "A series of courses in which each must be completed before the next." },
          ],
          exercise: {
            type: "match",
            title: "Graph terms in curriculum language",
            prompt: "Match each graph idea to what it means in a programme's prerequisite structure.",
            pairs: [
              ["Node", "A course in the programme"],
              ["Directed edge", "A rule that one course must be completed before another"],
              ["Cycle", "Two or more courses that each, directly or indirectly, require the other"],
              ["Topological order", "A timetable in which every course runs after all its prerequisites"],
              ["Longest path", "The minimum number of stages a learner needs to reach the final course in a chain"],
              ["Node with no incoming edges", "A course that a learner can take on entry, with no prerequisites"],
            ],
            explain:
              "Courses are nodes and prerequisite rules are directed edges. A cycle makes enrolment impossible. A topological order is a valid timetable. The longest path sets the minimum length of a route, and nodes with no incoming edges are entry-level courses.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A data science programme lists these prerequisites: Statistics 1 before Machine Learning; Machine Learning before Data Ethics; Data Ethics before Statistics 1.",
              prompt: "What is the problem?",
              options: [
                "The chain is too long, so part-time learners cannot finish it.",
                "Data Ethics should not have any prerequisites of its own.",
                "The rules form a cycle, so no order of courses can satisfy them.",
                "Machine Learning should come first, before Statistics 1.",
              ],
              answer: 2,
              feedback: [
                "Length is not the fault here. The rules loop back, so no learner can start.",
                "That might be a sensible fix, but it does not name the problem.",
                "Correct: following the arrows returns to Statistics 1, so there is no valid order.",
                "Any order fails, because each course waits for another in the loop.",
              ],
              explain: "A prerequisite structure must be a directed acyclic graph. A cycle means no topological order exists.",
            },
            {
              type: "single",
              prompt: "Why does the longest prerequisite chain matter more for part-time learners?",
              options: [
                "Part-time learners take prerequisites in a different order",
                "A long chain can stretch their slower route beyond the time available",
                "The longest chain decides the tuition fees that part-time learners pay",
                "Part-time routes rarely include the final course in a prerequisite chain",
              ],
              answer: 1,
              feedback: [
                "Part-time learners follow the same rules. The difference is how many terms a chain takes.",
                "Correct: with fewer courses per stage, and each link taking at least one stage, a delay early in the chain pushes back everything after it.",
                "Fees are not determined by prerequisite structure.",
                "Part-time learners usually need the same final courses as everyone else.",
              ],
              explain: "The longest chain sets a minimum route length. Learners with fewer courses per stage, or who must repeat a course, feel that constraint most.",
            },
          ],
          takeaways: [
            "Prerequisites form a directed graph; a workable structure must have no cycles.",
            "A valid timetable is a topological order; check it against every arrow.",
            "The longest chain sets the minimum route length, which matters most for part-time and delayed learners.",
            "Keep only prerequisites justified by outcomes the later course genuinely needs.",
          ],
          resources: [
            { title: "Directed acyclic graph (Wikipedia)", url: "https://en.wikipedia.org/wiki/Directed_acyclic_graph", note: "Definition, cycles and topological ordering" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario:
              "A gap check runs outcomes.filter((po) => !rows.some((r) => r.codes[po])) over a map. PO3 has codes I and R in two courses and no M.",
            prompt: "Why does the check not report PO3 as a problem?",
            options: [
              "It only finds outcomes with no code at all, not ones missing M",
              "It only reads the first row that contains a code for each outcome",
              "It treats I and R together as equivalent to a single M code",
              "It skips any outcome that appears in fewer than three courses",
            ],
            answer: 0,
            feedback: [
              "Correct: any non-empty code satisfies the test, so a mastery check must compare with M.",
              "The some method checks rows until one has a code; it does not limit which outcomes are tested.",
              "The code never compares code values, so it has no idea of equivalence.",
              "Nothing in the expression counts courses.",
            ],
            explain: "A check answers only the question it encodes. To find mastery gaps, test for r.codes[po] === 'M'.",
          },
          {
            type: "scenario",
            scenario:
              "A nursing degree's map, sorted by stage, shows this column for \"Administer medicines safely\": Year 1 Fundamentals of Care: I. Year 1 Placement 1: blank. Year 2 Pharmacology: I. Year 2 Placement 2: blank. Year 3 Placement 3: M.",
            prompt: "Which finding best describes this column?",
            options: [
              "Redundancy and no reinforcement: two introductions, then nothing until M.",
              "A sequence error between the Year 2 Pharmacology I and the Year 3 Placement M.",
              "Overload of this outcome across the five courses in the column.",
              "A sound progression from introduction in Year 1 to mastery at the Year 3 placement.",
            ],
            answer: 0,
            feedback: [
              "Correct: two introductions and no reinforcement mean learners keep starting again and never practise with less support before being assessed.",
              "Both introductions come before the M, so the order is not the problem.",
              "Overload is a row finding about one course claiming too much.",
              "Having I and M is not enough; the column lacks reinforcement and repeats the introduction.",
            ],
            explain: "Reading a column for patterns: repeated I without R shows redundancy and missing progression, even when M is present.",
          },
          {
            type: "multi",
            prompt: "A first-year course codes M for nine of a programme's ten outcomes. Which actions should come before analysing the columns? Select all that apply.",
            options: [
              "Check each M against the course's summative assessments and their rubrics",
              "Recode cells that do not meet the decision rules",
              "Sort the courses by the number of M codes each one claims",
              "Ask the course lead which outcomes it genuinely assesses",
              "Remove the course from the map until its lead agrees to recode it",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Yes: an overloaded row must be checked against evidence before it can be trusted.",
              "Yes: correcting the inflated row reveals the gaps it was hiding.",
              "That ranks courses but does not show whether the doubtful codes are supported.",
              "Yes: the course lead's knowledge, tested against the evidence, is how the row gets corrected.",
              "No: the course belongs on the map; its codes are the problem.",
            ],
            explain: "Overloaded rows hide gaps, so they are checked and corrected against the evidence before columns are analysed.",
          },
          {
            type: "single",
            prompt: "A gap check that lists \"outcomes never coded M\" needs which input besides the map itself?",
            options: [
              "The full list of programme outcomes, including any with no codes",
              "The number of credits each course carries in the programme",
              "The names of the course leads who supplied each row",
              "The order in which learners take the courses, stage by stage and term by term",
            ],
            answer: 0,
            feedback: [
              "Correct: outcomes with no codes are missing from the map data, so the check must start from the full list.",
              "Credits matter for overload judgements, not for a mastery gap check.",
              "Names do not affect which outcomes are never mastered.",
              "Course order matters for sequence checks, not for coverage or gap checks.",
            ],
            explain: "A gap check compares the full outcome list with the codes in the map. Course order is needed only for sequence checks.",
          },
          {
            type: "order",
            prompt: "Put these steps for checking a programme's prerequisite structure in a logical order.",
            items: [
              "List every prerequisite as an arrow from the earlier course to the later one",
              "Follow the arrows to check for cycles",
              "Find the longest chain of prerequisites",
              "Compare that chain with the number of stages in each route, especially part-time ones",
              "Use the map to confirm each prerequisite is justified by an outcome the later course needs",
            ],
            explain: "You need the arrows before you can follow them, and a cycle makes chain length meaningless, so cycles are checked first. You must find the longest chain before you can compare it with each route. Justification comes last because it uses the map to question rules that are otherwise workable.",
          },
          {
            type: "fill",
            prompt: "A prerequisite structure with no route that leads back to its starting course is called a directed ____ graph.",
            accept: ["acyclic", "acyclic graph", "acyclic (dag)"],
            explain: "A directed acyclic graph (DAG) has one-way arrows and no cycles, so at least one valid order of courses exists.",
          },
          {
            type: "scenario",
            scenario:
              "After a restructure, a hospitality degree's map shows the outcome \"Manage a food service shift\" coded M in a year-1 placement and I in a year-2 course on operations management. The rows are sorted by stage.",
            prompt: "What is the most likely cause, and the first thing to check?",
            options: [
              "The placement's M is inflated; recode it to R and close the finding.",
              "The outcome is too difficult for year 1; remove it from the programme.",
              "The operations course is now redundant; delete it from year 2.",
              "A course probably moved in the restructure; check what ran where before.",
            ],
            answer: 3,
            feedback: [
              "It may be inflated, but the restructure is the change to check, and recoding without evidence hides the cause.",
              "The outcome may be important; the problem is the order learners meet it.",
              "The operations course is where the outcome is introduced, so deleting it would make things worse.",
              "Correct: sequence errors usually come from change, so start with what moved.",
            ],
            explain: "M before I is a sequence error, and the most common cause is a course moving stage without its dependants being updated.",
          },
        ],
      },
    },
    {
      id: "mapping-assessment",
      title: "Mapping assessment",
      summary: "Map where each outcome is actually assessed rather than merely taught, spot assessment bunching across a term, and use signature and capstone assessments to complete the chain of evidence.",
      lessons: [
        {
          id: "assessment-map",
          title: "Taught versus assessed: the assessment map",
          objectives: [
            "Build an assessment map that links each summative task to the programme outcomes its criteria address",
            "Compare a curriculum map with an assessment map to find outcomes that are taught but not assessed, or assessed but not taught",
            "Identify assessment tasks whose form does not match the outcome they claim to assess",
          ],
          body: `A curriculum map records what courses claim to do. An **assessment map** records what learners are actually required to show. The two often differ, and the difference matters: a programme's promise to its graduates is only as strong as the evidence it collects.

## A short recap

[Aligning Practice and Assessment](#/course/aligning-practice-and-assessment) taught constructive alignment: outcomes, practice and assessment should all target the same performance, and an alignment matrix checks this inside one course. The assessment map applies the same idea across a whole programme.

## The template

| Assessment task | Course | Week due | Weight in course | Individual or group | PO1 | PO2 | PO3 | PO4 |
|---|---|---|---|---|---|---|---|---|
| Task name and type | Course name | Week number | Percentage | Individual | Criterion that addresses the outcome | | | |

Each row is one **summative** task. Each cell names the rubric criterion or marking guidance that addresses the outcome. If you cannot name a criterion, leave the cell blank: a task that "touches on" an outcome without judging it does not give evidence for it.

## Comparing the two maps

Lay the assessment map beside the curriculum map and look for four situations:

| Situation | What it means | Typical fix |
|---|---|---|
| Taught and assessed | The outcome is developed and evidenced | None needed; check the form matches the outcome |
| Taught but never assessed | Learners practise it, but nobody checks it at programme standard | Add a criterion to an existing summative task, or make one task summative |
| Assessed but not taught | Learners are judged on something no course prepares them for | Add teaching and practice before the task, or change the task |
| Assessed in the wrong form | A criterion exists, but the task cannot show the performance | Redesign the task so it requires the outcome's performance |

## Worked example: an early years diploma

:::example Brindlecombe College's early childhood education diploma
Brindlecombe College (fictional) runs a two-year diploma for early years practitioners. Its curriculum map codes PO3, "Observe, record and interpret children's development", as M in Placement 2. The programme leader builds an assessment map and compares the two.

| Assessment task | Course | Weight | PO3 Observe and interpret development | PO5 Plan play-based learning |
|---|---|---|---|---|
| Reflective journal | Placement 2 | 100% | (blank: the rubric judges professional values only) | |
| Written exam | Child Development | 60% | Criterion 2: describe stages of development | Question 4: name three types of play |
| Activity plan and delivery | Curriculum and Play | 50% | | Criterion 1: plan; criterion 3: deliver and evaluate |

Three findings follow.

1. **PO3 is taught but not assessed at mastery.** Placement 2 develops observation, but its only summative task, a reflective journal, has no criterion on observation records. The observation portfolio learners build is formative. The team makes the portfolio summative and adds a criterion on interpreting development.
2. **The exam assesses PO3 in the wrong form.** Describing stages of development is recall; the outcome asks learners to observe and interpret a real child. The exam criterion is kept as useful evidence of knowledge but no longer counted as evidence for PO3.
3. **PO5 is well evidenced** by the activity plan and delivery. The exam question on types of play is recognised as background knowledge rather than evidence of planning.
:::

## Misconception: "If an outcome is taught, it is assessed"

Teams often assume that a course which teaches an outcome must also assess it, because the course has an assessment and the outcome is in the handbook. The assessment map regularly shows otherwise. Course assessments drift over time: a task is simplified, a criterion is dropped, a portfolio becomes formative. Each change makes sense locally, but the programme can end up with outcomes nobody assesses. Treat teaching and assessment as separate claims and map them separately.

## In practice

Assessment maps are often requested in programme approval and accreditation, and they are useful for external examiners, who want to see where each outcome is judged. Designers usually build them from assessment briefs and rubrics rather than from course handbooks, because briefs and rubrics are what markers actually use. Keeping the assessment map next to the curriculum map, with the same column headings, makes comparison quick.`,
          keyTerms: [
            { term: "Assessment map", definition: "A map linking each summative task to the programme outcomes its criteria address." },
            { term: "Taught but not assessed", definition: "An outcome developed in courses but never judged at programme standard by any summative task." },
            { term: "Assessed but not taught", definition: "An outcome judged in a task without any course preparing learners for it." },
          ],
          exercise: {
            type: "classify",
            title: "Compare the curriculum and assessment maps",
            prompt: "Each item describes one outcome in a programme, comparing what is taught with what is assessed. Sort each by the situation it shows.",
            categories: ["Taught and assessed", "Taught but not assessed", "Assessed but not taught", "Assessed in the wrong form"],
            items: [
              { text: "Teamwork is practised in three courses and judged with a peer-and-tutor rubric in the year-3 group project", category: "Taught and assessed" },
              { text: "Client interviewing is practised in year 2 and assessed in a recorded year-3 interview against the programme rubric", category: "Taught and assessed" },
              { text: "Presentation skills are practised in four courses, but every summative task is a written essay or exam", category: "Taught but not assessed" },
              { text: "Lab safety is taught in year 1, and the only related task is an unmarked checklist", category: "Taught but not assessed" },
              { text: "The final project rubric has a criterion on budgeting, but no course teaches budgeting", category: "Assessed but not taught" },
              { text: "A year-2 exam includes a question on statistical software that no course uses", category: "Assessed but not taught" },
              { text: "The outcome \"Negotiate an agreement with a client\" is assessed only by a multiple-choice test on negotiation terms", category: "Assessed in the wrong form" },
              { text: "The outcome \"Write code that passes a test suite\" is assessed by an essay describing good coding practice", category: "Assessed in the wrong form" },
            ],
            explain:
              "Compare both maps for each outcome. Healthy outcomes are taught and then judged in a form that requires the performance. Outcomes practised but never judged lack evidence. Outcomes judged but never taught are unfair. Outcomes judged in a form that cannot show the performance give weak evidence.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A programme's curriculum map codes \"Lead a team meeting\" as M in a year-3 management course. The course's only summative task is a 2,000-word essay on leadership theories.",
              prompt: "What does the assessment map reveal, and what is the best fix?",
              options: [
                "It is assessed in the wrong form; add an observed meeting with a criterion.",
                "The M code is correct, because the essay is about leadership theory.",
                "The outcome is over-assessed and should be removed from the course.",
                "Keep the essay and add a criterion on how well it describes chairing a meeting.",
              ],
              answer: 0,
              feedback: [
                "Correct: an essay cannot show someone leading a meeting, so the task must change if the course is to claim M.",
                "Writing about leadership is a different performance from leading a meeting.",
                "The outcome is not over-assessed; it is not genuinely assessed at all.",
                "Describing how to lead a meeting is still not leading one.",
              ],
              explain: "An assessment gives evidence for an outcome only if its form requires the outcome's performance.",
            },
            {
              type: "single",
              prompt: "When building an assessment map, why should each cell name a rubric criterion rather than simply say \"yes\"?",
              options: [
                "Because external examiners require every criterion to be numbered and cross-referenced",
                "Because it shows the outcome is judged, and anyone can check",
                "Because it shows how much of the course mark the outcome carries",
                "Because a \"yes\" would count as a tick, which software cannot store",
              ],
              answer: 1,
              feedback: [
                "Examiners do value traceability, but the main reason is what the criterion shows.",
                "Correct: if nobody can name a criterion, the task does not give evidence for the outcome.",
                "A weight shows how much a task counts, not which criterion judges this outcome.",
                "Software can store ticks; the problem is that a tick is not evidence.",
              ],
              explain: "Naming the criterion makes each claim verifiable and stops tasks that merely touch on an outcome from being counted as evidence.",
            },
          ],
          takeaways: [
            "An assessment map records what learners must show; a curriculum map records what courses claim to teach.",
            "Each cell should name the criterion that judges the outcome; if none exists, the cell stays blank.",
            "Compare the two maps for outcomes taught but not assessed, assessed but not taught, and assessed in the wrong form.",
          ],
          resources: [
            { title: "Constructive alignment (Wikipedia)", url: "https://en.wikipedia.org/wiki/Constructive_alignment", note: "The principle behind matching assessment to outcomes" },
          ],
        },
        {
          id: "assessment-load-and-bunching",
          title: "Assessment load and bunching across a term",
          objectives: [
            "Build an assessment calendar for one stage of a programme from the assessment map",
            "Identify assessment bunching and its effects on learners, evidence quality and feedback",
            "Recommend changes that reduce bunching without weakening the evidence for programme outcomes",
          ],
          body: `Each course team plans its own assessments sensibly. Learners, though, take several courses at once, and they meet everyone's deadlines together. When several significant deadlines fall in the same short period, the result is **assessment bunching**. No single course causes it, so no single course can see it. A programme-level view can.

## The assessment calendar

Take the assessment map for one stage and rearrange it by week. Rows are courses, columns are weeks, and each cell shows a summative task with its weight.

| Course | Week 4 | Week 6 | Week 8 | Week 10 | Week 11 | Week 12 |
|---|---|---|---|---|---|---|
| Course name | | Task and weight | | | Task and weight | |

From the calendar, three simple measures help:

- **Deadlines per week**: how many summative tasks fall due.
- **Weight due per week**: the share of each course's marks that falls due, added across courses.
- **Estimated effort per week**: the hours learners are expected to spend preparing each task, spread over the weeks before it is due. These are estimates, so agree the assumptions with course leads and say what they are.

## Why bunching matters

Bunching does more than make learners busy. It changes the evidence. When four tasks fall in one week, learners ration their effort, and the work submitted shows what they could do in the time left, not what they can do. Extension requests rise, so deadlines scatter unpredictably. Feedback suffers too: if every task is due at the end of term, feedback arrives after learners have moved on, so it cannot improve the next task. And staff marking load bunches in the same weeks.

## Worked example: a first-year business term

:::example Wexcombe University's first term
Wexcombe University (fictional) runs a business management degree. In the first 12-week term, learners take four courses. The programme leader builds the calendar.

| Course | Week 6 | Week 8 | Week 10 | Week 11 | Week 12 |
|---|---|---|---|---|---|
| Principles of Management | | | | Essay 50% | Exam 50% |
| Business Accounting | Test 20% | | | | Exam 80% |
| Marketing Fundamentals | | | | Group report 60% | Presentation 40% |
| Academic and Professional Skills | | | Portfolio 70% | Reflection 30% | |

Seven of the eight summative tasks fall in weeks 10 to 12, and three are due in week 11 alone. Learners get almost no marked feedback before the end of term.

The course leads meet with the calendar on screen and agree four changes:

1. Principles of Management moves its essay to week 8, so the feedback helps learners prepare for the exam.
2. Marketing Fundamentals brings its group report forward to week 9, with feedback returned in week 11, and replaces the separate presentation with a short individual viva on the report in week 12, cutting preparation time without losing individual evidence.
3. Academic and Professional Skills splits its portfolio into two checkpoints, in weeks 6 and 10, with the reflection due with the second.
4. The programme publishes the calendar to learners at the start of term.

Week 11, which had three deadlines, now has none, and every course gives marked feedback before its final task. Week 12 still has three (two exams and the viva), so the team records it as a remaining pressure point to tackle next, for example by moving the Business Accounting exam into an assessment period.
:::

## Misconception: "Fewer, bigger assessments always reduce load"

Cutting the number of tasks seems like the obvious fix, and sometimes it helps. But replacing several small tasks with one large end-of-term task often makes bunching worse: the effort is the same or greater, it lands in the same weeks as everyone else's, the stakes rise, and learners lose the feedback that earlier tasks provided. The goal is a sensible distribution of effort and feedback across the term, not simply a smaller number. Look at timing, total effort and feedback together.

## In practice

Many programmes now publish an assessment calendar for each stage and review it before each term, often at a short meeting of the stage's course leads. Changes are cheapest when they are made before the term starts and before briefs are published. The calendar also helps personal tutors and learner support staff anticipate pressure points and plan around them.`,
          keyTerms: [
            { term: "Assessment bunching", definition: "Several significant deadlines falling in the same short period across courses taken together." },
            { term: "Assessment calendar", definition: "A view of one stage's summative tasks arranged by week, with weights." },
            { term: "Assessment load", definition: "The amount of assessment work learners face in a period, measured by deadlines, weight and estimated effort." },
          ],
          exercise: {
            type: "reflect",
            title: "Build a calendar and reduce the bunching",
            prompt: `A second-year spring term runs for 12 weeks. Learners take four courses.

| Course | Summative tasks |
|---|---|
| Research Methods | Report 50% (week 11), exam 50% (week 12) |
| Marketing | Campaign plan 40% (week 11), presentation 60% (week 12) |
| Finance | Test 30% (week 6), exam 70% (week 12) |
| Placement Preparation | Portfolio 100% (week 11) |

1. Build the assessment calendar, with courses as rows and weeks as columns.
2. Count the deadlines and add up the weight due in each busy week.
3. Propose two or three changes that reduce bunching and keep the evidence for each course.
4. Recount, and say what pressure remains.`,
            guidance: `A strong answer:

- **Shows the starting counts**, not only the calendar.
- **Moves or splits work** so effort and feedback are spread, without pushing everything later.
- **Keeps what each task proves**, or says what evidence replaces it.
- **Recounts every week** and names the pressure that is left.`,
            modelAnswer: `Before: week 6 has one deadline (30), week 11 has three (190) and week 12 has three (180). The total is 400, which is 100 for each course.

Changes:

- Placement Preparation splits its portfolio into two checkpoints: 40% in week 5 and 60% in week 9.
- Research Methods moves its report to week 8 and returns feedback by week 10.
- Marketing moves its campaign plan to week 7, so feedback informs the presentation.

After: week 5 (40), week 6 (30), week 7 (40), week 8 (50) and week 9 (60) have one deadline each. Week 11 has none. Week 12 still has three (180). The team should next ask whether the Finance exam can move into an assessment period.`,
          },
          check: [
            {
              type: "scenario",
              scenario:
                "Learner feedback on a first-year term says: \"Nothing for ten weeks, then everything at once.\" Each course lead says their own assessment schedule is reasonable.",
              prompt: "What should the programme team do first?",
              options: [
                "Ask each course lead to review their own schedule again carefully.",
                "Move each course's largest task one week earlier than it is now.",
                "Build one assessment calendar for the whole term across all courses.",
                "Cut one course from the term to reduce the number of deadlines.",
              ],
              answer: 2,
              feedback: [
                "Each schedule may be reasonable alone; the problem only appears when they are combined.",
                "Shifting every course together moves the cluster without spreading it, and nobody has yet seen it.",
                "Correct: bunching lives between courses, so it needs a programme-level view.",
                "This is a drastic step taken before the problem has even been described.",
              ],
              explain: "Bunching is invisible from inside one course. A term-wide calendar shows it and gives course leads a shared basis for changes.",
            },
            {
              type: "single",
              prompt: "Why does bunching weaken the evidence an assessment provides, not just learners' wellbeing?",
              options: [
                "Because markers cannot read so much work submitted in the same week of term",
                "Because bunched tasks are usually set shorter and made less demanding to compensate",
                "Because markers apply a more lenient standard in busy weeks",
                "Because rationed effort shows what learners managed, not what they can do",
              ],
              answer: 3,
              feedback: [
                "Marking load rises, but markers can still read the work.",
                "Bunched tasks are often large, not short.",
                "The problem is what the work can show: learners ration their effort, whatever standard markers apply.",
                "Correct: under heavy competing deadlines, performance reflects time pressure as much as capability.",
              ],
              explain: "Assessment evidence is only valid if it shows what learners can do. Bunching adds time pressure that distorts the evidence.",
            },
          ],
          takeaways: [
            "Bunching happens between courses, so only a programme-level assessment calendar reveals it.",
            "Bunching distorts evidence, delays feedback and concentrates marking load, as well as stressing learners.",
            "Fix distribution, effort and feedback together; fewer, bigger tasks can make bunching worse.",
          ],
        },
        {
          id: "signature-and-capstone-assessments",
          title: "Signature and capstone assessments",
          objectives: [
            "Distinguish a signature assessment from a capstone and explain the role of each in a programme's evidence",
            "Trace a programme outcome from course outcome to assessment task to rubric criterion to aggregated results",
            "Explain why a single overall capstone grade cannot show which programme outcomes have been achieved",
          ],
          body: `The assessment map shows where outcomes are judged. Two kinds of assessment deserve special attention, because they are designed at programme level and give the clearest evidence that programme outcomes are being met.

## Signature assessments

A **signature assessment** is a common task that every learner completes at a set point in the programme, designed by the programme team rather than one course lead, and scored with a shared rubric whose criteria map to named programme outcomes. It usually sits inside a course, but its design belongs to the programme.

Signature assessments solve a common problem. When five tutors teach parallel groups of the same course, each with their own task, the programme cannot compare results or say how learners are doing on an outcome. A shared task and rubric make the evidence comparable. Placed at checkpoints, such as the end of each year, signature assessments also show progression.

## Capstones

A **capstone** is a culminating course or project near the end of a programme, in which learners integrate several programme outcomes in one substantial piece of work, often for a real client or audience. Capstones are where many programmes place their M codes. Their strength is integration: learners show they can combine capabilities, as they will have to after graduating.

## The chain of evidence

For either kind of assessment to count as evidence for a programme outcome, every link in this chain must hold:

| Link | Question to check |
|---|---|
| Programme outcome | Is the outcome observable and stated at exit standard? |
| Course outcome | Which course outcome serves it in the course where the task sits? |
| Assessment task | Does the task require the outcome's performance? |
| Rubric criterion | Which criterion judges that performance, and at what standard? |
| Aggregated results | What do results on that criterion show across the cohort? |

The last link is what turns assessment into programme evidence. If results are recorded by criterion, the programme can see, across all learners, how well each outcome is being achieved.

## Worked example: an environmental science degree

:::example Granite Coast University's environmental science degree
Granite Coast University (fictional) runs a three-year environmental science degree with six programme outcomes. It uses two signature assessments and a capstone.

| Point | Task | Criteria mapped to programme outcomes |
|---|---|---|
| End of year 1 | Field notebook from a two-day survey | Criteria 1 and 2: PO2 collect field data accurately |
| End of year 2 | Data analysis report on a shared river dataset | Criteria 1 to 3: PO3 analyse environmental data |
| Year 3 capstone | Consultancy project for a local authority or charity | Criterion 1: PO1; criterion 2: PO3; criterion 3: PO5; criteria 4 and 5: PO6 communicate to non-specialists |

After the first full cohort, the team aggregates capstone results by criterion rather than by overall grade. Most learners score well on PO1 and PO3. PO6 is noticeably weaker: many reports are written for scientists, not for the client. The overall capstone grades looked healthy, because strong analysis made up for weak communication. Only the criterion-level view showed the problem.

The programme responds by adding a short non-specialist briefing to the year-2 signature report, so learners practise PO6 with feedback before the capstone.
:::

## Misconception: "A capstone grade proves all the programme outcomes"

A capstone that integrates six outcomes and produces one overall mark seems like strong evidence. It is weaker than it looks. An overall grade lets strength in one outcome compensate for weakness in another, so a learner can pass while falling short on an outcome the programme promises. It also tells the programme nothing about which outcome needs attention. Map each programme outcome to at least one capstone criterion, record results by criterion, and decide in advance whether each outcome must be met on its own.

## In practice

Programmes that use signature assessments usually agree the shared rubric in a calibration session, so that tutors apply it consistently, using the same approach as calibrating map codes. Criterion-level results then feed annual programme monitoring and periodic review. Keep the chain of evidence written down: it is exactly what accreditation panels and external examiners ask to see.`,
          keyTerms: [
            { term: "Signature assessment", definition: "A common, programme-designed task completed by all learners at a set point and scored with a shared rubric mapped to programme outcomes." },
            { term: "Capstone", definition: "A culminating course or project in which learners integrate several programme outcomes." },
            { term: "Chain of evidence", definition: "The linked path from programme outcome to course outcome, task, rubric criterion and aggregated results." },
          ],
          exercise: {
            type: "reflect",
            title: "Trace one outcome through a signature assessment",
            prompt: `Choose one programme outcome from a programme you know, or from Granite Coast's degree in the lesson. Design or describe a signature assessment that gives evidence for it, and complete the chain of evidence.

| Link | Your entry |
|---|---|
| Programme outcome | |
| Course outcome that serves it, and the course | |
| Point in the programme when the task is taken | |
| Assessment task (what learners do or produce) | |
| Rubric criterion and the standard expected | |
| How results will be recorded and aggregated | |
| One decision the programme could make from the aggregated results | |

Then answer in two or three sentences: could strength elsewhere in this task hide weakness on your chosen outcome, and how does your design prevent that?`,
            guidance: `A strong answer:

- States an observable programme outcome at exit standard and a course outcome that genuinely serves it.
- Places the task at a deliberate point, such as the end of a stage, and explains why that point suits the outcome.
- Describes a task whose form requires the outcome's performance, not a description of it.
- Writes a rubric criterion specific to the outcome, with a clear standard, rather than a general quality criterion.
- Records results by criterion, not just as an overall grade, so they can be aggregated across the cohort.
- Names a realistic programme decision, such as adding reinforcement earlier, changing teaching or revising the criterion.
- Recognises that an overall grade allows compensation, and prevents it with a separate criterion, a minimum threshold or separate reporting.`,
          },
          check: [
            {
              type: "scenario",
              scenario:
                "Five tutors teach parallel groups of a year-2 research methods course. Each sets their own final task. The programme leader cannot say how the year group is doing on the research outcome.",
              prompt: "What would most directly solve this problem?",
              options: [
                "Ask each tutor to report the average grade for their own group each year",
                "Have each tutor moderate a sample of their own group's marking",
                "Add a capstone in year 3 that assesses the research outcome",
                "A common task with a shared, calibrated rubric for all groups",
              ],
              answer: 3,
              feedback: [
                "Averages from different tasks and marking schemes are not comparable.",
                "Moderating within a group cannot make different tasks comparable.",
                "A capstone gives evidence in year 3, but does not solve the year-2 comparability problem.",
                "Correct: a shared task and calibrated rubric make results comparable across groups.",
              ],
              explain: "Signature assessments give comparable, programme-level evidence by using one task and one shared rubric.",
            },
            {
              type: "single",
              prompt: "A computing degree's capstone rubric has five criteria, each mapped to a programme outcome, but the records system stores only one overall mark per learner. The quality office asks which outcome is weakest. What should change?",
              options: [
                "Report the overall pass rate, which shows that every outcome is met",
                "Ask the capstone tutors which outcome they think is the weakest",
                "Record results for each criterion, so they can be aggregated by outcome",
                "Add a sixth criterion that judges all five outcomes together",
              ],
              answer: 2,
              feedback: [
                "An overall mark lets strength on some criteria hide weakness on others, so it cannot show which outcome is weakest.",
                "Tutors' impressions are useful, but they are not evidence aggregated across the cohort.",
                "Correct: criterion-level results, aggregated across learners, show how each outcome is being achieved.",
                "A combined criterion would blur the outcomes further rather than separating them.",
              ],
              explain: "Aggregating by criterion reveals outcome-level weaknesses that an overall grade hides through compensation.",
            },
          ],
          takeaways: [
            "Signature assessments use one programme-designed task and shared rubric so evidence is comparable across groups and stages.",
            "Capstones integrate several outcomes; map each outcome to its own criterion.",
            "Every link in the chain of evidence must hold, ending with results aggregated by criterion.",
            "Overall grades allow compensation and hide which outcomes need attention.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario:
              "A social care diploma's curriculum map codes \"Write accurate case records\" as R in three courses and M in the final placement. The assessment map shows the final placement is judged only by a supervisor's overall pass or fail, with no criterion on case records.",
            prompt: "What is the most accurate finding?",
            options: [
              "The outcome is assessed in the wrong form, because placements cannot assess writing.",
              "Taught but not assessed: no summative criterion judges records.",
              "The outcome is assessed in the placement but never taught beforehand.",
              "There is no problem, because the final placement is summative.",
            ],
            answer: 1,
            feedback: [
              "Placements can assess case records well, for example through a sample of real records; the issue is the missing criterion.",
              "Correct: without a criterion on case records, the placement gives no evidence for this outcome.",
              "Three courses reinforce the outcome, so it is taught.",
              "A summative task gives evidence only for outcomes its criteria actually judge.",
            ],
            explain: "An M code needs a summative task with a criterion that judges the outcome. A global pass or fail without that criterion does not count.",
          },
          {
            type: "multi",
            prompt: "Which changes would reduce assessment bunching in a term where five deadlines fall in the final fortnight? Select all that apply.",
            options: [
              "Moving one course's task to mid-term, with feedback before the final tasks",
              "Merging three small tasks from across the term into one end-of-term submission",
              "Letting one shared task count for two courses, judged on both sets of criteria",
              "Moving all five deadlines one week later, after the end of teaching",
            ],
            answers: [0, 2],
            feedback: [
              "Yes: it spreads effort and gives feedback that feeds forward.",
              "No: this concentrates more effort at the end of term.",
              "Yes: one task serving two courses removes a deadline without losing evidence.",
              "No: the cluster simply moves; it is still a cluster.",
            ],
            explain: "Bunching is reduced by spreading effort through the term and removing unnecessary deadlines, not by moving or concentrating the cluster.",
          },
          {
            type: "order",
            prompt: "Put the links in the chain of evidence in order, from the programme's promise to the programme's evidence.",
            items: [
              "Programme outcome",
              "Course outcome that serves it",
              "Assessment task that requires the performance",
              "Rubric criterion that judges it",
              "Results aggregated by criterion across the cohort",
            ],
            explain: "Each link depends on the one before. Aggregated criterion-level results are what turn individual marks into evidence about a programme outcome.",
          },
          {
            type: "fill",
            prompt: "A common, programme-designed task that every learner completes at a set point and that is scored with a shared rubric mapped to programme outcomes is called a ____ assessment.",
            accept: ["signature", "signature assessment"],
            explain: "Signature assessments make evidence comparable across tutors and groups and can show progression at checkpoints.",
          },
          {
            type: "single",
            prompt: "Which entry belongs in a cell of an assessment map?",
            options: [
              "\"Yes: covered in weeks 3 to 5 of the lectures and the seminar\"",
              "\"Criterion 3: interprets the child's development\"",
              "\"Important for graduate employability, according to our employer panel\"",
              "\"Assessed somewhere in the course, probably in the final task\"",
            ],
            answer: 1,
            feedback: [
              "Lectures are teaching, not assessment; this belongs in the curriculum map if anywhere.",
              "Correct: it names the specific criterion that judges the outcome, which anyone can check.",
              "This is a reason the outcome matters, not evidence that it is assessed.",
              "Vague claims cannot be checked; the cell should name the criterion.",
            ],
            explain: "Assessment map cells name the criterion or marking guidance that judges the outcome, so every claim is verifiable.",
          },
          {
            type: "short",
            prompt: "A programme reports that 92% of learners passed the capstone, and concludes that all six programme outcomes are being met. In two or three sentences, explain why this conclusion may be wrong and what the programme should do instead.",
            modelAnswer:
              "An overall pass rate lets strong performance on some outcomes compensate for weak performance on others, so learners can pass without meeting every outcome, and the programme cannot see which outcome is weak. The programme should map each outcome to its own capstone criterion, record and aggregate results by criterion, and decide whether each outcome must be met separately.",
            keyPoints: [
              "Explains that an overall grade or pass rate allows compensation between outcomes",
              "Notes that the programme cannot tell which outcome is weak from an overall figure",
              "Recommends mapping outcomes to separate criteria and aggregating results by criterion",
            ],
          },
        ],
      },
    },
    {
      id: "mapping-inclusion-and-accessibility",
      title: "Mapping inclusion and accessibility",
      summary: "Audit a whole programme through the lens of Universal Design for Learning, find accessibility barriers built into shared platforms and templates, and map inclusive content, accommodations and flexible assessment.",
      lessons: [
        {
          id: "udl-across-a-programme",
          title: "Auditing a programme for Universal Design for Learning",
          objectives: [
            "Build an assessment format profile that shows which formats a programme uses at each stage",
            "Identify where a whole programme relies on one assessment format or one means of representation",
            "Recommend programme-level changes that widen the means of representation and of action and expression without weakening the evidence for outcomes",
          ],
          body: `**Universal Design for Learning** (UDL) is CAST's framework for designing learning that works for a wide range of learners from the start, rather than adjusting it afterwards for individuals. Its guidelines ask designers to offer multiple means of engagement, multiple means of representation, and multiple means of action and expression. Most UDL advice is written for a single lesson or course. This lesson takes the programme view.

The programme view matters because barriers add up. A learner who finds timed written exams hard can cope with one course that uses them. If almost every course uses them, the programme is quietly assessing exam technique alongside every outcome it promises. No single course lead can see that pattern. A map can.

## Three UDL questions at programme level

| UDL principle | Programme-level question | Where to find the evidence |
|---|---|---|
| Representation | Do learners meet key ideas in more than one form across the programme, such as text, diagrams, demonstration, discussion and worked problems? | Course outlines, reading lists, recorded materials |
| Action and expression | Can learners show what they can do in more than one format across the programme, where the outcome allows it? | The assessment map |
| Engagement | Do learners get choice, relevance and support to sustain effort, such as staged tasks with feedback? | Assessment calendar, task briefs, learner feedback |

## The assessment format profile

The quickest programme-level UDL check uses the assessment map you built in module 5. Add one column recording the format of each summative task, then count tasks by format for each stage.

| Stage | Timed exam | Essay | Report | Oral (presentation or viva) | Practical or performance | Portfolio | Other |
|---|---|---|---|---|---|---|---|
| Stage 1 | | | | | | | |
| Stage 2 | | | | | | | |
| Final stage | | | | | | | |

The aim is not equal numbers in every column. The outcome decides the format. If an outcome promises that learners can speak to an audience, an oral task is part of the outcome, not a barrier. As [Writing Measurable Learning Outcomes](#/course/writing-measurable-learning-outcomes) puts it, separate the goal from the means. Where the format is not part of the goal, a programme that uses one format almost everywhere is measuring that format as well as the outcome.

## Worked example: a psychology degree

:::example Harrowfield University's psychology degree
Harrowfield University (fictional) runs a three-year psychology degree with seven programme outcomes. The programme team adds a format column to its assessment map and counts the summative tasks.

| Stage | Timed exam | Essay | Lab report | Oral | Other | Total |
|---|---|---|---|---|---|---|
| Year 1 | 5 | 3 | 2 | 0 | 0 | 10 |
| Year 2 | 4 | 4 | 3 | 1 | 0 | 12 |
| Year 3 | 2 | 3 | 0 | 1 | 1 (dissertation) | 7 |

Twenty-one of the twenty-nine tasks are timed exams or essays. Reading the profile against the outcomes, the team notices three things:

1. PO5, "Communicate psychological findings to non-specialist audiences", is assessed only through essays written for academic markers. The format does not match the outcome's audience.
2. Half of year 1 is timed exams, and the disability adviser says exam adjustments are the most common request in that year.
3. No task anywhere offers a choice of format.

The team agrees three changes. A year-2 social psychology essay becomes a public briefing, written plus a short recorded explainer, judged against PO5 criteria. A year-1 research methods exam becomes a take-home data analysis with a 48-hour window, because the outcome is about analysis, not speed. One year-3 option lets learners submit either an essay or a recorded discussion with a transcript, marked on the same criteria. The team keeps the remaining exams where it judges that unaided performance is part of what the outcome promises, and writes that reasoning into the map.
:::

## Misconception: "UDL means every task offers every format"

Some teams read UDL as a rule that every assessment must let learners choose any format. That is neither practical nor the point. UDL is about removing unnecessary barriers while keeping the goal fixed. Where the format is part of the outcome, as with a spoken presentation, the inclusive move is to support the format, through rehearsal, scaffolding and practice with feedback, not to swap it for an essay. Choice is one useful tool, but it multiplies rubrics and marking. The programme view lets you place variety deliberately across courses, so that no stage depends on a single format, instead of loading every task with options.

## In practice

Programme teams usually run this audit during periodic review or when an institution adopts a new inclusion policy. They add the format column, count by stage, and for each dominant format ask one question: is this format part of the outcome, or a habit? Learners are a good source here: ask a student panel which formats they meet, how often, and where they feel the format rather than the subject decides their mark.`,
          keyTerms: [
            { term: "Assessment format profile", definition: "A count of a programme's summative tasks by format at each stage, used to see whether the programme relies on one format." },
            { term: "Multiple means of action and expression", definition: "Giving learners more than one way to show what they can do, where the outcome allows it." },
            { term: "Multiple means of representation", definition: "Presenting key ideas in more than one form, such as text, diagrams, demonstration and discussion." },
          ],
          resources: [
            { title: "Universal Design for Learning Guidelines (CAST)", url: "https://udlguidelines.cast.org/", note: "The guidelines behind the three programme-level questions" },
            { title: "Universal Design for Learning (Wikipedia)", url: "https://en.wikipedia.org/wiki/Universal_Design_for_Learning", note: "Background and history of the UDL framework" },
          ],
          exercise: {
            type: "classify",
            title: "Which UDL principle does it serve?",
            prompt: "Each statement describes something a programme team found or changed across a whole programme. Sort each one by the UDL principle it mainly serves.",
            categories: ["Multiple means of representation", "Multiple means of action and expression", "Multiple means of engagement"],
            items: [
              { text: "Key statistical ideas are taught through lectures, worked problems and interactive simulations across the first year", category: "Multiple means of representation" },
              { text: "Core readings in every course come with captioned recorded explanations", category: "Multiple means of representation" },
              { text: "Diagrams in all course materials carry text descriptions as standard", category: "Multiple means of representation" },
              { text: "Across the programme, outcomes are assessed through exams, reports, presentations and portfolios, each matched to its outcome", category: "Multiple means of action and expression" },
              { text: "An option course lets learners present a case analysis as a written report or a recorded talk, marked on the same criteria", category: "Multiple means of action and expression" },
              { text: "Coursework in every course can be drafted with assistive software such as speech-to-text", category: "Multiple means of action and expression" },
              { text: "Each year includes a project on a problem learners choose from their own community or workplace", category: "Multiple means of engagement" },
              { text: "Large tasks are split into stages with feedback checkpoints so learners can sustain effort over the term", category: "Multiple means of engagement" },
              { text: "Every course opens by showing how it connects to the programme outcomes and to graduate careers", category: "Multiple means of engagement" },
            ],
            explain:
              "Representation is about how learners meet ideas; action and expression is about how they show what they can do; engagement is about choice, relevance and sustaining effort. At programme level, the question is whether the mix across courses offers variety, not whether every task does.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A programme's assessment map shows that 18 of its 22 summative tasks are timed written exams. The programme leader says the outcomes are mostly analytical, so exams are the natural choice.",
              prompt: "What is the strongest response?",
              options: [
                "Agree, because analytical outcomes are best assessed by timed exams.",
                "Replace a few exams with coursework so the format mix looks more balanced.",
                "Ask whether timed unaided writing is part of each outcome's promise.",
                "Give every learner extra time in every exam as a standard adjustment.",
              ],
              answer: 2,
              feedback: [
                "Analysis can be shown in many formats, such as reports, case analyses and take-home problems. The format should follow the outcome.",
                "Changing formats to balance numbers ignores what each outcome promises.",
                "Correct: keep timed conditions where they are part of the outcome and vary the format where they are only a habit.",
                "Blanket extra time treats a symptom; it does not ask whether the format suits each outcome.",
              ],
              explain: "The outcome decides the format. A programme-level profile shows where one format dominates; the team then checks each outcome to see whether that format is part of what it promises.",
            },
            {
              type: "single",
              prompt: "Which finding is a UDL concern that only a programme-level map can reveal?",
              options: [
                "The lecture slides in one year-1 course have no text descriptions for their diagrams or charts",
                "Every course in years 1 and 2 assesses by essay, though two outcomes are about speaking",
                "One weekly quiz in one course uses a timer that learners cannot extend",
                "Two courses in one term use similar essay titles on the same topic",
              ],
              answer: 1,
              feedback: [
                "This is a real barrier, but it sits inside one course and a course review would find it.",
                "Correct: the reliance on one format, and the mismatch with spoken outcomes, only appears when you look across courses.",
                "This matters, but it is a single-course issue that a course-level review would catch.",
                "This may be worth a look, but it does not limit how learners can engage or show what they learned.",
              ],
              explain: "Programme-level UDL work looks for patterns across courses, such as one format dominating whole stages, which no single course review can see.",
            },
          ],
          takeaways: [
            "Barriers add up across courses: a format that is fine once can dominate a whole programme.",
            "An assessment format profile counts summative tasks by format and stage, using the assessment map.",
            "The outcome decides the format; vary formats where the format is a habit rather than part of the goal.",
            "Place variety deliberately across courses instead of loading every task with choices.",
          ],
        },
        {
          id: "programme-level-accessibility",
          title: "Accessibility of materials and platforms across a programme",
          objectives: [
            "Distinguish programme-level accessibility checks from screen-by-screen accessibility review",
            "Map the shared platforms, tools, templates and media a programme depends on and identify barriers that every course using them inherits",
            "Prioritise programme-level accessibility actions by how many courses and learners each barrier affects",
          ],
          body: `The Web Content Accessibility Guidelines (WCAG) 2.2, published by the W3C, are the standard most organisations use for digital accessibility. They are organised under four principles: content must be perceivable, operable, understandable and robust. Success criteria sit at three conformance levels, A, AA and AAA, and many organisations' policies set level AA as their target.

Checking one lesson or module against WCAG, screen by screen, is a quality review task, taught in [Instructional Quality Reviews](#/course/instructional-quality-reviews). This lesson asks a different question: which accessibility barriers are built into the programme itself, so that every course inherits them?

## What a programme shares

Courses in a programme share far more than outcomes. They usually share a learning platform, a slide and document template, a lecture-capture system, third-party tools such as simulation software, publisher e-book platforms and online exam systems, and common rules such as standard exam timings. A barrier in a shared element repeats in every course that uses it. Fix it once and every course benefits. Leave it, and each course lead meets it separately and usually invents a private workaround.

## The accessibility dependency map

Add a short register to the curriculum map that lists shared elements, not individual screens.

| Shared element | Courses that use it | Known or likely barrier | WCAG area | Action | Owner |
|---|---|---|---|---|---|
| | | | | | |

For each element, ask a handful of programme-level questions. Can it be used with a keyboard alone? Are videos captioned and are transcripts available? Can time limits be adjusted or extended? Does any interaction depend on dragging, with no alternative? Dragging movements became a success criterion in WCAG 2.2. Is any information shown by colour alone? And who owns the element: who can actually change it?

## Worked example: an online horticulture diploma

:::example Elmstead College's online horticulture diploma
Elmstead College (fictional) runs a fully online two-year diploma in horticulture with 14 courses. In their first month, a new learner who navigates by keyboard reports problems in three different courses. Each course lead replies separately and offers a different workaround. The programme leader decides to map the shared elements instead.

| Shared element | Courses using it | Barrier found | WCAG area | Action | Owner |
|---|---|---|---|---|---|
| Third-party plant identification quiz tool | 9 of 14 | Drag-and-drop labelling with no alternative; timer cannot be extended | Dragging movements; timing adjustable | Ask the supplier for typed input and adjustable timing; meanwhile use the platform's own quiz with typed answers | Learning technologist |
| Slide template | 14 of 14 | Low-contrast headings; pest diagrams use colour alone to show stages of infestation | Contrast; use of colour | Revise the template once; add labels and patterns to the diagram set | Programme leader with a designer |
| Lecture recordings | 11 of 14 | Automatic captions not checked; plant names often wrongly captioned | Captions | Add caption checking to the recording workflow, starting with core courses | Course leads and media team |
| Site visit worksheets | 6 of 14 | Scanned images of text that screen readers cannot read | Text alternatives | Recreate as accessible documents from the template | Programme administrator |

The register changed the plan. The slide template reached more courses, but the quiz tool went first: it was used in nine courses, and its drag-and-drop labelling stopped learners who navigate by keyboard from finishing the task at all. The template fix took one afternoon and improved all fourteen courses. The team ordered the remaining actions by reach and severity, and agreed that any new tool would be checked before adoption.
:::

## Misconception: "If every course passes its own check, the programme is accessible"

Course-level checks can all pass while programme-level barriers remain. A tool used "only once" in each of nine courses is met nine times by the same learner. Workarounds vary from course to course, so the learner's experience is inconsistent. Some barriers sit between courses altogether: the exam booking system, the placement portal, the timetable. And a learner's agreed adjustments may have to be renegotiated with every course lead. Programme-level accessibility asks what the learner meets across the whole journey, not whether each part passes on its own.

## In practice

Many organisations set an accessibility policy that names a WCAG level and assigns responsibilities. Programme teams turn that policy into practice by keeping the shared-element register with the map, checking new tools before they are adopted, and reviewing the register at each periodic review. Learning technologists and the disability or inclusion service are natural partners. Learners who use assistive technology can test shared tools, with their consent and proper recognition for their time.`,
          keyTerms: [
            { term: "Shared element", definition: "A platform, tool, template, media workflow or rule used by several courses in a programme." },
            { term: "Accessibility dependency map", definition: "A register of a programme's shared elements, the courses that use each, its barriers, actions and owners." },
            { term: "Conformance level", definition: "WCAG's three levels of success criteria, A, AA and AAA; many policies target AA." },
          ],
          resources: [
            { title: "Web Content Accessibility Guidelines (WCAG) 2.2", url: "https://www.w3.org/TR/WCAG22/", note: "The W3C standard, with all success criteria" },
            { title: "Developing an accessibility policy (W3C WAI)", url: "https://www.w3.org/WAI/planning/org-policies/", note: "How organisations write policies that name a WCAG level and responsibilities" },
            { title: "Understanding Use of Color (W3C WAI)", url: "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html", note: "Why information must not depend on colour alone" },
          ],
          exercise: {
            type: "reflect",
            title: "Build an accessibility dependency map",
            prompt: `A programme of 12 courses has collected these reports:

- A quiz tool used in 10 courses cannot be operated with a keyboard.
- The shared slide template, used in all 12 courses, has pale grey text on white.
- Lecture recordings in 9 courses have automatic captions that nobody checks.
- A publisher's e-book platform used in 3 courses does not work with a screen reader.
- One welcome video in one course has no captions.

Build the dependency map as a table: shared element, courses, barrier, action and owner. Leave out anything that belongs to a single course's own review, and say where it goes instead. Then put your actions in order and explain why.`,
            guidance: `A strong answer:

- **Lists shared elements only**, and sends the welcome video to the course's own review.
- **Describes each barrier by what a learner cannot do.**
- **Names a role as owner** and gives an action that can be checked.
- **Orders by reach and by how completely the barrier blocks a learner**, and says so.`,
            modelAnswer: `| Shared element | Courses | Barrier | Action | Owner |
|---|---|---|---|---|
| Quiz tool | 10 | Keyboard users cannot complete quizzes | Ask the supplier for a fix; offer an accessible route now | Learning technology lead |
| Slide template | 12 | Text is hard to read for many learners | Darken the text to meet contrast requirements | Programme administrator |
| Lecture recordings | 9 | Wrong or missing words in captions | Agree that captions are checked before release | Programme leader |
| E-book platform | 3 | Screen reader users cannot read set texts | Raise with the supplier and agree one alternative | Programme leader |

Order: quiz tool (blocks assessment practice in 10 courses), template (cheap fix that reaches all 12), e-book (blocks reading completely in 3), then captions. The welcome video goes to that course lead's screen-by-screen review.`,
          },
          check: [
            {
              type: "scenario",
              scenario:
                "Three course leads separately report that learners cannot use a publisher's e-book platform with a screen reader. Each has made a workaround by scanning chapters into PDFs.",
              prompt: "What is the best programme-level response?",
              options: [
                "Leave the workarounds in place, since each course has solved its own problem.",
                "Log the platform as a shared element, raise it with the supplier and agree one accessible alternative.",
                "Write accessibility guidance asking each lead to provide files on request.",
                "Ask each course lead to run a screen-by-screen review of the publisher's platform for their own learners.",
              ],
              answer: 1,
              feedback: [
                "Scanned chapters are usually images of text, which screen readers cannot read, and three private fixes give learners three different experiences.",
                "Correct: a shared barrier needs one owner and one solution that every course can use.",
                "Requests still leave learners waiting, and three courses duplicate the work.",
                "The problem is already known; three separate reviews of the same platform duplicate effort without assigning an owner.",
              ],
              explain: "Barriers in shared elements should be handled once, at programme level, with a named owner, rather than by separate course workarounds.",
            },
            {
              type: "single",
              prompt: "Why should a barrier in a shared slide template usually be fixed before a barrier in one course's single video?",
              options: [
                "Because WCAG covers templates but does not cover video content",
                "Because template barriers are always more severe than video barriers",
                "Because video barriers belong to the individual course lead, not the programme",
                "Because a template barrier repeats in every course, so one fix reaches all",
              ],
              answer: 3,
              feedback: [
                "WCAG covers video too, for example through its captions criteria.",
                "Severity depends on what the learner cannot do. The template comes first because of its reach.",
                "Video barriers still matter to the programme; the point is the order of work.",
                "Correct: reach is a key factor in prioritising programme-level actions.",
              ],
              explain: "Prioritise by reach and severity. A shared element affects every course that uses it, so fixing it has the widest effect.",
            },
          ],
          takeaways: [
            "Screen-by-screen WCAG review belongs to quality reviews; programme-level checks look at what courses share.",
            "A barrier in a shared platform, tool, template or rule repeats in every course that uses it.",
            "Keep an accessibility dependency map with owners, and prioritise by reach and severity.",
          ],
        },
        {
          id: "inclusive-content-and-flexible-assessment",
          title: "Inclusive content, accommodations and flexible assessment",
          objectives: [
            "Audit the examples, case studies and sources across a programme for whose experiences and perspectives they include",
            "Map anonymised accommodation requests against assessment formats to find where programme design creates repeated requests",
            "Propose flexible assessment options that keep the outcome and its standard fixed",
          ],
          body: `Two more inclusion questions only become visible across a whole programme. The first is about content: whose experiences, settings and voices appear in the examples, case studies and sources that learners meet. The second is about **accommodations**, the individual changes to teaching or assessment that remove a barrier for a learner without changing the outcome or the standard. Some institutions call them reasonable adjustments.

## Mapping inclusive content

Each course lead chooses examples sensibly. Across a programme, patterns appear that nobody chose. Every case study may be set in a large city company. Every named expert may come from one region. Examples may assume a particular background, such as owning a car or a certain family structure. Data sets may never include some groups at all. The aim is not a quota. It is that learners see their field as it really is, and are prepared to work with the whole public they will serve.

A simple audit table, completed by each course lead, is enough to start.

| Course | Main case studies and examples | Settings and people represented | Sources and voices | Gaps noticed |
|---|---|---|---|---|
| | | | | |

Read the completed table by stage, just as you read a curriculum map. Involve students and colleagues from different backgrounds in the reading, because the gaps that matter are often the ones the auditors do not notice.

## Mapping accommodations

Accommodations are arranged individually: extra time, rest breaks, a separate room, assistive technology, alternative formats. At programme level, the useful question is where the requests come from. Ask the disability or inclusion service for anonymised, aggregated counts of requests by assessment format. Never put individual learners' details on a map. If most requests concern timed exams, and timed exams dominate a stage, the programme's design is generating much of the work.

**Flexible assessment** builds options into the design for everyone: a longer submission window, a choice of format where the format is not part of the outcome, staged submissions. It reduces how often individual arrangements are needed, though some learners will always need individual accommodations as well.

## Worked example: a history degree

:::example Ravensholt University's history degree
Ravensholt University (fictional) runs a three-year history degree with 18 core and option courses. Student feedback says the programme feels narrow, so the team runs two audits for its annual review.

**Content audit.** Course leads list their main case studies and source types. Almost all the set sources in year-1 core courses come from government and elite archives. Oral history, community archives and sources from colonised regions appear only in two year-3 options that many learners never take. That is also a coverage finding: PO2, "Evaluate a range of primary sources, including non-official and marginalised voices", is only ever introduced in optional courses.

**Accommodation pattern.** The inclusion service provides anonymised counts for the past two years. Most exam-related requests cluster in year 1, where six of the nine summative tasks are timed exams. Coursework generates few requests.

The team agrees three actions:

1. Add a non-official source analysis to the year-1 core course Working with Sources, so PO2 is introduced there for every learner.
2. Replace two year-1 timed exams with 24-hour open-book source commentaries marked on the same criteria, because the outcome is about evaluating sources, not writing fast.
3. Keep individual accommodations for all remaining assessments, and compare next year's request pattern with this year's.
:::

## Misconception: "Flexible assessment lowers standards"

Flexibility changes the conditions or the format, never the outcome or the criteria. A 24-hour source commentary marked on the same rubric does not lower the standard of source evaluation. It removes a speed requirement that was never part of the outcome. If an outcome genuinely includes working under time pressure, keep that condition, state it in the outcome, and help learners prepare for it. A useful test: for each condition of a task, write down which part of the outcome it serves. A condition that serves nothing is a barrier.

## In practice

Programme teams do this work with the inclusion service and student representatives, using aggregated data only. Content audits feed reading-list and case-study reviews. Accommodation patterns feed the programme's assessment strategy and its next periodic review. Learners benefit twice: they meet a fuller picture of their field, and they spend less time negotiating one-off arrangements course by course.`,
          keyTerms: [
            { term: "Accommodation", definition: "An individual change to how a learner is taught or assessed that removes a barrier without changing the outcome or standard; also called a reasonable adjustment." },
            { term: "Flexible assessment", definition: "Options built into an assessment's design for every learner, such as longer windows or a choice of format, while the outcome and criteria stay fixed." },
            { term: "Content audit", definition: "A review of the examples, case studies and sources across a programme to see whose experiences and voices are included." },
          ],
          exercise: {
            type: "match",
            title: "Match the finding to the programme response",
            prompt: "Match each programme-level inclusion finding to the response that addresses it without changing the outcome.",
            pairs: [
              ["Most extra-time requests are for year-1 timed exams, which dominate that stage", "Check whether timed conditions are part of each outcome, and widen formats where they are not"],
              ["Every case study in the core courses is set in a large city firm", "Add cases from rural, small and community settings to core courses, not only to options"],
              ["Learners reapply for the same adjustments in every course", "Make agreed adjustments carry across the programme automatically"],
              ["Anxious learners ask for written alternatives to an assessed presentation on a spoken-communication outcome", "Keep the oral format the outcome requires, and add rehearsal and smaller practice audiences first"],
              ["Marginalised voices appear only in year-3 option courses", "Introduce the related outcome in a core year-1 course so that every learner meets it"],
            ],
            explain:
              "Each response changes the programme's design, its content, formats, timing or rules, while the outcomes and standards stay the same. Where the format is part of the outcome, the inclusive response is support, not substitution.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "The inclusion service reports that extra-time requests cluster in year 2's three timed exams. A course lead proposes removing the time limits from those exams for everyone.",
              prompt: "What should the team check first?",
              options: [
                "Whether working within the time limit is part of what each examined outcome promises",
                "Whether a longer standard exam time would cut the number of requests",
                "Whether the inclusion service could process the same volume of requests more quickly",
                "Whether learners would rather sit more exams with shorter time limits",
              ],
              answer: 0,
              feedback: [
                "Correct: if speed is not part of the outcome, removing it is a sound flexible design; if it is, keep it and support learners.",
                "That may help, but first decide whether time is part of what each outcome promises.",
                "Faster processing helps administration but leaves the design question unanswered.",
                "More, shorter exams keep the same timed condition and may increase bunching.",
              ],
              explain: "Flexible assessment keeps the outcome and criteria fixed. The first step is to check which conditions the outcome actually needs.",
            },
            {
              type: "single",
              prompt: "When you add accommodation data to a programme map, what belongs on it?",
              options: [
                "Counts for each course, including courses with only one learner",
                "Each learner's diagnosis, so that tutors can plan their teaching",
                "Anonymised, aggregated counts of request types by assessment format",
                "Nothing, because accommodations are never a programme-level matter",
              ],
              answer: 2,
              feedback: [
                "A count of one can identify a person, so small numbers need to be combined.",
                "Diagnoses are confidential and are not needed to see programme patterns.",
                "Correct: aggregated, anonymised data shows where design creates requests without exposing anyone.",
                "Patterns of requests are exactly the programme-level evidence that design is creating barriers.",
              ],
              explain: "Use aggregated, anonymised data. It shows the programme pattern while protecting learners' privacy.",
            },
          ],
          takeaways: [
            "Content patterns, such as whose voices and settings appear, only show up across a programme.",
            "Aggregated accommodation requests by format show where the design itself creates barriers.",
            "Flexible assessment changes conditions or formats, never the outcome or the criteria.",
            "Use anonymised data only, and audit with students and colleagues from different backgrounds.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario:
              "A product design degree has 24 summative tasks; 20 are individual essays. One programme outcome reads: \"Work in a team to take a product from brief to tested prototype.\" It is coded M in the final year, where the summative task is an individual essay about teamwork.",
            prompt: "What is the most accurate finding?",
            options: [
              "The outcome is a gap, because no earlier course introduces it before learners reach the final year.",
              "There is no problem, because the essay is summative and in the final year.",
              "The outcome is overloaded, because it combines teamwork with prototyping.",
              "The format does not match: an essay about teamwork is not doing it.",
            ],
            answer: 3,
            feedback: [
              "Nothing in the scenario says it is never introduced; the clear problem is the format of the M evidence.",
              "A summative task gives evidence only if its format requires the performance the outcome promises.",
              "Overload is a row finding about a course claiming too many outcomes, which is not described here.",
              "Correct: the outcome promises team performance and a tested prototype, so the evidence must come from doing them.",
            ],
            explain: "An assessment format profile shows reliance on one format; reading it against the outcomes shows where that format cannot give valid evidence.",
          },
          {
            type: "multi",
            prompt: "Which of these are programme-level accessibility actions rather than screen-by-screen review tasks? Select all that apply.",
            options: [
              "Checking the alt text on every image in one course's third lesson for accuracy",
              "Asking the online exam system's supplier for adjustable time limits",
              "Revising the shared slide template so headings meet contrast requirements",
              "Testing the tab order on one interactive page in one course for keyboard users",
              "Agreeing that all lecture recordings have checked captions before release",
            ],
            answers: [1, 2, 4],
            feedback: [
              "No: this is a review of one course's content.",
              "Yes: the exam system is shared, so one fix helps every course.",
              "Yes: a shared template carries its barriers into every course that uses it.",
              "No: this is screen-by-screen testing inside one course.",
              "Yes: a programme rule about a shared media workflow reaches every course.",
            ],
            explain: "Programme-level actions target shared elements and rules. Checking individual screens belongs in a quality review.",
          },
          {
            type: "order",
            prompt: "Put the steps of a programme-level assessment format audit in a sensible order.",
            items: [
              "Add a format column to the assessment map for every summative task",
              "Count tasks by format for each stage of the programme",
              "For each dominant format, ask whether it is part of the outcomes it assesses",
              "List the outcomes whose evidence is limited by an unsuitable format",
              "Agree changes with course leads and record the reasoning in the map",
            ],
            explain: "You need the data before you can count, the counts before you can spot dominance, and the outcome check before you can decide where change is justified.",
          },
          {
            type: "fill",
            prompt: "An individual change to how a learner is taught or assessed, which removes a barrier without changing the outcome or the standard, is known as ____.",
            accept: ["accommodation", "an accommodation", "accommodations", "adjustment", "an adjustment", "reasonable adjustment", "a reasonable adjustment", "reasonable adjustments", "reasonable accommodation", "a reasonable accommodation", "reasonable accommodations"],
            explain: "Accommodations, also called reasonable adjustments, change conditions for an individual. Flexible assessment builds similar options into the design for everyone.",
          },
          {
            type: "single",
            prompt: "A programme outcome promises that learners can \"present a technical recommendation orally to a client\". Several learners ask to submit a written report instead. What is the most inclusive programme response?",
            options: [
              "Keep the oral task, and add rehearsal and lower-stakes practice before it",
              "Offer the written report as an equal alternative for any learner who asks",
              "Remove the outcome from the programme, since it causes anxiety for some",
              "Move the oral task to the last week, when learners are most confident",
            ],
            answer: 0,
            feedback: [
              "Correct: the format is part of the outcome, so inclusion means supporting learners to meet it.",
              "A written report would not give evidence of presenting orally, so it changes the outcome.",
              "Removing an outcome that graduates need is not an inclusive fix; supporting learners is.",
              "Moving it to the end of term adds bunching and removes the chance of feedback.",
            ],
            explain: "UDL keeps the goal fixed. Where the format is part of the goal, support the format rather than substituting another one.",
          },
          {
            type: "scenario",
            scenario:
              "A programme's accessibility register lists four barriers: a shared quiz tool used in 10 of 12 courses has no keyboard alternative; one course has an uncaptioned welcome video; the shared document template uses colour alone to mark key terms; one optional field trip worksheet is a scanned image.",
            prompt: "Which two actions should come first?",
            options: [
              "The welcome video and the field trip worksheet, because they are quickest",
              "The worksheet and the template, because documents matter most",
              "The quiz tool and the template, because they reach almost every course",
              "The welcome video and the quiz tool, because they involve media",
            ],
            answer: 2,
            feedback: [
              "Quick fixes are worth doing, but these two affect the fewest learners.",
              "The worksheet affects one optional activity; reach, not document type, should decide.",
              "Correct: shared elements with the widest reach and serious barriers come first.",
              "The welcome video affects one course; media type is not the deciding factor.",
            ],
            explain: "Prioritise programme-level accessibility actions by reach and severity. Shared elements used across most courses usually come first.",
          },
        ],
      },
    },
    {
      id: "working-with-stakeholders",
      title: "Working with stakeholders",
      summary: "Plan who contributes to a map and how, run mapping workshops that reach recorded decisions, handle disagreement and defensiveness, publish student-facing maps and manage the curriculum change that follows.",
      lessons: [
        {
          id: "stakeholders-in-mapping",
          title: "Who has a stake in the map",
          objectives: [
            "Identify what each stakeholder group contributes to a curriculum map and needs from it",
            "Plan when and how to involve course leads, programme leaders, students, employers, professional bodies and quality staff",
            "Match the questions you ask each group to the knowledge that group actually has",
          ],
          body: `A curriculum map is built from many people's knowledge and used by many people for different purposes. Course leads know what their courses teach and assess. Students know what the programme feels like from the inside. Employers know what graduates need on their first day at work. A map that draws on only one of these sources will be accurate about some things and blind to others.

## The main stakeholders

| Stakeholder | What they bring | What they need from the map | Typical involvement |
|---|---|---|---|
| Course leads | Detailed knowledge of what each course teaches and assesses | Recognition of their course's role, and clarity about what is asked of them | Code their own rows; attend workshops |
| Programme leader | The overall vision and the authority to convene people | Evidence for decisions, reviews and approval | Owns the map; chairs or commissions the work |
| Students | The programme as lived: repetition, gaps, bunching, surprises | A clear picture of how the programme builds | Panels, focus groups, testing a student-facing map |
| Employers and industry advisers | What graduates need at work, and what is missing | Confidence that outcomes match current practice | Reviewing outcomes and gaps at an advisory board |
| Professional bodies | Standards the programme must meet | Traceable evidence against their framework | Formal accreditation submissions |
| Quality office | Institutional processes, templates and deadlines | Consistent evidence across programmes | Advice at the start; receives the final map |

Others often help too: learning technologists, librarians, the inclusion service and timetablers. Name them when their knowledge matters to your map's purpose.

## A stakeholder plan

Not everyone needs the same depth of involvement. Some people co-build the map; some are consulted once; some only need to be told the outcome. A one-page plan, written before data collection starts, keeps the effort proportionate.

| Stakeholder | Question we need them to answer | Method | When | Time asked of them |
|---|---|---|---|---|
| | | | | |

The second column is the most important. Write it as a question the group can genuinely answer from its own experience.

## Worked example: an electrical installation apprenticeship

:::example Hollinsworth College's electrical installation apprenticeship
Hollinsworth College (fictional) delivers a three-year electrical installation apprenticeship with 11 units, taught partly in college and partly on site with employers. An awarding organisation sets the qualification's content, and an industry competence standard is an external reference point. The programme manager writes this plan.

| Stakeholder | Question for them | Method | When | Time asked |
|---|---|---|---|---|
| Unit tutors (8) | What does each unit teach and assess against the nine programme outcomes? | Pre-filled draft map, then a two-hour workshop | Weeks 1 to 3 | About 3 hours each |
| Workplace mentors (6 employers) | Where on site do apprentices practise each outcome, and when? | 30-minute phone interviews using the outcome list | Weeks 2 to 4 | 30 minutes |
| Apprentices (two groups) | Which outcomes did you practise at work before college, after it, or never? | Short focus groups with a simplified map | Week 4 | 45 minutes |
| Awarding organisation contact | Do the outcomes cover the qualification's required content? | Email review of the reference-point table | Week 5 | At their convenience |
| Quality team | What format and evidence does the internal review need? | One meeting at the start | Week 1 | 1 hour |

The mentor interviews produced the key finding. Several outcomes coded M in college units were practised on site only months later, so apprentices were assessed before they had real practice. The tutors could not have seen this, because the on-site half of the programme never appeared in their documents.
:::

## Misconception: "Involving more people always makes a better map"

More voices help only if each group is asked a question it can answer, at a cost it can bear. Asking employers to code every course with I, R and M wastes their time and produces unreliable data, because they do not know the courses. Asking students to judge whether an M code meets the evidence standard is unfair. Asking students whether they practised something before they were assessed on it is exactly right. Match the question to the knowledge, and keep each group's time proportionate to what you learn from it.

## In practice

Experienced programme leaders plan stakeholder involvement before collecting any data and tell each group what will happen with its input. They report back afterwards, often as a short "you said, we did" note, which makes people far more willing to help next time. Professional bodies usually work to their own formal schedules, so find out their deadlines and evidence formats at the very start.`,
          keyTerms: [
            { term: "Stakeholder plan", definition: "A short table naming each stakeholder group, the question it can answer, the method, the timing and the time asked of it." },
            { term: "Advisory board", definition: "A group of employers or practitioners who advise a programme on whether its outcomes match current practice." },
            { term: "You said, we did", definition: "A short report back to contributors showing what was done with their input." },
          ],
          exercise: {
            type: "match",
            title: "Ask each group the right question",
            prompt: "Match each stakeholder group to the mapping question it is best placed to answer.",
            pairs: [
              ["Course leads", "Which outcomes does your course teach and assess, and where is the evidence?"],
              ["Students", "Where did you repeat something you had already done, or meet it with no preparation?"],
              ["Employers", "Which outcomes matter most in the first year of work, and what is missing?"],
              ["Professional body", "Does the programme show traceable evidence against our competence standard?"],
              ["Quality office", "What format, evidence and deadlines does the institutional review require?"],
              ["Programme leader", "Which programme decision should this map inform first?"],
            ],
            explain:
              "Each group answers best from its own experience: course leads know their courses, students know the lived programme, employers know the workplace, professional bodies know their standards, quality staff know the process, and the programme leader sets the purpose.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A programme leader emails the full curriculum map to twelve employers on the advisory board and asks each to code every course I, R or M. The returns contradict each other and several employers say they had to guess.",
              prompt: "What went wrong?",
              options: [
                "Employers should have coded only the final-year courses they knew of.",
                "The employers should have been given more time to complete the map.",
                "The employers needed training in the decision rules before coding.",
                "Employers were asked a question about courses that they cannot answer.",
              ],
              answer: 3,
              feedback: [
                "Employers still could not judge how a course teaches or assesses.",
                "Time does not help if the knowledge needed is not there.",
                "Rules help consistent coding, but employers still do not know what each course teaches and assesses.",
                "Correct: employers know the workplace, not the courses. Ask them which outcomes matter and what is missing.",
              ],
              explain: "Match each group's question to its knowledge. Coding courses is a job for course leads; employers are best asked about outcomes and gaps.",
            },
            {
              type: "single",
              prompt: "Which question is the best one to put to a student focus group during mapping?",
              options: [
                "Which tasks did you meet before you had been taught how to do them?",
                "Which code, I, R or M, should each course have for each outcome?",
                "Does each course's evidence meet the programme's evidence standard?",
                "How well do you think each course is taught and organised?",
              ],
              answer: 0,
              feedback: [
                "Correct: students can report their lived experience of sequence, repetition and gaps.",
                "Coding needs knowledge of each course's teaching and assessment that students do not have.",
                "Judging evidence standards is a staff task, not a fair question for students.",
                "This invites judgements about staff and gives little evidence about sequence or preparation.",
              ],
              explain: "Students are expert witnesses to the programme as lived. Ask them about what they experienced, not about technical coding judgements.",
            },
          ],
          takeaways: [
            "A map needs several kinds of knowledge: courses, lived experience, the workplace and external standards.",
            "Write a stakeholder plan with one answerable question per group before collecting data.",
            "Keep each group's time proportionate, and report back on what changed.",
          ],
        },
        {
          id: "running-mapping-workshops",
          title: "Running mapping workshops and building consensus",
          objectives: [
            "Plan a mapping workshop with a clear purpose, pre-work, agenda and decision log",
            "Facilitate a disagreement about a code towards a recorded decision using decision rules and evidence",
            "Respond to defensiveness by treating findings as properties of the programme rather than judgements of people",
          ],
          body: `Most of a map is agreed in workshops, where course leads look at the draft together. Module 3 covered decision rules and calibration. This lesson is about facilitation: running the room so that the team reaches decisions it can defend and people leave willing to come back.

## Before the workshop

Pre-fill a draft map from course documents, so nobody starts from a blank grid. Send each course lead their own row in advance, with the decision rules, and ask them to correct it. State the purpose in one sentence, and choose the words carefully: "agree the year 2 codes and list questions for the team" invites collaboration, while "audit each course" invites defence.

## A two-hour agenda

| Time | Activity | Output |
|---|---|---|
| 0:00 to 0:10 | Purpose and ground rules, including "we map the curriculum, not colleagues" | Shared purpose |
| 0:10 to 0:25 | Re-check the decision rules on two sample rows | Agreement on how the rules apply |
| 0:25 to 1:20 | Review rows in pairs, then discuss disputed cells as a group | Agreed codes; disputed cells flagged |
| 1:20 to 1:45 | First look at patterns, such as outcomes with no M and overloaded rows | A list of questions, not verdicts |
| 1:45 to 2:00 | Decisions, owners and next steps | Decision log |

## When people disagree about a code

Disagreements are useful: they show where the rules or the evidence are unclear. Work through them in order.

1. Name the disagreement precisely: which cell, and which codes are proposed.
2. Return to the decision rule for those codes.
3. Look at the evidence, such as the task brief or the rubric.
4. If the rule is ambiguous, revise it for everyone and record the change.
5. If the evidence is missing, record the cell as unresolved, with an owner and a date, rather than forcing a code.

Do not vote on codes. A code is a claim about evidence, and a majority cannot make a claim true.

## When someone feels judged

Maps expose courses, so defensiveness is a reasonable reaction, not a character flaw. Several habits help. Describe findings as properties of the programme: "PO4 has no M anywhere in the programme", not "your course fails PO4". Start with what the map shows working well. Let course leads present their own rows. Say clearly how the map will be used and who will see it. Ask what would help, and acknowledge real constraints such as staffing and time.

## Worked example: a music degree

:::example Calderwick University's music degree
Calderwick University (fictional) runs a three-year music degree with 16 course leads. At the first workshop, the draft map shows Performance Studies 2 coded M for six of the eight programme outcomes. Its course lead says: "So my course is the problem now?"

The facilitator thanks her and reframes the finding: "The map suggests the programme is asking Performance Studies 2 to carry a lot of the final evidence. Let's check the codes against the rule, then see whether other courses could share the load." Using the M rule, a summative criterion at programme standard, the course lead walks the group through her rubric. Three of the six outcomes have such a criterion. The other three are discussed in feedback but not assessed. The cells are recoded.

| Cell | Draft | Agreed | Reason | Owner |
|---|---|---|---|---|
| Performance Studies 2, PO3 | M | M | Criterion 2 judges it at programme standard | None |
| Performance Studies 2, PO7 | M | R | Discussed in feedback, no assessed criterion | None |
| Ensemble Practice, PO6 | Disputed: R or M | Unresolved | Unclear whether the concert is summative | Programme administrator, check regulations by week 4 |

The course lead then proposes that Composition 2 take over the assessment of PO7. The reframing turned a threat into an offer.
:::

## Misconception: "Consensus means everyone agrees with every code"

Consensus in mapping means everyone can accept the process and the record, not that everyone likes every code. Forcing agreement in the room usually produces inflated codes, because the easiest way to end an argument is to tick the box. A visible list of unresolved cells, each with an owner and a date, is a sign of an honest map, not a failed workshop.

## In practice

Where there are tensions between the programme leader and course leads, a neutral facilitator, such as an instructional designer from outside the team, can help. Keep strictly to time, park side debates in a visible list, and circulate the decision log within a week so that the record is agreed while memories are fresh.`,
          keyTerms: [
            { term: "Decision log", definition: "A record of each disputed cell, the draft and agreed codes, the reason, and an owner for anything unresolved." },
            { term: "Unresolved cell", definition: "A cell whose code cannot yet be agreed, recorded with an owner and a date instead of being forced." },
            { term: "Reframing", definition: "Describing a finding as a property of the programme rather than a judgement of a person or course." },
          ],
          exercise: {
            type: "order",
            title: "Order the workshop",
            prompt: "Put the activities of a two-hour mapping workshop in a sensible order.",
            items: [
              "State the purpose and agree ground rules",
              "Calibrate on two sample rows",
              "Review rows in pairs and flag disputed cells",
              "Resolve disputed cells using the rules and evidence",
              "Look at patterns such as outcomes with no M",
              "Record decisions, owners and next steps in the decision log",
            ],
            explain:
              "Purpose and calibration come first so that everyone applies the rules the same way. Codes are agreed before patterns are read, because patterns built on disputed codes mislead. The decision log closes the session.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "In a workshop, two course leads disagree about whether a year-2 course should be coded R or M for a teamwork outcome. Time is running short and someone suggests a quick show of hands.",
              prompt: "What should the facilitator do?",
              options: [
                "Record the course lead's code, since that lead knows the course best.",
                "Ask the programme leader to choose between R and M before the workshop ends.",
                "Check the rule and the rubric; log it as unresolved if evidence is missing.",
                "Leave the cell blank and move on to the next disputed outcome.",
              ],
              answer: 2,
              feedback: [
                "The lead knows the course well, but a code needs evidence against the rule, whoever gives it.",
                "Authority does not supply missing evidence, and it undermines trust in the process.",
                "Correct: rules and evidence decide codes; an honest unresolved entry is better than a forced one.",
                "A blank cell claims the course does not address the outcome, which neither lead believes.",
              ],
              explain: "Disagreements are resolved through decision rules and evidence. Where evidence is missing, record the cell as unresolved with an owner.",
            },
            {
              type: "single",
              prompt: "A course lead says: \"This map is just a way of judging my course.\" Which response is most likely to help?",
              options: [
                "\"Only the programme leader will see it, so you can code generously.\"",
                "\"We're mapping the programme; this row shows what your course carries.\"",
                "\"Every course has some problems, so yours is no worse than the others.\"",
                "\"The quality office requires the map, so all of us have to do it.\"",
              ],
              answer: 1,
              feedback: [
                "That invites inflated codes and does not answer the worry about being judged.",
                "Correct: reframing the row as the course's contribution to the programme invites the lead to explain and improve it.",
                "This confirms that the map is about finding fault with courses.",
                "Appealing to compliance makes mapping feel like paperwork imposed from outside.",
              ],
              explain: "Reframe findings as properties of the programme and the course's contribution to it, rather than judgements of the person.",
            },
          ],
          takeaways: [
            "Pre-fill the map, send rows in advance and state a collaborative purpose.",
            "Resolve disputed codes with rules and evidence, never by vote; log what stays unresolved.",
            "Treat defensiveness as reasonable and reframe findings as properties of the programme.",
            "Consensus means accepting the process and the record, not agreeing with every code.",
          ],
        },
        {
          id: "student-facing-maps-and-change",
          title: "Student-facing maps and managing curriculum change",
          objectives: [
            "Design a student-facing version of a curriculum map that shows how the programme builds towards its outcomes",
            "Plan a curriculum change so that each affected group knows why, what and when",
            "Specify transitional arrangements for learners who are part-way through a programme when it changes",
          ],
          body: `A map built for staff is full of codes, evidence references and open questions. Students need something different: a clear picture of where they are going and how each course helps them get there. And when map findings lead to change, the change has to be managed with the people it affects, including the learners already on the programme.

## Student-facing maps

A student-facing map answers the student's questions. What will I be able to do by the end? Where will I first meet each outcome, where will I practise it and where will I be assessed on it? Why does this course exist?

| Outcome in plain language | Where you first meet it | Where you practise it | Where you are assessed on it | Where it leads |
|---|---|---|---|---|
| Write code that other developers can read and maintain | Phase 1, Foundations | Phases 2 and 3, team projects with code review | Phase 4, final project, criterion 3 | Code review in your first developer job |

A few rules keep it useful. Translate outcomes into plain language and leave out raw I, R and M codes unless you explain them. Leave out internal material: unresolved disputes and notes on weak evidence belong in the staff map. Add one line to each course page saying what the course builds on and what it prepares for. If you use a diagram, give a text version and do not rely on colour alone. Test the draft with a few students before publishing it.

## Managing curriculum change

Map findings often lead to change: moving content, adding reinforcement, retiring a course, creating a signature assessment. Each change affects people. Course leads gain or lose content. Timetables move. Some changes need formal approval with long lead times. Students already part-way through the programme may miss something, or meet it twice, if nobody plans for them.

| Change | Why (evidence from the map) | Who is affected | What they need to know or do | When | Transitional arrangements |
|---|---|---|---|---|---|
| | | | | | |

The last column is the one most often forgotten. A transitional arrangement is a temporary measure that protects learners who started under the old design.

## Worked example: a software developer bootcamp

:::example Saltry Bridge Digital's software developer bootcamp
Saltry Bridge Digital (fictional) runs a 16-week full-time software developer bootcamp in four four-week phases. A new cohort starts every eight weeks, so two cohorts are always in progress. The map shows a sequence error: automated testing is introduced in phase 3, but the phase 2 project rubric already requires tests.

The team decides to move the testing introduction to week 3 of phase 1 and writes a change plan.

1. **Why**: the map row and the phase 2 rubric, shared with instructors so the reason is visible.
2. **Who is affected**: phase 1 and phase 3 instructors, the cohort now in phase 2, the cohort now in phase 4, the next cohort to start, and employer partners who host final projects.
3. **Transition**: the cohort already in phase 2 gets two extra testing workshops, and for that cohort only the phase 2 testing criterion becomes formative. The cohort in phase 4 was taught testing in phase 3, so nothing changes for it. The next cohort starts on the new design.
4. **Communication**: instructors are briefed two weeks before the change. Each cohort sees the updated student-facing map with a short note on what changes for them. Employer partners get one paragraph explaining that graduates will have had longer with testing.
5. **Review**: the team will compare the next phase 2 testing results with the last two cohorts'.
:::

## Misconception: "If the evidence is clear, the change will happen"

Clear evidence is necessary but rarely enough. People need to understand the reason, have the time and resources to act, and see what is in it for them and their learners. Formal approval steps take time. Changes announced without consultation are often quietly undone a year later. Plan change with the same care as the map: involve the people affected early, change in manageable steps, protect current learners, and agree when you will check whether it worked.

## In practice

Programmes publish student-facing maps in handbooks, on the learning platform and at induction, and personal tutors use them in progress conversations. Change plans usually go to a programme committee, with the map extract as evidence, and transitional arrangements are recorded so that they can be explained to external examiners and future reviewers.`,
          keyTerms: [
            { term: "Student-facing map", definition: "A plain-language version of the curriculum map showing learners where they meet, practise and are assessed on each outcome." },
            { term: "Transitional arrangement", definition: "A temporary measure that protects learners who started a programme under its old design." },
            { term: "Change plan", definition: "A record of a curriculum change, its evidence, who it affects, what they need to know, when it happens and the transitional arrangements." },
          ],
          exercise: {
            type: "reflect",
            title: "Draft a student-facing map",
            prompt: `The staff map for a public health diploma contains these rows.

| Course | PO1: plan a community health session | PO2: explain health information in plain language |
|---|---|---|
| Foundations (year 1) | I | I |
| Communication (year 1) | blank | R |
| Health Promotion (year 2) | R | R (disputed: one lead says M) |
| Placement (year 3) | M: learners plan and run a session | M: assessed talk to community members |

Draft the student-facing version: a short table or list for both outcomes, and a text alternative for a journey diagram of it.`,
            guidance: `A strong answer:

- **Uses plain language** addressed to the learner, without bare I, R and M codes.
- **Shows where the learner meets, practises and is assessed** on each outcome.
- **Leaves out the disputed cell note** and other staff material.
- **Has a text alternative** that carries the same journey without relying on colour.`,
            modelAnswer: `| By the end you will be able to | You start | You practise | You show you can |
|---|---|---|---|
| Plan a health session for a community group | Foundations, year 1 | Health Promotion, year 2 | Placement, year 3: plan and run a session |
| Explain health information in everyday words | Foundations, year 1 | Communication, year 1, and Health Promotion, year 2 | Placement, year 3: give a talk to community members |

Text alternative: "Both outcomes start in Foundations in year 1. You practise planning in Health Promotion in year 2, and explaining in Communication and then Health Promotion. You are assessed on both during your year 3 placement." `,
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A programme moves a statistics course from year 2 to year 1, because the map shows year-1 projects already need it. Learners now entering year 2 took year 1 under the old design and have not studied statistics.",
              prompt: "What does the change plan most need for this group?",
              options: [
                "A transitional arrangement, such as a bridging course in year 2",
                "An updated programme map showing statistics in year 1",
                "A note in the student handbook explaining the new course order",
                "A delay to the whole change until every current learner graduates",
              ],
              answer: 0,
              feedback: [
                "Correct: this group would otherwise miss statistics entirely, so it needs a temporary measure.",
                "The map records the new design. It does not help learners who have already passed year 1.",
                "Information alone does not give these learners the statistics they now lack.",
                "Delaying the fix for years harms every new learner to protect one group, when a transition would protect both.",
              ],
              explain: "Moving content between stages creates groups who miss it or meet it twice. Transitional arrangements protect them.",
            },
            {
              type: "single",
              prompt: "Which item should be left out of a student-facing map?",
              options: [
                "A plain-language statement of each programme outcome",
                "The course in which each outcome is assessed",
                "A text alternative for the journey diagram",
                "A list of cells still disputed by leads",
              ],
              answer: 3,
              feedback: [
                "Plain-language outcomes are the heart of a student-facing map.",
                "Learners need to know where each outcome is assessed.",
                "Text alternatives make the map accessible to everyone.",
                "Correct: disputed cells are internal working material that would confuse learners.",
              ],
              explain: "A student-facing map shows the journey clearly and accessibly; internal disputes and evidence notes stay in the staff map.",
            },
          ],
          takeaways: [
            "Student-facing maps use plain language and show where each outcome is met, practised and assessed.",
            "Keep codes, evidence notes and disputes in the staff map.",
            "Plan change with the people it affects, and always include transitional arrangements for current learners.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario:
              "A programme leader wants to know whether a new outcome on sustainability reflects what graduates will need at work. She has one week and access to the employer advisory board, a student panel and the course leads.",
            prompt: "Which group should she ask first, and what?",
            options: [
              "Course leads: \"Which of you teaches sustainability at the moment?\"",
              "Employers: \"What does sustainable practice look like in a graduate's first year?\"",
              "Students: \"Should sustainability be added as a programme outcome?\"",
              "Recent graduates: \"Which of your courses mentioned sustainability?\"",
            ],
            answer: 1,
            feedback: [
              "Course leads can say where it is taught, but not whether the outcome matches workplace needs.",
              "Correct: the question is about the workplace, which employers know best.",
              "Students' views are valuable, but they cannot yet judge what the workplace needs.",
              "This asks what was covered, not what the work requires.",
            ],
            explain: "Match the question to the knowledge. Whether an outcome matches workplace needs is a question for employers.",
          },
          {
            type: "multi",
            prompt: "Which facilitation habits reduce defensiveness in a mapping workshop? Select all that apply.",
            options: [
              "Presenting each course's weaknesses first to make the problems clear",
              "Describing findings as properties of the programme, such as \"PO4 has no M\"",
              "Letting each course lead present their own row",
              "Saying clearly who will see the map and how it will be used",
              "Sharing the draft map with senior management before the workshop",
            ],
            answers: [1, 2, 3],
            feedback: [
              "No: leading with weaknesses frames the session as fault-finding.",
              "Yes: it shifts attention from people to the programme.",
              "Yes: ownership of their own row lets leads explain context.",
              "Yes: transparency about use reduces fear of hidden consequences.",
              "No: sharing an unagreed draft upwards confirms fears that the map is for judging people.",
            ],
            explain: "Defensiveness falls when findings are about the programme, people own their own rows and the use of the map is clear.",
          },
          {
            type: "order",
            prompt: "Put the steps of managing a curriculum change in a sensible order.",
            items: [
              "Set out the finding and the map evidence that calls for a change",
              "Identify everyone the change affects",
              "Agree the change after consulting those affected",
              "Plan transitional arrangements for current learners",
              "Communicate to each affected group in a form that suits it",
              "Implement the change",
              "Review whether it worked at an agreed point",
            ],
            explain: "Evidence and the people affected come first, so they can shape what is agreed. Protection for current learners and communication follow, then implementation and a planned review.",
          },
          {
            type: "fill",
            prompt: "A record of disputed cells, the agreed codes, the reasons and the owners of anything unresolved is called a decision ____.",
            accept: ["log", "record", "register"],
            explain: "A decision log makes the workshop's outcomes visible and keeps unresolved cells from being forgotten or forced.",
          },
          {
            type: "single",
            prompt: "At the end of a mapping workshop, four cells are still disputed because nobody has the rubric to hand. What does good practice look like?",
            options: [
              "Code each cell at the lower value and delete the note of the dispute",
              "Leave all four cells blank and remove them from the analysis",
              "Record them as unresolved, each with an owner and a date",
              "Take a vote on each cell before people leave the room",
            ],
            answer: 2,
            feedback: [
              "Taking the lower code is fine, but deleting the note means nobody resolves the dispute.",
              "Blank means \"not addressed\", which is a different and unsupported claim.",
              "Correct: an honest unresolved entry with an owner leads to an evidence-based decision.",
              "Votes cannot substitute for the missing evidence.",
            ],
            explain: "Consensus means accepting the process and the record. Unresolved cells are recorded with an owner, not forced.",
          },
          {
            type: "short",
            prompt: "At a workshop, a course lead says: \"The map makes it look as if my course is failing.\" In two or three sentences, say how you would respond and why.",
            modelAnswer:
              "I would acknowledge the concern and reframe the finding as a property of the programme, for example that the programme relies on this course for a lot of its evidence, rather than a judgement of the course or the person. I would invite the lead to talk through their row and the evidence, check the codes against the decision rules, and ask what support or changes elsewhere in the programme would help.",
            keyPoints: [
              "Acknowledges the concern as reasonable rather than dismissing it",
              "Reframes the finding as a property of the programme, not a judgement of the person",
              "Invites the course lead to explain their row and checks codes against rules and evidence",
              "Looks for programme-level solutions or support rather than blame",
            ],
          },
        ],
      },
    },
    {
      id: "tools-data-and-visualisation",
      title: "Tools, data and visualisation",
      summary: "Choose tools that keep a map alive, look after map data with one source of truth, versions and stable identifiers, and present the map as heat maps, coverage charts and prerequisite diagrams, with an optional JavaScript exercise.",
      lessons: [
        {
          id: "tools-for-a-living-map",
          title: "Choosing tools and keeping map data clean",
          objectives: [
            "Compare spreadsheets, curriculum management systems and learning platform outcomes tools for a given mapping purpose",
            "Apply data hygiene practices: one source of truth, versioning and stable identifiers",
            "Diagnose common data problems in a shared map before they distort the analysis",
          ],
          body: `A curriculum map is only useful while it is current. Courses change every year, outcomes get reworded, and assessments move. Whether the map keeps up depends on two things: the tool it lives in, and the habits of the people who maintain it.

## Three kinds of tool

| Tool category | Strengths | Limits | Often suits |
|---|---|---|---|
| Shared spreadsheet | Familiar, flexible and quick to start; formulas and conditional formatting give fast analysis | Easy to copy and fork; weak validation; links to official course records are manual | First maps, small and medium programmes, analysis work |
| Curriculum management system | Holds approved courses and outcomes in one database, with approval workflows, history and reports | Setup effort and cost; fixed fields may not fit your coding scheme | Institutions managing many programmes through formal approval |
| Learning platform outcomes tools | Link outcomes to real tasks and rubric criteria; can aggregate results by outcome | Usually organised course by course; programme views and I/R/M codes may be missing | Collecting assessment evidence by outcome |

Products differ widely, and features change between versions, so check what your tools actually do rather than assuming. Many programmes combine them: approved outcomes come from the institution's official record, the analysis happens in a spreadsheet, and assessment results come from the learning platform.

## Data hygiene

Whatever the tool, four habits keep map data trustworthy.

- **One source of truth.** Decide where the authoritative map lives and who may edit it. Every other copy is labelled as a copy, with its date.
- **Versions and a change log.** Save each agreed version as a dated, read-only file, and never overwrite the version submitted to a review. Record every change.
- **Stable identifiers.** Give each outcome and course an ID, such as PO3 or a course code, and use it everywhere. Names change; IDs should not. If an outcome's meaning changes, give it a new ID and retire the old one. Never reuse a retired ID.
- **Controlled values.** Restrict code cells to I, R, M or blank. Put doubts in a notes column, not in the code cell.

| Version | Date | Change | Reason | Agreed by |
|---|---|---|---|---|
| | | | | |

## Worked example: a modern languages degree

:::example Tidemouth University's modern languages degree
Tidemouth University (fictional) runs a four-year modern languages degree, including a year abroad, with 30 courses. Three years after its last review, the programme leader finds five versions of the map: the review version, her own copy, a copy edited by the year-abroad coordinator, the administrator's copy used for the handbook, and a version sent to the external examiner. PO6, intercultural communication, is coded M in two copies and has no M in the others.

Comparing the files reveals three problems:

1. The same course appears as "French Language 3" in one file and by its course code in another, so rows fail to match.
2. One copy deleted an outdated outcome and renumbered the rest, so PO6 in that file is PO7 everywhere else.
3. Code cells contain "R/M", lowercase "m" and "yes".

The team agrees one fix for each problem and one rule to stop them returning. The administrator's copy becomes the single source of truth, reconciled line by line in a meeting with the coordinator. Course codes become the row IDs, with names as labels. Outcome IDs are restored, and the deleted outcome's ID is retired, not reused. Code cells only accept I, R, M or blank, with a notes column for doubts. Each agreed version is saved, dated and read-only, and the change log records who agreed what.
:::

## Misconception: "A curriculum management system will solve our mapping problems"

Systems store and display data. They do not create agreed codes, decision rules or evidence standards. Load inconsistent data into a system and it will reproduce the inconsistency faster, and with more apparent authority. Agree the process, the coding scheme and the data rules first, then choose the tool that fits them. Many teams do excellent mapping with a well-kept spreadsheet and a disciplined change log.

## In practice

Most programmes name one data steward, often the programme administrator, who holds edit rights and updates the map after each approved course change. Course leads propose changes rather than editing directly. Before any analysis or chart, the steward runs simple checks: every course and outcome ID valid, every code one of the agreed values. Charts and reports are always produced from the source of truth, never from a personal copy.`,
          keyTerms: [
            { term: "Single source of truth", definition: "The one authoritative copy of the map, from which all other copies, charts and reports are produced." },
            { term: "Stable identifier", definition: "An ID for an outcome or course that never changes or gets reused, even when names change." },
            { term: "Curriculum management system", definition: "Software that stores an institution's approved courses, outcomes and links, usually with approval workflows and reports." },
            { term: "Change log", definition: "A record of each change to the map, its date, its reason and who agreed it." },
          ],
          exercise: {
            type: "classify",
            title: "Trustworthy or risky?",
            prompt: "Sort each practice by its likely effect on a shared curriculum map.",
            categories: ["Keeps the data trustworthy", "Undermines the data"],
            items: [
              { text: "Storing the agreed map in one shared file with named editors", category: "Keeps the data trustworthy" },
              { text: "Saving each agreed version as a dated, read-only copy", category: "Keeps the data trustworthy" },
              { text: "Using course codes as row IDs and course names as labels", category: "Keeps the data trustworthy" },
              { text: "Retiring the ID of a deleted outcome rather than reusing it", category: "Keeps the data trustworthy" },
              { text: "Limiting code cells to I, R, M or blank, with a notes column for doubts", category: "Keeps the data trustworthy" },
              { text: "Emailing a copy of the map to each course lead to edit and return", category: "Undermines the data" },
              { text: "Renumbering outcomes after one is deleted so the list has no gaps", category: "Undermines the data" },
              { text: "Entering \"R/M\" when a course lead is unsure which code applies", category: "Undermines the data" },
            ],
            explain:
              "Trustworthy data has one authoritative copy, recorded versions, identifiers that never shift and codes from a fixed list. Emailed copies fork the map, renumbering breaks every link to old versions, and mixed codes break counts.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "Two weeks before a periodic review, a programme leader finds two copies of the map that disagree about which courses code M for three outcomes. Both copies have been edited in the past year.",
              prompt: "What should she do first?",
              options: [
                "Keep the most recently saved copy and archive the older one.",
                "Make one copy the source of truth; check each difference against evidence",
                "Average the two copies so that each disputed cell gets a compromise code between the two.",
                "Ask the review panel to decide which copy they would prefer to see.",
              ],
              answer: 1,
              feedback: [
                "The newest file is not necessarily the correct one. Check differences against evidence.",
                "Correct: one authoritative copy, with each difference settled against the evidence and logged, restores trust.",
                "Codes are claims about evidence; there is no meaningful average of R and M.",
                "The panel needs the programme's agreed evidence, not a choice between inconsistent versions.",
              ],
              explain: "Data problems are fixed by naming one source of truth and reconciling differences against the evidence, with each change recorded.",
            },
            {
              type: "single",
              prompt: "A programme removes outcome PO4. What should happen to the outcome IDs?",
              options: [
                "Renumber PO5 onwards so the list runs from PO1 without gaps",
                "Reuse PO4 for the next new outcome the programme adds",
                "Retire PO4, keep other IDs unchanged and log it",
                "Keep PO4 as an empty column so that the numbering has no gap",
              ],
              answer: 2,
              feedback: [
                "Renumbering makes old versions, reports and links point to the wrong outcomes.",
                "A reused ID makes history ambiguous: PO4 would mean two different things.",
                "Correct: stable IDs keep old and new versions comparable.",
                "An empty column looks like a coverage gap. Retire the ID and record why.",
              ],
              explain: "Identifiers should never shift or be reused. Retire removed IDs and record the change in the log.",
            },
          ],
          takeaways: [
            "Spreadsheets, curriculum management systems and platform outcomes tools each suit different jobs; many programmes combine them.",
            "Keep one source of truth, dated versions and a change log.",
            "Use stable IDs and a fixed list of codes; put doubts in a notes column.",
          ],
        },
        {
          id: "heat-maps-and-coverage-charts",
          title: "Heat maps and coverage charts",
          objectives: [
            "Design an accessible heat map of a curriculum map that does not rely on colour alone",
            "Choose between a heat map and an outcome coverage chart for a given audience and question",
            "Turn map data into table rows and outcome totals ready for a heat map or coverage chart",
          ],
          body: `A forty-course map is hard to read as a raw grid. Visualisation makes its patterns visible at a glance. Two visuals do most of the work: the heat map and the outcome coverage chart.

## Heat maps

A **heat map** is a grid in which shading shows the value of each cell. For a curriculum map, rows are courses, ordered by stage from top to bottom, and columns are outcomes. Cells are shaded from light for I, through medium for R, to dark for M, and blank cells stay unshaded. Ordered this way, a column should darken as you read down it. Patterns jump out:

- A column that never turns dark is an outcome with no M.
- A row crowded with dark cells is a possible overload.
- A dark cell above a light one in the same column is a possible sequence error.

Make the heat map accessible. Information must not depend on colour alone, so put the code letter in every cell. Use a light-to-dark scale of one colour, not red and green, which many people cannot tell apart. Add a legend, and offer the underlying table as a text alternative.

## Outcome coverage charts

An **outcome coverage chart** summarises each outcome as a bar, split into the number of courses coding it I, R and M. It answers "Is each outcome introduced, reinforced and mastered somewhere?" in seconds, which suits review panels and committees. It hides order: you cannot see which course comes when.

| Visual | Best for | What it hides |
|---|---|---|
| Heat map ordered by stage | Course leads in a workshop; seeing rows, columns and sequence together | Totals; hard to read on small screens when there are many courses |
| Outcome coverage chart | Panels and committees comparing outcomes quickly | Which courses contribute and in what order |

## Worked example: a games design diploma

:::example Pembrook College's games design diploma
Pembrook College (fictional) runs a two-year games design diploma with 12 courses and six outcomes. The programme leader prepares a heat map for a course leads' workshop. Part of it is shown here with letters; in the chart itself, I is lightest and M darkest.

| Course (term) | PO1 | PO2 | PO3 | PO4 | PO5 | PO6 |
|---|---|---|---|---|---|---|
| Game Design Basics (1) | I | I | | | I | |
| Digital Art 1 (1) | | | I | | | |
| Level Design (2) | R | R | | | | |
| Programming for Games 1 (2) | | | | I | | |
| Narrative Design (3) | | R | | | R | |
| Programming for Games 2 (4) | | | | R | | |
| Team Game Project (5) | M | M | R | M | M | I |
| Portfolio and Industry Practice (6) | | | M | | | R |

For the college's quality committee, she prepares a coverage chart instead. Its key finding is that PO6, "Work professionally with industry clients", has one I, one R and no M.

The committee needed only the coverage chart to see the gap. The course leads needed the heat map. It showed them that PO6 first appears in term 5, far too late to reach mastery, and that Team Game Project carries M codes for four of the six outcomes, a likely overload. The same data, drawn two ways, served two audiences.
:::

## Misconception: "A red, amber and green heat map is clearest"

Traffic-light colours are popular, but they mislead in two ways. They imply a judgement: an I cell shown in red looks like a failure, when introducing an outcome early is exactly right. And red and green are hard to tell apart for many people with colour vision deficiencies. Combined with colour-only cells, they fail the WCAG requirement that information must not rely on colour. Use a single light-to-dark scale, show the letters, and add a legend.

## In practice

Most spreadsheets can turn a coded grid into a heat map in minutes with conditional formatting, and can draw a stacked bar chart from a small totals table. Generate every chart from the source of truth, date it and note the map version it shows. The optional exercise below does the preparation in JavaScript: it turns the map data into the rows a heat map table needs and the totals a coverage chart needs.`,
          keyTerms: [
            { term: "Outcome coverage chart", definition: "A chart with one bar per outcome, split into the number of courses coding it I, R and M." },
            { term: "Sequential colour scale", definition: "Shades of one colour from light to dark, used so that darker means a later stage." },
            { term: "Text alternative", definition: "A text version of a visual's information, such as its key finding and underlying table, for people who cannot see the visual." },
          ],
          resources: [
            { title: "Heat map (Wikipedia)", url: "https://en.wikipedia.org/wiki/Heat_map", note: "How heat maps encode values as colour, with examples" },
            { title: "Understanding Use of Color (W3C WAI)", url: "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html", note: "Why a heat map must not rely on colour alone" },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Optional: prepare heat map rows and coverage totals",
            prompt: `**Optional, for learners who write some JavaScript.** If you don't code, read the hints and the solution to see how chart data is prepared, or skip this exercise. Nothing later depends on it.

The map uses the same shape as in module 4: an object whose keys are course names, each holding an object of outcome ids and codes \`"I"\`, \`"R"\` or \`"M"\`. Blank cells are left out.

Write two functions.

1. \`heatmapRows(map, outcomes)\` returns an array of rows for a heat map table. The first row is \`"Course"\` followed by each outcome id, in the order given in \`outcomes\`. Then comes one row per course, in the map's order: the course name, then that course's code for each outcome, or an empty string \`""\` where the cell is blank.
2. \`outcomeTotals(map, outcomes)\` returns one row per outcome, in the order given, for a coverage chart: \`[outcome, numberOfI, numberOfR, numberOfM]\`. An outcome that no course addresses gets zeros.

For example, with \`{ "Course A": { "PO1": "I", "PO2": "R" } }\` and outcomes \`["PO1", "PO2"]\`, \`heatmapRows\` returns \`[["Course", "PO1", "PO2"], ["Course A", "I", "R"]]\` and \`outcomeTotals\` returns \`[["PO1", 1, 0, 0], ["PO2", 0, 1, 0]]\`.

The starter includes a sample map and outcome list. Keep the sample data as given: some tests use it.`,
            starter: `const MAP = {
  "Game Design Basics": { PO1: "I", PO2: "I", PO5: "I" },
  "Level Design": { PO1: "R", PO2: "R" },
  "Narrative Design": { PO2: "R", PO5: "R" },
  "Team Game Project": { PO1: "M", PO2: "M", PO4: "M", PO5: "M" },
};
const OUTCOMES = ["PO1", "PO2", "PO3", "PO4", "PO5"];

function heatmapRows(map, outcomes) {
  // 1. Start with a header row: "Course", then each outcome id in order.
  // 2. For each course in the map, build a row: the course name, then the
  //    code for each outcome, or "" where the course leaves it blank.
  return [];
}

function outcomeTotals(map, outcomes) {
  // For each outcome, in order, return [outcome, number of I, number of R, number of M].
  return [];
}

console.log(heatmapRows(MAP, OUTCOMES));
console.log(outcomeTotals(MAP, OUTCOMES));`,
            solution: `const MAP = {
  "Game Design Basics": { PO1: "I", PO2: "I", PO5: "I" },
  "Level Design": { PO1: "R", PO2: "R" },
  "Narrative Design": { PO2: "R", PO5: "R" },
  "Team Game Project": { PO1: "M", PO2: "M", PO4: "M", PO5: "M" },
};
const OUTCOMES = ["PO1", "PO2", "PO3", "PO4", "PO5"];

function heatmapRows(map, outcomes) {
  const rows = [["Course", ...outcomes]];
  for (const course of Object.keys(map)) {
    const row = map[course];
    rows.push([course, ...outcomes.map((outcome) => row[outcome] || "")]);
  }
  return rows;
}

function outcomeTotals(map, outcomes) {
  return outcomes.map((outcome) => {
    const counts = { I: 0, R: 0, M: 0 };
    for (const course of Object.keys(map)) {
      const code = map[course][outcome];
      if (code in counts) counts[code] += 1;
    }
    return [outcome, counts.I, counts.R, counts.M];
  });
}

console.log(heatmapRows(MAP, OUTCOMES));
console.log(outcomeTotals(MAP, OUTCOMES));`,
            tests: [
              { name: "heatmapRows starts with a header row of Course and the outcomes", check: "JSON.stringify(heatmapRows(MAP, OUTCOMES)[0]) === JSON.stringify(['Course', 'PO1', 'PO2', 'PO3', 'PO4', 'PO5'])" },
              { name: "heatmapRows has the header plus one row per course", check: "heatmapRows(MAP, OUTCOMES).length === 5" },
              { name: "heatmapRows fills blank cells with empty strings", check: "JSON.stringify(heatmapRows(MAP, OUTCOMES)[3]) === JSON.stringify(['Narrative Design', '', 'R', '', '', 'R'])" },
              { name: "heatmapRows orders columns by the outcomes list", check: "JSON.stringify(heatmapRows({ A: { PO1: 'I', PO2: 'M' } }, ['PO2', 'PO1'])[1]) === JSON.stringify(['A', 'M', 'I'])" },
              { name: "outcomeTotals counts I, R and M for one outcome", check: "JSON.stringify(outcomeTotals(MAP, OUTCOMES)[1]) === JSON.stringify(['PO2', 1, 2, 1])" },
              { name: "outcomeTotals gives zeros for an outcome no course addresses", check: "JSON.stringify(outcomeTotals(MAP, OUTCOMES)[2]) === JSON.stringify(['PO3', 0, 0, 0])" },
              { name: "outcomeTotals returns one row per outcome, in list order", check: "outcomeTotals(MAP, OUTCOMES).map((row) => row[0]).join(',') === 'PO1,PO2,PO3,PO4,PO5'" },
            ],
            hints: [
              "Build the header with the spread operator: [\"Course\", ...outcomes] gives \"Course\" followed by every outcome id.",
              "Loop over Object.keys(map) to get the courses in order. For each course, outcomes.map((outcome) => row[outcome] || \"\") gives one cell per outcome, with \"\" for blanks.",
              "For outcomeTotals, use outcomes.map(...) so the rows come out in the right order. Inside, start a counter object { I: 0, R: 0, M: 0 } for each outcome.",
              "Loop over the courses, read map[course][outcome], and add one to the matching counter if the code is I, R or M. Return [outcome, counts.I, counts.R, counts.M].",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A quality committee has ten minutes to check whether each of a programme's eight outcomes is introduced, reinforced and mastered somewhere. The programme has 36 courses.",
              prompt: "Which visual should the programme leader bring?",
              options: [
                "An outcome coverage chart with one bar per outcome, split into I, R and M",
                "The full heat map of all 36 courses, printed on a single page",
                "A prerequisite diagram showing every link between the 36 courses by term",
                "The raw spreadsheet of codes, so members can filter and sort it themselves",
              ],
              answer: 0,
              feedback: [
                "Correct: the coverage chart answers exactly this question at a glance.",
                "A 36-row heat map holds the answer but makes the committee hunt for it.",
                "Prerequisite links say nothing about whether outcomes are mastered.",
                "Raw data in a short meeting shifts the analysis onto the committee.",
              ],
              explain: "Choose the visual that answers the audience's question. A coverage chart compares outcomes quickly; a heat map suits detailed work on sequence.",
            },
            {
              type: "single",
              prompt: "Which design makes a curriculum heat map accessible?",
              options: [
                "Red for I, amber for R and green for M, with a legend beside the chart",
                "Shading only, with no letters, to keep the chart uncluttered",
                "A rainbow scale, so that each code has a very distinct colour",
                "One-colour light-to-dark shading with a letter in each cell",
              ],
              answer: 3,
              feedback: [
                "Red and green are hard for many people to tell apart, and the colours imply judgements.",
                "Without letters, the information depends on colour alone.",
                "Rainbow scales have no natural order and still rely on colour alone.",
                "Correct: an ordered single-colour scale plus letters works for everyone.",
              ],
              explain: "Information must not depend on colour alone. Letters in the cells, an ordered single-colour scale and a legend meet that need.",
            },
          ],
          takeaways: [
            "Heat maps ordered by stage show rows, columns and sequence; coverage charts compare outcomes quickly.",
            "Put the letter in every cell and use a single light-to-dark scale, never colour alone.",
            "Choose the visual for the audience's question, and generate it from the source of truth.",
          ],
        },
        {
          id: "prerequisite-diagrams-and-choosing-visuals",
          title: "Prerequisite diagrams and choosing the right visual",
          objectives: [
            "Draw a prerequisite diagram laid out by stage and read it for long chains and bottlenecks",
            "Match a visualisation to the question a specific audience needs answered",
            "Write a text alternative that states a map visual's key finding",
          ],
          body: `Module 4 treated prerequisites as a directed acyclic graph and checked them for cycles and over-long chains. That analysis is for the programme team. This lesson is about drawing prerequisites for other people, such as advisers, timetablers, managers and learners, and about choosing the right visual for each audience.

## Drawing a prerequisite diagram

Draw each course as a box and each prerequisite as an arrow from the earlier course to the later one. Then lay the boxes out in columns by stage, so that time runs from left to right. That one decision makes the diagram readable to people who have never heard of a graph:

- **Long chains** appear as rows of boxes linked across many columns.
- **Bottlenecks** appear as boxes with many arrows leaving them. If learners fail or miss such a course, many later courses are blocked.
- **Backward arrows**, pointing from right to left, show a prerequisite that is timetabled after the course that needs it.
- **Unlinked boxes** are courses with no prerequisites, which is often fine for options.

Keep the diagram to the prerequisites that matter for the question. A diagram of every link in a sixty-course programme is accurate and useless.

## Choosing the visual

Each visual answers one question for one audience.

| Question | Audience | Visual |
|---|---|---|
| Is every outcome mastered somewhere? | Review panel, quality committee | Outcome coverage chart |
| Which courses contribute to each outcome, and in what order? | Course leads in a workshop | Heat map ordered by stage |
| Which courses must come before which? | Advisers, timetablers, flexible-route learners | Prerequisite diagram by stage |
| How does the programme build towards what I will be able to do? | Students | Student-facing journey for each outcome |
| When do the summative deadlines fall? | Course leads, learner support staff | Assessment calendar shaded by week |

Every visual also needs a **text alternative**: a sentence or two stating the key finding, plus access to the underlying table. Writing it has a useful side effect. If you cannot state the key finding in two sentences, the visual probably is not showing one.

## Worked example: a graduate management academy

:::example Harbourline Logistics' graduate management academy
Harbourline Logistics (a fictional freight company) runs an 18-month graduate management academy of ten modules over six quarters. The academy director asks why graduates who fail a module so often finish late. The learning team lists the prerequisites.

| Module | Prerequisites |
|---|---|
| M1 Logistics Fundamentals | none |
| M2 Warehouse Operations | M1 |
| M3 Transport Planning | M1 |
| M4 Data for Operations | M1 |
| M5 Leading Teams | none |
| M6 Network Optimisation | M3, M4 |
| M7 Customer Contracts | M3 |
| M8 Operational Finance | M4 |
| M9 Site Management Placement | M2, M5, M6 |
| M10 Strategic Project | M7, M8, M9 |

The team draws the diagram in columns by quarter. Two things are obvious at once. Every other module except Leading Teams depends on M1, directly or indirectly. And M4, Data for Operations, sits on one of the two longest chains, M1 to M4 to M6 to M9 to M10, while also feeding M8. Graduates who fail M4 are delayed on four later modules. The director had not known that M4 also has the academy's highest resit rate.

The text alternative reads: "Prerequisite diagram of ten modules over six quarters. Every other module except Leading Teams depends on Logistics Fundamentals. Data for Operations feeds four later modules, including the final project, so a failure there delays much of the second half of the programme." The academy adds extra support to M4 and a resit opportunity within the same quarter.
:::

## Misconception: "One visual should show everything"

It is tempting to build a single master chart with codes, prerequisites, assessment weights and inclusion notes layered together. Nobody can read it. Each extra layer makes the key finding harder to see. Keep the table as the source of truth and generate several simple views, each answering one question for one audience.

## In practice

Prerequisite diagrams can be drawn by hand for a workshop, in diagramming software, or generated from the prerequisite list. Review reports usually include two or three visuals, each with a caption, a text alternative and the map version it was drawn from. When the map changes, the visuals are regenerated rather than edited by hand.`,
          keyTerms: [
            { term: "Prerequisite diagram", definition: "A drawing of courses as boxes and prerequisites as arrows, laid out by stage so that time runs in one direction." },
            { term: "Bottleneck course", definition: "A course that many later courses depend on, so failing or missing it blocks much of the programme." },
            { term: "Backward arrow", definition: "A prerequisite arrow pointing against the direction of time, showing a prerequisite scheduled after the course that needs it." },
          ],
          resources: [
            { title: "Directed acyclic graph (Wikipedia)", url: "https://en.wikipedia.org/wiki/Directed_acyclic_graph", note: "The graph structure behind a prerequisite diagram" },
          ],
          exercise: {
            type: "reflect",
            title: "Draw a prerequisite diagram and describe it",
            prompt: `A science foundation programme has seven modules.

| Module | Term | Requires |
|---|---|---|
| A Numeracy | 1 | none |
| B Lab Skills | 1 | none |
| C Statistics | 2 | A |
| D Research Design | 2 | B |
| E Data Analysis | 3 | C and D |
| F Project | 4 | E |
| G Science Writing | 4 | B |

1. Draw the diagram in columns by term, on paper or as text arrows.
2. Find the longest chain or chains and the module that the most later modules depend on.
3. Write a text alternative that states what the reader should conclude.`,
            guidance: `A strong answer:

- **Places modules by term** with arrows pointing from a prerequisite to the module that needs it.
- **Traces chains through indirect links**, not only direct arrows.
- **Writes a text alternative that states the finding**, not a description of boxes and arrows.`,
            modelAnswer: `Arrows: A to C, B to D, C to E, D to E, E to F, B to G.

There are two longest chains of four modules: A, C, E, F and B, D, E, F. Lab Skills has the most dependants: D, E, F and G all rely on it, directly or indirectly.

Text alternative: "Lab Skills matters most: four later modules depend on it. Failing it, or Numeracy, delays the final Project, because both start a four-module chain through Data Analysis." `,
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A prerequisite diagram laid out by term shows an arrow running from a term-4 course back to a term-3 course.",
              prompt: "What does this most likely show?",
              options: [
                "A bottleneck course that many later courses depend on",
                "A cycle that makes both courses impossible to take",
                "A prerequisite timetabled after the course that needs it",
                "An option course with no links to the core programme",
              ],
              answer: 2,
              feedback: [
                "A bottleneck shows as many arrows leaving one box, not an arrow pointing backwards.",
                "A cycle needs a route back to the start; one backward arrow shows a timing problem.",
                "Correct: a backward arrow means the timetable runs the prerequisite too late.",
                "Unlinked boxes look like this, not backward arrows.",
              ],
              explain: "Laying the diagram out by stage turns timing errors into arrows that point the wrong way.",
            },
            {
              type: "single",
              prompt: "Which is the best text alternative for an outcome coverage chart?",
              options: [
                "\"Chart showing the programme outcomes and their I, R and M code counts.\"",
                "\"All seven outcomes are mastered except PO6, which is only introduced.\"",
                "\"A stacked bar chart in three shades of blue on a white background.\"",
                "\"See the chart above for the full results of the mapping analysis.\"",
              ],
              answer: 1,
              feedback: [
                "This describes what the chart is about, not what it shows.",
                "Correct: it states the key finding in a sentence that someone who cannot see the chart can use.",
                "Describing colours does not convey the information.",
                "This sends the reader back to the visual they cannot see.",
              ],
              explain: "A text alternative states the visual's key finding, with the underlying table available for detail.",
            },
          ],
          takeaways: [
            "Lay prerequisite diagrams out by stage so chains, bottlenecks and backward arrows are visible.",
            "Choose each visual for one audience and one question; avoid all-in-one charts.",
            "Every visual needs a text alternative that states its key finding.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario:
              "A programme's map has been edited by several people since its last review. The analysis now says PO7 has no M, but the course leads insist the capstone assesses it. Investigation shows that one editor deleted PO5 and renumbered the outcomes after it.",
            prompt: "What is the most likely explanation, and the right fix?",
            options: [
              "The capstone does not really assess PO7, so the course leads should be challenged.",
              "The course leads changed their codes, so the latest codes should stand.",
              "PO7 should be removed, since nobody agrees where it is assessed.",
              "Renumbering shifted the codes onto the wrong outcomes; restore the IDs and retire PO5.",
            ],
            answer: 3,
            feedback: [
              "The evidence points to a data problem, not to the course leads.",
              "Check what changed first. After many edits, shifted IDs can move codes without any change in teaching.",
              "Removing an outcome because of a data error would compound the problem.",
              "Correct: renumbering breaks the link between IDs and meanings. Stable IDs and a change log prevent it.",
            ],
            explain: "Stable identifiers are essential. Renumbering after a deletion silently moves codes onto different outcomes.",
          },
          {
            type: "multi",
            prompt: "Which features make a curriculum heat map accessible? Select all that apply.",
            options: [
              "Red for I, amber for R and green for M",
              "The code letter shown in every shaded cell",
              "Colour alone, with a legend underneath the chart",
              "The underlying table offered as a text alternative",
            ],
            answers: [1, 3],
            feedback: [
              "No: red and green are hard for many people to distinguish, and traffic lights imply judgements.",
              "Yes: letters mean the information does not depend on colour.",
              "No: a legend does not help people who cannot tell the colours apart.",
              "Yes: the table gives everyone access to the full data.",
            ],
            explain: "Information must not rely on colour alone. Letters, an ordered scale and a text alternative make the heat map usable by everyone.",
          },
          {
            type: "order",
            prompt: "Put the steps for producing a heat map for a review report in order.",
            items: [
              "Confirm which copy is the single source of truth",
              "Check that every ID is valid and every code is I, R, M or blank",
              "Order the course rows by stage",
              "Apply a light-to-dark scale with the letter in each cell",
              "Add the caption, text alternative, date and map version",
            ],
            explain: "Clean, authoritative data comes first; then layout and accessible encoding; then the caption, text alternative, date and version that make the chart trustworthy.",
          },
          {
            type: "fill",
            prompt: "The one authoritative copy of a curriculum map, from which every other copy, chart and report is produced, is called the single source of ____.",
            accept: ["truth"],
            explain: "A single source of truth stops copies from drifting apart and makes every chart traceable to agreed data.",
          },
          {
            type: "single",
            prompt: "An adviser asks for a visual to help part-time learners plan which courses to take each term. Which should you give them?",
            options: [
              "An outcome coverage chart showing the I, R and M counts",
              "A prerequisite diagram laid out by term",
              "A heat map of codes for every course and outcome",
              "The decision log from the last mapping workshop",
            ],
            answer: 1,
            feedback: [
              "Coverage counts do not tell learners which courses must come first.",
              "Correct: it shows which courses depend on which, in time order.",
              "A heat map shows contribution to outcomes, not dependencies between courses.",
              "The decision log is internal working material about codes.",
            ],
            explain: "Planning a route needs dependencies over time, which a prerequisite diagram by stage shows best.",
          },
          {
            type: "scenario",
            scenario:
              "A prerequisite diagram shows that one second-term course has arrows leading to six later courses. The course also has a high resit rate.",
            prompt: "What is the best interpretation?",
            options: [
              "It is a bottleneck: failing it blocks six courses, so support and resit timing deserve attention.",
              "It is a cycle in the prerequisite chain, and some of the six arrows leaving the course must be removed.",
              "It is redundant coverage of one outcome repeated across six later courses.",
              "It is an overloaded course and should be split into two smaller courses before next year.",
            ],
            answer: 0,
            feedback: [
              "Correct: many dependants plus a high resit rate make it a priority for support, and its prerequisites worth checking.",
              "Many arrows leaving a course is not a cycle; a cycle needs a route back to the start.",
              "Prerequisite arrows show dependencies, not repeated coverage.",
              "Overload is a row finding in the outcome map, not something a prerequisite diagram shows.",
            ],
            explain: "Bottlenecks are courses with many dependants. When learners struggle there, the delay spreads through the programme.",
          },
        ],
      },
    },
    {
      id: "using-maps-for-review-and-change",
      title: "Using maps for review and change",
      summary: "Use the map in annual monitoring and periodic review, prioritise findings, write a curriculum review report with owned recommendations, monitor whether changes work, and review the whole course.",
      lessons: [
        {
          id: "programme-review-cycles",
          title: "Review cycles and prioritising map findings",
          objectives: [
            "Describe the role of a curriculum map in annual monitoring, periodic review and triggered reviews",
            "Prioritise map findings by their impact on learners, the strength of the evidence and the effort needed to change",
            "Rewrite a finding as a specific recommendation with an action, an owner, a date and a success measure",
          ],
          body: `A map earns its keep when it changes decisions. Most programmes make curriculum decisions within review cycles, so the map needs a regular place in them. Each cycle asks something different of it.

## Where the map fits

| Cycle | Typical rhythm | What the map contributes | Questions it helps answer |
|---|---|---|---|
| Annual monitoring | Every year | Updated after course changes; checks rerun; criterion-level results added | Did any change this year break coverage or sequence? Which outcomes show weak results? |
| Periodic review | Every few years | A full re-map, analysis and report for a review panel | Does the programme still meet its outcomes, standards and learners' needs? |
| Triggered review | When something changes | A targeted re-map of the affected outcomes | What does a new professional standard, falling results or a merger mean for the programme? |

Annual monitoring keeps the map alive, so periodic review starts from current data rather than a three-year-old spreadsheet.

## From findings to priorities

A full analysis usually produces more findings than a team can act on at once. Prioritise with three questions.

1. **Impact.** How many learners does it affect, and how seriously? An outcome promised to a professional body that is never assessed matters more than mild repetition.
2. **Evidence.** How solid is the finding? A gap confirmed by the map, assessment briefs and results is stronger than one unchecked code.
3. **Effort.** How big is the change? Rewording a rubric criterion is small; creating a new course that needs formal approval is large.

| Priority | Rule of thumb |
|---|---|
| Act this cycle | Serious impact on learners or standards, with solid evidence, even if the effort is large |
| Quick win | Real but limited impact, low effort: do it soon |
| Next cycle | Real impact, but a large change that needs planning or approval |
| Check the evidence first | Impact unclear or evidence weak: confirm before acting |

## From finding to recommendation

A finding says what is wrong. A recommendation says who will do what, by when, and how everyone will know it worked. "Improve teamwork assessment" is a wish. "Add a criterion judging individual contribution to the Product Development 2 group project rubric, owned by its course lead, for next year's cohort, and check criterion results at the next annual monitoring" is a recommendation.

## Worked example: a biomedical science degree

:::example Marlpit University's biomedical science degree
Marlpit University (fictional) has a periodic review next year for its three-year biomedical science degree. The map analysis produces six findings, which the team rates.

| Finding | Impact | Evidence | Effort | Priority |
|---|---|---|---|---|
| PO8, communicating findings to patients and the public, is never coded M | High: a promised outcome with no summative evidence | Map; external examiner's report | Medium: a new capstone criterion | Act this cycle |
| Statistics is taught in year 3, but the year-2 research project needs it | High: a sequence error for every learner | Map; project marks; student feedback | Large: moving a course needs approval | Act this cycle |
| Lab safety is introduced at the same level in three year-1 courses | Limited: wasted time | Map; student survey | Low: agree one course to teach it | Quick win |
| Four year-1 deadlines fall in week 11 of term 2 | Medium | Assessment calendar | Low: move one task | Quick win |
| Case studies come almost entirely from hospital laboratories, while many graduates work in industry | Medium | Content audit; employer panel | Medium | Next cycle |
| One course codes M for six of the eight outcomes | Unclear | Map only; codes not yet checked against the rubric | Low to check | Check the evidence first |

The team starts the two high-priority changes, makes the quick wins this term, schedules the case-study work and asks the course lead to walk through the rubric before anyone draws conclusions about the sixth finding.
:::

## Misconception: "A good review fixes as many findings as possible"

Counting fixes rewards easy, cosmetic changes. One serious finding, such as an outcome that is never assessed, matters more than five small redundancies. Acting on weak evidence is also risky: the "overloaded" course in Marlpit's list may be fine once its rubric is checked. Prioritise by impact and evidence, and treat effort as a guide to timing, not a reason to ignore what matters.

## In practice

Many quality offices provide templates for annual monitoring and periodic review. Programme teams that keep the map as a standing appendix, updated every year, find periodic review much lighter. Programme evaluation as a wider discipline offers further methods for judging whether a programme achieves what it intends.`,
          keyTerms: [
            { term: "Annual monitoring", definition: "A yearly, lighter check on a programme's operation and results, between periodic reviews." },
            { term: "Triggered review", definition: "A targeted review prompted by a change, such as a new external standard or falling results." },
            { term: "Recommendation", definition: "A specific action with an owner, a date and a way of judging success, written in response to a finding." },
          ],
          resources: [
            { title: "Program evaluation (Wikipedia)", url: "https://en.wikipedia.org/wiki/Program_evaluation", note: "Wider methods for judging whether a programme achieves its aims" },
          ],
          exercise: {
            type: "classify",
            title: "Set the priority",
            prompt: "Sort each map finding by the priority it most deserves.",
            categories: ["Act this cycle", "Quick win", "Check the evidence first"],
            items: [
              { text: "An outcome required by the professional body is never assessed, confirmed by the map and every assessment brief", category: "Act this cycle" },
              { text: "A prerequisite cycle means no learner can enrol in two core courses without special permission", category: "Act this cycle" },
              { text: "Criterion results show the same outcome is weakest across three cohorts, and the map shows no reinforcement before the capstone", category: "Act this cycle" },
              { text: "Two year-1 courses teach referencing at the same level, and both course leads agree one can drop it", category: "Quick win" },
              { text: "The student-facing map still shows the old name of a course renamed last year", category: "Quick win" },
              { text: "Two deadlines in different courses fall on the same day, and one task could move a week earlier", category: "Quick win" },
              { text: "One course codes M for seven outcomes, but nobody has checked its rubric", category: "Check the evidence first" },
              { text: "A single survey comment says one outcome is \"never taught\"", category: "Check the evidence first" },
              { text: "One course lead believes an outcome is outdated, but employers have not been asked", category: "Check the evidence first" },
            ],
            explain:
              "Serious, well-evidenced findings are acted on this cycle whatever the effort. Small, easy fixes are quick wins. Findings resting on one unchecked source need their evidence confirmed before anyone acts on them.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A programme team can make only two changes before next year's intake. Its findings include: an outcome never assessed anywhere; a sequence error affecting every learner; mild repetition in two year-1 courses; and a capstone rubric with inconsistent formatting.",
              prompt: "Which two should it choose?",
              options: [
                "The outcome that is never assessed and the sequence error",
                "The repetition and the rubric formatting, because both are quick",
                "The sequence error and the rubric formatting, for one large and one small change",
                "The repetition and the outcome that is never assessed, to balance the workload",
              ],
              answer: 0,
              feedback: [
                "Correct: both have serious impact on learners and standards, so they come first.",
                "Quick changes are welcome, but these two leave the serious problems in place.",
                "Formatting is cosmetic; mixing sizes is not a reason to skip a serious finding.",
                "Workload balance should not displace a sequence error that affects every learner.",
              ],
              explain: "Prioritise by impact on learners and standards, supported by solid evidence. Effort guides timing, not importance.",
            },
            {
              type: "single",
              prompt: "Which is a well-formed recommendation?",
              options: [
                "\"Teamwork should be assessed more effectively and more consistently across the whole programme.\"",
                "\"All course leads should improve teamwork assessment by next year.\"",
                "\"Capstone lead adds a contribution criterion next year; results reviewed yearly.\"",
                "\"Teamwork assessment is weak, as several colleagues have noticed during this year.\"",
              ],
              answer: 2,
              feedback: [
                "This states a wish, with no action, owner, date or success measure.",
                "Nobody in particular owns it, and 'improve' gives no action to check.",
                "Correct: it names the action, the owner, the timing and how success will be checked.",
                "This is a finding, and a weakly evidenced one, not a recommendation.",
              ],
              explain: "A recommendation names a specific action, an owner, a date and how the team will know it worked.",
            },
          ],
          takeaways: [
            "Annual monitoring keeps the map current; periodic and triggered reviews use it in depth.",
            "Prioritise findings by impact and evidence; let effort guide timing.",
            "Turn each finding into a recommendation with an action, an owner, a date and a success measure.",
          ],
        },
        {
          id: "writing-the-review-report",
          title: "Writing a curriculum review report",
          objectives: [
            "Structure a curriculum review report so that every recommendation can be traced to evidence from the map",
            "Complete a findings and recommendations table with finding, evidence, impact, recommendation, owner and priority",
            "Rewrite judgemental statements as neutral, evidence-based findings",
          ],
          body: `The review report is what most people will actually read. The programme committee, the quality office, external examiners and review panels rarely open the full map. They read the report and decide from it, so it must carry the evidence with it.

## A report structure

1. **Summary**, one page: the purpose, the scope and the top three recommendations.
2. **Scope and method**: which programme and map version, who contributed, the decision rules and evidence standards, and the limits of the work.
3. **The map in pictures**: a heat map, a coverage chart and an assessment calendar, each with a caption, a text alternative and the map version.
4. **Findings and recommendations**: the table below.
5. **Strengths**: what the map shows working well.
6. **Implementation and monitoring plan**: when each change happens and how success will be checked.
7. **Appendices**: the full map, decision log, change log and stakeholder plan.

## The findings and recommendations template

This table is the heart of the report. Reuse it in every review cycle.

| Finding | Evidence from the map | Impact | Recommendation | Owner | Priority |
|---|---|---|---|---|---|
| | | | | | |

Guidance for each column:

- **Finding**: one problem, stated neutrally, as a property of the programme.
- **Evidence from the map**: cite specific cells, columns, visuals or data, so a reader can check it.
- **Impact**: who is affected and how, for learners and for standards.
- **Recommendation**: a specific action and when it will happen.
- **Owner**: a role, never "the team" or "all staff".
- **Priority**: act this cycle, quick win, next cycle or check the evidence first.

## Writing neutrally

Reports are read by the people whose courses they describe. Neutral, specific language is both kinder and more persuasive.

| Avoid | Prefer |
|---|---|
| "Dr Lee's course fails to assess teamwork." | "No summative criterion in the programme judges PO5. The nearest is the Product Development 2 group report, marked as a single group grade." |
| "Students are overwhelmed." | "Four summative deadlines fall in week 11 of term 2 (assessment calendar). Student survey comments name the same week." |
| "The programme is badly sequenced." | "Statistics is taught in year 3, but the year-2 research project requires it (heat map, PO3 column)." |

## Worked example: a marine biology degree

:::example Gilverton University's marine biology degree
Gilverton University (fictional) is preparing a periodic review of its three-year marine biology degree. The review lead drafts the findings table.

| Finding | Evidence from the map | Impact | Recommendation | Owner | Priority |
|---|---|---|---|---|---|
| PO4, "Plan and carry out safe fieldwork at sea", is never coded M | PO4 column: I in Field Skills 1, R in Coastal Ecology; no summative criterion in any later course | Graduates may have no assessed evidence for a safety-critical outcome | Add a PO4 criterion to the year-3 Research Cruise assessment from next academic year | Research Cruise course lead | Act this cycle |
| Data analysis is introduced twice at the same level | Quantitative Methods 1 and Marine Data 1 both code I for PO3, with near-identical tasks (decision log entry 12) | Time lost; learners report repetition | Introduce PO3 in Quantitative Methods 1 only; Marine Data 1 reinforces it | Year 1 coordinator | Quick win |
| Students cannot see how option courses relate to the outcomes | No student-facing map exists; student panel comments | Uninformed option choices | Publish a student-facing map in the handbook before option choices open | Programme administrator | Next cycle |

The summary page leads with the first finding. The strengths section notes that PO2, laboratory technique, is reinforced in every year with assessed practicals, a pattern the panel later praises. Before the report goes to committee, each course lead named in it reads the draft and corrects two factual errors.
:::

## Misconception: "A thorough report lists every problem the map found"

A long, flat list buries the findings that matter and exhausts readers. Group related findings, lead with the highest priorities and move minor ones to an appendix. Include strengths too. A report that lists only problems invites defensiveness and gives a false picture of the programme. Panels trust reports that show balanced judgement.

## In practice

Experienced review leads share the draft with every named course lead before it goes to committee, so there are no surprises and factual errors are corrected early. They keep the template unchanged between cycles, so each review can show what happened to the previous review's recommendations.`,
          keyTerms: [
            { term: "Findings and recommendations table", definition: "The report's core table: finding, evidence from the map, impact, recommendation, owner and priority." },
            { term: "Neutral finding", definition: "A finding stated as a specific, checkable property of the programme rather than a judgement of people." },
            { term: "Implementation and monitoring plan", definition: "The part of a report stating when each change happens and how its success will be checked." },
          ],
          exercise: {
            type: "reflect",
            title: "Draft three rows of a review report",
            prompt: `Use a programme you know, with permission and anonymised, or the Marlpit University findings from the previous lesson. Draft three rows of the findings and recommendations table, including at least one quick win and one finding that needs action this cycle.

| Finding | Evidence from the map | Impact | Recommendation | Owner | Priority |
|---|---|---|---|---|---|
| | | | | | |
| | | | | | |
| | | | | | |

Then write a one-paragraph strengths statement for the same programme, and rewrite one judgemental sentence you have heard or read about a course as a neutral finding.`,
            guidance: `A strong answer:

- States each finding neutrally, as a property of the programme, not of a person or course lead.
- Cites specific evidence a reader could check: named cells or columns, a visual, a decision log entry or a data source.
- Describes impact on learners or standards, not just on staff convenience.
- Writes recommendations as specific actions with timing, rather than wishes such as "improve" or "consider".
- Names a role as owner for every row, never "the team".
- Assigns priorities consistent with impact and evidence: the serious, well-evidenced finding is "act this cycle"; the quick win is genuinely small.
- Includes a real strength, supported by evidence from the map.
- Rewrites the judgemental sentence so it names the evidence and removes blame.`,
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A draft report row reads: Finding: \"Assessment is poor in year 2.\" Evidence: \"General feeling among staff.\" Recommendation: \"Improve assessment.\" Owner: \"The team.\" Priority: \"High.\"",
              prompt: "What is the most important problem with this row?",
              options: [
                "The priority is set too high and should be changed to medium.",
                "The recommendation should come before the evidence in the table.",
                "The row is too short and needs a paragraph of background on year 2.",
                "Nothing in it can be checked or acted on: no cited evidence, specific action or owner.",
              ],
              answer: 3,
              feedback: [
                "The priority cannot be judged at all until the finding and evidence are specific.",
                "Column order is not the problem. The row lacks checkable evidence, a specific action and an owner.",
                "Length is not the issue; a longer vague row is still vague.",
                "Correct: each column must be specific enough for a reader to check the evidence and see who will act.",
              ],
              explain: "Every row needs a specific finding, checkable evidence from the map, a concrete recommendation and a named role as owner.",
            },
            {
              type: "single",
              prompt: "Which is the strongest entry in the \"Evidence from the map\" column?",
              options: [
                "\"PO6 column: I in Year 1 Seminar, then nothing until M in the capstone (figure 2)\"",
                "\"Most colleagues agree that PO6 is not being taught well enough at the moment\"",
                "\"PO6 is a very important outcome for graduates who are entering the profession\"",
                "\"The capstone course lead has raised concerns about PO6 several times this year\"",
              ],
              answer: 0,
              feedback: [
                "Correct: it cites specific cells and a visual that any reader can check.",
                "Agreement is not evidence from the map, and nobody can check it.",
                "This explains why the outcome matters, which belongs under impact, not evidence.",
                "A concern prompts investigation; it is not itself evidence from the map.",
              ],
              explain: "Evidence entries cite specific, checkable parts of the map or its visuals, so readers can verify each finding.",
            },
          ],
          takeaways: [
            "Readers decide from the report, so every recommendation must carry its evidence from the map.",
            "Use the same six-column table every cycle: finding, evidence, impact, recommendation, owner, priority.",
            "Write neutrally, include strengths, and let named course leads check the draft first.",
          ],
        },
        {
          id: "case-study-from-map-to-monitored-change",
          title: "Case study: from map to monitored change",
          objectives: [
            "Trace a complete review cycle from mapping through recommendations, change and monitoring",
            "Choose indicators, with a baseline, that show whether a curriculum change achieved its purpose",
            "Distinguish evidence that a change worked from evidence that it was merely carried out",
          ],
          body: `This lesson follows one programme through a whole cycle, from building the map to checking, a year later, whether the changes worked. Along the way it adds the final piece of the process: monitoring.

## Monitoring after change

Every recommendation should say how success will be judged, and the judgement needs two kinds of evidence. **Implementation evidence** shows that the change happened: the new criterion is in the rubric, the course has moved. **Effect evidence** shows that the change achieved its purpose: results on the criterion improve, extension requests fall, students stop reporting repetition. Implementation is necessary, but only effect evidence tells you whether the change was worth making.

Choose a few indicators before the change, record a baseline from the previous cohort, and agree when to look. One cohort is a small sample, so look for the same direction in more than one source. For a wider framework for evaluating learning, such as Kirkpatrick's four levels, see [Instructional Quality Reviews](#/course/instructional-quality-reviews).

| Change | Implementation evidence | Effect indicators | Baseline | When to check |
|---|---|---|---|---|
| | | | | |

## Case study: a pharmacy degree

:::example Corran Vale University's pharmacy degree
**Trigger.** Corran Vale University (fictional) runs a four-year pharmacy degree with 24 courses and ten programme outcomes. Its professional body has updated its standards, and final-year students report that their last term is overloaded. The programme leader starts a mapping project eighteen months before the periodic review.

**Mapping.** Course leads code their rows from a pre-filled draft and agree codes in two workshops. Two student focus groups and a panel of community and hospital pharmacists contribute, and the updated professional standard serves as the external reference point. The decision log has 31 entries; six unresolved cells are settled within a month by checking rubrics.

**Analysis.** Three findings stand out.

1. PO6, "Counsel patients about their medicines, adapting to each patient's needs", is introduced in year 1 and next appears as M in the final-year placement. Learners get almost three years without reinforcement.
2. The final-year assessment calendar puts five summative tasks in three weeks of term 2.
3. The assessment format profile shows that most summative tasks in years 1 and 2 are timed written exams, and the inclusion service's anonymised data shows that exam adjustment requests cluster there.

**Report and change.** The report rates findings 1 and 2 "act this cycle" and finding 3 "next cycle", each with an owner. Year 2 gains formative counselling practice with simulated patients, and year 3 gains an assessed counselling role-play with a PO6 criterion. Two final-year tasks move into term 1. Final-year students, who started under the old design, are offered optional counselling workshops as a transitional arrangement.

**Monitoring.** The team agrees its indicators in advance.

| Change | Implementation evidence | Effect indicators | Baseline |
|---|---|---|---|
| PO6 reinforcement in years 2 and 3 | New activities and criterion in course handbooks | Placement supervisors' ratings on the PO6 criterion; student confidence comments | Previous cohort's placement ratings |
| Final-year redistribution | Revised calendar published | Extension requests in final-year term 2; survey comments on overload | Previous year's requests and comments |

A year later, every change is implemented. Placement ratings on PO6 are higher than the baseline, and extension requests in term 2 have fallen. But term 1 of the final year now has four deadlines in one fortnight: the fix moved part of the problem. That finding goes straight into annual monitoring, and the cycle continues.
:::

## Misconception: "Once the change is made, the job is done"

Implementation is not success. A change can be carried out perfectly and still fail to help learners, and it can cause side effects elsewhere, as Corran Vale's moved deadlines did. Without indicators and a baseline chosen in advance, teams tend to declare victory because the change happened. Monitoring closes the loop and gives the next review its starting point.

## In practice

Keep indicators few and cheap to collect, ideally from data the programme already has, such as criterion results, extension requests, survey comments and supervisor ratings. Report back to students on what changed and why. Then record the outcome in the map's change log, so the next review can see what was tried and what happened.`,
          keyTerms: [
            { term: "Implementation evidence", definition: "Evidence that a planned change was carried out, such as an updated rubric or a published calendar." },
            { term: "Effect evidence", definition: "Evidence that a change achieved its purpose, such as improved criterion results or fewer extension requests." },
            { term: "Baseline", definition: "The value of an indicator before a change, used to judge whether the change made a difference." },
          ],
          exercise: {
            type: "classify",
            title: "Did it work, or did it just happen?",
            prompt: "A programme added counselling practice in years 2 and 3 and spread out its final-year deadlines. Sort each piece of evidence by what it shows.",
            categories: ["Effect: the change achieved its purpose", "Implementation: the change was carried out"],
            items: [
              { text: "Criterion results on the counselling outcome rise across two cohorts", category: "Effect: the change achieved its purpose" },
              { text: "Extension requests in the final term fall compared with the baseline year", category: "Effect: the change achieved its purpose" },
              { text: "Placement supervisors rate learners' counselling more highly than before", category: "Effect: the change achieved its purpose" },
              { text: "Survey comments about final-year overload become less frequent", category: "Effect: the change achieved its purpose" },
              { text: "The new role-play assessment appears in the year-3 handbook", category: "Implementation: the change was carried out" },
              { text: "The revised assessment calendar has been published to learners", category: "Implementation: the change was carried out" },
              { text: "Every course lead attended the briefing on the changes", category: "Implementation: the change was carried out" },
              { text: "The map now shows the counselling outcome coded R in year 2", category: "Implementation: the change was carried out" },
            ],
            explain:
              "Implementation evidence shows the plan was carried out. Effect evidence compares indicators with a baseline to show whether learners actually benefited. A review needs both.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A year after a review, the programme leader reports: \"All recommendations succeeded: every rubric has been updated and every course handbook rewritten.\"",
              prompt: "What is missing from this claim?",
              options: [
                "A list of the course leads who updated their rubrics on time",
                "Evidence that learners benefited, compared against a baseline",
                "A new curriculum map coded entirely from scratch by the panel",
                "Approval of every handbook by the professional body",
              ],
              answer: 1,
              feedback: [
                "Who updated what is more implementation evidence; it still does not show any effect.",
                "Correct: updated documents show implementation, not that the changes achieved their purpose.",
                "A full re-map is not needed; the question is whether the changes worked.",
                "External approval may matter, but it is not evidence of an effect on learners.",
              ],
              explain: "Success needs effect evidence: indicators chosen in advance and compared with a baseline, not just proof that the change was made.",
            },
            {
              type: "single",
              prompt: "After a change spreads out term 2 deadlines, term 1 now has four deadlines in one fortnight. What does this show?",
              options: [
                "The original change was wrong and should be reversed at once",
                "Term 1 was always overloaded, so the change is not relevant",
                "Monitoring is unnecessary, because the term 2 problem was solved",
                "A side effect that monitoring caught, to feed into the next cycle",
              ],
              answer: 3,
              feedback: [
                "Reversing it would bring back the term 2 problem; adjusting is better.",
                "The new cluster appeared after the change, so the change is the likely cause.",
                "The term 1 cluster is exactly what monitoring exists to catch.",
                "Correct: changes can move problems; monitoring catches side effects and feeds the next review.",
              ],
              explain: "Monitoring looks for intended effects and side effects. Both feed annual monitoring and the next cycle.",
            },
          ],
          takeaways: [
            "A review cycle runs from map to analysis, report, change and monitoring, then back to the map.",
            "Choose a few indicators and a baseline before making a change.",
            "Implementation evidence shows a change happened; effect evidence shows it worked.",
            "Watch for side effects: fixes can move problems elsewhere.",
          ],
        },
        {
          id: "course-review",
          title: "Course review and next steps",
          objectives: [
            "Summarise the curriculum mapping process from choosing a purpose to monitoring change",
            "Assess your own readiness against the course's revision checklist",
            "Choose a next course or project that extends your curriculum mapping practice",
          ],
          body: `You have worked through the whole job of curriculum mapping. This lesson pulls it together, helps you check what you can now do and suggests where to go next.

## The course in summary

| Module | Big idea |
|---|---|
| 1. What curriculum mapping is for | A map puts everyone's knowledge of the programme on one page so the team can decide together. Choose its purpose and level first. |
| 2. Programme outcomes | Six to ten observable programme outcomes, traced down to course and module outcomes and checked against external reference points. |
| 3. Building the map | A course-by-outcome matrix with I, R and M codes, decision rules, evidence standards and calibration. |
| 4. Analysing coverage and sequence | Read columns for gaps and redundancy, rows for overload, order for sequence errors, and prerequisites as a graph. |
| 5. Mapping assessment | Map where outcomes are actually assessed, watch for bunching, and use signature assessments and criterion-level results. |
| 6. Mapping inclusion and accessibility | Look for barriers that only appear across courses: one dominant format, shared inaccessible tools, narrow content. |
| 7. Working with stakeholders | Ask each group what it can answer, resolve codes with evidence, reframe findings, and manage change with people. |
| 8. Tools, data and visualisation | Keep one source of truth with stable IDs, and choose accessible visuals for each audience. |
| 9. Using maps for review and change | Prioritise findings, write owned recommendations with evidence, and monitor whether changes work. |

## Revision checklist

| I can… | Where it was taught |
|---|---|
| Choose the purpose, level and scope of a map for a programme decision | Module 1 |
| Distinguish horizontal from vertical alignment problems | Module 1 |
| Write programme outcomes and trace them to course and module outcomes | Module 2 |
| Code a map with I, R and M using written decision rules and evidence standards | Module 3 |
| Run a calibration exercise and collect map data from course leads | Module 3 |
| Find gaps, redundancy, overload, sequence errors and prerequisite problems | Module 4 |
| Build an assessment map and an assessment calendar, and diagnose bunching | Module 5 |
| Trace a programme outcome through a signature or capstone assessment to aggregated results | Module 5 |
| Build an assessment format profile and an accessibility dependency map | Module 6 |
| Plan stakeholder involvement and run a mapping workshop with a decision log | Module 7 |
| Produce a student-facing map and a change plan with transitional arrangements | Module 7 |
| Keep map data clean and present it as accessible heat maps, coverage charts and prerequisite diagrams | Module 8 |
| Prioritise findings and write a review report with owned, evidenced recommendations | Module 9 |
| Choose indicators and a baseline to monitor a change | Module 9 |

## Worked example: using the checklist

:::example Planning your own next step
A curriculum adviser finishing this course reads the checklist and marks each row "confident", "partly" or "not yet". She is confident about coding and analysis, but has never run a workshop, and her programme has no student-facing map. She picks one real question her programme leader cares about, "Why do students struggle in the final project?", and plans a small map of the core courses that lead to it. She schedules a two-hour workshop using the agenda from module 7 and drafts the stakeholder plan before collecting any data. The capstone project gives her a structure for the rest.
:::

## The three most important ideas

1. **A map records a conversation about evidence.** It is worth building only when the people who teach the programme build it together, and act on it.
2. **Every code is a claim about evidence.** Decision rules, evidence standards, calibration and honest unresolved cells are what make a map trustworthy.
3. **Maps exist to change decisions.** Analyse, prioritise, recommend with owners, change with people and monitor the effect, then go round again.

## Misconception: "Mapping is a one-off project"

A map built once for a review and then filed starts going out of date the following term. Its value comes from being kept current through annual monitoring and used whenever the programme changes. Treat it as a living part of how the programme is run.

## Where to go next

- Continue with [Instructional Quality Reviews](#/course/instructional-quality-reviews), the next course in the track, and use it whenever your map flags a course that needs a closer look: its review rubrics, screen-by-screen accessibility and UDL reviews, learner testing and evaluation models such as Kirkpatrick's take over where the programme view stops.
- [Create a Complete Mini Course](#/course/create-a-complete-mini-course) comes after that: the track's studio course, where you apply outcomes, alignment, design and review to one complete course.
- To strengthen the course-level foundations under every map, revisit [Aligning Practice and Assessment](#/course/aligning-practice-and-assessment) and [Writing Measurable Learning Outcomes](#/course/writing-measurable-learning-outcomes).

## In practice

The best next step is a real one. Pick one programme and one question its team genuinely wants answered, map just enough to answer it, and share what you find. The capstone project for this course walks you through doing exactly that.`,
          keyTerms: [
            { term: "Living map", definition: "A curriculum map kept current through annual monitoring and used whenever the programme changes." },
            { term: "Revision checklist", definition: "A list of \"I can…\" statements used to check readiness against a course's outcomes." },
          ],
          exercise: {
            type: "match",
            title: "Which technique would you use?",
            prompt: "A new programme team brings you these problems. Match each one to the technique that would help most.",
            pairs: [
              ["Two course leads read the same assessment brief. One codes it R and the other M.", "Run a calibration exercise"],
              ["Students are coded M for data analysis in term 1, but it is first introduced in term 3.", "Read the codes in course order"],
              ["Students say that most of their big deadlines land in the same fortnight.", "Build an assessment calendar"],
              ["Nobody knows whether most marks in the programme come from timed exams.", "Build an assessment format profile"],
              ["Three copies of the map are in use, and nobody knows which is current.", "Keep one source of truth"],
              ["Applicants and first-years cannot see how the courses build on each other.", "Publish a student-facing map"],
              ["Last year's review listed 30 findings, and nobody has acted on any of them.", "Prioritise, and give each action an owner"],
            ],
            explain:
              "Together the nine modules form one process: choose a purpose, set outcomes, build and analyse the map, map assessment and inclusion, work with people, present the data well and use it to drive monitored change.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A newly appointed programme leader asks you where to start with mapping. Her programme has 30 courses, no map, and a periodic review in two years.",
              prompt: "What is the best first step?",
              options: [
                "Agree the codes and rules, then map all 30 courses before reviewing anything.",
                "Ask every course lead to code all 30 courses by the end of the month.",
                "Agree the map's purpose and one real question, then map the courses that answer it.",
                "Wait until the year before the review, when the official mapping template will be issued.",
              ],
              answer: 2,
              feedback: [
                "Rules matter, but mapping everything before asking a question spends effort that may inform no decision.",
                "Coding without agreed purpose, rules and evidence standards produces inconsistent data.",
                "Correct: a clear purpose and one real question make the first map small, useful and credible.",
                "Starting late turns mapping into last-minute paperwork for the panel.",
              ],
              explain: "Start with purpose and a real question, then build just enough map to answer it. That earns the time for a fuller map.",
            },
            {
              type: "single",
              prompt: "Which statement best captures what makes a curriculum map trustworthy?",
              options: [
                "It covers every course and every outcome in the programme",
                "Its codes follow written rules and checkable evidence",
                "It is stored in a dedicated curriculum management system",
                "It shows an M for every outcome somewhere in the map",
              ],
              answer: 1,
              feedback: [
                "Complete coverage of inflated codes is still untrustworthy.",
                "Correct: rules, evidence and calibration make a code mean the same thing whoever entered it.",
                "The tool does not make the codes honest.",
                "A full set of Ms may simply mean the codes were inflated.",
              ],
              explain: "Trust comes from decision rules, evidence standards and calibration, not from completeness, tools or how good the map looks.",
            },
          ],
          takeaways: [
            "Mapping is one process: purpose, outcomes, map, analysis, assessment, inclusion, people, data and monitored change.",
            "Every code is a claim about evidence, and maps exist to change decisions.",
            "Keep the map alive, and start your next map from one real question.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario:
              "A periodic review finds: PO3 is never assessed (confirmed by map and briefs); a capstone rubric has formatting errors; one course codes M for six outcomes (rubric not yet checked); and two year-1 courses repeat the same referencing session.",
            prompt: "Which plan best reflects sound priorities?",
            options: [
              "Act on PO3 this cycle, treat the referencing as a quick win, and check the six-M rubric first.",
              "Fix the formatting and referencing first, because they are quick, and leave PO3 for later.",
              "Recode the six-M course to R straight away, since six Ms is clearly too many.",
              "Treat all four findings as equal priorities and act on them all this cycle.",
            ],
            answer: 0,
            feedback: [
              "Correct: serious, well-evidenced findings come first, quick wins are taken, and weak evidence is checked before action.",
              "Quick fixes are fine, but leaving an unassessed outcome for later puts learners and standards at risk.",
              "Acting before checking the rubric risks removing genuine evidence.",
              "Treating everything as equal spreads effort thin and ignores differences in impact and evidence.",
            ],
            explain: "Prioritise by impact and evidence, take quick wins, and check weak evidence before acting on it.",
          },
          {
            type: "multi",
            prompt: "A programme moved its statistics course earlier to fix a sequence error. Which of these are effect evidence that the change worked? Select all that apply.",
            options: [
              "The statistics course now appears in year 1 of the handbook and course listings",
              "The year-1 timetable has been updated and published to all students",
              "Year-2 research project marks on the analysis criterion rise above the baseline",
              "Fewer students say in feedback that they met statistics with no preparation",
              "The map now shows statistics coded I in year 1, before the project",
            ],
            answers: [2, 3],
            feedback: [
              "No: this shows only that the change was implemented.",
              "No: a published timetable is implementation evidence.",
              "Yes: compared with a baseline, this shows learners benefited.",
              "Yes: a change in learners' experience is evidence of effect.",
              "No: updating the map records the change but does not show its effect.",
            ],
            explain: "Effect evidence compares learner results or experience with a baseline. Documents, timetables and map updates show implementation.",
          },
          {
            type: "order",
            prompt: "Put the stages of a review cycle in order.",
            items: [
              "Update the map and check its data",
              "Analyse coverage, sequence, assessment and inclusion",
              "Prioritise the findings",
              "Write recommendations with evidence and owners",
              "Implement changes with transitional arrangements",
              "Monitor indicators against a baseline and feed results into the next cycle",
            ],
            explain: "Clean data comes before analysis, analysis before priorities, priorities before recommendations, and change before monitoring, which then starts the next cycle.",
          },
          {
            type: "fill",
            prompt: "Evidence that a planned change was carried out, as opposed to evidence that it achieved its purpose, is called ____ evidence.",
            accept: ["implementation"],
            explain: "Implementation evidence is necessary but not enough. Effect evidence, compared with a baseline, shows whether the change worked.",
          },
          {
            type: "single",
            prompt: "Which findings table row is best written?",
            options: [
              "Finding: teamwork is weak. Evidence: staff feel this. Recommendation: improve it. Owner: the team.",
              "Finding: Dr Shah's course ignores teamwork. Evidence: her rubric. Recommendation: she should fix it before next year.",
              "Finding: PO5 has no M. Evidence: PO5 column. Action: add a capstone criterion next year. Owner: capstone lead.",
              "Finding: there may be issues with PO5. Evidence: to be confirmed. Recommendation: consider options.",
            ],
            answer: 2,
            feedback: [
              "Nothing here can be checked or acted on, and \"the team\" is not an owner.",
              "This blames a person rather than describing the programme, which invites defensiveness.",
              "Correct: neutral, checkable, specific and owned.",
              "A row with no evidence and no action is not yet ready for a report.",
            ],
            explain: "Good rows state a neutral finding, cite checkable evidence from the map, give a specific action and name a role as owner.",
          },
          {
            type: "scenario",
            scenario:
              "A review lead's draft report contains 47 findings in one list, in the order they were found. The summary page is a paragraph about the method. There is no section on strengths.",
            prompt: "What would improve the report most?",
            options: [
              "Sort the 47 findings by course so each lead can find their own",
              "Moving the method to an appendix and leaving the rest unchanged",
              "Rewriting every finding as a question for the programme team",
              "Group findings, lead with priorities, add evidenced strengths",
            ],
            answer: 3,
            feedback: [
              "Grouping by course puts the focus on people and still gives readers no priorities.",
              "The method belongs in the report; the main problem is the flat list and the missing priorities.",
              "Questions hide the findings; neutral, evidence-based statements are clearer.",
              "Correct: readers need the priorities first and a balanced picture of the programme.",
            ],
            explain: "A report leads with priorities, groups related findings, moves minor ones to an appendix and includes evidenced strengths.",
          },
        ],
      },
    },
  ],
  project: {
    title: "A full programme curriculum map with analysis report and recommendations",
    brief: `Your capstone is the complete job this course has taught: map a whole programme, analyse the map, audit it for inclusion and accessibility, test your findings with stakeholders, and write a review report that a programme team could act on.

You may use either of two programmes.

**Option A: a real programme you have access to.** Use it only with the programme leader's permission. Anonymise the programme, its institution, courses and people in everything you write, and never include individual learners' data.

**Option B: Penhallow College's Foundation Degree in Event Management.** Penhallow College (fictional) runs a two-year foundation degree for about 60 learners a year, full-time and part-time. It has twelve courses over four terms plus a work placement:

| Term | Courses |
|---|---|
| 1 | Introduction to Events; Customer Experience; Academic and Professional Skills |
| 2 | Event Planning and Logistics; Marketing Events; Health, Safety and Risk 1 |
| 3 | Event Finance and Budgeting; Venue and Supplier Management; Digital Event Production |
| 4 | Health, Safety and Risk 2; Sustainable Events; Live Event Project |
| Across terms 3 and 4 | Work placement (120 hours) |

The programme leader's notes for you read:

> Employers on our advisory board say graduates struggle with budgets and with risk assessment for large events. Second-year students say term 4 is "all deadlines at once". Almost everything is assessed by group report, and part-time learners say group work is hard to arrange. Our online booking simulation, used in four courses, can't be used with a keyboard. We have a periodic review in eighteen months and no map at all. I need to know what to fix first.

If you choose option B, you will write short course summaries yourself: for each course, two or three course outcomes, the summative tasks with weights and timing, and any prerequisites. Make them realistic and include the problems the programme leader describes, plus at least one problem she has not noticed. Run the stakeholder review session with a colleague, a peer from the course or a friend playing the roles, and record it honestly as a simulation.

Your readers are the programme leader and her course team. They need a map they trust, findings they can check, and a short list of prioritised recommendations with owners.

**Passing.** To meet the standard, reach at least proficient on map coding and evidence, on analysis, and on report and recommendations, and at least developing on every other criterion. A criterion with no work submitted is not met, so the project does not pass until you add it.`,
    requirements: [
      "Six to ten observable programme outcomes, each traced to at least one course outcome, with a reference-point table or a stated reason why no external reference point applies",
      "A data collection record listing the source, date and any gaps for every course in the programme",
      "A course-by-outcome map coded I, R and M for every course, with a written decision rule for each code and an evidence standard; every M cell cites the summative criterion that justifies it",
      "A decision log of at least five entries, including at least one unresolved cell with an owner and a date",
      "An analysis covering coverage profiles, gaps, redundancy, overload, sequence errors and prerequisites, plus an assessment map and an assessment calendar for at least one stage",
      "An inclusion and accessibility audit with an assessment format profile by stage, an accessibility dependency map of shared elements, and notes on inclusive content and accommodation patterns using aggregated data only",
      "A record of a stakeholder review session: who took part, the questions asked, what they said and what you changed as a result",
      "A review report with a findings and recommendations table (finding, evidence from the map, impact, recommendation, owner, priority) of at least six rows, a strengths section, an implementation and monitoring plan, and at least two accessible visuals with text alternatives",
    ],
    milestones: [
      {
        id: "programme-outcomes-and-scope",
        title: "Programme outcomes and scope",
        description: "About 90 minutes. Choose your programme, state the map's purpose and the question it must answer, and write or refine six to ten programme outcomes. Trace each outcome to at least one course outcome and record external reference points.",
        checks: [
          "A one-paragraph statement gives the map's purpose, level and the main question it will answer",
          "Every programme outcome uses an observable verb and is stated at the standard expected on completion",
          "Each programme outcome is linked to at least one course outcome, with no orphan outcomes at either level",
        ],
      },
      {
        id: "collect-course-data",
        title: "Collect course data",
        description: "About 180 minutes. Gather course outcomes, teaching activities, summative tasks, rubrics, weights, timing and prerequisites for every course, from documents or course leads. For option B, write the course summaries. Record the source and date for each course and note any gaps.",
        checks: [
          "Every course has a summary with outcomes, summative tasks, weights, timing and prerequisites",
          "The data collection record names a source and date for every course",
          "Missing or uncertain information is listed as a gap rather than guessed",
        ],
      },
      {
        id: "build-the-irm-map",
        title: "Build the I/R/M map with decision rules",
        description: "About 150 minutes. Write decision rules for I, R and M and an evidence standard, calibrate them with at least one colleague or peer (each of you codes the same three sample courses independently, then you compare and tighten the rules), then code every cell. Keep a decision log of disputed and unresolved cells, and set up the map as a single source of truth with stable IDs.",
        checks: [
          "Written decision rules exist for I, R and M, and the evidence standard says what must support an M",
          "Every M cell cites a summative task and criterion",
          "The decision log has at least five entries, with any unresolved cells owned and dated",
          "Courses and outcomes use stable IDs, and code cells contain only I, R, M or blank",
        ],
      },
      {
        id: "analyse-the-map",
        title: "Analyse coverage, sequence and assessment",
        description: "About 150 minutes. Read the map for gaps, redundancy, overload and sequence errors, check the prerequisites as a dependency graph, and build an assessment map and calendar for at least one stage. Record each finding with its evidence.",
        checks: [
          "Each outcome has a coverage profile, and the gap check starts from the full outcome list",
          "Overloaded rows and sequence errors are identified with the specific cells that show them",
          "The assessment calendar for at least one stage shows deadlines and weights by week, with any bunching noted",
        ],
      },
      {
        id: "audit-inclusion-and-accessibility",
        title: "Audit inclusion and accessibility",
        description: "About 120 minutes. Build an assessment format profile by stage, an accessibility dependency map of shared platforms, tools, templates and rules, and a short content audit. Note accommodation patterns using aggregated, anonymised data only.",
        checks: [
          "The format profile counts summative tasks by format for each stage, and each dominant format is checked against its outcomes",
          "The dependency map lists each shared element, the courses using it, its barriers, an action and an owner",
          "No individual learner's data appears anywhere in the audit",
        ],
      },
      {
        id: "stakeholder-review-session",
        title: "Run a stakeholder review session",
        description: "About 90 minutes. Prepare a short stakeholder plan, then run a 45-minute review of your draft findings with at least two stakeholders or role-players, such as a course lead, a student and an employer. Record what they said and what you changed.",
        checks: [
          "The stakeholder plan gives each group one question it can genuinely answer",
          "Findings were presented as properties of the programme, not judgements of people",
          "The session record lists at least two changes to findings or priorities that came from the session, or explains why none were needed",
        ],
      },
      {
        id: "write-the-review-report",
        title: "Write the report with prioritised recommendations",
        description: "About 150 minutes. Write the review report: summary, scope and method, visuals with text alternatives, the findings and recommendations table, strengths, and an implementation and monitoring plan with indicators and baselines. Attach the map, decision log and change log.",
        checks: [
          "The findings table has at least six rows with all six columns completed, and every owner is a role",
          "Priorities follow impact and evidence, and the summary leads with the top three recommendations",
          "At least two visuals, such as a heat map and a coverage chart, have captions, text alternatives and a map version",
          "Every recommendation has an indicator and a baseline in the monitoring plan",
        ],
      },
    ],
    testCases: [
      {
        name: "Traceability walk",
        steps: "Start at each programme outcome and follow it to the course outcomes that serve it, then to the M cell and the summative criterion that judges it.",
        expected: "Every programme outcome reaches at least one criterion, or the gap is reported as a finding.",
      },
      {
        name: "M evidence spot-check",
        steps: "Choose five M cells at random and open the cited task and rubric for each.",
        expected: "Each cited criterion judges the outcome at programme standard in a summative task, as the decision rule requires.",
      },
      {
        name: "Independent recode",
        steps: "Give a colleague or peer your decision rules and the course summaries for three courses, without your codes. Ask them to code those rows, then compare.",
        expected: "Codes agree in most cells; every difference is discussed and either the code or the rule is changed and logged.",
      },
      {
        name: "Gap check from the full list",
        steps: "Starting from the full list of programme outcomes, list every outcome never coded M, by eye, with a spreadsheet formula or with your functions from modules 4 and 8.",
        expected: "The list matches the gaps reported in the findings table exactly.",
      },
      {
        name: "Recommendation trace",
        steps: "For each recommendation in the report, find its finding, the cited map evidence and the owner.",
        expected: "Every recommendation traces to checkable evidence from the map and has a role as its owner and a priority consistent with its impact.",
      },
      {
        name: "Accessible visuals",
        steps: "View each visual in greyscale, and read only its text alternative.",
        expected: "Every heat map cell shows its letter, nothing depends on colour alone, and each text alternative states the key finding.",
      },
    ],
    rubric: [
      {
        criterion: "Programme outcomes and traceability",
        levels: {
          excellent: "Six to ten observable outcomes at exit standard, each traced to course outcomes and external reference points, with the map's purpose clearly stated",
          proficient: "Observable outcomes traced to course outcomes, with minor gaps in reference points or purpose",
          developing: "Outcomes use vague verbs or are not traced to course outcomes",
        },
      },
      {
        criterion: "Map coding and evidence",
        levels: {
          excellent: "Decision rules and an evidence standard are written and calibrated; every M cites a criterion; the decision log records honest unresolved cells",
          proficient: "Rules exist and every M cell cites a summative criterion; the decision log is present but brief",
          developing: "Codes are given without written rules or evidence; disputed cells are forced or missing",
        },
      },
      {
        criterion: "Analysis of coverage, sequence and assessment",
        levels: {
          excellent: "Gaps, redundancy, overload, sequence and prerequisite problems and assessment bunching are all identified with specific cell-level evidence",
          proficient: "Most kinds of problem are analysed with evidence; one area is thin",
          developing: "Analysis is general or impressionistic, with findings not tied to the map",
        },
      },
      {
        criterion: "Inclusion and accessibility audit",
        levels: {
          excellent: "Format profile, dependency map and content audit are complete; each dominant format is tested against its outcomes; only aggregated data is used",
          proficient: "The audit covers formats and shared elements, with limited attention to content or accommodation patterns",
          developing: "The audit is missing, works screen by screen instead of at programme level, or exposes individual data",
        },
      },
      {
        criterion: "Stakeholder engagement",
        levels: {
          excellent: "Each group is asked an answerable question; the session is facilitated neutrally; changes resulting from it are recorded",
          proficient: "Stakeholders are consulted and their input is recorded, with some influence on the findings",
          developing: "No stakeholder input, or input that is recorded but has no visible effect",
        },
      },
      {
        criterion: "Data hygiene and visualisation",
        levels: {
          excellent: "Single source of truth, stable IDs and a change log; visuals suit their audiences, show letters as well as colour and have text alternatives",
          proficient: "Data is clean and visuals are clear, with minor accessibility or versioning omissions",
          developing: "Inconsistent IDs or codes; visuals rely on colour alone or lack text alternatives",
        },
      },
      {
        criterion: "Report and recommendations",
        levels: {
          excellent: "Neutral, evidenced findings; prioritised recommendations with owners, dates, indicators and baselines; strengths included; summary leads with priorities",
          proficient: "Clear findings table with owners and priorities; the monitoring plan or strengths section is thin",
          developing: "Recommendations are vague, unowned or not linked to evidence from the map",
        },
      },
    ],
    estimatedMinutes: 930,
    stretch: [
      "Automate your gap, sequence and heat map checks with the JavaScript functions from modules 4 and 8, and rerun them after each change to the map",
      "Produce a student-facing map for two programme outcomes and test it with two learners",
      "Map a second route, such as the part-time route, and compare its sequence and assessment load with the full-time route",
      "Write a change plan, with transitional arrangements, for your highest-priority recommendation",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario:
          "In the first term of year 2, two courses taken at the same time expect different referencing styles and set contradictory standards for lab reports. Learners say they never know which rules apply.",
        prompt: "What kind of problem is this?",
        options: [
          "A horizontal alignment problem between courses at the same stage",
          "A vertical alignment problem between earlier and later stages",
          "A curriculum gap in the programme's referencing outcome",
          "A sequence error, because mastery comes before introduction",
        ],
        answer: 0,
        feedback: [
          "Correct: courses at the same stage hold inconsistent expectations, which is horizontal alignment.",
          "Vertical alignment concerns how stages build on each other; these courses run at the same time.",
          "Referencing is taught in both courses; the problem is inconsistency, not absence.",
          "Nothing here concerns the order in which an outcome is introduced and mastered.",
        ],
        explain: "Horizontal alignment is coherence within one stage. Inconsistent expectations between concurrent courses are its typical symptom.",
      },
      {
        type: "scenario",
        scenario:
          "A draft programme outcome for an engineering degree reads: \"Students will understand the principles of sustainable engineering.\"",
        prompt: "Which revision is most suitable as a mappable programme outcome?",
        options: [
          "Appreciate the importance of sustainability in all engineering work",
          "Know the key principles of sustainable engineering in real depth and breadth",
          "Evaluate design options against sustainability criteria and justify a choice",
          "Attend lectures on sustainable engineering principles in every year",
        ],
        answer: 2,
        feedback: [
          "\"Appreciate\" cannot be observed or assessed directly.",
          "\"Know\" is not observable, and \"in real depth\" is not a standard anyone can judge.",
          "Correct: it names an observable performance that a task and rubric criterion can judge.",
          "This describes an activity, not what learners can do at the end of the programme.",
        ],
        explain: "Mappable programme outcomes are observable and stated at exit standard, so courses can be coded against them and assessments can judge them.",
      },
      {
        type: "scenario",
        scenario:
          "A code check reads each column in teaching order and returns this for one outcome: [{course: 'Y1 Studio', code: ''}, {course: 'Y1 Methods', code: 'R'}, {course: 'Y2 Theory', code: 'I'}, {course: 'Y3 Project', code: 'M'}].",
        prompt: "Which finding should the report record?",
        options: [
          "A sequence error: the outcome is reinforced before it is introduced",
          "A coverage gap: the first course in the column leaves the outcome blank",
          "A sound progression, because the column contains I, R and M codes",
          "A mastery gap: the outcome is only mastered in the final-year project",
        ],
        answer: 0,
        feedback: [
          "Correct: R in year 1 comes before the I in year 2, so check the order and both codes.",
          "A blank in one course is normal. A gap concerns the whole column.",
          "All three codes are present, but their order matters.",
          "An M in the final year is a mastery point, so there is no mastery gap.",
        ],
        explain: "Presence of I, R and M is not enough. Read the codes in the order learners take the courses.",
      },
      {
        type: "scenario",
        scenario:
          "PO2 is introduced in a year-1 course. A year-2 course lead codes PO2 as M because \"we spend four weeks on it\". The decision rule says: code M only if a summative assessment requires the outcome at programme standard. The year-2 course assesses PO2 only through formative tasks.",
        prompt: "Which code fits the decision rule?",
        options: [
          "M, because four weeks of teaching shows the outcome is a major focus",
          "Blank, because formative tasks never count towards a programme map",
          "I, because this is the first course in which PO2 is assessed at all",
          "R, because the course develops PO2 further without summative evidence",
        ],
        answer: 3,
        feedback: [
          "Teaching time is not evidence of mastery; the rule requires a summative task.",
          "The course clearly addresses PO2, so a blank would hide real reinforcement.",
          "Being assessed for the first time is not one of the rules. Year 1 introduced PO2, and this course takes it further.",
          "Correct: the course reinforces PO2, but without summative evidence it cannot be coded M.",
        ],
        explain: "Codes follow written rules and evidence. Time spent on an outcome does not make a course the place where it is mastered.",
      },
      {
        type: "scenario",
        scenario:
          "A heat map ordered by stage shows PO4 coded M in a year-1 course and I in a year-2 course, with nothing else in the column.",
        prompt: "What is the most accurate finding?",
        options: [
          "Redundancy: two courses cover PO4 at the same stage",
          "A sequence error: mastery is coded before introduction",
          "Overload: the year-1 course claims too many outcomes",
          "A gap: PO4 is never coded M anywhere in the programme",
        ],
        answer: 1,
        feedback: [
          "The codes are at different stages and different levels, so this is not redundancy.",
          "Correct: learners are expected to master PO4 before the programme introduces it.",
          "Overload is a row finding, and nothing here describes the year-1 row.",
          "PO4 is coded M, in year 1; the problem is order, not absence.",
        ],
        explain: "An M above an I in a stage-ordered column is a sequence error: the codes or the course order need checking.",
      },
      {
        type: "multi",
        prompt: "A map shows: one course codes seven of eight outcomes, most of them M; PO3 appears in no course; and PO1 is coded I in four different courses. Which findings are justified? Select all that apply.",
        options: [
          "PO1 is mastered by most learners in the programme",
          "One course may be overloaded and its codes inflated",
          "PO3 is a gap that needs a decision",
          "PO1 may be introduced repeatedly without progression",
          "PO3 should be removed from the programme outcomes",
        ],
        answers: [1, 2, 3],
        feedback: [
          "No: four I codes say nothing about mastery.",
          "Yes: a row with most outcomes coded M is a classic overload signal to check against evidence.",
          "Yes: an outcome with no codes at all is the most serious kind of gap.",
          "Yes: repeated I codes suggest learners keep starting again.",
          "No: a gap needs a decision, which might be to teach it, not automatically to remove it.",
        ],
        explain: "Rows show overload, empty columns show gaps and repeated I codes suggest redundancy. Each finding prompts a check or decision, not an automatic fix.",
      },
      {
        type: "scenario",
        scenario:
          "The curriculum map codes \"Work safely in a laboratory\" in five courses. The assessment map shows that no summative task in any course has a criterion on laboratory safety.",
        prompt: "What should the team conclude and do?",
        options: [
          "Taught but not assessed: add a safety criterion to a summative task.",
          "It is assessed but not taught: add safety teaching to the year-1 courses.",
          "It is over-assessed: remove the safety outcome from three of the five courses that cover it.",
          "There is no problem: being taught in five courses is evidence enough.",
        ],
        answer: 0,
        feedback: [
          "Correct: without a criterion that judges it, the programme has no evidence for this outcome.",
          "It is taught in five courses; what is missing is assessment.",
          "No course assesses it at all, so it cannot be over-assessed.",
          "Teaching is not evidence of achievement; the outcome needs a summative criterion.",
        ],
        explain: "Comparing the curriculum map with the assessment map reveals outcomes that are taught but never judged.",
      },
      {
        type: "scenario",
        scenario:
          "A computing degree assesses 26 of its 30 summative tasks by timed written exam. One programme outcome is \"Build and test a working software application in a team.\"",
        prompt: "What is the strongest recommendation?",
        options: [
          "Keep the exams, because computing outcomes are mostly about technical knowledge and recall.",
          "Give all learners extra time in every exam to reduce the barrier they create.",
          "Use a team project for the team outcome; vary formats elsewhere.",
          "Let every learner choose any format for every task across the programme.",
        ],
        answer: 2,
        feedback: [
          "The outcome is about building and testing in a team, which an exam cannot show.",
          "Extra time leaves the format mismatch untouched.",
          "Correct: the format should follow the outcome, and the profile shows where exams are a habit.",
          "Unlimited choice is impractical and would change outcomes where format matters.",
        ],
        explain: "An assessment format profile shows reliance on one format; each dominant format is then tested against the outcomes it is meant to assess.",
      },
      {
        type: "single",
        prompt: "Which task belongs in a programme-level accessibility check rather than a screen-by-screen review?",
        options: [
          "Checking the alt text of every image in one course's fourth lesson for accuracy and length",
          "Checking whether the shared online exam system allows time limits to be extended",
          "Testing the tab order on one interactive page in a single course",
          "Reviewing the heading levels on one module's welcome page",
        ],
        answer: 1,
        feedback: [
          "This looks inside one course's content, which a quality review covers.",
          "Correct: the exam system is shared, so a barrier there affects every course.",
          "Testing one page is screen-by-screen review.",
          "Heading structure on one page is a screen-level check.",
        ],
        explain: "Programme-level accessibility looks at shared platforms, tools, templates and rules, where one fix reaches every course.",
      },
      {
        type: "scenario",
        scenario:
          "A programme team wonders whether learners meet research skills too late. The course leads say the sequence is fine. The map shows research skills introduced in year 2, but the leads are not sure what year-1 tasks require.",
        prompt: "What is the best next source of evidence?",
        options: [
          "A heat map redrawn with a clearer scale and larger labels",
          "An employer survey on which research skills graduates use at work",
          "The quality office's view on how other programmes in the faculty sequence research skills",
          "A student focus group on when research skills were first needed in assessed work",
        ],
        answer: 3,
        feedback: [
          "A clearer chart shows the same codes again. It cannot show when learners first needed the skills.",
          "Employers know the workplace, not when year-1 tasks demand research skills.",
          "Other programmes' sequences do not show what happens on this one.",
          "Correct: learners can report exactly when they first needed the skill, which is what the question asks.",
        ],
        explain: "Ask each stakeholder group the question it can answer from its own experience. Students are witnesses to the programme as lived.",
      },
      {
        type: "multi",
        prompt: "A programme is moving a course from year 2 to year 1. Which belong in its change plan? Select all that apply.",
        options: [
          "A requirement that every member of staff votes on the change",
          "The map evidence that shows why the change is needed",
          "Everyone the change affects, including learners already part-way through",
          "Transitional arrangements for learners now entering year 2",
          "When and how the team will check whether the change worked",
        ],
        answers: [1, 2, 3, 4],
        feedback: [
          "No: consultation matters, but a staff vote is not part of a change plan and evidence decides the case.",
          "Yes: the evidence explains the change to everyone affected.",
          "Yes: the plan must identify every affected group.",
          "Yes: learners who started under the old design could otherwise miss the course entirely.",
          "Yes: a planned review with indicators shows whether the change worked.",
        ],
        explain: "A change plan sets out the evidence, who is affected, what they need, transitional arrangements and how success will be checked.",
      },
      {
        type: "scenario",
        scenario:
          "A programme leader emails a copy of the map spreadsheet to each of twelve course leads. Three copies come back with the outcomes numbered differently, and several contain codes such as \"R/M\".",
        prompt: "What should she change for next time?",
        options: [
          "Email the copies earlier, so that there is time to merge the returns",
          "Keep one shared source of truth with stable IDs, and have leads propose changes to it",
          "Ask leads to highlight their changes before returning their copies",
          "Allow combined codes such as \"R/M\" so that leads can show uncertainty about a disputed cell",
        ],
        answer: 1,
        feedback: [
          "More time does not stop copies drifting apart.",
          "Correct: one authoritative copy, stable IDs and controlled codes prevent these problems.",
          "Highlighting helps this round, but there are still twelve copies and their IDs can still drift.",
          "Combined codes break every count; uncertainty belongs in a notes column.",
        ],
        explain: "Data hygiene means one source of truth, stable identifiers and a fixed list of codes, with doubts recorded separately.",
      },
      {
        type: "single",
        prompt: "A heat map of a curriculum map shows I in red, R in amber and M in green, with no letters in the cells. What is the main problem?",
        options: [
          "The chart should show outcomes as rows and courses as columns",
          "Three colours are too few to show the codes in a curriculum map",
          "It relies on colour alone, and its colours imply that I is a failure",
          "Heat maps are not suitable for showing curriculum map data at all",
        ],
        answer: 2,
        feedback: [
          "Either orientation can work; this does not address accessibility.",
          "Three codes need three values; the problem is how they are shown.",
          "Correct: colour-only cells exclude some readers, and traffic-light colours imply judgements.",
          "Heat maps suit map data well when designed accessibly.",
        ],
        explain: "Put the letter in every cell, use an ordered single-colour scale, and avoid colours that imply good and bad.",
      },
      {
        type: "order",
        prompt: "Put these parts of a curriculum review report in the order used by this course's report structure.",
        items: [
          "Summary with the top three recommendations",
          "Scope and method",
          "Visuals of the map with text alternatives",
          "Findings and recommendations table",
          "Strengths",
          "Implementation and monitoring plan",
          "Appendices: full map, decision log and change log",
        ],
        explain: "Readers get the priorities first, then the basis for trusting them, the evidence, the balanced picture, the plan, and finally the full detail.",
      },
      {
        type: "scenario",
        scenario:
          "A year ago, a programme added reinforcement for its patient communication outcome in year 2. The programme committee asks whether the change worked.",
        prompt: "Which evidence answers that question best?",
        options: [
          "Criterion results on the outcome compared with the previous cohort's baseline",
          "Confirmation that the new year-2 activities appear in the course handbook and timetable",
          "The updated map showing the outcome now coded R in year 2",
          "A note that every course lead attended the briefing on the change",
        ],
        answer: 0,
        feedback: [
          "Correct: comparing results with a baseline is effect evidence.",
          "This shows the change was implemented, not that it helped learners.",
          "A map update records the change; it does not show an effect.",
          "Attendance at a briefing is implementation evidence only.",
        ],
        explain: "Effect evidence compares indicators chosen in advance with a baseline. Implementation evidence only shows that the change happened.",
      },
    ],
  },
};
