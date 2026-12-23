export default {
  id: "instructional-quality-reviews",
  version: 1,
  status: "published",
  code: "DFA-0769",
  track: "Instructional Design",
  school: "education",
  level: "advanced",
  title: "Instructional Quality Reviews",
  subtitle: "Judge, test and improve learning products with evidence",
  summary:
    "Plan and run quality reviews of courses and learning resources: define quality as fitness for purpose, place reviews in ADDIE, SAM and iterative projects, design calibrated rubrics, audit alignment, accuracy, accessibility and usability, evaluate impact and turn findings into improvements.",
  description: `Every organisation that produces learning eventually asks the same question: is this any good? The honest answer is rarely a single score. A course can be accurate but inaccessible, polished but misaligned, popular but ineffective. Quality reviews exist to answer the question in a way that is specific, fair and useful to the people who have to act on the results.

This course teaches you to review learning products as an experienced practitioner. You will start by defining quality as fitness for purpose for learners and the organisation, and by separating the dimensions a review looks at: alignment, accuracy, accessibility, usability, engagement, effectiveness and maintainability. You will compare ADDIE, Michael Allen's Successive Approximation Model (SAM) and agile-style iteration, and decide where review gates or continuous review belong in each. You will then build review rubrics with observable descriptors and sensible weighting, and calibrate reviewers so their judgements agree.

The middle of the course works through the main kinds of review in depth: alignment and accuracy reviews with subject experts, accessibility reviews against WCAG 2.2 and CAST's Universal Design for Learning guidelines, and usability testing with real learners. You will plan evaluation with Kirkpatrick's four levels, run a review process with clear roles, severity ratings and an issue log, and write feedback that authors can act on.

The final module uses case studies to show how reviews feed continuous improvement after launch. The capstone asks you to carry out a full quality review of a real lesson or course, with your own rubric, an issue log and a report with prioritised recommendations.`,
  audience:
    "Experienced instructional designers, learning technologists, quality leads and training managers who review courses or learning resources, or who need to set up a review process for a team or organisation.",
  updated: "2026-12",
  tags: [
    "instructional design",
    "quality assurance",
    "course review",
    "addie",
    "sam",
    "iterative design",
    "rubrics",
    "reviewer calibration",
    "alignment audit",
    "sme review",
    "wcag 2.2",
    "udl",
    "usability testing",
    "kirkpatrick",
    "evaluation",
    "continuous improvement",
  ],
  skills: [
    "Define fitness for purpose and review learning products across seven quality dimensions",
    "Place reviews in ADDIE, SAM and agile-style projects",
    "Design review rubrics with observable descriptors and justified weighting",
    "Calibrate reviewers and check inter-rater consistency",
    "Audit alignment, accuracy, currency and terminology",
    "Review learning content against WCAG 2.2 and the UDL guidelines",
    "Plan usability tests and evaluations with Kirkpatrick's four levels",
    "Run a review process with severity ratings, issue logs and actionable reports",
  ],
  objectives: [
    "Evaluate a learning product as fitness for purpose for learners and the organisation, using seven quality dimensions",
    "Select ADDIE, SAM or agile-style iteration for a given project and specify where review gates or continuous review belong",
    "Design a review rubric with observable descriptors, justified weighting and a reviewer calibration plan",
    "Audit a course for outcome, activity and assessment alignment, content accuracy, currency and consistent terminology",
    "Assess learning content against WCAG 2.2 and the UDL guidelines with automated and manual checks, and write findings a developer can act on",
    "Plan and run usability tests with learners and interpret the results to prioritise changes",
    "Construct an evaluation plan that collects evidence at each of Kirkpatrick's four levels",
    "Run a structured review process with roles, severity ratings and an issue log, and report findings that drive continuous improvement",
  ],
  prerequisites: {
    courses: [
      "aligning-practice-and-assessment",
      "microlearning-production",
      "interactive-tutorial-authoring",
      "scenario-based-learning-design",
      "blended-learning-journeys",
    ],
    knowledge: [
      "Able to write measurable learning outcomes and build an assessment alignment matrix",
      "Experience designing or developing at least one course, module or substantial learning resource",
      "Familiar with basic web accessibility ideas such as alt text and captions",
      "No coding needed: two optional exercises use beginner-level JavaScript and include hints",
    ],
  },
  resources: [
    { title: "Quality Matters Higher Education Rubric", url: "https://www.qualitymatters.org/qa-resources/rubric-standards/higher-ed-rubric", note: "An example of a published peer-review rubric for the design of online and blended courses" },
    { title: "ADDIE model (Wikipedia)", url: "https://en.wikipedia.org/wiki/ADDIE_Model", note: "Overview of the five phases and the model's history and variations" },
    { title: "Instructional design (Wikipedia)", url: "https://en.wikipedia.org/wiki/Instructional_design", note: "Background on instructional design models, including ADDIE and SAM" },
    { title: "Quality assurance (Wikipedia)", url: "https://en.wikipedia.org/wiki/Quality_assurance", note: "General background on quality assurance as a planned, systematic activity" },
    { title: "Web Content Accessibility Guidelines (WCAG) 2.2 (W3C)", url: "https://www.w3.org/TR/WCAG22/", note: "The W3C Recommendation, with every success criterion" },
    { title: "Easy Checks: a first review of web accessibility (W3C WAI)", url: "https://www.w3.org/WAI/test-evaluate/preliminary/", note: "Quick manual checks anyone can run before a full evaluation" },
    { title: "Universal Design for Learning Guidelines (CAST)", url: "https://udlguidelines.cast.org/", note: "CAST's guidelines for engagement, representation, and action and expression" },
    { title: "Rubric (academic) (Wikipedia)", url: "https://en.wikipedia.org/wiki/Rubric_(academic)", note: "Criteria, levels and descriptors, and analytic and holistic rubrics" },
    { title: "Usability testing (Wikipedia)", url: "https://en.wikipedia.org/wiki/Usability_testing", note: "Methods for testing a product with representative users" },
    { title: "Donald Kirkpatrick (Wikipedia)", url: "https://en.wikipedia.org/wiki/Donald_Kirkpatrick", note: "The author of the four-level model for evaluating training" },
    { title: "Program evaluation (Wikipedia)", url: "https://en.wikipedia.org/wiki/Program_evaluation", note: "Background on planning and running evaluations of programmes" },
  ],
  glossary: [
    { term: "Fitness for purpose", definition: "The extent to which a learning product does the job it exists to do, for the learners who use it, in the conditions they use it in, at a cost the organisation can sustain." },
    { term: "Purpose statement", definition: "A short, agreed description of who a learning product is for, what they must be able to do afterwards, in what conditions, and why the organisation needs it. Reviews test the product against it." },
    { term: "Quality dimension", definition: "One aspect of quality that a review examines separately. This course uses seven: alignment, accuracy, accessibility, usability, engagement, effectiveness and maintainability." },
    { term: "Quality assurance", definition: "Planned, systematic activities, such as reviews and tests, that check a product meets agreed standards before and after release." },
    { term: "Internal review", definition: "A review carried out by people inside the team or organisation that produced the learning product." },
    { term: "External review", definition: "A review carried out by people independent of the producing organisation, such as an awarding body, an external examiner or trained peer reviewers applying a published framework." },
    { term: "ADDIE", definition: "A family of instructional design process models named after five phases: Analysis, Design, Development, Implementation and Evaluation." },
    { term: "Successive Approximation Model (SAM)", definition: "Michael Allen's iterative model for developing learning, built around short cycles of design, prototype and review rather than one long pass through each phase." },
    { term: "Savvy Start", definition: "In SAM, a collaborative workshop early in the project where decision makers, subject experts, learners and designers brainstorm and sketch rapid prototypes." },
    { term: "Alpha, beta and gold", definition: "In SAM, successive releases of the developed product: the alpha is the first complete version for review, the beta is the corrected version for validation, and the gold is the final release." },
    { term: "Review gate", definition: "A planned point, usually at the end of a phase, where a product must be reviewed and signed off before work continues." },
    { term: "Review rubric", definition: "A scoring guide for judging a learning product, with criteria, performance levels and a descriptor for each criterion at each level." },
    { term: "Descriptor", definition: "The text in a rubric cell that describes what the product looks like for one criterion at one level. Good descriptors are observable." },
    { term: "Critical criterion", definition: "A rubric criterion that must be met for the product to pass, whatever its total score. Also called a must-pass criterion." },
    { term: "Reviewer calibration", definition: "Training reviewers to apply a rubric in the same way, by rating shared samples, comparing results and resolving differences before live reviews." },
    { term: "Inter-rater agreement", definition: "The extent to which different reviewers give the same rating to the same product, often reported as a percentage of exact or adjacent agreement." },
    { term: "Alignment audit", definition: "A review that traces each outcome forward to practice and assessment, and each assessment back to an outcome, to find gaps and mismatches." },
    { term: "Subject matter expert (SME) review", definition: "A review in which an expert in the subject checks content for accuracy, completeness and currency." },
    { term: "Currency", definition: "Whether content is still correct now, given changes to policies, products, regulations and evidence since it was written." },
    { term: "WCAG 2.2", definition: "The W3C's Web Content Accessibility Guidelines version 2.2, organised under four principles with testable success criteria at levels A, AA and AAA." },
    { term: "Success criterion", definition: "A testable statement in WCAG, identified by a number such as 1.1.1, that content either meets or fails." },
    { term: "Universal Design for Learning (UDL)", definition: "CAST's framework for designing learning that offers multiple means of engagement, representation, and action and expression." },
    { term: "Usability testing", definition: "Watching representative users attempt realistic tasks with a product to find where it causes difficulty." },
    { term: "Kirkpatrick's four levels", definition: "Donald Kirkpatrick's model for evaluating training at four levels: reaction, learning, behaviour and results." },
    { term: "Severity rating", definition: "A label that ranks a review finding by how much harm it causes and how urgently it needs fixing." },
    { term: "Issue log", definition: "A shared record of review findings, each with its location, description, severity, owner and status." },
    { term: "Continuous improvement", definition: "The practice of using evidence from reviews, data and feedback to make regular, planned improvements to a product after launch." },
  ],
  modules: [
    {
      id: "what-quality-means",
      title: "What quality means",
      summary: "Define quality as fitness for purpose, separate the seven dimensions a review examines, and choose between internal and external review.",
      lessons: [
        {
          id: "quality-as-fitness-for-purpose",
          title: "Quality as fitness for purpose",
          objectives: [
            "Define quality in a learning product as fitness for purpose for learners and the organisation",
            "Distinguish review comments that concern fitness for purpose from comments that express personal preference",
            "Write a purpose statement that a review can test a learning product against",
          ],
          body: `Ask five people what makes a course good and you will get five answers. The designer points to clean visuals. The subject expert wants complete coverage. The manager wants it short. The learner wants it relevant to the job. The compliance officer wants a record that everyone finished it. Each answer is part of the picture, and none of them is a definition you can review against.

## A working definition

In quality reviews, a practical definition is **fitness for purpose**. A learning product is good if it does the job it exists to do, for the people who use it, in the conditions they use it in, at a cost the organisation can sustain.

The definition has two sides, and a review has to look at both.

| Perspective | What fitness for purpose means | A question a reviewer asks |
|---|---|---|
| Learners | They can reach the outcomes with reasonable effort, without barriers, in their real conditions | Can a learner on a shared tablet in a noisy depot complete this and use it the next day? |
| Organisation | It produces the change in performance it was funded for, meets any obligations, and can be kept up to date | Does this reduce the problem the sponsor described, and can the team maintain it? |

A product can satisfy one side and fail the other. A beautifully made module that nobody can finish on the devices they have fails learners. A module learners enjoy that does not touch the business problem fails the organisation.

## Write the purpose down first

A review needs a fixed reference point. Before you look at a single screen, write or obtain a **purpose statement**: a few lines that say who the product is for, what they must be able to do afterwards, in what conditions, and why the organisation needs it.

| Purpose statement field | What to record |
|---|---|
| Learners | Who they are, what they already know, and where and how they will use the product |
| Performance | What they must be able to do afterwards, ideally linked to the course outcomes |
| Conditions | Devices, time available, setting, language, access needs |
| Organisational need | The problem, risk or requirement the product addresses |
| Constraints | Budget, deadlines, platforms, who will maintain it |

## Worked example: a lone-working module

:::example Reviewing a safety module at Northvale Water
Northvale Water, a fictional water company, has a 25-minute e-learning module on lone working for field engineers who visit remote pumping stations alone. The module has animated scenes, drone footage and professional narration, and the sponsor is delighted with it.

The reviewer starts with the purpose statement. Engineers, many with years of experience, take the module on tablets in their vans, often with weak mobile signal. They must be able to check in with the lone-working app at each site and respond correctly when a colleague misses a check-in. The organisation needs fewer missed check-ins and evidence for its safety management system. The sponsor has a 15-minute slot in shift briefings.

Measured against that statement, the review finds:

1. The video streams fail on weak signal, so many engineers cannot finish.
2. The module spends six minutes on the history of the policy but never shows the app's check-in screen.
3. The final quiz asks for policy dates, not what to do when a check-in is missed.
4. At 25 minutes, it overruns the briefing slot.

The module is polished, but it is not fit for purpose. The recommendations keep the strong narration, add practice on the real check-in and escalation screens, offer a low-bandwidth version, and cut the history.
:::

## Misconception: "Quality means high production values"

Polish is the easiest thing to see, so it often dominates reviews. Production values do matter a little: careless visuals can undermine credibility and distract. But they are neither necessary nor sufficient. A plain, laminated job aid in a van can be a higher-quality learning product than an animated module, if it is the thing that gets the check-in done correctly. When a comment is about polish, ask whether it affects a learner or organisational purpose. If it does, record it with that reason. If it does not, it is a preference.

## Findings versus preferences

Every review collects comments like "I would use a different font" alongside comments like "the quiz tests dates, not the escalation procedure". Mixing them in one list overwhelms authors and hides what matters. A useful test for each comment is: *which part of the purpose does this affect, and how do you know?* Comments that pass the test are findings. Comments that fail it are preferences: they can be passed on as optional suggestions, but they should not drive decisions or scores.

## In practice

Experienced review leads agree the purpose statement with the sponsor before any scoring starts. When there is no brief, they reconstruct the purpose from interviews and ask the sponsor to confirm it in writing. That single page settles many later arguments, because every finding can point back to it. The next lesson breaks fitness for purpose into seven dimensions you can examine one at a time.`,
          keyTerms: [
            { term: "Fitness for purpose", definition: "Doing the job the product exists to do, for its learners, in their conditions, at a sustainable cost." },
            { term: "Purpose statement", definition: "An agreed description of learners, required performance, conditions, organisational need and constraints, used as the reference point for a review." },
            { term: "Preference comment", definition: "A review comment that reflects the reviewer's taste rather than an effect on the product's purpose." },
          ],
          exercise: {
            type: "classify",
            title: "Finding or preference?",
            prompt: "These comments come from a review of Northvale Water's lone-working module. Sort each one by whether it is a fitness-for-purpose finding or a personal preference.",
            categories: ["Fitness-for-purpose finding", "Personal preference"],
            items: [
              { text: "The quiz checks policy dates, but engineers need to know what to do when a check-in is missed", category: "Fitness-for-purpose finding" },
              { text: "Videos will not play on tablets with weak signal, which is where engineers take the module", category: "Fitness-for-purpose finding" },
              { text: "The module never shows the check-in screen engineers have to use", category: "Fitness-for-purpose finding" },
              { text: "At 25 minutes it overruns the 15-minute briefing slot the sponsor set aside", category: "Fitness-for-purpose finding" },
              { text: "I would use a serif font for the headings", category: "Personal preference" },
              { text: "Could the colour scheme look more modern?", category: "Personal preference" },
              { text: "I would swap the drone footage for a time-lapse of a pumping station", category: "Personal preference" },
              { text: "The narrator's voice is not really to my taste", category: "Personal preference" },
            ],
            explain:
              "A finding names an effect on the learners' or the organisation's purpose, with a reason you can check. A preference reflects the reviewer's taste and would not change whether the module does its job.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A subject expert says a new data protection course is \"top quality\" because it covers every clause of the organisation's policy. The course is for call-centre staff who must handle subject access requests correctly on the phone.",
              prompt: "Which response best applies the idea of fitness for purpose?",
              options: [
                "Agree, because complete coverage of the policy is the main test of quality for a compliance course like this.",
                "Ask what staff must do on calls; check the course prepares and tests it.",
                "Ask the expert to add the clauses that are missing, so coverage is beyond question.",
                "Agree, provided the sponsor has approved it, because approval shows that it meets the need.",
              ],
              answer: 1,
              feedback: [
                "Coverage is one view of quality, but covering every clause does not show staff can handle a request.",
                "Correct: fitness for purpose asks whether the course prepares staff for the job it exists to support.",
                "The expert believes nothing is missing; more coverage would not answer the question of fitness.",
                "A sponsor's approval matters, but it does not show that staff can handle a request on a call.",
              ],
              explain: "Fitness for purpose judges a course by whether it enables the required performance in real conditions, not by coverage or approval alone.",
            },
            {
              type: "single",
              prompt: "Which review comment is a fitness-for-purpose finding rather than a preference?",
              options: [
                "The animations feel a little old-fashioned compared with other courses I have seen",
                "I would prefer the quiz to come at the start of the module rather than the end",
                "The course should use the company's newer shade of green, which I personally like more",
                "Learners take this on night shifts with no audio, but key steps are given only in the narration",
              ],
              answer: 3,
              feedback: [
                "This is about taste unless the reviewer can show an effect on learners or the organisation.",
                "Without a reason linked to the purpose, this is a preference about structure.",
                "Liking a colour more is a preference, not a link to purpose.",
                "Correct: it names a real condition of use and shows how the design stops learners reaching the outcome.",
              ],
              explain: "A finding links a problem to the product's purpose and the learners' real conditions.",
            },
          ],
          takeaways: [
            "In reviews, quality means fitness for purpose: doing the job the product exists to do for its learners, in their conditions, at a sustainable cost.",
            "Fitness for purpose has a learner side and an organisational side, and a product can pass one and fail the other.",
            "Agree a written purpose statement before reviewing, so every finding can point back to it.",
            "Separate findings from preferences by asking which part of the purpose a comment affects and how you know.",
          ],
        },
        {
          id: "seven-dimensions-of-quality",
          title: "Seven dimensions of quality",
          objectives: [
            "Describe seven dimensions of quality used in reviews of learning products",
            "Classify review findings by the quality dimension they mainly affect",
            "Explain why a learning product can score well on one dimension and fail on another",
          ],
          body: `Fitness for purpose is the overall test, but it is too broad to check in one go. Reviewers break it into **dimensions**: separate aspects of quality that can be examined, evidenced and reported one at a time. Published frameworks divide quality in different ways. This course uses seven dimensions that cover most reviews of courses and learning resources.

## The seven dimensions

| Dimension | Question it answers | Typical evidence |
|---|---|---|
| Alignment | Do outcomes, practice and assessment target the same performance? | Alignment matrix, assessment items, activities |
| Accuracy | Is the content correct, current and traceable to sources? | Subject expert review, source list, review dates |
| Accessibility | Can disabled learners perceive, operate and understand it? | WCAG checks, keyboard and screen reader tests, captions |
| Usability | Can learners find their way and complete tasks without confusion? | Navigation checks, observation of learners attempting tasks |
| Engagement | Does it give learners reasons and chances to think actively? | Relevance to their work, meaningful decisions, active practice |
| Effectiveness | Does it achieve the intended learning and change in performance? | Assessment results, observation at work, performance data |
| Maintainability | Can the organisation keep it correct and working at reasonable cost? | Named owner, review date, editable source files, modular structure |

Each dimension has its own methods and often its own reviewers. A subject expert is the right person for accuracy but not usually for accessibility. Later modules of this course cover the main methods: alignment and accuracy reviews, accessibility and UDL reviews, usability testing with learners, and evaluation of effectiveness.

## Where dimensions overlap

The dimensions are not watertight. Two overlaps cause most of the confusion.

**Accessibility and usability.** Accessibility is about barriers that stop disabled people using the product, judged largely against standards such as WCAG. Usability is about how easily anyone can use it. A drag-and-drop activity that cannot be done with a keyboard is an accessibility failure. A menu whose labels confuse everyone is a usability problem. Many fixes help both.

**Engagement and effectiveness.** Engagement is a means; effectiveness is the result. An engaging module gives learners reasons to care and things to think about. An effective one changes what they can do. You can have the first without the second.

When a finding touches two dimensions, record the one it mainly affects and note the other. What matters is that the finding reaches the people who can fix it.

## Worked example: an academic integrity module

:::example Tagging findings for a first-year module
Wexley University, a fictional university, runs an online academic integrity module for all first-year students. A review produces seven findings. The reviewer tags each with its main dimension before writing the report.

| Finding | Main dimension |
|---|---|
| The outcome is "paraphrase a source and cite it", but the only assessment is a quiz on definitions of plagiarism | Alignment |
| The referencing examples follow an edition of the style guide the library stopped teaching two years ago | Accuracy |
| The citation-builder activity relies on drag and drop with no keyboard alternative | Accessibility |
| Students cannot find where to submit their practice paraphrase, which sits under a "More" menu | Usability |
| Practice consists of clicking "Next" through definitions, with no decisions to make | Engagement |
| Quiz pass rates are very high, but tutors report the same citation errors in first essays | Effectiveness |
| The module is one large authoring file that only a contractor who has left can edit | Maintainability |

Tagging shows the module's profile at a glance. It also routes work: the librarian fixes the referencing examples, the learning technologist fixes the citation builder, and the module team rethinks the assessment.
:::

## Misconception: "If learners enjoy it, it works"

Satisfaction surveys are the easiest evidence to collect, so they are often presented as proof of quality. High ratings tell you something useful about how learners experienced the product, which bears on engagement and usability. They do not show that learners can now do anything differently. In the example, students might rate the module highly and still cite badly. Effectiveness needs evidence of learning and performance, which this course covers when it reaches evaluation models in module 7.

## In practice

Review teams use the dimensions in three ways. They structure review rubrics around them, so every dimension gets at least one criterion. They assign reviewers by dimension, so each person checks what they are qualified to judge. And they report results as a profile rather than a single score, because a sponsor can act on "strong on accuracy, weak on accessibility" in a way they cannot act on "68 per cent".`,
          keyTerms: [
            { term: "Quality dimension", definition: "One aspect of quality examined separately in a review, such as accuracy or usability." },
            { term: "Maintainability", definition: "How easily and cheaply an organisation can keep a learning product correct and working over time." },
            { term: "Quality profile", definition: "A report of results dimension by dimension, rather than a single overall score." },
          ],
          exercise: {
            type: "classify",
            title: "Which dimension does it mainly affect?",
            prompt: "Sort each review finding by the quality dimension it mainly affects.",
            categories: ["Alignment", "Accuracy", "Accessibility", "Usability", "Engagement", "Effectiveness", "Maintainability"],
            items: [
              { text: "The outcome asks learners to calculate a dose, but the quiz only asks them to name the formula", category: "Alignment" },
              { text: "The final assessment tests a procedure that no lesson teaches or practises", category: "Alignment" },
              { text: "The module quotes a speed limit for site vehicles that changed last year", category: "Accuracy" },
              { text: "Screenshots show a version of the software interface that was replaced in the spring", category: "Accuracy" },
              { text: "The demonstration video has no captions", category: "Accessibility" },
              { text: "A screen reader announces the main navigation buttons only as \"button\"", category: "Accessibility" },
              { text: "Testers keep clicking the logo to return to the menu, and get lost when nothing happens", category: "Usability" },
              { text: "Practice is eight screens of reading followed by \"Next\"; learners make no decisions", category: "Engagement" },
              { text: "Pass rates are high, but supervisors see the same mistakes on the job three months later", category: "Effectiveness" },
              { text: "The course has no named owner or review date, and nobody knows where the source files are", category: "Maintainability" },
            ],
            explain:
              "Alignment concerns whether outcomes, practice and assessment match. Accuracy covers correctness and currency. Accessibility concerns barriers for disabled learners. Usability concerns ease of use for everyone. Engagement concerns reasons and chances to think actively. Effectiveness is about real change in learning and performance. Maintainability is about keeping the product correct at reasonable cost.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A sponsor shows you a learner survey in which a new induction module scored 4.8 out of 5 for enjoyment. They say this proves the module is effective and no further review is needed.",
              prompt: "What is the best response?",
              options: [
                "Agree, because a high satisfaction score from learners is strong evidence that the module is effective.",
                "Ask for the survey to be repeated with a larger group of learners before concluding anything at all.",
                "Enjoyment is evidence about experience; effectiveness needs learning and performance.",
                "Recommend dropping the survey entirely, because satisfaction data has no value in a quality review.",
              ],
              answer: 2,
              feedback: [
                "Enjoyment and effectiveness are different dimensions; learners can enjoy a module and change nothing.",
                "A bigger sample would make the enjoyment figure more reliable, but it would still be about enjoyment.",
                "Correct: satisfaction data is useful, but it answers a different question from effectiveness.",
                "Satisfaction data is useful evidence about experience; it just cannot prove effectiveness.",
              ],
              explain: "Engagement and effectiveness are separate dimensions. Effectiveness needs evidence that learners can do something they could not do before.",
            },
            {
              type: "single",
              prompt: "A branching activity can be completed only by dragging cards with a mouse. Which dimension does this finding mainly affect?",
              options: [
                "Accessibility",
                "Engagement",
                "Maintainability",
                "Accuracy",
              ],
              answer: 0,
              feedback: [
                "Correct: it creates a barrier for learners who use a keyboard or assistive technology.",
                "The activity may be engaging; the problem is that some learners cannot operate it.",
                "Nothing here concerns updating or owning the product.",
                "The content may be correct; the problem is how it is operated.",
              ],
              explain: "A mouse-only interaction is an accessibility barrier. It may also affect usability, but its main effect is to exclude some disabled learners.",
            },
          ],
          takeaways: [
            "Seven dimensions break fitness for purpose into checkable parts: alignment, accuracy, accessibility, usability, engagement, effectiveness and maintainability.",
            "Dimensions overlap; record the one a finding mainly affects and route it to the person who can fix it.",
            "Enjoyment is evidence about engagement and experience, not proof of effectiveness.",
            "Report quality as a profile across dimensions rather than one overall score.",
          ],
        },
        {
          id: "internal-and-external-review",
          title: "Internal and external review",
          objectives: [
            "Compare self, peer, subject expert, stakeholder, learner and external reviews by their strengths and blind spots",
            "Choose a combination of review types that matches a project's risk",
            "Explain what a published quality framework can and cannot tell you about a course",
          ],
          body: `Who reviews a learning product matters as much as what they review. A designer checking their own work, a colleague from another team, a subject expert, a group of learners and an outside auditor will each find different problems and miss different ones. Planning a review means choosing the right mix.

## Internal and external review

An **internal review** is carried out by people inside the team or organisation that produced the product. An **external review** is carried out by people independent of it, such as an awarding body, an external examiner, a regulator's auditor or trained peer reviewers from another institution.

| Review type | Who carries it out | Main strength | Main blind spot |
|---|---|---|---|
| Self-review | The author, against a checklist | Fast and cheap; catches mechanical errors early | Cannot see the author's own assumptions |
| Peer design review | Another designer | Independent view of design decisions | May lack subject knowledge |
| Subject expert review | An expert in the content | Catches errors of fact, practice and currency | Not usually trained to judge design; may push for more coverage |
| Stakeholder review | Sponsor, managers, process owners | Checks fit with the organisation's purpose | May focus on messages rather than learning |
| Learner testing | Representative learners | The most direct evidence of where and why real learners struggle | Small samples; needs careful planning |
| External review | An independent body or reviewer | Independence, credibility and a benchmark | Costly; less knowledge of local context |

Two forces trade against each other. **Independence** grows as you move from self-review to external review: outsiders notice what insiders have stopped seeing. **Context** shrinks in the same direction: outsiders know less about the learners, the job and the constraints. Good review plans use both.

## Published quality frameworks

Several organisations publish frameworks for reviewing course design. One widely used example is the Quality Matters Higher Education Rubric, a peer-review rubric of standards for the design of online and blended courses. Trained peer reviewers apply it in formal reviews, and many institutions also use it internally as a design guide.

Frameworks like this bring real benefits: a shared vocabulary, a benchmark that has been tested across many courses, and credibility with outside audiences. They also have limits you need to state plainly. They are written for a context, so a rubric designed for university courses will not fit a ten-minute product tutorial without adaptation. And they judge the design of a course, not whether its learners actually learned.

## Worked example: a plumbing apprenticeship

:::example Planning reviews at Brightwell College
Brightwell College, a fictional further-education college, is moving the theory part of its plumbing apprenticeship course to a blended format: online units plus workshop sessions. The course leads to a qualification, and the awarding organisation will audit the online units before learners start.

The review lead plans reviews to match each stage.

| Stage | Review | Who | Why |
|---|---|---|---|
| Storyboards | Peer design review | A designer from the college's business department | Catch design problems before anything is built |
| Storyboards | Subject expert review | A senior plumbing lecturer | Check techniques, terminology and current regulations |
| First full build | Accessibility review | The college's digital accessibility adviser | Check against WCAG and with assistive technology |
| Corrected build | Learner testing | Six current apprentices | See whether units work on phones during workshop breaks |
| Before launch | Internal quality review | The college quality team, using its course rubric | Consistency with the college's other courses |
| After launch | External audit | The awarding organisation | Independent confirmation that standards are met |

The cheaper internal reviews come first, so problems are fixed before the expensive external audit, which should then find little.
:::

## Misconception: "Passing an external review proves the course works"

An external review usually checks the design and documentation of a course against a standard. Passing is valuable evidence that the course is well constructed. It is not evidence that apprentices can now fit a pipe correctly on site. A course can meet every standard in a framework and still fail to change what learners do. Treat external review as one source of evidence, alongside learner testing and evaluation of effectiveness, which modules 6 and 7 of this course cover.

## In practice

Organisations scale review to risk. A safety-critical or regulated course with a large audience gets several independent reviews, including learner testing and often external review. A small correction to a low-risk internal guide may need only a self-review and a quick peer check. Whatever the mix, record who reviewed what, against which criteria, and when. That record is itself evidence: auditors, accreditors and future maintainers will ask for it.`,
          keyTerms: [
            { term: "Internal review", definition: "A review by people inside the team or organisation that produced the learning product." },
            { term: "External review", definition: "A review by people independent of the producing organisation, such as an awarding body or trained peer reviewers." },
            { term: "Published quality framework", definition: "A rubric or set of standards issued by an organisation for reviewing course design, such as the Quality Matters Higher Education Rubric." },
          ],
          exercise: {
            type: "match",
            title: "Match the review to the job",
            prompt: "Match each review type to the situation where it adds the most value.",
            pairs: [
              ["Self-review against a checklist", "Catching broken links and missing alt text before anyone else sees a draft"],
              ["Peer design review", "Getting an independent view of whether the practice activities fit the outcomes"],
              ["Subject expert review", "Confirming that a procedure matches current regulations and site practice"],
              ["Stakeholder review", "Checking that the course supports the business change the sponsor is funding"],
              ["Learner testing", "Finding out whether apprentices can complete units on their phones during breaks"],
              ["External review", "Giving an awarding organisation independent confirmation that standards are met"],
            ],
            explain:
              "Each review type has a different strength. Self-review is cheap and catches mechanical errors; peers judge design; subject experts judge content; stakeholders judge fit with the organisation's purpose; learners show real use; external reviewers bring independence and credibility.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A university's online statistics module has just passed a formal review against a published peer-review rubric for online course design. The head of department plans to announce that the module is \"proven to improve student results\".",
              prompt: "What should you advise?",
              options: [
                "Go ahead, because a formal external review against a published rubric is the strongest evidence of effectiveness available.",
                "Delay the announcement until the module has been reviewed against a second published rubric.",
                "Remove the rubric review from the announcement and rely on end-of-module student satisfaction scores instead.",
                "Describe it as evidence of good course design, and gather evidence of learning before claiming better results.",
              ],
              answer: 3,
              feedback: [
                "External design review is valuable, but it judges design against standards rather than measuring results.",
                "A second design rubric would still judge design, not student results.",
                "Satisfaction scores are evidence about experience, not results; the rubric result is worth reporting accurately.",
                "Correct: the review shows the design meets a standard; claims about results need evidence of learning and performance.",
              ],
              explain: "Published frameworks judge course design. They are strong evidence of good construction but not proof that learners achieved more.",
            },
            {
              type: "single",
              prompt: "Which statement best describes the trade-off between internal and external review?",
              options: [
                "Internal reviewers are more accurate because they wrote the content.",
                "External reviewers are more independent but know less about local learners.",
                "External review is only needed when internal reviewers disagree with each other about a rating.",
                "Internal and external reviews tend to find the same problems, so one of them is enough for most products.",
              ],
              answer: 1,
              feedback: [
                "Being close to the content is exactly why insiders miss some problems.",
                "Correct: independence and context trade against each other, so good plans use both.",
                "External review serves independence and credibility, not just tie-breaking.",
                "They tend to find different problems because they bring different knowledge and distance.",
              ],
              explain: "Independence rises and contextual knowledge falls as reviews move from the author to outside bodies.",
            },
          ],
          takeaways: [
            "Different reviewers find different problems: authors, peers, subject experts, stakeholders, learners and external reviewers each have a strength and a blind spot.",
            "Independence and knowledge of context trade against each other, so a good plan combines internal and external review.",
            "Published frameworks such as the Quality Matters Higher Education Rubric judge course design against standards; they do not prove that learners learned.",
            "Scale the amount and independence of review to the product's risk, and record who reviewed what and when.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Which definition of quality is most useful as the basis for reviewing a learning product?",
            options: [
              "The product uses current visual design, professional media and high production values throughout",
              "The product covers everything the subject expert considers important about the topic and its background",
              "It does the job it exists to do, for its learners, in their real conditions, at a sustainable cost",
              "The product receives high satisfaction ratings from the first group of learners who take it",
            ],
            answer: 2,
            feedback: [
              "Polish is neither necessary nor sufficient for quality.",
              "Coverage is the expert's view; it does not show the product enables the required performance.",
              "Correct: this is fitness for purpose, which can be tested against an agreed purpose statement.",
              "Satisfaction is evidence about experience, not a definition of quality.",
            ],
            explain: "Fitness for purpose gives a review a testable reference point that covers both learners and the organisation.",
          },
          {
            type: "multi",
            prompt: "A review of a call-centre complaints course produced these comments. Which are fitness-for-purpose findings? Select all that apply.",
            options: [
              "Agents take the course between calls in two-minute gaps, but each lesson needs twelve uninterrupted minutes",
              "I would like the course to use a friendlier and more modern font, like the one on our intranet",
              "The course teaches the old complaints process, which was replaced in March",
              "The practice calls never include an angry customer, which is the situation agents struggle with most",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Yes: it shows how the design clashes with the learners' real conditions.",
              "No: this is a preference unless the reviewer can show an effect on learners or the organisation.",
              "Yes: out-of-date content stops agents doing the job correctly.",
              "Yes: practice that avoids the hardest real situation leaves agents unprepared for it.",
            ],
            explain: "Findings link a problem to the learners' performance, their conditions or the organisation's need. Taste-based comments are preferences.",
          },
          {
            type: "scenario",
            scenario:
              "A course for pharmacy delivery drivers tells them to keep chilled medicines below a temperature that the company changed in its procedures last month.",
            prompt: "Which quality dimension does this finding mainly affect?",
            options: [
              "Usability",
              "Accuracy",
              "Engagement",
              "Alignment",
            ],
            answer: 1,
            feedback: [
              "Usability concerns how easily learners can use the product, not whether its facts are current.",
              "Correct: the content is no longer current, which is a matter of accuracy.",
              "The finding says nothing about whether learners are actively involved.",
              "Alignment concerns whether outcomes, practice and assessment match, not whether facts are current.",
            ],
            explain: "Accuracy includes currency: content that was correct when written but has since changed is an accuracy problem.",
          },
          {
            type: "scenario",
            scenario:
              "A fictional bank, Harlow & Pike, is launching an anti-money-laundering refresher for 4,000 staff. An external auditor will inspect it, and errors could lead to regulatory action. The project has a tight deadline.",
            prompt: "Which review plan best fits the risk?",
            options: [
              "Skip internal reviews and leave all checking to the external auditor's inspection.",
              "Have the author self-review the whole course carefully, then launch it on schedule.",
              "Run one stakeholder review with senior managers, then launch.",
              "Combine self-, expert and peer review and a small learner test before the audit.",
            ],
            answer: 3,
            feedback: [
              "Leaving all review to the end makes problems expensive to fix and risks failing the audit.",
              "A single self-review is far too little for a high-risk, large-audience course.",
              "Managers check fit with purpose but are not a substitute for subject expert or learner evidence.",
              "Correct: a high-risk course needs several kinds of review, with cheaper internal ones before the external audit.",
            ],
            explain: "Scale review to risk, and use internal reviews early so the external audit finds as little as possible.",
          },
          {
            type: "fill",
            prompt: "Learners rate a module very highly, but six months later there is no change in the errors it was meant to reduce. The module has a problem with the ____ dimension of quality.",
            accept: ["effectiveness", "effective"],
            explain: "Effectiveness is about real change in learning and performance. High ratings are evidence about engagement and experience, not effectiveness.",
          },
          {
            type: "short",
            prompt: "A colleague proposes reviewing a new volunteer induction course only with a published higher-education design rubric. Give two limitations of this plan and suggest one review you would add.",
            modelAnswer:
              "First, the rubric was written for online and blended university courses, so some standards may not fit a short volunteer induction and would need adapting. Second, a design rubric judges how the course is built, not whether volunteers can actually do what the induction teaches. I would add learner testing with a few new volunteers, to see whether they can complete the course in their real conditions and perform the key tasks afterwards.",
            keyPoints: [
              "Notes that a published rubric is written for a particular context and may need adapting",
              "Notes that a design rubric does not show whether learners learned or can perform",
              "Adds a review that brings evidence from learners or from subject experts, with a reason",
            ],
          },
        ],
      },
    },
    {
      id: "addie-sam-and-iterative-design",
      title: "ADDIE, SAM and iterative design",
      summary: "Compare ADDIE, Michael Allen's Successive Approximation Model and agile-style iteration, and decide where review gates or continuous review belong in a project.",
      lessons: [
        {
          id: "addie-five-phases",
          title: "ADDIE: five phases and a common misreading",
          objectives: [
            "Describe the purpose and typical outputs of each ADDIE phase",
            "Explain why reading ADDIE as a strict one-way waterfall is a misreading",
            "Identify where formative and summative evaluation happen in an ADDIE project",
          ],
          body: `ADDIE is the most widely cited process model in instructional design. Its name lists five phases: Analysis, Design, Development, Implementation and Evaluation. There is no single original ADDIE diagram. The model grew out of instructional systems design work for military training in the 1970s, and the label now stands for a family of similar models. Most versions agree on what each phase is for, and that agreement is what makes ADDIE useful as a shared language.

## The five phases

| Phase | Purpose | Typical outputs | Typical review |
|---|---|---|---|
| Analysis | Establish the performance problem, the learners, the context and the constraints; decide whether learning is the right answer | Needs analysis, learner profile, task analysis, purpose statement | Sponsor confirms the problem and the purpose |
| Design | Decide outcomes, assessment, sequence, strategies and media | Design document, outcome set, assessment plan, storyboards | Design review against the analysis; subject expert check of the outline |
| Development | Build and try out the materials | Modules, media, assessments, facilitator guides | Reviews of drafts for accuracy, accessibility and usability; small try-outs |
| Implementation | Deliver to learners | Launched course, briefed facilitators, support routes | Launch readiness check; early monitoring |
| Evaluation | Judge whether the product works and what to improve | Evaluation report, improvement plan | Results compared with the purpose |

## Evaluation is not only the last letter

Many descriptions of ADDIE distinguish two kinds of evaluation. **Formative evaluation** happens during every phase, to improve the product while it is being made: checking the analysis with the sponsor, reviewing storyboards, trying a draft with a few learners. **Summative evaluation** happens after implementation, to judge whether the product achieved its purpose. In many diagrams, evaluation sits in the centre, connected to all four other phases, rather than at the end of a line.

## Worked example: a medicines counter course

:::example ADDIE at Larchmere Pharmacy
Larchmere Pharmacy, a fictional pharmacy chain, needs counter assistants to ask the right questions before selling certain over-the-counter medicines.

1. **Analysis.** Mystery-shopper reports show assistants skip the questions when the shop is busy. Interviews show they know the questions but feel awkward asking them. The team concludes that training should focus on practising the conversation under pressure, not on memorising facts. The superintendent pharmacist signs off a one-page analysis and purpose statement.
2. **Design.** The team writes outcomes, plans scenario practice and an in-store role-play assessment, and storyboards three short modules. At the design review, a pharmacist checks clinical accuracy and a store manager checks that the practice fits into a shift.
3. **Development.** The team builds the modules and a role-play guide for managers. A draft is tried with five assistants. Two scenarios confuse them, so the team takes those two back to design and rewrites them.
4. **Implementation.** Store managers are briefed, modules are assigned and a help route is set up.
5. **Evaluation.** Mystery-shopper results three months later are compared with the original reports, and the findings feed the next version.

The project followed the five phases, but it looped back once and evaluated formatively at every step.
:::

## Misconception: "ADDIE is a strict waterfall"

Critics often describe ADDIE as a waterfall: each phase finished and frozen before the next begins, with evaluation only at the end. Some projects do run that way. When they do, problems found late are expensive, because so much has been built on earlier decisions, and there is strong pressure to ship anyway.

But the waterfall is one way of running ADDIE, not the model itself. Every project analyses, designs, builds, delivers and evaluates in some form. The weakness lies in plans that schedule all review at phase ends and treat a signature as a reason never to look back. Teams that use ADDIE well overlap phases where sensible, evaluate formatively throughout, and agree in advance how a late finding will send work back to an earlier phase.

## In practice

ADDIE's main strength is clarity. Everyone recognises the phases, each phase produces outputs that can be reviewed and signed off, and the structure fits contracts, regulated content and large teams with separate specialists. Its main risk is distance between deciding and testing. Experienced designers reduce that distance by keeping sign-off documents short, showing stakeholders examples or mock-ups rather than only text, and trying drafts with real learners before development is finished. The next lesson looks at a model that makes this kind of early testing its central idea.`,
          keyTerms: [
            { term: "ADDIE", definition: "A family of process models named after five phases: Analysis, Design, Development, Implementation and Evaluation." },
            { term: "Formative evaluation", definition: "Evaluation during development, used to improve the product while it is being made." },
            { term: "Summative evaluation", definition: "Evaluation after implementation, used to judge whether the product achieved its purpose." },
            { term: "Waterfall", definition: "A way of running a project in which each phase is completed and frozen before the next begins." },
          ],
          exercise: {
            type: "order",
            title: "Put the outputs in ADDIE order",
            prompt: "These outputs come from one ADDIE project. Put them in the order the phases normally produce them.",
            items: [
              "A short report on the performance problem, the learners and their working context",
              "A design document with outcomes, an assessment plan and storyboards",
              "Finished modules and a facilitator guide, tried out with a small group",
              "The course released to all learners, with managers briefed and support in place",
              "A report comparing results with the original problem and listing improvements",
            ],
            explain:
              "Analysis defines the problem and learners; design decides outcomes, assessment and structure; development builds and tries out the materials; implementation delivers them; evaluation judges results and plans improvements.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A team builds all six modules of a compliance course and then shows them to the subject expert for the first time. The expert finds that the central procedure changed last year, and four modules need rebuilding.",
              prompt: "Which change to the team's ADDIE process would most reduce this risk next time?",
              options: [
                "Have the subject expert review the design and storyboards before building.",
                "Add a longer subject expert review at the end of development, with more time for fixes.",
                "Skip the design phase so that development starts sooner and leaves more time for rework.",
                "Ask learners to report any out-of-date content after the course has been launched.",
              ],
              answer: 0,
              feedback: [
                "Correct: checking content at design stage finds the change before modules are built on it.",
                "More time at the end still finds the problem after the expensive work is done.",
                "Skipping design removes the cheapest point at which to catch the problem.",
                "Learner reports are useful after launch, but this problem should never reach learners.",
              ],
              explain: "Formative review early in the process finds problems when they are cheapest to fix.",
            },
            {
              type: "single",
              prompt: "In an ADDIE project run well, when does formative evaluation happen?",
              options: [
                "Only after implementation, once results from real learners are available",
                "Only at the end of the development phase, before the launch decision",
                "Within every phase, to improve the product while it is being made",
                "Only when the sponsor asks for it because something has gone wrong",
              ],
              answer: 2,
              feedback: [
                "Evaluation after implementation is summative: it judges whether the product worked.",
                "Reviewing only at the end of development leaves analysis and design unchecked.",
                "Correct: formative evaluation runs through all phases, from checking the analysis to trying out drafts.",
                "Formative evaluation is planned, not triggered only by problems.",
              ],
              explain: "Formative evaluation improves the product during every phase; summative evaluation judges it after implementation.",
            },
          ],
          takeaways: [
            "ADDIE names five phases, Analysis, Design, Development, Implementation and Evaluation, and there is no single original version of the model.",
            "Each phase has typical outputs that can be reviewed: an analysis, a design document, built materials, a launched course and an evaluation report.",
            "Formative evaluation belongs in every phase; summative evaluation judges results after implementation.",
            "Reading ADDIE as a strict waterfall with review only at the end is a misreading that makes late problems expensive.",
          ],
          resources: [
            { title: "ADDIE model (Wikipedia)", url: "https://en.wikipedia.org/wiki/ADDIE_Model", note: "The phases, the model's history and its variations" },
          ],
        },
        {
          id: "successive-approximation-model",
          title: "SAM: the Successive Approximation Model",
          objectives: [
            "Describe the phases and main events of Michael Allen's Successive Approximation Model",
            "Distinguish SAM's prototypes, design proof, alpha, beta and gold releases by their purpose",
            "Explain how SAM tests design decisions earlier than a linear process",
          ],
          body: `Michael Allen developed the **Successive Approximation Model**, SAM, as an alternative to linear ways of running instructional design projects. He set it out with Richard Sites in the book *Leaving ADDIE for SAM*. The central idea is in the name. Instead of trying to get each phase right in one long pass, the team builds a rough version quickly, reviews it, and improves it in short cycles. Each cycle produces a closer approximation of the final product.

Allen describes a simple version for small projects, made of repeated cycles of evaluate, design and develop, and an extended version for larger projects with three phases.

## The three phases of extended SAM

| Phase | What happens | Main events and outputs |
|---|---|---|
| Preparation | Gather background quickly: the performance problem, the learners, the constraints, earlier attempts | Information gathering; the Savvy Start |
| Iterative design | Design through quick prototypes, reviewed and revised in short cycles; plan the project | Rough prototypes, additional design, project plan |
| Iterative development | Build the product in cycles of develop, implement and evaluate | Design proof, alpha, beta, gold |

## The Savvy Start

The **Savvy Start** is a collaborative workshop at the beginning of the project. It brings together the people whose decisions shape the product: the sponsor or budget holder, subject experts, typical or recent learners, and the designers and developers. The group brainstorms, sketches and reviews rough prototypes on the spot, often throwing several away. The aim is to bring assumptions and disagreements into the open early, when changing direction costs a whiteboard sketch rather than a finished module.

## Prototypes and releases

- **Prototypes** in the design phase are deliberately rough and disposable: sketches, paper mock-ups, a few clickable screens. They exist to be reviewed and discarded.
- The **design proof** is the first build that shows the design working with real content on the real delivery technology. It tests whether the design can actually be produced.
- The **alpha** is the first complete version of the product, built for review. Reviewers expect to find problems in it.
- The **beta** is the corrected alpha, used to validate the product, ideally with real learners. Few problems should remain.
- The **gold** release is the final version, ready for use.

## Worked example: an in-app tutorial

:::example SAM at Tallyfern
Tallyfern, a fictional accounting app for small businesses, wants a tutorial that teaches new users to send their first invoice and record the payment. The product changes every few weeks, and nobody is sure where users get stuck.

- **Preparation.** The designer reads support tickets, then runs a one-day Savvy Start with the product manager, a support lead, two customers and a developer. The group sketches three approaches. The customers reject a video tour and ask to practise on a sample invoice.
- **Iterative design.** Three rounds of clickable prototypes are tried with customers. In round two, users confuse "draft" and "sent" invoices, so the tutorial gains a step on invoice status.
- **Iterative development.** The design proof runs inside the real app with live screens. Support staff review the alpha and find two steps that no longer match the interface. The corrected beta goes to a small group of new users, whose completion is checked before the gold release.

Every major decision was tested on something users could see before it was built in full.
:::

## Misconception: "SAM skips analysis and documentation"

Because SAM starts building quickly, people sometimes read it as design by trial and error. That misreads it. The preparation phase gathers background, and the Savvy Start is itself a form of analysis, done with prototypes rather than long reports. The iterative design phase also produces a project plan. What changes is the form of the evidence: stakeholders react to prototypes they can see, rather than to documents they have to imagine.

A second misreading is that iteration means endless rework. SAM plans a small, limited number of cycles and moves on when a version is good enough for its purpose.

## In practice

SAM suits projects where requirements are uncertain, where stakeholders find it hard to judge from documents, or where the format or technology is new. It depends on people: if decision makers cannot attend the Savvy Start or review prototypes within days, cycles stall and the model loses its advantage. For quality, SAM's great strength is that review is built into every cycle, which the next lesson compares with the review gates of a phased plan.`,
          keyTerms: [
            { term: "Successive Approximation Model (SAM)", definition: "Michael Allen's iterative model in which a product is designed and built through short cycles of prototyping and review." },
            { term: "Savvy Start", definition: "SAM's opening workshop, where decision makers, experts, learners and designers brainstorm and test rough prototypes together." },
            { term: "Design proof", definition: "The first build that shows the design working with real content on the real delivery technology." },
            { term: "Alpha, beta and gold", definition: "SAM's successive releases: the first complete version for review, the corrected version for validation, and the final release." },
          ],
          exercise: {
            type: "match",
            title: "Match the SAM terms",
            prompt: "Match each SAM term to its description.",
            pairs: [
              ["Preparation phase", "Quickly gathering background on the problem, learners, constraints and earlier attempts"],
              ["Savvy Start", "A workshop where decision makers, experts, learners and designers sketch and test rough ideas together"],
              ["Design proof", "The first build that shows the design working with real content on the real technology"],
              ["Alpha", "The first complete version, built for review and expected to contain problems"],
              ["Beta", "The corrected version, used to validate the product, ideally with real learners"],
              ["Gold", "The final release, ready for use"],
            ],
            explain:
              "SAM moves from quick background gathering and a Savvy Start, through rough prototypes, to a design proof and then alpha, beta and gold releases, each reviewed before the next.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "In a SAM project, reviewers of the alpha log twenty-two problems, from wrong terms to a confusing activity. The sponsor is alarmed and asks whether the project is failing.",
              prompt: "What is the best response?",
              options: [
                "Finding problems is the alpha's purpose; fix them and validate a beta.",
                "Agree that the project is failing, and restart the iterative design phase from the beginning with new prototypes.",
                "Skip the beta and fix the problems directly in the gold release to save time.",
                "Ask the reviewers to merge related problems so the alpha log is easier to read.",
              ],
              answer: 0,
              feedback: [
                "Correct: the alpha is built for review; the beta should show that the problems have been fixed.",
                "An alpha with problems is normal; restarting design would waste the work already validated.",
                "Skipping the beta removes the check that fixes worked and that few problems remain.",
                "Grouping can help reading, but the sponsor's worry is answered by explaining what an alpha is for, not by making the list look shorter.",
              ],
              explain: "In SAM, the alpha exists to surface problems, and the beta validates the corrected version before gold.",
            },
            {
              type: "single",
              prompt: "What is the main purpose of the Savvy Start in SAM?",
              options: [
                "To approve a detailed design document before any prototype is made",
                "To train subject experts in how to write content and storyboards for the developers",
                "To launch the finished product to a small pilot group of learners and collect their feedback",
                "To bring decision makers and learners together early to test ideas on rough prototypes",
              ],
              answer: 3,
              feedback: [
                "The Savvy Start works with sketches and prototypes rather than approving a long document.",
                "Experts take part as contributors; the workshop is not a training session.",
                "Piloting a finished product happens much later, with the beta.",
                "Correct: it surfaces assumptions and disagreements when changing direction is cheap.",
              ],
              explain: "The Savvy Start puts the key people in one room early to brainstorm and react to rough prototypes.",
            },
          ],
          takeaways: [
            "SAM, described by Michael Allen, replaces one long pass through each phase with short cycles of prototyping and review.",
            "Extended SAM has a preparation phase with a Savvy Start, an iterative design phase and an iterative development phase.",
            "Rough prototypes, the design proof, the alpha, the beta and the gold release each have a distinct purpose.",
            "SAM still analyses and plans; it tests decisions on prototypes people can see and limits the number of cycles.",
          ],
          resources: [
            { title: "Instructional design (Wikipedia)", url: "https://en.wikipedia.org/wiki/Instructional_design", note: "Overview of instructional design models, including SAM" },
          ],
        },
        {
          id: "review-gates-and-continuous-review",
          title: "Review gates, continuous review and choosing a model",
          objectives: [
            "Contrast phase-end review gates with continuous review in iterative cycles",
            "Write a definition of done that builds quality checks into agile-style iteration",
            "Select a development model and review approach from a project's constraints",
          ],
          body: `Every development model has to answer one question: when do we check quality? The answer shapes how much late problems cost and who is accountable for catching them.

## Review gates

In a gated process, work stops at planned points, commonly after analysis, after design, after a full draft and before launch. Someone with authority reviews the outputs and signs them off before the next phase starts. Gates give clear accountability and an audit trail, which regulators and contracts often require. Their risk is timing. A gate at the end of a long phase finds problems only after a lot of work rests on them, and under deadline pressure gate reviews can shrink into a signature.

## Continuous review

In iterative models such as SAM, review is built into every cycle. Each prototype or increment is small, so each review is quick and cheap, and problems are found close to where they were made. The risk here is drift. Without written criteria, each cycle can be judged against a slightly different idea of "good", and nobody is formally responsible for saying a product is ready.

## Agile-style iteration

Many learning teams borrow practices from agile software development: short, time-boxed cycles often called sprints; a prioritised backlog of work; a review with stakeholders at the end of each cycle; and a **definition of done**, a list of conditions every item must meet before it counts as finished. For quality, the definition of done is the key tool, because it turns review criteria into a routine check on every piece of work.

| Definition of done for a lesson | Done means |
|---|---|
| Alignment | Practice and checks are mapped to the lesson's outcome in the alignment matrix |
| Accuracy | A subject expert has checked the content against the named source, and the check is recorded |
| Accessibility | Keyboard, alt text, captions and colour contrast checks have passed |
| Language | Plain-language edit is done, and terms match the course glossary |
| Learners | At least one representative learner has tried it, or it is booked into the next test round |

## Choosing a model

| Project feature | Leans towards gated phases | Leans towards iterative cycles |
|---|---|---|
| Content | Stable and well understood | Changing or uncertain |
| Sign-off | A regulator or contract requires documented approvals | The sponsor can approve as work progresses |
| Stakeholders | Available only at fixed points | Available for short, frequent reviews |
| Novelty | Familiar format and technology | New format, audience or technology |
| Changes after release | Costly, for example printed or certified materials | Cheap, for example online content |

Many teams combine the two: a few formal gates where sign-off is required, with iterative cycles and a definition of done between them.

## Worked example: two projects at one airline

:::example Choosing approaches at Kestrel Air
Kestrel Air, a fictional airline, has two learning projects running at once.

The first is the cabin crew's annual safety refresher. Content comes from the airline's approved operations manual, every change needs formal sign-off from the head of training and the safety team, and the format is the same as last year. The team uses gated phases: an analysis gate confirming which manual changes affect the course, a design gate, a full-draft gate with the safety team and a launch gate. Between gates, each lesson is still checked against a definition of done.

The second is a new mobile app to help crew learn a redesigned onboard catering service. The service itself is still changing, crew have never used this kind of app, and the sponsor can review a working version every two weeks. The team runs SAM-style cycles: a Savvy Start, prototypes tested with crew, then alpha and beta releases. One formal gate before launch confirms that the safety-related content on food allergies has been signed off.
:::

## Misconception: "Quality assurance is the last phase"

Many project plans show a block labelled "QA" or "testing" just before launch. Saving review for the end guarantees that problems are found when they are most expensive to fix and most tempting to ignore. Whatever model you use, review belongs in every phase or cycle. The final check should confirm quality, not discover its absence.

## In practice

Choose the model for the project, not out of habit. Write the review points into the project plan with named reviewers and criteria, and agree before work starts what happens when a review finds a serious problem late.`,
          keyTerms: [
            { term: "Review gate", definition: "A planned point, usually at the end of a phase, where outputs must be reviewed and signed off before work continues." },
            { term: "Continuous review", definition: "Review built into every short cycle of work, so problems are found close to where they were made." },
            { term: "Definition of done", definition: "An agreed list of conditions, including quality checks, that every item must meet before it counts as finished." },
            { term: "Sprint", definition: "A short, fixed-length cycle of work in agile-style projects, ending with a review." },
          ],
          exercise: {
            type: "classify",
            title: "Gated phases or iterative cycles?",
            prompt: "Sort each project feature by the approach it leans towards.",
            categories: ["Leans towards gated phases", "Leans towards iterative cycles"],
            items: [
              { text: "A regulator requires documented sign-off of all content before use", category: "Leans towards gated phases" },
              { text: "Stakeholders can meet only at three fixed points in the year", category: "Leans towards gated phases" },
              { text: "A yearly refresher in a familiar format, with small content changes", category: "Leans towards gated phases" },
              { text: "Materials will be printed and posted, so changes after release are costly", category: "Leans towards gated phases" },
              { text: "The product being taught changes every few weeks", category: "Leans towards iterative cycles" },
              { text: "Nobody is sure which format will work for this audience", category: "Leans towards iterative cycles" },
              { text: "The sponsor can review a working version every fortnight", category: "Leans towards iterative cycles" },
              { text: "The delivery technology is new to both the team and the learners", category: "Leans towards iterative cycles" },
            ],
            explain:
              "Gated phases suit stable content, formal sign-off, limited stakeholder access and costly changes. Iterative cycles suit uncertainty, novelty and stakeholders who can review often. Many projects combine a few gates with iterative work between them.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A team using agile-style sprints finishes ten lessons in four sprints. At the final review, the accessibility adviser finds that none of the videos has captions and several activities fail keyboard checks.",
              prompt: "What change would best prevent this in the next project?",
              options: [
                "Add a longer, more thorough accessibility review at the very end of the project.",
                "Add accessibility checks to the definition of done, so every lesson is checked as it is built.",
                "Ask the accessibility adviser to attend every sprint planning meeting from now on.",
                "Write accessibility standards into the project brief and leave each developer to apply them.",
              ],
              answer: 1,
              feedback: [
                "A longer end review would still find the problems after ten lessons were built.",
                "Correct: the definition of done makes the check routine for every piece of work.",
                "Attendance at planning helps awareness, but it does not ensure each lesson is checked.",
                "Written standards help, but nobody confirms that each lesson meets them as it is built.",
              ],
              explain: "In iterative work, a definition of done turns quality criteria into a check on every item, rather than a late discovery.",
            },
            {
              type: "single",
              prompt: "What is the main risk of relying only on continuous review in short cycles?",
              options: [
                "Without written criteria, cycles drift towards different ideas of good, and nobody owns the final call",
                "Problems are found later than in a gated process with phase reviews, so they cost much more to fix",
                "Reviews take longer because each one has to cover a much larger amount of work",
                "Stakeholders see rough working versions too early in the project and lose interest in it before launch",
              ],
              answer: 0,
              feedback: [
                "Correct: continuous review needs shared criteria and clear accountability to avoid drift.",
                "Continuous review usually finds problems earlier, not later.",
                "Each review in short cycles covers a small amount of work.",
                "Seeing working versions early is a strength of iterative approaches.",
              ],
              explain: "Continuous review is cheap and early, but it needs written criteria, such as a definition of done, and a named decision maker.",
            },
          ],
          takeaways: [
            "Review gates give accountability and an audit trail but find problems only at the end of each phase.",
            "Continuous review in iterative cycles finds problems early but needs written criteria and clear ownership.",
            "A definition of done builds alignment, accuracy, accessibility and learner checks into every item of agile-style work.",
            "Choose the model from the project's constraints, and combine a few formal gates with iteration where both are needed.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "order",
            prompt: "A team runs an ADDIE project for a warehouse safety course. Put these activities in the order the phases normally carry them out.",
            items: [
              "Confirm with the sponsor that the accident pattern is a skills problem that learning can address",
              "Write the outcomes and an assessment plan, and storyboard the modules",
              "Build the modules and try a draft with a few warehouse operatives",
              "Brief shift managers and release the course to every site",
              "Compare accident reports after six months with the original pattern",
            ],
            explain: "The activities follow analysis, design, development, implementation and evaluation, even though a well-run project also evaluates formatively within each phase.",
          },
          {
            type: "scenario",
            scenario:
              "A software company wants onboarding for a new product feature that is still being designed. The product manager can review something every week, and nobody knows yet which format new users will prefer.",
            prompt: "Which approach fits best?",
            options: [
              "Strict gated phases, with a complete design document signed off before any build starts",
              "No formal process, letting the developer build whatever seems right and fix issues after launch",
              "SAM-style cycles that start with a Savvy Start and test prototypes with users each week",
              "A single review by an external expert just before launch, to save the product manager's time",
            ],
            answer: 2,
            feedback: [
              "With changing content and uncertain format, a frozen design would soon be out of date.",
              "Skipping review moves all the risk to learners after launch.",
              "Correct: uncertainty, change and an available reviewer all favour short prototype cycles.",
              "A single late review would find problems when they are most expensive to fix.",
            ],
            explain: "Iterative cycles suit changing content, uncertain formats and stakeholders who can review often.",
          },
          {
            type: "multi",
            prompt: "Which statements about Michael Allen's Successive Approximation Model are accurate? Select all that apply.",
            options: [
              "It skips the analysis phase so that development can start on the first day of the project",
              "The extended version has preparation, iterative design and iterative development phases",
              "Iteration continues until every stakeholder has no further suggestions to make about the design",
              "The alpha is a complete version built for review; the beta is the corrected version used for validation",
            ],
            answers: [1, 3],
            feedback: [
              "No: the preparation phase and the Savvy Start gather background and test assumptions.",
              "Yes: these are the three phases of extended SAM.",
              "No: SAM limits the number of cycles and moves on when a version is good enough.",
              "Yes: the alpha surfaces problems; the beta validates that they have been fixed.",
            ],
            explain: "SAM analyses through preparation and the Savvy Start, iterates a limited number of times, and moves through alpha, beta and gold releases.",
          },
          {
            type: "fill",
            prompt: "In SAM, the collaborative workshop at the start of the project, where decision makers, experts, learners and designers test rough prototypes together, is called the ____.",
            accept: ["savvy start", "the savvy start", "savvy-start"],
            explain: "The Savvy Start opens the project by surfacing assumptions and disagreements on rough prototypes, when changes are cheap.",
          },
          {
            type: "single",
            prompt: "What distinguishes a SAM design proof from an alpha?",
            options: [
              "The design proof tests the design with real content and technology; the alpha is the first complete version",
              "The design proof is a rough paper sketch for discussion; the alpha is the first build that uses any real content",
              "The design proof is reviewed by learners only; the alpha is reviewed by the sponsor only",
              "There is no real difference; they are two different names for the same release",
            ],
            answer: 0,
            feedback: [
              "Correct: the design proof checks producibility early; the alpha is a complete product built for review.",
              "Paper sketches are design-phase prototypes; the design proof already uses real content and technology.",
              "SAM does not restrict these releases to one kind of reviewer.",
              "They are separate events with different purposes.",
            ],
            explain: "The design proof shows the design can be produced with real content and technology; the alpha is the first complete version for review.",
          },
          {
            type: "scenario",
            scenario:
              "A charity's gated project has three gates: after analysis, after a full draft and before launch. At the full-draft gate, reviewers find that the practice activities do not match the outcomes, and most activities must be redesigned.",
            prompt: "Which change to the plan would most reduce this risk?",
            options: [
              "Move the full-draft gate closer to launch, so reviewers see a more finished product",
              "Add a design gate reviewing activities and assessments against outcomes first",
              "Remove the analysis gate to give the team more time for redesign",
              "Ask the sponsor to sign the full-draft gate without a detailed review, so that the launch deadline is protected",
            ],
            answer: 1,
            feedback: [
              "A later gate would find the same problem with even more work built on it.",
              "Correct: an alignment check at design stage finds the mismatch before anything is built.",
              "The analysis gate is not the cause; removing it adds risk elsewhere.",
              "Signing without review turns the gate into a rubber stamp and ships a misaligned course.",
            ],
            explain: "Review points should sit where the relevant decisions are made: alignment is decided in design, so it should be reviewed there.",
          },
        ],
      },
    },
    {
      id: "designing-review-rubrics",
      title: "Designing review rubrics",
      summary: "Build review rubrics with observable descriptors, choose between checklists and rubrics, weight criteria sensibly, calibrate reviewers and adapt a reusable course evaluation rubric.",
      lessons: [
        {
          id: "criteria-levels-descriptors",
          title: "Criteria, levels and observable descriptors",
          objectives: [
            "Identify the criteria, performance levels and descriptors in a review rubric",
            "Distinguish observable descriptors from vague ones",
            "Rewrite a vague rubric row so that two reviewers would reach the same rating",
          ],
          body: `A review rubric turns quality dimensions into judgements that different reviewers can make in the same way. If you have built rubrics for marking learner work, the structure will be familiar; analytic and holistic rubrics for learner work are taught in [Aligning Practice and Assessment](#/course/aligning-practice-and-assessment). Here the thing being judged is the learning product itself: a course, a module, a tutorial or a set of resources.

## The parts of a review rubric

- A **criterion** is one aspect of the product being judged, such as "practice matches the outcomes". Each criterion should test one thing. A criterion that bundles two ideas, such as "scenarios are realistic and well structured", forces reviewers to average two judgements in their heads.
- **Performance levels** form the scale, for example Not met, Partly met, Met and Exemplary.
- A **descriptor** is the text in each cell. It says what the product looks like for one criterion at one level.

## Observable descriptors

A descriptor is **observable** when two reviewers looking at the same product would agree whether it applies, without needing to share each other's taste. Vague descriptors lean on words such as good, appropriate, engaging, clear, sufficient and high quality. Observable descriptors name things you can point to, count or check.

| Vague descriptor | Observable rewrite |
|---|---|
| Content is appropriate for the audience | Examples and scenarios come from the learners' own roles; terms not in the glossary are defined on first use |
| Activities are engaging | Each activity asks learners to make a decision or produce something, and gives feedback on it |
| Good accessibility | Every image has alt text that serves its purpose, and every interaction works with a keyboard |
| Sufficient assessment | Every outcome is assessed at least once, at the level its verb states |

## Making levels distinct

Levels should differ by something reviewers can check, not by adverbs such as "mostly" or "somewhat". Three techniques help:

1. **Write the threshold first.** Describe "Met" precisely, then describe the other levels as specific departures from it.
2. **Vary by scope.** "Every outcome", "most outcomes", "few outcomes" becomes checkable when you say what counts: "one or two outcomes lack practice".
3. **Vary by evidence.** "Met" might require a check against a source; "Exemplary" might add a test with learners.

## Worked example: a homework feedback criterion

:::example Rewriting a rubric row at Ashcombe Vale School
The science department at Ashcombe Vale School, a fictional secondary school, reviews its online homework units every summer. Last year two teachers reviewed the same unit and rated "Feedback quality" as 4 and 2 out of 4. The row read:

| Level | Descriptor |
|---|---|
| 4 | Excellent feedback |
| 3 | Good feedback |
| 2 | Some feedback |
| 1 | Poor feedback |

Each teacher had a different picture of "good". The head of department rewrote the row:

| Level | Descriptor |
|---|---|
| 4 Exemplary | Every question explains why each option is right or wrong, and links wrong answers to the relevant page |
| 3 Met | Every question explains why the correct answer is correct |
| 2 Partly met | Some questions explain the answer; others say only "correct" or "incorrect" |
| 1 Not met | Questions say only "correct" or "incorrect", or give no feedback |

Now a reviewer can open any unit, read its questions and decide the level from evidence. Both teachers re-rated the unit at 2.
:::

## Misconception: "More levels make a rubric more precise"

Adding levels feels like adding precision, but every extra level needs a boundary reviewers can detect. A seven-point scale with fuzzy boundaries produces more disagreement, not more information. Use the fewest levels whose differences you can describe in observable terms. Three or four levels are often enough to drive decisions, and some teams choose an even number so that reviewers cannot default to a neutral middle.

## In practice

Experienced review leads draft descriptors from real products, not from imagination. They pull a strong, an average and a weak example, describe what actually separates them, and turn those differences into descriptors. They then test the draft by asking two people to rate the same product independently. Where ratings differ, the descriptor usually needs work before the reviewers do. The third lesson of this module turns that test into a calibration routine.`,
          keyTerms: [
            { term: "Criterion", definition: "One aspect of a learning product judged by a rubric, such as alignment of practice with outcomes." },
            { term: "Performance level", definition: "One point on a rubric's scale, such as Met or Partly met." },
            { term: "Descriptor", definition: "The text in a rubric cell describing what the product looks like for one criterion at one level." },
            { term: "Observable descriptor", definition: "A descriptor that names evidence reviewers can point to, count or check, so different reviewers reach the same judgement." },
          ],
          exercise: {
            type: "classify",
            title: "Observable or vague?",
            prompt: "Sort each rubric descriptor by whether two reviewers could apply it consistently from evidence.",
            categories: ["Observable", "Vague"],
            items: [
              { text: "Every video has captions that match the narration", category: "Observable" },
              { text: "Each outcome is assessed at least once at the level its verb states", category: "Observable" },
              { text: "Terms not in the glossary are defined the first time they appear", category: "Observable" },
              { text: "All activities can be completed using only a keyboard", category: "Observable" },
              { text: "Every policy quoted names its source and version", category: "Observable" },
              { text: "The course looks professional", category: "Vague" },
              { text: "Scenarios are realistic and engaging", category: "Vague" },
              { text: "Content is pitched at an appropriate level", category: "Vague" },
              { text: "Feedback is helpful", category: "Vague" },
            ],
            explain:
              "Observable descriptors name evidence you can point to, count or check. Vague descriptors depend on words like professional, engaging, appropriate and helpful, which each reviewer interprets differently.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "Two reviewers rate a module on the criterion \"Learner support is adequate\". One gives Met, the other Not met. Each is sure they are right.",
              prompt: "What is the most useful next step?",
              options: [
                "Average the two ratings and record Partly met as the agreed result for the module.",
                "Ask a third reviewer to look at the module and break the tie with a deciding vote.",
                "Ask the more senior of the two reviewers to make the final decision on the rating.",
                "Agree what evidence shows adequate support; rewrite the descriptor.",
              ],
              answer: 3,
              feedback: [
                "Averaging hides the disagreement; the next review will split again.",
                "A third opinion settles this case but leaves the vague wording in place.",
                "Seniority settles the argument, not the problem with the descriptor.",
                "Correct: the disagreement comes from the vague word \"adequate\", so the fix is an observable descriptor.",
              ],
              explain: "When reviewers disagree on a vague descriptor, fix the descriptor by naming the evidence that counts.",
            },
            {
              type: "single",
              prompt: "Which descriptor could two reviewers apply most consistently?",
              options: [
                "Navigation throughout the course is intuitive and easy for all learners to use",
                "Every lesson can be reached from the course menu, and menu labels match lesson titles",
                "The course has a clean, modern and professional appearance on every screen",
                "Learners will find moving around the course a pleasant experience overall",
              ],
              answer: 1,
              feedback: [
                "\"Intuitive\" and \"easy\" depend on each reviewer's judgement.",
                "Correct: a reviewer can check every lesson and every label against evidence.",
                "\"Clean\", \"modern\" and \"professional\" are matters of taste.",
                "This predicts feelings rather than describing anything a reviewer can check.",
              ],
              explain: "Observable descriptors name things reviewers can check directly in the product.",
            },
          ],
          takeaways: [
            "A review rubric has criteria, performance levels and descriptors, and each criterion should judge one thing.",
            "Observable descriptors name evidence reviewers can point to, count or check; vague ones depend on taste.",
            "Make levels differ by scope or evidence, not by adverbs, and write the threshold level first.",
            "Use the fewest levels whose boundaries you can describe; more levels do not add precision.",
          ],
          resources: [
            { title: "Rubric (academic) (Wikipedia)", url: "https://en.wikipedia.org/wiki/Rubric_(academic)", note: "The parts of a rubric and common types" },
          ],
        },
        {
          id: "checklists-rubrics-weighting",
          title: "Checklists, rubrics and weighting",
          objectives: [
            "Choose between a checklist item and a rubric row for a given review criterion",
            "Calculate a weighted rubric score and explain what the weights express",
            "Use critical criteria to stop high scores elsewhere hiding a serious failure",
          ],
          body: `Not every review question needs a four-level scale. Some things are either there or not. Others vary by degree, and the degree matters. Choosing the right tool for each question keeps reviews fast and the results meaningful.

## Checklist or rubric?

A **checklist** records whether something is present: yes or no. A **rubric** records how well something is done, across levels.

| Use a checklist item when… | Use a rubric row when… |
|---|---|
| Quality is binary: there is a named owner or there is not | Quality varies by degree, and the degree affects decisions |
| The check is mechanical and quick | The judgement needs expertise and evidence |
| Examples: every video is captioned; a review date is recorded; links work | Examples: how well practice matches outcomes; how well feedback teaches |

Many review tools combine both: a short checklist for presence checks, followed by rubric rows for matters of degree. Turning everything into a rubric wastes reviewers' time on questions with only two possible answers. Turning everything into a checklist hides real differences: "feedback present: yes" cannot tell a helpful explanation from the single word "Incorrect".

## Weighting

When criteria are not equally important, **weights** express that judgement. A simple and readable method is the weighted mean: multiply each rating by its weight, add the results, and divide by the total of the weights. The answer stays on the rating scale, so a 3.0 still means "Met" on a four-level scale.

Weights are a statement of priorities. Agree them with the sponsor before reviewing starts, write down the reason for each, and keep them simple, for example 1 to 3.

## Worked example: scoring a food hygiene module

:::example Weighted scoring at Fenmoor Council
Fenmoor Council, a fictional local authority, reviews a food hygiene e-learning module for new market traders. It uses five rubric criteria rated from 1 to 4, with weights agreed in advance.

| Criterion | Weight | Rating | Rating × weight |
|---|---|---|---|
| Accuracy of hygiene procedures | 3 | 4 | 12 |
| Alignment of practice and assessment | 3 | 3 | 9 |
| Accessibility | 2 | 2 | 4 |
| Usability on a phone | 1 | 3 | 3 |
| Maintainability | 1 | 2 | 2 |
| Total | 10 | | 30 |

The weighted score is 30 ÷ 10 = 3.0 out of 4.

The council's rubric has a sixth criterion, "Video captions are accurate", with weight 2. This module has no video, so the reviewer marks the criterion not applicable and leaves its weight out of the total. Scoring it 1 would punish the module for something it does not contain; scoring it 4 would reward it for nothing.
:::

## Critical criteria

Weighted means have a weakness called **compensation**: a high rating on one criterion can make up for a failure on another. If accessibility had been rated 1 above, the module would still score 2.8, which sounds respectable while some traders cannot use the module at all.

For criteria where failure is unacceptable, such as safety-critical accuracy or legal accessibility duties, declare them **critical**. The product cannot pass while a critical criterion is below Met, whatever its total. Keep the list of critical criteria short, or every review becomes a fail.

## Misconception: "A single total score tells you the quality"

A total hides the profile. Two modules that both score 3.0 can have completely different problems, needing different people to fix them. Report each criterion's rating alongside any total, list critical failures first, and use totals mainly to compare versions of the same product over time.

## In practice

Review leads agree weights before anyone rates anything, so that weights are never adjusted afterwards to reach a preferred result. They revisit the weights when the product's purpose changes, for example when an internal course is opened to the public. The arithmetic itself is simple enough for a spreadsheet or a few lines of code, which is what the optional exercise below asks you to write.`,
          keyTerms: [
            { term: "Checklist item", definition: "A yes-or-no check that something is present, such as captions or a review date." },
            { term: "Weighted mean", definition: "The sum of each rating multiplied by its weight, divided by the sum of the weights." },
            { term: "Compensation", definition: "When a high rating on one criterion offsets a failure on another in a total score." },
            { term: "Critical criterion", definition: "A criterion that must be met for the product to pass, whatever its total score." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Optional: calculate a weighted rubric score",
            prompt: `**Optional, for learners who write some JavaScript.** If you don't code, read the hints and the solution to see how the calculation works, or skip this exercise. Nothing later depends on it.

Write a function \`weightedScore(ratings, weights)\` that returns the weighted mean of a set of rubric ratings.

- \`ratings\` is an array of numbers from 1 to 4, or \`null\` for a criterion marked not applicable.
- \`weights\` is an array of positive numbers, the same length as \`ratings\`.
- Leave out any criterion whose rating is \`null\`, including its weight.
- Round the result to one decimal place.
- If every criterion is \`null\`, return \`null\`.

The Fenmoor Council example from the lesson is \`weightedScore([4, 3, 2, 3, 2], [3, 3, 2, 1, 1])\`, which should return \`3\`.`,
            starter: `function weightedScore(ratings, weights) {
  // 1. Start two running totals at 0: one for rating × weight, one for the weights.
  // 2. Loop through the ratings by index.
  // 3. Skip any rating that is null.
  // 4. Otherwise add rating × weight to the first total and the weight to the second.
  // 5. If the weight total is 0, return null.
  // 6. Divide, then round to one decimal place.
}`,
            solution: `function weightedScore(ratings, weights) {
  let total = 0;
  let weightSum = 0;
  for (let i = 0; i < ratings.length; i++) {
    if (ratings[i] === null) continue;
    total += ratings[i] * weights[i];
    weightSum += weights[i];
  }
  if (weightSum === 0) return null;
  return Math.round((total / weightSum) * 10) / 10;
}`,
            tests: [
              { name: "scores the Fenmoor example", check: "weightedScore([4, 3, 2, 3, 2], [3, 3, 2, 1, 1]) === 3" },
              { name: "equal weights give a plain average", check: "weightedScore([2, 4], [1, 1]) === 3" },
              { name: "leaves out criteria marked null", check: "weightedScore([4, 3, 2, 3, 2, null], [3, 3, 2, 1, 1, 2]) === 3" },
              { name: "rounds to one decimal place", check: "weightedScore([3, 2, 2], [1, 1, 1]) === 2.3" },
              { name: "uses the weights, not just the ratings", check: "weightedScore([4, 1, 1], [2, 1, 1]) === 2.5" },
              { name: "returns null when nothing is applicable", check: "weightedScore([null, null], [1, 2]) === null" },
            ],
            hints: [
              "Start with let total = 0; and let weightSum = 0; then loop with for (let i = 0; i < ratings.length; i++).",
              "Inside the loop, if (ratings[i] === null) continue; skips not-applicable criteria, so their weights never reach weightSum.",
              "Add ratings[i] * weights[i] to total and weights[i] to weightSum.",
              "After the loop, return null if weightSum is 0. Otherwise Math.round((total / weightSum) * 10) / 10 rounds to one decimal place.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A module scores 3.4 out of 4 overall. Accessibility is a critical criterion in the rubric, and the module is rated 1 on it because its quizzes cannot be completed with a keyboard. The sponsor wants to pass it because the total is high.",
              prompt: "What should the review lead say?",
              options: [
                "Pass it, because the weighted total is well above the pass threshold that the team agreed at the start.",
                "Pass it with a note asking the team to fix accessibility in next year's update.",
                "A critical criterion is below Met, so it cannot pass; fix and re-review.",
                "Remove accessibility from the rubric for this one module so that it is able to pass.",
              ],
              answer: 2,
              feedback: [
                "This is the compensation problem that critical criteria exist to prevent.",
                "Deferring the fix leaves some learners unable to complete the module for a year.",
                "Correct: a critical failure blocks a pass whatever the total, and only that criterion needs re-review.",
                "Changing the rubric to reach a preferred result undermines every future review.",
              ],
              explain: "Critical criteria stop a high total hiding an unacceptable failure.",
            },
            {
              type: "single",
              prompt: "Which review question is best handled as a checklist item rather than a rubric row?",
              options: [
                "How well the practice activities prepare learners for the assessment",
                "How realistic the workplace scenarios feel to experienced staff",
                "How well the feedback explains why each answer is right or wrong",
                "Whether the course records a named owner and a next review date",
              ],
              answer: 3,
              feedback: [
                "This varies by degree and needs expert judgement, so it suits a rubric row.",
                "Realism varies by degree, so it suits a rubric row with observable descriptors.",
                "Feedback quality varies by degree, so a yes-or-no check would hide differences.",
                "Correct: either the owner and date are recorded or they are not.",
              ],
              explain: "Checklists suit binary, mechanical checks; rubrics suit qualities that vary by degree.",
            },
          ],
          takeaways: [
            "Use checklist items for binary presence checks and rubric rows for qualities that vary by degree.",
            "A weighted mean keeps the score on the rating scale; agree weights and their reasons before reviewing.",
            "Mark not-applicable criteria as such and leave their weights out, rather than scoring them high or low.",
            "Critical criteria block a pass whatever the total, which prevents compensation hiding serious failures.",
          ],
        },
        {
          id: "calibrating-reviewers",
          title: "Calibrating reviewers",
          objectives: [
            "Plan a calibration session that brings reviewers' ratings into agreement",
            "Calculate exact and adjacent agreement between two reviewers",
            "Diagnose whether a disagreement comes from the rubric's wording or from reviewers' expertise",
          ],
          body: `A rubric only works if the people using it apply it in the same way. **Reviewer calibration** is the routine that gets them there: reviewers rate shared samples, compare results and settle differences before live reviews begin. Calibrating markers of learner work is introduced in [Aligning Practice and Assessment](#/course/aligning-practice-and-assessment). Course review raises some extra challenges: the products are large, there are fewer of them, and reviewers often come from different professions.

## Why reviewers disagree

- **Wording.** A descriptor can be read in more than one way.
- **Expertise.** A subject expert notices content problems that a designer misses, and the reverse.
- **Anchors.** One reviewer compares the product with the best course they have seen, another with last week's.
- **Fatigue and order.** The tenth module of the day gets less attention than the first.

Calibration cannot remove all of these, but it shows which ones are at work, and most can be fixed.

## A calibration session

1. Choose two or three sample products or sections, ideally including a clearly weak and a clearly strong one.
2. Each reviewer rates the samples independently, writing one line of evidence for every rating.
3. Compare ratings criterion by criterion and list the disagreements.
4. Discuss each disagreement by looking at the evidence together, not by defending scores.
5. Revise descriptors where the wording caused the split, and record agreed interpretations as decision notes.
6. Rate a fresh sample to check that agreement has improved.

Keep the rated samples. They become **anchor examples** that show future reviewers what each level looks like.

## Measuring consistency in practice

You do not need statistics software to see whether calibration is working. Two simple measures are enough for most review teams:

- **Exact agreement**: the proportion of criteria on which two reviewers gave the same rating.
- **Adjacent agreement**: the proportion on which they were the same or one level apart.

Suppose two reviewers rate ten criteria. They agree exactly on seven, are one level apart on two, and are two levels apart on one. Exact agreement is 7 out of 10, or 70 per cent; adjacent agreement is 9 out of 10, or 90 per cent. A gap of two or more levels usually means the descriptor is unclear or the reviewers saw different evidence, so look at those first.

Simple agreement has a weakness: some agreement happens by chance. Cohen's kappa (Cohen, 1960) corrects for it. Suppose two reviewers rate 20 criteria as Met or Not met. Both say Met on 12 and Not met on 3, and they split on 5. Observed agreement is 15 out of 20, or 0.75. Reviewer A says Met on 15 of 20 (0.75) and reviewer B on 14 (0.70), so the agreement expected by chance is 0.75 × 0.70 + 0.25 × 0.30 = 0.60. Kappa is (0.75 − 0.60) ÷ (1 − 0.60) = 0.375: 75 per cent agreement, but only modest agreement beyond chance. Adjacent agreement on a four-level scale is even more lenient, because many ratings land one level apart by chance. On ordered scales, statisticians use weighted kappa; with more than two reviewers, Krippendorff's alpha. For day-to-day calibration, simple agreement plus a discussion of every large gap is usually enough to act on, as long as you remember that it flatters the reviewers.

## Worked example: three reviewers, one criterion

:::example Calibration at Pennant Rail
Pennant Rail, a fictional train operator, asks three people to review twelve customer service modules: a learning designer, a customer service manager and an accessibility adviser. They calibrate on one module first.

The biggest disagreement is on "Scenarios are realistic and well structured". The manager rates it 1, because the refund scenario uses a process withdrawn last year. The designer rates it 3, because every scenario has a clear decision and consequences. Both are right about what they saw.

The problem is the criterion: it bundles two ideas. The team splits it into "Scenarios reflect current procedures", an accuracy criterion, and "Scenarios ask learners to make a decision with consequences", an engagement criterion. On a second module, all three reviewers agree within one level on every criterion.
:::

## Misconception: "Experienced reviewers do not need calibrating"

Experience makes reviewers faster and more perceptive, but it also gives each of them a private standard built from the products they have seen. Two experts can disagree more confidently than two novices. Calibration is not a test of competence; it is how a team agrees what its own words mean.

## In practice

Run calibration before every large review and whenever a rubric changes or a new reviewer joins. Keep it short: one sample and an hour is often enough to expose the worst wording. Record decision notes with the rubric, so that the agreed meaning survives when people move on.`,
          keyTerms: [
            { term: "Reviewer calibration", definition: "Rating shared samples, comparing results and resolving differences so reviewers apply a rubric the same way." },
            { term: "Exact agreement", definition: "The proportion of criteria on which two reviewers gave the same rating." },
            { term: "Adjacent agreement", definition: "The proportion of criteria on which two reviewers' ratings were the same or one level apart." },
            { term: "Anchor example", definition: "A rated sample kept to show reviewers what each level of a criterion looks like." },
          ],
          exercise: {
            type: "order",
            title: "Run a calibration session",
            prompt: "Put the steps of a reviewer calibration session in order.",
            items: [
              "Choose two or three samples, including a clearly weak and a clearly strong one",
              "Each reviewer rates the samples independently, noting evidence for each rating",
              "Compare ratings criterion by criterion and list the disagreements",
              "Discuss each disagreement by examining the evidence together",
              "Revise unclear descriptors and record decision notes",
              "Rate a fresh sample to check that agreement has improved",
            ],
            explain:
              "Independent rating comes before comparison, so that reviewers do not influence each other. Discussion focuses on evidence, wording is fixed where it caused disagreement, and a fresh sample shows whether the changes worked.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "In a calibration session, two reviewers agree exactly on only half the criteria. Most of the large gaps are on two criteria that use the words \"engaging\" and \"appropriate\".",
              prompt: "What should the team do first?",
              options: [
                "Replace one of the two reviewers with someone who has more review experience.",
                "Examine the evidence for those two criteria and rewrite their descriptors in observable terms.",
                "Drop the two criteria from the rubric, because different reviewers cannot rate them consistently.",
                "Average the two reviewers' ratings on every criterion in all future reviews.",
              ],
              answer: 1,
              feedback: [
                "The pattern points to wording, not to the reviewers.",
                "Correct: the gaps cluster on vague words, so the descriptors are the first thing to fix.",
                "Engagement and appropriateness may matter; the fix is better descriptors, not deletion.",
                "Averaging hides disagreement instead of resolving it.",
              ],
              explain: "When disagreements cluster on vague descriptors, rewrite the descriptors before blaming the reviewers.",
            },
            {
              type: "single",
              prompt: "Two reviewers rate eight criteria. They give the same rating on six, are one level apart on one and three levels apart on one. What is their exact agreement?",
              options: [
                "75 per cent",
                "87.5 per cent",
                "62.5 per cent",
                "100 per cent",
              ],
              answer: 0,
              feedback: [
                "Correct: six of eight criteria have identical ratings, which is 75 per cent.",
                "That is adjacent agreement: seven of eight are the same or one level apart.",
                "Exact agreement counts identical ratings, and there are six of them, not five.",
                "Two criteria have different ratings, so agreement cannot be complete.",
              ],
              explain: "Exact agreement counts only identical ratings: 6 out of 8 is 75 per cent. Adjacent agreement would be 7 out of 8.",
            },
            {
              type: "fill",
              prompt: "Two reviewers rate 10 criteria as Met or Not met. Both say Met on 4 and Not met on 4; on the other 2 they split, one each way. Each reviewer says Met on 5 of the 10. What is Cohen's kappa, to one decimal place?",
              accept: ["0.6", ".6", "0.60"],
              explain: "Observed agreement is 8 out of 10, or 0.8. Chance agreement is 0.5 × 0.5 + 0.5 × 0.5 = 0.5. Kappa is (0.8 − 0.5) ÷ (1 − 0.5) = 0.6.",
            },
          ],
          takeaways: [
            "Calibration gets reviewers to apply a rubric the same way by rating shared samples and settling differences before live reviews.",
            "Reviewers rate independently first, then discuss evidence, fix unclear wording and check again on a fresh sample.",
            "Exact and adjacent agreement are simple, practical measures; large gaps usually point to unclear descriptors.",
            "Keep rated samples as anchor examples and record decision notes with the rubric.",
          ],
        },
        {
          id: "course-evaluation-rubric-template",
          title: "A reusable course evaluation rubric",
          objectives: [
            "Adapt a reusable course evaluation rubric to a specific product and purpose",
            "Combine checklist items, weighted rubric rows and critical criteria in one review tool",
            "Justify weights and critical criteria in writing for a sponsor",
          ],
          body: `This lesson brings the module together in a template you can reuse. It has a short checklist for presence checks and a rubric covering all seven quality dimensions. It is a starting point: every real review adapts it to the product's purpose and risks.

## Part A: presence checklist

| Check | Yes or no | Notes |
|---|---|---|
| A named owner and next review date are recorded | | |
| Source files are stored where the team can edit them | | |
| Every policy, regulation or standard quoted names its source and version | | |
| All videos have captions and all audio has a transcript | | |
| The product has been opened on the devices learners will actually use | | |

## Part B: rubric

Rate each criterion from 1 to 4. Mark a criterion N/A, with a reason, if it does not apply. Criteria marked critical must reach 3 for the product to pass.

| Criterion | Dimension | Weight | 1 Not met | 2 Partly met | 3 Met | 4 Exemplary |
|---|---|---|---|---|---|---|
| Practice and assessment match each outcome | Alignment | 3, critical | Several outcomes lack practice or assessment | One outcome lacks practice or assessment, or some are below their verb's level or under different conditions | Every outcome practised and assessed at its verb's level and conditions | As Met, and support fades towards independent practice |
| Content is correct and current | Accuracy | 3, critical | Errors that would lead to wrong actions | Minor errors or unsourced claims | Checked against named, current sources | As Met, with a scheduled re-check |
| No barriers for disabled learners | Accessibility | 2, critical | A task cannot be completed with a keyboard or assistive technology | Barriers with workarounds | Passes the agreed WCAG checks | As Met, and tested with assistive technology users |
| Learners can find their way and finish tasks | Usability | 2 | Test learners cannot finish key tasks | Learners finish with hesitation or errors | Learners finish key tasks unaided | As Met, on every target device |
| Learners make decisions and get feedback | Engagement | 1 | Mostly reading and clicking "Next" | Some activities need decisions | Each lesson includes decisions with feedback | Decisions mirror real work, with consequences |
| Plan exists to evidence results | Effectiveness | 2 | No plan to gather evidence | Satisfaction data only | Evidence of learning planned | Evidence of learning and on-the-job change planned |
| Product can be kept up to date | Maintainability | 1 | Only one person can edit it | Editable, but changes are slow | Modular, editable, with an owner | As Met, with a change log |

## How to adapt it

1. **Start from the purpose statement.** Delete rows that do not apply and add rows for the product's particular risks.
2. **Make descriptors specific.** Replace general phrases with the product's real evidence, such as "on a phone in a ten-minute break".
3. **Set weights and critical criteria with the sponsor**, and write one sentence explaining each.
4. **Calibrate** on one sample before live use.
5. **Version the rubric**, so that results from different reviews can be compared fairly.

## Worked example: adapting the template

:::example A driver induction at Ridgeway Buses
Ridgeway Buses, a fictional bus company, adapts the template to review a new driver induction.

| Change | Reason |
|---|---|
| Added a critical row: "Practice uses the real ticket machine screens" | Wrong ticketing steps cause most complaints in a driver's first month |
| Reworded usability: "Drivers finish each unit on a depot tablet in one break" | Drivers study only in breaks at the depot |
| Raised effectiveness weight to 3 | The sponsor funds the course to reduce early complaints and needs evidence |
| Marked the engagement row N/A for the policy reading list | The reading list is a reference, not a learning activity |
:::

## Misconception: "A template can be used as it is"

A template saves time, but used unchanged it judges every product against someone else's purpose. A microlearning unit would fail a criterion written for a twelve-week course, and a safety course would be under-protected by default weights. Adapting the template is part of the review, not a delay before it.

## In practice

Teams keep a master template and a short record of each adaptation. Over time, the record shows which rows are always changed, which is a sign the master needs updating.`,
          keyTerms: [
            { term: "Course evaluation rubric", definition: "A review tool combining presence checks and weighted rubric rows across the quality dimensions." },
            { term: "Rubric version", definition: "A dated, numbered edition of a rubric, kept so that results from different reviews can be compared fairly." },
            { term: "Not applicable (N/A)", definition: "A rating for a criterion that does not apply to the product, recorded with a reason and left out of the total." },
          ],
          exercise: {
            type: "reflect",
            title: "Adapt the template",
            prompt:
              "Choose a course, module or learning resource you know well. Using the template in this lesson, write down: (1) its purpose in two or three sentences; (2) one row you would delete or mark N/A and why; (3) one row you would add for this product's particular risk, with descriptors for levels 1 and 3; (4) which criteria you would make critical and why; and (5) one descriptor you would reword with product-specific evidence.",
            guidance: `A strong answer:

- States a purpose that names the learners, what they must be able to do and the conditions they learn in.
- Deletes or marks N/A only rows that genuinely do not apply, with a reason linked to the purpose.
- Adds a row for a real risk of this product, with level 1 and level 3 descriptors that are observable: a reviewer could point to the evidence.
- Keeps the critical list short and justifies each critical criterion by the harm a failure would cause, such as safety, legal duties or exclusion of learners.
- Rewrites a general descriptor with concrete evidence from the product's context, such as the device, the time available or the real system learners use.
- Avoids weights or critical criteria chosen to make a particular product pass.`,
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A sponsor asks you to remove the critical flag from accessibility in the team's rubric, because a high-profile module is due next week and has failed that criterion.",
              prompt: "What is the best response?",
              options: [
                "Agree, and record the failed criterion in the report as an accepted risk.",
                "Agree, but only for this module, and restore the flag afterwards.",
                "Lower the accessibility weight to 1 so the module passes but accessibility stays on the rubric.",
                "Keep the flag, explain its purpose, and agree a dated fix plan.",
              ],
              answer: 3,
              feedback: [
                "Recording it does not help: changing criteria to fit a result makes every future review less trustworthy.",
                "An exception for one high-profile module still excludes its learners and sets a precedent.",
                "Changing weights to reach a preferred result is the same problem in a different form.",
                "Correct: critical criteria exist for exactly this situation, and a clear fix plan addresses the deadline honestly.",
              ],
              explain: "Weights and critical criteria are set before reviewing and changed only when the purpose changes, never to reach a preferred result.",
            },
            {
              type: "single",
              prompt: "You are adapting the template to review a five-minute microlearning unit on how to report a near miss. Which change is most justified?",
              options: [
                "Keep every row and weight exactly as they are, so results are comparable with long courses",
                "Make every criterion critical, because near misses relate to safety",
                "Reword descriptors around the unit's real use, such as completing it on a phone within five minutes",
                "Drop the accessibility rows, because the unit has no video or audio",
              ],
              answer: 2,
              feedback: [
                "Unchanged rows judge the unit against a long course's purpose.",
                "If everything is critical, nothing is prioritised and almost every review fails.",
                "Correct: descriptors should name the evidence that matters for this product's purpose and conditions.",
                "Accessibility covers far more than media, such as keyboard use, contrast and reading order on a phone.",
              ],
              explain: "Adapting a template means tying its descriptors, weights and critical criteria to the product's actual purpose.",
            },
          ],
          takeaways: [
            "A reusable course evaluation rubric combines a presence checklist with weighted rubric rows across all seven dimensions.",
            "Adapt the template to each product's purpose: delete, add and reword rows, and justify weights and critical criteria in writing.",
            "Keep critical criteria few, and never change weights or flags to reach a preferred result.",
            "Version the rubric and record adaptations, so results stay comparable and the master template improves.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "A review rubric row for \"Use of media\" needs a descriptor for the Met level. Which is best?",
            options: [
              "Media is used well throughout and clearly adds to the overall learning experience",
              "The course makes appropriate and engaging use of video, images and animation",
              "All media is high quality and consistent with the organisation's visual brand",
              "Each image or video shows what text alone cannot; none is decoration",
            ],
            answer: 3,
            feedback: [
              "\"Used well\" depends on each reviewer's judgement.",
              "\"Appropriate\" and \"engaging\" are interpreted differently by different reviewers.",
              "\"High quality\" is vague, and brand consistency is a different criterion.",
              "Correct: a reviewer can check each item of media against this description.",
            ],
            explain: "An observable descriptor names evidence that a reviewer can check directly in the product.",
          },
          {
            type: "multi",
            prompt: "Which review questions are better handled as checklist items than as rubric rows? Select all that apply.",
            options: [
              "How well scenarios reflect learners' real decisions",
              "Every video has captions",
              "A next review date is recorded",
              "How clear the feedback is",
            ],
            answers: [1, 2],
            feedback: [
              "No: realism varies by degree and needs expert judgement.",
              "Yes: captions are either present on every video or not. Their accuracy could be a rubric row.",
              "Yes: the date is recorded or it is not.",
              "No: how clear feedback is varies by degree, so it belongs in a rubric row.",
            ],
            explain: "Checklist items suit binary, mechanical checks. Qualities that vary by degree need rubric rows with levels.",
          },
          {
            type: "scenario",
            scenario:
              "A rubric has three criteria rated from 1 to 4. Accuracy has weight 2 and is rated 4. Usability has weight 1 and is rated 2. Engagement has weight 1 and is rated 3.",
            prompt: "What is the weighted mean score?",
            options: [
              "3.0",
              "3.25",
              "3.5",
              "2.75",
            ],
            answer: 1,
            feedback: [
              "3.0 is the plain average of the three ratings, ignoring the weights.",
              "Correct: (4 × 2 + 2 × 1 + 3 × 1) ÷ (2 + 1 + 1) = 13 ÷ 4 = 3.25.",
              "This overweights accuracy; check the sum of the weights.",
              "This underweights accuracy; multiply each rating by its weight first.",
            ],
            explain: "Multiply each rating by its weight, add the results and divide by the sum of the weights: 13 ÷ 4 = 3.25.",
          },
          {
            type: "fill",
            prompt: "Two reviewers give the same rating on 9 of 12 criteria. Their exact agreement is ____ per cent.",
            accept: ["75", "75%", "75 per cent", "seventy-five", "seventy five"],
            explain: "Exact agreement counts identical ratings: 9 ÷ 12 = 0.75, or 75 per cent.",
          },
          {
            type: "scenario",
            scenario:
              "A health and safety module scores 3.3 out of 4 on a weighted rubric. Its rating on \"Procedures match current regulations\", a critical criterion, is 2, because one procedure is out of date.",
            prompt: "What is the correct outcome of the review?",
            options: [
              "The module does not pass until the procedure is corrected and that criterion is re-reviewed.",
              "The module passes, because its weighted total is well above the agreed pass mark.",
              "The module passes, and the out-of-date procedure is logged as a priority fix for next year's update.",
              "The module does not pass until the author confirms in writing that the procedure is corrected.",
            ],
            answer: 0,
            feedback: [
              "Correct: a critical criterion below Met blocks a pass, and only that criterion needs re-review once fixed.",
              "This is compensation: the total hides a safety-related failure.",
              "Learners would follow an out-of-date procedure for a year.",
              "The author's word is not verification; a reviewer must check the fix and rate the criterion again.",
            ],
            explain: "Critical criteria block a pass whatever the total, preventing compensation from hiding serious failures.",
          },
          {
            type: "short",
            prompt: "Rewrite this vague rubric descriptor for the Met level so that two reviewers could apply it consistently: \"Instructions are clear.\" Then say in one sentence what evidence a reviewer would check.",
            modelAnswer:
              "\"Every activity states what to do, how to submit or finish it, and what a complete answer includes, before the learner starts.\" A reviewer would open each activity and check that all three elements appear before the first input.",
            keyPoints: [
              "The rewrite names specific, checkable elements instead of the word \"clear\"",
              "It applies to every activity or states a clear scope",
              "The evidence sentence describes something a reviewer can look for in the product",
            ],
          },
        ],
      },
    },
    {
      id: "alignment-and-accuracy-reviews",
      title: "Alignment and accuracy reviews",
      summary: "Audit outcome, activity and assessment alignment, run subject expert accuracy reviews with source and currency checks, and check terminology with a combined review checklist.",
      lessons: [
        {
          id: "auditing-alignment",
          title: "Auditing alignment",
          objectives: [
            "Trace each outcome forward to practice and assessment, and each activity and item back to an outcome",
            "Detect mismatches in verb, level and conditions between outcomes, practice and assessment",
            "Record alignment findings in an audit table that authors can act on",
          ],
          body: `Constructive alignment, John Biggs's principle that outcomes, teaching and learning activities and assessment should all target the same performance, is taught in depth in [Aligning Practice and Assessment](#/course/aligning-practice-and-assessment). There, designers build an assessment alignment matrix while they design. A reviewer's job is different. You audit someone else's finished product, often without a matrix, and find where alignment has broken.

## Trace in two directions

A **forward trace** starts from each outcome and looks for the practice and the assessment that serve it. It finds **gaps**: outcomes that are taught but never practised, or practised but never assessed.

A **backward trace** starts from each assessment item and each substantial activity and asks which outcome it serves. It finds **orphans**: content, activities or questions that serve no outcome. Orphans waste learners' time, and orphan assessment items make scores mean less.

You need both. A forward trace alone will not notice ten quiz questions on a topic no outcome mentions; a backward trace alone will not notice an outcome that nothing assesses.

## Compare performance, level and conditions

Finding a link is only the start. For each outcome, check that its practice and assessment match it on three points.

| Point | Question | Example of a mismatch |
|---|---|---|
| Performance | Does the learner do the same thing the outcome's verb names? | The outcome says "calculate"; the test asks learners to name the formula |
| Level | Is the thinking at the same level? | The outcome says "evaluate options"; the practice asks for recall of definitions |
| Conditions | Are the tools, information and constraints the same? | The outcome says "using the live booking system"; practice uses static screenshots |

## An audit table

| Outcome | Practice found | Assessment found | Performance, level and conditions match? | Finding and suggested fix |
|---|---|---|---|---|
| | | | | |

Fill one row per outcome, then add a row for each orphan found in the backward trace.

## Worked example: a tenancy officer induction

:::example Alignment audit at Lindmoor Housing
Lindmoor Housing, a fictional housing association, has a two-day induction for new tenancy officers with three outcomes. The reviewer has no alignment matrix, so builds the audit table from the course itself.

| Outcome | Practice found | Assessment found | Match? | Finding and suggested fix |
|---|---|---|---|---|
| 1. Calculate a tenant's arrears and set up an affordable repayment plan in the rent system | A worked example video; no practice in the system | Quiz item: "Which screen shows arrears?" | No: performance and conditions differ | Add practice and an assessed task in the training copy of the rent system |
| 2. Explain tenancy conditions to a new tenant in plain language | Role-play with a colleague | Observed role-play with a checklist | Yes | None |
| 3. Decide whether a reported repair is an emergency, using the repairs policy | Six case studies with feedback | None | Gap: not assessed | Add three short cases to the final assessment |

The backward trace finds four quiz questions on the history of the association. No outcome mentions history, so the reviewer recommends moving that material to optional reading and removing the questions.
:::

## Misconception: "Every outcome has a question, so the course is aligned"

Counting links is easy, so it is tempting to stop there. But presence is not alignment. In the example, outcome 1 had a quiz item, yet that item could never show whether an officer can calculate arrears and agree a plan. A quick count would have passed it. Alignment means the practice and assessment ask for the same performance, at the same level, under the same conditions, as the outcome.

## In practice

Reviewers build an audit table even when the design team supplied a matrix, because matrices record intentions and the built course may have drifted. A common method is to list the outcomes in a spreadsheet, walk through the course once forward and once backward, and fill in the evidence as you go. Write each finding so the author can act on it without asking you: name the outcome, the location, what does not match, and a suggested fix.`,
          keyTerms: [
            { term: "Alignment audit", definition: "A review that traces outcomes forward to practice and assessment, and activities and items back to outcomes." },
            { term: "Forward trace", definition: "Starting from each outcome to find the practice and assessment that serve it; it finds gaps." },
            { term: "Backward trace", definition: "Starting from each activity and assessment item to find the outcome it serves; it finds orphans." },
            { term: "Orphan", definition: "Content, an activity or an assessment item that serves no stated outcome." },
          ],
          exercise: {
            type: "reflect",
            title: "Audit the sample lesson",
            prompt: `This is the **sample lesson** used in several exercises in this course and as the fallback product for the capstone. It is a short induction lesson from Harbrook Distribution, a fictional warehouse company.

> **Reporting a near miss**
>
> **Outcomes.** By the end, you will be able to: **O1** recognise a near miss from a description of a workplace event; **O2** complete a near-miss report in the SafeLog app within 24 hours of the event; **O3** explain why reporting near misses reduces injuries.
>
> **Section A: What is a close call?** A near miss is an event that could have caused injury or damage but did not. The rest of the section calls it a "close call".
>
> **Section B: Our Safety Award.** Three paragraphs on the depot's 2019 regional safety award.
>
> **Section C: How to report.** "Report every near miss within 48 hours." A screenshot of the SafeLog form, with no alt text. A two-minute video of the site manager, with automatic captions that nobody has checked. (The depot's safety procedure, updated in 2025, says 24 hours.)
>
> **Practice 1.** Drag eight event cards into "Near miss" or "Incident". The cards can be moved only by pressing and dragging.
>
> **Practice 2.** Download a paper near-miss form and fill it in for a sample event.
>
> **Quiz.** Q1: Is this event a near miss or an incident? Q2: Name the three sections of a SafeLog report. Q3: In which year did the depot win its regional safety award? Right and wrong answers are shown only by green and red borders.

Complete the audit table from this lesson for O1 to O3, then list any orphan content or orphan items. For each problem, write the finding and a suggested fix.`,
            guidance: `A strong answer finds the planted alignment defects:

            - **O1** is practised (Practice 1) and assessed (Q1). Performance, level and conditions match; Practice 1's accessibility is a separate finding for module 5.
            - **O2: conditions mismatch in practice.** Practice 2 uses a paper form, but the outcome says SafeLog.
            - **O2: performance mismatch in assessment.** Q2 asks learners to name report sections; the outcome asks them to complete a report.
            - **O3 is neither practised nor assessed.**
            - **Orphan content:** Section B serves no outcome. **Orphan item:** Q3 tests Section B.

            Suggested fixes are specific, such as "replace Practice 2 with a SafeLog training-mode task". The 48 versus 24 hours conflict and the two terms are accuracy and consistency findings (lesson 4.3); credit them if noted separately.`,
            modelAnswer: `| Outcome | Practice found | Assessment found | Match? | Finding and suggested fix |
            |---|---|---|---|---|
            | O1 recognise a near miss | Practice 1 card sort | Q1 | Yes | No alignment finding |
            | O2 complete a SafeLog report | Practice 2, paper form | Q2, name the sections | No: conditions (paper, not SafeLog) and performance (naming, not completing) | Practise and assess in SafeLog training mode: learners complete a report for a sample event |
            | O3 explain why reporting matters | None | None | Not practised or assessed | Add a short scenario in which learners explain the risk of an unreported near miss, and a matching quiz item, or drop O3 |

            **Orphans:** Section B (the safety award) serves no outcome; Q3 tests it. Cut both, or move the award to the welcome page.

            **Noted for other checks:** 48 hours versus the procedure's 24 hours (accuracy and currency); "near miss" and "close call" used for the same thing (consistency).`
          },
          check: [
            {
              type: "scenario",
              scenario:
                "An outcome in a purchasing course reads: \"Evaluate three supplier quotes against the purchasing policy and recommend one.\" The only assessment item for it asks: \"Which section of the purchasing policy covers quotes?\"",
              prompt: "What should the audit record?",
              options: [
                "Aligned, because the outcome already has an assessment item that is clearly linked to it in the map.",
                "An orphan, because this assessment item does not belong anywhere in the course.",
                "A performance and level mismatch; suggest a real quote-comparison task.",
                "A gap, because the outcome is not assessed anywhere in the course at all.",
              ],
              answer: 2,
              feedback: [
                "A linked item is not enough; it must ask for the same performance at the same level.",
                "The item does relate to an outcome, so it is not an orphan; it is the wrong kind of evidence.",
                "Correct: recalling a section number cannot show that learners can evaluate quotes and recommend one.",
                "There is an item; the problem is what it asks learners to do.",
              ],
              explain: "Alignment requires the assessment to match the outcome's performance, level and conditions, not just to exist.",
            },
            {
              type: "single",
              prompt: "What does a backward trace in an alignment audit mainly find?",
              options: [
                "Content, activities or assessment items that serve no stated outcome",
                "Outcomes that learners practise during the course but are never assessed on",
                "Outcomes whose verbs name something that cannot be observed",
                "Assessment items whose distractors are poorly written or implausible",
              ],
              answer: 0,
              feedback: [
                "Correct: starting from each activity and item and looking for its outcome reveals orphans.",
                "This is found by a forward trace, which starts from each outcome.",
                "Checking outcome wording is a separate review of the outcomes themselves.",
                "Distractor quality is an item-writing issue, not what a backward trace looks for.",
              ],
              explain: "Forward traces find gaps; backward traces find orphans.",
            },
          ],
          takeaways: [
            "A forward trace from each outcome finds gaps; a backward trace from each activity and item finds orphans.",
            "For every link, check that practice and assessment match the outcome's performance, level and conditions.",
            "An outcome with a linked question can still be misaligned; presence is not alignment.",
            "Write each finding with the outcome, location, mismatch and a suggested fix, so the author can act without asking.",
          ],
          resources: [
            { title: "Constructive alignment (Wikipedia)", url: "https://en.wikipedia.org/wiki/Constructive_alignment", note: "Biggs's principle behind alignment audits" },
          ],
        },
        {
          id: "sme-accuracy-review",
          title: "Subject expert accuracy reviews and source checking",
          objectives: [
            "Brief a subject matter expert so that their review focuses on accuracy, currency and practice",
            "Check claims in learning content against named, current, primary sources",
            "Resolve conflicting expert feedback by returning to sources and the process owner",
          ],
          body: `Accuracy is the dimension where reviewers without subject knowledge depend most on others. The main tool is a **subject matter expert (SME) review**. Done well, it catches errors that no designer could spot. Done badly, it returns forty comments on commas, three requests for more content, and silence on the out-of-date threshold that will cause real harm.

## Brief the expert

Experts are busy and rarely trained as reviewers. A short written brief makes their time count.

| Brief element | Example |
|---|---|
| What to check | Is each procedure correct and current? Would an experienced colleague do it this way? |
| What not to check | Wording, layout and style; an editor will handle those |
| Who the learners are and what they must do | New claims handlers, who must settle routine water damage claims |
| Sources to check against | Claims policy version 4.2 and the current settlement procedure |
| How to record comments | Location, what is wrong, what is correct, and the source |
| Time and deadline | About two hours, by Thursday |

Giving the outcomes and audience helps the expert separate what learners need from what the expert finds interesting.

## Check the sources

Every claim a learner might act on, such as a threshold, a step, a deadline or a rule, should be traceable to a source the organisation trusts. For each such claim, the reviewer asks four questions in turn:

1. **Is there a source?** Flag unsourced claims, even when they sound right.
2. **Is it a primary source?** The policy itself beats a slide deck that summarised it.
3. **Is it the current version?** Check version numbers and dates.
4. **Does the content match it?** Paraphrases drift. Compare numbers, thresholds and the order of steps exactly.

## Check currency

Content that was correct when written goes out of date when policies, products, regulations or evidence change. **Currency** checks look at the date and version of every source, the screenshots and examples, and whether the course has an owner who will be told about changes. Screenshots are a common silent failure: the text is updated, the pictures are not.

## Worked example: a claims module

:::example Accuracy review at Fennick Insurance
Fennick Insurance, a fictional insurer, has a module that teaches new claims handlers to settle water damage claims. The reviewer briefs a senior claims handler as the SME and gathers the current sources. The SME review and source checks produce these results.

| Location | Claim in the content | Source check | Finding |
|---|---|---|---|
| Lesson 2 | Handlers can authorise payments up to £2,000 without referral | Policy 4.2 says £1,500; the module quotes version 3.9 | Out of date: update the figure and cite 4.2 |
| Lesson 3 | Always send a loss adjuster for a collapsed ceiling | Not in the policy; the SME says it is the practice of one office | Unsourced: confirm with the claims manager or remove "always" |
| Lesson 3 | Screenshots of the claims system | The system layout changed in May | Currency: replace the screenshots |
| Lesson 4 | Steps for recording a settlement | Match the current procedure | No finding |
:::

## When experts disagree

Two experts may give opposite advice on the same step. Do not simply side with the more senior one or split the difference. Go back to the sources first. If the sources are silent, ask the process owner to decide, and record the decision and its date. If the disagreement reflects real, legitimate variation in practice, the content may need to teach the rule for choosing, rather than one fixed answer.

## Misconception: "The expert signed it off, so it is accurate"

Sign-off is evidence that a review happened, not proof that the content is right. Experts know their own practice best, and it may differ from the policy. They skim long documents. They sometimes review an earlier draft than the one being published. Record what the expert checked, against which sources, and which version of the content, so that sign-off means something specific.

## In practice

Many teams keep a **source register** alongside each course: one row per claim area, with the source, its version, the date it was checked and the owner. It makes the next accuracy review much faster, and when a policy changes, a search of the register shows at once which courses are affected.`,
          keyTerms: [
            { term: "Subject matter expert (SME)", definition: "A person with deep knowledge of the content, asked to check it for accuracy, currency and fit with real practice." },
            { term: "Primary source", definition: "The original authority for a claim, such as the policy, regulation or manual itself, rather than a summary of it." },
            { term: "Currency", definition: "Whether content is still correct now, given changes since it was written." },
            { term: "Source register", definition: "A record of each claim area in a course with its source, version, date checked and owner." },
          ],
          exercise: {
            type: "match",
            title: "Match the problem to the check",
            prompt: "Match each accuracy problem to the check most likely to catch it.",
            pairs: [
              ["A threshold in the module differs from the current policy", "Compare numbers and steps exactly with the current version of the source"],
              ["A confident claim appears with no reference at all", "Ask for a source, or flag the claim as unsourced"],
              ["Screenshots show an interface that was replaced last spring", "Check screenshots and examples against the live system"],
              ["The content summarises a slide deck that summarised the regulation", "Trace the claim back to the primary source"],
              ["Two experts give opposite advice on the same step", "Go back to the sources, then ask the process owner to decide and record it"],
            ],
            explain:
              "Each check targets a different way content goes wrong: drift from the source, missing sources, out-of-date visuals, second-hand sources and unresolved expert disagreement.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "You sent a module to a subject expert with the message \"Please review\". They return forty comments, all about wording and commas. You know that one procedure in the module changed last month, and they did not mention it.",
              prompt: "What is the best next step?",
              options: [
                "Send a written brief asking them to check each procedure against its source.",
                "Accept the review, because the expert has signed it off and that is enough to confirm the module is accurate.",
                "Fix the commas, publish the module, and ask learners to report any errors they notice in the procedures.",
                "Find a different expert, because this one has not reviewed properly.",
              ],
              answer: 0,
              feedback: [
                "Correct: a specific brief with named sources focuses the expert on accuracy and currency.",
                "Sign-off shows a review happened, not that the content is accurate; you already know of an error.",
                "Publishing a known out-of-date procedure moves the risk onto learners.",
                "The problem was the brief, not necessarily the expert; a new expert with no brief may do the same.",
              ],
              explain: "Unbriefed expert reviews drift towards wording. A brief that names what to check and which sources to use focuses them on accuracy.",
            },
            {
              type: "single",
              prompt: "Which claim in a forklift safety module most needs a source check before release?",
              options: [
                "\"Forklift accidents can have serious consequences for people and the business.\"",
                "\"Take your time with this module and come back to it if you need to.\"",
                "\"Never travel with the forks raised more than 15 centimetres above the ground.\"",
                "\"Everyone on site plays a part in keeping the warehouse a safe place to work.\"",
              ],
              answer: 2,
              feedback: [
                "This is a general statement that learners are unlikely to act on in a specific way.",
                "This is guidance about the module, not a claim about the subject.",
                "Correct: it is a specific rule learners will act on, so the figure must match the current source.",
                "This is a general message rather than a specific rule or threshold.",
              ],
              explain: "Prioritise source checks for specific claims learners will act on, such as thresholds, steps and rules.",
            },
          ],
          takeaways: [
            "Brief subject experts in writing: what to check, what not to check, which sources to use and how to record comments.",
            "For every claim learners might act on, check there is a source, that it is primary and current, and that the content matches it exactly.",
            "Resolve expert disagreements through sources and a recorded decision by the process owner, not by seniority.",
            "Sign-off is evidence of review, not proof of accuracy; record what was checked, against what, and which version.",
          ],
        },
        {
          id: "consistency-and-review-checklist",
          title: "Consistency, terminology and a review checklist",
          objectives: [
            "Explain how inconsistent terminology and conventions create learning problems",
            "Build a term list that records preferred, permitted and banned terms",
            "Apply a combined alignment, accuracy and consistency checklist to a learning product",
          ],
          body: `Consistency sounds like tidiness, but for learners it is a matter of meaning. People reasonably assume that different words name different things. If one screen says "check-in", another "welfare call" and a third "safety ping", learners may think there are three procedures. Inconsistency also adds needless mental effort, which reduces the attention learners have for the content itself. Cognitive load is taught in [Lesson Storyboarding](#/course/lesson-storyboarding).

## The term list

The main tool is a **term list**: a short table of the concepts that matter in the course, the word to use for each, and the words to avoid.

| Preferred term | Permitted variant | Do not use | Definition | Source |
|---|---|---|---|---|
| Visitor | None | Customer, punter | A member of the public on site | Visitor services policy |
| Gallery steward | Steward | Attendant, guard | A volunteer who supervises a gallery | Volunteer handbook |
| Tour guide | Guide | Steward | A volunteer who leads booked tours | Volunteer handbook |
| Object | Exhibit, on signs only | Artefact, item | Anything in the collection | Collections policy |

Agree the list with the subject expert and the process owner early, ideally at design, and give it to every writer.

## Other conventions to check

- Interface labels, such as button names and menu paths, match the live system exactly.
- Units, number formats, dates and currency follow one style.
- Names of roles, teams and documents are used the same way throughout.
- The form of address, such as "you" or "the learner", is consistent.
- The course follows the organisation's house style, if it has one. Some teams adopt a published guide such as GOV.UK's content design guidance.

## Worked example: a volunteer steward course

:::example Consistency review at Quayhaven Museum
Quayhaven Museum, a fictional maritime museum, has a five-module course for volunteer gallery stewards, written by three people. A consistency pass finds:

1. "Steward", "attendant" and "guide" are all used for the same role. But a guide is a different role at the museum, one that leads tours. Some volunteers finish the course believing they are expected to lead tours.
2. The evacuation assembly point is "the green" in module 2 and "Point A" in module 4. They are the same place.
3. Dates appear both as 03/04 and as 3 April.

The reviewer builds the term list above, agrees it with the volunteer manager, and logs each inconsistency against it. Finding 1 is recorded as an accuracy problem as well, because it led volunteers to a wrong belief about their role.
:::

## A combined review checklist

| Area | Check | Result | Notes |
|---|---|---|---|
| Alignment | Every outcome is practised and assessed | | |
| Alignment | Practice and assessment match each outcome's performance, level and conditions | | |
| Alignment | Every activity and assessment item serves an outcome | | |
| Accuracy | Every claim learners might act on has a named source | | |
| Accuracy | Sources are primary, and their current version is cited | | |
| Accuracy | Numbers, thresholds and steps match the source exactly | | |
| Currency | Screenshots and examples match the current system or practice | | |
| Currency | The course has a named owner and a future review date | | |
| Consistency | Terms follow the term list | | |
| Consistency | Interface labels match the live system | | |
| Consistency | Units, dates and number formats follow the house style | | |

Currency is part of accuracy, but it is worth a separate section because its causes and fixes differ: the content was right, and the world changed.

## Misconception: "Consistency is just copy-editing"

Copy-editing fixes spelling, grammar and punctuation. A consistency review checks that the same concept always has the same name and that different concepts have different names. That changes what learners believe, as the steward and guide example shows. Some inconsistencies are accuracy problems in disguise, and they deserve the same priority.

## In practice

Start the term list at design and keep it with the source register. Most authoring tools can search across a course, so a quick search for each "do not use" term catches many problems in minutes, before a human reviewer reads a word.`,
          keyTerms: [
            { term: "Term list", definition: "A table of a course's key concepts with the preferred term, permitted variants, terms to avoid, a definition and a source." },
            { term: "House style", definition: "An organisation's agreed rules for spelling, formats, tone and terminology." },
            { term: "Consistency review", definition: "A check that each concept is named the same way throughout and that conventions such as units and labels are uniform." },
          ],
          exercise: {
            type: "classify",
            title: "Accuracy, currency or consistency?",
            prompt: "Sort each finding by the part of the checklist it belongs to. Accuracy means it was never right; currency means it was right but has gone out of date.",
            categories: ["Accuracy", "Currency", "Consistency"],
            items: [
              { text: "The module says refunds are allowed within 30 days; the policy says 14 days and always has", category: "Accuracy" },
              { text: "A step in the procedure appears in a different order from the manual, which has not changed since the course was written", category: "Accuracy" },
              { text: "The claim that \"most complaints come from new customers\" has no source, and the data team cannot confirm it", category: "Accuracy" },
              { text: "Screenshots show last year's version of the booking system", category: "Currency" },
              { text: "The course cites version 2 of the policy; version 3 was issued in January", category: "Currency" },
              { text: "The course's review date passed eight months ago and nobody has checked it", category: "Currency" },
              { text: "Module 2 calls the role \"steward\"; module 4 calls the same role \"attendant\"", category: "Consistency" },
              { text: "The assembly point is \"the green\" in one module and \"Point A\" in another", category: "Consistency" },
              { text: "Dates appear as 03/04 in some lessons and as 3 April in others", category: "Consistency" },
            ],
            explain:
              "Accuracy findings are content that was never correct or cannot be supported. Currency findings are content that was correct but has been overtaken by change. Consistency findings are the same thing named or formatted in different ways.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "In a customer support course, one module says \"case\", another \"ticket\" and a third \"incident\" for the same thing. The author says it does not matter because \"they all mean the same\".",
              prompt: "What is the best response?",
              options: [
                "Agree, as long as each module uses its own term in the same way from start to finish.",
                "Explain that learners may think these are three different things, and agree one term.",
                "Keep all three, but add a footnote on the last page saying they are the same.",
                "Leave it for the copy-editor to sort out, because terminology is a matter of style.",
              ],
              answer: 1,
              feedback: [
                "Learners move between modules, so three terms still suggest three different concepts.",
                "Correct: inconsistent terms change what learners believe, so one preferred term should be agreed and used throughout.",
                "A late footnote arrives after learners have already formed the wrong idea.",
                "Consistency of concepts affects meaning, so it needs a decision, not just an edit.",
              ],
              explain: "Learners treat different words as different things. A term list fixes the preferred term for each concept.",
            },
            {
              type: "single",
              prompt: "Which item belongs in the currency section of a review checklist?",
              options: [
                "Practice and assessment match each outcome's performance, level and conditions",
                "Every claim learners might act on has a named source",
                "Screenshots and examples match the current system or practice",
                "Units, dates and number formats follow the organisation's house style",
              ],
              answer: 2,
              feedback: [
                "This is an alignment check.",
                "This is an accuracy check: it asks whether a source exists at all.",
                "Correct: it checks whether content that was once right still matches the world.",
                "This is a consistency check.",
              ],
              explain: "Currency checks ask whether content that was correct is still correct now, including screenshots, examples and source versions.",
            },
          ],
          takeaways: [
            "Learners treat different words as different things, so inconsistent terms can change what they believe.",
            "A term list records the preferred term, permitted variants, terms to avoid, a definition and a source for each key concept.",
            "Check interface labels, units, dates, role names and form of address as well as terms.",
            "A combined checklist covers alignment, accuracy, currency and consistency in one pass.",
          ],
          resources: [
            { title: "Writing for GOV.UK (GOV.UK)", url: "https://www.gov.uk/guidance/content-design/writing-for-gov-uk", note: "An example of a published house style for plain, consistent writing" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario:
              "A course outcome reads: \"Book a patient transport journey using the live booking system, without help.\" All practice uses annotated screenshots of the booking system, and the assessment is a multiple-choice quiz about the screenshots.",
            prompt: "What should the alignment audit record?",
            options: [
              "Aligned, because every part of the outcome is covered by practice and assessment.",
              "An orphan, because the annotated screenshots serve no stated outcome in the course.",
              "A mismatch: practice and assessment should use the live system or a copy.",
              "A gap, because the outcome has no practice activity of any kind in the course.",
            ],
            answer: 2,
            feedback: [
              "Coverage is not alignment; the conditions and the performance differ from the outcome.",
              "The screenshots do serve the outcome; the problem is that they do not match its conditions.",
              "Correct: the outcome requires booking in the live system, so practice and assessment must reflect that.",
              "There is practice; it is under the wrong conditions.",
            ],
            explain: "Practice and assessment must match the outcome's performance, level and conditions, including the tools used.",
          },
          {
            type: "multi",
            prompt: "During a backward trace, which of these would you record as orphans? Select all that apply.",
            options: [
              "An outcome that learners practise in a workshop activity but are never assessed on",
              "A practice task at a lower level than its outcome's verb",
              "A quiz question about the company's founding date, when no outcome mentions it",
              "A five-minute video on the history of the regulation that links to no outcome",
            ],
            answers: [2, 3],
            feedback: [
              "No: this is a gap found by a forward trace.",
              "No: this is a level mismatch, not an orphan.",
              "Yes: the question serves no stated outcome.",
              "Yes: the video serves no stated outcome.",
            ],
            explain: "Orphans are content, activities or items that serve no outcome. Gaps and mismatches are different kinds of finding.",
          },
          {
            type: "order",
            prompt: "Put the four source-checking questions in the order a reviewer asks them about a claim.",
            items: [
              "Is there a source for this claim?",
              "Is the source a primary source?",
              "Is it the current version of the source?",
              "Does the content match the source exactly?",
            ],
            explain: "There is no point checking currency or wording until you know there is a source and that it is the primary one.",
          },
          {
            type: "single",
            prompt: "Two subject experts give opposite instructions for the same step in a laboratory procedure. What should the reviewer do first?",
            options: [
              "Check the written procedure first; if it is silent, ask the process owner to decide and record it",
              "Use the instruction from the more senior of the two experts and note their name in the review log",
              "Include both instructions in the course and let learners choose the one that suits them",
              "Remove the step from the course until the two experts are able to agree between themselves",
            ],
            answer: 0,
            feedback: [
              "Correct: sources come first, and an accountable owner settles what the sources leave open.",
              "Seniority does not make an instruction correct.",
              "Presenting both without a rule leaves learners to guess in a laboratory setting.",
              "Removing the step leaves learners without a needed instruction and delays the decision.",
            ],
            explain: "Resolve disagreements through sources, then through a recorded decision by the process owner.",
          },
          {
            type: "fill",
            prompt: "A course cites version 2 of a policy that was correct when written, but version 3 has since replaced it. This is a problem of ____.",
            accept: ["currency", "accuracy", "content currency", "being out of date", "out of date", "out-of-date content"],
            explain: "Currency is whether content that was correct when written is still correct now. It is part of accuracy, so either word describes this problem.",
          },
          {
            type: "scenario",
            scenario:
              "A museum's volunteer course uses \"guide\" and \"steward\" interchangeably. At the museum, guides lead tours and stewards supervise galleries. Several volunteers now believe they must lead tours.",
            prompt: "How should the reviewer classify and prioritise this finding?",
            options: [
              "A low-priority style issue for the copy-editor's next round of light corrections.",
              "A currency issue where the museum's roles changed after the course was written.",
              "An alignment issue between the outcomes and the assessment.",
              "A consistency issue that is also an accuracy problem, prioritised as such.",
            ],
            answer: 3,
            feedback: [
              "It has changed what volunteers believe about their role, so it is not just style.",
              "Nothing suggests the roles changed; the course mixed up two existing roles.",
              "The problem is the naming of roles in the content, not the link between outcomes and assessment.",
              "Correct: the inconsistency has created a wrong belief, so it should be treated like an accuracy error.",
            ],
            explain: "Some inconsistencies are accuracy problems in disguise. Prioritise them by their effect on what learners believe and do.",
          },
        ],
      },
    },
    {
      id: "accessibility-and-udl-reviews",
      title: "Accessibility and UDL reviews",
      summary: "Review learning content against WCAG 2.2 with automated and manual checks, write accessibility findings a developer can act on, and review designs against CAST's UDL guidelines.",
      lessons: [
        {
          id: "reviewing-against-wcag",
          title: "WCAG 2.2 and what automated checkers can find",
          objectives: [
            "Identify the WCAG 2.2 success criteria most often relevant to learning content",
            "Distinguish accessibility issues automated checkers can detect from issues that need human judgement",
            "Plan an accessibility review that combines an automated scan with manual checks",
          ],
          body: `The Web Content Accessibility Guidelines, **WCAG 2.2**, are the W3C's Recommendation for making web content accessible to disabled people. They are organised under four principles: content must be perceivable, operable, understandable and robust. Each principle contains testable **success criteria** at three levels, A, AA and AAA, and many organisations set level AA as their target. WCAG itself, assistive technologies and accessible authoring are taught in depth in [Digital Classroom Accessibility](#/course/digital-classroom-accessibility). This lesson looks at WCAG from a reviewer's side: which criteria learning content tends to meet or fail, and which checks a tool can do for you.

## Criteria that learning content often meets or fails

| Learning content feature | Success criterion | What the reviewer checks |
|---|---|---|
| Images, diagrams, charts | 1.1.1 Non-text Content (A) | Meaningful images have a text alternative that serves their purpose |
| Video with speech | 1.2.2 Captions (Prerecorded) (A) | Captions are present and accurate |
| Headings, lists, tables, form labels | 1.3.1 Info and Relationships (A) | Structure is built into the content, not just shown visually |
| Layouts and reading order | 1.3.2 Meaningful Sequence (A) | The order read by assistive technology makes sense |
| Right and wrong feedback | 1.4.1 Use of Color (A) | Colour is not the only way meaning is shown |
| Text | 1.4.3 Contrast (Minimum) (AA) | At least 4.5:1 for normal text and 3:1 for large text |
| Zoom and small screens | 1.4.10 Reflow (AA) | Content works at a width of 320 CSS pixels without scrolling in two directions |
| Interactions | 2.1.1 Keyboard and 2.1.2 No Keyboard Trap (A) | Everything works with a keyboard, and focus never gets stuck |
| Timed quizzes | 2.2.1 Timing Adjustable (A) | Learners can turn off, adjust or extend time limits |
| Moving through a page | 2.4.3 Focus Order (A) and 2.4.7 Focus Visible (AA) | Focus moves in a logical order and can always be seen |
| Drag and drop | 2.5.7 Dragging Movements (AA) | A single-pointer alternative to dragging exists |
| Small buttons | 2.5.8 Target Size (Minimum) (AA) | Targets are at least 24 by 24 CSS pixels, with some exceptions |

Criteria 2.5.7 and 2.5.8 are new in WCAG 2.2, and both often catch drag-and-drop activities and small quiz controls.

## What automated checkers can find

Automated checkers, such as browser extensions, authoring tool checkers and platform scanners, test the code of a page against rules. Free examples include the WAVE browser extension from WebAIM, Deque's axe DevTools extension and the accessibility audit in Chrome's Lighthouse. They are fast, repeatable and good at problems visible in the markup:

- an image with no alt attribute at all;
- text whose colour and plain background colour, set in the code, give too little contrast;
- a form field or button with no accessible name;
- a page with no language set;
- skipped heading levels.

## What they cannot find

Anything that needs a judgement about meaning or experience is beyond a tool. It cannot tell whether alt text is accurate and useful: an image with the alt text "image123" passes, because the attribute exists. It cannot tell whether captions match the speech, whether the reading order makes sense, whether colour alone carries meaning inside a picture, or whether text laid over a photograph is readable. It often cannot tell whether a custom activity really works from start to finish with a keyboard and a screen reader.

## Worked example: a digital skills course

:::example Automated and manual results at Harbourside Libraries
Harbourside Libraries, a fictional library service, runs an online course that helps adults set up email and complete forms online. An automated scan of twelve pages finds three images without alt attributes, four buttons with low text contrast and one unlabelled form field. The team fixes them in a day, and the scan comes back clean.

A manual review then finds four problems the scan could not see:

1. Screenshots of each step have the alt text "screenshot", so screen reader users miss the step (1.1.1).
2. Auto-generated captions turn "attach" into "a tack" at a key step (1.2.2).
3. A drag-and-drop "build an email" activity has no alternative to dragging (2.5.7).
4. Quiz feedback shows right and wrong answers only by green and red borders (1.4.1).
:::

## Misconception: "A clean automated report means the course is accessible"

A clean report shows that certain detectable errors are absent. It says nothing about the many criteria that need human judgement, and those are often the ones that stop learners completing a course. Treat a clean scan as the start of an accessibility review, never the end of one.

## In practice

Run the automated scan on every build, because it is cheap and catches regressions. Then carry out manual checks on each page template, every type of interaction and a sample of content pages. The next lesson sets out those manual checks and how to report what they find.`,
          keyTerms: [
            { term: "WCAG 2.2", definition: "The W3C's Web Content Accessibility Guidelines version 2.2, with testable success criteria at levels A, AA and AAA." },
            { term: "Success criterion", definition: "A testable statement in WCAG, identified by a number such as 1.4.3, that content either meets or fails." },
            { term: "Automated accessibility checker", definition: "A tool that tests a page's code against accessibility rules and reports detectable failures." },
          ],
          exercise: {
            type: "classify",
            title: "Tool or human?",
            prompt: "Sort each issue by whether an automated checker can reliably detect it or whether it needs a human check.",
            categories: ["Automated checker can detect", "Needs a human check"],
            items: [
              { text: "An image has no alt attribute at all", category: "Automated checker can detect" },
              { text: "Body text on a plain background, with both colours set in the code, has a contrast ratio below 4.5:1", category: "Automated checker can detect" },
              { text: "A form field has no programmatic label", category: "Automated checker can detect" },
              { text: "The page has no language set in its code", category: "Automated checker can detect" },
              { text: "A button contains no text and has no accessible name", category: "Automated checker can detect" },
              { text: "A chart's alt text says \"chart\" instead of describing the trend it shows", category: "Needs a human check" },
              { text: "White text over a photograph is hard to read in places", category: "Needs a human check" },
              { text: "Auto-generated captions misspell the key terms in a demonstration", category: "Needs a human check" },
              { text: "The reading order of a two-column layout jumps back and forth between columns", category: "Needs a human check" },
              { text: "Quiz feedback shows right and wrong answers only by green and red borders", category: "Needs a human check" },
            ],
            explain:
              "Tools detect problems visible in the code, such as missing attributes, names, labels and contrast between colours set in code. Judgements about meaning, accuracy, order and visual context need a person.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A team's automated scan of a new course reports zero errors. The project manager wants to tell the sponsor that the course conforms to WCAG 2.2 level AA.",
              prompt: "What should the reviewer advise?",
              options: [
                "Agree, because a clean automated scan is the standard evidence of AA conformance.",
                "Agree, as long as the scan is repeated on a second automated tool from a different supplier for confirmation.",
                "Agree, provided the scan used the WCAG 2.2 AA ruleset rather than the older 2.1 one.",
                "A clean scan rules out only detectable errors; plan manual checks first.",
              ],
              answer: 3,
              feedback: [
                "Many success criteria need human judgement that no scan can make.",
                "A second tool checks the same kind of thing and still cannot judge meaning or experience.",
                "The ruleset matters, but no ruleset lets a scan judge alt text quality, reading order or meaning.",
                "Correct: manual checks cover the criteria a tool cannot judge, such as alt text quality and reading order.",
              ],
              explain: "Automated checks are necessary but not sufficient. Conformance claims need manual checks as well.",
            },
            {
              type: "single",
              prompt: "Which of these problems needs a human reviewer to find?",
              options: [
                "A diagram's alt text names it but does not describe the process it shows",
                "A form field on the sign-up page has no programmatic label at all",
                "The main language of the page is not set anywhere in its code",
                "A link in the footer contains no text and has no accessible name",
              ],
              answer: 0,
              feedback: [
                "Correct: a tool sees that alt text exists but cannot judge whether it serves the image's purpose.",
                "Missing labels are visible in the code, so tools detect them reliably.",
                "A missing language setting is visible in the code.",
                "An empty link with no name is visible in the code.",
              ],
              explain: "Tools can check that alt text exists; only a person can judge whether it conveys what the image is for.",
            },
          ],
          takeaways: [
            "WCAG 2.2 organises testable success criteria under four principles, and many organisations target level AA.",
            "Learning content often meets or fails criteria on text alternatives, captions, colour, contrast, keyboard use, timing, dragging and target size.",
            "Automated checkers find problems visible in code; they cannot judge meaning, accuracy, reading order or visual context.",
            "A clean scan is the start of an accessibility review, never the end.",
          ],
          resources: [
            { title: "Web Content Accessibility Guidelines (WCAG) 2.2 (W3C)", url: "https://www.w3.org/TR/WCAG22/", note: "The full list of success criteria" },
            { title: "WCAG 2 overview (W3C WAI)", url: "https://www.w3.org/WAI/standards-guidelines/wcag/", note: "An introduction to WCAG versions, principles and levels" },
            { title: "Understanding Dragging Movements (W3C WAI)", url: "https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html", note: "The intent and examples for success criterion 2.5.7" },
          ],
        },
        {
          id: "manual-checks-and-findings",
          title: "Manual accessibility checks and actionable findings",
          objectives: [
            "Carry out a keyboard walk-through and a screen reader spot check of a learning page",
            "Check captions, transcripts, contrast, zoom and reading order by hand",
            "Write an accessibility finding that a developer can reproduce and fix",
          ],
          body: `Manual checks cover what automated tools cannot. None of them needs specialist equipment, and a reviewer can learn the basics in an afternoon. The W3C's Easy Checks are a good place to start. What matters is doing them systematically and recording what you find in a form someone else can act on.

## A manual check routine

| Check | How to do it | What to look for | Related criteria |
|---|---|---|---|
| Keyboard walk-through | Put the mouse aside; use Tab, Shift+Tab, Enter, Space and the arrow keys | Every control can be reached and used; focus is visible and moves in a logical order; focus never gets stuck | 2.1.1, 2.1.2, 2.4.3, 2.4.7 |
| Screen reader spot check | Use a screen reader, such as NVDA on Windows or VoiceOver on Apple devices, on key pages: list the headings, fill in a form, complete an activity | Controls announce a sensible name and role; images are described; feedback is announced | 1.1.1, 1.3.1, 4.1.2, 4.1.3 (AA) |
| Captions and transcripts | Watch with the sound off, reading only the captions; read the transcript on its own | Captions match the speech and are in sync; the transcript includes important visual information | 1.2.2 |
| Contrast | Use a contrast checker, such as the WebAIM Contrast Checker or TPGi's Colour Contrast Analyser, on text over images, gradients and coloured panels | At least 4.5:1 for normal text and 3:1 for large text | 1.4.3 |
| Zoom and reflow | Zoom to 400 per cent, or narrow the window to phone width | Nothing is cut off, and text does not need scrolling in two directions | 1.4.10 |
| Reading order | Listen with a screen reader or view the page without styles | The order matches the visual and logical order | 1.3.2 |

If you have not used a screen reader before, these commands are enough for a spot check in a web browser:

| Task | NVDA (Windows) | VoiceOver (Mac) |
|---|---|---|
| Start and stop | Ctrl+Alt+N to start; NVDA+Q to quit | Command+F5 to turn on or off |
| Read the next item | Down arrow | VO+Right arrow (VO is Control+Option) |
| List the headings | NVDA+F7 (elements list) | VO+U (the rotor), then choose Headings |
| Next heading or form field | H or F | VO+Command+H or VO+Command+J |
| Stop speech | Ctrl | Control |

You cannot screen-read every page of a large course. Sample sensibly: every page template, every type of interaction, every type of media and every page with complex content such as tables or diagrams.

## Writing findings a developer can act on

A finding such as "the quiz is not accessible" is true and useless. The developer cannot tell what fails, where, for whom, or what fixed would look like. An actionable finding has these fields.

| Field | Example |
|---|---|
| Location | Module 3, lesson 2, the "build an email" activity |
| Success criterion | 2.5.7 Dragging Movements (AA) and 2.1.1 Keyboard (A) |
| What happens | Ordering the parts of the email needs dragging; there is no other way to move them |
| Who is affected | People who cannot drag precisely, such as some users of head pointers, eye gaze, trackballs or a mouse with a tremor (2.5.7), and keyboard and switch users (2.1.1) |
| Steps to reproduce | With a mouse, click a card and then click a target position: nothing happens, only press-and-drag works (2.5.7). With the keyboard, Tab to the first card and press Enter, Space and the arrow keys: nothing moves (2.1.1) |
| Expected | Each card can be moved with single clicks or taps, for example with "Move up" and "Move down" buttons |
| Evidence | Screenshot, browser, device and any assistive technology used, with versions |

How to rate and log findings by severity is covered in module 8. Here the focus is making each finding complete.

## Worked example: rewriting a vague finding

:::example A keyboard finding at Hollybank Veterinary Group
Hollybank Veterinary Group, a fictional group of veterinary practices, has a course for reception staff on booking appointments and handling emergencies. A reviewer's first note reads: "Keyboard navigation broken on lesson 4."

After a second walk-through, the reviewer rewrites it:

- **Location:** Lesson 4, "Triage an emergency call", the Next button at the bottom of each screen.
- **Criterion:** 2.4.7 Focus Visible (AA).
- **What happens:** When the Next button receives keyboard focus, no outline or other indicator appears, so keyboard users cannot tell where they are.
- **Who is affected:** Sighted keyboard users, including some people with motor impairments.
- **Steps:** Open lesson 4 in Chrome on Windows, press Tab until focus reaches Next.
- **Expected:** A clearly visible focus indicator, as on the other buttons in the course.

The developer reproduces the problem in minutes. A custom style had removed the focus outline from that one button, and restoring it fixes every screen.
:::

## Misconception: "Developers will work out what the reviewer meant"

Vague findings cost developers time, and they often lead to the wrong fix or none. They also send everything to developers, when many accessibility problems are content problems: alt text, caption accuracy and colour-only feedback wording are usually fixed by the designer or author. A complete finding lets the review lead route each item to the right person.

## In practice

Re-test each finding after it is fixed, using the original steps to reproduce. Over time, keep a short list of the problems your authoring tools and templates tend to create, and check those first.`,
          keyTerms: [
            { term: "Keyboard walk-through", definition: "Using only the keyboard to move through and operate every part of a page, checking reach, order, visibility of focus and traps." },
            { term: "Screen reader spot check", definition: "Using a screen reader on a sample of pages to check that names, roles, images and feedback are announced sensibly." },
            { term: "Actionable finding", definition: "A finding with location, criterion, what happens, who is affected, steps to reproduce, expected behaviour and evidence." },
          ],
          exercise: {
            type: "reflect",
            title: "Write two actionable findings for the sample lesson",
            prompt: `Return to the **Reporting a near miss** sample lesson in the lesson 4.1 exercise. Two accessibility problems are:

            - **Practice 1:** event cards can be moved only by pressing and dragging.
            - **Quiz:** right and wrong answers are shown only by green and red borders.

            Write each as a complete finding, using the fields in this lesson: location, success criterion, what happens, who is affected, steps to reproduce, expected result and evidence. Then name one other accessibility defect in the sample lesson and the success criterion it fails.`,
            guidance: `A strong answer:

            - **Names the location precisely**: the activity or question, not just "the lesson".
            - **Cites the right criteria**: 2.5.7 Dragging Movements (AA) for the lack of a single-pointer alternative, plus 2.1.1 Keyboard (A) if the cards cannot be moved with the keyboard; 1.4.1 Use of Color (A) for the borders.
            - **Steps can be repeated by someone else**, with the input method stated.
            - **Says who is affected**, specifically, not "some users".
            - **The expected result describes "fixed"** without prescribing code.
            - **The other defect** is the screenshot with no alt text (1.1.1) or the unchecked automatic captions (1.2.2).`,
            modelAnswer: `**Finding 1.** Location: Practice 1, event card sort. Criteria: 2.5.7 Dragging Movements (AA) and 2.1.1 Keyboard (A). What happens: cards move only by press-and-drag. Who is affected: people who cannot drag precisely, such as users of head pointers, eye gaze or trackballs, and keyboard and switch users. Steps: with a mouse, click a card, then click a target column: nothing happens. With the keyboard, Tab to the first card and press Enter, Space and the arrow keys: nothing moves. Expected: each card can be placed with single clicks or taps and with the keyboard, for example with a "Move to" menu. Evidence: screenshot, browser and version, keyboard only.

            **Finding 2.** Location: Quiz, Q1 to Q3 feedback. Criterion: 1.4.1 Use of Color (A). What happens: correct and incorrect answers are shown only by green and red borders. Who is affected: learners with colour vision deficiency, and anyone using a monochrome or high-contrast display. Steps: answer Q1 wrongly, then view the page in greyscale. Expected: the words "Correct" or "Incorrect" appear with each colour. Evidence: two screenshots, colour and greyscale.

            **Other defect:** the SafeLog screenshot has no alt text (1.1.1 Non-text Content, A).`
          },
          check: [
            {
              type: "single",
              prompt: "A reviewer's finding reads: \"Lesson 4 is broken for keyboard users.\" Which addition would help the developer most?",
              options: [
                "A note that the issue is urgent and should be fixed by the developer before launch",
                "The exact control, the steps to reproduce, what happens and what was expected",
                "A link to the full text of WCAG 2.2 so the developer can look it up",
                "The reviewer's view on whether the lesson design is engaging overall",
              ],
              answer: 1,
              feedback: [
                "Urgency matters for prioritising, but it does not tell the developer what to fix.",
                "Correct: these details let the developer reproduce the problem and know when it is fixed.",
                "The developer needs to know which criterion and where, not the whole standard.",
                "Engagement is a separate dimension and does not help fix a keyboard problem.",
              ],
              explain: "Actionable findings include location, what happens, steps to reproduce and expected behaviour.",
            },
            {
              type: "multi",
              prompt: "Which things does a keyboard walk-through check? Select all that apply.",
              options: [
                "Every control can be reached and operated without a mouse",
                "Focus is always visible and moves in a logical order",
                "Captions match the speech in every video",
                "Focus never gets stuck inside a component",
              ],
              answers: [0, 1, 3],
              feedback: [
                "Yes: reach and operation by keyboard are the core of the check.",
                "Yes: visible focus and logical order are checked as you move through the page.",
                "No: caption accuracy is checked by watching with the sound off, not by keyboard.",
                "Yes: a keyboard trap is one of the most serious problems the walk-through finds.",
              ],
              explain: "A keyboard walk-through checks reach, operation, focus visibility, focus order and keyboard traps.",
            },
          ],
          takeaways: [
            "Manual checks cover keyboard use, screen reader output, captions and transcripts, contrast, zoom and reading order.",
            "Sample pages sensibly: every template, interaction type, media type and complex page.",
            "An actionable finding names the location, criterion, what happens, who is affected, steps to reproduce, the expected result and evidence.",
            "Many accessibility fixes are content fixes, so complete findings let you route each one to the right person.",
          ],
          resources: [
            { title: "Easy Checks: a first review of web accessibility (W3C WAI)", url: "https://www.w3.org/WAI/test-evaluate/preliminary/", note: "Simple manual checks for any reviewer" },
            { title: "Understanding Keyboard (W3C WAI)", url: "https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html", note: "The intent and examples for success criterion 2.1.1" },
            { title: "Captions and subtitles (W3C WAI)", url: "https://www.w3.org/WAI/media/av/captions/", note: "What good captions include" },
            { title: "Transcripts (W3C WAI)", url: "https://www.w3.org/WAI/media/av/transcripts/", note: "What a transcript should contain" },
            { title: "Using NVDA to evaluate web accessibility (WebAIM)", url: "https://webaim.org/articles/nvda/", note: "Getting started with NVDA, with keyboard shortcuts" },
            { title: "Using VoiceOver to evaluate web accessibility (WebAIM)", url: "https://webaim.org/articles/voiceover/", note: "Getting started with VoiceOver on a Mac" },
            { title: "WebAIM Contrast Checker", url: "https://webaim.org/resources/contrastchecker/", note: "A free contrast ratio checker" },
          ],
        },
        {
          id: "reviewing-against-udl",
          title: "Reviewing against the UDL guidelines",
          objectives: [
            "Describe the three principles of CAST's UDL guidelines and what each asks of a learning product",
            "Write review questions that test a learning product against each UDL principle",
            "Distinguish UDL review recommendations from WCAG conformance findings",
          ],
          body: `WCAG asks whether disabled people can access and operate content. **Universal Design for Learning (UDL)** asks a broader design question: does the course offer the flexibility a varied group of learners needs to engage, understand and show what they know? A course can pass every WCAG check and still be rigid in ways that shut some learners out of the learning itself.

CAST's UDL guidelines are organised under three principles. CAST revises the guidelines from time to time, so check the current version on its site before you build a review tool from them.

| Principle | The question behind it | What it asks of a course |
|---|---|---|
| Multiple means of engagement | Why should learners care and keep going? | Relevance, meaningful choices, support for effort and persistence |
| Multiple means of representation | How is the content presented? | Key information in more than one form, with terms, symbols and background made clear |
| Multiple means of action and expression | How do learners act and show what they know? | Options for responding and demonstrating learning, with tools and support for planning |

## Review questions by principle

| Principle | Review questions | Example evidence |
|---|---|---|
| Engagement | Do learners see why the content matters to their own situation? Are there real choices, such as which case to work on? Is there support for keeping going, such as progress information and feedback? | Scenarios from learners' actual roles; optional challenge tasks; a progress indicator |
| Representation | Is key information available in more than one form? Are terms and abbreviations defined where they appear? Is background knowledge provided for learners who lack it? | Text with diagrams; video with transcripts; glossary links; worked examples |
| Action and expression | Where the outcome allows, can learners show what they know in more than one way? Are templates, checklists and examples offered? Is there help with planning and checking progress? | A choice of submission formats; scaffolds that fade; planning templates |

## UDL and WCAG findings are different

WCAG findings are conformance failures: a testable criterion is met or it is not. UDL findings are design recommendations, judged against the outcome. The key question for each one is whether a barrier stands between learners and the outcome, and whether an option would remove it without changing what is assessed. That is why a UDL review needs the outcome list in hand. Separating the goal from the means of showing it is taught in [Writing Measurable Learning Outcomes](#/course/writing-measurable-learning-outcomes).

## Worked example: a teacher development course

:::example UDL review at Westmere Education Trust
Westmere Education Trust, a fictional group of primary schools, runs an online professional development course for teachers on teaching early reading. The course has already passed its WCAG checks. A UDL review produces three recommendations.

| Principle | Observation | Recommendation |
|---|---|---|
| Engagement | Every example comes from a large urban school, so teachers of small mixed-age classes see little that matches their classrooms | Add examples from mixed-age classes, and let teachers choose which case to work through |
| Representation | The core teaching sequence is explained only in a 20-minute video; a transcript exists, but there is no summary | Add a one-page summary of the sequence with a diagram |
| Action and expression | The outcome is "plan a sequence of early reading lessons for your class", but the only accepted evidence is a 2,000-word essay | Accept a lesson sequence plan, an annotated plan with a short recorded talk-through, or the essay, all judged on the same criteria |
:::

## Misconception: "UDL means matching content to learning styles"

UDL is sometimes confused with the idea that each person learns best in a preferred "style", such as visual or auditory, and should be taught that way. Research has not supported that idea, and it is not what UDL proposes. UDL offers flexibility to remove barriers between learners and the goal, for everyone. Nor does UDL mean providing every format everywhere, which adds cost and clutter. Ask where the barrier is, and which option removes it.

## In practice

Prioritise UDL recommendations by how many learners face the barrier and how close it sits to the outcome. A barrier in the final assessment matters more than one in an optional reading. Where you can, back recommendations with evidence from learners, which module 6 shows how to gather.`,
          keyTerms: [
            { term: "Universal Design for Learning (UDL)", definition: "CAST's framework for designing learning that offers multiple means of engagement, representation, and action and expression." },
            { term: "Multiple means of engagement", definition: "The UDL principle concerned with why learners care and persist: relevance, choice and support for effort." },
            { term: "Multiple means of representation", definition: "The UDL principle concerned with how content is presented and made understandable." },
            { term: "Multiple means of action and expression", definition: "The UDL principle concerned with how learners act on content and show what they know." },
          ],
          exercise: {
            type: "classify",
            title: "Which UDL principle?",
            prompt: "Sort each review observation by the UDL principle it mainly relates to.",
            categories: ["Engagement", "Representation", "Action and expression"],
            items: [
              { text: "All scenarios are set in head office, although most learners work in branches", category: "Engagement" },
              { text: "Learners cannot see how far through the course they are or what remains", category: "Engagement" },
              { text: "The course never explains why the procedure matters until the final page", category: "Engagement" },
              { text: "The key process is shown only in an animation, with no text description or summary", category: "Representation" },
              { text: "Abbreviations are used without being defined or linked to the glossary", category: "Representation" },
              { text: "Figures are presented only as a dense table, with no chart or summary", category: "Representation" },
              { text: "The only way to show a planning outcome is a 2,000-word essay", category: "Action and expression" },
              { text: "Learners must complete the project with no template, checklist or example", category: "Action and expression" },
              { text: "The final task gives no help with planning the work or checking progress against the criteria", category: "Action and expression" },
            ],
            explain:
              "Engagement concerns relevance, choice and support for persistence. Representation concerns how information is presented and made understandable. Action and expression concern how learners respond, show what they know and plan their work.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A procurement course passes all its WCAG checks. Its outcome is \"evaluate a supplier contract against the procurement policy\", but the only accepted assessment is a live spoken presentation to a panel.",
              prompt: "Which UDL recommendation fits best?",
              options: [
                "No change is needed, because the course already conforms to WCAG 2.2 at level AA.",
                "Replace the presentation with a multiple-choice test, because it is easier for everyone.",
                "Offer other ways to show the evaluation, such as a written report, judged on the same criteria.",
                "Add a video version of the procurement policy so that learners can watch instead of reading.",
              ],
              answer: 2,
              feedback: [
                "WCAG conformance does not address whether the assessment format creates a barrier unrelated to the outcome.",
                "A multiple-choice test would no longer show that learners can evaluate a contract.",
                "Correct: the outcome is evaluation, not presenting, so other formats judged on the same criteria remove a needless barrier.",
                "This concerns representation, but the barrier described is in how learners show what they know.",
              ],
              explain: "Action and expression asks whether learners can show the outcome in more than one way, without changing what is assessed.",
            },
            {
              type: "single",
              prompt: "Which of these is a UDL review recommendation rather than a WCAG conformance finding?",
              options: [
                "A training video has no captions, so it fails success criterion 1.2.2 at level A of WCAG 2.2",
                "All examples come from one type of workplace, so many learners see little link to their job",
                "A button has no accessible name, so screen readers announce it only as \"button\"",
                "Body text has a contrast ratio of 3:1, below the 4.5:1 required for normal text",
              ],
              answer: 1,
              feedback: [
                "Missing captions fail a testable WCAG success criterion.",
                "Correct: this is a design recommendation about engagement, judged against the learners and outcome rather than a testable criterion.",
                "A missing accessible name fails a testable WCAG success criterion.",
                "Insufficient contrast fails a testable WCAG success criterion.",
              ],
              explain: "WCAG findings are failures against testable criteria; UDL findings are design recommendations about flexibility and barriers to learning.",
            },
          ],
          takeaways: [
            "CAST's UDL guidelines rest on three principles: multiple means of engagement, of representation, and of action and expression.",
            "A UDL review asks targeted questions under each principle and needs the outcome list in hand.",
            "WCAG findings are conformance failures; UDL findings are design recommendations about barriers to the outcome.",
            "UDL is not about learning styles or providing every format; it removes specific barriers between learners and the goal.",
          ],
          resources: [
            { title: "Universal Design for Learning Guidelines (CAST)", url: "https://udlguidelines.cast.org/", note: "The current guidelines and their three principles" },
            { title: "Learning styles (Wikipedia)", url: "https://en.wikipedia.org/wiki/Learning_styles", note: "Background on the learning styles idea and the lack of evidence for matching teaching to styles" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "A sequencing activity can be completed only by dragging items with a mouse or finger. Which WCAG 2.2 success criterion is most directly at issue?",
            options: [
              "1.4.13 Content on Hover or Focus",
              "2.2.1 Timing Adjustable",
              "2.5.7 Dragging Movements",
              "1.2.2 Captions (Prerecorded)",
            ],
            answer: 2,
            feedback: [
              "Content on Hover or Focus concerns pop-up content that appears on hover or focus, not dragging.",
              "Timing Adjustable concerns time limits.",
              "Correct: 2.5.7, new in WCAG 2.2, requires a single-pointer alternative to dragging.",
              "Captions concern audio content in video.",
            ],
            explain: "Dragging Movements (2.5.7) requires that anything done by dragging can also be done with a single pointer, such as clicks or taps. Keyboard access (2.1.1) also applies.",
          },
          {
            type: "multi",
            prompt: "Which problems can an automated accessibility checker reliably detect? Select all that apply.",
            options: [
              "Alt text that exists but does not describe what the image is for",
              "A form field with no programmatic label",
              "A button with no accessible name",
              "Captions that do not match the speech",
            ],
            answers: [1, 2],
            feedback: [
              "No: a tool sees that alt text exists but cannot judge its meaning.",
              "Yes: a missing label is visible in the code.",
              "Yes: a missing accessible name is visible in the code.",
              "No: checking caption accuracy needs a person to compare them with the speech.",
            ],
            explain: "Tools detect problems visible in the code. Judgements about meaning and accuracy need a person.",
          },
          {
            type: "scenario",
            scenario:
              "A reviewer has found that quiz feedback in module 2 marks answers only with identical circles filled green or red, with no text or symbol.",
            prompt: "Which version of the finding is most actionable?",
            options: [
              "\"The colours in the quizzes are a problem for some people with colour vision deficiency and should be looked at.\"",
              "\"Module 2 quizzes fail WCAG. Please fix all of the accessibility problems in them before the launch.\"",
              "\"Quiz feedback is not inclusive, and the whole quiz design should be reconsidered.\"",
              "\"Module 2 quiz feedback shows results by colour alone (1.4.1). Expected: add Correct or Incorrect text.\"",
            ],
            answer: 3,
            feedback: [
              "This states a concern without location, criterion or expected result.",
              "It names a module but not the problem, the criterion or the fix.",
              "This is too broad to act on and proposes far more than the problem requires.",
              "Correct: it gives the location, the criterion, what happens and what fixed looks like.",
            ],
            explain: "An actionable finding states location, criterion, what happens and the expected result, so it can be reproduced and fixed.",
          },
          {
            type: "fill",
            prompt: "Under WCAG 2.2 success criterion 1.4.3, normal-sized body text needs a contrast ratio of at least ____ to 1 against its background.",
            accept: ["4.5", "4.5:1"],
            explain: "Success criterion 1.4.3 Contrast (Minimum), level AA, requires at least 4.5:1 for normal text and 3:1 for large text.",
          },
          {
            type: "scenario",
            scenario:
              "An online induction for new warehouse staff explains the stock rotation process only in a narrated animation. Many staff speak English as an additional language, and several told testers they could not follow it.",
            prompt: "Which UDL-based recommendation fits best?",
            options: [
              "Add a step-by-step text and diagram version, with key terms defined.",
              "Remove the animation, because animations are unsuitable for staff who speak English as an additional language.",
              "Make the animation longer, so the narrator can speak more slowly throughout.",
              "Ask staff to identify their learning style and send each person a matching version.",
            ],
            answer: 0,
            feedback: [
              "Correct: offering the key information in more than one form, with terms defined, is a representation recommendation.",
              "The animation may help many learners; the problem is that it is the only form.",
              "Slower narration may help a little but still leaves one form only.",
              "Matching teaching to learning styles is not supported by evidence and is not what UDL proposes.",
            ],
            explain: "Multiple means of representation offers key information in more than one form, with language and terms made clear.",
          },
          {
            type: "short",
            prompt: "Rewrite this accessibility finding so that a developer could act on it: \"The video in lesson 3 isn't accessible.\" Invent any details you need.",
            modelAnswer:
              "Location: lesson 3, \"Loading the van\" video, 00:45 to 01:20. Criterion: 1.2.2 Captions (Prerecorded), level A. What happens: the captions stop after 00:45, so the safety instructions that follow are not captioned. Who is affected: deaf and hard-of-hearing learners, and anyone watching without sound. Steps: play the video with captions on and watch from 00:40. Expected: accurate, synchronised captions for the whole video.",
            keyPoints: [
              "States a precise location, such as the lesson, video and time range",
              "Names the problem that occurs and, ideally, the relevant success criterion",
              "Gives steps to reproduce or enough detail for someone else to see the problem",
              "States the expected result, so the fix can be checked",
            ],
          },
        ],
      },
    },
    {
      id: "usability-and-learner-testing",
      title: "Usability and learner testing",
      summary: "Plan and run tests with real learners, observe without leading, and combine heuristic reviews and learning analytics with what learners show you.",
      lessons: [
        {
          id: "planning-learner-tests",
          title: "Planning a learner test: tasks, scripts and participants",
          objectives: [
            "Choose between a usability test and a pilot for a given review question",
            "Write a task-based test script for a lesson or course",
            "Plan recruitment of representative learners, with consent and anonymity",
          ],
          body: `Expert reviewers are good at spotting what breaks a rule. They are much worse at predicting where real learners will hesitate, misread or give up, because reviewers already know the content and the interface. Learner testing fills that gap: it gives direct evidence for the usability dimension.

## Usability tests and pilots

Two kinds of learner testing are common in course reviews.

| | Usability test | Pilot |
|---|---|---|
| Question it answers | Where does the product cause difficulty, and why? | Does the whole course work under near-real conditions? |
| Who takes part | A handful of individual learners, one at a time | A real group, such as one cohort or one team |
| What happens | Learners attempt set tasks while you watch | Learners take the course, or a large part of it, as they would after launch |
| What you collect | Observations, quotes, task success, where people got stuck | Completion, timings, assessment results, facilitator notes, feedback |
| When | As soon as there is something to try, and again after fixes | Before full launch, once the product is nearly finished |

Both are formative: they exist to improve the product, and neither replaces the other. In a pilot, learners who struggle often quietly drop out, and nobody sees why. A usability test tells you little about whether a whole cohort can finish in the time their rota allows.

## Write tasks, not tours

A usability test is built around **tasks**: realistic things a learner needs to do, written as goals rather than instructions. "Open module 2" tests whether people can follow instructions. "You start your first shift on Saturday and want to know what to bring. Find out." tests whether the course works.

A **test script** keeps every session the same, so that results can be compared.

| Script section | What to write |
|---|---|
| Welcome and consent | What the session is for (testing the course, not the person), recording, the right to stop, how notes will be anonymised |
| Background questions | Two or three questions about role, experience and the device the person normally uses |
| Tasks | Each task as a short scenario, with a start point and a clear success condition |
| What to watch for | For each task, the hesitations, wrong paths or misreadings you expect might happen |
| Debrief questions | Open questions about the experience, asked after all the tasks |

Choose three to six tasks that cover the product's purpose, from getting started to finding reference material afterwards.

## Recruit representative learners

The people you test with should match the learners in the purpose statement. Testing with colleagues, subject experts or the sponsor's team mostly tells you how experts use the product. Aim for a handful per round, such as three to five people from each important learner group, then fix the worst problems and test again. Several small rounds usually teach you more than one large one, because each round also tests the previous fixes. Include learners who differ in ways that matter, such as experience, devices, assistive technology use and language.

:::warning Ethics first
Get the course owner's permission before testing their product, and informed consent from every participant. Explain that you are testing the course, not them. Store recordings securely, refer to people as P1, P2 and so on in notes and reports, and delete recordings when the review is finished.
:::

## Worked example: a volunteer induction

:::example Testing the induction at Brookfield Food Bank Network
Brookfield Food Bank Network, a fictional charity, has a 40-minute online induction for new volunteers. The review lead writes four tasks.

| Task | Scenario given to the volunteer | Success looks like |
|---|---|---|
| 1 | You start your first shift on Saturday. Find out what to bring. | Finds the first-shift checklist |
| 2 | Complete the food safety section. | Finishes the section and its quiz |
| 3 | A client says their parcel contains something they are allergic to. Find out what to do. | Finds the allergen steps and can say them back |
| 4 | It is a week later. Find your site lead's phone number. | Finds it without help |

She recruits four new volunteers who have not yet taken the induction: two retired people, a student and a volunteer who uses a screen magnifier. Each uses their own phone. Three of the four cannot find the checklist, which is a PDF linked only from the last page. The volunteer using the magnifier loses the allergen steps, which sit in a wide table. Nobody finds the phone number, because the induction ends with a certificate and no route back in.
:::

## Misconception: "We can just ask learners what they think"

Surveys tell you what learners remember and believe. What people say and what they do often differ, and learners tend to blame themselves for problems the design caused. Watching people attempt real tasks shows the problem directly. Use questions to add context after observation, not to replace it.

## In practice

Review leads put learner testing in the review plan from the start, because recruiting takes longer than running sessions. They agree the tasks with the course owner, so the results are accepted later, and run a practice session with a colleague to catch confusing wording.`,
          keyTerms: [
            { term: "Usability test", definition: "A session in which an individual learner attempts realistic tasks with a product while an observer watches for difficulty." },
            { term: "Pilot", definition: "A trial run of a course, or a large part of it, with a real group under near-real conditions before full launch." },
            { term: "Test task", definition: "A realistic goal given to a participant as a short scenario, with a start point and a success condition." },
            { term: "Test script", definition: "The fixed plan for each session: welcome and consent, background questions, tasks, what to watch for and debrief questions." },
          ],
          exercise: {
            type: "order",
            title: "Plan a learner test",
            prompt: "Put these steps for planning and running a usability test of a course in a sensible order.",
            items: [
              "Get the owner's permission, then agree the purpose statement and the questions the test must answer",
              "Write the tasks and the test script, and pilot them with a colleague",
              "Recruit representative learners and get their informed consent",
              "Run the sessions, one learner at a time",
              "Analyse the observations and log the findings",
            ],
            explain: "Permission comes before any work with the product, and the purpose decides what to test. The piloted tasks come before recruitment so you know which learners you need, and every session uses the final script."
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A team wants to usability test a new online course for care home staff before launch. To save time, the sponsor suggests the five subject experts who wrote the content should click through it and report any problems.",
              prompt: "What is the main weakness of this plan?",
              options: [
                "Five people are too few to find any usability problems in a course.",
                "Experts know the content and terms, so they will miss where new staff struggle.",
                "Clicking through is too loose; the experts need realistic tasks to attempt.",
                "The experts will not have seen the test tasks in advance, so cannot prepare.",
              ],
              answer: 1,
              feedback: [
                "A handful of representative learners per round finds many problems; the issue is who, not how many.",
                "Correct: the testers should match the learners in the purpose statement, not the authors.",
                "Realistic tasks would help, but the testers would still be the wrong people: they already know the answers.",
                "Preparation makes the session even less like a new learner's first attempt, and the testers are still the authors.",
              ],
              explain: "Usability testing needs participants who resemble the real learners. Experts' knowledge hides the difficulties newcomers face.",
            },
            {
              type: "single",
              prompt: "Which is the best task for a usability test of a cycle courier safety course?",
              options: [
                "Click on module 3 and then select the video about junctions.",
                "Tell us whether you like the layout of the course home page.",
                "Read the section on lorries and then explain what it says.",
                "A new route has a busy roundabout. Find what the course advises.",
              ],
              answer: 3,
              feedback: [
                "This is an instruction to follow, so it only tests whether the person can follow instructions.",
                "This asks for an opinion, not an attempt at a realistic task.",
                "This tests comprehension of one section that you have already pointed them to.",
                "Correct: it is a realistic goal, so you see whether learners can find and use the guidance unaided.",
              ],
              explain: "Good test tasks are realistic goals written as scenarios, not step-by-step instructions or requests for opinions.",
            },
          ],
          takeaways: [
            "Learner testing gives direct evidence of where real learners struggle, which expert review can only predict.",
            "A usability test watches individuals attempt tasks; a pilot runs the course with a real group. Use each for its own question.",
            "Write tasks as realistic goals with success conditions, and keep sessions consistent with a test script.",
            "Test with a handful of representative learners per round, with permission, consent and anonymised notes.",
          ],
          resources: [
            { title: "Usability testing (Wikipedia)", url: "https://en.wikipedia.org/wiki/Usability_testing", note: "Background on testing products with representative users" },
            { title: "Pilot experiment (Wikipedia)", url: "https://en.wikipedia.org/wiki/Pilot_experiment", note: "What a small-scale trial run is for" },
          ],
        },
        {
          id: "running-test-sessions",
          title: "Running sessions: think-aloud and observing without leading",
          objectives: [
            "Choose concurrent or retrospective think-aloud for a given part of a course",
            "Rewrite leading prompts as neutral prompts during a test session",
            "Record observations in a log that separates what happened from interpretation",
          ],
          body: `The think-aloud method asks participants to say what they are thinking as they work, so that you hear their expectations, confusions and decisions as they happen. Running think-aloud sessions for a single interactive tutorial is taught in [Interactive Tutorial Authoring](#/course/interactive-tutorial-authoring). This lesson applies the method to reviewing whole lessons and courses, where sessions are longer, tasks span several pages and some parts are assessments.

## Concurrent or retrospective?

| | Concurrent think-aloud | Retrospective think-aloud |
|---|---|---|
| How it works | The participant talks while doing the task | The participant does the task silently, then talks through a recording or their answers afterwards |
| Strength | Captures confusion at the moment it happens | Does not change how the person performs the task |
| Use it for | Navigation, reading instructions, practice activities | Timed or scored assessments, long tasks, sensitive topics |

Talking aloud takes effort and can change how people work. For most course content that is an acceptable cost. For a scored assessment, ask participants to work normally, then replay their screen and ask them to explain each decision.

## Roles in the room

Use two people where you can. The **facilitator** introduces the session, gives tasks and keeps the participant talking. The **note-taker** records what happens, word for word where possible. Remote sessions work well for courses: participants use their own devices and settings, which is closer to real use.

## Observing without leading

The facilitator's hardest job is to say very little. Any hint about where to click or what the right answer is will change what the participant does, and the problem you were there to find disappears. Use neutral prompts.

| Leading prompt | Neutral alternative |
|---|---|
| Did you see the menu at the top? | What are you looking for at the moment? |
| That was confusing, wasn't it? | What did you expect to happen there? |
| Try the Help button. | What would you do now if I weren't here? |
| Do you like the videos? | Tell me about that video. |

When someone asks you a question, hand it back: "What do you think it does?" If a participant is completely stuck and upset, agree a limit in advance, such as three minutes, then help and record that the task needed assistance. Rescue early and you lose the finding; never rescue and you harm the participant.

## Keep an observation log

Write down what happened before you write what you think it means. A simple log keeps the two apart.

| Participant | Task | What happened | Words used | Interpretation |
|---|---|---|---|---|
| P2 | 3 | Scrolled past the steps twice, then opened the glossary | "Where's the bit about what I actually do?" | The steps look like background text |

After each session, the facilitator and note-taker spend ten minutes agreeing the main observations while they are fresh. After all sessions, look for problems seen in more than one participant, and for single serious problems such as a wrong action on a safety step.

## Worked example: a product tutorial

:::example Sessions at Plotwise
Plotwise, a fictional company that makes project-planning software, has an online academy course called "Your first project plan" for new customers. A reviewer runs four remote sessions with new customers who have not yet built a plan.

1. The facilitator welcomes P1, confirms consent to record and repeats that the course is being tested, not her.
2. Task 2 asks P1 to set up task dependencies using the course. P1 says: "It says drag the arrow, but I'm on a laptop trackpad and it keeps letting go." The facilitator stays quiet. The note-taker logs the quote and the time.
3. P1 asks, "Should I use the video instead?" The facilitator replies, "What would you normally do?" P1 opens the video and finds it shows an older version of the screen.
4. In the debrief, P1 says the course was "really clear". The log tells a different story: two failed attempts and an outdated video.

The reviewer reports the log, not the debrief comment. The finding names the lesson, the task, the observed behaviour, the quote and the old interface in the video.
:::

## Misconception: "Helping a struggling participant is the kind thing to do"

It feels rude to watch someone struggle. But every learner who meets that problem after launch will have no one beside them. A short, agreed struggle is what the session is for, and saying so in the welcome makes it easier for everyone. Kindness means a clear explanation, a time limit and thanks, not hints.

## In practice

Reviewers keep the welcome, the tasks and the prompts the same for every participant, and record the device, browser and settings each person used. Recordings and logs use participant codes only.`,
          keyTerms: [
            { term: "Think-aloud method", definition: "Asking participants to say what they are thinking while they work, so observers hear expectations and confusion directly." },
            { term: "Concurrent think-aloud", definition: "Thinking aloud during the task itself." },
            { term: "Retrospective think-aloud", definition: "Doing the task silently, then explaining decisions afterwards, often while watching a recording." },
            { term: "Leading prompt", definition: "A question or comment from the facilitator that suggests what the participant should do, notice or feel." },
          ],
          exercise: {
            type: "classify",
            title: "Neutral or leading?",
            prompt: "During a test of an online induction, a facilitator might say each of these. Sort them into neutral and leading prompts.",
            categories: ["Neutral prompt", "Leading prompt"],
            items: [
              { text: "What are you thinking about right now?", category: "Neutral prompt" },
              { text: "What did you expect would happen when you pressed that?", category: "Neutral prompt" },
              { text: "What would you do next if you were on your own?", category: "Neutral prompt" },
              { text: "Tell me more about what you just said.", category: "Neutral prompt" },
              { text: "Have you noticed the progress bar at the top?", category: "Leading prompt" },
              { text: "That screen is a bit cluttered, isn't it?", category: "Leading prompt" },
              { text: "You might find it easier if you use the menu.", category: "Leading prompt" },
              { text: "Do you agree the quiz was too easy?", category: "Leading prompt" },
            ],
            explain: "Neutral prompts ask about the participant's own thoughts and intentions. Leading prompts point to a feature, suggest an action or invite agreement with the facilitator's opinion.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "You are testing a course for trainee driving instructors. The final part is a timed, scored hazard-perception quiz. You want to know why some test participants choose wrong answers.",
              prompt: "How should you run this part of the session?",
              options: [
                "Ask them to think aloud throughout the quiz, and remind them to keep talking.",
                "Leave the quiz out and test it later, once the content screens are fixed.",
                "Let them take it silently, then replay it and ask about each choice.",
                "Pause the timer after each question and ask whether they found it difficult.",
              ],
              answer: 2,
              feedback: [
                "Talking aloud during a timed, scored task can change how people perform, which distorts the results.",
                "Assessments are often where learners struggle most, so leaving them out misses the problems you most need to see.",
                "Correct: retrospective think-aloud keeps the timed task realistic and still reveals the reasoning.",
                "Pausing changes the timed conditions, and a yes-or-no question about difficulty explains little.",
              ],
              explain: "Use retrospective think-aloud for timed or scored tasks, so that talking does not change the performance you are studying.",
            },
            {
              type: "single",
              prompt: "A participant asks, \"Is the answer in the video or the text?\" What is the best reply?",
              options: [
                "\"Where do you think it would be?\"",
                "\"It's in the text, just below the video.\"",
                "\"Most people find it in the video.\"",
                "\"I can't answer questions in a test.\"",
              ],
              answer: 0,
              feedback: [
                "Correct: handing the question back keeps the participant's own reasoning visible without hinting.",
                "This gives the answer away, so you lose the finding about where learners look.",
                "This hints at the answer and adds social pressure.",
                "This is unfriendly and gives you no information; handing the question back is better.",
              ],
              explain: "Hand questions back to the participant. Their answer shows what they expect, which is exactly what you are testing.",
            },
          ],
          takeaways: [
            "Use concurrent think-aloud for most content and retrospective think-aloud for timed or scored tasks.",
            "Facilitators use neutral prompts, hand questions back and agree a time limit before helping.",
            "Log what happened and the participant's words separately from your interpretation.",
            "Report what you observed, even when it contradicts what participants say in the debrief.",
          ],
          resources: [
            { title: "Thinking Aloud: The #1 Usability Tool (Nielsen Norman Group)", url: "https://www.nngroup.com/articles/thinking-aloud-the-1-usability-tool/", note: "A practical introduction to running think-aloud tests" },
            { title: "Think aloud protocol (Wikipedia)", url: "https://en.wikipedia.org/wiki/Think_aloud_protocol", note: "Concurrent and retrospective think-aloud" },
          ],
        },
        {
          id: "heuristics-and-analytics",
          title: "Heuristic reviews and learning analytics",
          objectives: [
            "Apply usability heuristics to a learning product and record findings against them",
            "Interpret completion, drop-off and item difficulty data as signals for further investigation",
            "Explain the limits of learning analytics and combine them with other review evidence",
          ],
          body: `Learner testing is the strongest evidence of usability, but it takes time to arrange. Two other sources are faster: experts inspecting the product against usability principles, and data the platform already collects. Both are useful, and both are easy to over-read.

## Heuristic evaluation

In a **heuristic evaluation**, a few reviewers inspect a product separately against a short list of usability principles, then merge their findings. The best-known list is Jakob Nielsen's ten usability heuristics. They were written for software interfaces, but several translate directly to courses.

| Heuristic | What it looks like in a learning product |
|---|---|
| Visibility of system status | Learners can see their progress, what is complete and whether their answers were saved |
| Match between the system and the real world | Language, examples and screens come from learners' real work, not the author's jargon |
| User control and freedom | Learners can go back, leave and resume, and review feedback after an activity |
| Consistency and standards | The same buttons, icons and terms mean the same thing throughout |
| Error prevention | Instructions come before activities, and learners confirm before submitting an assessment |
| Recognition rather than recall | Information needed for a question, such as case details, is visible while answering |
| Help and documentation | Reference material and help are easy to find, during and after the course |

Record each finding with the heuristic it relates to, its location and what happens, just as you would any other finding. Heuristic reviews are cheap and catch many problems before learners see them. They are still predictions. A heuristic finding that learners do not actually stumble on may matter less than it looked, which is why heuristic review comes before learner testing, not instead of it.

## Learning analytics as a signal

Most platforms record what learners do. Treat this data as a signal that tells you where to look.

| Measure | What it can suggest | What it cannot tell you |
|---|---|---|
| Completion rate | Whether learners finish | Whether they learned anything |
| Drop-off point | Where learners stop | Why they stopped: boredom, a bug, a phone call or finishing what they needed |
| Time on page | Pages that take much longer or shorter than expected | Whether the time was spent reading, stuck or away |
| Item difficulty | The proportion of learners who answer a question correctly | Whether a hard item is badly written, wrongly keyed or testing something not taught |
| Attempts per activity | Activities that many learners repeat | Whether repeats show struggle or healthy practice |

Item difficulty is calculated as the number of learners who answered correctly divided by the number who answered. Decide with your team what range you expect for each kind of item, and investigate items far outside it.

## Worked example: a pre-course module

:::example Analytics at Kilnworth Coding Bootcamp
Kilnworth Coding Bootcamp, a fictional training provider, gives students an online pre-course module before the bootcamp starts. Two signals stand out in the platform data.

| Signal | Data | Investigation | Finding |
|---|---|---|---|
| Drop-off | Many students stop at lesson 3 | A reviewer opens lesson 3 and finds a 25-minute video with no chapters | Split the video, add chapters and a summary |
| Item difficulty | Quiz item 4 has a proportion correct of 0.31; the other items range from 0.70 to 0.92 | The reviewer checks the key, the wording and the lessons | The item tests loops, which the module teaches in the next lesson |

Neither finding came from the data alone. The data pointed to two places; a person looked and found the cause.
:::

## Misconception: "The data speaks for itself"

Numbers look objective, so they are easy to over-trust. A high completion rate can mean a course is good, or that learners click through a compulsory module without reading. A drop-off can mean a problem, or that learners got what they needed. Data shows where and how many. It rarely shows why. Use it to choose what to inspect and whom to ask, then confirm with a heuristic review or a learner test.

Learning data is also personal data. Use aggregated figures for reviews, check what learners were told about how their data is used, and see [Privacy Aware Learning Analytics](#/course/privacy-aware-learning-analytics) for how to handle it responsibly.

## In practice

Reviewers combine the three sources. Analytics show where to look, a heuristic review suggests what might be wrong, and a small learner test confirms which problems really affect learners. Findings supported by more than one source go to the top of the issue log.`,
          keyTerms: [
            { term: "Heuristic evaluation", definition: "An inspection in which reviewers check a product against a short list of usability principles, working separately and then merging findings." },
            { term: "Learning analytics", definition: "Data about learners' activity, such as completion, time and responses, used to understand and improve learning." },
            { term: "Drop-off point", definition: "The place in a course where many learners stop and do not continue." },
            { term: "Item difficulty", definition: "The proportion of learners who answer a question correctly: correct responses divided by all responses." },
          ],
          exercise: {
            type: "classify",
            title: "Which method fits the question?",
            prompt: "A review lead has eight questions about an online course. Sort each one by the method best placed to answer it first.",
            categories: ["Heuristic review", "Learner test", "Learning analytics"],
            items: [
              { text: "Do the same buttons and terms appear consistently on every page?", category: "Heuristic review" },
              { text: "Can learners see which activities they have already completed?", category: "Heuristic review" },
              { text: "Are learners asked to confirm before submitting the final assessment?", category: "Heuristic review" },
              { text: "Why do new staff go to the glossary instead of the procedure steps?", category: "Learner test" },
              { text: "Can a new volunteer find the safety checklist on their own phone?", category: "Learner test" },
              { text: "What do learners expect to happen when they press Check answer?", category: "Learner test" },
              { text: "At which lesson do most learners stop?", category: "Learning analytics" },
              { text: "Which quiz items do far fewer learners answer correctly than the rest?", category: "Learning analytics" },
            ],
            explain: "Heuristic reviews check a product against principles without learners. Learner tests show what real learners do and why. Analytics show where and how many across all learners, but not why.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "Platform data for a mandatory data protection course shows a completion rate close to 100 per cent. The sponsor says this proves the course works and no review is needed.",
              prompt: "What is the best response?",
              options: [
                "Agree, because completion is the most reliable measure of course quality.",
                "Explain that completion shows learners finished, not that they learned or apply it.",
                "Suggest removing the completion requirement to get a more honest rate.",
                "Agree, but ask the platform team to also report the average time learners spend on each page.",
              ],
              answer: 1,
              feedback: [
                "Completion of a mandatory course says little about learning; learners can click through without reading.",
                "Correct: completion is a signal about finishing, and other evidence is needed for learning and behaviour.",
                "Changing the requirement does not answer the question of whether learners learn anything.",
                "Time on page is another activity signal; it still does not show learning.",
              ],
              explain: "Analytics show what learners did on the platform. Evidence of learning and behaviour needs other methods, covered in the next module.",
            },
            {
              type: "fill",
              prompt: "In a quiz, 12 of 40 learners answer item 6 correctly. Its item difficulty, as a proportion correct, is ____.",
              accept: ["0.3", "0.30", ".3", "30%", "30 per cent"],
              explain: "Item difficulty is correct responses divided by all responses: 12 ÷ 40 = 0.3.",
            },
          ],
          takeaways: [
            "Heuristic evaluation checks a product against usability principles; adapt them to learning content and treat results as predictions.",
            "Analytics such as completion, drop-off and item difficulty show where to look, not why.",
            "Investigate outlying items and drop-off points by inspecting the content, then confirm with learners.",
            "Use aggregated data, respect what learners were told about their data, and combine sources before ranking findings.",
          ],
          resources: [
            { title: "10 Usability Heuristics for User Interface Design (Nielsen Norman Group)", url: "https://www.nngroup.com/articles/ten-usability-heuristics/", note: "Jakob Nielsen's ten heuristics with explanations" },
            { title: "Heuristic evaluation (Wikipedia)", url: "https://en.wikipedia.org/wiki/Heuristic_evaluation", note: "How heuristic evaluations are run and their limits" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario:
              "A bank is about to launch a blended course for new branch staff. Usability testing has fixed the main navigation problems. The sponsor now wants to know whether a whole cohort can complete the online parts within the two hours the rota allows, and whether the facilitator guide works.",
            prompt: "What should the review team run next?",
            options: [
              "Another round of usability tests with three new participants.",
              "A heuristic evaluation of the online parts by two reviewers.",
              "A survey of the subject experts who wrote the course.",
              "A pilot with one real cohort under near-real conditions.",
            ],
            answer: 3,
            feedback: [
              "Individual sessions in a quiet room will not show whether a cohort fits the rota or whether the facilitator guide works.",
              "A heuristic review predicts usability problems; it cannot test timings or facilitation.",
              "The authors' views cannot show how a cohort experiences the course.",
              "Correct: a pilot tests the whole course with a real group, including timings and facilitation.",
            ],
            explain: "Usability tests find where individuals struggle. Pilots test whether the whole course works under near-real conditions.",
          },
          {
            type: "multi",
            prompt: "A reviewer is recruiting participants for a usability test of an online induction for new hospital porters. Which choices are sound? Select all that apply.",
            options: [
              "Include porters who have not yet taken the induction",
              "Use the induction's authors, because they can explain any problems they find",
              "Ask participants to use the phones or shared tablets they would really use",
              "Refer to participants by code, such as P1, in notes and the report",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Yes: participants should match the real learners, who are new to the content.",
              "No: authors know the content and cannot show where newcomers struggle.",
              "Yes: real devices reveal problems a desktop in a meeting room would hide.",
              "Yes: anonymised notes protect participants and keep the focus on the product.",
            ],
            explain: "Recruit people who match the purpose statement's learners, test in realistic conditions, and anonymise records.",
          },
          {
            type: "order",
            prompt: "Put the parts of a usability test session in order.",
            items: [
              "Welcome the participant, explain the purpose and confirm consent",
              "Ask two or three background questions",
              "Give each task in turn while the participant thinks aloud",
              "Ask open debrief questions about the experience",
              "Thank the participant and explain what happens to their data",
            ],
            explain: "Consent comes first, background questions warm up the session, tasks are the core, the debrief follows the tasks so it cannot influence them, and the close explains data handling.",
          },
          {
            type: "single",
            prompt: "During a test, a participant hesitates for a long time on a quiz screen. Which facilitator prompt is neutral?",
            options: [
              "\"The answer options are a bit confusing, aren't they?\"",
              "\"Have you tried scrolling down to the Submit button?\"",
              "\"What are you thinking about at the moment?\"",
              "\"Don't worry, most people find this one easy.\"",
            ],
            answer: 2,
            feedback: [
              "This invites agreement with the facilitator's opinion.",
              "This points to the solution, so you lose the finding.",
              "Correct: it asks for the participant's own thoughts without hinting.",
              "This adds pressure and says nothing useful about the problem.",
            ],
            explain: "Neutral prompts ask about the participant's thoughts or expectations without pointing to features or suggesting feelings.",
          },
          {
            type: "fill",
            prompt: "In a usability test, a participant attempts realistic ____ written as goals, such as \"Find out what to do if a client is allergic to an item\".",
            accept: ["tasks", "task", "test tasks"],
            explain: "Usability tests are built around tasks: realistic goals with a start point and a success condition.",
          },
          {
            type: "scenario",
            scenario:
              "Platform data shows that quiz item 7 in a food safety course has a proportion correct of 0.25, while every other item is between 0.75 and 0.95.",
            prompt: "What should the reviewer do first?",
            options: [
              "Delete item 7, because it is clearly too difficult for learners.",
              "Check the item's key, wording and whether the course teaches what it tests.",
              "Report that learners have not understood the food safety content.",
              "Leave it, because one difficult item makes the quiz more challenging.",
            ],
            answer: 1,
            feedback: [
              "Deleting it before investigating may remove a valid item or hide a teaching gap.",
              "Correct: an outlying item is a signal; inspecting it finds whether the item, the key or the teaching is at fault.",
              "The data cannot show that; the item itself may be faulty.",
              "An outlier this far from the rest needs investigation before you decide.",
            ],
            explain: "Item difficulty is a signal. Inspect the key, the wording and the alignment with the teaching before drawing conclusions.",
          },
        ],
      },
    },
    {
      id: "evaluation-models",
      title: "Evaluation models",
      summary: "Use Kirkpatrick's four levels to plan what evidence of effectiveness to collect, plan evaluation backwards from the results you need, and separate formative from summative evaluation of a course.",
      lessons: [
        {
          id: "kirkpatricks-four-levels",
          title: "Kirkpatrick's four levels",
          objectives: [
            "Describe what each of Kirkpatrick's four levels measures and give typical evidence for each",
            "Classify evaluation evidence by Kirkpatrick level",
            "Explain why reaction data is not evidence of learning and why higher levels are harder to evidence",
          ],
          body: `A review judges a learning product against standards before and after launch. Evaluation asks a different question: what happened when people used it? The most widely used framework for that question in workplace learning is Donald Kirkpatrick's four levels. It gives teams a shared vocabulary for the effectiveness dimension of quality, and it makes visible how much, or how little, a typical evaluation actually shows.

## The four levels

| Level | What it measures | Typical evidence | When it is collected |
|---|---|---|---|
| 1 Reaction | How learners responded: whether they found it relevant, engaging and usable | End-of-course questionnaires, comments, facilitator notes | During or straight after the course |
| 2 Learning | Whether learners gained the intended knowledge, skills and attitudes | Assessments aligned to the outcomes, practical demonstrations, before-and-after tests | At the end of the course, sometimes also before it |
| 3 Behaviour | Whether learners apply what they learned in their work | Observation, workplace records, manager checklists, work samples, follow-up interviews | Weeks or months after the course |
| 4 Results | Whether the organisational outcomes the course was meant to influence changed | Error rates, complaints, incidents, quality audits, productivity measures, compared with a baseline | Months after the course |

Each level answers a different question, and none can stand in for another. Learners can learn without enjoying a course, and they can pass a test and still not change what they do at work, for example because their manager, tools or workload get in the way. The levels describe kinds of evidence, not a guaranteed chain of cause and effect.

## Why higher levels are harder

Most evaluations stop at levels 1 and 2. That is not because nobody cares about behaviour and results. Higher levels are genuinely harder to evidence:

- **Time.** Behaviour and results take weeks or months to show, long after the project team has moved on.
- **Access.** The data often belongs to another department, and may be personal data.
- **Other causes.** New equipment, staffing changes and seasonal patterns all affect results, so a change cannot simply be credited to the course.
- **Cost.** Observing people at work or analysing operational data takes time and skill.

These are reasons to plan level 3 and 4 evidence from the start, not reasons to skip them. The next lesson shows how.

## Worked example: onboarding ward clerks

:::example Evaluation at Calderbank General Hospital
Calderbank General Hospital, a fictional NHS-style hospital, has a new onboarding course for ward clerks on registering admissions in the patient administration system. Registration errors delay treatment and billing, and the course exists to reduce them.

| Level | Evidence the evaluation lead plans |
|---|---|
| 1 Reaction | Three questions at the end: which task will you do first, what felt least like your real ward, what would stop you using this |
| 2 Learning | Each clerk registers five realistic admissions in a training copy of the system, checked against a list of required fields |
| 3 Behaviour | Ward managers check a sample of each new clerk's real registrations in weeks two and six |
| 4 Results | The monthly rate of registration errors for new clerks, compared with the same months last year |
:::

## Misconception: "Learners loved it, so it worked"

High satisfaction scores are pleasant to report and easy to collect, so they are often presented as proof of effectiveness. They are level 1 evidence. They show how learners felt, not what they can do. People can enjoy a course and learn little, and effortful practice can feel harder than passive reading while teaching more. Use reaction data for what it does well: spotting relevance problems, barriers and practical issues. Ask questions learners can answer usefully, such as "Which part will you use first?", rather than "Rate this course from 1 to 5".

## In practice

Evaluation leads label every piece of evidence with its level in reports, so that nobody reads a satisfaction score as a learning result. When a sponsor asks "Did it work?", they first ask "Work for what?", and point to the level that answers the sponsor's real question.`,
          keyTerms: [
            { term: "Reaction (level 1)", definition: "How learners responded to the training, such as relevance, engagement and satisfaction." },
            { term: "Learning (level 2)", definition: "Whether learners gained the intended knowledge, skills and attitudes." },
            { term: "Behaviour (level 3)", definition: "Whether learners apply what they learned in their work." },
            { term: "Results (level 4)", definition: "Whether the organisational outcomes the training was meant to influence changed." },
          ],
          exercise: {
            type: "classify",
            title: "Which level is this evidence?",
            prompt: "An evaluation of a customer complaints course for broadband installation engineers collects the evidence below. Sort each item by Kirkpatrick level.",
            categories: ["1 Reaction", "2 Learning", "3 Behaviour", "4 Results"],
            items: [
              { text: "Most learners say the role-plays felt like real calls", category: "1 Reaction" },
              { text: "Learners rate how relevant each module is to their job", category: "1 Reaction" },
              { text: "Learners resolve a complex complaint in a scored role-play at the end of the course", category: "2 Learning" },
              { text: "Scores on a complaints-procedure test rise from before to after the course", category: "2 Learning" },
              { text: "Supervisors observe staff using the agreed apology steps on real visits two months later", category: "3 Behaviour" },
              { text: "A sample of complaint records shows staff now log the agreed fix date", category: "3 Behaviour" },
              { text: "Complaints escalated to the ombudsman fall compared with the previous year", category: "4 Results" },
              { text: "Repeat engineer visits for the same fault drop after the rollout", category: "4 Results" },
            ],
            explain: "Reaction is how learners felt, learning is what they can show at the end of the course, behaviour is what they do at work afterwards, and results are changes in organisational measures.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A sponsor presents a new leadership course to the board as a success because participants rated it 4.7 out of 5 and every comment was positive. No other evidence has been collected.",
              prompt: "What is the most accurate way to describe this evidence?",
              options: [
                "Level 1: participants valued it; it shows nothing yet on learning or behaviour.",
                "Level 2 evidence: high ratings show that participants learned the content well.",
                "Level 3 evidence: positive comments show that the leaders are now managing their teams differently.",
                "Level 4 evidence: the ratings show the course has improved the organisation.",
              ],
              answer: 0,
              feedback: [
                "Correct: ratings and comments are reaction data, useful but not evidence of learning or change.",
                "Ratings show how people felt, not what they can do; level 2 needs an assessment of learning.",
                "Behaviour needs evidence from the workplace after the course.",
                "Results need organisational measures compared with a baseline.",
              ],
              explain: "Satisfaction ratings are level 1. Claims about learning, behaviour or results need evidence at those levels.",
            },
            {
              type: "single",
              prompt: "Which is level 3 evidence for a course on safe manual handling for nursery staff?",
              options: [
                "Staff say the course was relevant, practical and well presented",
                "Staff correctly demonstrate a safe lift at the end of the session",
                "Staff injury reports fall over the following year",
                "Room leaders see staff lifting safely at work weeks later",
              ],
              answer: 3,
              feedback: [
                "This is reaction: how staff felt about the course.",
                "A demonstration at the end of the session is learning, shown in training conditions.",
                "Injury rates are an organisational result, level 4.",
                "Correct: observing the behaviour on the job, after the course, is level 3.",
              ],
              explain: "Level 3 is behaviour at work after the course, not performance in the training room.",
            },
          ],
          takeaways: [
            "Kirkpatrick's four levels are reaction, learning, behaviour and results; each answers a different question.",
            "Higher levels take longer, need data from elsewhere and are affected by other causes, so plan them early.",
            "Satisfaction is level 1 evidence about how learners felt, not evidence that they learned anything.",
            "Label every piece of evidence with its level so nobody over-reads it.",
          ],
          resources: [
            { title: "Donald Kirkpatrick (Wikipedia)", url: "https://en.wikipedia.org/wiki/Donald_Kirkpatrick", note: "The author of the four-level model" },
          ],
        },
        {
          id: "planning-evaluation-backwards",
          title: "Planning evaluation backwards from results",
          objectives: [
            "Construct an evaluation plan that starts from the results the organisation needs",
            "Specify an indicator, source, timing and owner for each level of evidence",
            "Report results as evidence of contribution, naming other factors, rather than as proof of cause",
          ],
          body: `Evidence is collected from level 1 upwards: reactions first, results last. Plans work best the other way round. If you start from the results the organisation needs, every earlier level of evidence has a reason to exist, and you find out early whether the data you will need actually exists.

## Four planning questions

1. **Results.** What organisational measure is this course meant to change? What is its current value, and who holds the data?
2. **Behaviour.** What must people do differently at work for that measure to move? What else, such as tools, time or managers' support, must be in place?
3. **Learning.** What must learners be able to do at the end of the course to make those behaviours possible? This is where the course outcomes and assessment come in.
4. **Reaction.** What do you need to hear from learners to spot problems early, such as relevance, confidence and barriers?

Asking these questions in the analysis phase often changes the course itself. If the behaviour depends on a tool learners do not have, no course will fix it, and the sponsor needs to know now.

## An evaluation plan template

| Level | Evaluation question | Indicator | Source and method | Timing | Owner |
|---|---|---|---|---|---|
| 4 Results | | | | | |
| 3 Behaviour | | | | | |
| 2 Learning | | | | | |
| 1 Reaction | | | | | |

Fill it from the top. An **indicator** is the specific measure you will look at, such as "returns per 100 sales", not a general aim such as "better service".

## Baselines and other causes

A result means little without a **baseline**: the value of the measure before the course. Collect it before launch, ideally over several months, because many measures vary by season. Where the course is rolled out in stages, sites that start later can act as a rough comparison. Neither makes the evaluation an experiment, but both make the story more credible.

Name the other things that could have changed the measure. Then report what the evidence supports: that results moved in the expected direction, at the same time as the expected behaviour, alongside the other factors you know about. This is a claim of **contribution**, not proof that the course alone caused the change, and sponsors trust it more because it is honest.

Kirkpatrick's is not the only evaluation model. Others add stages or shift the emphasis, but the habit this lesson teaches applies to all of them: decide in advance what evidence you need, from whom and when.

## Worked example: advice at a garden centre

:::example Planning at Oakhollow Garden Centres
Oakhollow Garden Centres, a fictional chain, is building a short course for seasonal staff on giving plant-care advice. The sponsor's concern is plants returned because they died soon after purchase.

| Level | Evaluation question | Indicator | Source and method | Timing | Owner |
|---|---|---|---|---|---|
| 4 Results | Do fewer plants come back? | Plant returns within 30 days per 100 plants sold | Till system report, compared with the same months last year | Monthly from launch | Retail operations |
| 3 Behaviour | Do staff ask about the customer's garden before recommending? | Proportion of observed conversations that include the three agreed questions | Supervisor observation, five conversations per person | Weeks 3 and 8 | Store supervisors |
| 2 Learning | Can staff match plants to conditions? | Score on a ten-case scenario quiz | End-of-course assessment | End of course | Learning team |
| 1 Reaction | Do staff feel ready, and what gets in the way? | Confidence rating and free-text barriers | Two-question survey | End of course | Learning team |

The planning conversation reveals that stores have no plant-care leaflets to back up spoken advice, which the sponsor adds to the project.
:::

## Misconception: "Evaluation is something you do after launch"

If evaluation starts after launch, there is no baseline, the data you need was never collected, and nobody agreed what success means. The result is usually a satisfaction survey, because it is all that is left. Evaluation planning belongs in analysis and design, next to the outcomes.

## In practice

Evaluation leads agree the plan with the sponsor and the data owners before development starts. They keep it to one page, and they schedule the level 3 and 4 checks in the owners' calendars, because those checks fall due long after the project team has moved on.`,
          keyTerms: [
            { term: "Evaluation plan", definition: "A record of the evaluation questions, indicators, sources, timing and owners for each level of evidence." },
            { term: "Indicator", definition: "The specific measure an evaluation looks at to answer a question, such as returns per 100 sales." },
            { term: "Baseline", definition: "The value of an indicator before the course, used for comparison afterwards." },
            { term: "Contribution claim", definition: "A report that evidence is consistent with the course having helped produce a change, alongside other known factors." },
          ],
          exercise: {
            type: "reflect",
            title: "Draft an evaluation plan",
            prompt:
              "Choose a course or learning resource you know. Using the template in this lesson, fill in all four rows, starting with level 4. Then list two other factors that could change your level 4 indicator, and say how you would collect a baseline.",
            guidance: `A strong answer:

- Starts from a real organisational measure at level 4, with an indicator specific enough to count, a data owner and a plan for a baseline.
- Names an observable workplace behaviour at level 3 that plausibly drives the level 4 measure, with a realistic source such as observation or records, and a time after the course.
- Links level 2 to the course's outcomes and assessment, not to a satisfaction question.
- Uses level 1 for relevance, confidence or barriers, with questions learners can answer usefully.
- Gives every row an owner and a timing, including dates well after launch for levels 3 and 4.
- Names at least two other plausible causes of change in the level 4 measure, and describes the claim as contribution rather than proof.`,
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A sponsor asks you to design an evaluation for a new course on age-checking at the till for a chain of convenience stores, meant to reduce failed test purchases. The course will launch in six weeks. Nobody knows the current failure rate.",
              prompt: "What should you do first?",
              options: [
                "Write the end-of-course satisfaction survey, because it is quickest to prepare.",
                "Wait until after launch and then decide what to measure based on what changed.",
                "Agree the level 4 indicator and its owner, and start a baseline now.",
                "Design a final quiz and treat high quiz scores as proof that errors will fall.",
              ],
              answer: 2,
              feedback: [
                "Starting with level 1 leaves the sponsor's real question unanswered.",
                "Without a baseline collected before launch, you cannot show change afterwards.",
                "Correct: plan backwards from results, and the missing baseline is the urgent gap.",
                "A quiz is level 2 evidence; it does not show that failures at the till will fall.",
              ],
              explain: "Plan from level 4 down, and collect the baseline before launch, because it cannot be recovered later.",
            },
            {
              type: "single",
              prompt: "Complaints fell after a customer service course, but a new booking system launched in the same month. Which report wording is most defensible?",
              options: [
                "The course probably contributed, alongside the new booking system.",
                "The course caused complaints to fall, as the timing of the drop clearly shows.",
                "Nothing can be concluded, so the evaluation should not be reported at all.",
                "The new booking system caused the fall, so the course had no effect.",
              ],
              answer: 0,
              feedback: [
                "Correct: it claims contribution and names the other factor, without claiming proof. Evidence of changed behaviour would strengthen it.",
                "Timing alone cannot separate the course from the new system.",
                "Honest, qualified evidence is still useful to the sponsor.",
                "This makes the opposite unsupported claim; both may have contributed.",
              ],
              explain: "Report contribution: what changed, the behaviour that supports a link to the course, and the other factors that could explain it.",
            },
          ],
          takeaways: [
            "Collect evidence from level 1 upwards, but plan it from level 4 down.",
            "For each level, record a question, a specific indicator, a source, timing and an owner.",
            "Collect baselines before launch, and name other factors that could change the results.",
            "Report contribution, not proof, and start evaluation planning in analysis and design.",
          ],
          resources: [
            { title: "Program evaluation (Wikipedia)", url: "https://en.wikipedia.org/wiki/Program_evaluation", note: "Planning evaluations of programmes and their outcomes" },
          ],
        },
        {
          id: "formative-and-summative-evaluation",
          title: "Formative and summative evaluation of a course",
          objectives: [
            "Distinguish formative from summative evaluation of a course by the decision each informs",
            "Match evaluation questions and methods to the decision they support",
            "Plan an evaluation that combines several kinds of evidence and protects participants",
          ],
          body: `The words formative and summative are familiar from assessment of learners, which is taught in [Aligning Practice and Assessment](#/course/aligning-practice-and-assessment). Here they describe evaluation of the course itself. The difference lies in the decision the evidence serves.

## Two purposes

| | Formative evaluation | Summative evaluation |
|---|---|---|
| Purpose | Improve the course | Judge the course's worth and decide its future |
| Typical timing | During development and early runs | Once the course is stable and has run for a while |
| Typical methods | Expert reviews, learner tests, pilots, early analytics, facilitator debriefs | Evidence across Kirkpatrick's levels, costs, comparison with alternatives |
| Who uses it | Designers and developers | Sponsors and decision makers |
| Decision it informs | What to change next | Continue, extend, revise substantially or retire |

Most of this course so far has been formative: rubric reviews, accessibility checks and learner tests all exist to improve the product. Summative evaluation asks a harder question that sponsors care about: was it worth it, and should we keep doing it?

## Start from the decision

Write the decision the evaluation serves at the top of the plan. "Decide by June whether to roll the course out to all regions" leads to different questions and evidence from "find the three biggest problems before the second cohort". Evaluation questions should follow from the decision.

| Decision | Evaluation question | Type |
|---|---|---|
| What to fix before cohort two | Where do learners struggle in the online units? | Formative |
| Whether to roll out to all regions | Did behaviour and results improve in the pilot regions, and at what cost? | Summative |
| Whether to retire the classroom version | Do learners on the online version reach the same outcomes? | Summative |
| How to improve the facilitator guide | Which activities ran over time, and why? | Formative |

## Programme evaluation

Course evaluation is part of a wider field called **programme evaluation**, which asks whether a programme is needed, whether it is delivered as planned, whether it achieves its intended outcomes and whether it is worth its cost. The question "was it delivered as planned?" is easy to forget. If half the sites skipped the practice sessions, poor results say more about delivery than about design.

## Worked example: a science unit

:::example Evaluation at Thornleigh Academy
Thornleigh Academy, a fictional secondary school, has redesigned its Year 9 unit on electricity around practical investigations. The head of science plans both kinds of evaluation.

**Formative, in the first term.** Teachers record which lessons ran over time. Each week, pupils complete a two-question exit ticket. A colleague observes two lessons. After three weeks, teachers notice that pupils confuse current and voltage in the same circuit diagram, and add a short worked example before the second investigation.

**Summative, at the end of the year.** The decision is whether all science teachers will use the unit next year. Evidence includes end-of-unit assessment results compared with last year's, with a note that the two cohorts differ; samples of pupils' investigation write-ups; teachers' views on workload; and whether every class actually did the investigations. Two classes skipped one investigation because equipment was missing, so their results are reported separately.
:::

## Misconception: "Formative and summative are about timing"

Timing is a clue, not the definition. End-of-course data used to improve the next run is formative. An early pilot can be summative if its purpose is to decide whether to proceed at all. Ask what decision the evidence will inform.

## In practice

Evaluation leads involve the people who will act on the findings when they write the questions, which makes the results far more likely to be used. They get informed consent for interviews and observations, report data in aggregate, and tell participants how the findings will be used. Summative reports state their limits plainly: cohort differences, missing data and delivery problems.`,
          keyTerms: [
            { term: "Formative evaluation", definition: "Evaluation of a course carried out to improve it, typically during development and early runs." },
            { term: "Summative evaluation", definition: "Evaluation of a course carried out to judge its worth and inform a decision about its future." },
            { term: "Programme evaluation", definition: "The wider field of evaluating programmes: their need, delivery, outcomes and value." },
          ],
          exercise: {
            type: "classify",
            title: "Formative or summative evaluation?",
            prompt: "Sort each evaluation activity by its main purpose.",
            categories: ["Formative evaluation", "Summative evaluation"],
            items: [
              { text: "Watching five learners attempt the draft modules to find navigation problems", category: "Formative evaluation" },
              { text: "Reading facilitator notes after cohort one to decide what to change for cohort two", category: "Formative evaluation" },
              { text: "Checking early quiz data to find items that need rewording", category: "Formative evaluation" },
              { text: "An expert review of the beta release against the team's rubric", category: "Formative evaluation" },
              { text: "Comparing results and costs across regions to decide whether to extend the course nationally", category: "Summative evaluation" },
              { text: "A year-end report to the board on whether the course should continue to be funded", category: "Summative evaluation" },
              { text: "Deciding whether to retire the classroom version by comparing outcomes with the online version", category: "Summative evaluation" },
              { text: "An external evaluation commissioned to judge whether a funded programme met its aims", category: "Summative evaluation" },
            ],
            explain: "Formative evaluation feeds improvements to the course. Summative evaluation informs decisions about the course's worth and future.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A charity collects end-of-course feedback and assessment results from its first volunteer cohort. The training manager uses them to rewrite two confusing activities before the second cohort starts.",
              prompt: "What kind of evaluation is this?",
              options: [
                "Summative, because the data was collected at the end of the course.",
                "Formative, because the evidence is being used to improve the course.",
                "Summative, because it includes assessment results as well as feedback.",
                "Neither, because evaluation needs evidence at all four Kirkpatrick levels.",
              ],
              answer: 1,
              feedback: [
                "Timing is a clue, not the definition; the use decides the type.",
                "Correct: the evidence informs changes to the course, which makes it formative.",
                "Assessment results can serve either purpose; what matters is the decision they inform.",
                "Evaluation can use any level of evidence; it does not need all four.",
              ],
              explain: "Formative or summative depends on the decision the evidence serves, not on when it was collected.",
            },
            {
              type: "single",
              prompt: "A summative evaluation finds poor results at sites where staff skipped the practice sessions. Which question has the evaluation team failed to plan for?",
              options: [
                "Whether learners enjoyed the course",
                "Whether the course was worth its cost",
                "Whether the outcomes were measurable",
                "Whether the course was delivered as planned",
              ],
              answer: 3,
              feedback: [
                "Reaction data would not explain the difference between sites.",
                "Cost matters, but the problem here is that the design was not delivered.",
                "Measurable outcomes are needed, but they do not explain the site differences.",
                "Correct: checking delivery shows whether poor results reflect the design or the way it was run.",
              ],
              explain: "Programme evaluation asks whether a programme was delivered as planned, so that results are not wrongly blamed on the design.",
            },
          ],
          takeaways: [
            "Formative evaluation improves a course; summative evaluation judges its worth and informs decisions about its future.",
            "The decision the evidence serves defines the type, not the timing.",
            "Write the decision at the top of the plan, and let evaluation questions follow from it.",
            "Check whether the course was delivered as planned before blaming or crediting the design.",
          ],
          resources: [
            { title: "Program evaluation (Wikipedia)", url: "https://en.wikipedia.org/wiki/Program_evaluation", note: "Needs, process, outcome and efficiency evaluation" },
            { title: "Formative assessment (Wikipedia)", url: "https://en.wikipedia.org/wiki/Formative_assessment", note: "The formative idea as applied to learners, for comparison" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "A course for new retail stock assistants ends with a scored practical where each person sets up a display to the planogram. Which Kirkpatrick level does this evidence belong to?",
            options: [
              "Level 2, learning",
              "Level 1, reaction",
              "Level 3, behaviour",
              "Level 4, results",
            ],
            answer: 0,
            feedback: [
              "Correct: a scored practical at the end of the course shows what learners can do in training conditions.",
              "Reaction is how learners felt about the course.",
              "Behaviour is what they do at work afterwards, not in the course.",
              "Results are changes in organisational measures, such as sales or audit scores.",
            ],
            explain: "Performance shown at the end of the course is level 2. Level 3 needs evidence from the job afterwards.",
          },
          {
            type: "scenario",
            scenario:
              "A sponsor wants to know whether a new course for dental reception teams has reduced missed appointments. The evaluation so far consists of an end-of-course survey and a final quiz, both with high scores.",
            prompt: "What is the most accurate summary for the sponsor?",
            options: [
              "The course has reduced missed appointments, because both the survey and quiz scores are high.",
              "Nothing useful has been learned, so the evaluation should start again.",
              "The quiz proves staff now confirm appointments correctly at work.",
              "They liked it and passed; missed appointments aren't measured yet.",
            ],
            answer: 3,
            feedback: [
              "Reaction and learning scores do not show a change in missed appointments.",
              "Levels 1 and 2 evidence is useful; it just does not answer this question.",
              "The quiz shows learning in the course, not behaviour at work.",
              "Correct: it states what the evidence shows and the gap between it and the sponsor's question.",
            ],
            explain: "Match claims to levels. The sponsor's question is about results, which needs a level 4 indicator compared with a baseline.",
          },
          {
            type: "multi",
            prompt: "Which are genuine reasons why level 3 and 4 evidence is harder to collect than level 1 and 2? Select all that apply.",
            options: [
              "Behaviour and results take weeks or months to appear",
              "The data often belongs to other departments",
              "Kirkpatrick recommended evaluating only the first two levels",
              "Other changes in the organisation also affect results",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Yes: the time lag means the project team has often moved on.",
              "Yes: operational data is held elsewhere and may be personal data.",
              "No: the model describes four levels of evidence, and does not recommend stopping at two.",
              "Yes: other factors make it hard to link a change to the course.",
            ],
            explain: "Time lag, access to data and other causes make higher levels harder, which is why they need planning from the start.",
          },
          {
            type: "order",
            prompt: "Put these evaluation planning steps in the order this course recommends.",
            items: [
              "Agree the organisational result the course should influence, and its baseline",
              "Identify the workplace behaviours that drive that result",
              "Define what learners must be able to do at the end of the course",
              "Decide what reaction data will help spot problems early",
            ],
            explain: "Plan backwards from results to behaviour, learning and reaction, even though evidence is collected in the opposite order.",
          },
          {
            type: "fill",
            prompt: "The value of an indicator before a course launches, used for comparison afterwards, is called the ____.",
            accept: ["baseline", "a baseline", "the baseline"],
            explain: "A baseline is collected before launch, because it cannot be recovered afterwards.",
          },
          {
            type: "scenario",
            scenario:
              "A course has run in two regions for a year. The board must decide whether to fund it nationally. The design team has also collected notes on which activities confuse learners.",
            prompt: "Which statement about the evaluation is correct?",
            options: [
              "Both sets of evidence are summative, because the course has already run for a year.",
              "Both sets of evidence are formative, because the course could still be improved.",
              "The board's evidence is summative; the activity notes are formative.",
              "Only evidence at Kirkpatrick level 4 can count as summative evaluation.",
            ],
            answer: 2,
            feedback: [
              "Timing does not decide the type; the activity notes serve improvement.",
              "The board's decision about funding is a judgement of worth, which is summative.",
              "Correct: evidence informing the funding decision is summative; notes used to improve activities are formative.",
              "Summative evaluation can use evidence at any level, as well as costs.",
            ],
            explain: "The same course can be evaluated formatively and summatively at once. The decision each piece of evidence serves decides its type.",
          },
        ],
      },
    },
    {
      id: "running-a-review-process",
      title: "Running a review process",
      summary: "Assign reviewer roles and scope a review, rate findings by severity in a shared issue log, write feedback authors can act on, and take a product through sign-off and re-review.",
      lessons: [
        {
          id: "review-roles-and-scope",
          title: "Reviewer roles and scoping a review",
          objectives: [
            "Assign reviewer roles to the people available for a review, with clear responsibilities",
            "Write a review plan that states the product, dimensions, sample, methods, deliverables and sign-off criteria",
            "Identify conflicts of interest and gaps in reviewer coverage",
          ],
          body: `A review without a plan collects comments from whoever had time, about whatever they happened to notice. Some dimensions get five opinions and others get none, comments contradict each other, and nobody knows when the review is finished. A planned review gives each person a clear role and a clear scope.

## Reviewer roles

| Role | Responsibility | Watch out for |
|---|---|---|
| Review lead | Agrees scope and plan, coordinates reviewers, owns the issue log and writes the report | Becoming a bottleneck; delegate the specialist reviews |
| Design reviewer | Judges structure, alignment, activities, feedback and assessment against the rubric | Rewriting the product instead of reviewing it |
| Subject matter expert | Checks accuracy, completeness and currency against named sources | Asking for every detail they know to be added |
| Accessibility reviewer | Runs automated and manual WCAG checks and a UDL review | Being brought in after the design is fixed |
| Learner testers | Representative learners who attempt realistic tasks in test sessions | Being replaced by colleagues who know the content |
| Editor | Checks language, terminology, consistency and house style | Treating style preferences as findings |
| Sign-off owner | Decides whether the product is released, accepts or rejects risks, settles disputes | Being consulted only on the last day |

In a small team, one person may hold several roles. Two rules still apply. The author should never be the only reviewer of their own work, because they see what they meant rather than what they wrote. And the sign-off owner should be someone with authority over the product and its risks, usually the sponsor or product owner, not the review lead, whose job is to advise.

Check for **conflicts of interest**: a subject expert who wrote the policy being taught may defend its wording, and a reviewer from the vendor that built the course may be reluctant to log its faults. Note any conflict in the plan, and add a second reviewer where it matters.

## Scope the review

| Scope item | What to record |
|---|---|
| Product and version | Name, version or date, and which modules or pages |
| Purpose | The agreed purpose statement, or a link to it |
| Dimensions and standards | Which quality dimensions, which rubric version, which WCAG level |
| Sample | Which lessons, page templates, devices, browsers and assistive technologies |
| Methods | Expert review, learner testing, analytics, source checks |
| Out of scope | What will not be reviewed, and why |
| People | Who holds each role, and any conflicts of interest |
| Timeline | Review dates, deadline for fixes, re-review date |
| Deliverables | Issue log, report, re-review results |
| Sign-off criteria | What must be true for the product to be released |

## Worked example: an installer certification course

:::example Scoping a review at Lowfield Solar Academy
Lowfield Solar Academy, a fictional training provider, is about to launch an online course that prepares electricians to install domestic solar panels. The review lead has two weeks and five people.

| Decision | Reason |
|---|---|
| Full alignment and accuracy review of the three safety modules; a sample of two lessons from the others | Safety errors cause the most harm |
| SME: a senior installer who did not write the content | The original author also wrote the company's installation manual |
| Accessibility: every page template and every interaction type, with a keyboard and a screen reader | All lessons are built from six templates |
| Learner tests: four newly qualified electricians, on the tablets they use on site | The purpose statement names tablets on site |
| Out of scope: the learning platform's own login and reporting pages | Owned by another supplier; problems found are passed on but not reviewed |
| Sign-off owner: head of training | She is accountable for the certification |
:::

## Misconception: "More reviewers means a better review"

Adding reviewers adds comments, duplicates and contradictions, and it takes longer to merge them than to read the product. What improves a review is coverage: each dimension reviewed by someone qualified to judge it, with a clear brief. Five people with distinct roles produce a better review than twelve people each asked to "have a look".

## In practice

Review leads hold a short kick-off meeting to walk through the plan, the rubric and the issue log format. Reviewers then work independently, so they do not anchor on each other's views, and log findings in one shared place.`,
          keyTerms: [
            { term: "Review lead", definition: "The person who plans and coordinates a review, owns the issue log and writes the report." },
            { term: "Sign-off owner", definition: "The person with authority to decide whether a product is released and to accept or reject risks." },
            { term: "Review plan", definition: "A record of a review's product, purpose, dimensions, sample, methods, scope limits, people, timeline, deliverables and sign-off criteria." },
            { term: "Conflict of interest", definition: "A situation in which a reviewer's other interests could make it harder for them to judge the product fairly." },
          ],
          exercise: {
            type: "match",
            title: "Match the role to the responsibility",
            prompt: "Match each reviewer role to the responsibility it holds in a course review.",
            pairs: [
              ["Review lead", "Coordinates the reviewers, owns the issue log and writes the report"],
              ["Design reviewer", "Judges alignment, activities, feedback and assessment against the rubric"],
              ["Subject matter expert", "Checks content against current, named sources"],
              ["Accessibility reviewer", "Runs WCAG checks with a keyboard and a screen reader"],
              ["Editor", "Checks terminology, consistency and house style"],
              ["Sign-off owner", "Decides on release and accepts or rejects risks"],
            ],
            explain: "Each role covers a different part of quality. The review lead coordinates and reports, and the sign-off owner makes the release decision.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A small team is reviewing a new course on handling customer data. The designer who built it offers to do the design review, the accessibility review and the editing herself, to save time. A subject expert from the legal team will check accuracy.",
              prompt: "What is the main problem with this plan?",
              options: [
                "One subject expert is too few; accuracy always needs two independent reviewers.",
                "The author would be the only reviewer of her own design, accessibility and writing.",
                "Editing and design review need two separate people, whatever the team size.",
                "Accessibility reviews need an external organisation, not an internal reviewer.",
              ],
              answer: 1,
              feedback: [
                "One suitable expert can check accuracy. A second is needed where there is a conflict of interest, and none is described here.",
                "Correct: authors see what they meant rather than what they made, so another person should review their work.",
                "One person can hold several reviewer roles; the issue is that it is the author.",
                "Internal accessibility reviews are common; what matters is that the reviewer is not the author.",
              ],
              explain: "In small teams people hold several roles, but the author should never be the only reviewer of their own work.",
            },
            {
              type: "single",
              prompt: "Which item belongs in the out-of-scope section of a review plan?",
              options: [
                "The purpose statement that the product will be judged against",
                "The devices and assistive technologies included in the test sample",
                "The criteria that must be met for sign-off",
                "The platform's own login pages, owned by another supplier",
              ],
              answer: 3,
              feedback: [
                "The purpose is the reference point for the whole review, so it is in scope by definition.",
                "The sample defines what will be reviewed, not what will not.",
                "Sign-off criteria are a core part of the plan.",
                "Correct: stating what will not be reviewed, and why, prevents misunderstandings later.",
              ],
              explain: "The out-of-scope section names what the review will not cover, so that nobody assumes it was checked.",
            },
          ],
          takeaways: [
            "Give every reviewer a distinct role: review lead, design reviewer, subject expert, accessibility reviewer, learner testers, editor and sign-off owner.",
            "Never let the author be the only reviewer of their own work, and note conflicts of interest.",
            "A review plan states the product version, purpose, dimensions, sample, methods, scope limits, people, timeline, deliverables and sign-off criteria.",
            "Coverage by the right roles matters more than the number of reviewers.",
          ],
          resources: [
            { title: "Quality assurance (Wikipedia)", url: "https://en.wikipedia.org/wiki/Quality_assurance", note: "Quality assurance as planned, systematic activity" },
          ],
        },
        {
          id: "severity-and-issue-logs",
          title: "Severity ratings and issue logs",
          objectives: [
            "Rate review findings consistently on a four-level severity scale",
            "Distinguish severity from priority when planning fixes",
            "Record findings in an issue log with every field needed to fix and verify them",
          ],
          body: `A review of a substantial course can produce a hundred findings. Without a way to rank them, authors either try to fix everything at once or fix the easiest things first. A **severity rating** ranks each finding by the harm it causes, so that the serious problems are fixed first and the trivial ones do not block a release.

## A four-level severity scale

| Severity | Definition | Examples | Expected action |
|---|---|---|---|
| Critical | Stops learners reaching an outcome, or teaches something that could cause harm or breach a legal duty | A wrong safety procedure; a quiz that cannot be completed with a keyboard | Fix before release; blocks sign-off |
| Major | Makes a key task much harder or weakens alignment or accuracy for an outcome, but learners can still reach it | No practice for one outcome; navigation most test learners recovered from only slowly | Fix before release, unless the sign-off owner accepts the risk in writing, with a date. A finding behind a critical criterion below Met cannot be accepted |
| Minor | Causes hesitation, inconsistency or small errors with little effect on outcomes | Two names for the same form; a typo in a reference list | Fix in the next scheduled update, unless the finding keeps a critical criterion below Met; then fix and verify before release |
| Cosmetic | A visual or wording issue with no effect on learning or access | Inconsistent capitalisation in headings | Fix when convenient |

Severity and the rubric answer different questions. Severity rates the effect of one finding on learners. The rubric decides whether the product passes: a critical criterion below Met blocks a pass, even when the findings behind it are Major or Minor. Those findings must be fixed and verified, not accepted as risks. Preferences, the comments in module 1 that do not affect the purpose, sit outside the scale. Log them separately as suggestions, without a severity.

## Rating consistently

Three questions help reviewers agree. How much harm does the problem cause a learner who meets it? How many learners will meet it? Can they work around it? A problem that is harmful, common and unavoidable is Critical. A problem that is mild, rare and easy to work around is Minor or Cosmetic. Calibrate severity the same way you calibrate rubric ratings: rate a set of sample findings separately, compare, and agree.

## Severity is not priority

Severity describes the harm a finding causes, and it does not change because a fix is hard. **Priority** is the order in which the team works, and it also weighs effort, dependencies and deadlines. A Minor finding that takes a minute to fix may be done today. A Major finding that needs a new video may be scheduled, with the sign-off owner's written agreement. Keep both, but never lower a severity to make a release date work.

## The issue log

An **issue log** is the shared record of every finding. This template has the fields needed to fix a finding and to check the fix.

| id | location | criterion | finding | evidence | severity | recommendation | owner | status |
|---|---|---|---|---|---|---|---|---|
| | Module, lesson, screen or time | Rubric criterion, WCAG success criterion or standard | What happens and who is affected | Steps to reproduce, screenshot, test quote or source | Critical, Major, Minor or Cosmetic | What fixed looks like | Person who will fix it | Open, In progress, Fixed, Verified, Won't fix or Deferred |

The accessibility finding fields from module 5 fit straight in: what happens and who is affected go in the finding, and steps to reproduce go in the evidence. "Won't fix" and "Deferred" need a reason and the sign-off owner's name.

## Worked example: allergen training

:::example Three log entries at Pellow Bay Hotels
Pellow Bay Hotels, a fictional hotel group, is reviewing a course for restaurant staff on allergens.

| id | location | criterion | finding | evidence | severity | recommendation | owner | status |
|---|---|---|---|---|---|---|---|---|
| PB-04 | Module 2, screen 6 | Accuracy (critical) | The allergen list omits one of the allergens the hotel's own policy requires staff to declare | Compared with the hotel's allergen policy, current version | Critical | Add the missing allergen and re-check the list against the policy | Food safety lead | Open |
| PB-11 | Module 3, quiz | Alignment | The quiz asks staff to name allergens but never to answer a guest's question about a dish | Outcome 3 says "respond to a guest's allergen query" | Major | Add two scenario questions based on real menu dishes | Designer | In progress |
| PB-19 | Module 1, screen 2 | Consistency | "Allergen matrix" and "allergy chart" both name the same document | Screens 2 and 9 | Minor | Use "allergen matrix" throughout | Editor | Fixed |
:::

## Misconception: "Everything important is Critical"

Reviewers who care about a product tend to rate their own findings high. When half the log is Critical, the label stops meaning anything and the real blockers hide among the rest. Keep Critical for the definition above, and challenge any rating that does not meet it.

## In practice

Review leads check the severity of every finding before the log goes to authors, so that ratings from different reviewers are consistent. They keep one log per review in a shared spreadsheet or tracker, never in separate documents.`,
          keyTerms: [
            { term: "Severity rating", definition: "A label ranking a finding by the harm it causes: Critical, Major, Minor or Cosmetic in this course's scale." },
            { term: "Priority", definition: "The order in which findings are fixed, weighing severity, effort, dependencies and deadlines." },
            { term: "Issue log", definition: "The shared record of findings, with id, location, criterion, finding, evidence, severity, recommendation, owner and status." },
          ],
          exercise: {
            type: "classify",
            title: "Rate the sample lesson's findings",
            prompt: "These findings come from a review of the **Reporting a near miss** sample lesson in the lesson 4.1 exercise. Using the four-level scale in this lesson, sort each one by severity.",
            categories: ["Critical", "Major", "Minor", "Cosmetic"],
            items: [
              { text: "Section C tells learners to report near misses within 48 hours, but the depot's procedure requires 24 hours", category: "Critical" },
              { text: "Outcome 3, explaining why reporting reduces injuries, is neither practised nor assessed", category: "Major" },
              { text: "Practice 2 uses a paper form, although the outcome is to complete a report in the SafeLog app", category: "Major" },
              { text: "Quiz feedback is shown only by green and red borders, so some learners cannot tell whether they were right", category: "Major" },
              { text: "The lesson uses both \"near miss\" and \"close call\" for the same thing", category: "Minor" },
              { text: "The video's automatic captions spell SafeLog as \"safe log\" twice", category: "Minor" },
              { text: "The Section B heading uses title case, while the other headings use sentence case", category: "Cosmetic" },
            ],
            explain: "Teaching the wrong reporting deadline breaches a safety procedure, so it blocks sign-off. A missing outcome, practice in the wrong conditions and colour-only feedback weaken or obstruct an outcome, but learners can still reach it. Two names for one thing and small caption errors cause small inconsistencies, and heading case has no effect on learning or access.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A Major finding needs a new video to fix, which will take three weeks. Every critical criterion is rated Met. The product is due for release next week. The designer suggests rating it Minor so that the release is not blocked.",
              prompt: "What should the review lead do?",
              options: [
                "Agree, because the rating should reflect how hard the fix is.",
                "Agree, and add a note to the log that the rating will be raised again after the release date.",
                "Keep it Major; the sign-off owner accepts the risk in writing, with a fix date.",
                "Ask the designer and reviewer to agree a severity halfway between their two views.",
              ],
              answer: 2,
              feedback: [
                "Severity reflects harm to learners, not the effort of fixing.",
                "Changing the rating to suit a date hides the real risk from the sign-off owner.",
                "Correct: severity stays honest, and the priority decision is made openly by the person accountable.",
                "Severity is a judgement of harm against the scale, not a negotiation; a compromise hides the real risk.",
              ],
              explain: "Severity is about harm and does not change with effort. Priority decisions, such as accepting a risk until a fix date, are made openly by the sign-off owner. A finding that keeps a critical criterion below Met cannot be accepted this way.",
            },
            {
              type: "single",
              prompt: "Which issue log entry gives the developer what they need to fix and verify the problem?",
              options: [
                "id 14 | Module 2, screen 5 | 2.4.7 Focus Visible | No focus outline on Next | Tab to Next in Chrome | Major | Show focus outline | Developer | Open",
                "id 14 | Module 2 | Accessibility | Keyboard problems | Reviewer noticed | Critical | Fix keyboard access | Team | Open",
                "id 14 | Course | Usability | Navigation is confusing | Several comments | Major | Improve navigation | TBC | Open",
                "id 14 | Module 2, screen 5 | Design | I'd prefer a different button style | None | Minor | Change style | Designer | Open",
              ],
              answer: 0,
              feedback: [
                "Correct: it gives a precise location, criterion, problem, steps, severity, expected result and owner.",
                "The location, problem and evidence are too vague to reproduce, and no one owns it.",
                "The whole course is not a location, and the finding gives no detail to act on.",
                "This is a preference, which should be a suggestion without a severity, not a finding.",
              ],
              explain: "A useful log entry has a precise location, a criterion, a specific finding, reproducible evidence, a severity, a recommendation and an owner.",
            },
          ],
          takeaways: [
            "Rate findings on a four-level scale: Critical, Major, Minor and Cosmetic, and keep preferences outside it.",
            "A critical rubric criterion below Met blocks a pass: verify fixes for the findings behind it, whatever their severity.",
            "Severity is about harm; priority also weighs effort and deadlines. Never lower severity to meet a date.",
            "Log every finding with id, location, criterion, finding, evidence, severity, recommendation, owner and status.",
          ],
        },
        {
          id: "writing-feedback-and-disagreement",
          title: "Writing feedback and handling disagreement",
          objectives: [
            "Write review feedback that is specific, evidence-based, kind and actionable",
            "Separate a finding from a proposed fix so that authors can choose the solution",
            "Resolve a disagreement about a finding using the purpose statement, evidence and an agreed escalation route",
          ],
          body: `Review findings are read by the people who made the product. They have usually worked hard on it, often under deadlines and constraints the reviewer never saw. Feedback that is vague or careless gets argued with or ignored. Feedback that is clear and respectful gets acted on.

## Four qualities of useful feedback

| Quality | What it means | Weak | Better |
|---|---|---|---|
| Specific | Names the exact location and what happens there | "The quizzes are confusing." | "In the module 2 quiz, questions 3 and 5 have two defensible answers." |
| Evidence-based | Says how you know, with a source, a test observation or a criterion | "Learners won't like this." | "Three of four test learners skipped the introduction video." |
| Kind | Is about the product, not the person; no sarcasm; notes strengths | "Did anyone actually read this?" | "The scenarios are realistic. The procedure on screen 4 needs checking against the current policy." |
| Actionable | Says what fixed would look like | "Fix the alt text." | "Alt text on the map should say which exit is nearest each room." |

A useful pattern is **observation, evidence, impact, recommendation**: what you saw, how you know, why it matters to the purpose, and what a fixed version would achieve.

## Finding first, fix second

Separate the problem from your proposed solution. "Learners cannot tell which of the two forms to use (observed in three of four sessions); they need a clear way to choose" leaves the author free to add a decision table, merge the forms or rewrite the instructions. "Add a decision table" closes that down, and the author may know a better fix. Offer a suggestion if it helps, labelled as one.

Report strengths too. Authors need to know what works so they keep it, and a review that lists only problems reads as an attack even when it is not.

## When people disagree

Authors, subject experts and reviewers will sometimes disagree about whether a finding is real or how severe it is. Disagreement is healthy. Use a set route rather than whoever argues longest.

1. **Clarify.** Make sure everyone is talking about the same thing: location, evidence and criterion.
2. **Return to the reference points.** Which part of the purpose statement or rubric does this affect?
3. **Get more evidence.** Check the source, ask a second reviewer or watch another learner attempt the task.
4. **Escalate.** If it is still unresolved, the sign-off owner decides.
5. **Record.** Write the decision and the reason in the issue log.

Reviewers are sometimes wrong. If the evidence shows the author was right, close the finding and say so.

## Worked example: a disputed finding

:::example Feedback at Greyhaven Fire and Rescue Service
Greyhaven Fire and Rescue Service, a fictional fire service, is reviewing a course that prepares staff to carry out home fire safety visits. The design reviewer logs a Major finding: the module lists every hazard type in a long table, but the assessment and the visits focus on a few common hazards, and test learners lost their place in the table.

The subject expert disagrees: "Staff must know every hazard. Removing any of them is unsafe."

The review lead follows the route. The purpose statement says staff must recognise and act on hazards they meet in homes. The expert confirms that every hazard can occur, but agrees that staff are not expected to recall the full list from memory. Both agree a solution: a printable checklist of every hazard for use on visits, and practice in the course focused on spotting hazards in photos of real rooms. The log records the decision, the reason and the expert's agreement.
:::

## Misconception: "Being kind means softening findings"

Vague, hedged findings feel polite but they leave authors guessing about what matters, and serious problems survive. Kindness lies in tone and fairness: describing the product, not the person, noting strengths and explaining impact. The severity and content of a finding should be as clear as the evidence allows.

## In practice

Many teams treat review as a form of peer review between professionals: reviewers expect their own work to be reviewed in the same way. Review leads read every finding before it goes to authors, rewriting any that are vague, personal or preferences presented as findings.`,
          keyTerms: [
            { term: "Actionable feedback", definition: "Feedback that states the location, the evidence and what a fixed version would look like." },
            { term: "Observation, evidence, impact, recommendation", definition: "A pattern for writing a finding: what you saw, how you know, why it matters and what fixed looks like." },
            { term: "Escalation route", definition: "An agreed sequence for resolving disagreements, ending with a decision by the sign-off owner." },
          ],
          exercise: {
            type: "classify",
            title: "What is this feedback missing?",
            prompt: "Each comment below comes from a review of an online course for new theatre box office staff. Sort each one by the quality it most clearly lacks.",
            categories: ["Specific", "Evidence-based", "Kind", "Actionable"],
            items: [
              { text: "Some of the screens are a bit cluttered.", category: "Specific" },
              { text: "There are problems with the quizzes somewhere in the later modules.", category: "Specific" },
              { text: "Learners will definitely hate the module 3 video, trust me.", category: "Evidence-based" },
              { text: "The refunds procedure on screen 7 is probably out of date, I think.", category: "Evidence-based" },
              { text: "Whoever wrote module 4 clearly has never worked in a box office.", category: "Kind" },
              { text: "Honestly, the scenarios in module 2 are embarrassing.", category: "Kind" },
              { text: "The seat booking activity on screen 12 has a problem. Please look at it.", category: "Actionable" },
              { text: "Screen 5's alt text is wrong, according to the image guidance. Fix it.", category: "Actionable" },
            ],
            explain: "Specific feedback names the location and the problem. Evidence-based feedback says how you know. Kind feedback is about the product, not the person. Actionable feedback says what fixed looks like.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A subject expert insists that a module must keep a detailed history of a regulation. The design reviewer has logged the history section as a Major finding, because test learners skipped it and lost the steps that follow. They have argued about it twice.",
              prompt: "What should the review lead do next?",
              options: [
                "Side with the design reviewer, because learner test evidence always outranks an expert's view.",
                "Check both positions against the purpose statement, get evidence, and escalate if still unresolved.",
                "Side with the expert, because subject experts are responsible for all decisions about content.",
                "Ask the expert and the design reviewer to agree a shorter history section between them.",
              ],
              answer: 1,
              feedback: [
                "Evidence matters, but the expert may know something the reviewer does not, such as a legal need.",
                "Correct: return to the purpose, gather evidence and, if needed, let the sign-off owner decide and record it.",
                "Experts own accuracy, not every design decision; the purpose decides what the module needs.",
                "A private compromise may satisfy both people without checking it against the purpose or fixing the lost steps.",
              ],
              explain: "Use the escalation route: clarify, return to the purpose and rubric, get evidence, escalate to the sign-off owner and record the decision.",
            },
            {
              type: "single",
              prompt: "Which finding separates the problem from the fix most clearly?",
              options: [
                "Add a decision table to screen 6 listing both forms and when to use each one.",
                "Merge the two forms on screen 6 into a single form so there is no choice to make.",
                "On screen 6, learners could not tell which form to use; they need a clear way to choose.",
                "Screen 6 should be rewritten completely, because the current version is poor.",
              ],
              answer: 2,
              feedback: [
                "This prescribes one fix without stating the problem it solves.",
                "This also prescribes a fix, which may not be possible if both forms are required.",
                "Correct: it states the problem and what fixed must achieve, leaving the author to choose the solution.",
                "This states neither the problem nor what fixed looks like.",
              ],
              explain: "State the problem and what a fixed version must achieve. Offer a fix only as a labelled suggestion.",
            },
          ],
          takeaways: [
            "Useful feedback is specific, evidence-based, kind and actionable: observation, evidence, impact, recommendation.",
            "State the problem and what fixed looks like; leave the solution to the author unless a suggestion helps.",
            "Report strengths as well as problems.",
            "Resolve disagreements through the purpose, more evidence and the sign-off owner, and record decisions in the log.",
          ],
          resources: [
            { title: "Peer review (Wikipedia)", url: "https://en.wikipedia.org/wiki/Peer_review", note: "Review of work by professionals in the same field" },
          ],
        },
        {
          id: "reports-sign-off-and-re-review",
          title: "Review reports, sign-off and re-review",
          objectives: [
            "Structure a review report with a summary, prioritised recommendations and accepted risks",
            "Apply sign-off criteria based on severity and the status of logged issues",
            "Plan a proportionate re-review that verifies fixes and checks for new problems",
          ],
          body: `The issue log is the working record. Sponsors and sign-off owners need something different: a judgement, the few things that matter most and a clear recommendation. The **review report** provides that, and sign-off and re-review close the loop.

## The structure of a review report

| Section | What it contains |
|---|---|
| Summary | One page: an overall judgement against the purpose, the three to five most important recommendations and a release recommendation |
| Scope and method | Product version, dimensions, sample, methods, reviewer roles and the review's limitations |
| Results by dimension | Rubric ratings with evidence, including strengths |
| Prioritised recommendations | Grouped as before release, next update and later, each linked to issue ids |
| Accepted risks | Major findings the sign-off owner has accepted, with reasons and fix dates |
| Next steps | Re-review date and the evaluation plan |
| Appendix | The full issue log |

## Turn findings into recommendations

Sixty findings are not sixty recommendations. Group related findings: nine images with poor alt text across four modules become one recommendation about writing alt text, with the nine ids attached. Then order the recommendations by the highest severity they contain, and within that by how many learners they affect. A good report is short because the review lead has done this work.

## Sign-off criteria

Agree sign-off criteria in the review plan, before any findings exist. A typical set:

- Every Critical finding is Verified. A status of Fixed is not enough: a reviewer must confirm the fix.
- Every Major finding is Verified or accepted in writing by the sign-off owner, with a reason and a fix date.
- No finding behind a critical rubric criterion rated below Met is accepted as a risk: each is Verified, and the criterion is re-rated.
- All other Minor and Cosmetic findings are scheduled or closed with a reason.

Sign-off is a decision by the sign-off owner, recorded with the date and the product version.

## Re-review

Fixes need checking, and fixes sometimes break other things. A **re-review** is the check that follows. Keep it proportionate:

1. **Verify each fix** using the original evidence or steps to reproduce. If it works, mark it Verified; if not, reopen it.
2. **Check what changed.** Look at the screens, templates or files the fixes touched, because a fix to a shared template affects every lesson built from it.
3. **Do not re-review everything.** Products are re-reviewed in full only when they change substantially.

## Worked example: a lifeguard refresher

:::example Sign-off at Marlpit Leisure Trust
Marlpit Leisure Trust, a fictional operator of public swimming pools, reviewed its online refresher for lifeguards. The issue log had 42 findings: 2 Critical, 7 Major, 21 Minor, 12 Cosmetic.

The report summary judged the course fit for purpose once the Critical findings were fixed, and made four recommendations. One Critical finding was an out-of-date pool alarm procedure; the other was a quiz that could not be completed with a screen reader.

At re-review, both Critical findings were verified. Five Major findings were verified. The other two needed a re-filmed video and kept no critical criterion below Met, so the head of aquatics accepted them in writing with a fix date six weeks later. The re-review also found that the quiz fix had changed the quiz template and broken the Next button in two other lessons, which was logged, fixed and verified. The course was then signed off, version 1.3, with the date recorded.
:::

## Misconception: "The report is the issue log"

Sending the sponsor a spreadsheet of sixty rows hands them the review lead's job. They cannot see what matters, so either nothing happens or the wrong things are fixed. The report exists to give a judgement and priorities; the log is the evidence behind it.

## In practice

Many teams sort and filter the issue log automatically before writing the report. The optional exercise below asks you to write a small function that does exactly that.`,
          keyTerms: [
            { term: "Review report", definition: "A document giving a judgement against the purpose, prioritised recommendations, accepted risks and next steps, with the issue log as an appendix." },
            { term: "Sign-off criteria", definition: "Conditions agreed in advance that must be true before a product can be released, such as every Critical finding verified." },
            { term: "Re-review", definition: "A proportionate check that verifies fixes against the original evidence and looks for problems the fixes introduced." },
            { term: "Accepted risk", definition: "A known finding the sign-off owner agrees in writing to release with, with a reason and a fix date." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Optional: triage an issue log",
            prompt: `**Optional, for learners who write some JavaScript.** If you don't code, read the hints and the solution to see how the sorting works, or skip this exercise. Nothing later depends on it.

Write a function \`triage(issues)\` that prepares an issue log for a review report.

- Each issue is an object such as \`{ id: "PB-04", location: "Module 2, screen 6", severity: "Critical", status: "Open" }\`.
- Leave out issues whose \`status\` is \`"Verified"\` or \`"Won't fix"\`. Keep every other status, including \`"Fixed"\`, because fixed issues still need verifying.
- Sort the remaining issues by severity, in the order Critical, Major, Minor, Cosmetic.
- Within the same severity, sort by \`location\` in alphabetical order.
- Return a new array. Do not change the original one.`,
            starter: `const SEVERITY_ORDER = ["Critical", "Major", "Minor", "Cosmetic"];

function triage(issues) {
  // 1. Use filter to keep issues whose status is not "Verified" and not "Won't fix".
  //    filter returns a new array, so the original stays unchanged.
  // 2. Sort the filtered array with a compare function (a, b).
  // 3. Compare SEVERITY_ORDER.indexOf(a.severity) with SEVERITY_ORDER.indexOf(b.severity).
  // 4. If the severities are the same, compare the locations with localeCompare.
  // 5. Return the sorted array.
}`,
            solution: `const SEVERITY_ORDER = ["Critical", "Major", "Minor", "Cosmetic"];

function triage(issues) {
  return issues
    .filter((issue) => issue.status !== "Verified" && issue.status !== "Won't fix")
    .sort((a, b) => {
      const bySeverity = SEVERITY_ORDER.indexOf(a.severity) - SEVERITY_ORDER.indexOf(b.severity);
      if (bySeverity !== 0) return bySeverity;
      return a.location.localeCompare(b.location);
    });
}`,
            tests: [
              { name: "puts Critical before Major before Minor", check: "triage([{ id: 'A3', location: 'M1', severity: 'Minor', status: 'Open' }, { id: 'A1', location: 'M2', severity: 'Critical', status: 'Open' }, { id: 'A2', location: 'M1', severity: 'Major', status: 'Open' }]).map((i) => i.id).join(',') === 'A1,A2,A3'" },
              { name: "puts Cosmetic last", check: "triage([{ id: 'C1', location: 'M1', severity: 'Cosmetic', status: 'Open' }, { id: 'C2', location: 'M9', severity: 'Minor', status: 'Open' }]).map((i) => i.id).join(',') === 'C2,C1'" },
              { name: "sorts by location within a severity", check: "triage([{ id: 'B1', location: 'Module 3', severity: 'Major', status: 'Open' }, { id: 'B2', location: 'Module 1', severity: 'Major', status: 'Open' }]).map((i) => i.id).join(',') === 'B2,B1'" },
              { name: "leaves out Verified and Won't fix issues", check: "triage([{ id: 'D1', location: 'M1', severity: 'Major', status: 'Verified' }, { id: 'D2', location: 'M1', severity: 'Minor', status: \"Won't fix\" }, { id: 'D3', location: 'M2', severity: 'Minor', status: 'Open' }]).map((i) => i.id).join(',') === 'D3'" },
              { name: "keeps Fixed issues, which still need verifying", check: "triage([{ id: 'E1', location: 'M1', severity: 'Critical', status: 'Fixed' }]).length === 1" },
              { name: "does not change the original array", check: "(() => { const log = [{ id: 'F1', location: 'M1', severity: 'Minor', status: 'Open' }, { id: 'F2', location: 'M1', severity: 'Critical', status: 'Open' }]; triage(log); return log[0].id === 'F1' && log.length === 2; })()" },
            ],
            hints: [
              "Start with return issues.filter((issue) => issue.status !== \"Verified\" && issue.status !== \"Won't fix\"). Because filter makes a new array, sorting it later leaves the original alone.",
              "Chain .sort((a, b) => { ... }) after the filter. A compare function returns a negative number if a should come first and a positive number if b should come first.",
              "SEVERITY_ORDER.indexOf(a.severity) - SEVERITY_ORDER.indexOf(b.severity) is negative when a is more severe, because Critical has the lowest index.",
              "If that difference is 0, return a.location.localeCompare(b.location) to sort alphabetically by location.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario:
                "At re-review, all the Critical findings are verified. Two Major findings are still open: one is being fixed this week, and the other needs new photography in two months. Neither keeps a critical criterion below Met. The sponsor wants to release now.",
              prompt: "Under typical sign-off criteria, what has to happen before sign-off?",
              options: [
                "Nothing more: with no Critical findings open, the product can be signed off.",
                "Both Major findings must be fixed and verified, however long that takes.",
                "The whole product must be re-reviewed from the beginning first.",
                "The owner accepts both open Majors in writing, with fix dates.",
              ],
              answer: 3,
              feedback: [
                "Typical criteria also require every Major finding to be verified or formally accepted.",
                "Accepting a risk in writing, with a date, is a legitimate alternative for Major findings.",
                "A proportionate re-review checks fixes and changed areas, not everything.",
                "Correct: open Major findings need either verification or a documented acceptance of the risk by the sign-off owner.",
              ],
              explain: "Typical sign-off criteria require every Critical finding to be verified and every Major finding verified or accepted in writing by the sign-off owner. A finding that keeps a critical criterion below Met must be verified; it cannot be accepted.",
            },
            {
              type: "single",
              prompt: "A review found nine images with unhelpful alt text in four different modules. How should the report present this?",
              options: [
                "As nine separate recommendations, one for each image, in module order",
                "As one recommendation about writing alt text, with the nine issue ids attached",
                "Not at all, because accessibility findings belong only in the issue log",
                "As a general comment that the course has some accessibility problems",
              ],
              answer: 1,
              feedback: [
                "Nine near-identical recommendations bury the pattern and lengthen the report.",
                "Correct: grouping related findings shows the pattern and keeps the report short, while the ids keep the detail.",
                "Accessibility findings belong in the report like any other dimension.",
                "This loses the specific evidence and does not say what to do.",
              ],
              explain: "Group related findings into one recommendation, linked to the issue ids, so the report shows patterns and priorities.",
            },
          ],
          takeaways: [
            "A review report gives a judgement, prioritised recommendations, accepted risks and next steps; the issue log is its appendix.",
            "Group related findings into recommendations and order them by severity and reach.",
            "Agree sign-off criteria in advance: every Critical finding verified, and every Major finding verified or accepted in writing. A finding that keeps a critical criterion below Met must be verified, whatever its severity.",
            "Re-review proportionately: verify each fix with the original evidence and check what the fixes changed.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario:
              "A review lead is planning a review of a course for new prison officers on managing conflict. The available people are the course author, a senior officer who did not write it, an accessibility specialist, an editor and the head of training, who is accountable for the course.",
            prompt: "Who should be the sign-off owner?",
            options: [
              "The head of training, who is accountable for the course.",
              "The course author, who knows the content and its history best.",
              "The review lead, who has seen every finding and every fix.",
              "The senior officer, who knows the day-to-day job best.",
            ],
            answer: 0,
            feedback: [
              "Correct: the sign-off owner needs authority over the product and accountability for its risks.",
              "The author should not decide on the release of their own work.",
              "The review lead advises; the decision belongs to someone accountable for the product.",
              "The senior officer's role is to check accuracy as the subject expert.",
            ],
            explain: "The sign-off owner is the person with authority over the product and accountability for its risks, usually the sponsor or product owner.",
          },
          {
            type: "single",
            prompt: "A course for new care workers shows the wrong order for steps in a moving-and-handling procedure, which could injure a client. Using this course's scale, what severity is this finding?",
            options: [
              "Major, because learners can still finish the course and pass the quiz",
              "Minor, because only one procedure is affected",
              "Critical, because it teaches something that could cause harm",
              "None yet, until learner testing confirms it",
            ],
            answer: 2,
            feedback: [
              "Finishing the course is not the test; the content could lead to harm.",
              "How many procedures are affected matters less than the harm this one could cause.",
              "Correct: content that could cause harm is Critical and blocks sign-off.",
              "Accuracy findings are confirmed against sources, not by learner testing.",
            ],
            explain: "Critical findings stop learners reaching an outcome, or teach something that could cause harm or breach a legal duty.",
          },
          {
            type: "multi",
            prompt: "Which statements about severity and priority are correct? Select all that apply.",
            options: [
              "Severity describes the harm a finding causes",
              "Priority can take account of how much effort a fix needs",
              "A Major finding can be rated Minor if the fix would delay a release",
              "Personal preferences should be given the Cosmetic rating",
            ],
            answers: [0, 1],
            feedback: [
              "Yes: severity is about harm to learners or the organisation.",
              "Yes: priority weighs severity with effort, dependencies and deadlines.",
              "No: severity never changes to suit a date; the sign-off owner can accept the risk openly instead.",
              "No: preferences sit outside the scale and are logged as suggestions without a severity.",
            ],
            explain: "Severity reflects harm and stays honest. Priority decides the order of work. Preferences are not rated.",
          },
          {
            type: "order",
            prompt: "Put the steps for resolving a disagreement about a finding in order.",
            items: [
              "Clarify the location, evidence and criterion with everyone involved",
              "Check the finding against the purpose statement and rubric",
              "Gather more evidence, such as a source check or another learner test",
              "Ask the sign-off owner to decide if it is still unresolved",
              "Record the decision and the reason in the issue log",
            ],
            explain: "Make sure everyone means the same thing, use the agreed reference points, gather evidence, escalate only if needed and always record the outcome.",
          },
          {
            type: "scenario",
            scenario:
              "A developer has fixed a Critical finding in a quiz that uses the same template as every other quiz in the course. The review lead has one day for re-review.",
            prompt: "What is the most proportionate re-review?",
            options: [
              "Re-review the entire course against the full rubric before sign-off.",
              "Verify the fix, then check the other quizzes that use the template.",
              "Accept the developer's confirmation that the fix works, and sign off.",
              "Check only the screen where the problem was found.",
            ],
            answer: 1,
            feedback: [
              "A full re-review is rarely needed and will not fit in the time available.",
              "Correct: verify the fix and check the areas it changed, including every quiz built from the shared template.",
              "Fixes need independent verification against the original evidence.",
              "The fix changed a shared template, so other quizzes may now behave differently.",
            ],
            explain: "A proportionate re-review verifies each fix with the original evidence and checks everything the fix changed.",
          },
          {
            type: "short",
            prompt: "Rewrite this review comment so that it is specific, evidence-based, kind and actionable: \"Module 4 is a mess and the author obviously rushed it.\" Invent any details you need.",
            modelAnswer:
              "Module 4, screens 3 to 6: the four steps for logging a repair appear in a different order on screen 3 and in the practice activity on screen 6. In testing, two of three learners followed the screen 3 order and failed the activity. Learners need one consistent order that matches the current repairs procedure (version 2). The scenario on screen 2 works well and is worth keeping.",
            keyPoints: [
              "Names a precise location and what happens there",
              "Gives evidence, such as a test observation, a source or a criterion",
              "Is about the product, not the author, and notes a strength",
              "Says what a fixed version must achieve",
            ],
          },
        ],
      },
    },
    {
      id: "case-studies-and-continuous-improvement",
      title: "Case studies and continuous improvement",
      summary: "Follow three quality reviews from findings to change, build routines that keep quality high after launch, and review the whole course.",
      lessons: [
        {
          id: "case-study-site-induction",
          title: "Case study: a construction site induction",
          objectives: [
            "Trace a quality review from its trigger through findings and prioritisation to the changes made",
            "Prioritise a set of review recommendations by severity into before-relaunch and later work",
            "Interpret an evaluation indicator whose expected direction is not obvious",
          ],
          body: `This case study follows a complete review, using the methods from the whole course. Read it as a model of decisions, not a script: your products and constraints will differ.

## The product and the trigger

Ravensholt Construction, a fictional building contractor, runs a blended safety induction for everyone starting on its sites: a 45-minute e-learning module taken on a phone, then a 30-minute site walk with a supervisor. After several near misses involving workers in their first fortnight, the operations director asks for a review. Completion of the module is almost total, and the director wants to know why it is not working.

## Worked example: running the review

The review lead writes a purpose statement with the director: new starters, many on short contracts and some with English as an additional language, must recognise and avoid the main hazards of the area they are working in from their first day. She scopes the review to the module and the site walk, and builds a team: a site safety manager who did not write the content as subject expert, an accessibility reviewer, and four new starters as learner testers. Platform data shows that most learners spend far less time in the module than its running time.

## The findings

| Area | Finding | Severity |
|---|---|---|
| Accuracy | Exclusion zones around moving plant do not match the current site rules | Critical |
| Accessibility | The core hazard video has no captions | Critical |
| Alignment | The quiz asks for definitions, but the outcome is recognising hazards in a real area | Major |
| Usability | The site hazard map needs pinch-zooming on a phone; three of four testers gave up on it | Major |
| Delivery | Supervisors run the site walk in very different ways, with no checklist | Major |
| Effectiveness | The only evidence collected is completion | Major |
| Consistency | The module says "banksman" and "vehicle marshal" for the same role | Minor |

The short time in the module, confirmed in testing, showed that learners were skipping through the video to reach the quiz, which they could pass from general knowledge.

## Prioritisation and what changed

The two Critical findings had to be fixed before the induction ran again. The quiz finding also had to be fixed, because it put Alignment, a critical criterion, below Met. The director chose to fix the site walk before relaunch too, because it was a main route to the outcome, and accepted the map and evaluation findings as risks with dates four weeks later.

- The exclusion-zone rules were corrected against the current site rules, with the source and a review date recorded.
- The video gained captions and a short plain-English summary with photos.
- The quiz was replaced with photo-based hazard spotting from Ravensholt's own sites.
- A one-page checklist gave every site walk the same structure, linked to the module.
- The evaluation plan added supervisor observation in week two and near-miss reports involving new starters.

## Reading the indicator

In the first months after relaunch, near-miss reports from new starters went up. The director's first reaction was alarm. The review lead pointed out that reporting a near miss is itself a desired behaviour: workers who can recognise hazards report more of them. The team agreed to watch near misses and actual incidents separately. Deciding in advance which direction counts as success is part of evaluation planning.

## Misconception: "Near-total completion showed the induction worked"

Completion measured only that people reached the end. Time data and learner tests showed that most were clicking through. A completion rate is a signal about finishing, not about learning, and a compulsory course will always look finished.

## In practice

The review lead's report led with the two Critical findings and a one-paragraph explanation of why completion had been misleading. Keeping the report short, with the full issue log as an appendix, meant the director read it the day it arrived.`,
          keyTerms: [
            { term: "Trigger", definition: "The event or evidence that prompts a review, such as an incident, a complaint, a policy change or analytics." },
            { term: "Accepted risk", definition: "A known finding the sign-off owner agrees to release with until a stated fix date." },
            { term: "Indicator direction", definition: "Whether an increase or a decrease in an indicator counts as success, agreed before the data arrives." },
          ],
          exercise: {
            type: "classify",
            title: "Before relaunch or later?",
            prompt: "A review of an online induction for new boatyard engineers produced these recommendations. Using this course's severity scale and sign-off criteria, sort them by when they should be done.",
            categories: ["Before relaunch", "Next scheduled update or when convenient", "Optional suggestion"],
            items: [
              { text: "Correct the lock-off procedure, which leaves out isolating the battery", category: "Before relaunch" },
              { text: "Make the final assessment work with a keyboard, which it currently does not", category: "Before relaunch" },
              { text: "Fix the torque values table, which gives figures for an older model of outboard engine", category: "Before relaunch" },
              { text: "Use one name for the boat hoist throughout instead of two", category: "Next scheduled update or when convenient" },
              { text: "Replace a further reading link that now goes to an archived page", category: "Next scheduled update or when convenient" },
              { text: "Align the capitalisation of headings across the modules", category: "Next scheduled update or when convenient" },
              { text: "A reviewer would prefer a blue colour scheme to the current green one", category: "Optional suggestion" },
              { text: "A reviewer would like the narrator to have a different accent", category: "Optional suggestion" },
            ],
            explain: "Critical findings, such as unsafe procedures, wrong technical data and assessments some learners cannot complete, must be fixed before relaunch. The Minor and Cosmetic findings here do not keep a critical criterion below Met, so they go into the next update. Preferences are optional suggestions.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "After a new fire safety course launches, the number of hazards reported by staff rises sharply. The sponsor asks whether the course has made things worse.",
              prompt: "What is the best first response?",
              options: [
                "Yes: more reported hazards suggest that staff are now working less safely.",
                "No: early figures are unreliable, so wait a year before looking at any of the data.",
                "Withdraw the course until the cause of the rise is fully understood.",
                "Check if reporting is a target behaviour; more reports may mean better spotting.",
              ],
              answer: 3,
              feedback: [
                "Reporting hazards is often exactly what the course is meant to encourage.",
                "Waiting leaves a possible problem unexamined; the rise needs interpreting now, against what the course set out to change.",
                "Withdrawing a course over an expected effect would remove a working safeguard.",
                "Correct: whether an increase counts as success depends on what the indicator measures, which should be agreed in the evaluation plan.",
              ],
              explain: "Agree in advance which direction counts as success for each indicator. Reporting indicators often rise when training works.",
            },
            {
              type: "single",
              prompt: "In the Ravensholt case, why did the review lead not rely on the near-total completion rate?",
              options: [
                "Time data and tests showed learners clicking through without engaging",
                "Completion rates are always inaccurate on mobile phones",
                "The director had asked for completion data to be excluded",
                "Completion is level 4 evidence, which needs a comparison group",
              ],
              answer: 0,
              feedback: [
                "Correct: other evidence showed that completion reflected clicking through, not learning.",
                "Nothing suggests the data was inaccurate; it measured the wrong thing for this question.",
                "The director asked why the induction was not working, not for data to be excluded.",
                "Completion is an activity measure, not organisational results.",
              ],
              explain: "Completion shows that learners reached the end. Combined with time data and learner tests, it showed the induction was being skipped.",
            },
          ],
          takeaways: [
            "A full review starts from a trigger and a purpose statement, and combines expert review, learner tests and data.",
            "Before relaunch, fix Critical findings and any finding that keeps a critical criterion below Met; the sign-off owner decides openly about other Major findings.",
            "Completion of a compulsory course says little about learning.",
            "Agree which direction counts as success for each indicator before the data arrives.",
          ],
        },
        {
          id: "case-studies-university-and-software",
          title: "Case studies: a university module and software tutorials",
          objectives: [
            "Compare how review triggers, methods and changes differ between learning contexts",
            "Explain how a release-driven review cycle keeps fast-changing content current",
            "Select a review approach that fits a described context",
          ],
          body: `The previous case was a one-off review prompted by incidents. These two cases show different triggers, methods and results: one planned review in higher education, and one continuous review cycle tied to software releases.

## Worked example: a first-year economics module

Dunmore University, a fictional university, runs a first-year online economics module for business students. The module team asks for a review after two years of complaints and a high fail rate on the final assessment.

**Methods.** A design reviewer from another faculty uses the university's course evaluation rubric. Platform data shows a drop-off point in week 3 and two quiz items with a proportion correct far below the rest. Three first-year students from another course take part in think-aloud sessions on weeks 2 and 3.

**Findings.** Week 3 holds nearly half the module's new content, in long readings with no worked examples. One low-scoring quiz item tests a concept taught only in week 5. The other had two defensible answers, so students who understood the idea could still be marked wrong. The final assessment asks students to analyse a real market using data, but the weekly practice asks only for definitions, so the practice and assessment are misaligned. Students in the sessions could not tell which readings were essential.

**What changed.** Week 3 was split across two weeks, with worked examples and short practice tasks that use real market data. The misplaced quiz item moved to week 5, and the ambiguous one was rewritten with a single best answer. Each week now opens with a short list marking readings as essential or optional. The team also wrote an evaluation plan: the summative evaluation after the next run would compare assessment results with previous years, while noting that the cohorts differ.

## Worked example: tutorials for scheduling software

Rotaweave, a fictional company, makes staff-scheduling software for restaurants and shops. Its online academy has dozens of short tutorials. Its interface changes every few weeks, so tutorials go out of date quickly, and support staff report customers following steps that no longer exist.

**Approach.** Instead of reviewing the academy once a year, the content team builds review into the release cycle:

1. Every tutorial is listed in an inventory with its owner, the screens it shows and its last review date.
2. The product team flags interface changes two weeks before each release. The inventory shows which tutorials show those screens.
3. Affected tutorials are reviewed before release. Steps that no longer work are Critical; screenshots that look different but whose steps still work are Minor.
4. Help-centre searches and support tickets that mention a tutorial are reviewed monthly as signals.
5. Twice a year, a heuristic review checks the academy as a whole.

**What changed.** Reviews became small and frequent instead of large and rare, and the team stopped finding broken tutorials from customer complaints.

## Comparing the cases

| | Dunmore University | Rotaweave |
|---|---|---|
| Trigger | Complaints and a high fail rate | Frequent interface changes |
| Type of review | One planned review | Continuous, release-driven review |
| Main methods | Rubric, analytics, think-aloud | Inventory, release triggers, support data |
| Biggest finding | Practice did not match the assessment | Steps that no longer existed |
| Change | Redesigned weeks, aligned practice, evaluation plan | Review built into every release |

## Misconception: "Case studies show the one right way to review"

Each case used the methods that fit its context, its risks and its time. The university needed depth on alignment; the software company needed speed and a reliable trigger. Borrow the reasoning behind each choice rather than copying the method.

## In practice

When you plan a review, describe your product's context first: how often it changes, what failure would cost and where the evidence already is. Then choose a one-off review, a continuous cycle or both.`,
          keyTerms: [
            { term: "Release-driven review", definition: "A review cycle triggered by product releases, so that learning content showing changed screens is checked before each release." },
            { term: "Content inventory", definition: "A list of learning products with their owners, contents, versions and review dates." },
          ],
          exercise: {
            type: "match",
            title: "Match the context to the review approach",
            prompt: "Match each situation to the review approach that fits it best.",
            pairs: [
              ["Software tutorials go out of date with every interface release", "Review affected tutorials before each release, using an inventory"],
              ["A module has a high fail rate and many complaints, and nobody knows why", "A planned review combining a rubric, analytics and learner sessions"],
              ["A safety induction is followed by incidents involving new starters", "An urgent review starting from the purpose and accuracy against current rules"],
              ["Learners stop at the same lesson, but the cause is unclear", "Inspect the lesson, then run think-aloud sessions on it"],
              ["A regulator updates the rules a compliance course teaches", "A subject expert review of every affected screen against the new rules"],
            ],
            explain: "The context, its risks and the evidence available decide the approach: frequent change needs a triggered cycle, unexplained problems need combined methods, and rule changes need targeted accuracy reviews.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A company's online product guides are edited by many teams, and the product changes monthly. Customers often report guides that describe old screens.",
              prompt: "Which approach best fits this context?",
              options: [
                "A thorough annual review of every guide by an external reviewer.",
                "Asking customers to rate each guide and fixing the lowest-rated ones.",
                "Map guides to screens and review affected guides before each release.",
                "Dating every guide so that customers can see how old its screens are.",
              ],
              answer: 2,
              feedback: [
                "An annual review leaves guides wrong for months after each monthly change.",
                "Ratings arrive after customers have already been misled.",
                "Correct: linking guides to screens and to the release cycle catches out-of-date content before customers see it.",
                "A date warns customers that a guide may be wrong, but the guide still misleads them.",
              ],
              explain: "Fast-changing content needs a review cycle triggered by change, with an inventory that shows what each change affects.",
            },
            {
              type: "single",
              prompt: "In the Dunmore case, which finding most directly explains the high fail rate on the final assessment?",
              options: [
                "Students could not tell which of the weekly readings were essential",
                "Practice asked for definitions; the assessment asked for interpretation",
                "One quiz item tested a concept that was taught later in the module",
                "Week 3 contained nearly half of all the new content in the module",
              ],
              answer: 1,
              feedback: [
                "This adds workload, but does not explain failure on the specific assessment task.",
                "Correct: students never practised the analysis the final assessment required, an alignment failure.",
                "This affects one weekly quiz item, not the final assessment.",
                "Overload in week 3 explains drop-off, but the assessment failure points to misaligned practice.",
              ],
              explain: "When practice and assessment ask for different performances, students are assessed on something they never practised.",
            },
          ],
          takeaways: [
            "Different contexts need different reviews: one-off and in depth, or continuous and triggered by change.",
            "Misaligned practice and assessment can explain poor results better than content volume.",
            "An inventory linking content to what it depends on lets a team review exactly what each change affects.",
            "Copy the reasoning from case studies, not the method.",
          ],
          resources: [
            { title: "Content management (Wikipedia)", url: "https://en.wikipedia.org/wiki/Content_management", note: "Managing content through its life cycle" },
          ],
        },
        {
          id: "building-a-quality-culture",
          title: "Building a quality culture",
          objectives: [
            "Design team routines that prevent repeated review findings, such as checklists, standards and retrospectives",
            "Create a maintenance schedule that keeps content current, with owners, review dates and triggers",
            "Plan a cycle of continuous improvement for a portfolio of learning products",
          ],
          body: `A single review improves a single product. A **quality culture** is what happens when a team uses what reviews teach to stop the same problems recurring, and keeps products good after launch. It is built from a few routines, not from slogans.

## Routines that prevent problems

| Routine | What it is | How it uses review findings |
|---|---|---|
| Review checklist | A short list of checks authors run before submitting work for review | Add an item whenever the same finding appears in several reviews |
| Design standards | Templates, a house style and an accessibility standard that every product follows | Fix a recurring problem once, in the template, instead of in every course |
| Retrospective | A short meeting after each project or review: what went well, what did not, what to change | Turns one team's lessons into a change everyone adopts |
| Calibration | Reviewers rating shared samples together from time to time | Keeps ratings consistent as reviewers join and leave |

An accessibility standard is a good example. Writing down the target, such as WCAG 2.2 level AA, who checks it and when, turns accessibility from a late surprise into a normal part of the work.

## Keeping content current

Content that was correct at launch drifts out of date as policies, products and evidence change. **Content currency** needs three things.

1. **An owner** for every product: a named person, not a team, who is responsible for keeping it correct.
2. **A scheduled review date** set by risk. A course teaching safety-critical or regulated procedures needs more frequent review than a general introduction.
3. **Triggers** for unscheduled review: a policy or regulation change, a product release, an incident, a cluster of learner complaints, or an analytics signal such as a sudden drop-off.

A **content inventory** brings this together.

| Product | Owner | Version | Last reviewed | Next review | Triggers | Status |
|---|---|---|---|---|---|---|
| Manual handling basics | Health and safety lead | 2.1 | March | September | Policy change, incident | Current |
| Expenses guide | Finance trainer | 1.4 | Two years ago | Overdue | Expenses system release | Review now |

Products that no longer serve a purpose should be **retired**, not left to decay. An out-of-date course still in the catalogue teaches the wrong thing to everyone who finds it.

## A simple improvement cycle

Continuous improvement repeats a small cycle: collect evidence from reviews, data and feedback; choose a few improvements that matter most; make them; check whether they worked; and make the successful ones standard, for example in a template.

## Worked example: a learning portfolio

:::example Quality routines at Tidewater Ferries
Tidewater Ferries, a fictional ferry operator, has about forty courses for crew and terminal staff. A retrospective after three reviews shows the same three findings each time: colour-only quiz feedback, missing transcripts and procedures with no named source.

The team adds three items to its review checklist, fixes the quiz template so that feedback always includes text, and adds a source field to the content template. Building the first content inventory shows twelve courses past their review date, including two on emergency procedures. The owners review those two at once, schedule the rest by risk, and retire three courses that no route or role still needs.

At the next retrospective, none of the three recurring findings appears in new courses.
:::

## Misconception: "Quality is the review team's job"

Reviews catch problems; routines prevent them. If quality depends on reviewers finding the same mistakes in every product, the team pays for those mistakes twice. Authors, developers and managers all own part of quality through the standards they follow and the time they plan for review and maintenance.

## In practice

Teams start small: one checklist, one template fix and an inventory of the highest-risk products. Organisational accessibility policies are a useful model, because they set out targets, responsibilities and review cycles explicitly.`,
          keyTerms: [
            { term: "Quality culture", definition: "Team routines and shared standards that use review findings to prevent problems and keep products good after launch." },
            { term: "Retrospective", definition: "A short meeting after a project or review to agree what went well, what did not and what to change." },
            { term: "Content currency", definition: "Keeping learning content correct over time, through owners, scheduled reviews and triggers." },
            { term: "Review trigger", definition: "An event that prompts an unscheduled review, such as a policy change, a release, an incident or an analytics signal." },
          ],
          exercise: {
            type: "reflect",
            title: "Design a quality routine",
            prompt:
              "Think about a team that produces learning content, ideally your own. Write: (1) three items for an author's pre-review checklist, based on problems you have seen more than once; (2) one change to a template or design standard that would prevent a recurring problem; (3) three rows of a content inventory, with owner, next review date and triggers; and (4) when the team would hold retrospectives and what would happen to their outcomes.",
            guidance: `A strong answer:

- Bases checklist items on problems that genuinely recur, and phrases each as a quick check an author can do, such as "every quiz gives text feedback, not colour alone".
- Proposes a template or standard change that removes a problem at its source rather than asking people to remember.
- Gives every inventory row a named owner, a review date justified by risk and at least one concrete trigger, such as a policy change or product release.
- Includes at least one product that should be reviewed now or retired, rather than presenting everything as current.
- Schedules retrospectives at natural points, such as the end of each project or review, and says who turns their outcomes into changes to checklists or templates.`,
          },
          check: [
            {
              type: "scenario",
              scenario:
                "Every accessibility review of a team's courses finds missing focus outlines on buttons. Each time, developers fix the affected course, and the next course has the same problem.",
              prompt: "What is the most effective change?",
              options: [
                "Fix the shared template; add a focus check to the authors' checklist.",
                "Ask reviewers to check focus outlines more carefully in future reviews.",
                "Lower it to Minor, since developers always fix it within a day of it being reported.",
                "Hold a meeting to remind developers that accessibility matters.",
              ],
              answer: 0,
              feedback: [
                "Correct: fixing the template removes the cause, and the checklist catches anything the template misses.",
                "Reviewers already find it; the problem is that it keeps being created.",
                "Speed of fixing does not reduce harm: keyboard users cannot see where they are until each fix, and the problem keeps returning.",
                "Reminders rarely change outcomes when the cause is built into a shared component.",
              ],
              explain: "Recurring findings point to a cause in shared templates or standards. Fix the cause once, and add a checklist item.",
            },
            {
              type: "single",
              prompt: "Which event should trigger an unscheduled review of a course on submitting expense claims?",
              options: [
                "A member of staff completing the course for the first time",
                "The course reaching its second year since launch",
                "A new designer joining the learning team",
                "The finance team changing the expense approval rules",
              ],
              answer: 3,
              feedback: [
                "Ordinary use of the course is not a reason to review it.",
                "Age alone is handled by the scheduled review date, not a trigger.",
                "A new team member does not change whether the content is correct.",
                "Correct: a change to the process the course teaches can make its content wrong immediately.",
              ],
              explain: "Triggers are events that may make content wrong or ineffective, such as policy changes, releases, incidents or analytics signals.",
            },
          ],
          takeaways: [
            "Use review findings to change checklists, templates and standards, so problems stop recurring.",
            "Give every product a named owner, a review date set by risk and triggers for unscheduled review.",
            "Keep a content inventory, and retire products that no longer serve a purpose.",
            "Run a small improvement cycle: evidence, a few changes, check the effect, then standardise what works.",
          ],
          resources: [
            { title: "Developing an Accessibility Policy (W3C WAI)", url: "https://www.w3.org/WAI/planning/org-policies/", note: "How organisations set accessibility targets, responsibilities and review cycles" },
          ],
        },
        {
          id: "course-review",
          title: "Course review and next steps",
          objectives: [
            "Summarise the main ideas of each module in your own words",
            "Assess your own readiness using the revision checklist",
            "Select the next course in the track that fits your next quality or design task",
          ],
          body: `You have worked through the whole of a quality review: deciding what quality means, building the tools, carrying out each kind of review, evaluating impact and running the process. This lesson pulls it together.

## Module by module

- **What quality means.** Quality is fitness for purpose for learners and the organisation. Seven dimensions keep a review complete, and internal and external reviews serve different needs.
- **ADDIE, SAM and iterative design.** Gated models put reviews at phase ends; iterative models review continuously, in small cycles.
- **Designing review rubrics.** Observable descriptors, justified weights, critical criteria and calibration make judgements consistent.
- **Alignment and accuracy reviews.** Trace outcomes to practice and assessment, check content against named, current sources, and keep terms consistent.
- **Accessibility and UDL reviews.** Combine automated and manual WCAG checks, write findings a developer can act on, and review flexibility with the UDL guidelines.
- **Usability and learner testing.** Watch representative learners attempt real tasks without leading them, and use heuristics and analytics as signals.
- **Evaluation models.** Kirkpatrick's four levels separate reaction, learning, behaviour and results. Plan from results down, and match each claim to its level.
- **Running a review process.** Roles, a scoped plan, a severity scale, an issue log, clear feedback, sign-off criteria and proportionate re-review.
- **Case studies and continuous improvement.** Choose methods to suit the context, and turn findings into routines that prevent problems.

## Revision checklist

| I can… | Where it was taught |
|---|---|
| Write a purpose statement and separate findings from preferences | Quality as fitness for purpose |
| Place reviews in a gated or iterative project | Review gates, continuous review and choosing a model |
| Write observable rubric descriptors and set critical criteria | Criteria, levels and observable descriptors; Checklists, rubrics and weighting |
| Calibrate reviewers | Calibrating reviewers |
| Audit alignment and check accuracy against sources | Auditing alignment; Subject expert accuracy reviews and source checking |
| Adapt a reusable course evaluation rubric to a product | A reusable course evaluation rubric |
| Write an accessibility finding a developer can act on | Manual accessibility checks and actionable findings |
| Review a course for flexibility against the UDL principles | Reviewing against the UDL guidelines |
| Plan and run a learner test without leading | Planning a learner test; Running sessions |
| Use heuristics and analytics as signals | Heuristic reviews and learning analytics |
| Plan evaluation across Kirkpatrick's levels | Kirkpatrick's four levels; Planning evaluation backwards from results |
| Tell formative from summative evaluation of a course | Formative and summative evaluation of a course |
| Assign roles and scope a review | Reviewer roles and scoping a review |
| Rate severity and keep an issue log | Severity ratings and issue logs |
| Write feedback and resolve disagreements | Writing feedback and handling disagreement |
| Report, sign off and re-review | Review reports, sign-off and re-review |
| Keep content current with owners and triggers | Building a quality culture |

## Worked example: one finding from start to finish

:::example Following a finding through the process
1. **Purpose.** Apprentice electricians must isolate a circuit safely before working on it.
2. **Review.** The subject expert finds that the lesson omits proving the tester before and after use. Skipping this step could cause serious harm, so the finding is Critical. Accuracy is also a critical criterion in the rubric, so the lesson cannot pass until the fix is verified.
3. **Log.** It is logged with location, criterion, the current standard as evidence, a recommendation and an owner.
4. **Fix and re-review.** The author adds the step. The reviewer verifies it against the standard and checks the quiz, which shared the same text.
5. **Sign-off.** With every Critical finding verified and accuracy re-rated as Met, the sign-off owner signs off the new version.
6. **Evaluation.** Supervisors observe isolations in apprentices' first month (level 3).
:::

## Misconception: "A review is a one-off event at the end"

Reviews belong throughout a product's life: in design, before release, after launch and whenever a trigger fires. The routines in the final module make that sustainable.

## Three ideas to keep

1. **Judge every product against its purpose, with evidence, not taste.**
2. **Watch real learners and plan evaluation from the results you need.**
3. **Make findings specific, ranked and owned, then use them to prevent problems.**

## In practice

Use the course evaluation rubric, issue log and evaluation plan templates in your own work, adapted to each product's purpose. The capstone asks you to use them all on a real lesson or course.

## Where to go next

- [Curriculum Mapping Studio](#/course/curriculum-mapping-studio), to review quality across a whole programme.
- [Create a Complete Mini Course](#/course/create-a-complete-mini-course), to design, review, pilot and evaluate a course of your own.
- [Educational App Usability Testing](#/course/educational-app-usability-testing), to go deeper into testing learning apps with users.`,
          keyTerms: [
            { term: "Quality review", definition: "A planned judgement of a learning product against its purpose, using defined criteria, evidence and roles." },
            { term: "Continuous improvement", definition: "Using evidence from reviews, data and feedback to make regular, planned improvements after launch." },
          ],
          exercise: {
            type: "match",
            title: "Match across the course",
            prompt: "Match each idea from the course to the description that fits it.",
            pairs: [
              ["Fitness for purpose", "Judging a product against its learners, their conditions and the organisation's need"],
              ["Review gate", "A planned point where work is reviewed and signed off before the next phase"],
              ["Critical criterion", "A rubric criterion that must be met whatever the total score"],
              ["Alignment audit", "Tracing each outcome to practice and assessment, and back"],
              ["Actionable finding", "Location, criterion, what happens, steps to reproduce and expected result"],
              ["Retrospective think-aloud", "Explaining decisions after a timed task, while watching a recording"],
              ["Level 3 evidence", "Observed behaviour at work some time after the course"],
              ["Severity rating", "Ranking a finding by the harm it causes"],
              ["Content inventory", "A list of products with owners, versions and review dates"],
            ],
            explain: "These ideas come from all nine modules, from defining quality to keeping products current after launch.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "You are asked to review a colleague's new e-learning module next week. You have a rubric template, two days and access to three learners from the target group.",
              prompt: "Which plan best uses what this course teaches?",
              options: [
                "Score the module on the template as it is, and send the scores to the colleague.",
                "Agree the purpose, adapt the rubric, review, test, log by severity and report.",
                "Test with the three learners only, because learner evidence is the most important.",
                "Ask the three learners to rate the module from 1 to 5 and report the average.",
              ],
              answer: 1,
              feedback: [
                "An unadapted template judges the module against someone else's purpose, and scores alone are not actionable.",
                "Correct: purpose, an adapted rubric, expert review, learner testing, a severity-rated log and a report cover the full process.",
                "Learner testing matters, but alignment, accuracy and accessibility need expert review too.",
                "Ratings are reaction data and do not show where the module succeeds or fails.",
              ],
              explain: "A full review starts from the purpose, adapts the tools, combines expert review with learner evidence, ranks findings and reports priorities.",
            },
            {
              type: "single",
              prompt: "Which statement best sums up the course's view of quality?",
              options: [
                "Quality is mainly about production values and a consistent visual style.",
                "Quality is shown by high completion rates and positive feedback.",
                "Quality is fitness for purpose, judged with evidence across several dimensions.",
                "Quality is decided by the most senior subject expert on the project.",
              ],
              answer: 2,
              feedback: [
                "Production values matter little unless they affect the purpose.",
                "Completion and satisfaction are signals, not proof of learning or impact.",
                "Correct: the course defines quality as fitness for purpose, judged against evidence on each dimension.",
                "Experts judge accuracy; overall quality depends on the purpose and several kinds of evidence.",
              ],
              explain: "Quality is fitness for purpose for learners and the organisation, judged with evidence across the quality dimensions.",
            },
          ],
          takeaways: [
            "Judge every product against its purpose, with evidence across the quality dimensions.",
            "Combine expert review, learner testing and data, and plan evaluation from the results you need.",
            "Run reviews with clear roles, severity ratings, an issue log and actionable feedback.",
            "Use findings to improve routines, so that quality continues after launch.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario:
              "A retail chain's till training is reviewed every two years. In between, the till software is updated several times, and staff complain that the training shows old screens.",
            prompt: "What change would best address this?",
            options: [
              "Review the modules showing changed screens before each software update.",
              "Move the scheduled review from every two years to every year.",
              "Replace the screenshots with written descriptions of each step instead.",
              "Ask staff to report any old screens they notice after each update.",
            ],
            answer: 0,
            feedback: [
              "Correct: a trigger tied to software updates, with an inventory of affected screens, catches changes before staff see them.",
              "A shorter fixed interval still misses updates that happen between reviews.",
              "Descriptions go out of date too, and learners need to see the real screens; the review trigger is the real gap.",
              "Relying on complaints means staff are misled before anything is fixed.",
            ],
            explain: "When content depends on something that changes often, tie reviews to that change with a trigger and an inventory.",
          },
          {
            type: "multi",
            prompt: "Which routines help prevent the same findings from recurring across a team's courses? Select all that apply.",
            options: [
              "Downgrading recurring findings to Cosmetic severity",
              "Adding a check to the authors' pre-review checklist",
              "Fixing the cause in a shared template",
              "Asking reviewers to look harder next time",
            ],
            answers: [1, 2],
            feedback: [
              "No: lowering severity hides the problem instead of preventing it.",
              "Yes: authors catch the problem before review.",
              "Yes: fixing a shared template fixes every course built from it.",
              "No: looking harder still catches the problem after it is built; the cause stays in place.",
            ],
            explain: "Checklists, template fixes and retrospectives prevent recurring problems. Changing ratings only hides them.",
          },
          {
            type: "single",
            prompt: "A course teaches a regulated procedure that changes from time to time. Which inventory entry is most appropriate?",
            options: [
              "Owner: the learning team. Next review: set by risk. Triggers: any regulatory change.",
              "Owner: the original author, who has since left. Next review: five years. Triggers: learner complaints.",
              "Owner: named compliance lead. Next review: in three years. Triggers: none before then.",
              "Owner: named compliance lead. Next review: set by risk. Triggers: any regulatory change.",
            ],
            answer: 3,
            feedback: [
              "A team is not a named owner, so nobody in particular acts when the trigger fires.",
              "An owner who has left cannot keep it current, and complaints arrive too late.",
              "With no trigger, the course could teach a superseded procedure until the three years are up.",
              "Correct: a named owner, a risk-based date and a trigger for regulatory change keep it current.",
            ],
            explain: "Every product needs a named owner, a review date set by risk and triggers for changes that could make it wrong.",
          },
          {
            type: "fill",
            prompt: "A short meeting after a project or review to agree what went well, what did not and what to change is called a ____.",
            accept: ["retrospective", "retro", "a retrospective"],
            explain: "Retrospectives turn the lessons of one project or review into changes the whole team adopts.",
          },
          {
            type: "scenario",
            scenario:
              "After a new induction launches, completion is near total and satisfaction ratings are high. Time data shows most learners finish in a quarter of the expected time, and supervisors report no change in how new starters work.",
            prompt: "What does this evidence most likely show?",
            options: [
              "The induction is working well, because completion and satisfaction are both high.",
              "The induction is too long, because learners finish it so quickly.",
              "Learners are clicking through; behaviour hasn't changed. Investigate.",
              "Supervisors are not observing properly, because learners clearly liked the course and rated it highly.",
            ],
            answer: 2,
            feedback: [
              "Completion and satisfaction are signals about finishing and feeling, not learning or behaviour.",
              "Finishing quickly here suggests skipping, not that the content is too long.",
              "Correct: very short times plus no change at level 3 point to learners skipping the content.",
              "Satisfaction does not contradict observed behaviour; it measures something different.",
            ],
            explain: "Combine signals: fast completion and no behaviour change suggest learners are not engaging, whatever the satisfaction scores say.",
          },
          {
            type: "scenario",
            scenario:
              "A university module has a high fail rate on its final project. Analytics show no unusual drop-off, and students rate the module well. A review finds the weekly activities ask students to summarise readings, while the final project asks them to design a study.",
            prompt: "What is the most likely cause of the fail rate?",
            options: [
              "The readings are too long for first-year students to finish.",
              "The practice does not match what the final project assesses.",
              "Students are not motivated, despite rating the module well.",
              "The final project marking is too harsh and should be relaxed.",
            ],
            answer: 1,
            feedback: [
              "No drop-off and good ratings make reading length an unlikely main cause.",
              "Correct: students never practise designing a study, so the assessment tests something they have not rehearsed.",
              "Nothing in the evidence points to motivation.",
              "The marking may be fine; the misalignment between practice and assessment is the clear finding.",
            ],
            explain: "When practice and assessment ask for different performances, poor results often follow even in a well-liked module.",
          },
        ],
      },
    },
  ],
  project: {
    title: "A full quality review of a real lesson or course",
    brief: `You have joined the review panel of the **Larkspur Learning Network**, a fictional partnership of small training providers, charities and colleges that share reviewers, so that each member's courses get an independent quality review. The panel has asked you to carry out a full review of one real lesson or short course, and to present your findings to its owner and to a sign-off owner who will decide what happens next.

Choose a product you can access in full and that takes learners somewhere between about 30 minutes and three hours. It can be:

- a lesson or short course you built yourself;
- an openly licensed course; or
- a course whose owner has given you written permission to review it.

Your audience is the product's owner, who will act on your findings, and a sign-off owner, real or role-played by a colleague, who needs a clear judgement and priorities.

**If you have no product or testers.** You may instead review the **Reporting a near miss** sample lesson from the lesson 4.1 exercise as a **practice capstone**. The sample is only a description, so first build it as a simple web page or slide deck, defects included: for example, cards that can only be dragged, a screenshot with no alt text and feedback shown only by border colour. A short stand-in video with automatic captions, or a marked placeholder, is enough. Allow about 90 minutes for this, on top of the review time. You then have something to scan, tab through, screen-read and put in front of testers. Write down any details you assume, such as how the lesson is delivered, and role-play the owner and sign-off owner with a colleague. For the learner test, ask two or three people who are new to warehouse work, such as friends or colleagues. If nobody is available, role-play the testers yourself and label every observation as simulated. Put "Practice capstone" on the cover of your report, and say in it that simulated observations are not evidence about real learners.

You will produce:

1. A review scope and plan, including a purpose statement.
2. A course evaluation rubric adapted from the module 3 template.
3. An alignment and accuracy review.
4. An accessibility and UDL review.
5. A small learner test with two or three representative learners.
6. An issue log with severity ratings.
7. A review report with prioritised recommendations.
8. An evaluation plan using Kirkpatrick's four levels.

:::warning Ethics
- Get written permission from the owner before reviewing someone else's course, and agree who will see your report. If you review an openly licensed course without the owner's involvement, keep the report private or share it only with the owner.
- Get informed consent from every learner tester. Explain that you are testing the course, not them, that they can stop at any time and how their data will be used.
- Anonymise your findings. Refer to learners as P1, P2 and P3, do not name authors in findings, remove personal data from screenshots, and delete recordings when the review is finished.
:::`,
    requirements: [
      "Written permission from the owner, or a note that the product is your own, openly licensed or the practice capstone sample, and informed consent from each learner tester are recorded before the review and the tests take place.",
      "The review plan states the product and version, the purpose statement, the dimensions, the sample, the methods, what is out of scope, the roles, the timeline, the deliverables and the sign-off criteria.",
      "The rubric is adapted from the module 3 template, with at least one row added, removed or marked N/A, product-specific descriptors, and every weight and critical criterion justified in one sentence.",
      "The alignment and accuracy review traces every outcome to practice and assessment, and checks at least five factual claims against named, current sources.",
      "The accessibility and UDL review includes an automated check, a keyboard walk-through, a screen reader spot check, a captions and transcripts check where media exists, and at least one observation for each UDL principle.",
      "The learner test uses a written script of three to six tasks, two or three representative learners (or, in a practice capstone, clearly labelled simulated testers), neutral prompts and an observation log that uses participant codes only.",
      "Every finding is in one issue log with the columns id, location, criterion, finding, evidence, severity, recommendation, owner and status, and a severity from the four-level scale; preferences are listed separately without a severity.",
      "The report has a one-page summary with an overall judgement against the purpose and a release recommendation, prioritised recommendations linked to issue ids, strengths, and the review's limitations.",
      "The evaluation plan covers all four Kirkpatrick levels, written from level 4 down, with an indicator, source, timing and owner for each level and a plan for collecting a baseline.",
    ],
    milestones: [
      {
        id: "scope-permissions-and-plan",
        title: "Scope, permissions and review plan",
        description: "Choose the product, get the owner's written permission if it is not your own, write the purpose statement and complete the review plan, including sign-off criteria (about 90 minutes). In a practice capstone, also build the sample lesson as a page or slide deck before you review it (about 90 minutes more).",
        checks: [
          "Permission, or a note that the product is your own, openly licensed or the practice capstone sample, is recorded with a date",
          "The purpose statement names the learners, the required performance, the conditions and the organisational need",
          "The plan lists the sample, the methods, what is out of scope and the sign-off criteria",
        ],
      },
      {
        id: "adapt-the-rubric",
        title: "Adapt the course evaluation rubric",
        description: "Adapt the module 3 template to the product's purpose: add, remove or mark rows N/A, rewrite descriptors with product-specific evidence, and justify weights and critical criteria (about 90 minutes).",
        checks: [
          "At least one row is added, removed or marked N/A, with a reason",
          "Every level 3 (Met) descriptor names evidence a reviewer could point to",
          "Each weight and critical criterion has a one-sentence justification linked to the purpose",
        ],
      },
      {
        id: "alignment-and-accuracy-review",
        title: "Alignment and accuracy review",
        description: "Trace each outcome forward to practice and assessment and each assessment back to an outcome, check factual claims against named sources, and check terminology for consistency (about 150 minutes).",
        checks: [
          "Every outcome is traced, and every gap or mismatch is logged as a finding",
          "At least five claims are checked against named, current sources, with the source recorded",
          "Inconsistent terms are listed with the preferred term",
        ],
      },
      {
        id: "accessibility-and-udl-review",
        title: "Accessibility and UDL review",
        description: "Run an automated check and the manual checks from module 5 on a sensible sample, then review the product against the three UDL principles (about 150 minutes).",
        checks: [
          "The sample covers every page template, interaction type and media type",
          "Each accessibility finding has a location, a success criterion, what happens, steps to reproduce and the expected result",
          "There is at least one UDL observation or recommendation for each principle",
        ],
      },
      {
        id: "learner-test",
        title: "Learner test with two or three learners",
        description: "Write the test script and tasks, recruit two or three representative learners and get their consent, run the sessions with neutral prompts, and summarise the observations (about 210 minutes).",
        checks: [
          "The script has a consent section, background questions, three to six realistic tasks and debrief questions",
          "The observation log separates what happened and participants' words from interpretation, using codes only",
          "Problems seen in more than one session, and any single serious problem, are identified",
        ],
      },
      {
        id: "issue-log",
        title: "Consolidate the issue log",
        description: "Merge every finding into one issue log, remove duplicates, rate each finding on the four-level severity scale and assign an owner and status (about 90 minutes).",
        checks: [
          "The log uses the nine columns from module 8, with no blank severity, owner or status",
          "Findings behind any critical criterion rated below Met are marked as blocking sign-off until verified",
          "Preferences are listed separately as suggestions, without a severity",
        ],
      },
      {
        id: "review-report",
        title: "Write the review report",
        description: "Write the report: a one-page summary with an overall judgement and release recommendation, scope and method, results by dimension, prioritised recommendations, accepted risks and limitations, with the log as an appendix (about 120 minutes).",
        checks: [
          "The summary fits on one page and states a judgement against the purpose and a release recommendation",
          "Related findings are grouped into recommendations, ordered by severity and linked to issue ids",
          "Strengths and the review's limitations are stated",
        ],
      },
      {
        id: "evaluation-plan",
        title: "Evaluation plan",
        description: "Write an evaluation plan for the product, starting from the result it should influence, with an indicator, source, timing and owner at each of Kirkpatrick's four levels (about 60 minutes).",
        checks: [
          "All four levels are covered, written from level 4 down",
          "Each indicator is specific enough to count or observe, and has an owner and timing",
          "A baseline and at least one other factor that could affect the level 4 indicator are named",
        ],
      },
    ],
    testCases: [
      {
        name: "Permission and consent are in place",
        steps: "Open your review plan and test notes. Find the permission record and the consent record for each learner tester, and compare their dates with the review and session dates.",
        expected: "Permission, or a note that the product is your own, openly licensed or the practice capstone sample, and each real tester's consent are recorded and dated before the review and sessions began. Any simulated testers in a practice capstone are labelled. Notes and the report use participant codes only.",
      },
      {
        name: "Findings can be reproduced by someone else",
        steps: "Pick three issue log entries at random. Give them to a colleague who has not seen the product and ask them to find each problem using only the location and evidence columns.",
        expected: "The colleague finds and confirms each problem within a few minutes, and the criterion named matches the rubric, a WCAG success criterion or a named source.",
      },
      {
        name: "Severity ratings are consistent",
        steps: "Give a colleague the four-level severity scale and five of your findings without your ratings. Ask them to rate each one, then compare.",
        expected: "Most ratings match. Any difference is discussed and resolved by reference to the scale's definitions, and any rating you change is updated in the log.",
      },
      {
        name: "The summary stands on its own",
        steps: "Give someone unfamiliar with the review only the summary page. Ask them to tell you the overall judgement, the three most important actions and the release recommendation.",
        expected: "They can state all three correctly in a few minutes without asking questions or reading the issue log.",
      },
      {
        name: "Outcomes trace through to assessment",
        steps: "Choose one course outcome. Follow it through your alignment review to the practice and assessment that support it.",
        expected: "The practice and assessment are named and match the level of the outcome's verb, or the gap is logged as a finding with a severity.",
      },
      {
        name: "The evaluation plan is usable",
        steps: "Read the level 3 and level 4 rows of your evaluation plan as if you were the named owner.",
        expected: "Each row tells the owner exactly what to measure, where the data comes from, when to collect it and how it compares with a baseline.",
      },
    ],
    rubric: [
      {
        criterion: "Planning, scope and ethics",
        levels: {
          excellent: "Permission and consent are documented in advance; the plan is complete, the sample is justified by risk, and sign-off criteria are agreed before any findings.",
          proficient: "Permission and consent are recorded and the plan covers the main items, with minor gaps in sample or scope.",
          developing: "Permission or consent is missing, or the plan omits the purpose, the sample or the sign-off criteria.",
        },
      },
      {
        criterion: "Adapted rubric",
        levels: {
          excellent: "Rows, descriptors, weights and critical criteria are all tailored to the product's purpose, observable and justified in writing.",
          proficient: "The template is adapted with some product-specific descriptors and justified critical criteria.",
          developing: "The template is used largely unchanged, or descriptors are vague and weights unexplained.",
        },
      },
      {
        criterion: "Alignment and accuracy",
        levels: {
          excellent: "Every outcome is traced both ways, claims are checked against named current sources, and gaps are logged precisely.",
          proficient: "Most outcomes are traced and the main claims are checked, with sources named.",
          developing: "Alignment is asserted rather than traced, or accuracy is checked without sources.",
        },
      },
      {
        criterion: "Accessibility and UDL",
        levels: {
          excellent: "Automated and manual checks cover a justified sample; findings are fully actionable; UDL recommendations target real barriers without changing what is assessed.",
          proficient: "Automated and manual checks are done and most findings are actionable; UDL is reviewed for each principle.",
          developing: "Only an automated check is used, findings are vague, or UDL is missing or confused with learning styles.",
        },
      },
      {
        criterion: "Learner testing",
        levels: {
          excellent: "Representative learners attempt realistic tasks with neutral facilitation; observations are logged separately from interpretation and drive specific findings.",
          proficient: "Two or three suitable learners complete scripted tasks, and observations lead to findings.",
          developing: "Testers are experts or already know the content, tasks are instructions or opinion questions, or results are not used. (In a practice capstone, colleagues new to warehouse work and clearly labelled simulated testers are acceptable.)",
        },
      },
      {
        criterion: "Issue log and severity",
        levels: {
          excellent: "Every finding is complete and reproducible, severities follow the scale consistently, and preferences are kept separate.",
          proficient: "The log has all nine columns and mostly consistent severities, with a few incomplete entries.",
          developing: "Findings are vague or duplicated, severities are inflated or missing, or preferences are mixed with findings.",
        },
      },
      {
        criterion: "Report and recommendations",
        levels: {
          excellent: "A one-page summary gives a clear judgement and release recommendation; findings are grouped into prioritised recommendations with strengths and limitations stated.",
          proficient: "The report has a summary, prioritised recommendations and links to the log, with minor gaps.",
          developing: "The report is the issue log, or it lacks a judgement, priorities or a release recommendation.",
        },
      },
      {
        criterion: "Evaluation plan",
        levels: {
          excellent: "Planned from level 4 down, with specific indicators, sources, timing, owners, a baseline and named other factors.",
          proficient: "All four levels are covered with indicators and timing, with some gaps in owners or baseline.",
          developing: "The plan relies on satisfaction data, or levels 3 and 4 are missing or vague.",
        },
      },
    ],
    estimatedMinutes: 960,
    stretch: [
      "Ask a second reviewer to rate the product with your rubric, calculate your exact agreement and resolve the differences.",
      "After the owner fixes the Critical and Major findings, run a proportionate re-review and a second round of learner testing.",
      "Add a heuristic evaluation using Nielsen's heuristics adapted to learning content, and compare its findings with your learner test.",
      "Write a content inventory entry for the product, with an owner, a risk-based review date and triggers.",
      "Use the optional triage function from module 8 to sort your issue log for the report.",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario:
          "A sponsor says a new onboarding module for hotel night managers is excellent because of its professional animation and voice-over. You have not yet seen a brief.",
        prompt: "What should you do before judging the module?",
        options: [
          "Score the animation and narration first, since the sponsor values them most.",
          "Compare the module with the most polished course the organisation has.",
          "Agree a purpose statement covering learners, performance, conditions and need.",
          "Ask a sample of learners whether they enjoyed the animation.",
        ],
        answer: 2,
        feedback: [
          "Production values are only relevant if they affect the purpose, which is not yet agreed.",
          "Another course's polish is not a reference point for this module's purpose.",
          "Correct: fitness for purpose needs an agreed purpose statement before any judgement.",
          "Enjoyment is reaction data and does not define what the module is for.",
        ],
        explain: "Quality is fitness for purpose, so a review starts by agreeing the purpose the product will be judged against.",
      },
      {
        type: "scenario",
        scenario:
          "A team is building a course on a new piece of software whose screens are still changing. The sponsor wants to see working pieces every two weeks and give feedback.",
        prompt: "Which approach to review fits best?",
        options: [
          "An iterative approach, with short review cycles on each working piece.",
          "A single review gate after development, when every screen is final.",
          "No reviews until launch, then a summative evaluation.",
          "A gated ADDIE project with one review at the end of each long phase.",
        ],
        answer: 0,
        feedback: [
          "Correct: changing requirements and frequent sponsor feedback suit iterative design with continuous review.",
          "One late gate would find problems when they are most expensive to fix.",
          "Skipping reviews until launch wastes the sponsor's offer of regular feedback.",
          "Long gated phases fit stable requirements, not a product that is still changing.",
        ],
        explain: "Iterative models such as SAM suit projects with changing requirements and frequent feedback, with review built into every cycle.",
      },
      {
        type: "scenario",
        scenario:
          "Two reviewers rate the same booking course. The only assessment of outcome 2 is a seating-plan task that learners who use a screen reader cannot complete. One logs this as Minor, because it affects a single screen; the other logs it as Critical. Accessibility is a critical criterion in the rubric.",
        prompt: "How should the review lead resolve this?",
        options: [
          "Settle on Major, halfway between the two ratings, and note that they disagreed.",
          "Keep Minor, because the number of screens affected shows how far the harm goes.",
          "Rate it Critical, as learners cannot reach outcome 2, and rate the criterion 1.",
          "Leave severity open until a learner test shows if anyone uses a screen reader.",
        ],
        answer: 2,
        feedback: [
          "Severity is judged against the scale, not split between two opinions.",
          "One screen is enough to stop a learner reaching an outcome.",
          "Correct: the barrier stops learners reaching an outcome, and a task that cannot be completed is level 1 on the rubric.",
          "Screen reader access is a requirement to check directly; it does not depend on who joins a test.",
        ],
        explain: "Severity follows the effect on learners, and the rubric rating follows the descriptors. Here both show a serious failure.",
      },
      {
        type: "scenario",
        scenario:
          "An outcome says learners will \"configure a firewall rule to block a given port\". The only assessment of it is a multiple-choice question asking which menu contains firewall settings.",
        prompt: "What kind of alignment finding is this?",
        options: [
          "A coverage finding that the outcome needs two or three more questions.",
          "The assessment tests recall, below the level of the outcome's verb.",
          "An accuracy finding about a menu name that may now be out of date.",
          "A usability finding about the format of the multiple-choice question.",
        ],
        answer: 1,
        feedback: [
          "More questions of the same kind would not help; the assessment must match the performance the outcome describes.",
          "Correct: the outcome requires learners to configure a rule, but the question only checks recall of a menu.",
          "Currency may matter too, but the main problem is the mismatch in level.",
          "Nothing suggests learners struggle to use the question.",
        ],
        explain: "An alignment audit checks that each assessment matches the performance and level of its outcome, not just that one exists.",
      },
      {
        type: "multi",
        prompt: "Which accessibility checks need a person rather than an automated checker? Select all that apply.",
        options: [
          "Whether alt text describes what the image is for",
          "Whether a form field has a programmatic label",
          "Whether captions match what the speaker says",
          "Whether an image element has an alt attribute at all",
        ],
        answers: [0, 2],
        feedback: [
          "Yes: a tool can see alt text exists but cannot judge whether it is meaningful.",
          "No: a missing label can be detected in the code.",
          "Yes: comparing captions with speech needs a person.",
          "No: a missing alt attribute is detectable in the code.",
        ],
        explain: "Automated tools find problems visible in the code. Judgements about meaning, accuracy and purpose need a person.",
      },
      {
        type: "scenario",
        scenario:
          "A professional course's outcome is \"explain to a client how a pension transfer would affect them\". The only accepted evidence is a 3,000-word essay, and several learners with dyslexia say the essay, not the content, is their barrier.",
        prompt: "Which UDL-based recommendation fits best?",
        options: [
          "Also accept a recorded explanation, marked on the same criteria.",
          "Remove the assessment requirement for learners with dyslexia.",
          "Reduce the essay to 1,500 words for every learner on the course.",
          "Provide the course content in a choice of learning styles.",
        ],
        answer: 0,
        feedback: [
          "Correct: offering another means of expression removes the barrier without changing what is assessed.",
          "Removing the assessment means the outcome is never evidenced.",
          "A shorter essay still makes writing the only means of showing the outcome.",
          "Learning styles are not supported by evidence, and the barrier is in the assessment format.",
        ],
        explain: "Multiple means of action and expression offers different ways to show the same outcome, judged on the same criteria.",
      },
      {
        type: "scenario",
        scenario:
          "During a usability test of an induction, a participant scrolls past the procedure steps twice and says, \"I'm sure it's here somewhere.\" You are the facilitator.",
        prompt: "What should you say?",
        options: [
          "\"The steps are just above you, under the heading.\"",
          "\"Lots of people miss that part, don't worry.\"",
          "\"Would it help to use the search box?\"",
          "\"What are you looking for at the moment?\"",
        ],
        answer: 3,
        feedback: [
          "This gives the answer away, so you lose the finding.",
          "This hints that there is something to miss and adds pressure.",
          "This suggests an action, which changes what the participant does.",
          "Correct: a neutral prompt keeps the participant's own reasoning visible.",
        ],
        explain: "Facilitators use neutral prompts that ask about the participant's thoughts without pointing to features or answers.",
      },
      {
        type: "fill",
        prompt: "In a quiz, 27 of 36 learners answer an item correctly. Its item difficulty, as a proportion correct, is ____.",
        accept: ["0.75", ".75", "75%", "75 per cent", "0.750"],
        explain: "Item difficulty is correct responses divided by all responses: 27 ÷ 36 = 0.75.",
      },
      {
        type: "scenario",
        scenario:
          "Three months after a course on safe chemical storage for school science technicians, a health and safety officer inspects prep rooms and records whether chemicals are stored as the course taught.",
        prompt: "Which Kirkpatrick level is this evidence?",
        options: [
          "Level 1, reaction",
          "Level 2, learning",
          "Level 3, behaviour",
          "Level 4, results",
        ],
        answer: 2,
        feedback: [
          "Reaction is how learners felt about the course.",
          "Learning is shown at the end of the course, usually in an assessment.",
          "Correct: it checks whether technicians apply the practice at work after the course.",
          "Results would be organisational measures, such as the number of storage incidents.",
        ],
        explain: "Observing practice in the workplace some time after the course is level 3, behaviour.",
      },
      {
        type: "single",
        prompt: "A sponsor wants a course to reduce errors in delivery paperwork. What should the evaluation plan settle first?",
        options: [
          "The questions on the end-of-course satisfaction survey",
          "The error indicator, its data owner and its baseline",
          "The pass mark for the quiz at the end of the course",
          "The date of the summative evaluation report to the board",
        ],
        answer: 1,
        feedback: [
          "Starting at level 1 leaves the sponsor's question unanswered.",
          "Correct: plan backwards from the result, and collect the baseline before launch.",
          "Level 2 evidence matters, but it follows from the result and behaviours you need.",
          "Reporting dates come after you know what you will measure.",
        ],
        explain: "Plan evaluation from level 4 down: the result, its indicator, its data owner and a baseline come first.",
      },
      {
        type: "scenario",
        scenario:
          "Three reviews in a row find an out-of-date dose chart in a live course for care home staff. Each time, the owner corrects it within a day. The pharmacy team reissues the chart whenever a supplier changes, and nobody tells the course owner.",
        prompt: "Which change would do most to stop this finding coming back?",
        options: [
          "Make each reissue of the chart a trigger for an unscheduled review.",
          "Shorten the interval between scheduled reviews to three months.",
          "Add a dose chart item to the checklist authors run before a review.",
          "Ask reviewers to compare the chart with the pharmacy's every time.",
        ],
        answer: 0,
        feedback: [
          "Correct: the chart goes wrong when it is reissued, so that event should prompt the owner to check the course.",
          "A shorter interval still leaves staff using an old chart until the next date comes round.",
          "Authors run that checklist before submitting work. This chart goes out of date after the course is live.",
          "Reviewers already find the problem each time; nothing here stops it being created again.",
        ],
        explain: "When a finding recurs, look for its cause. Here the source changes between reviews, so the fix is a trigger that tells the owner when it changes.",
      },
      {
        type: "scenario",
        scenario:
          "Two reviewers calibrate on one module and give the same rating on eight of ten criteria. On \"No barriers for disabled learners\", the accessibility reviewer gives 2 and the designer gives 4. The accessibility reviewer shows that a screen reader reads the steps on two screens in the wrong order. The designer had checked those screens only by eye.",
        prompt: "What should the review lead do about this criterion?",
        options: [
          "Rewrite the descriptor, as a two-level gap shows that its wording is unclear.",
          "Record a 3 as the agreed rating, as both reviewers looked at the same module.",
          "Settle it on the evidence, and let the accessibility reviewer rate it in future.",
          "Start the live reviews, as 80 per cent exact agreement is enough to go ahead.",
        ],
        answer: 2,
        feedback: [
          "A gap this size can come from wording, but here one reviewer had evidence the other lacked.",
          "A midpoint hides the disagreement, and the reading order is still wrong.",
          "Correct: the split comes from expertise, not wording, so use the evidence and give the criterion to someone who can judge it.",
          "The overall figure hides a two-level gap on accessibility, and large gaps need discussing first.",
        ],
        explain: "Before fixing a disagreement, find its cause. Unclear wording needs a better descriptor; a difference in expertise needs shared evidence and the right reviewer.",
      },
      {
        type: "multi",
        prompt: "A product is due for sign-off under typical criteria. None of its Minor or Cosmetic findings affects a critical criterion. Which of these situations would prevent sign-off? Select all that apply.",
        options: [
          "Several Cosmetic findings are scheduled for the next planned update of the course",
          "One Critical finding is marked Fixed but not yet verified",
          "A Minor finding is closed as Won't fix, with a reason",
          "A Major finding is open, and the sign-off owner has not accepted the risk",
        ],
        answers: [1, 3],
        feedback: [
          "No: Cosmetic findings can be scheduled for later.",
          "Yes: a Critical finding counts as open until the fix is verified.",
          "No: a Minor finding closed with a reason does not block sign-off.",
          "Yes: Major findings must be verified or accepted in writing by the sign-off owner.",
        ],
        explain: "Typical criteria need every Critical finding verified (Fixed is not enough), and every Major finding verified or accepted in writing. A finding that keeps a critical criterion below Met must be verified, whatever its severity.",
      },
      {
        type: "scenario",
        scenario:
          "At the end of a review, Accessibility, a critical criterion that must reach 3, is rated 2. The other critical criteria are rated 3 or 4, and the weighted mean is 3.4. No Critical findings are logged. One Major finding behind the Accessibility rating is open, and the sign-off owner offers to accept it in writing with a fix date.",
        prompt: "What should the review lead advise?",
        options: [
          "Release, because no Critical findings are open and a Major one can be accepted.",
          "Hold until the finding is fixed and verified and the criterion is re-rated.",
          "Release, because a weighted mean of 3.4 puts the course well above Met overall.",
          "Hold, and re-rate the finding as Critical so that the owner cannot accept it.",
        ],
        answer: 1,
        feedback: [
          "Accepting a risk does not change the rating, and a critical criterion below Met blocks a pass.",
          "Correct: the critical criterion blocks a pass until the work is done, checked and re-rated.",
          "A high mean cannot make up for a failed critical criterion.",
          "Severity records the effect on learners; it is not changed to force a decision.",
        ],
        explain: "The rubric decides whether the product passes, and severity rates each finding. A critical criterion below Met blocks a pass whatever the mean or the severity.",
      },
      {
        type: "scenario",
        scenario:
          "For your capstone, you want to review a colleague's online course and test it with three learners from its target group. The colleague is happy for you to look at it informally.",
        prompt: "Which plan meets the ethical requirements of a review?",
        options: [
          "Review on the informal yes, and ask learners for consent if you quote them.",
          "Get consent from the learners; the colleague's informal yes covers the review.",
          "Get written permission and agree the audience, then get consent and use codes.",
          "Get consent and use codes, then publish the report openly for others to learn.",
        ],
        answer: 2,
        feedback: [
          "Every participant needs informed consent before a session, whether or not you quote them.",
          "An informal yes is not written permission, and it does not settle who sees the report.",
          "Correct: written permission, informed consent and anonymised findings protect the owner and the learners.",
          "Who sees the report must be agreed with the owner first.",
        ],
        explain: "Get the owner's written permission and agree the audience for the report, get informed consent from testers, and anonymise findings.",
      },
    ],
  },
};
