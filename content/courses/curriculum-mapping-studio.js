export default {
  id: "curriculum-mapping-studio",
  version: 1,
  status: "draft",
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
    courses: ["writing-measurable-learning-outcomes", "aligning-practice-and-assessment", "blended-learning-journeys"],
    knowledge: [
      "Experience of designing, teaching or reviewing at least one course that sits inside a larger programme",
      "Confident writing measurable learning outcomes and checking that an assessment matches an outcome",
      "Comfortable reading tables and simple spreadsheets",
      "No coding needed: optional JavaScript exercises in module 4 include starters, hints and full solutions",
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

## Worked example: a college media diploma

:::example Harbourside College's creative media diploma
Harbourside College (a fictional further education college) runs a two-year diploma in creative media production. It has twelve units taught by six tutors. Students say in surveys that the second year "repeats the first". The external examiner notes that writing for an audience, one of the diploma's seven outcomes, is assessed in only one unit.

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

Curriculum maps are common in higher education, where programme approval and periodic review usually ask how each outcome is met. Schools map topics and skills across year groups, and training organisations use the same idea for academies and apprenticeships that run over many months. Experienced practitioners start small: one programme, its outcomes, its core courses and one question the team genuinely wants answered, such as "Why do students struggle in the final project?". A map that answers one real question earns the time to build a fuller one.`,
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
                "Complete it alone but tick only outcomes that appear word for word in the handbooks.",
                "Ask an administrator to complete it, since mapping is a clerical task.",
                "Involve the course leads in a short mapping session, so the table reflects what is really taught and assessed, and use the results for the team's own decisions too.",
                "Skip the table and send the course handbooks instead, since the panel can read them.",
              ],
              answer: 2,
              feedback: [
                "Handbook wording often differs from what is taught and assessed, and working alone loses the conversation that makes mapping useful.",
                "Coding needs judgement about teaching and assessment, which only the people who teach the courses can supply.",
                "Correct: a map built with the teaching team is more accurate, and the panel's table becomes a by-product of work the team can use.",
                "The panel asked for a map precisely because handbooks do not show the view across courses.",
              ],
              explain: "A map built alone for a panel tends to claim coverage that does not exist. Building it with the people who teach turns it into evidence and a basis for decisions.",
            },
            {
              type: "single",
              prompt: "Why did the Harbourside map reveal problems that the six tutors had not spotted?",
              options: [
                "The tutors did not know what was taught in their own units.",
                "It showed every unit side by side, so overlaps and order problems between units became visible.",
                "It used a scoring system that measured teaching quality.",
                "It was prepared by the external examiner rather than the tutors.",
              ],
              answer: 1,
              feedback: [
                "Each tutor knew their own units well; the problems lay between units.",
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
                "Go ahead: the more detail, the more accurate the map.",
                "Map lesson outcomes only, and skip the programme outcomes.",
                "Ask only the newest course leads, who have the most time.",
                "Start with a programme map of 30 courses against ten outcomes, and zoom into course maps only where it raises questions.",
              ],
              answer: 3,
              feedback: [
                "Lesson-level codes against broad programme outcomes are mostly guesses, and thousands of cells hide the patterns you need.",
                "Without programme outcomes there is nothing to check coverage and progression against.",
                "The level of detail is the problem, not who does it, and mapping needs every course lead's knowledge.",
                "Correct: 300 cells can be discussed and acted on, and zooming in gives detail where it is needed.",
              ],
              explain: "Each level should map to the level directly above it. Start at the programme level and zoom in where needed.",
            },
            {
              type: "single",
              prompt: "In the Northmoor example, what did the course map for Structures 2 add that the programme map could not show?",
              options: [
                "A week-8 mini-project that gave genuine design practice, which the course lead had not counted",
                "Evidence that the Group Design Project assessed design at mastery level",
                "Proof that employers were wrong about graduates' design skills",
                "A list of every lesson outcome in the degree",
              ],
              answer: 0,
              feedback: [
                "Correct: zooming into the course revealed practice that the programme-level code had missed.",
                "That was already visible in the programme map's year-3 row.",
                "The map showed a real weakness in year 2; it did not disprove the employers.",
                "The team deliberately avoided mapping every lesson outcome.",
              ],
              explain: "Course maps show detail inside a course, such as a specific task, that can confirm or change a programme-level code.",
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

**Horizontal alignment** is coherence within one stage. Courses that learners take at the same time hold consistent expectations, use compatible vocabulary and methods, and connect where they should. Within each course, outcomes, activities and assessment match. Horizontal questions read across a band of the map: do the courses in this term or year work together?

| Direction | Reads the map | Example question | Typical symptom when it fails |
|---|---|---|---|
| Vertical | Down a column, stage by stage | Is referencing practised in year 2 before the year-3 dissertation demands it? | Learners meet a demand they were never prepared for, or repeat the same content each year |
| Horizontal | Across courses in the same stage | Do the two first-term courses define "evidence" in the same way? | Learners get contradictory instructions, or two courses in one term both rely on a skill neither teaches |

Institutions use the terms slightly differently. Some use "vertical" for the outcome hierarchy (module to course to programme) rather than progression over time. The two ideas meet at the same place, because progression over time should end at the programme outcomes. Whichever usage your team prefers, write it down.

## Worked example: data skills in a secondary school

:::example Ashgrove Academy's geography curriculum, Years 7 to 9
Ashgrove Academy (a fictional secondary school) maps one skill across its geography curriculum: interpreting graphs and data.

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
                "The capstone's outcomes must be badly written.",
                "Course-level alignment says nothing about whether financial analysis is introduced and reinforced before the capstone; the programme map may show a vertical gap.",
                "The students must lack motivation, because the courses are aligned.",
                "The review should have used a longer checklist for each course.",
              ],
              answer: 1,
              feedback: [
                "Possible, but the review found course outcomes well written; the more likely problem lies between courses.",
                "Correct: each course can be aligned internally while the programme fails to build the skill the capstone needs.",
                "This jumps to blaming learners before checking the curriculum.",
                "A longer course-level checklist still would not show what happens between courses.",
              ],
              explain: "Programme-level problems such as missing preparation live between courses. Only a programme map, read vertically, reveals them.",
            },
            {
              type: "single",
              prompt: "At Ashgrove Academy, maths teaches scatter graphs in the spring of Year 9 but geography assesses them in the autumn. What kind of problem is this, and what fixes it?",
              options: [
                "A vertical problem, fixed by teaching scatter graphs in Year 7",
                "A problem inside the geography unit, fixed by rewriting its outcome",
                "A horizontal problem between subjects in the same year, fixed by reordering units and agreeing shared vocabulary",
                "Not a problem, because learners will meet scatter graphs eventually",
              ],
              answer: 2,
              feedback: [
                "Teaching scatter graphs three years early ignores the real issue: two courses in the same year in the wrong order for each other.",
                "The geography outcome is reasonable; the problem is its timing relative to maths.",
                "Correct: the two subjects in the same year need to coordinate order and language.",
                "Assessing a skill before it is taught produces poor evidence and frustrated learners.",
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
              "Record every lesson outcome with its evidence reference",
              "Use plain language and a visual journey from first course to final placement",
              "Include only the outcomes the professional body checks",
              "Keep the map private to the programme team",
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
              "A course whose quiz questions contain grammatical errors",
              "A year-2 course that assumes a skill no year-1 course teaches",
              "Two courses in the same term relying on a method that neither teaches",
              "A lesson whose video lacks captions",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Yes: this pattern only appears when you read an outcome across all courses.",
              "No: this is a quality issue inside one course, found by reviewing that course.",
              "Yes: missing preparation between stages is a vertical problem visible only across courses.",
              "Yes: a shared gap between parallel courses is a horizontal problem visible only across courses.",
              "No: this is an accessibility issue inside one lesson, found by reviewing that lesson.",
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
              "Rewrite the end-point observation, since it must be too hard.",
              "Interview apprentices about their learning styles.",
              "Build a programme map of the nine courses against the apprenticeship outcomes, read the fault-diagnosis column, then zoom into the courses it points to.",
            ],
            answer: 3,
            feedback: [
              "Lesson-level mapping produces a huge grid and buries the pattern you need.",
              "The assessment may be fine; first check whether the skill is built before it is assessed.",
              "Learning styles are not a sound basis for design; the question is about the curriculum.",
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
            accept: ["vertical"],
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
    // PART 2: modules 6–9 are appended here
  ],
};
