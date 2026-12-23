export default {
  id: "interactive-quiz-authoring",
  code: "DFA-0783",
  track: "Educational Technology",
  version: 1,
  status: "published",
  school: "education",
  level: "beginner",
  updated: "2026-12",
  title: "Interactive Quiz Authoring",
  subtitle: "Write fair questions and build the engine that scores them",
  summary: "Learn to write quiz questions that measure what you intend, give feedback that teaches, and build an accessible, testable quiz engine in JavaScript with scoring, seeded shuffling and item analysis.",
  description: `A quiz is two things at once: a set of questions that a person wrote, and a small piece of software that delivers and scores them. Both halves can fail. A badly written question rewards test-wise guessing, and a badly built engine marks a correct answer wrong because of a trailing space. This course teaches both halves together.

You start with why we assess at all: diagnostic, formative and summative purposes, retrieval practice, and aligning every question to a measurable learning objective. You then learn which question type fits which job, and how to write clear stems, plausible distractors and feedback that teaches rather than just judges.

The second half is hands-on JavaScript. You will model questions as JSON, validate them, score every common question type (including partial credit, numeric tolerance and ordering), shuffle options reproducibly with a seeded random number generator, draw quizzes from item pools, and build an accessible quiz form in HTML. You finish with attempts, time limits and proportionate academic integrity, then analyse synthetic response data to find questions that need rewriting.

The capstone is a complete interactive quiz on a topic you choose, with its own engine, an item-writing review of your questions and an item analysis.`,
  audience: "Teachers, trainers, instructional designers and beginner developers who want to write better quiz questions and build the software that delivers them.",
  tags: [
    "assessment",
    "quiz",
    "formative assessment",
    "retrieval practice",
    "item writing",
    "distractors",
    "feedback",
    "scoring",
    "partial credit",
    "randomisation",
    "fisher-yates",
    "accessibility",
    "item analysis",
    "javascript",
    "qti",
  ],
  skills: [
    "Align quiz questions to measurable learning objectives with a blueprint",
    "Choose question types that fit what you want to measure",
    "Write clear stems, misconception-based distractors and feedback that teaches",
    "Model and validate quiz questions as JSON",
    "Implement and test scoring for choice, multiple-response, fill-in, numeric and ordering questions",
    "Build an accessible, reproducibly shuffled browser quiz with an engine separate from its UI",
    "Calculate and interpret item difficulty and discrimination on response data",
  ],
  objectives: [
    "Distinguish diagnostic, formative and summative purposes and design a quiz's settings to match its purpose",
    "Write measurable objectives and audit a quiz's coverage of them with a blueprint",
    "Evaluate quiz items for unclear stems, implausible distractors and cueing, and rewrite them",
    "Design a JSON data model for questions and implement a validator for it",
    "Implement and test scoring rules, including partial credit with penalties, answer normalisation, numeric tolerance and ordering",
    "Implement a seeded Fisher-Yates shuffle and draw fair quizzes from item pools",
    "Build an accessible quiz form whose feedback is announced to assistive technology",
    "Calculate item difficulty and a discrimination index and interpret them cautiously",
  ],
  prerequisites: {
    courses: [],
    knowledge: [
      "Able to write short JavaScript functions with variables, arrays, objects, loops and if statements (complete JavaScript Fundamentals first if you have not)",
      "For the item-analysis exercise: basic Python lists and functions (the capstone lets you do the same analysis in JavaScript instead)",
      "Basic familiarity with HTML elements and attributes (HTML and CSS Foundations covers this)",
    ],
  },
  resources: [
    {
      title: "Grouping Controls (W3C WAI forms tutorial)",
      url: "https://www.w3.org/WAI/tutorials/forms/grouping/",
      note: "How to use fieldset and legend for groups of radio buttons and checkboxes",
    },
    {
      title: "Understanding SC 2.2.1: Timing Adjustable (WCAG 2.2)",
      url: "https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html",
      note: "What WCAG requires when content sets a time limit",
    },
    {
      title: "Understanding SC 4.1.3: Status Messages (WCAG 2.2)",
      url: "https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html",
      note: "Announcing feedback and results without moving focus",
    },
    {
      title: "ARIA live regions (MDN)",
      url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions",
      note: "How aria-live and role=\"status\" announce changes",
    },
    {
      title: "1EdTech Question and Test Interoperability (QTI)",
      url: "https://www.1edtech.org/standards/qti/index",
      note: "The interchange standard for items, tests and results",
    },
    {
      title: "Fisher-Yates shuffle (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/Fisher%E2%80%93Yates_shuffle",
      note: "The algorithm, its history and common implementation mistakes",
    },
    {
      title: "Testing effect (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/Testing_effect",
      note: "Overview of research on retrieval practice and memory",
    },
    {
      title: "Item Statistics and Analysis (BYU Open Learning Network)",
      url: "https://open.byu.edu/Assessment_Basics/item_analsyis",
      note: "An open textbook chapter on difficulty and discrimination",
    },
  ],
  glossary: [
    {
      term: "Diagnostic assessment",
      definition: "Assessment before teaching that finds out what learners already know so you can decide where to start.",
    },
    {
      term: "Formative assessment",
      definition: "Low-stakes assessment during learning whose results are used to give feedback and adjust teaching.",
    },
    {
      term: "Summative assessment",
      definition: "Assessment at the end of a unit or course that judges or certifies what a learner has achieved.",
    },
    {
      term: "Retrieval practice",
      definition: "Learning by recalling information from memory, for example by answering quiz questions, rather than by rereading it.",
    },
    {
      term: "Learning objective",
      definition: "A statement of what a learner will be able to do, written with an observable verb so it can be measured.",
    },
    {
      term: "Blueprint",
      definition: "A plan that lists how many questions a quiz should include for each objective, and at which level.",
    },
    {
      term: "Item",
      definition: "A single question together with its answer key, feedback and metadata.",
    },
    {
      term: "Stem",
      definition: "The part of a question that poses the problem, before the options.",
    },
    {
      term: "Distractor",
      definition: "An incorrect option in a choice question, ideally built from a real misconception.",
    },
    {
      term: "Cueing",
      definition: "A flaw in an item that lets a test-wise learner find the answer without the knowledge being tested.",
    },
    {
      term: "Partial credit",
      definition: "A scoring rule that awards a fraction of the marks for a partly correct response.",
    },
    {
      term: "Normalisation",
      definition: "Transforming a typed answer into a standard form, such as trimmed and lower case, before comparing it with the key.",
    },
    {
      term: "Tolerance",
      definition: "The amount a numeric answer may differ from the correct value and still be marked correct.",
    },
    {
      term: "Seeded PRNG",
      definition: "A pseudo-random number generator that produces the same sequence every time it starts from the same seed.",
    },
    {
      term: "Fisher-Yates shuffle",
      definition: "An algorithm that produces an unbiased random permutation of a list by swapping each position with a randomly chosen earlier or equal position.",
    },
    {
      term: "Item pool",
      definition: "A set of interchangeable questions for the same objective, from which a quiz draws one or more at random.",
    },
    {
      term: "Item bank",
      definition: "An organised, searchable store of items with metadata, from which pools and quizzes are built.",
    },
    {
      term: "Live region",
      definition: "An area of a page marked with aria-live or a status role, whose changes are announced by screen readers.",
    },
    {
      term: "Item difficulty",
      definition: "The proportion of learners who answered an item correctly, often written p.",
    },
    {
      term: "Discrimination index",
      definition: "The difference between the proportion correct in a high-scoring group and in a low-scoring group.",
    },
    {
      term: "QTI",
      definition: "1EdTech Question and Test Interoperability, an XML standard for exchanging items, tests and results between systems.",
    },
  ],
  modules: [
    {
      id: "purposes-and-alignment",
      title: "Why we quiz: purposes and alignment",
      summary: "Diagnostic, formative and summative purposes, retrieval practice, measurable objectives and choosing question types.",
      lessons: [
        {
          id: "purposes-of-assessment",
          title: "Diagnostic, formative and summative assessment",
          objectives: [
            "Distinguish diagnostic, formative and summative purposes of assessment",
            "Explain retrieval practice and state its benefits without overclaiming",
            "Choose quiz settings, such as attempts and feedback timing, that fit a quiz's purpose",
          ],
          body: `Before you write a single question, decide what the quiz is *for*. The same question can serve very different purposes, and the purpose decides almost everything else: how many attempts learners get, when they see feedback, whether the score counts, and how worried they should be.

## Three purposes

**Diagnostic assessment** happens before teaching. It answers "what do these learners already know?" so that you can decide where to start, skip what they have mastered or spot gaps early. A diagnostic quiz should be low stakes and usually ungraded, because its only job is to give you honest information.

**Formative assessment** happens during learning. Its results are *used*: the learner gets feedback that helps them improve, and the teacher adjusts what happens next. A weekly practice quiz, an exit question at the end of a session and a self-check at the end of a lesson are all formative if someone acts on the result.

**Summative assessment** happens at the end of a unit or course and judges what has been achieved: a final exam, a certification test, an end-of-module assessment that counts towards a grade. The stakes are higher, so fairness, security and consistency matter more.

:::key The purpose is in the use
A question is not formative or summative by itself. The same item is formative when it triggers feedback and another try, and summative when its score goes into a final grade. Name the purpose first, then design the quiz around it.
:::

## Retrieval practice

Quizzes are not only a way to measure learning. Answering questions is also a way to learn. When you recall something from memory, you strengthen your ability to recall it later. Cognitive psychologists call this the **testing effect**, and the practice of deliberately using it **retrieval practice**. It is one of the better-established findings in learning research: in many studies, people who practised recalling material remembered it better later than people who spent the same time rereading it.

State it carefully, though. Retrieval practice works best when it is low stakes, when learners get feedback (especially after a wrong answer), when practice is spread out over time, and when questions are hard enough to require effort but not so hard that learners mostly fail. It does not replace teaching, and the size of the benefit varies between studies, materials and learners. Avoid quoting precise percentages you cannot trace to a source.

:::example Worked example: one unit, three quizzes
A trainer runs a four-week course on spreadsheets for adult learners. Here is how purpose shapes each quiz:

| Setting | Diagnostic (week 0) | Formative (weekly) | Summative (week 4) |
|---|---|---|---|
| Counts towards grade? | No | No, or very little | Yes |
| Attempts | One | Unlimited | One or two |
| Feedback | Summary for the trainer | Immediately, per question, with hints | After the quiz closes |
| Question order | Fixed | Shuffled each attempt | Drawn from pools |
| What happens next | Trainer skips week 1 basics for confident learners | Learner retries; trainer reteaches common errors | Result is recorded |

Notice that the formative quiz gives immediate, detailed feedback and unlimited attempts, because its job is learning. The summative quiz delays detailed feedback until everyone has finished, because its job is a fair judgement.
:::

## Real-world application

Learning management systems (LMSs) expose exactly these decisions as quiz settings: attempt limits, grading method across attempts, when learners can review their answers and the correct responses, and whether questions are shuffled. If you know a quiz's purpose, you can choose every setting deliberately instead of accepting the defaults. For how quiz tools fit into a wider platform, see [Learning Platform Basics](#/course/learning-platform-basics).

:::warning Common mistake
Grading every practice quiz. When each formative quiz counts towards a grade, learners have a reason to avoid risk, look up answers or share them, which destroys both the learning benefit and the honest information you wanted. Keep practice low stakes and save the stakes for summative assessment.
:::`,
          keyTerms: [
            {
              term: "Diagnostic assessment",
              definition: "Assessment before teaching that finds out what learners already know.",
            },
            {
              term: "Formative assessment",
              definition: "Low-stakes assessment during learning whose results are used for feedback and adjusting teaching.",
            },
            {
              term: "Summative assessment",
              definition: "Assessment at the end of a unit that judges or certifies achievement.",
            },
            {
              term: "Testing effect",
              definition: "The finding that recalling information from memory improves later retention more than restudying it.",
            },
          ],
          exercise: {
            type: "classify",
            title: "What is this quiz for?",
            prompt: "Read each situation and decide which purpose the quiz serves.",
            categories: ["Diagnostic", "Formative", "Summative"],
            items: [
              {
                text: "A five-question check on the first day of a chemistry course, used to decide which learners can skip the revision unit",
                category: "Diagnostic",
              },
              {
                text: "A placement quiz that routes new language learners to a beginner or intermediate class",
                category: "Diagnostic",
              },
              {
                text: "An unlimited-attempt practice quiz with hints after each wrong answer",
                category: "Formative",
              },
              {
                text: "An exit question at the end of a session that the teacher reads to plan the next lesson",
                category: "Formative",
              },
              {
                text: "A timed end-of-course exam whose score appears on a certificate",
                category: "Summative",
              },
              {
                text: "An end-of-module test that counts for 30% of the final grade",
                category: "Summative",
              },
            ],
            explain: "Diagnostic quizzes come before teaching and decide where to start. Formative quizzes happen during learning and their results are used for feedback. Summative quizzes come at the end and judge achievement, usually with consequences such as a grade or certificate.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A teacher uses the same ten questions twice: once as a practice quiz with feedback in week 2, and again as part of the end-of-term exam.",
              prompt: "Which statement is most accurate?",
              options: [
                "Formative in week 2 and summative in the exam: purpose depends on how results are used",
                "Formative in both, because they were written for practice and reusing them does not change that",
                "Summative in both, because the same questions later decide part of the final grade",
                "Neither: a question's purpose is fixed by its format, not by when it is used",
              ],
              answer: 0,
              feedback: [
                "Correct: purpose comes from use. Feedback and another try make it formative; a recorded judgement makes it summative.",
                "Where a question was written does not fix its purpose; its use does.",
                "Appearing in an exam later does not change what the week-2 practice was for.",
                "Format does not fix purpose: the same multiple-choice item can be formative or summative depending on use.",
              ],
              explain: "A question is not formative or summative in itself. Its purpose depends on what is done with the result.",
            },
            {
              type: "single",
              prompt: "Which description of retrieval practice is the most accurate?",
              options: [
                "Rereading notes is just as effective as answering questions about them, if the time spent is equal",
                "Recalling from memory tends to improve retention, though the size of the benefit varies",
                "Retrieval practice depends on grading: ungraded quizzes give little benefit because learners do not try",
                "Taking a quiz roughly doubles how much a learner remembers, according to research",
              ],
              answer: 1,
              feedback: [
                "Research on the testing effect finds that retrieval tends to beat rereading for later recall, even for equal study time.",
                "Correct: this states the finding and its limits without inventing numbers.",
                "Low-stakes practice is usually recommended; grading is not what makes it work.",
                "No reliable source supports a fixed multiplier like this; effects vary between studies.",
              ],
              explain: "The testing effect is well established, but its size varies, so describe it with its conditions rather than a precise figure.",
            },
          ],
          takeaways: [
            "Diagnostic quizzes decide where to start, formative quizzes drive feedback and adjustment, and summative quizzes judge achievement.",
            "Purpose is about how results are used, not about the questions themselves.",
            "Retrieval practice strengthens memory, works best low stakes with feedback and spacing, and should be described without invented statistics.",
            "Choose attempts, feedback timing and stakes deliberately to match the quiz's purpose.",
          ],
          resources: [
            {
              title: "Testing effect (Wikipedia)",
              url: "https://en.wikipedia.org/wiki/Testing_effect",
              note: "Overview of the research on retrieval and memory",
            },
          ],
        },
        {
          id: "aligning-to-objectives",
          title: "Aligning questions to measurable objectives",
          objectives: [
            "Rewrite a vague learning objective so that it is observable and measurable",
            "Build a blueprint that sets how many items each objective needs",
            "Implement a coverage report that finds untested objectives and untagged items",
          ],
          body: `A quiz is only as good as the claim you make from its score. If a learner scores 9 out of 10, you want to be able to say what they can *do*. That is only possible when every question is tied to a learning objective, and every important objective is tested. This match between what you teach, what you intend learners to achieve and what you assess is called **alignment**.

## Measurable objectives

A learning objective describes what a learner will be able to do, using a verb you can observe. Compare:

| Vague | Measurable |
|---|---|
| Understand fractions | Convert a fraction to a decimal, correct to two decimal places |
| Know about phishing | Identify three warning signs in a sample phishing email |
| Appreciate good charts | Choose an appropriate chart type for a given dataset and justify the choice |

"Understand", "know" and "appreciate" describe states inside someone's head. You cannot see them, so you cannot write a question that checks them directly. "Convert", "identify" and "choose and justify" describe actions, so the question almost writes itself.

The revised Bloom's taxonomy is a common way to think about the *level* of an objective. It lists six cognitive processes: remember, understand, apply, analyse, evaluate and create. You do not need to treat it as a strict ladder. Its practical value is a warning: if all your objectives say "apply" and "analyse" but every question asks learners to recall a definition, your quiz is misaligned, however well written each question is.

## Blueprints

A **blueprint** (sometimes called a test specification) is a small table that plans the quiz before you write it. It lists each objective and how many items it gets:

| Objective | Level | Items |
|---|---|---|
| obj-1 Identify cell references | Remember | 2 |
| obj-2 Write a SUM formula | Apply | 3 |
| obj-3 Debug a formula that returns an error | Analyse | 3 |

The weights should reflect how important each objective is and how much teaching time it received. A blueprint also protects you from a common drift: writing lots of questions on whatever was easiest to write about.

## Worked example: tagging and checking coverage

In software, alignment becomes data. Each question carries an \`objective\` field, and a few lines of code can check coverage:

\`\`\`javascript
const objectives = ["obj-1", "obj-2", "obj-3"];
const questions = [
  { id: "q1", objective: "obj-1" },
  { id: "q2", objective: "obj-2" },
  { id: "q3", objective: "obj-2" },
  { id: "q4", objective: "obj-7" },
];

const counts = {};
for (const id of objectives) counts[id] = 0;
for (const q of questions) {
  if (q.objective in counts) counts[q.objective] += 1;
}
console.log(counts); // { "obj-1": 1, "obj-2": 2, "obj-3": 0 }
\`\`\`

Two problems show up straight away. Objective \`obj-3\` has no questions at all, so a high score says nothing about debugging formulas. Question \`q4\` points at \`obj-7\`, which does not exist: probably a typo, or a question left over from an older version of the course. Both are easy to miss by eye in a bank of two hundred questions and trivial to catch in code.

## Real-world application

Many quiz tools let you tag questions with categories, outcomes or competencies, and some can report results per tag. Those reports are only meaningful if the tags are accurate and complete. A coverage check, run whenever the item bank changes, keeps them honest.

:::warning Common mistake
Counting items instead of checking what they measure. A blueprint might call for three items on obj-3, and the bank might contain three questions tagged obj-3, but if all three only ask learners to recall the name of an error message, they do not measure "debug a formula". Tags tell you where a question claims to belong. Reading the question tells you whether the claim is true.
:::`,
          keyTerms: [
            {
              term: "Alignment",
              definition: "The match between objectives, teaching activities and assessment.",
            },
            {
              term: "Measurable objective",
              definition: "An objective written with an observable verb, such as identify, calculate or justify.",
            },
            {
              term: "Blueprint",
              definition: "A plan listing how many items each objective gets in a quiz.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Write a blueprint coverage report",
            prompt: `Write \`coverageReport(objectives, questions)\`.

- \`objectives\` is an array of objective ids, such as \`["obj-1", "obj-2"]\`.
- \`questions\` is an array of objects with an \`id\` and an \`objective\` field.

Return an object with three properties:

- \`counts\`: an object with one key per objective id and the number of questions tagged with it (0 if none)
- \`uncovered\`: an array of objective ids that have no questions, in the order they appear in \`objectives\`
- \`unknown\`: an array of question ids whose \`objective\` is not in \`objectives\` (including a missing objective), in question order`,
            starter: `function coverageReport(objectives, questions) {
  const counts = {};
  // 1. Start every objective at 0.
  // 2. Count questions per objective, and remember questions with an unknown objective.
  // 3. Work out which objectives have no questions.
  return { counts, uncovered: [], unknown: [] };
}
`,
            solution: `function coverageReport(objectives, questions) {
  const counts = {};
  for (const id of objectives) counts[id] = 0;
  const unknown = [];
  for (const q of questions) {
    if (Object.prototype.hasOwnProperty.call(counts, q.objective)) {
      counts[q.objective] += 1;
    } else {
      unknown.push(q.id);
    }
  }
  const uncovered = objectives.filter((id) => counts[id] === 0);
  return { counts, uncovered, unknown };
}
`,
            tests: [
              {
                name: "counts questions per objective",
                check: "coverageReport(['a','b'], [{id:'q1',objective:'a'},{id:'q2',objective:'a'},{id:'q3',objective:'b'}]).counts.a === 2",
              },
              {
                name: "objectives with no questions have a count of 0",
                check: "coverageReport(['a','b'], [{id:'q1',objective:'a'}]).counts.b === 0",
              },
              {
                name: "lists uncovered objectives in order",
                check: "JSON.stringify(coverageReport(['a','b','c'], [{id:'q1',objective:'b'}]).uncovered) === '[\"a\",\"c\"]'",
              },
              {
                name: "lists questions with unknown or missing objectives",
                check: "JSON.stringify(coverageReport(['a'], [{id:'q1',objective:'a'},{id:'q2',objective:'z'},{id:'q3'}]).unknown) === '[\"q2\",\"q3\"]'",
              },
              {
                name: "handles an empty question list",
                check: "JSON.stringify(coverageReport(['a'], [])) === '{\"counts\":{\"a\":0},\"uncovered\":[\"a\"],\"unknown\":[]}'",
              },
            ],
            hints: [
              "Loop over objectives first and set counts[id] = 0 for each.",
              "For each question, check whether counts already has the question's objective as a key. If it does, add 1; otherwise push the question id onto unknown.",
              "uncovered is objectives.filter((id) => counts[id] === 0).",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which objective is written in the most measurable way?",
              options: [
                "Understand how averages work",
                "Appreciate why averages matter",
                "Calculate the mean of a list of up to ten numbers",
                "Be familiar with the main descriptive statistics",
              ],
              answer: 2,
              feedback: [
                "\"Understand\" describes an internal state, so you cannot observe it directly.",
                "\"Appreciate\" is an attitude, not an observable performance.",
                "Correct: \"calculate\" is observable, and the condition (up to ten numbers) makes it specific.",
                "\"Be familiar with\" gives no action a question could check.",
              ],
              explain: "Measurable objectives use observable verbs and, ideally, conditions that make the performance specific.",
            },
            {
              type: "scenario",
              scenario: "A course's objectives are mostly at the apply and analyse levels. The end-of-course quiz has 20 questions, and every one asks learners to recall a definition.",
              prompt: "What is the main problem?",
              options: [
                "The quiz should mix in harder recall questions so the scores spread out more",
                "The quiz is too short: twenty questions cannot reliably cover a whole course",
                "There is no problem, as long as the questions are clearly written",
                "The quiz is misaligned: it tests recall, not the application the objectives promise",
              ],
              answer: 3,
              feedback: [
                "Harder recall questions still measure recall; the objectives ask for application and analysis.",
                "Twenty questions may be fine; the issue is what they measure, not how many there are.",
                "Clear wording cannot fix a mismatch between what is measured and what is claimed.",
                "Correct: a high score would not show that learners can apply or analyse anything.",
              ],
              explain: "Alignment is about matching the level and content of questions to the objectives, not just writing good questions.",
            },
          ],
          takeaways: [
            "Alignment means every important objective is assessed and every question measures a stated objective.",
            "Measurable objectives use observable verbs; \"understand\" and \"know\" are not measurable as written.",
            "A blueprint sets how many items each objective gets before you start writing.",
            "Tagging questions with objective ids lets code find untested objectives and stray tags.",
          ],
        },
        {
          id: "choosing-question-types",
          title: "Question types and when to use each",
          objectives: [
            "Describe the common auto-scored and human-scored question types",
            "Choose a question type that fits what an objective asks learners to do",
            "Explain the weaknesses of true/false questions and calculate the effect of guessing",
          ],
          body: `Each question type is good at measuring some things and poor at measuring others. Choosing the type is a design decision that follows from the objective, not a matter of variety for its own sake.

## The common types

| Type | Learner does | Good for | Watch out for |
|---|---|---|---|
| Single choice | Picks one option | Concepts, diagnosis of specific misconceptions, applying a rule | Writing plausible distractors takes effort |
| Multiple response | Picks all options that apply | Recognising every member of a set, such as all the risks in a scenario | Scoring rules (all-or-nothing or partial credit) change results |
| True/false | Judges one statement | Quick checks of a clear-cut fact | 50% chance of guessing right |
| Fill-in-the-blank | Types a word or short phrase | Recall without options to recognise | Spelling, case and synonyms must be handled |
| Numeric | Types a number | Calculations | Rounding and units need a tolerance |
| Ordering | Arranges items in sequence | Procedures, timelines, priorities | One early mistake can shift every later item |
| Matching | Pairs items from two lists | Terms and definitions, symbols and meanings | The last pair can be found by elimination |
| Short answer | Writes a sentence or two | Explanations, reasons, justifications | Needs a human or a rubric to mark |
| Scenario-based | Applies knowledge to a described situation | Transfer to realistic contexts | Long scenarios add reading load |

A scenario-based question is not really a separate response format. It is usually a single-choice or multiple-response question whose stem describes a realistic situation, such as a patient record, a customer email or a block of code. The scenario is what makes it measure application rather than recall.

## Recognition versus recall

Choice-based types ask learners to *recognise* a correct answer among options. Fill-in, numeric and short answer ask them to *produce* it. Producing an answer is usually harder and closer to real tasks: nobody hands a nurse four possible dosages. Recognition questions are still valuable, because they are fast to answer, reliable to score, and a well-chosen set of distractors tells you exactly which misconception a learner holds.

## The trouble with true/false

True/false questions are quick to write, which is their main appeal. They have three serious weaknesses:

1. **Guessing.** A learner who knows nothing has a 50% chance on each item.
2. **Ambiguity.** Real knowledge is rarely absolute, so writers add qualifiers ("always", "never", "usually") that test-wise learners use as clues.
3. **Shallow evidence.** Knowing that a statement is false does not show that the learner knows what is true.

:::example Worked example: how much does guessing help?
Suppose a quiz has 10 true/false items and a pass mark of 7. A learner guesses every answer. The number correct follows a binomial distribution with 10 trials and probability 0.5. There are 2^10 = 1024 equally likely answer patterns. The number of patterns with exactly k correct is "10 choose k":

| Correct | Patterns |
|---|---|
| 7 | 120 |
| 8 | 45 |
| 9 | 10 |
| 10 | 1 |

That is 176 patterns out of 1024, about 17%. Roughly one pure guesser in six passes. With four-option single choice, the chance per item drops to 25%, and the chance of reaching 7 out of 10 by guessing drops below 1%.
:::

If you do use true/false, reduce the damage: use more items, avoid absolute words, or ask learners to correct false statements (for example, "False. Correct the underlined word"), which turns recognition into recall.

## Real-world application

A good habit is to start from the verb in the objective. "Calculate" suggests numeric. "Put in order" suggests ordering. "Identify all" suggests multiple response. "Explain" or "justify" suggests short answer, perhaps paired with a single-choice question for the auto-scored part. "Diagnose" or "decide what to do" suggests a scenario.

:::warning Common mistake
Choosing the type first because it is easy to auto-score. Converting "justify your choice of chart" into a true/false question about chart types makes marking easy, but it no longer measures justification. If the objective needs a written explanation, either keep a short answer item and mark it with a rubric, or rewrite the objective honestly.
:::`,
          keyTerms: [
            {
              term: "Recognition",
              definition: "Identifying a correct answer when it is shown among options.",
            },
            {
              term: "Recall",
              definition: "Producing an answer from memory without options to choose from.",
            },
            {
              term: "Scenario-based question",
              definition: "A question whose stem describes a realistic situation that the learner must apply knowledge to.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match each objective to a question type",
            prompt: "Match each learning objective to the question type that fits it best.",
            pairs: [
              [
                "Calculate the area of a rectangle, correct to one decimal place",
                "Numeric with tolerance",
              ],
              ["Put the steps of hand-washing in the correct sequence", "Ordering"],
              ["Identify every personal data item in a sample form", "Multiple response"],
              [
                "Explain why a chosen chart type suits a dataset",
                "Short answer marked with a rubric",
              ],
              [
                "Decide what a support agent should do next, given a customer's email",
                "Scenario-based single choice",
              ],
              ["Pair each HTML element with its purpose", "Matching"],
            ],
            explain: "The verb in the objective points to the type: calculate suggests numeric, sequence suggests ordering, identify every suggests multiple response, explain suggests short answer, deciding in context suggests a scenario, and pairing suggests matching.",
          },
          check: [
            {
              type: "single",
              prompt: "A quiz has 10 true/false items and a pass mark of 7. Roughly what proportion of pure guessers pass?",
              options: ["About 17%", "About 50%", "Exactly 70%", "About 1%"],
              answer: 0,
              feedback: [
                "Correct: 176 of the 1024 equally likely answer patterns have 7 or more correct, about 17%.",
                "50% is the chance on a single item, not the chance of 7 or more out of 10.",
                "The pass mark is 70%, but that is not the probability of a guesser reaching it.",
                "Below 1% is roughly the figure for four-option single choice, not true/false.",
              ],
              explain: "Add up the patterns with 7, 8, 9 and 10 correct (120 + 45 + 10 + 1 = 176) and divide by 2^10 = 1024.",
            },
            {
              type: "multi",
              prompt: "Which are genuine weaknesses of true/false questions? Select all that apply.",
              options: [
                "A guesser has a 50% chance on each item",
                "Qualifiers such as \"always\" and \"never\" act as clues",
                "They cannot be scored automatically",
                "Knowing a statement is false does not show the learner knows what is true",
                "They take longer to write than other question types",
              ],
              answers: [0, 1, 3],
              feedback: [
                "Yes: two options means a high chance of guessing right.",
                "Yes: test-wise learners know absolute statements are usually false.",
                "No: true/false is one of the easiest types to score automatically.",
                "Yes: rejecting a wrong claim is weaker evidence than producing the right one.",
                "No: true/false items are among the quickest to write; their weaknesses are guessing, clue words and shallow evidence.",
              ],
              explain: "True/false items are easy to score but invite guessing, rely on clue words and give shallow evidence.",
            },
          ],
          takeaways: [
            "Choose the question type from the verb in the objective, not from what is easiest to mark.",
            "Choice types test recognition; fill-in, numeric and short answer test recall or production.",
            "True/false invites guessing: about 17% of pure guessers reach 7 out of 10.",
            "Scenario-based questions use a realistic stem to measure application, usually with a choice format.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "Before a coding bootcamp starts, every learner takes a 15-question quiz. Nobody is graded, and the instructors use the results to put learners into groups that start at different points.",
            prompt: "Which purpose does this quiz serve?",
            options: ["Summative", "Diagnostic", "Retrieval practice only", "Formative"],
            answer: 1,
            feedback: [
              "Nothing is judged or certified, so it is not summative.",
              "Correct: it happens before teaching and decides where each learner starts.",
              "Learners may benefit from recalling, but the quiz's stated use is placement.",
              "Formative assessment happens during learning and feeds back into it; this is before the course starts.",
            ],
            explain: "A quiz before teaching whose results decide the starting point is diagnostic.",
          },
          {
            type: "multi",
            prompt: "You are setting up a weekly formative practice quiz. Which settings fit its purpose? Select all that apply.",
            options: [
              "Immediate feedback after each question",
              "Hints available after a wrong answer",
              "Several attempts allowed",
              "Scores count heavily towards the final grade",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes: formative quizzes exist to give feedback while it can still help.",
              "Yes: hints support learning without giving the answer away immediately.",
              "Yes: retrying after feedback is how the learning happens.",
              "No: heavy stakes encourage risk-avoidance and answer-sharing, undermining the purpose.",
            ],
            explain: "Formative quizzes are low stakes and built for feedback and another try.",
          },
          {
            type: "fill",
            prompt: "A plan that lists how many quiz items each objective should get, written before the items, is called a ____.",
            accept: ["blueprint", "test blueprint", "test specification", "assessment blueprint", "table of specifications", "test specifications"],
            explain: "A blueprint (or test specification) plans the number and level of items per objective.",
          },
          {
            type: "order",
            prompt: "Put these steps for building an aligned quiz in a sensible order.",
            items: [
              "Write measurable objectives",
              "Draw up a blueprint of items per objective",
              "Choose a question type for each blueprint row, from its objective's verb",
              "Write the items and tag each with its objective",
              "Run a coverage check against the blueprint",
            ],
            explain: "Objectives come first, the blueprint plans coverage, the objective's verb suggests the type, items are written and tagged, and a coverage check confirms nothing was missed.",
          },
          {
            type: "single",
            prompt: "Which objective is best measured with a numeric question with a tolerance?",
            options: [
              "Put the steps of solving a speed problem in the correct order, from data to answer",
              "Identify every unit of speed in a list that mixes speed, distance and time units",
              "Calculate a car's speed from distance and time, to one decimal place",
              "Explain why speed is a rate, using an example from a car journey",
            ],
            answer: 2,
            feedback: [
              "Sequencing suits an ordering question.",
              "Identifying all members of a set suits multiple response.",
              "Correct: a calculated value with a stated precision is exactly what numeric questions with tolerance handle.",
              "Explanations need a short answer item.",
            ],
            explain: "The verb \"calculate\" and a stated precision point to a numeric question with a tolerance.",
          },
          {
            type: "short",
            prompt: "A colleague says: \"Quizzes are just for grading, so practice quizzes are a waste of class time.\" Write a short reply based on this module.",
            modelAnswer: "Quizzes also cause learning. Recalling information from memory, the testing effect, tends to improve later retention more than rereading, especially when practice is low stakes, includes feedback and is spaced out. Formative quizzes also tell the teacher what to reteach. The size of the benefit varies, so practice quizzes complement teaching rather than replacing it.",
            keyPoints: [
              "Retrieval practice (the testing effect) improves later retention",
              "Works best low stakes, with feedback and spacing",
              "Formative results inform teaching",
              "Avoids overclaiming: benefits vary and quizzes do not replace teaching",
            ],
          },
        ],
      },
    },
    {
      id: "writing-good-items",
      title: "Writing good items",
      summary: "Clear stems, distractors built from real misconceptions, avoiding cueing, and feedback, hints and worked solutions that teach.",
      lessons: [
        {
          id: "stems-and-distractors",
          title: "Clear stems and plausible distractors",
          objectives: [
            "Apply the cover-the-options test to check that a stem poses a complete problem",
            "Build distractors from real learner misconceptions",
            "Describe the item format used throughout this course",
          ],
          body: `A choice question has two parts. The **stem** poses the problem. The **options** are the possible answers: one or more correct answers (the key) and the incorrect ones, called **distractors**. Most weak items fail in one of these two places.

## Write the whole problem in the stem

A good stem can be answered before the learner reads the options. Try the **cover-the-options test**: hide the options and read the stem alone. If a knowledgeable person could say the answer, the stem is complete. If they would ask "what about it?", the problem is hiding in the options.

| Weak stem | Better stem |
|---|---|
| Photosynthesis: | Which gas do plants take in from the air for photosynthesis? |
| Which of the following is true about the median? | What is the median of 3, 8, 2, 9 and 4? |

Other stem guidelines follow from the same idea:

- **Ask one thing.** A stem that tests two ideas gives you an ambiguous result when the learner gets it wrong.
- **Phrase it positively** where you can. "Which of these is *not* a renewable source?" is easy to misread under time pressure. If a negative is essential, make it visible in bold or capitals.
- **Cut decoration.** Background that does not affect the answer adds reading load and disadvantages slower readers without measuring anything. A scenario is fine when the learner must *use* its details.

## Distractors should be wrong for a reason

A distractor is useful only if some learners who lack the target knowledge would choose it. Implausible options, such as an obvious joke answer, are eliminated instantly, which turns a four-option question into a two-option guess.

The best source of distractors is real mistakes. Each distractor should represent a specific misconception, so that a learner's choice *tells you something*. Good places to find misconceptions:

- answers learners gave when you asked the same question as fill-in or short answer
- common errors in homework, forum posts and support tickets
- the steps of a procedure, with one step skipped or reversed

Many item-writing guides also note that three plausible options often work as well as four or five, because the extra options are rarely plausible enough to be chosen. Quality matters more than count.

## Worked example: rewriting an item

Here is a weak item:

> What is the mean? (a) 5 (b) 500 (c) a type of average (d) blue

The stem is incomplete, and options (b), (c) and (d) are not plausible answers to anything. Rewrite it with a complete stem and distractors drawn from known errors with the numbers 2, 4 and 9:

| Option | Where it comes from |
|---|---|
| **5** | Correct: (2 + 4 + 9) / 3 |
| 4 | The median: confusing mean with middle value |
| 15 | The sum: forgetting to divide |
| 7.5 | Dividing by 2 instead of the number of values |

Every wrong answer now diagnoses something, and each can carry feedback aimed at that misconception.

## The item format used in this course

From here on, items are plain JavaScript objects that can be stored as JSON. Each option has a stable \`id\`, and the answer key lists option ids rather than positions, so the key still works after the options are shuffled:

\`\`\`json
{
  "id": "stats-mean-01",
  "type": "single",
  "objective": "obj-2",
  "stem": "What is the mean of 2, 4 and 9?",
  "options": [
    { "id": "a", "text": "5", "feedback": "Correct: (2 + 4 + 9) / 3 = 5." },
    { "id": "b", "text": "4", "feedback": "4 is the median, the middle value." },
    { "id": "c", "text": "15", "feedback": "15 is the sum. Divide it by how many values there are." },
    { "id": "d", "text": "7.5", "feedback": "There are three values, so divide by 3, not 2." }
  ],
  "correct": ["a"]
}
\`\`\`

Module 3 turns this into a full data model with validation.

:::warning Common mistake
Writing the correct answer first and then inventing "something wrong" for the rest. Distractors invented this way tend to be implausible or accidentally correct. Start from the mistakes learners actually make, and write the feedback for each distractor at the same time: if you cannot say which misconception it represents, it probably does not belong.
:::`,
          keyTerms: [
            {
              term: "Stem",
              definition: "The part of an item that poses the problem.",
            },
            {
              term: "Key",
              definition: "The correct option or options of a choice item.",
            },
            {
              term: "Distractor",
              definition: "An incorrect option, ideally representing a specific misconception.",
            },
            {
              term: "Cover-the-options test",
              definition: "Checking that a stem can be answered with the options hidden.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Sort the distractors",
            prompt: "The stem is: \"A shop sells a jacket for 80 pounds in a 25% off sale. What was the original price?\" The correct answer is 106.67 pounds. Decide whether each candidate distractor is plausible (it comes from a real error) or weak (implausible or a giveaway).",
            categories: ["Plausible: based on a real error", "Weak: implausible or a giveaway"],
            items: [
              {
                text: "100 pounds (adding 25% of 80 back on)",
                category: "Plausible: based on a real error",
              },
              {
                text: "60 pounds (taking 25% off again)",
                category: "Plausible: based on a real error",
              },
              {
                text: "105 pounds (adding 25 pounds instead of 25%)",
                category: "Plausible: based on a real error",
              },
              {
                text: "8,000 pounds",
                category: "Weak: implausible or a giveaway",
              },
              {
                text: "It depends on the shop",
                category: "Weak: implausible or a giveaway",
              },
              {
                text: "A jacket",
                category: "Weak: implausible or a giveaway",
              },
            ],
            explain: "The plausible distractors each come from a specific mistake: treating 25% off as 25% of the sale price, applying the discount twice, or treating a percentage as a fixed amount. The weak ones are implausible or do not answer the question, so nobody who reads the stem would choose them.",
          },
          check: [
            {
              type: "single",
              prompt: "Which stem passes the cover-the-options test?",
              options: [
                "HTML forms:",
                "Radio buttons, checkboxes and the fieldset element in HTML forms:",
                "Which of the following statements about radio buttons is correct?",
                "Which HTML element should wrap a group of related radio buttons?",
              ],
              answer: 3,
              feedback: [
                "This is a topic label, not a question.",
                "This names a topic but asks nothing.",
                "The problem is hidden in the options, so the stem alone cannot be answered.",
                "Correct: an expert could answer this with the options hidden.",
              ],
              explain: "A complete stem poses the whole problem, so a knowledgeable reader could answer it before seeing the options.",
            },
            {
              type: "single",
              prompt: "Why are distractors based on misconceptions more useful than random wrong answers?",
              options: [
                "They show which misconception a learner holds, so feedback can address it",
                "They make the item harder, which raises the quiz's reliability",
                "They let the item be scored with partial credit for near-misses",
                "They make the question longer, which makes it harder",
              ],
              answer: 0,
              feedback: [
                "Correct: each distractor becomes a diagnostic signal with targeted feedback.",
                "Harder is not the aim: learners who have the knowledge should still choose the key, and difficulty alone does not make a quiz reliable.",
                "Single-choice items are scored right or wrong; the value of a misconception distractor is what it reveals.",
                "Length is not the goal; extra length can even add unwanted reading load.",
              ],
              explain: "Misconception-based distractors are chosen by learners who hold that misconception, which tells you what to reteach.",
            },
          ],
          takeaways: [
            "A good stem poses the whole problem; check it with the cover-the-options test.",
            "Ask one thing per item, phrase positively, and cut decoration that does not affect the answer.",
            "Build each distractor from a real misconception and write its feedback at the same time.",
            "Give options stable ids and key them by id, so shuffling never breaks the answer key.",
          ],
        },
        {
          id: "avoiding-cueing",
          title: "Avoiding cueing and test-wiseness",
          objectives: [
            "Recognise length, grammatical, absolute-word, position and \"all of the above\" cues",
            "Rewrite an item to remove a cue",
            "Implement an automated check that flags common cues for human review",
          ],
          body: `Some learners are good at taking tests. They can often find the answer to a poorly written item without knowing the content, by spotting patterns that item writers leave behind. Those patterns are called **cues**, and the skill of exploiting them is called **test-wiseness**. Every cue you remove makes the score a more honest measure of what the learner knows.

## The common cues

**Length.** Writers tend to add qualifications to the correct answer to make it completely true, so it ends up the longest option. Test-wise learners learn to "pick the longest". Keep options a similar length, or occasionally make a distractor the most detailed one.

**Grammar.** If the stem ends with "an" and only one option starts with a vowel, or the stem says "which *are*" and only one option is plural, the grammar gives the answer away. Put the article inside the options ("a ..." / "an ...") or rewrite the stem.

**Absolute words.** Distractors that contain "always" or "never" are usually false, and experienced test takers know it. Correct answers tend to contain softer words like "usually" or "often".

**"All of the above".** If a learner can see that two options are correct, they can choose "all of the above" without checking the rest. It also means the key is often the last option. Use a multiple-response item instead.

**"None of the above".** When it is the key, it shows only that a learner can reject wrong answers, not that they know the right one. In a numeric question it also hides whether they could calculate the answer.

**Position.** Many writers unconsciously put the key in the middle positions. Shuffling options (Module 4) removes this cue when the order of options does not matter.

**Word repetition.** If the stem mentions "photosynthesis" and only one option repeats a word from the stem, it stands out.

## Worked example: removing a length cue

> Why does the sky look blue on a clear day? (a) Because it is cold (b) Because the sea reflects onto it (c) Because air molecules scatter shorter, bluer wavelengths of sunlight more strongly than longer, redder ones (d) Because of pollution

Option (c) is three times longer than the others and the only one with any detail. Rewrite the options to a similar length and detail:

> (a) Air scatters blue light more than red light (b) Water vapour absorbs red light (c) The ocean's colour reflects onto the air (d) Ozone gives off blue light

Now each distractor is a short, specific claim that a learner with a misconception might believe.

## Automating the obvious checks

Some cues can be detected by code. A checker will never replace a human reviewer, but it can flag items for a closer look across a whole item bank:

\`\`\`javascript
const options = [
  { id: "a", text: "It is cold" },
  { id: "b", text: "It reflects blue light more strongly than red light" },
  { id: "c", text: "The sea is blue" },
];
const correct = ["b"];
const key = options.find((o) => correct.includes(o.id));
const others = options.filter((o) => !correct.includes(o.id));
const avg = others.reduce((sum, o) => sum + o.text.length, 0) / others.length;
console.log(key.text.length, avg); // 51 12.5
console.log(key.text.length > 1.5 * avg); // true: flag it
\`\`\`

Thresholds such as "1.5 times the average" are judgement calls. A flag means "a human should look at this", not "this item is broken".

## Real-world application

Item-writing reviews in schools, exam boards and training teams often use a checklist of these cues. A review pass where a colleague who did not write the item tries to answer it "test-wisely", without the content knowledge, is a quick way to find cues you have become blind to.

:::warning Common mistake
Over-correcting by making the key the shortest option every time. A new pattern is still a pattern. Aim for options of similar length and let the position and length of the key vary.
:::`,
          keyTerms: [
            {
              term: "Cue",
              definition: "A feature of an item that reveals the answer to someone without the target knowledge.",
            },
            {
              term: "Test-wiseness",
              definition: "Skill at exploiting cues and test conventions rather than content knowledge.",
            },
            {
              term: "Absolute word",
              definition: "A word such as always or never that makes a statement easy to reject.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Build a cue checker",
            prompt: `Write \`findCues(item)\`. An item has \`options\` (an array of \`{ id, text }\`) and \`correct\` (an array of option ids).

Return an array of cue codes, in this order, including each code only when its rule applies:

1. \`"longest-correct"\`: the item has exactly one correct option and at least one distractor, and the correct option's text length is **more than 1.5 times** the average text length of the distractors
2. \`"all-of-the-above"\`: any option's text contains "all of the above" (any letter case)
3. \`"none-of-the-above"\`: any option's text contains "none of the above" (any letter case)
4. \`"absolute-word"\`: any **distractor** contains the whole word "always" or "never" (any letter case). "Nevertheless" does not count.

Return \`[]\` when no rule applies.`,
            starter: `function findCues(item) {
  const cues = [];
  const correct = item.options.filter((o) => item.correct.includes(o.id));
  const distractors = item.options.filter((o) => !item.correct.includes(o.id));
  // Add each cue code in order when its rule applies.
  return cues;
}
`,
            solution: `function findCues(item) {
  const cues = [];
  const correct = item.options.filter((o) => item.correct.includes(o.id));
  const distractors = item.options.filter((o) => !item.correct.includes(o.id));
  if (correct.length === 1 && distractors.length > 0) {
    const avg = distractors.reduce((sum, o) => sum + o.text.length, 0) / distractors.length;
    if (correct[0].text.length > 1.5 * avg) cues.push("longest-correct");
  }
  if (item.options.some((o) => /all of the above/i.test(o.text))) cues.push("all-of-the-above");
  if (item.options.some((o) => /none of the above/i.test(o.text))) cues.push("none-of-the-above");
  if (distractors.some((o) => /\\b(always|never)\\b/i.test(o.text))) cues.push("absolute-word");
  return cues;
}
`,
            tests: [
              {
                name: "a clean item has no cues",
                check: "findCues({ correct: ['b'], options: [{id:'a',text:'Paris'},{id:'b',text:'Lyon'},{id:'c',text:'Nice'}] }).length === 0",
              },
              {
                name: "flags a much longer correct option",
                check: "JSON.stringify(findCues({ correct: ['b'], options: [{id:'a',text:'It is red'},{id:'b',text:'It reflects blue light more strongly than red light'},{id:'c',text:'It is cold'}] })) === '[\"longest-correct\"]'",
              },
              {
                name: "flags all of the above in any case",
                check: "findCues({ correct: ['a'], options: [{id:'a',text:'Cats and dogs'},{id:'b',text:'Rats and mice'},{id:'c',text:'ALL OF THE ABOVE'}] }).includes('all-of-the-above')",
              },
              {
                name: "flags none of the above and absolute words in distractors, in order",
                check: "JSON.stringify(findCues({ correct: ['a'], options: [{id:'a',text:'Usually'},{id:'b',text:'Never'},{id:'c',text:'None of the above'}] })) === '[\"none-of-the-above\",\"absolute-word\"]'",
              },
              {
                name: "matches whole words only",
                check: "findCues({ correct: ['a'], options: [{id:'a',text:'Seven'},{id:'b',text:'Nevertheless'},{id:'c',text:'Eight'}] }).length === 0",
              },
            ],
            hints: [
              "Compute the average distractor length with reduce, then compare: correct[0].text.length > 1.5 * avg.",
              "Use a case-insensitive regular expression such as /all of the above/i with .test(text).",
              "For whole words, use word boundaries: /\\b(always|never)\\b/i.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A stem reads: \"A device that converts direct current to alternating current is called an ...\" The options are: (a) transformer (b) rectifier (c) inverter (d) generator.",
              prompt: "Which cue does this item contain?",
              options: [
                "An incomplete stem: it fails the cover-the-options test",
                "A grammatical cue: only one option fits the article \"an\"",
                "No cue: every option is a plausible single-word device name",
                "A length cue: the key is much longer than the others",
              ],
              answer: 1,
              feedback: [
                "The stem passes: an expert could say \"inverter\" with the options hidden. The giveaway is the article at the end.",
                "Correct: only \"inverter\" starts with a vowel, so \"an\" gives the key away to anyone who notices the grammar.",
                "The article at the end of the stem gives information that has nothing to do with electronics.",
                "The options are all single words of similar length.",
              ],
              explain: "Ending the stem with \"a\" or \"an\" creates a grammatical cue. Move the article into the options or rewrite the stem.",
            },
          ],
          takeaways: [
            "Cues let test-wise learners score without the target knowledge, which makes scores less honest.",
            "Watch for length, grammar, absolute words, position, word repetition and \"all/none of the above\".",
            "Replace \"all of the above\" with a multiple-response item.",
            "Automated cue checks flag items for human review; they do not decide quality on their own.",
          ],
        },
        {
          id: "feedback-that-teaches",
          title: "Feedback, hints and worked solutions",
          objectives: [
            "Distinguish verification, correct-answer and elaborated feedback",
            "Write per-option feedback, progressive hints and worked solutions",
            "Implement a response function that chooses feedback, a hint or a worked solution by attempt",
          ],
          body: `In a formative quiz, the feedback is where most of the learning happens. "Incorrect" tells a learner they have a problem. Good feedback tells them *what* the problem is and how to fix it.

## Levels of feedback

| Level | Example | What it gives the learner |
|---|---|---|
| Verification | "Incorrect." | Whether they were right |
| Correct answer | "Incorrect. The answer is 5." | The right answer, but not why |
| Elaborated | "15 is the sum. To find the mean, divide the sum by how many values there are: 15 / 3 = 5." | The misconception and how to fix it |

Reviews of feedback research generally find that feedback which explains is more useful for learning than feedback that only says right or wrong, and that feedback aimed at the task works better than comments about the person ("Well done, you're clever"). The effects vary with the learner and the task, so treat this as a sound default rather than a law.

## Per-option feedback

Because each distractor represents a misconception (the previous two lessons), each one can carry its own feedback. Write it at the same time as the distractor:

- Name what the learner probably did: "15 is the sum."
- Point to the fix without lecturing: "Divide the sum by how many values there are."
- Keep it short enough to read in a few seconds.
- Give the *correct* option feedback too. Confirming the reasoning helps learners who guessed right.

## Hints and worked solutions

A **hint** is a nudge that keeps the learner thinking. It should make the next attempt easier without giving the answer away: "How many numbers are in the list?" is a hint; "The answer is 5" is not.

A **worked solution** shows every step of a correct solution. It is the right response once the learner has used their attempts, because at that point another hint is just frustrating. Worked solutions are especially valuable for procedures such as calculations.

A common pattern in formative quizzes is progressive:

1. Wrong first attempt: per-option feedback plus a hint, and another try.
2. Wrong final attempt: per-option feedback plus the worked solution.
3. Correct at any point: the correct option's confirming feedback.

## Worked example: data for feedback

The item format from the previous lessons gets two new fields:

\`\`\`json
{
  "id": "stats-mean-01",
  "stem": "What is the mean of 2, 4 and 9?",
  "options": [
    { "id": "a", "text": "5", "feedback": "Correct: the sum 15 divided by 3 values." },
    { "id": "c", "text": "15", "feedback": "15 is the sum of the values." }
  ],
  "correct": ["a"],
  "maxAttempts": 2,
  "hint": "After adding the values, what do you divide by?",
  "solution": "Add the values: 2 + 4 + 9 = 15. There are 3 values, so the mean is 15 / 3 = 5."
}
\`\`\`

(Only two options are shown to keep the example short.) A learner who chooses "15" on the first attempt sees "15 is the sum of the values. Hint: After adding the values, what do you divide by?" If they choose it again on the second attempt, they see the per-option feedback and the worked solution.

## Timing

Immediate feedback suits formative practice: the learner can act on it while the problem is still in mind. For summative quizzes, detailed feedback and correct answers are usually released after the quiz closes, so learners who take the quiz later cannot be handed the answers. Many LMSs let you set this separately for "during the attempt", "immediately after" and "after the quiz closes".

:::warning Common mistake
Feedback that only repeats the correct answer. "The correct answer is B" does not explain why the learner's choice was wrong, so the same misconception comes back next week. Address the specific wrong choice, then point to the right reasoning.
:::`,
          keyTerms: [
            {
              term: "Elaborated feedback",
              definition: "Feedback that explains why an answer is right or wrong and how to correct it.",
            },
            {
              term: "Hint",
              definition: "A prompt that helps a learner make progress without revealing the answer.",
            },
            {
              term: "Worked solution",
              definition: "A complete, step-by-step solution shown after the learner has used their attempts.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Choose feedback by attempt",
            prompt: `Write \`respond(item, selectedId, attempt)\`. The item is single choice. It has \`options\` (each with \`id\`, \`text\` and \`feedback\`), \`correct\` (an array holding the key's option id), \`maxAttempts\`, \`hint\` and \`solution\`. \`attempt\` is 1 for the first try.

Return an object \`{ correct, message }\`:

- If \`selectedId\` is not one of the item's option ids: \`{ correct: false, message: "Please choose an option." }\`
- If the choice is correct: \`correct: true\` and the option's feedback as the message
- If it is wrong and \`attempt < maxAttempts\`: \`correct: false\`, message is the option's feedback, then \`" Hint: "\`, then the hint
- If it is wrong and \`attempt >= maxAttempts\`: \`correct: false\`, message is the option's feedback, then \`" Solution: "\`, then the solution`,
            starter: `function respond(item, selectedId, attempt) {
  const option = item.options.find((o) => o.id === selectedId);
  return { correct: item.correct.includes(selectedId), message: "" };
}
`,
            solution: `function respond(item, selectedId, attempt) {
  const option = item.options.find((o) => o.id === selectedId);
  if (!option) return { correct: false, message: "Please choose an option." };
  if (item.correct.includes(selectedId)) return { correct: true, message: option.feedback };
  if (attempt < item.maxAttempts) {
    return { correct: false, message: option.feedback + " Hint: " + item.hint };
  }
  return { correct: false, message: option.feedback + " Solution: " + item.solution };
}
`,
            tests: [
              {
                name: "correct choice returns its feedback",
                check: "(() => { const item = { options: [{id:'a',text:'5',feedback:'Yes.'},{id:'c',text:'15',feedback:'Sum.'}], correct:['a'], maxAttempts:2, hint:'Divide.', solution:'15/3=5.' }; const r = respond(item, 'a', 1); return r.correct === true && r.message === 'Yes.'; })()",
              },
              {
                name: "first wrong attempt adds the hint",
                check: "(() => { const item = { options: [{id:'a',text:'5',feedback:'Yes.'},{id:'c',text:'15',feedback:'Sum.'}], correct:['a'], maxAttempts:2, hint:'Divide.', solution:'15/3=5.' }; const r = respond(item, 'c', 1); return r.correct === false && r.message === 'Sum. Hint: Divide.'; })()",
              },
              {
                name: "final wrong attempt adds the worked solution",
                check: "(() => { const item = { options: [{id:'a',text:'5',feedback:'Yes.'},{id:'c',text:'15',feedback:'Sum.'}], correct:['a'], maxAttempts:2, hint:'Divide.', solution:'15/3=5.' }; return respond(item, 'c', 2).message === 'Sum. Solution: 15/3=5.'; })()",
              },
              {
                name: "an unknown option asks the learner to choose",
                check: "(() => { const item = { options: [{id:'a',text:'5',feedback:'Yes.'}], correct:['a'], maxAttempts:2, hint:'h', solution:'s' }; const r = respond(item, 'z', 1); return r.correct === false && r.message === 'Please choose an option.'; })()",
              },
            ],
            hints: [
              "Handle the missing option first: if find returns undefined, return the \"Please choose an option.\" object.",
              "Then check item.correct.includes(selectedId) for the correct case.",
              "Compare attempt with item.maxAttempts to choose between the hint and the solution.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A learner answers 15 to \"What is the mean of 2, 4 and 9?\". Which feedback is most likely to help?",
              options: [
                "Not quite. Read the section on averages again, then have another go.",
                "Don't worry, maths is hard for everyone. Keep going and it will come.",
                "You added the values, but the total still has to be shared out equally.",
                "Incorrect. The mean of 2, 4 and 9 is 5, so check your working.",
              ],
              answer: 2,
              feedback: [
                "This says the answer is wrong and sends the learner away to reread, but not what went wrong.",
                "Comments about the person rather than the task rarely help the learner fix the error.",
                "Correct: it names the probable error, stopping at the sum, and points to the missing step without giving the answer.",
                "This gives the answer and a vague nudge, but not the reason, so the misconception may return.",
              ],
              explain: "Elaborated, task-focused feedback that names the misconception helps the learner correct it.",
            },
            {
              type: "multi",
              prompt: "Which are good hints for \"What is the mean of 2, 4 and 9?\" Select all that apply.",
              options: [
                "Try again and check your arithmetic carefully.",
                "After adding the values, what do you divide by?",
                "Add 2, 4 and 9 to get 15, then divide by 3 to get 5.",
                "How many values are in the list?",
              ],
              answers: [1, 3],
              feedback: [
                "No: this gives the learner nothing new to work with.",
                "Yes: it nudges the learner towards the division step.",
                "No: this is a worked solution. It gives the answer away, so save it for after the last attempt.",
                "Yes: it points to the missing step without giving the answer away.",
              ],
              explain: "A hint makes the next attempt easier without revealing the answer.",
            },
          ],
          takeaways: [
            "Elaborated feedback explains the error and the fix; verification alone rarely helps learning.",
            "Write per-option feedback for every option, including the key.",
            "Use hints while attempts remain and a worked solution after the last attempt.",
            "Give detailed feedback immediately in formative quizzes and after closing in summative ones.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "An item asks: \"Which of these is a renewable energy source?\" The options are: (a) Coal (b) Natural gas (c) Solar power, which is generated from sunlight and will not run out on human timescales (d) Oil.",
            prompt: "What is the most important flaw?",
            options: [
              "A grammatical cue: \"a\" in the stem fits only some of the options",
              "A word-repeat cue: the key repeats \"renewable\" from the stem",
              "The stem fails the cover-the-options test, so it cannot be answered alone",
              "A length cue: the key is far more detailed than the distractors",
            ],
            answer: 3,
            feedback: [
              "The stem's grammar fits all four options.",
              "The key does not contain \"renewable\". It stands out through its extra detail instead.",
              "The stem is a complete question that an expert could answer without seeing the options.",
              "Correct: the extra detail on the solar option makes it stand out to a test-wise learner.",
            ],
            explain: "When only the key carries qualifications and detail, length becomes a cue. Make the options similar in length.",
          },
          {
            type: "single",
            prompt: "Which is the best replacement for an item whose options end with \"All of the above\"?",
            options: [
              "An item that asks learners to select every correct option",
              "An item that offers \"Both A and B\" in place of \"All of the above\"",
              "An item that lists \"All of the above\" first rather than last",
              "An item that ends with \"None of the above\" instead",
            ],
            answer: 0,
            feedback: [
              "Correct: multiple response asks learners to judge every option, which is what \"all of the above\" was trying to do.",
              "This still lets partial knowledge find the key, and the letter references break when options are shuffled.",
              "Moving it does not stop learners choosing it after spotting two correct options.",
              "\"None of the above\" has its own problems and changes the meaning.",
            ],
            explain: "\"All of the above\" lets partial knowledge find the key. Multiple response measures the same thing without that shortcut.",
          },
          {
            type: "multi",
            prompt: "Which features make per-option feedback effective? Select all that apply.",
            options: [
              "It points to how to correct the reasoning",
              "It is the same message for every wrong option",
              "It is short enough to read in a few seconds",
              "It names the misconception the chosen option represents",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Yes: the learner needs a way forward, not just a verdict.",
              "No: identical messages waste the diagnostic value of each distractor.",
              "Yes: long feedback is skipped, especially on mobile.",
              "Yes: naming the misconception makes the feedback specific.",
            ],
            explain: "Effective per-option feedback is specific to the choice, points to the fix and stays short.",
          },
          {
            type: "code",
            prompt: "Complete the line that decides whether a learner's chosen option id is in the answer key.",
            language: "javascript",
            code: "const isCorrect = item.correct.____(selectedId);",
            accept: ["includes"],
            explain: "item.correct is an array of option ids, so includes(selectedId) returns true when the chosen id is in the key.",
          },
          {
            type: "fill",
            prompt: "The skill of finding answers from flaws in items, rather than from content knowledge, is called test-____.",
            accept: ["wiseness"],
            explain: "Test-wiseness is the skill of exploiting cues and test conventions.",
          },
          {
            type: "scenario",
            scenario: "A learner has used both attempts on a calculation item and is still wrong. The quiz is formative.",
            prompt: "What should the quiz show now?",
            options: [
              "Another hint and a third attempt, repeated until they get it right",
              "The feedback for their choice and a worked solution showing every step",
              "Nothing until the quiz closes, so learners cannot share the solution",
              "Only the word \"Incorrect\"",
            ],
            answer: 1,
            feedback: [
              "Endless hints frustrate learners; the attempt limit exists for a reason.",
              "Correct: once attempts are used up, a worked solution shows the full reasoning.",
              "Delaying feedback suits summative quizzes, not formative practice.",
              "Verification alone teaches nothing at the point where help is most needed.",
            ],
            explain: "In formative practice, a worked solution after the final attempt turns a failure into a learning moment.",
          },
        ],
      },
    },
    {
      id: "data-and-scoring",
      title: "Quiz data and scoring logic",
      summary: "Model questions as JSON, validate them, and implement tested scoring for choice, multiple-response, fill-in, numeric and ordering questions.",
      lessons: [
        {
          id: "quiz-data-model",
          title: "A JSON data model for questions",
          objectives: [
            "Design JSON representations for several question types, including feedback and metadata",
            "Separate items, quizzes and attempts in a data model",
            "Implement a validator that rejects malformed items before learners see them",
            "Describe what QTI is for at an orientation level",
          ],
          body: `A quiz engine is only as reliable as its data. If one item has a typo in its answer key, the engine will mark every learner wrong on that question, confidently and silently. A clear data model and a validator that runs whenever items change prevent that.

## Three kinds of record

Keep three things separate:

- **Item**: one question with its options, answer key, feedback and metadata. It does not know which quizzes use it.
- **Quiz**: a list of item ids (or pools to draw from) plus settings: attempts, time limit, shuffling, when feedback is shown.
- **Attempt**: one learner's responses to one quiz on one occasion, with timestamps and scores.

Keeping them separate means you can fix a typo in an item once and every quiz that uses it benefits, and you can analyse attempts later without copying question text into every record.

## Items by type

Every item shares some fields: \`id\`, \`type\`, \`stem\`, \`objective\`, \`hint\`, \`solution\` and \`metadata\`. The answer key depends on the type:

\`\`\`json
[
  { "id": "geo-01", "type": "single", "stem": "Which city is the capital of Australia?",
    "options": [{ "id": "a", "text": "Canberra" }, { "id": "b", "text": "Sydney" }],
    "correct": ["a"] },
  { "id": "bio-03", "type": "fill", "stem": "Plants make glucose by ____.",
    "accept": ["photosynthesis"] },
  { "id": "phy-07", "type": "numeric", "stem": "What is g at Earth's surface, in m/s²?",
    "value": 9.81, "tolerance": 0.05, "toleranceType": "absolute" },
  { "id": "hist-02", "type": "ordering", "stem": "Order these events, earliest first.",
    "items": [{ "id": "p", "text": "Printing press" }, { "id": "s", "text": "Steam engine" }],
    "correctOrder": ["p", "s"] }
]
\`\`\`

(Feedback and metadata are left out here to keep the example short.) Notice that keys refer to ids, never to positions, so shuffling options or ordering items on screen can never break them.

## Metadata

Metadata is data *about* the item. Useful fields include the objective id, tags, an author, a \`version\` number, a \`status\` such as draft, reviewed or retired, and statistics gathered later, such as difficulty. Version numbers matter: if you fix an item after 200 learners have answered it, your analysis should know which version each learner saw.

## Worked example: validating an item

A validator is a function that returns a list of problems. An empty list means the item is safe to publish:

\`\`\`javascript
function checkChoiceKey(item) {
  const ids = item.options.map((o) => o.id);
  const errors = [];
  if (item.correct.length === 0) errors.push("no correct option");
  for (const id of item.correct) {
    if (!ids.includes(id)) errors.push("key refers to missing option " + id);
  }
  return errors;
}

console.log(checkChoiceKey({ options: [{ id: "a" }, { id: "b" }], correct: ["c"] }));
// [ 'key refers to missing option c' ]
\`\`\`

Returning *all* problems, rather than stopping at the first, lets an author fix everything in one pass. In a real system, the validator runs when an author saves an item and again in automated tests over the whole bank. A general-purpose alternative is JSON Schema, a standard vocabulary for describing the shape of JSON documents, but rules such as "the key must refer to an existing option" usually still need code.

## Interchange: QTI

Your JSON format is fine inside your own tool. To move items between systems, such as from an authoring tool to an item bank or an LMS, the education sector uses the 1EdTech **Question and Test Interoperability (QTI)** standard. QTI 3.0 (final release, May 2022) is XML-based. A single-choice item is a \`qti-assessment-item\` containing a \`qti-choice-interaction\` with \`qti-simple-choice\` options, and the key lives in a \`qti-response-declaration\` with a \`qti-correct-response\`. The ideas match the model in this lesson: items, interactions, keys and response processing. Packaging and moving content between platforms is covered in [Learning Content Interoperability](#/course/learning-content-interoperability).

:::warning Common mistake
Storing the answer key as an option position, such as \`"answer": 2\`. It works until someone reorders the options in an editor or the engine shuffles them, and then the key silently points at a different option. Key by stable ids.
:::`,
          keyTerms: [
            {
              term: "Item",
              definition: "One question with its key, feedback and metadata, independent of any quiz.",
            },
            {
              term: "Attempt",
              definition: "One learner's responses to one quiz on one occasion.",
            },
            {
              term: "Validator",
              definition: "A function that checks data against rules and returns a list of problems.",
            },
            {
              term: "QTI",
              definition: "1EdTech Question and Test Interoperability, an XML standard for exchanging assessment items, tests and results.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Validate a question object",
            prompt: `Write \`validateItem(item)\`, which returns an array of error strings (empty when the item is valid). Check, in this order:

1. \`"id is required"\` when \`id\` is not a non-empty string
2. \`"stem is required"\` when \`stem\` is not a non-empty string (whitespace only counts as empty)
3. \`"unknown type"\` when \`type\` is not one of \`TYPES\`. In that case, return the errors immediately.

For \`single\` and \`multiple\` items only, also check:

4. \`"needs at least 2 options"\`
5. \`"duplicate option id"\` when two options share an id
6. \`"correct must list existing option ids"\` when \`correct\` is missing, empty, or contains an id that is not an option
7. \`"single needs exactly one correct option"\` for a \`single\` item whose \`correct\` does not have exactly one entry`,
            starter: `const TYPES = ["single", "multiple", "fill", "numeric", "ordering"];

function validateItem(item) {
  const errors = [];
  if (typeof item.id !== "string" || item.id.trim() === "") errors.push("id is required");
  // Add the remaining checks.
  return errors;
}
`,
            solution: `const TYPES = ["single", "multiple", "fill", "numeric", "ordering"];

function validateItem(item) {
  const errors = [];
  if (typeof item.id !== "string" || item.id.trim() === "") errors.push("id is required");
  if (typeof item.stem !== "string" || item.stem.trim() === "") errors.push("stem is required");
  if (!TYPES.includes(item.type)) {
    errors.push("unknown type");
    return errors;
  }
  if (item.type === "single" || item.type === "multiple") {
    const options = Array.isArray(item.options) ? item.options : [];
    if (options.length < 2) errors.push("needs at least 2 options");
    const ids = options.map((o) => o.id);
    if (new Set(ids).size !== ids.length) errors.push("duplicate option id");
    const correct = Array.isArray(item.correct) ? item.correct : [];
    if (correct.length === 0 || correct.some((id) => !ids.includes(id))) {
      errors.push("correct must list existing option ids");
    }
    if (item.type === "single" && correct.length !== 1) {
      errors.push("single needs exactly one correct option");
    }
  }
  return errors;
}
`,
            tests: [
              {
                name: "a valid item has no errors",
                check: "validateItem({ id:'q1', type:'single', stem:'2+2?', options:[{id:'a',text:'4'},{id:'b',text:'5'}], correct:['a'] }).length === 0",
              },
              {
                name: "whitespace-only stem and unknown type are reported",
                check: "JSON.stringify(validateItem({ id:'q2', type:'essay', stem:'   ' })) === '[\"stem is required\",\"unknown type\"]'",
              },
              {
                name: "duplicate option ids are reported",
                check: "validateItem({ id:'q3', type:'multiple', stem:'Pick', options:[{id:'a',text:'x'},{id:'a',text:'y'}], correct:['a'] }).includes('duplicate option id')",
              },
              {
                name: "a key that refers to a missing option is reported",
                check: "validateItem({ id:'q4', type:'single', stem:'Pick', options:[{id:'a',text:'x'},{id:'b',text:'y'}], correct:['c'] }).includes('correct must list existing option ids')",
              },
              {
                name: "single with two correct options is reported, fill items skip choice checks",
                check: "validateItem({ id:'q5', type:'single', stem:'Pick', options:[{id:'a',text:'x'},{id:'b',text:'y'}], correct:['a','b'] }).includes('single needs exactly one correct option') && validateItem({ id:'q6', type:'fill', stem:'x', accept:['y'] }).length === 0",
              },
            ],
            hints: [
              "Check the stem the same way as the id: typeof item.stem !== \"string\" || item.stem.trim() === \"\".",
              "Compare new Set(ids).size with ids.length to detect duplicates.",
              "Use Array.isArray to guard against a missing options or correct field before looping.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why should an answer key list option ids rather than option positions?",
              options: [
                "Positions are counted differently in each browser",
                "Learners can see option positions, so a position-based key could leak the answer",
                "Shuffling changes positions but not ids, so an id-based key stays correct",
                "Ids are shorter than positions, so the key takes up less storage in each attempt",
              ],
              answer: 2,
              feedback: [
                "Every browser counts array positions the same way. The problem is that positions change when options are shuffled.",
                "Visibility is not the reason; a position-based key breaks when order changes.",
                "Correct: ids are stable, positions are not.",
                "Storage size is not the issue; correctness is.",
              ],
              explain: "A key that refers to stable ids survives shuffling, editing and reordering.",
            },
            {
              type: "single",
              prompt: "What is QTI mainly used for?",
              options: [
                "Proctoring learners through their webcams during high-stakes tests",
                "Storing learner passwords and sign-in details securely across systems",
                "Scoring open-ended essay answers automatically against a model answer",
                "Exchanging items, tests and results between different systems",
              ],
              answer: 3,
              feedback: [
                "QTI says nothing about proctoring; it describes assessment content.",
                "Authentication is outside QTI's scope.",
                "QTI describes items and response processing; it is not an essay-scoring engine.",
                "Correct: QTI is an interoperability standard for assessment content and results.",
              ],
              explain: "1EdTech QTI lets authoring tools, item banks and delivery systems exchange items, tests and results.",
            },
          ],
          takeaways: [
            "Keep items, quizzes and attempts as separate records.",
            "Key answers by stable ids, never by option position.",
            "Validate every item when it is saved and in automated tests, returning all problems at once.",
            "QTI 3.0 is the XML interchange standard for items, tests and results between systems.",
          ],
          resources: [
            {
              title: "1EdTech QTI",
              url: "https://www.1edtech.org/standards/qti/index",
              note: "Overview of the standard and its versions",
            },
            {
              title: "JSON Schema",
              url: "https://json-schema.org/",
              note: "A standard vocabulary for describing and validating JSON documents",
            },
          ],
        },
        {
          id: "scoring-choice-questions",
          title: "Scoring single choice and multiple response",
          objectives: [
            "Implement exact-match scoring for single-choice items",
            "Compare all-or-nothing and partial-credit rules for multiple-response items",
            "Explain why partial credit needs penalties and a floor of zero",
          ],
          body: `Scoring a single-choice item is easy: the learner chose the key or they did not. Multiple-response items are where scoring rules become a design decision with real consequences for learners.

## Single choice: exact match

\`\`\`javascript
function scoreSingle(item, selectedId) {
  return item.correct[0] === selectedId ? 1 : 0;
}
\`\`\`

The function returns a fraction of the item's marks, from 0 to 1. Multiplying by the item's points happens elsewhere, which keeps every scoring function comparable.

## Multiple response: two families of rules

A multiple-response item asks learners to "select all that apply". Suppose there are five options, three of which (a, c and d) are correct.

**All-or-nothing** gives 1 only if the selected set is exactly the correct set. It is strict and simple to explain. A learner who found two of the three correct options and nothing wrong gets the same 0 as one who selected nothing. That can feel harsh, and it throws away information about partial knowledge.

**Partial credit** gives a fraction of the marks. The naive version adds credit for each correct option selected:

| Learner selects | Naive partial credit |
|---|---|
| a, c | 2/3 |
| a, c, d | 1 |
| every option | 1 |

The last row is the problem. A learner who ticks every box gets full marks without knowing anything. Partial credit therefore needs a **penalty** for selecting wrong options.

## A partial-credit rule with penalties

One common rule, and the one this course uses, is:

- each correct option selected earns **1/c**, where c is the number of correct options
- each wrong option selected loses **1/w**, where w is the number of wrong options (distractors)
- the total is **clamped at 0**, so it is never negative

### Worked example

With c = 3 and w = 2:

| Learner selects | Calculation | Score |
|---|---|---|
| a, c, d | 3 × 1/3 | 1 |
| a, c | 2 × 1/3 | 0.667 |
| a, c, b | 2 × 1/3 − 1/2 | 0.167 |
| every option | 3 × 1/3 − 2 × 1/2 | 0 |
| b, e | −2 × 1/2 = −1, clamped | 0 |

Choosing every option now earns 0, which is what a learner who knows nothing deserves. Choosing only wrong options also earns 0 rather than a negative score. Negative item scores can drag down marks earned on other questions, which most learners find unfair and which makes totals hard to interpret.

Other rules exist. For example, you can treat each option as a separate true/false judgement and award the proportion of options judged correctly. Whichever rule you choose, tell learners in advance, apply it consistently, and test it.

## Implementation details that matter

- **Ignore duplicates.** A buggy interface might send \`["a", "a", "c"]\`. Convert the selection to a \`Set\` first.
- **Ignore ids that are not options.** Never let a stray value earn or lose marks.
- **Compare floats with a tolerance** in tests. Two thirds is not exactly representable in binary floating point.

## Real-world application

LMS quiz tools typically offer more than one multiple-response scoring option, and they do not all use the same formula. Before you report or compare scores across tools, find out which rule each one uses. The same responses can produce different totals.

:::warning Common mistake
Using naive partial credit with no penalty. It silently rewards selecting everything, and test-wise learners discover this quickly. If you award partial credit, penalise wrong selections and clamp at zero.
:::`,
          keyTerms: [
            {
              term: "All-or-nothing scoring",
              definition: "Full marks only when the response exactly matches the key; otherwise zero.",
            },
            {
              term: "Partial credit",
              definition: "A fraction of the marks for a partly correct response.",
            },
            {
              term: "Clamping",
              definition: "Restricting a value to a range, such as replacing negative scores with 0.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Score a multiple-response item",
            prompt: `Write \`scoreMultiple(item, selected, rule)\`. The item has \`options\` (each with an \`id\`) and \`correct\` (an array of ids). \`selected\` is an array of ids. Return a number from 0 to 1.

First, clean the selection: remove duplicates and ignore ids that are not options.

- \`rule === "all-or-nothing"\`: return 1 if the cleaned selection contains exactly the correct ids, otherwise 0
- \`rule === "partial"\`: add 1/c for each correct id selected and subtract 1/w for each wrong id selected, where c is the number of correct options and w the number of wrong options. Return the total, but never less than 0. (If w is 0, there is nothing to penalise.)`,
            starter: `function scoreMultiple(item, selected, rule) {
  const optionIds = item.options.map((o) => o.id);
  const chosen = new Set(selected);
  // Ignore ids that are not options, then apply the rule.
  return 0;
}
`,
            solution: `function scoreMultiple(item, selected, rule) {
  const optionIds = item.options.map((o) => o.id);
  const chosen = new Set(selected.filter((id) => optionIds.includes(id)));
  const correct = new Set(item.correct);
  if (rule === "all-or-nothing") {
    if (chosen.size !== correct.size) return 0;
    for (const id of chosen) if (!correct.has(id)) return 0;
    return 1;
  }
  const c = correct.size;
  const w = optionIds.length - c;
  let score = 0;
  for (const id of chosen) {
    if (correct.has(id)) score += 1 / c;
    else if (w > 0) score -= 1 / w;
  }
  return Math.max(0, score);
}
`,
            tests: [
              {
                name: "all-or-nothing: exact set in any order scores 1, a subset scores 0",
                check: "(() => { const it = { options: ['a','b','c','d','e'].map(id => ({id})), correct: ['a','c','d'] }; return scoreMultiple(it, ['d','a','c'], 'all-or-nothing') === 1 && scoreMultiple(it, ['a','c'], 'all-or-nothing') === 0; })()",
              },
              {
                name: "partial: two of three correct scores 2/3",
                check: "(() => { const it = { options: ['a','b','c','d','e'].map(id => ({id})), correct: ['a','c','d'] }; return Math.abs(scoreMultiple(it, ['a','c'], 'partial') - 2/3) < 1e-9; })()",
              },
              {
                name: "partial: wrong selections are penalised",
                check: "(() => { const it = { options: ['a','b','c','d','e'].map(id => ({id})), correct: ['a','c','d'] }; return Math.abs(scoreMultiple(it, ['a','c','b'], 'partial') - (2/3 - 1/2)) < 1e-9; })()",
              },
              {
                name: "partial: selecting everything or only wrong options scores 0",
                check: "(() => { const it = { options: ['a','b','c','d','e'].map(id => ({id})), correct: ['a','c','d'] }; return Math.abs(scoreMultiple(it, ['a','b','c','d','e'], 'partial')) < 1e-9 && scoreMultiple(it, ['b','e'], 'partial') === 0; })()",
              },
              {
                name: "duplicates and unknown ids are ignored",
                check: "(() => { const it = { options: ['a','b','c','d','e'].map(id => ({id})), correct: ['a','c','d'] }; return Math.abs(scoreMultiple(it, ['a','a','c','d','zzz'], 'partial') - 1) < 1e-9 && scoreMultiple(it, ['a','a','c','d','zzz'], 'all-or-nothing') === 1; })()",
              },
            ],
            hints: [
              "Filter the selection with optionIds.includes(id) before putting it in a Set.",
              "For all-or-nothing, the sizes must match and every chosen id must be in the correct set.",
              "For partial credit, loop over the chosen ids, add 1 / c or subtract 1 / w, then return Math.max(0, score).",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A multiple-response item has 3 correct options and 2 wrong ones. Using this lesson's partial-credit rule, what does a learner who selects all five options score?",
              options: ["0", "0.6", "−0.5", "1"],
              answer: 0,
              feedback: [
                "Correct: 3 × 1/3 − 2 × 1/2 = 1 − 1 = 0.",
                "0.6 would be 3 out of 5 options, which is not this rule.",
                "Scores are clamped at 0, and in any case this total is exactly 0.",
                "That is what naive partial credit without penalties would give.",
              ],
              explain: "Penalties balance the credit, so selecting every option earns nothing, as it should.",
            },
            {
              type: "scenario",
              scenario: "A teacher switches a 20-item quiz's multiple-response items from all-or-nothing to partial credit with penalties.",
              prompt: "What effect should they expect?",
              options: [
                "Scores fall, because penalties make the rule stricter than all-or-nothing",
                "Partial knowledge earns some marks, so averages usually rise",
                "Learners who tick every option now earn full marks on those items",
                "Scores stay the same, because only the scoring rule changed, not the answers",
              ],
              answer: 1,
              feedback: [
                "Partial credit with a floor of zero never gives less than all-or-nothing on an item.",
                "Correct: partly right responses now earn credit instead of zero.",
                "Penalties exist precisely to stop this.",
                "Changing the rule changes the score: any learner with a partly correct response will see a difference.",
              ],
              explain: "With a floor of zero, partial credit is never lower than all-or-nothing on a given item, so partial knowledge is rewarded.",
            },
          ],
          takeaways: [
            "Single choice is exact match: 1 for the key, 0 otherwise.",
            "All-or-nothing is simple but gives no credit for partial knowledge.",
            "Partial credit needs penalties for wrong selections and a floor of zero.",
            "Deduplicate selections, ignore unknown ids and compare floats with a tolerance.",
          ],
        },
        {
          id: "scoring-typed-answers",
          title: "Scoring fill-in, numeric and ordering answers",
          objectives: [
            "Normalise typed answers and match them against accepted variants",
            "Score numeric answers with absolute or relative tolerance",
            "Score ordering answers by position and explain the weakness of that rule",
          ],
          body: `Typed answers are harder to score than clicks, because learners can type the right answer in many ways. The goal is to accept every response that shows the knowledge, and nothing that does not.

## Fill-in: normalise, then compare

Learners add spaces, use capitals and press space twice. **Normalisation** turns every response into a standard form before comparing:

\`\`\`javascript
function normalise(text) {
  return String(text)
    .normalize("NFC")       // one Unicode form for accented letters
    .trim()                 // remove spaces at both ends
    .replace(/\\s+/g, " ")   // collapse runs of whitespace
    .toLowerCase();         // ignore letter case
}
console.log(normalise("  Photo   Synthesis ")); // "photo synthesis"
\`\`\`

Then compare the normalised response with each **accepted variant**, also normalised. Variants cover legitimate alternatives: "colour" and "color", "NYC" and "New York", "H2O" and "water" if both show the knowledge. Collect variants from real responses: after a quiz runs, read the responses that were marked wrong and add any that should have been right.

Be careful not to over-normalise. Case matters in some subjects: "Co" (cobalt) and "CO" (carbon monoxide) are different answers in chemistry. Make case-insensitivity a per-item setting when it matters.

## Numeric: tolerance

A learner who calculates g as 9.8 m/s² rather than 9.81 has usually understood the physics. A numeric item therefore stores a value and a **tolerance**:

- **Absolute tolerance**: accept if |response − value| ≤ tolerance. Use it when the acceptable error is a fixed amount, such as ±0.05.
- **Relative tolerance**: accept if |response − value| ≤ tolerance × |value|. Use it when the acceptable error scales with size, such as within 2% of 200 (so 196 to 204).

### Worked example: a floating-point trap

With value 9.81 and absolute tolerance 0.05, both 9.76 and 9.86 should be accepted, because each is exactly 0.05 away. But computers store decimals in binary, so:

\`\`\`javascript
console.log(Math.abs(9.86 - 9.81)); // 0.049999999999998934
console.log(Math.abs(9.76 - 9.81)); // 0.05000000000000071
\`\`\`

A plain \`<=\` comparison accepts 9.86 and rejects 9.76, which is unfair. Add a tiny allowance, such as \`<= tolerance + 1e-9\`, to absorb floating-point error.

Two more traps: \`Number("")\` is \`0\`, so an empty response would be marked correct for an answer of zero unless you check for empty input first. And some learners write decimal commas ("9,81"). Decide whether to accept them and say so in the instructions.

## Ordering: score by position

The simplest ordering rule awards the proportion of items in the correct position:

\`\`\`javascript
function scoreOrdering(item, response) {
  let right = 0;
  item.correctOrder.forEach((id, i) => { if (response[i] === id) right += 1; });
  return right / item.correctOrder.length;
}
\`\`\`

With the key a, b, c, d, the response a, b, d, c scores 2/4. Position scoring has a weakness: moving one item from the end to the start shifts everything else. The response d, a, b, c keeps two of the three adjacent pairs (a then b, b then c) but scores 0. Alternatives such as scoring correct adjacent pairs are more forgiving. Whatever you choose, test it on realistic wrong answers before you publish.

:::warning Common mistake
Writing an exact string comparison for fill-in answers and assuming learners will type carefully. They will not, and every trailing space marked wrong teaches them that the quiz is unfair. Normalise, accept variants, and review wrongly marked responses after each run.
:::`,
          keyTerms: [
            {
              term: "Normalisation",
              definition: "Converting a response to a standard form, such as trimmed lower case with single spaces, before comparison.",
            },
            {
              term: "Accepted variant",
              definition: "An alternative answer that is also marked correct.",
            },
            {
              term: "Absolute tolerance",
              definition: "A fixed amount by which a numeric answer may differ from the value.",
            },
            {
              term: "Relative tolerance",
              definition: "A proportion of the value by which a numeric answer may differ, such as 2%.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Score typed answers",
            prompt: `Complete four functions. Each scoring function returns 1 or 0, except \`scoreOrdering\`, which returns a fraction.

- \`normalise(text)\`: trim, collapse every run of whitespace to one space, and convert to lower case.
- \`scoreFill(item, response)\`: 1 if the normalised response equals any normalised entry in \`item.accept\`.
- \`scoreNumeric(item, response)\`: \`response\` is a string. Return 0 if it is empty (after trimming) or not a finite number. Otherwise the allowed difference is \`item.tolerance\`, or \`item.tolerance * Math.abs(item.value)\` when \`item.toleranceType === "relative"\`. Return 1 if \`Math.abs(n - item.value) <= allowed + 1e-9\`.
- \`scoreOrdering(item, response)\`: the proportion of positions where \`response[i] === item.correctOrder[i]\`.`,
            starter: `function normalise(text) {
  return String(text);
}

function scoreFill(item, response) {
  return item.accept.includes(response) ? 1 : 0;
}

function scoreNumeric(item, response) {
  return Number(response) === item.value ? 1 : 0;
}

function scoreOrdering(item, response) {
  return 0;
}
`,
            solution: `function normalise(text) {
  return String(text).trim().replace(/\\s+/g, " ").toLowerCase();
}

function scoreFill(item, response) {
  const r = normalise(response);
  return item.accept.some((a) => normalise(a) === r) ? 1 : 0;
}

function scoreNumeric(item, response) {
  const text = String(response).trim();
  if (text === "") return 0;
  const n = Number(text);
  if (!Number.isFinite(n)) return 0;
  const allowed = item.toleranceType === "relative" ? item.tolerance * Math.abs(item.value) : item.tolerance;
  return Math.abs(n - item.value) <= allowed + 1e-9 ? 1 : 0;
}

function scoreOrdering(item, response) {
  let right = 0;
  item.correctOrder.forEach((id, i) => {
    if (response[i] === id) right += 1;
  });
  return right / item.correctOrder.length;
}
`,
            tests: [
              {
                name: "normalise trims, collapses spaces and lowercases",
                check: "normalise('  New   YORK ') === 'new york'",
              },
              {
                name: "fill accepts normalised variants",
                check: "scoreFill({ accept: ['New York', 'NYC'] }, ' nyc ') === 1 && scoreFill({ accept: ['Paris'] }, 'Lyon') === 0",
              },
              {
                name: "numeric absolute tolerance includes both boundaries",
                check: "scoreNumeric({ value: 9.81, tolerance: 0.05 }, '9.76') === 1 && scoreNumeric({ value: 9.81, tolerance: 0.05 }, '9.86') === 1 && scoreNumeric({ value: 9.81, tolerance: 0.05 }, '9.87') === 0",
              },
              {
                name: "numeric handles relative tolerance, empty and non-numeric input",
                check: "scoreNumeric({ value: 200, tolerance: 0.02, toleranceType: 'relative' }, '204') === 1 && scoreNumeric({ value: 200, tolerance: 0.02, toleranceType: 'relative' }, '204.5') === 0 && scoreNumeric({ value: 0, tolerance: 0.1 }, '  ') === 0 && scoreNumeric({ value: 9.81, tolerance: 0.05 }, 'abc') === 0",
              },
              {
                name: "ordering scores by position",
                check: "scoreOrdering({ correctOrder: ['a','b','c','d'] }, ['a','b','d','c']) === 0.5 && scoreOrdering({ correctOrder: ['a','b','c','d'] }, ['d','a','b','c']) === 0",
              },
            ],
            hints: [
              "In normalise, chain .trim(), .replace(/\\s+/g, \" \") and .toLowerCase().",
              "In scoreNumeric, check for an empty string before calling Number, because Number(\"\") is 0.",
              "Number.isFinite(n) is false for NaN, so it also rejects text such as \"abc\".",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A numeric item has value 50 and a relative tolerance of 0.1. Which response is accepted?",
              options: [
                "44",
                "56.5",
                "54.5",
                "60.25",
              ],
              answer: 2,
              feedback: [
                "44 is 6 away, more than the allowed 5.",
                "56.5 is 6.5 away, more than the allowed 5.",
                "Correct: 10% of 50 is 5, so 45 to 55 is accepted, and 54.5 is inside it.",
                "60.25 is more than 10 away, twice the allowed difference.",
              ],
              explain: "Relative tolerance scales with the value: 0.1 × 50 = 5, so the accepted range is 45 to 55.",
            },
            {
              type: "scenario",
              scenario: "A chemistry quiz asks for the formula of carbon monoxide. The scoring code lowercases both the learner's answer and the key \"CO\" before comparing them.",
              prompt: "What is the problem?",
              options: [
                "Lowercasing should happen only on the key, not on the learner's answer",
                "There is no problem: typed answers are usually case-insensitive",
                "Correct answers will be rejected because the key is in capitals",
                "\"Co\" (cobalt) would be accepted, because case matters in chemical formulas",
              ],
              answer: 3,
              feedback: [
                "Lowercasing only the key would reject the correct \"CO\"; the real problem is that case carries meaning here.",
                "Case matters in chemical formulas, unit symbols and some code.",
                "Both sides are lowercased, so \"CO\" still matches the key.",
                "Correct: over-normalisation accepts a different answer. Case sensitivity should be an item setting here.",
              ],
              explain: "Normalisation should remove differences that do not matter, never ones that do.",
            },
          ],
          takeaways: [
            "Normalise typed answers (trim, collapse whitespace, case) and match against accepted variants.",
            "Do not over-normalise: case can matter, so make it an item setting.",
            "Numeric items need a tolerance and a small floating-point allowance; check for empty input before calling Number.",
            "Position scoring for ordering is simple but harsh when one item is moved; test it on realistic errors.",
          ],
          resources: [
            {
              title: "String.prototype.normalize() (MDN)",
              url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/normalize",
              note: "Unicode normalisation forms in JavaScript",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "debug",
            prompt: "This partial-credit function sometimes returns negative scores. Click the line with the bug.",
            language: "javascript",
            code: `function scorePartial(c, w, hits, misses) {
  const credit = hits / c;
  const penalty = w > 0 ? misses / w : 0;
  return credit - penalty;
}`,
            answerLine: 4,
            fix: "  return Math.max(0, credit - penalty);",
            explain: "Penalties can exceed credit, so the result must be clamped at 0 with Math.max(0, credit - penalty).",
          },
          {
            type: "single",
            prompt: "Why should items, quizzes and attempts be stored as separate records?",
            options: [
              "An item fixed once is fixed everywhere, and attempts can be analysed cleanly",
              "Learners are not allowed to see item ids, so ids must live in a separate record",
              "Storing them together would let learners see each other's attempts",
              "It makes each quiz load faster, because the browser fetches only the items it needs",
            ],
            answer: 0,
            feedback: [
              "Correct: separation avoids duplicated data and keeps analysis clean.",
              "Item ids are not secret; this is not the reason.",
              "Who can see attempts depends on access control, not on how records are split.",
              "Performance may or may not improve; the main benefit is consistency.",
            ],
            explain: "Separating items, quizzes and attempts means each fact is stored once and can be reused and analysed.",
          },
          {
            type: "multi",
            prompt: "A fill-in item's key is \"photosynthesis\". Which responses should a normalising scorer accept? Select all that apply.",
            options: [
              "\"  Photosynthesis \"",
              "\"respiration\"",
              "\"photo synthesis\"",
              "\"PHOTOSYNTHESIS\"",
            ],
            answers: [0, 3],
            feedback: [
              "Yes: trimming removes the outer spaces.",
              "No: this is a different process altogether.",
              "No: normalisation collapses spaces but does not delete them, so this needs to be added as a variant if you want to accept it.",
              "Yes: lowercasing removes the case difference.",
            ],
            explain: "Normalisation handles case and extra whitespace. Alternative spellings need explicit accepted variants.",
          },
          {
            type: "code",
            prompt: "Complete the numeric check so that floating-point error does not reject answers exactly on the boundary.",
            language: "javascript",
            code: "return Math.abs(n - item.value) <= allowed + ____ ? 1 : 0;",
            accept: ["1e-9", "1e-10", "1e-12", "0.000000001", "1e-8", "1e-7", "1e-6"],
            explain: "A tiny allowance such as 1e-9 absorbs binary floating-point error, so 9.76 and 9.86 are both accepted for 9.81 ± 0.05.",
          },
          {
            type: "fill",
            prompt: "Restricting a partial-credit score so that it can never go below zero is called ____ the score.",
            accept: ["clamping", "clamp"],
            explain: "Clamping replaces values outside a range with the nearest limit, here 0.",
          },
          {
            type: "scenario",
            scenario: "An ordering item's key is A, B, C, D, E. A learner answers E, A, B, C, D: they knew the order of A to D but put E first.",
            prompt: "What does position scoring give, and what does it suggest?",
            options: [
              "4 out of 5, because A to D keep their order and only E is out of place",
              "0 out of 5; position scoring is harsh here, so consider adjacent pairs",
              "5 out of 5, because every item appears exactly once in the answer",
              "1 out of 5, because E is in a valid position",
            ],
            answer: 1,
            feedback: [
              "Relative order is what an adjacent-pairs rule rewards, not position scoring.",
              "Correct: every item is one position out, so position scoring gives 0 despite real knowledge.",
              "Ordering items are scored on order, not on presence.",
              "E belongs last, so it is not in the right position either.",
            ],
            explain: "Shifting one item moves every other item, so position scoring can give 0 to a learner who knew most of the order.",
          },
        ],
      },
    },
    {
      id: "randomisation-and-delivery",
      title: "Randomisation and the browser quiz",
      summary: "Reproducible shuffling with a seeded PRNG, drawing fair quizzes from item pools, and building an accessible quiz form with the engine kept separate from the UI.",
      lessons: [
        {
          id: "seeded-shuffling",
          title: "Shuffling options with Fisher-Yates and a seed",
          objectives: [
            "Explain why and when to shuffle options, and when not to",
            "Implement an unbiased Fisher-Yates shuffle",
            "Use a seeded pseudo-random number generator so that shuffles are reproducible and testable",
          ],
          body: `Shuffling options removes the position cue from Module 2 and makes it harder for learners sitting near each other to share "the answer is C". It also creates two engineering problems: the shuffle must be fair, and you must be able to reproduce exactly what each learner saw.

## When not to shuffle

Some option lists have a meaningful order. Numbers are easier to scan in ascending order (10, 20, 50, 100). Rating scales from "strongly disagree" to "strongly agree" must stay in order. Options that refer to each other ("both A and B") break when moved. Give each item a \`shuffle\` setting and turn it off for these cases.

## A tempting, biased shuffle

You will often see this one-liner:

\`\`\`javascript
const shuffled = options.slice().sort(() => Math.random() - 0.5);
\`\`\`

It looks random, but a sort algorithm assumes its comparison function is consistent, and this one is not. Depending on the JavaScript engine's sort algorithm, some orders come up more often than others. For a quiz, that means the key lands in some positions more than others, which brings back a weak position cue.

## Fisher-Yates

The **Fisher-Yates shuffle** (in its modern form, sometimes called the Knuth shuffle) produces every permutation with equal probability, as long as the random numbers are uniform. Walk backwards through the array, and swap each position with a randomly chosen position at or before it:

\`\`\`javascript
function shuffle(array, rng) {
  const result = array.slice();            // never mutate the input
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1)); // 0 <= j <= i
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
\`\`\`

The detail that matters is \`i + 1\`. A common bug picks \`j\` from the *whole* array on every step (\`rng() * result.length\`). That version also looks random but is measurably biased.

## Why a seed?

\`Math.random()\` cannot be seeded, so you can never reproduce its output. That causes three problems: you cannot write a test that checks a shuffle, you cannot show a learner (or a teacher handling a complaint) exactly the order they saw, and a page refresh mid-attempt reshuffles everything.

A **seeded pseudo-random number generator (PRNG)** solves all three. It produces a sequence of numbers that looks random but is completely determined by its starting value, the seed. Store the seed with the attempt, and you can recreate every shuffle.

### Worked example: mulberry32

mulberry32 is a small, widely used 32-bit generator. \`Math.imul\` does 32-bit integer multiplication, and \`>>> 0\` keeps values as unsigned 32-bit integers:

\`\`\`javascript
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296; // 0 <= x < 1
  };
}

const rng = mulberry32(42);
console.log(shuffle(["a", "b", "c", "d"], rng));
\`\`\`

Run it twice with seed 42 and you get the same order both times. Change the seed and the order changes. When the engine creates an attempt, it picks a seed (for example from a counter or a hash of the attempt id), stores it in the attempt record, and uses it for every shuffle in that attempt.

Because the item's key lists option ids (Module 3), shuffling needs no extra work to keep the key correct: the options move, their ids move with them, and \`correct: ["a"]\` still means the same option.

:::warning Common mistake
Using a seeded PRNG for anything security-related. mulberry32 is predictable by design: anyone who knows the seed knows the order. That is fine for fair presentation and testing, but never use it to generate passwords, tokens or anything that must be secret. Browsers provide \`crypto.getRandomValues()\` for that.
:::`,
          keyTerms: [
            {
              term: "Fisher-Yates shuffle",
              definition: "An algorithm that swaps each position with a random position at or before it, giving every permutation equal probability.",
            },
            {
              term: "Seed",
              definition: "The starting value that fully determines a PRNG's sequence.",
            },
            {
              term: "Seeded PRNG",
              definition: "A pseudo-random number generator that reproduces the same sequence from the same seed.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Shuffle options reproducibly",
            prompt: `\`mulberry32\` is provided. Complete two functions:

- \`shuffle(array, rng)\`: return a **new** array containing the same elements in Fisher-Yates order. Loop \`i\` from the last index down to 1, pick \`j = Math.floor(rng() * (i + 1))\`, and swap. Do not change the input array.
- \`shuffleOptions(item, seed)\`: return a **new** item object. If \`item.shuffle === false\`, its options are a copy in the original order. Otherwise its options are \`shuffle(item.options, mulberry32(seed))\`. Leave \`item\` itself unchanged, including \`correct\`.

The tests check properties rather than one exact order: the same seed gives the same order, every option is still present, the input is not mutated, the key still points to the same option text, and different seeds produce different orders.`,
            starter: `function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(array, rng) {
  const result = array.slice();
  // Fisher-Yates: walk backwards and swap.
  return result;
}

function shuffleOptions(item, seed) {
  return { ...item, options: item.options.slice() };
}
`,
            solution: `function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(array, rng) {
  const result = array.slice();
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function shuffleOptions(item, seed) {
  if (item.shuffle === false) return { ...item, options: item.options.slice() };
  return { ...item, options: shuffle(item.options, mulberry32(seed)) };
}
`,
            tests: [
              {
                name: "the same seed gives the same order",
                check: "(() => { const item = { correct: ['a'], options: ['a','b','c','d'].map(id => ({ id, text: id.toUpperCase() })) }; return JSON.stringify(shuffleOptions(item, 7).options) === JSON.stringify(shuffleOptions(item, 7).options); })()",
              },
              {
                name: "the order changes, every option is present and the input is not mutated",
                check: "(() => { const item = { correct: ['a'], options: ['a','b','c','d'].map(id => ({ id, text: id.toUpperCase() })) }; const out = shuffleOptions(item, 3); const arr = [1,2,3,4,5]; const s = shuffle(arr, mulberry32(9)); return out.options.map(o => o.id).sort().join('') === 'abcd' && item.options.map(o => o.id).join('') === 'abcd' && arr.join('') === '12345' && s.slice().sort().join('') === '12345' && s.join('') !== '12345'; })()",
              },
              {
                name: "after reordering, the key still points to the same option text",
                check: "(() => { const item = { correct: ['a'], options: ['a','b','c','d'].map(id => ({ id, text: id.toUpperCase() })) }; const out = shuffleOptions(item, 11); return out.options.map(o => o.id).join('') !== 'abcd' && out.correct[0] === 'a' && out.options.find(o => o.id === out.correct[0]).text === 'A'; })()",
              },
              {
                name: "shuffle: false keeps the original order",
                check: "(() => { const item = { shuffle: false, correct: ['a'], options: ['a','b','c','d'].map(id => ({ id, text: id })) }; return [1,2,3,4,5].every(s => shuffleOptions(item, s).options.map(o => o.id).join('') === 'abcd'); })()",
              },
              {
                name: "different seeds produce different orders",
                check: "(() => { const item = { correct: ['a'], options: ['a','b','c','d'].map(id => ({ id, text: id })) }; const seen = new Set(); for (let s = 1; s <= 20; s++) seen.add(shuffleOptions(item, s).options.map(o => o.id).join('')); return seen.size >= 5; })()",
              },
            ],
            hints: [
              "for (let i = result.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); ... }",
              "Swap with destructuring: [result[i], result[j]] = [result[j], result[i]];",
              "In shuffleOptions, create the generator with mulberry32(seed) and pass it to shuffle.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why use a seeded PRNG instead of Math.random() for shuffling quiz options?",
              options: [
                "Seeded generators are harder to predict, so learners cannot work out the order",
                "Seeded generators give every learner the same order, which keeps the quiz fair",
                "The same seed gives the same order, so shuffles can be tested and recreated",
                "Math.random() is too slow to shuffle long option lists",
              ],
              answer: 2,
              feedback: [
                "Seeded generators are predictable by design, so they are not a security feature.",
                "Learners get different seeds, so they see different orders; the same seed reproduces one learner's order.",
                "Correct: reproducibility is the point, for tests, reviews and refreshes.",
                "Math.random() is fast. The problem is that it cannot be seeded, so its order cannot be recreated.",
              ],
              explain: "Storing the seed with the attempt lets you recreate exactly what a learner saw and test shuffles deterministically.",
            },
            {
              type: "multi",
              prompt: "Which option lists should usually NOT be shuffled? Select all that apply.",
              options: [
                "Numeric options such as 10, 20, 50, 100",
                "Four unrelated capital cities, such as Lima, Oslo, Cairo and Hanoi",
                "A rating scale from \"strongly disagree\" to \"strongly agree\"",
                "Options where one says \"both A and B\"",
              ],
              answers: [0, 2, 3],
              feedback: [
                "Yes: ascending numbers are easier to scan and their order carries no cue.",
                "No: unrelated options are exactly the case where shuffling helps.",
                "Yes: a scale's order is part of its meaning.",
                "Yes: references to other options break when positions change.",
              ],
              explain: "Shuffle when order carries no meaning. Keep a fixed order when the order helps reading or is part of the meaning.",
            },
          ],
          takeaways: [
            "Shuffle options to remove position cues, but keep meaningful orders fixed with a per-item setting.",
            "sort(() => Math.random() - 0.5) is biased; use Fisher-Yates with j chosen from 0 to i.",
            "A seeded PRNG makes shuffles reproducible: store the seed with the attempt.",
            "Seeded PRNGs are predictable, so never use them for anything secret.",
          ],
          resources: [
            {
              title: "Fisher-Yates shuffle (Wikipedia)",
              url: "https://en.wikipedia.org/wiki/Fisher%E2%80%93Yates_shuffle",
              note: "The algorithm and common implementation errors",
            },
            {
              title: "Math.imul() (MDN)",
              url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/imul",
              note: "32-bit integer multiplication, used by mulberry32",
            },
          ],
        },
        {
          id: "pools-and-fairness",
          title: "Item pools, item banks and fairness",
          objectives: [
            "Distinguish an item bank from an item pool",
            "Implement a reproducible draw of items from pools according to a blueprint",
            "Evaluate whether learners who receive different items are being treated fairly",
          ],
          body: `If every learner gets the same twenty questions, the questions spread quickly: screenshots, group chats, "last year's quiz". Drawing each learner's quiz from pools of interchangeable items makes sharing less useful and makes repeated practice more valuable. It also raises a new question: is it fair when learners answer different questions?

## Banks and pools

An **item bank** is your whole organised store of items, with their metadata, versions and statistics. A **pool** is a set of items within the bank that are meant to be interchangeable: same objective, same type of task, similar difficulty. A quiz definition then says how many items to draw from each pool, which is the blueprint from Module 1 turned into data:

\`\`\`json
{
  "quizId": "spreadsheets-final",
  "blueprint": [
    { "pool": "obj1-cell-references", "count": 2 },
    { "pool": "obj2-sum-formulas", "count": 3 },
    { "pool": "obj3-debug-errors", "count": 3 }
  ]
}
\`\`\`

Every learner gets two, three and three items from those pools, so every learner's quiz covers the same objectives in the same proportions. That property is the foundation of fairness.

## Drawing reproducibly

The draw uses the seeded shuffle from the previous lesson: create one generator from the attempt's seed, then for each blueprint entry, shuffle a copy of the pool and take the first \`count\` items. The same seed always yields the same quiz, so a teacher reviewing a complaint can regenerate exactly what the learner saw. If a pool has fewer items than the blueprint asks for, the draw should fail loudly when the quiz is published, not quietly give some learners fewer questions.

## What makes pooled quizzes fair

Learners getting different items is fair only if the items really are interchangeable. Check these points:

1. **Same objective and task.** "Write a SUM formula for a column" and "explain what SUM does" are not interchangeable, even if both are tagged obj-2.
2. **Similar difficulty.** If one item in a pool is answered correctly by 90% of learners and another by 40%, learners who draw the second are disadvantaged. Module 5 shows how to measure this, and items that are much easier or harder than their pool-mates should move to a different pool or be rewritten.
3. **Same accessibility.** Every variant must work with a screen reader and keyboard. A pool where one variant relies on an image without alt text is unfair to some learners only some of the time, which makes the problem hard to notice.
4. **No enemy items.** Two items are "enemies" when one gives away the answer to the other, for example when one item's stem states a fact another item asks for. Put enemies in the same pool and draw only one item from that pool, or mark them as mutually exclusive, so a learner never receives both.
5. **Big enough pools.** A pool of two items, drawing one, offers little protection against sharing. Larger pools help, but every extra item must still meet the standards above.

### Worked example: spotting an unfair pool

A pool for "calculate a percentage change" contains four items. After a term, the proportions answering correctly are 0.82, 0.79, 0.85 and 0.41. The fourth item turns out to require a two-step calculation that the others do not. Learners who drew it lost marks for luck, not knowledge. The fix is to move it to a harder pool (or make it a separate objective) and add a better-matched item. Small differences, such as 0.79 against 0.85, are normal variation and not worth acting on with small groups.

## Real-world application

Many LMS quiz tools support random questions drawn from a category or question bank. They do the drawing for you, but they cannot know whether the items in a category are truly equivalent. That judgement, and the data to check it, is the author's job.

:::warning Common mistake
Treating "random" as automatically fair. Randomness is fair about *who gets which item*, but if the items differ in difficulty, the outcome for an individual learner still depends on luck. Equivalent items plus random assignment is fair. Random assignment alone is not.
:::`,
          keyTerms: [
            {
              term: "Item bank",
              definition: "The organised store of all items with metadata, versions and statistics.",
            },
            {
              term: "Item pool",
              definition: "A set of interchangeable items for the same objective and difficulty, from which a quiz draws.",
            },
            {
              term: "Enemy items",
              definition: "Items where one reveals the answer to the other, so a learner should never receive both.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Draw a quiz from pools",
            prompt: `\`mulberry32\` and \`shuffle\` are provided. Write \`drawQuiz(pools, blueprint, seed)\`.

- \`pools\` is an object mapping pool ids to arrays of item ids, for example \`{ p1: ["a1", "a2", "a3"] }\`.
- \`blueprint\` is an array of \`{ pool, count }\` entries.

Create **one** generator with \`mulberry32(seed)\`. For each blueprint entry, in order, shuffle a copy of that pool with the generator and take the first \`count\` item ids. Return all the drawn ids in one array.

If a pool does not exist or has fewer items than \`count\`, throw an \`Error\`.`,
            starter: `function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(array, rng) {
  const result = array.slice();
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function drawQuiz(pools, blueprint, seed) {
  const drawn = [];
  for (const entry of blueprint) {
    drawn.push(...pools[entry.pool].slice(0, entry.count));
  }
  return drawn;
}
`,
            solution: `function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(array, rng) {
  const result = array.slice();
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function drawQuiz(pools, blueprint, seed) {
  const rng = mulberry32(seed);
  const drawn = [];
  for (const { pool, count } of blueprint) {
    const items = pools[pool];
    if (!items || count > items.length) throw new Error("Pool " + pool + " is too small");
    drawn.push(...shuffle(items, rng).slice(0, count));
  }
  return drawn;
}
`,
            tests: [
              {
                name: "draws the right number from each pool",
                check: "(() => { const pools = { p1: ['a1','a2','a3','a4'], p2: ['b1','b2','b3'] }; const q = drawQuiz(pools, [{pool:'p1',count:2},{pool:'p2',count:1}], 5); return q.length === 3 && q.filter(id => id[0] === 'a').length === 2 && q.filter(id => id[0] === 'b').length === 1; })()",
              },
              {
                name: "the same seed gives the same quiz",
                check: "(() => { const pools = { p1: ['a1','a2','a3','a4'], p2: ['b1','b2','b3'] }; const bp = [{pool:'p1',count:2},{pool:'p2',count:2}]; return drawQuiz(pools, bp, 12).join() === drawQuiz(pools, bp, 12).join(); })()",
              },
              {
                name: "never repeats an item and does not change the pools",
                check: "(() => { const pools = { p1: ['a1','a2','a3','a4'] }; const q = drawQuiz(pools, [{pool:'p1',count:4}], 3); return new Set(q).size === 4 && pools.p1.join() === 'a1,a2,a3,a4'; })()",
              },
              {
                name: "throws when a pool is too small or missing",
                check: "(() => { const pools = { p1: ['a1','a2'] }; let small = false, missing = false; try { drawQuiz(pools, [{pool:'p1',count:3}], 1); } catch (e) { small = true; } try { drawQuiz(pools, [{pool:'zz',count:1}], 1); } catch (e) { missing = true; } return small && missing; })()",
              },
              {
                name: "different seeds draw different quizzes",
                check: "(() => { const pools = { p1: ['a1','a2','a3','a4'], p2: ['b1','b2','b3'] }; const seen = new Set(); for (let s = 1; s <= 10; s++) seen.add(drawQuiz(pools, [{pool:'p1',count:2},{pool:'p2',count:1}], s).join()); return seen.size >= 3; })()",
              },
            ],
            hints: [
              "Create the generator once, before the loop: const rng = mulberry32(seed);",
              "Check the pool before drawing: if (!items || count > items.length) throw new Error(...).",
              "shuffle(items, rng).slice(0, count) gives the drawn ids; push them with the spread operator.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A pool for one objective holds five items. Their proportions correct over a term are 0.78, 0.81, 0.76, 0.80 and 0.38.",
              prompt: "What should the quiz author do?",
              options: [
                "Give learners who drew the hard item an extra mark each",
                "Nothing: random assignment means every learner had the same chance of the hard item",
                "Delete the four easier items so everyone gets the hard one",
                "Investigate the 0.38 item and move or rewrite it",
              ],
              answer: 3,
              feedback: [
                "Ad hoc adjustments are hard to justify; fix the pool instead.",
                "Random assignment does not fix items of unequal difficulty; outcomes still depend on luck.",
                "That removes the pool's protection against sharing and keeps a possibly flawed item.",
                "Correct: an item far harder than its pool-mates is not interchangeable with them.",
              ],
              explain: "Pools are fair only when their items are equivalent. An outlier in difficulty should be investigated and moved or rewritten.",
            },
          ],
          takeaways: [
            "An item bank stores everything; a pool groups interchangeable items for one objective.",
            "Draw per blueprint with one seeded generator so every quiz is reproducible and covers the same objectives.",
            "Pooled quizzes are fair only if pool items match in objective, task, difficulty and accessibility.",
            "Fail loudly when a pool is too small, and never let enemy items be drawn together.",
          ],
        },
        {
          id: "accessible-quiz-form",
          title: "An accessible quiz form with a separate engine",
          objectives: [
            "Mark up quiz questions with semantic, accessible HTML form controls",
            "Announce feedback and errors politely without moving focus",
            "Separate a pure quiz engine from the code that updates the page",
          ],
          body: `A quiz that a screen reader user cannot complete, or that a keyboard user cannot reach, is not just less pleasant: it measures something other than the knowledge it claims to measure. Native HTML form controls give you most of what you need, as long as you use them as intended.

## Group each question with fieldset and legend

A single-choice question is a group of radio buttons. Wrap the group in a \`fieldset\` and put the stem in its \`legend\`. Screen readers announce the legend when focus enters the group, so a learner who tabs to an option hears the question as well as the option. Give every input a \`label\`, either wrapping it or connected with \`for\` and \`id\`. Clicking the label then selects the option, which also gives everyone a bigger target.

\`\`\`html
<form id="quiz" novalidate>
  <fieldset>
    <legend>1. What is the mean of 2, 4 and 9?</legend>
    <input type="radio" id="q1-a" name="q1" value="a">
    <label for="q1-a">5</label>
    <input type="radio" id="q1-b" name="q1" value="b">
    <label for="q1-b">4</label>
  </fieldset>
  <label for="q2">2. Which process do plants use to make glucose?</label>
  <input type="text" id="q2" name="q2" autocomplete="off">
  <button type="submit">Check answers</button>
  <p id="feedback" role="status"></p>
</form>
\`\`\`

Radio buttons that share a \`name\` already behave as one group: Tab moves into the group and the arrow keys move between options. Multiple-response questions use checkboxes in a fieldset in the same way. Do not use the \`placeholder\` attribute instead of a label: it disappears as soon as the learner types and is often low in contrast.

## Announce feedback politely

When the learner submits, the feedback appears in \`#feedback\`. A sighted learner sees it change. A screen reader user hears nothing unless the element is a **live region**. \`role="status"\` (or \`aria-live="polite"\`) tells assistive technology to announce changes when the user is idle, without moving focus. WCAG 2.2 calls this a status message (success criterion 4.1.3). Two practical details matter:

- The live region must exist in the page *before* its content changes. Inserting a new element that already contains text is often not announced.
- Do not convey right and wrong by colour alone. Write "Correct" and "Not quite" in text, and use colour as an extra signal.

If the learner submits without answering, identify the problem in text, such as "Question 1: choose an answer", and connect the message to the question with \`aria-describedby\` so it is read with the field.

## Keep the engine separate from the UI

All the scoring, shuffling and drawing code from earlier lessons is **pure**: it takes data and returns data, and it never touches the page. Keep it that way. The UI layer does only three things: read the learner's responses from the form, call the engine, and write the results into the page:

\`\`\`javascript
// engine.js: pure, testable in Node with no browser
function scoreQuiz(items, responses) {
  const results = items.map((item) => ({ id: item.id, score: scoreItem(item, responses[item.id]) }));
  const total = results.reduce((sum, r) => sum + r.score, 0);
  return { results, total, max: items.length };
}

// ui.js: thin glue between the form and the engine
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const responses = { q1: data.get("q1"), q2: data.get("q2") };
  const { total, max } = scoreQuiz(items, responses);
  feedback.textContent = "You scored " + total + " out of " + max + ".";
});
\`\`\`

For a checkbox group, use \`data.getAll(item.id)\`, which returns an array of every ticked value. \`data.get\` returns only the first.

(\`scoreItem\` stands for a function that chooses the right scorer by item type.) Because the engine never reads the DOM, every rule you wrote in Module 3 can be tested without a browser, and you could reuse the same engine behind a different interface, such as a mobile app.

## Worked pattern: render, remember attempts, summarise

The capstone asks for three more pieces. The first builds one choice item as native controls. It uses \`textContent\`, never \`innerHTML\`, for item text, so a stem that contains \`<\` or a script tag is shown as text rather than run. The second counts tries per item for a formative quiz. A \`Map\` is safer than a plain object here, because an item id such as \`constructor\` cannot collide with a built-in property.

\`\`\`javascript
// ui.js
function renderChoiceItem(item) {
  const fieldset = document.createElement("fieldset");
  const legend = document.createElement("legend");
  legend.textContent = item.stem;
  fieldset.append(legend);
  const inputType = item.type === "multiple" ? "checkbox" : "radio";
  for (const option of item.options) {
    const inputId = item.id + "-" + option.id;
    const input = document.createElement("input");
    input.type = inputType;
    input.name = item.id;
    input.value = option.id;
    input.id = inputId;
    const label = document.createElement("label");
    label.htmlFor = inputId;
    label.textContent = option.text;
    fieldset.append(input, label);
  }
  return fieldset;
}
const attempts = new Map();
function recordAttempt(itemId) {
  const tries = (attempts.get(itemId) || 0) + 1;
  attempts.set(itemId, tries);
  return tries;
}
\`\`\`

The third is pure engine code, so it lives in \`engine.js\` and gives the per-objective results for the summary:

\`\`\`javascript
// engine.js
function summarise(results, items) {
  const byObjective = new Map();
  for (const item of items) {
    const result = results.find((r) => r.id === item.id);
    const entry = byObjective.get(item.objective) || { score: 0, max: 0 };
    entry.score += result ? result.score : 0;
    entry.max += 1;
    byObjective.set(item.objective, entry);
  }
  return Object.fromEntries(byObjective);
}
\`\`\`

## Running your engine tests with node --test

Node.js (version 20 or later) has a built-in test runner. Add a \`package.json\` containing \`{ "type": "module" }\`, put \`export\` in front of each engine function, and write a test file whose name ends in \`.test.js\`:

\`\`\`javascript
// engine.test.js
import { test } from "node:test";
import assert from "node:assert";
import { summarise } from "./engine.js";

test("summarise totals scores per objective", () => {
  const items = [
    { id: "q1", objective: "obj-1" },
    { id: "q2", objective: "obj-2" },
    { id: "q3", objective: "obj-2" },
  ];
  const results = [{ id: "q1", score: 1 }, { id: "q2", score: 0.5 }, { id: "q3", score: 1 }];
  assert.deepStrictEqual(summarise(results, items), {
    "obj-1": { score: 1, max: 1 },
    "obj-2": { score: 1.5, max: 2 },
  });
});
\`\`\`

Run \`node --test\` in the folder. It finds every \`.test.js\` file, runs each \`test\`, and prints the pass and fail counts. No browser is needed, because the engine never touches the page.

:::warning Common mistake
Building options from \`div\` elements with click handlers. They look like radio buttons but are not focusable, are not announced as choices, and ignore the arrow keys. Recreating native behaviour with ARIA is possible but easy to get wrong. Use real \`input\` elements and style them.
:::

If form elements and attributes are new to you, [HTML and CSS Foundations](#/course/html-css-foundations) covers them from the start. For a broader treatment of accessible course materials, see [Digital Classroom Accessibility](#/course/digital-classroom-accessibility).`,
          keyTerms: [
            {
              term: "Fieldset and legend",
              definition: "HTML elements that group related form controls and give the group an accessible name.",
            },
            {
              term: "Live region",
              definition: "An element whose changes screen readers announce, set with role=\"status\" or aria-live.",
            },
            {
              term: "Pure function",
              definition: "A function whose output depends only on its inputs and which has no side effects, such as changing the page.",
            },
          ],
          exercise: {
            type: "code",
            language: "html",
            title: "Mark up an accessible two-question quiz",
            prompt: `Rewrite the rough markup as an accessible quiz form. Your page needs:

- a \`<form id="quiz">\`
- a \`<fieldset>\` whose \`<legend>\` contains the question "Which planet is closest to the Sun?", with \`aria-describedby="q1-error"\`
- an (initially empty) error message element \`<p id="q1-error">\` inside that fieldset, where the UI would write "Choose an answer"
- three radio inputs with \`name="q1"\` and ids \`q1-a\`, \`q1-b\` and \`q1-c\` (Mercury, Venus, Earth), each with a \`<label>\` whose \`for\` matches its id
- a text input with \`id="q2"\` and \`name="q2"\` for the question "Which gas do plants take in for photosynthesis?", labelled with \`<label for="q2">\`, and **no** \`placeholder\` attribute
- a \`<button type="submit">\`
- a feedback paragraph \`<p id="feedback">\` with \`role="status"\``,
            starter: `<div class="quiz">
  <div class="q">Which planet is closest to the Sun?</div>
  <div class="opt" onclick="pick('a')">Mercury</div>
  <div class="opt" onclick="pick('b')">Venus</div>
  <div class="opt" onclick="pick('c')">Earth</div>
  <input type="text" placeholder="Which gas do plants take in for photosynthesis?">
  <div class="btn">Check</div>
  <div id="feedback"></div>
</div>
`,
            solution: `<form id="quiz" novalidate>
  <fieldset aria-describedby="q1-error">
    <legend>1. Which planet is closest to the Sun?</legend>
    <p id="q1-error"></p>
    <input type="radio" id="q1-a" name="q1" value="a">
    <label for="q1-a">Mercury</label>
    <input type="radio" id="q1-b" name="q1" value="b">
    <label for="q1-b">Venus</label>
    <input type="radio" id="q1-c" name="q1" value="c">
    <label for="q1-c">Earth</label>
  </fieldset>

  <label for="q2">2. Which gas do plants take in for photosynthesis?</label>
  <input type="text" id="q2" name="q2" autocomplete="off">

  <button type="submit">Check answers</button>
  <p id="feedback" role="status"></p>
</form>
`,
            checks: [
              {
                description: "A form with id=\"quiz\"",
                selector: "form#quiz",
              },
              {
                description: "A fieldset with a legend containing the first question",
                selector: "form#quiz fieldset legend",
                text: "closest to the Sun",
              },
              {
                description: "The fieldset points to its error message with aria-describedby",
                selector: "fieldset[aria-describedby=\"q1-error\"] p#q1-error",
              },
              {
                description: "Three radio inputs named q1 inside the fieldset",
                selector: "fieldset input[type=\"radio\"][name=\"q1\"]",
                min: 3,
              },
              {
                description: "Labels connected to each radio option",
                selector: "label[for=\"q1-a\"], label[for=\"q1-b\"], label[for=\"q1-c\"]",
                min: 3,
              },
              {
                description: "Radio inputs have the matching ids",
                selector: "input#q1-a, input#q1-b, input#q1-c",
                min: 3,
              },
              {
                description: "The text question has a connected label",
                selector: "label[for=\"q2\"]",
                text: "photosynthesis",
              },
              {
                description: "A text input with id and name q2",
                selector: "input#q2[name=\"q2\"]",
              },
              {
                description: "No input relies on the placeholder attribute",
                selector: "input[placeholder]",
                min: 0,
                max: 0,
              },
              {
                description: "A submit button inside the form",
                selector: "form#quiz button[type=\"submit\"]",
              },
              {
                description: "A feedback paragraph with role=\"status\"",
                selector: "p#feedback[role=\"status\"]",
              },
            ],
            hints: [
              "Replace the outer div with <form id=\"quiz\"> and wrap the first question's options in <fieldset> with a <legend>.",
              "Each option needs <input type=\"radio\" id=\"q1-a\" name=\"q1\"> and <label for=\"q1-a\">Mercury</label>.",
              "Remove the placeholder attribute and add <label for=\"q2\"> with the question text instead.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "After a learner submits, the text \"Correct\" appears in a paragraph, but screen reader users hear nothing. What is the most likely fix?",
              options: [
                "Give the paragraph role=\"status\" and keep it in the page before updating it",
                "Make the text green and bold so the change is easier to notice",
                "Add aria-label=\"Quiz feedback\" to the paragraph before it updates",
                "Show the feedback in an alert() dialog after every question",
              ],
              answer: 0,
              feedback: [
                "Correct: a live region announces the change without moving focus.",
                "Colour and weight do nothing for screen readers, and colour should never be the only signal.",
                "A label names an element but does not make changes to its content announced; that needs a live region.",
                "Repeated dialogs interrupt everyone and are heavy-handed for routine feedback.",
              ],
              explain: "Status messages must be programmatically announced. A live region that exists before its content changes does this politely.",
            },
            {
              type: "single",
              prompt: "Why keep scoring logic out of the code that reads and updates the page?",
              options: [
                "Keeping them apart stops learners changing their score in developer tools",
                "Engine functions can then be tested without a browser and reused",
                "Screen readers cannot read pages whose scripts mix scoring and display code",
                "It makes the HTML file smaller",
              ],
              answer: 1,
              feedback: [
                "Any code that runs in the browser can be changed in developer tools. Separation is for testing and reuse, not security.",
                "Correct: separation makes the rules testable and portable.",
                "Screen readers read the rendered page, not the scripts.",
                "File size is not the reason.",
              ],
              explain: "An engine that takes data and returns data can be tested in Node and reused, while the UI stays a thin layer.",
            },
          ],
          takeaways: [
            "Group each question's options in a fieldset with the stem as its legend, and label every input.",
            "Use native radio buttons and checkboxes, not clickable divs.",
            "Announce feedback with a live region that already exists, and never rely on colour alone.",
            "Keep the engine pure and the UI thin, so scoring rules are testable without a browser.",
          ],
          resources: [
            {
              title: "Grouping Controls (W3C WAI)",
              url: "https://www.w3.org/WAI/tutorials/forms/grouping/",
              note: "Fieldset and legend for radio buttons and checkboxes",
            },
            {
              title: "Understanding SC 4.1.3: Status Messages",
              url: "https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html",
              note: "When and how status messages must be announced",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "debug",
            prompt: "This shuffle looks random but is biased. Click the line with the bug.",
            language: "javascript",
            code: `function shuffle(array, rng) {
  const result = array.slice();
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * result.length);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}`,
            answerLine: 4,
            fix: "    const j = Math.floor(rng() * (i + 1));",
            explain: "Fisher-Yates must choose j from 0 to i. Choosing from the whole array on every step makes some permutations more likely than others.",
          },
          {
            type: "single",
            prompt: "What should an attempt record store so that a teacher can later see exactly the options order a learner saw?",
            options: [
              "The time of day the attempt started",
              "A screenshot of every question",
              "The seed used for that attempt's shuffles",
              "The learner's browser and its version",
            ],
            answer: 2,
            feedback: [
              "Time alone cannot recreate a shuffle.",
              "Screenshots are heavy and unnecessary when the shuffle is reproducible.",
              "Correct: with the seed and the item versions, every shuffle can be regenerated.",
              "The browser has no effect on a seeded shuffle.",
            ],
            explain: "A seeded PRNG is deterministic, so the seed (plus item versions) recreates the attempt exactly.",
          },
          {
            type: "scenario",
            scenario: "A quiz draws one item from a pool of three for \"convert a fraction to a decimal\". Item 1 uses 1/4, item 2 uses 3/8, and item 3 asks learners to convert 5/7 to three decimal places with long division.",
            prompt: "What is the main fairness concern?",
            options: [
              "Random drawing means learners see different items, which is unfair in itself",
              "Fraction conversion should be tested with a numeric item instead of a pool",
              "The pool is too small: three items are easy for learners to share",
              "Item 3 is much harder, so learners who draw it are disadvantaged",
            ],
            answer: 3,
            feedback: [
              "Random drawing is fine when the items are equivalent.",
              "The question type is not the issue; the difference in difficulty is.",
              "A small pool can be shared, but the fairness concern here is unequal difficulty.",
              "Correct: pool items must be of similar difficulty to be interchangeable.",
            ],
            explain: "Learners receiving different items is fair only when the items are equivalent in objective and difficulty.",
          },
          {
            type: "multi",
            prompt: "Which markup choices make a single-choice question accessible? Select all that apply.",
            options: [
              "Radio inputs sharing one name, each with a connected label",
              "A fieldset whose legend contains the stem",
              "Clickable div elements styled to look like options",
              "The placeholder attribute instead of a label on text answers",
            ],
            answers: [0, 1],
            feedback: [
              "Yes: native radios give keyboard behaviour, and labels give names and bigger targets.",
              "Yes: the legend names the group, so the stem is announced with each option.",
              "No: divs are not focusable or announced as choices.",
              "No: the placeholder disappears when typing and is not a reliable label.",
            ],
            explain: "Native controls grouped with fieldset and legend, each with a label, give accessible names and keyboard behaviour for free.",
          },
          {
            type: "fill",
            prompt: "The HTML element that gives a fieldset its caption, such as a question's stem, is ____.",
            accept: ["legend", "<legend>", "the legend element"],
            explain: "The legend is the first child of a fieldset and provides the group's accessible name.",
          },
          {
            type: "order",
            prompt: "Put the steps of handling a quiz submission in order, keeping the engine separate from the UI.",
            items: [
              "The learner presses the submit button",
              "The UI prevents the default page reload and reads the responses from the form",
              "The pure engine scores the responses and returns results",
              "The UI writes the results into the existing live region",
              "The screen reader announces the result without moving focus",
            ],
            explain: "The UI collects input and displays output; the engine only turns data into results; the live region makes the result available to everyone.",
          },
        ],
      },
    },
    {
      id: "attempts-integrity-and-improvement",
      title: "Attempts, integrity and improving quizzes with data",
      summary: "Attempt limits, time limits as an accessibility issue, proportionate academic integrity, item difficulty and discrimination, and a course review.",
      lessons: [
        {
          id: "attempts-timing-integrity",
          title: "Attempts, time limits and proportionate integrity",
          objectives: [
            "Choose attempt limits and a grading method across attempts that fit a quiz's purpose",
            "Apply WCAG 2.2's timing requirements and extra-time accommodations to quiz time limits",
            "Evaluate academic-integrity measures for proportionality, privacy and accessibility",
          ],
          body: `Once a quiz is written and built, you still have to decide how learners take it: how many times, for how long, and what you do to keep results honest. Each of these decisions affects fairness, and each can go wrong in ways that harm learners who did nothing wrong.

## Attempts

Formative quizzes usually allow many attempts, because each attempt is more practice. Summative quizzes usually allow one or two. When more than one attempt is allowed, you also choose how to combine them:

| Grading method | Effect |
|---|---|
| Highest attempt | Encourages another try; a bad day costs nothing |
| Latest attempt | Rewards the final state of knowledge, but a careless last attempt can lower a grade |
| Average of attempts | Every attempt counts, which discourages exploratory attempts |
| First attempt | Later attempts are practice only |

With pooled and shuffled items (Module 4), learners see different items on each attempt, so repeat attempts are not just recall of the previous answers.

## Time limits are an accessibility decision

Ask first whether speed is part of what you are measuring. For most quizzes it is not: you want to know whether learners can calculate a percentage change, not whether they can do it in 45 seconds. A time limit that is not essential mainly measures reading speed, typing speed, connection quality and anxiety.

WCAG 2.2 success criterion 2.2.1 Timing Adjustable (Level A) applies to time limits set by content. For each time limit, at least one of these must be true: the user can turn it off before meeting it; the user can adjust it over a range of at least ten times the default; or the user is warned before time runs out, given at least 20 seconds to extend it with a simple action, and can extend it at least ten times. There are exceptions for real-time events, for limits longer than 20 hours, and for limits that are essential, where extending them would invalidate the activity. The W3C's explanatory document for this criterion adds one further case: where speed is not part of what is measured, but giving learners control would invalidate the outcome, a third party can control the limit for them (its example is double time on a test). Otherwise a staff-set multiplier is a helpful accommodation but does not by itself meet 2.2.1: you still need one of the conditions above, such as turning the limit off.

In a quiz engine, that means storing an **accommodation** per learner, set by authorised staff, and applying it whenever a timer starts:

\`\`\`javascript
function timeAllowedMinutes(quiz, learner) {
  if (quiz.timeLimitMinutes == null) return null;      // no limit
  if (learner.timeLimitOff) return null;                // limit turned off
  const multiplier = learner.timeMultiplier ?? 1;       // e.g. 1.5 or 2
  return Math.round(quiz.timeLimitMinutes * multiplier);
}

console.log(timeAllowedMinutes({ timeLimitMinutes: 30 }, { timeMultiplier: 1.5 })); // 45
\`\`\`

Store the multiplier, not the reason. The engine needs to know "1.5 times", not a learner's diagnosis. For wider guidance, see [Digital Classroom Accessibility](#/course/digital-classroom-accessibility).

## Proportionate academic integrity

Some learners will try to share answers or look them up. The response should be proportionate to the stakes and should not treat every learner as a suspect. Measures that work well and cost honest learners little:

- **Low stakes for practice.** If formative quizzes barely count, there is little reason to cheat on them.
- **Pools and shuffling.** Different items and orders make answer-sharing less useful.
- **Parameterised items.** A numeric item can use different numbers for each learner (for example, different prices in a percentage question), drawn from the attempt's seed.
- **Open-book design.** Write questions that require applying knowledge to a new scenario, so looking things up does not give the answer. Then allow notes openly.
- **Delayed release of answers** until a summative quiz closes.
- **A short conversation** about a learner's answers for genuinely high-stakes results where a concern exists.

Invasive approaches, such as webcam recording by default, keystroke logging, screen recording or covert tracking, collect sensitive personal data, can disadvantage disabled learners and those with unreliable connections or shared rooms, and can flag innocent behaviour as suspicious. For most quizzes they are disproportionate. Collect only what you need; [Privacy-Aware Learning Analytics](#/course/privacy-aware-learning-analytics) covers data minimisation in depth.

:::warning Common mistake
Adding a tight time limit to "stop cheating". It mainly penalises slower readers, disabled learners and anyone with a poor connection, while determined cheaters adapt. Prefer open-book question design and pools, and keep time limits for cases where speed is genuinely part of the skill.
:::`,
          keyTerms: [
            {
              term: "Grading method",
              definition: "The rule for combining several attempts into one score, such as highest or latest.",
            },
            {
              term: "Accommodation",
              definition: "An adjustment for an individual learner, such as extra time, that removes a barrier without changing what is measured.",
            },
            {
              term: "Open-book design",
              definition: "Writing questions that require applying knowledge, so access to notes does not give the answer.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Proportionate or invasive?",
            prompt: "A college is choosing integrity measures for a weekly online quiz worth 5% of the course grade. Classify each measure.",
            categories: ["Proportionate", "Invasive or disproportionate"],
            items: [
              {
                text: "Drawing each learner's items from pools of equivalent questions",
                category: "Proportionate",
              },
              {
                text: "Shuffling option order with a seed stored for each attempt",
                category: "Proportionate",
              },
              {
                text: "Rewriting recall questions as scenario questions and allowing notes",
                category: "Proportionate",
              },
              {
                text: "Releasing correct answers only after the quiz closes",
                category: "Proportionate",
              },
              {
                text: "Requiring every learner to keep their webcam on and recording their room",
                category: "Invasive or disproportionate",
              },
              {
                text: "Logging every keystroke and mouse movement during the quiz",
                category: "Invasive or disproportionate",
              },
              {
                text: "Silently tracking which other websites learners visit",
                category: "Invasive or disproportionate",
              },
              {
                text: "Cutting the time limit to 20 seconds per question so there is no time to look anything up",
                category: "Invasive or disproportionate",
              },
            ],
            explain: "Pools, shuffling, open-book question design and delayed answer release protect integrity at little cost to honest learners. Webcam recording, keystroke logging and covert tracking collect sensitive data out of proportion to a 5% quiz, and very tight time limits mainly penalise slower readers and disabled learners.",
          },
          check: [
            {
              type: "single",
              prompt: "Under WCAG 2.2 SC 2.2.1, which option satisfies the criterion for a non-essential 30-minute quiz time limit?",
              options: [
                "Letting the learner adjust the limit to at least 300 minutes",
                "Letting the learner adjust the limit to 45 minutes",
                "Warning the learner 5 seconds before time runs out with no way to extend",
                "Showing a countdown clock in red",
              ],
              answer: 0,
              feedback: [
                "Correct: adjusting must cover a range of at least ten times the default, and 10 × 30 = 300.",
                "1.5 times the default is a helpful accommodation, but it does not meet the ten-times adjust option on its own.",
                "Extension requires at least 20 seconds of warning and a simple way to extend, at least ten times.",
                "A visible clock does not let anyone turn off, adjust or extend the limit.",
              ],
              explain: "SC 2.2.1 needs one of: turn off, adjust to at least ten times the default, or warn and allow at least ten extensions with at least 20 seconds to respond, unless an exception applies.",
            },
            {
              type: "scenario",
              scenario: "An engine stores accommodations. One developer proposes a field \"diagnosis\" with values such as \"dyslexia\"; another proposes \"timeMultiplier\" with values such as 1.5.",
              prompt: "Which design is better, and why?",
              options: [
                "Neither: give everyone unlimited time instead",
                "timeMultiplier: the engine needs the adjustment, not sensitive health data",
                "diagnosis, because the engine can then choose the right multiplier automatically",
                "Both, so that reports can show which conditions take longest",
              ],
              answer: 1,
              feedback: [
                "Removing limits may be right for some quizzes, but the question is about data design.",
                "Correct: data minimisation means storing the setting, not the sensitive reason.",
                "Staff decide accommodations; the engine does not need, and should not hold, the diagnosis.",
                "Reports by condition would expose sensitive data for no teaching benefit.",
              ],
              explain: "Store what the software needs to act (a multiplier), not sensitive information about why.",
            },
          ],
          takeaways: [
            "Match attempt limits and the grading method to the quiz's purpose.",
            "Time limits are an accessibility decision: WCAG 2.2.1 requires turn off, adjust (10×) or extend, unless an exception applies.",
            "Store accommodations as settings such as a time multiplier, not as diagnoses.",
            "Prefer pools, shuffling, open-book design and low stakes over invasive monitoring.",
          ],
          resources: [
            {
              title: "Understanding SC 2.2.1: Timing Adjustable",
              url: "https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html",
              note: "The W3C explanation of WCAG's timing requirements",
            },
          ],
        },
        {
          id: "item-analysis",
          title: "Item difficulty and discrimination",
          objectives: [
            "Calculate item difficulty as the proportion of learners answering correctly",
            "Calculate a discrimination index by comparing upper and lower scoring groups",
            "Interpret item statistics cautiously and decide what to review",
          ],
          body: `After a quiz has been taken, the responses tell you about the *questions* as well as the learners. **Item analysis** uses simple statistics to find items that are too easy, too hard, or measuring something other than what the rest of the quiz measures. All the data in this lesson is synthetic.

## Difficulty: the proportion correct

An item's **difficulty**, usually written **p**, is the proportion of learners who answered it correctly. The name is backwards: a high p means an *easy* item. An item with p = 0.95 told you almost nothing new about this group, because nearly everyone got it right. An item with p = 0.15 may be very hard, badly taught, or miskeyed.

Difficulty belongs to the item *and the group*. The same item can have p = 0.9 for a class that has just practised the topic and p = 0.4 for a class that has not.

## Discrimination: do strong learners get it right?

A useful item is answered correctly more often by learners who did well on the whole quiz than by learners who did poorly. The **discrimination index** D measures this:

1. Calculate each learner's total score.
2. Sort learners by total, highest first.
3. Take an upper group and a lower group of the same size. A long-standing convention uses the top and bottom 27% of learners; with small classes, thirds are a common simplification.
4. For each item, D = (proportion correct in the upper group) − (proportion correct in the lower group).

D ranges from −1 to +1. Many testing guides treat values around 0.3 or above as good discrimination. Values near zero mean the item does not separate stronger and weaker learners. A **negative** D means weaker learners did better than stronger ones, which is a strong signal to check the item: the key may be wrong, or the stem may be ambiguous in a way that catches people who think harder.

### Worked example

Six synthetic learners answer three items (1 = correct):

| Learner | Item 1 | Item 2 | Item 3 | Total |
|---|---|---|---|---|
| learner-0001 | 1 | 1 | 0 | 2 |
| learner-0002 | 1 | 1 | 1 | 3 |
| learner-0003 | 1 | 0 | 1 | 2 |
| learner-0004 | 0 | 0 | 1 | 1 |
| learner-0005 | 1 | 1 | 1 | 3 |
| learner-0006 | 0 | 0 | 1 | 1 |

Using thirds, the upper group is learner-0002 and learner-0005, and the lower group is learner-0004 and learner-0006.

- Item 1: p = 4/6 ≈ 0.67. Upper 2/2, lower 0/2, so D = 1.0.
- Item 2: p = 3/6 = 0.5. Upper 2/2, lower 0/2, so D = 1.0.
- Item 3: p = 5/6 ≈ 0.83. Upper 2/2, lower 2/2, so D = 0.

Item 3 is easy and does not discriminate. That is not automatically a problem: an easy item at the start of a quiz can build confidence. But it adds little information about who has mastered the topic.

In Python, difficulty is one line per item:

\`\`\`python
scores = [[1, 1, 0], [1, 1, 1], [1, 0, 1], [0, 0, 1], [1, 1, 1], [0, 0, 1]]
p = [sum(row[j] for row in scores) / len(scores) for j in range(3)]
print([round(x, 2) for x in p])  # [0.67, 0.5, 0.83]
\`\`\`

## Interpret with caution

- **Small samples are noisy.** With six learners, one person changing an answer moves p by about 0.17. Treat statistics from small groups as prompts to look, not verdicts.
- **Read before you act.** A low or negative D tells you *where* to look, not *what* is wrong. Read the item, check the key, and look at which distractors were chosen: if strong learners all chose the same distractor, it may be a defensible answer.
- **The total includes the item.** Each item contributes to the total it is compared with, which inflates D slightly, most noticeably on short quizzes. More advanced statistics, such as a corrected item-total correlation, remove this effect.
- **Context matters.** Low discrimination on a mastery quiz where nearly everyone succeeds is expected, not a flaw.

The same numbers feed back into Module 4: items with very different p should not share a pool.

:::warning Common mistake
Automatically deleting every item with low discrimination. Some will be fine items that everyone learned well; others will reveal a teaching gap rather than a writing flaw. Use the statistics to choose what to review, then let a person decide.
:::`,
          keyTerms: [
            {
              term: "Item analysis",
              definition: "Using response data to evaluate how individual items perform.",
            },
            {
              term: "Difficulty (p)",
              definition: "The proportion of learners who answered an item correctly; higher means easier.",
            },
            {
              term: "Discrimination index (D)",
              definition: "Proportion correct in an upper-scoring group minus proportion correct in a lower-scoring group.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Analyse synthetic responses",
            prompt: `\`scores\` is a list of learners, each a list of 0/1 item scores (all lists have the same length). Write two functions.

- \`difficulty(scores)\` returns a list with the proportion correct for each item.
- \`discrimination(scores, fraction=0.27)\` returns a list with D for each item:
  1. \`g = max(1, int(len(scores) * fraction))\`
  2. totals are each learner's sum of scores
  3. \`order = sorted(range(len(scores)), key=lambda i: totals[i], reverse=True)\` (Python keeps the original order for ties)
  4. upper group is \`order[:g]\`, lower group is \`order[-g:]\`
  5. D for an item is the proportion correct in the upper group minus the proportion correct in the lower group

The synthetic dataset \`SCORES\` (10 learners, 4 items) is provided so you can experiment.`,
            starter: `SCORES = [
    [1, 1, 1, 0],  # learner-0001 (synthetic)
    [1, 1, 1, 1],  # learner-0002
    [1, 0, 1, 0],  # learner-0003
    [1, 1, 0, 0],  # learner-0004
    [1, 0, 0, 1],  # learner-0005
    [1, 1, 1, 0],  # learner-0006
    [0, 0, 0, 1],  # learner-0007
    [1, 1, 1, 0],  # learner-0008
    [1, 0, 0, 1],  # learner-0009
    [0, 0, 0, 1],  # learner-0010
]


def difficulty(scores):
    return []


def discrimination(scores, fraction=0.27):
    return []
`,
            solution: `SCORES = [
    [1, 1, 1, 0],  # learner-0001 (synthetic)
    [1, 1, 1, 1],  # learner-0002
    [1, 0, 1, 0],  # learner-0003
    [1, 1, 0, 0],  # learner-0004
    [1, 0, 0, 1],  # learner-0005
    [1, 1, 1, 0],  # learner-0006
    [0, 0, 0, 1],  # learner-0007
    [1, 1, 1, 0],  # learner-0008
    [1, 0, 0, 1],  # learner-0009
    [0, 0, 0, 1],  # learner-0010
]


def difficulty(scores):
    n = len(scores)
    k = len(scores[0])
    return [sum(row[j] for row in scores) / n for j in range(k)]


def discrimination(scores, fraction=0.27):
    n = len(scores)
    k = len(scores[0])
    g = max(1, int(n * fraction))
    totals = [sum(row) for row in scores]
    order = sorted(range(n), key=lambda i: totals[i], reverse=True)
    upper = order[:g]
    lower = order[-g:]
    result = []
    for j in range(k):
        p_upper = sum(scores[i][j] for i in upper) / g
        p_lower = sum(scores[i][j] for i in lower) / g
        result.append(p_upper - p_lower)
    return result
`,
            tests: [
              {
                name: "difficulty is the proportion correct per item",
                check: "all(abs(a - b) < 1e-9 for a, b in zip(difficulty(SCORES), [0.8, 0.5, 0.5, 0.5])) and len(difficulty(SCORES)) == 4",
              },
              {
                name: "difficulty works on a small dataset",
                check: "all(abs(a - b) < 1e-9 for a, b in zip(difficulty([[1, 0], [1, 1], [0, 0], [1, 0]]), [0.75, 0.25])) and len(difficulty([[1, 0]])) == 2",
              },
              {
                name: "discrimination with the default 27% groups",
                check: "len(discrimination(SCORES)) == 4 and all(abs(a - b) < 1e-9 for a, b in zip(discrimination(SCORES), [1.0, 1.0, 1.0, -0.5]))",
              },
              {
                name: "discrimination with thirds",
                check: "len(discrimination(SCORES, 0.3)) == 4 and all(abs(a - b) < 1e-9 for a, b in zip(discrimination(SCORES, 0.3), [2/3, 1.0, 1.0, -2/3]))",
              },
              {
                name: "an item everyone gets right has D = 0",
                check: "discrimination([[1, 1], [1, 0], [1, 0], [1, 1], [1, 0], [1, 1]], 1/3)[0] == 0",
              },
            ],
            hints: [
              "For difficulty, loop over item positions j and add up row[j] for every learner, then divide by the number of learners.",
              "Compute totals = [sum(row) for row in scores] before sorting the learner indexes.",
              "Inside the item loop, average scores[i][j] over the indexes in upper and lower, then subtract.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "An item has p = 0.45 and D = −0.3. What should you do first?",
              options: [
                "Delete the item, since negative D proves it is flawed",
                "Keep it, since p = 0.45 shows it is at a good difficulty",
                "Check the key and read the item for ambiguity",
                "Nothing: a negative D just means the item is hard",
              ],
              answer: 2,
              feedback: [
                "Negative D is a strong signal, not proof; a person should decide after reading the item.",
                "A good p says nothing about discrimination; negative D is the warning sign.",
                "Correct: negative discrimination is a strong signal of a miskey or an ambiguous item.",
                "Difficulty is p; a negative D is about who gets it right, not how many.",
              ],
              explain: "Negative D means the lower group outperformed the upper group, which usually points to a wrong key or an ambiguous stem.",
            },
            {
              type: "scenario",
              scenario: "A quiz was taken by eight learners. One item has D = 0.25, just below a guide's \"0.3 is good\" rule of thumb.",
              prompt: "What is the most reasonable interpretation?",
              options: [
                "The item is fine, because any positive D shows it discriminates well",
                "The item is flawed, because it falls below the 0.3 rule of thumb",
                "D cannot be calculated meaningfully with fewer than 100 learners",
                "With eight learners D is noisy: use it as a prompt to read the item",
              ],
              answer: 3,
              feedback: [
                "A positive D is encouraging, but with eight learners it is too unstable to settle anything.",
                "Rules of thumb are not thresholds for automatic action, especially with tiny samples.",
                "D can be calculated for any group; it is just less stable for small ones.",
                "Correct: one learner's answer can move D a lot in a group this small.",
              ],
              explain: "Item statistics from small groups are unstable. Use them to decide what to look at, then judge the item itself.",
            },
          ],
          takeaways: [
            "Difficulty p is the proportion correct; higher p means an easier item, for this group.",
            "D = proportion correct in the upper group minus proportion correct in the lower group.",
            "Around 0.3 or above is commonly treated as good; near zero or negative means review the item.",
            "Small samples are noisy: read the item and its distractor choices before changing anything.",
          ],
          resources: [
            {
              title: "Item Statistics and Analysis (BYU Open Learning Network)",
              url: "https://open.byu.edu/Assessment_Basics/item_analsyis",
              note: "Open textbook chapter on difficulty and discrimination",
            },
          ],
        },
        {
          id: "course-summary",
          title: "Course summary and revision",
          objectives: [
            "Recall the key ideas and techniques from each module of the course",
            "Identify topics to revise using a checklist and self-test prompts",
            "Choose a next course that builds on quiz authoring",
          ],
          body: `This lesson pulls the course together. Use the recap to refresh each module, the checklist to find gaps, and the self-test prompts to practise retrieval, which is exactly what Module 1 recommended.

## Module recap

**Module 1: Why we quiz.** Assessment has three purposes: diagnostic (before teaching, to decide where to start), formative (during learning, to give feedback and adjust teaching) and summative (at the end, to judge achievement). Purpose comes from how results are used. Retrieval practice strengthens memory, especially when low stakes, with feedback and spaced out, but avoid quoting figures you cannot trace. Every item should align with a measurable objective, planned with a blueprint and checked with a coverage report. The objective's verb suggests the question type, and true/false items invite guessing.

**Module 2: Writing good items.** A good stem poses the whole problem (the cover-the-options test). Distractors should come from real misconceptions, so that each wrong choice diagnoses something. Remove cues: length, grammar, absolute words, position, repeated words, and "all/none of the above". Feedback should be elaborated and specific to each option, with hints while attempts remain and a worked solution after the last.

**Module 3: Quiz data and scoring.** Keep items, quizzes and attempts separate. Key answers by stable option ids. Validate items when they are saved. QTI 3.0 is the XML standard for moving items between systems. Single choice is exact match. Multiple response is all-or-nothing or partial credit, and partial credit needs penalties and a floor of zero. Typed answers need normalisation and accepted variants; numeric answers need a tolerance and a floating-point allowance; ordering by position is simple but harsh.

**Module 4: Randomisation and the browser quiz.** Shuffle with Fisher-Yates and a seeded PRNG, storing the seed with the attempt so shuffles are reproducible and testable. Keep meaningful option orders fixed. Draw from pools by blueprint; pooled quizzes are fair only when pool items are equivalent. Build the quiz with native controls, fieldset and legend, labels and a polite live region, and keep the engine pure and separate from the UI.

**Module 5: Attempts, integrity and data.** Match attempts and grading methods to purpose. Treat time limits as an accessibility decision under WCAG 2.2.1, and store accommodations as settings. Use proportionate integrity measures, not invasive monitoring. Item difficulty is the proportion correct; discrimination compares upper and lower groups. Interpret both cautiously, especially with small groups.

## Revision checklist

You are ready to move on if you can:

- Explain the difference between formative and summative use of the same question
- Rewrite "understand X" as a measurable objective and assign items to it in a blueprint
- Spot and fix a length cue, a grammatical cue and an "all of the above" option
- Write per-option feedback, a hint and a worked solution for one item
- Write a JSON item with id-keyed options and validate it in code
- Calculate partial credit with penalties for a given multiple-response answer
- Explain why 9.76 can fail a tolerance check of 9.81 ± 0.05 without an allowance
- Implement Fisher-Yates and explain why the seed is stored with the attempt
- Mark up a single-choice question accessibly and announce feedback politely
- Calculate p and D for a small dataset and say what a negative D suggests

## Self-test prompts

Answer these from memory before checking earlier lessons:

1. A teacher wants one quiz to be both diagnostic and summative. What would you advise, and why?
2. Why is \`sort(() => Math.random() - 0.5)\` a poor shuffle, and what would you use instead?
3. A multiple-response item has four correct options and two wrong ones. A learner selects three correct options and one wrong one. What is their partial-credit score under this course's rule?
4. Why might a pooled quiz be unfair even though items are assigned randomly?
5. What three options does WCAG 2.2.1 give for a non-essential time limit?

## Where to go next

- [Learning Content Interoperability](#/course/learning-content-interoperability): package and move quizzes and other content between platforms with standards such as QTI.
- [Gradebook Workflow Design](#/course/gradebook-workflow-design): what happens to quiz scores after the attempt, from weighting to release.
- [Digital Classroom Accessibility](#/course/digital-classroom-accessibility): a deeper treatment of accessible learning materials.
- [Educational App Usability Testing](#/course/educational-app-usability-testing): test your quiz interface with real learners.
- [Adaptive Learning Prototype Design](#/course/adaptive-learning-prototype-design): use item data to choose what each learner sees next.
- [JavaScript Fundamentals](#/course/javascript-fundamentals): strengthen the programming behind your quiz engine.
- [HTML and CSS Foundations](#/course/html-css-foundations): build and style richer quiz interfaces.`,
          keyTerms: [
            {
              term: "Revision checklist",
              definition: "A list of can-do statements used to find topics that need more practice.",
            },
            {
              term: "Self-test",
              definition: "Answering questions from memory to check and strengthen learning.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Review one of your own quizzes",
            prompt: "Choose a quiz you have written, taken or used recently (or write five questions on a topic you know well). Review it against this course: purpose, alignment, item quality, feedback, scoring, accessibility and integrity. List the three changes that would improve it most and explain why.",
            guidance: `A strong answer:

- **States the quiz's purpose** (diagnostic, formative or summative) and checks whether its settings fit, such as attempts and feedback timing.
- **Checks alignment**: names the objectives and says whether every objective has items at the right level.
- **Reviews items** for complete stems, misconception-based distractors and cues such as length, grammar or "all of the above".
- **Considers feedback**: whether wrong answers get specific, elaborated feedback.
- **Considers scoring and delivery**: partial credit, normalisation or tolerance where relevant, shuffling, and accessible markup.
- **Prioritises** three changes and justifies each by its effect on learners or on the meaning of the score, rather than listing everything.`,
          },
          check: [
            {
              type: "single",
              prompt: "A multiple-response item has two correct and three wrong options. A learner selects one correct and one wrong option. Using this course's partial-credit rule, what do they score?",
              options: ["About 0.17", "About 0.33", "0", "0.5"],
              answer: 0,
              feedback: [
                "Correct: 1/2 for the correct option minus 1/3 for the wrong one is 1/6.",
                "That would be 1/3, which is neither the credit nor the result.",
                "The credit (1/2) is larger than the penalty (1/3), so the score is positive.",
                "That ignores the penalty for the wrong option.",
              ],
              explain: "Each correct selection earns 1/c (here 1/2) and each wrong one loses 1/w (here 1/3), so 1/2 − 1/3 = 1/6.",
            },
          ],
          takeaways: [
            "Purpose and alignment come first; item writing, scoring and delivery follow from them.",
            "Good items have complete stems, misconception-based distractors, no cues and teaching feedback.",
            "A trustworthy engine validates data, scores carefully, shuffles reproducibly and stays separate from an accessible UI.",
            "Proportionate integrity and cautious item analysis keep quizzes fair and improving.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A summative quiz has a 40-minute limit. Speed is not part of the objectives. A learner's support plan grants 50% extra time.",
            prompt: "What should the engine do?",
            options: [
              "Record the learner's diagnosis so the engine can work out the extra time",
              "Apply a 1.5 time multiplier (60 minutes) and store only the multiplier",
              "Ask the learner to email the teacher if time runs out",
              "Keep 40 minutes for everyone so that the quiz is identical for all learners",
            ],
            answer: 1,
            feedback: [
              "The engine needs the setting, not sensitive health information.",
              "Correct: the accommodation is applied automatically and only the setting is stored. A multiplier does not by itself show that the limit meets SC 2.2.1.",
              "Time running out mid-quiz is exactly what the accommodation should prevent.",
              "Identical timing is not equal access when speed is not what is measured.",
            ],
            explain: "Accommodations should be applied by the engine as settings such as a time multiplier, without storing the reason.",
          },
          {
            type: "single",
            prompt: "Which grading method across attempts best suits a practice quiz where a bad attempt should never lower a learner's result?",
            options: ["Latest attempt", "First attempt", "Highest attempt", "Average of attempts"],
            answer: 2,
            feedback: [
              "A careless final attempt could lower the result.",
              "Only the first attempt counts, so later practice cannot improve the result.",
              "Correct: extra attempts can only help.",
              "Every weak attempt drags down the average.",
            ],
            explain: "With the highest attempt, learners can try again freely without risk.",
          },
          {
            type: "multi",
            prompt: "Which integrity measures are proportionate for a low-stakes weekly quiz? Select all that apply.",
            options: [
              "Item pools and option shuffling",
              "Mandatory webcam recording of every learner",
              "Open-book questions that require applying knowledge",
              "Logging every keystroke",
            ],
            answers: [0, 2],
            feedback: [
              "Yes: they reduce the value of sharing at almost no cost to honest learners.",
              "No: this collects sensitive data out of proportion to the stakes and can disadvantage some learners.",
              "Yes: when looking things up does not give the answer, notes can be allowed openly.",
              "No: keystroke logging is invasive and disproportionate.",
            ],
            explain: "Proportionate measures protect integrity through design rather than surveillance.",
          },
          {
            type: "fill",
            prompt: "An item answered correctly by 18 of 24 learners has a difficulty (p) of ____ (as a decimal).",
            accept: ["0.75", ".75", "0.750"],
            explain: "p is the proportion correct: 18 / 24 = 0.75.",
          },
          {
            type: "code",
            prompt: "Complete the Python expression for the discrimination index of one item.",
            language: "python",
            code: "d = p_upper ____ p_lower",
            accept: ["-"],
            explain: "D is the proportion correct in the upper group minus the proportion correct in the lower group.",
          },
          {
            type: "short",
            prompt: "An item has p = 0.55 and D = −0.4 on a quiz taken by 60 learners. Explain what this suggests and what you would do.",
            modelAnswer: "About half the learners got it right, but the lower-scoring group did better than the upper-scoring group, which is unusual. With 60 learners this is unlikely to be noise alone. I would check whether the key is wrong, read the stem for ambiguity, and look at which distractor the strong learners chose, since it may be defensible. Then I would fix or rekey the item and consider rescoring, rather than deleting it automatically.",
            keyPoints: [
              "Negative D means weaker learners outperformed stronger ones",
              "Check the answer key and the item for ambiguity",
              "Look at which distractors the upper group chose",
              "A person decides; fix, rekey or rescore rather than deleting automatically",
            ],
          },
        ],
      },
    },
  ],
  project: {
    title: "An accessible interactive quiz with its own engine",
    brief: `Build a complete interactive quiz on a topic you know well, such as a hobby, a subject you teach or a tool you use at work. It is for a specific group of learners that you name, and it should work as a **formative** quiz: learners get feedback, hints and another try.

Your submission has three parts:

1. **The quiz.** An HTML page and a JavaScript engine. The engine is a set of pure functions (no DOM access) that validates items, shuffles options with a seeded PRNG, scores responses and builds a results summary. The page is a thin UI layer: it renders the items as accessible form controls, calls the engine, and writes feedback and results into a live region.
2. **An item-writing review.** A short written review (one to two pages) of your own items against this course's checklist: alignment to objectives, complete stems, misconception-based distractors, cues and feedback quality. Show at least two items before and after revision.
3. **An item analysis.** Create a synthetic response dataset for at least 20 invented learners (ids such as \`learner-0001\`, no real people), calculate p and D for every item in JavaScript or Python, and write a short interpretation that names which items you would review and why, with appropriate caution about sample size.

The lesson "An accessible quiz form with a separate engine" shows the rendering, attempt-counting, summary and \`node --test\` patterns you need. Store everything in a folder or Git repository. The Academy cannot inspect your files, so you check your own milestones against the criteria below. Ask a colleague or friend to try the quiz if you can.`,
    requirements: [
      "The quiz has at least 3 written learning objectives and at least 8 items, every item tagged with an objective, and a coverage check confirms every objective has at least one item",
      "Items are stored as JSON-compatible objects with stable option ids, an id-based answer key, feedback (per option for choice items, a correct and an incorrect message for other types), a hint and a worked solution, and they pass your validateItem function",
      "The quiz uses at least four question types, including at least one multiple-response item scored with partial credit (penalties, clamped at 0), one fill-in item with normalisation and accepted variants, and one numeric item with a tolerance",
      "Options are shuffled with Fisher-Yates and a seeded PRNG; the same seed reproduces the same order, and items whose order matters can opt out",
      "Every question is marked up with native controls: radio and checkbox groups in a fieldset with a legend, and every input has a connected label",
      "Feedback and the final results summary (score, maximum and per-objective results) are written into a live region that exists before it is updated, and correctness is never shown by colour alone",
      "Engine functions (validation, shuffling, scoring and summary) have automated tests that run without a browser, and the UI code contains no scoring logic",
      "The item analysis uses only synthetic data and reports p and D for every item with a cautious interpretation",
    ],
    milestones: [
      {
        id: "objectives-and-items",
        title: "Write objectives and items",
        description: "Write measurable objectives and a blueprint, then write at least eight items with misconception-based distractors, hints and worked solutions. Give choice items per-option feedback, and give other types a correct and an incorrect message.",
        checks: [
          "Each objective uses an observable verb and has a planned number of items",
          "Every distractor has feedback that names the misconception it represents",
          "A colleague (or you, a day later) applied the cover-the-options test to every stem",
        ],
      },
      {
        id: "data-and-validation",
        title: "Model and validate the data",
        description: "Store the items as JSON-compatible objects and write validateItem and a coverage report, with tests. Extend validateItem for the other types: fill needs a non-empty accept array, numeric a finite value and a tolerance of zero or more, and ordering a correctOrder that lists each item id exactly once.",
        checks: [
          "validateItem returns an empty array for every item in the quiz",
          "A deliberately broken item (for example a key that refers to a missing option) produces the expected error",
          "The coverage report shows no uncovered objectives and no unknown tags",
        ],
      },
      {
        id: "engine",
        title: "Build and test the engine",
        description: "Implement seeded shuffling, scoring for every question type you use, feedback by attempt and a results summary, as pure functions with tests. The lesson's respond function handles single choice only: it takes one option id, so on a multiple-response item it would report one correct tick as a correct answer. Extend it for multiple response: take an array of ids, report correct only when your all-or-nothing scorer returns 1, and join the feedback of the selected options. If no wrong option is selected but the answer is incomplete, add a line such as 'There are more correct options to find.' Then extend it to show the correct or incorrect message for the other types.",
        checks: [
          "Tests confirm that the same seed gives the same option order and that different seeds give different orders",
          "Tests cover partial credit (including selecting every option), a multiple-response answer with only some of the correct options (not reported as correct), fill-in normalisation, a numeric answer exactly on the tolerance boundary and an empty numeric answer",
          "The results summary reports total, maximum and a score per objective",
        ],
      },
      {
        id: "accessible-ui",
        title: "Build the accessible quiz page",
        description: "Render the items as accessible form controls, connect the UI to the engine, and announce feedback and results.",
        checks: [
          "You can complete the whole quiz with the keyboard alone",
          "A screen reader (such as VoiceOver or NVDA) announces each question's legend and the feedback after you check an answer",
          "Submitting without an answer shows a text error connected to the question",
        ],
      },
      {
        id: "review-and-analysis",
        title: "Review your items and analyse responses",
        description: "Write the item-writing review, generate synthetic responses for at least 20 learners, calculate p and D, and decide which items to revise.",
        checks: [
          "The review shows at least two items before and after revision, with the reason for each change",
          "p and D are reported for every item, and you have checked one value by hand",
          "The interpretation names items to review and mentions the limits of a small, synthetic sample",
        ],
      },
    ],
    testCases: [
      {
        name: "Reproducible shuffle",
        steps: "Start two attempts with seed 42 and one with seed 7, and record the option order of the first three questions in each.",
        expected: "Both seed-42 attempts show identical orders; the seed-7 attempt differs for at least one question; items marked as fixed order never change.",
      },
      {
        name: "Partial-credit edge cases",
        steps: "On a multiple-response item, submit (a) exactly the correct options, (b) every option, (c) only wrong options, (d) a duplicate correct id from the console, and (e) only some of the correct options.",
        expected: "(a) scores 1, (b) and (c) score 0, and (d) is not counted twice. (e) earns part of the mark, is not reported as correct, and the feedback says there are more correct options to find. No score is ever negative.",
      },
      {
        name: "Typed answers",
        steps: "Answer the fill-in item with extra spaces and capitals, then with an accepted variant. Answer the numeric item exactly on the tolerance boundary, just outside it, and with an empty box.",
        expected: "The fill-in answers are accepted; the boundary value is accepted; the value outside the tolerance and the empty box are marked wrong.",
      },
      {
        name: "Feedback by attempt",
        steps: "Choose a wrong option on the first attempt, then a wrong option again on the final attempt.",
        expected: "The first attempt shows that option's feedback and a hint; the final attempt shows the feedback and the worked solution.",
      },
      {
        name: "Keyboard and screen reader run",
        steps: "Complete the quiz using only the keyboard with a screen reader running.",
        expected: "Every question's legend and options are announced, arrow keys move between radio options, and feedback and the final summary are announced without focus moving.",
      },
    ],
    rubric: [
      {
        criterion: "Alignment and item quality",
        levels: {
          excellent: "Every objective is measurable and covered as planned; stems pass the cover-the-options test; every distractor represents a named misconception; no cues remain.",
          proficient: "Objectives are measurable and covered; most items are well written, with one or two weak distractors or minor cues.",
          developing: "Some objectives are vague or untested, or several items have incomplete stems, implausible distractors or obvious cues.",
        },
      },
      {
        criterion: "Feedback that teaches",
        levels: {
          excellent: "Every choice option, and every message on other item types, has specific, elaborated feedback; hints guide without revealing; worked solutions show every step.",
          proficient: "Feedback is specific for most options, with occasional generic messages or hints that give too much away.",
          developing: "Feedback is mostly right/wrong verification, or hints and worked solutions are missing.",
        },
      },
      {
        criterion: "Engine correctness and tests",
        levels: {
          excellent: "Validation, shuffling, every scorer and the summary are pure and tested, including edge cases such as tolerance boundaries, empty input and selecting every option.",
          proficient: "Core functions are tested, but one or two edge cases are not covered.",
          developing: "Scoring logic is mixed into UI code, untested, or fails on common edge cases.",
        },
      },
      {
        criterion: "Accessibility",
        levels: {
          excellent: "Native controls with fieldset, legend and labels throughout; feedback and results announced via a live region; fully usable by keyboard and screen reader; no colour-only signals.",
          proficient: "Mostly accessible, with a minor gap such as one unlabelled field or an error message not connected to its question.",
          developing: "Custom div controls, missing labels, or feedback that is not announced.",
        },
      },
      {
        criterion: "Item analysis and interpretation",
        levels: {
          excellent: "Synthetic data only; p and D are correct for every item; the interpretation identifies items to review, considers distractor choices and is explicit about sample-size limits.",
          proficient: "Correct statistics with a reasonable interpretation that mentions caution only briefly.",
          developing: "Calculation errors, real learner data, or conclusions such as deleting items based on statistics alone.",
        },
      },
      {
        criterion: "Proportionate design choices",
        levels: {
          excellent: "Attempts, feedback timing and any time limit are justified by the quiz's purpose; integrity relies on design (pools, shuffling, open-book items) with no invasive monitoring.",
          proficient: "Settings fit the purpose, with brief justification.",
          developing: "Settings are defaults with no justification, or the design relies on invasive monitoring or tight time limits.",
        },
      },
    ],
    estimatedMinutes: 480,
    stretch: [
      "Draw the quiz from item pools by blueprint, with the seed stored in an attempt record that can be replayed",
      "Add parameterised numeric items whose values are generated from the attempt seed",
      "Add an ordering item scored by correct adjacent pairs and compare it with position scoring on realistic wrong answers",
      "Export one of your single-choice items as a QTI 3.0 qti-assessment-item and compare its structure with your JSON",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario: "A tutor gives a five-question quiz at the end of each lesson. Nothing is graded. She reads the results that evening and starts the next lesson by reteaching the most-missed idea.",
        prompt: "Which purpose does the quiz serve?",
        options: ["None, because nothing is graded", "Summative", "Diagnostic", "Formative"],
        answer: 3,
        feedback: [
          "Assessment does not need a grade to have a purpose.",
          "Nothing is judged or certified.",
          "Diagnostic assessment comes before teaching to decide where to start.",
          "Correct: the results are used during learning to adjust teaching.",
        ],
        explain: "Assessment during learning whose results change what happens next is formative.",
      },
      {
        type: "single",
        prompt: "An objective reads \"Put the stages of the water cycle in the correct sequence.\" Which question type fits best?",
        options: ["Ordering", "Numeric", "Short answer", "True/false"],
        answer: 0,
        feedback: [
          "Correct: the verb asks for a sequence.",
          "There is nothing to calculate.",
          "Short answer could work but is harder to mark and adds writing load that the objective does not ask for.",
          "True/false invites guessing and does not test the whole sequence.",
        ],
        explain: "The verb in the objective suggests the type: sequencing points to an ordering item.",
      },
      {
        type: "scenario",
        scenario: "A quiz draws two items from a pool of four on one objective. One item's stem says that Canberra is Australia's capital, and another item asks learners to name Australia's capital.",
        prompt: "What should the author do about these two items?",
        options: [
          "Keep both in the pool, because a shared pool already stops them appearing together",
          "Mark the two as mutually exclusive, so that one learner never receives both",
          "Shuffle the pool with a seed, so that the item with the answer usually comes second",
          "Move both items to the end of the quiz, so that they are answered last",
        ],
        answer: 1,
        feedback: [
          "The pool draws two items, so both can still be drawn for the same learner.",
          "Correct: they are enemy items, and exclusion keeps one from giving away the other.",
          "Order does not stop a learner seeing both, and many quizzes let learners go back.",
          "Position does not remove the clue while both items are in front of the learner.",
        ],
        explain: "Enemy items must never be drawn together. Mark them mutually exclusive, or put them in a pool that draws only one.",
      },
      {
        type: "scenario",
        scenario: "You ask \"What is 30% of 50?\" as a fill-in question and collect answers: 15 (correct), 1500, 35 and 20.",
        prompt: "How should you use these answers when you convert the item to single choice?",
        options: [
          "Keep 15 and add three options far from it, so the key is easy to recognise",
          "Turn each wrong answer into its own true/false item instead",
          "Use the common wrong answers as distractors, with feedback on each error",
          "Discard them and write new distractors, since real errors embarrass learners",
        ],
        answer: 2,
        feedback: [
          "Options far from the key are eliminated instantly, which raises the guessing rate.",
          "That abandons the single-choice item. The wrong answers are most useful as its distractors, each with feedback.",
          "Correct: real errors make the most plausible, diagnostic distractors.",
          "Invented options are often implausible and diagnose nothing; real errors are the most useful.",
        ],
        explain: "Responses to an open version of a question are the best source of misconception-based distractors.",
      },
      {
        type: "multi",
        prompt: "A graded quiz stays open for five days, and learners take it at different times. Which feedback settings suit it? Select all that apply.",
        options: [
          "Hold the worked solutions back until the quiz has closed for everyone",
          "Show the correct answers to each learner as soon as they submit",
          "Give a hint after each wrong answer, followed by another try for full marks",
          "Release feedback that explains each wrong choice once the five days are over",
        ],
        answers: [0, 3],
        feedback: [
          "Yes: learners who take the quiz on day five cannot be handed the solutions by those who took it on day one.",
          "No: the first learners to finish could pass the answers to everyone who has not started.",
          "No: hints with another try suit formative practice. Here they would blur what the grade says about each learner.",
          "Yes: a graded quiz can still teach. The explanation waits until it can no longer affect anyone's score.",
        ],
        explain: "Summative quizzes still deserve explanatory feedback, but it is released after closing so that it cannot change later scores.",
      },
      {
        type: "debug",
        prompt: "This numeric scorer marks an empty answer as correct when the correct value is 0. Click the line where the empty answer is turned into a valid number.",
        language: "javascript",
        code: `function scoreNumeric(item, response) {
  const n = Number(response);
  if (!Number.isFinite(n)) return 0;
  return Math.abs(n - item.value) <= item.tolerance + 1e-9 ? 1 : 0;
}`,
        answerLine: 2,
        fix: "  const n = String(response).trim() === \"\" ? NaN : Number(response);",
        explain: "Number(\"\") is 0, so an empty response passes the finite check. Treat empty input as invalid before converting.",
      },
      {
        type: "scenario",
        scenario: "A checkbox question has two correct options. The submit handler builds the response as [data.get(\"q3\")]. Learners who tick exactly the two correct boxes get only half marks.",
        prompt: "What is the fix?",
        options: [
          "Change the checkboxes to radio buttons, so that the form returns a single clear value",
          "Give each checkbox a different name, and keep reading only the name q3",
          "Read the group with data.getAll(\"q3\"), which returns every ticked value",
          "Remove the penalty for wrong selections from the partial-credit scorer",
        ],
        answer: 2,
        feedback: [
          "Radio buttons allow only one choice, so the learner could not select both correct options.",
          "Then the name q3 would still find at most one of the ticked boxes.",
          "Correct: data.get returns only the first value for a name, while getAll returns them all.",
          "No wrong option was ticked, so the penalty is not the cause.",
        ],
        explain: "FormData.get returns the first value only. Use getAll for any group that can have several ticked values.",
      },
      {
        type: "fill",
        prompt: "In QTI, the letters stand for Question and Test ____.",
        accept: ["Interoperability"],
        explain: "QTI is 1EdTech's Question and Test Interoperability standard for exchanging items, tests and results.",
      },
      {
        type: "code",
        prompt: "A click-the-target question scores the share of targets a learner finds, minus the share of wrong areas they click. Complete the line so that the score never goes below zero.",
        language: "javascript",
        code: "const score = Math.____(0, targetsFound / allTargets - wrongClicks / wrongAreas);",
        accept: ["max"],
        explain: "Math.max returns the larger of its arguments, so any negative result becomes 0. This is called clamping.",
      },
      {
        type: "multi",
        prompt: "Which make quiz feedback accessible to screen reader users? Select all that apply.",
        options: [
          "Saying \"Correct\" or \"Not quite\" in text, not only in colour",
          "Writing feedback into a role=\"status\" region that already exists",
          "Moving focus to the top of the page after every answer",
          "Showing a green border for correct answers and a red border for incorrect ones",
        ],
        answers: [0, 1],
        feedback: [
          "Yes: text works for everyone; colour alone does not.",
          "Yes: a live region announces changes politely without moving focus.",
          "No: moving focus away disorients users.",
          "No: colour alone is not perceivable by everyone and is not announced.",
        ],
        explain: "Use a live region for status messages and never rely on colour alone.",
      },
      {
        type: "scenario",
        scenario: "On Wednesday an author rewrote a confusing distractor in an item that 120 learners had already answered. Another 90 learners answered it by Friday. The item analysis now shows a single p value for all 210.",
        prompt: "What should the analyst do before judging the item?",
        options: [
          "Split the responses by the item version each learner saw, then compare them",
          "Keep the single p value, because more responses make it more reliable",
          "Drop the item from the bank, because an edited item can't be analysed",
          "Use each attempt's stored seed to work out which wording the learner saw",
        ],
        answer: 0,
        feedback: [
          "Correct: the two wordings are different items as far as the data goes, so mixing them hides whether the rewrite helped.",
          "A larger sample helps only when everyone answered the same item. Here two wordings are mixed together.",
          "Editing is a normal part of improving items. The analysis only needs to know which version each learner answered.",
          "The seed recreates the draw and the order of options. It says nothing about how the item was worded at the time.",
        ],
        explain: "Give each item a version number and store it with the attempt, so that responses to different wordings are analysed separately.",
      },
      {
        type: "order",
        prompt: "Put the steps for calculating an item's discrimination index in order.",
        items: [
          "Calculate each learner's total score",
          "Sort learners by total score, highest first",
          "Take equal-sized upper and lower groups",
          "Find the proportion correct on the item in each group",
          "Subtract the lower group's proportion from the upper group's",
        ],
        explain: "D compares how the highest and lowest scorers did on the item, so totals and groups come first.",
      },
      {
        type: "single",
        prompt: "Which situation falls under WCAG 2.2.1's essential exception for time limits?",
        options: [
          "A chemistry quiz where the author wants to discourage looking things up",
          "A typing-speed test, where speed is the skill being measured",
          "A weekly practice quiz with a 10-minute limit to keep sessions short",
          "Any quiz that counts towards a final grade, where fairness matters most",
        ],
        answer: 1,
        feedback: [
          "Discouraging look-ups is not essential timing; use open-book design instead.",
          "Correct: speed is the skill being measured, so the limit is essential.",
          "Convenience does not make a time limit essential.",
          "Counting towards a grade does not make speed part of what is measured.",
        ],
        explain: "The essential exception applies only when extending the limit would invalidate the activity, such as a speed test.",
      },
      {
        type: "short",
        prompt: "A department wants to add webcam recording to all its online module tests to prevent cheating. Propose a more proportionate approach and explain why it is preferable.",
        modelAnswer: "Use design rather than surveillance: draw items from pools of equivalent questions, shuffle options with a stored seed, rewrite recall questions as open-book scenario questions so notes do not give the answer, and release answers only after the test closes. Keep practice quizzes low stakes. For genuinely high-stakes concerns, follow up with a short conversation about the learner's answers. This protects integrity without collecting sensitive video, disadvantaging disabled learners or those with poor connections or shared rooms, or falsely flagging innocent behaviour.",
        keyPoints: [
          "Pools and seeded shuffling reduce the value of sharing answers",
          "Open-book, application-focused questions make looking things up less useful",
          "Low stakes for practice and delayed release of answers",
          "Webcam recording is invasive, collects sensitive data and can disadvantage some learners",
        ],
      },
    ],
  },
};
