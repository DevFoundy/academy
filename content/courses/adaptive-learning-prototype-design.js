export default {
  id: "adaptive-learning-prototype-design",
  code: "DFA-0788",
  track: "Educational Technology",
  version: 1,
  status: "published",
  title: "Adaptive Learning Prototype Design",
  subtitle: "Model learners, choose next items and test adaptive policies honestly",
  summary: "Design and prototype an adaptive practice engine: domain models, Bayesian Knowledge Tracing, Elo and IRT, scheduling, offline simulation with synthetic learners, and responsible-AI safeguards.",
  description: `Adaptive learning systems decide what a learner should see next: which skill to practise, which item, when to review and when to stop. Behind every "personalised" product sits a small set of ideas that you can implement, test and question yourself. This course teaches those ideas at the level of working code and correct mathematics, not marketing.

You will build each part of an adaptive practice engine in JavaScript. You model a skill domain as knowledge components, a prerequisite graph and a Q-matrix. You estimate what a learner knows with mastery rules, Bayesian Knowledge Tracing and Elo-style ratings, and choose items with item response theory. You schedule review with Leitner boxes and an SM-2-style algorithm. Every exercise runs in your browser against deterministic tests, and every simulation uses a seeded random number generator, so results are reproducible.

Adaptive systems make decisions about people, so the course treats evaluation and responsibility as engineering work, not an afterthought. You compare policies offline on synthetic learners and learn what simulation can and cannot tell you. You check models for fairness across groups, design explanations and teacher overrides, minimise the data you keep, and put guardrails around LLM-generated hints. All learner data in this course is synthetic. The capstone asks you to design, build and honestly evaluate a small adaptive practice engine of your own.`,
  school: "education",
  level: "advanced",
  audience: "Developers, learning engineers and EdTech product teams who can write JavaScript and want to design, build and evaluate adaptive practice features responsibly.",
  updated: "2026-12",
  tags: [
    "adaptive learning",
    "learner modelling",
    "bayesian knowledge tracing",
    "elo rating",
    "item response theory",
    "spaced repetition",
    "q-matrix",
    "prerequisite graph",
    "simulation",
    "multi-armed bandit",
    "fairness",
    "responsible ai",
    "edtech",
  ],
  skills: [
    "Model a skill domain with knowledge components, a prerequisite graph and a Q-matrix",
    "Implement and test Bayesian Knowledge Tracing with plausible parameters",
    "Implement Elo-style ratings and 1PL/2PL item response functions",
    "Select items and schedule review with information, mastery and spacing rules",
    "Compare adaptive policies offline with seeded synthetic learners and proper metrics",
    "Audit an adaptive system for fairness, transparency, teacher control and data minimisation",
    "Design a decision service with auditable logs and explanations",
  ],
  objectives: [
    "Design a domain model for a small skill area, including a validated Q-matrix and an acyclic prerequisite graph",
    "Implement Bayesian Knowledge Tracing updates and evaluate whether fitted parameters are plausible",
    "Implement Elo and item response functions and use item information to select practice items",
    "Calculate spaced-repetition schedules with Leitner boxes and an SM-2-style update",
    "Evaluate learner models with log loss and compare policies on seeded synthetic learners, stating the limits of simulation",
    "Audit an adaptive prototype for subgroup fairness, feedback loops, explainability, teacher override and data minimisation",
    "Design a decision-service architecture that logs every decision for audit and supports teacher dashboards",
  ],
  prerequisites: {
    courses: ["interactive-quiz-authoring", "learning-event-data-models"],
    knowledge: [
      "Confident JavaScript: functions, objects, arrays and array methods",
      "Comfortable with basic probability: conditional probability, independence and expected value",
      "Comfortable with exponentials and natural logarithms (e^x and ln x), used from Module 5 onwards",
    ],
  },
  resources: [
    {
      title: "Corbett & Anderson (1995), Knowledge tracing: Modeling the acquisition of procedural knowledge",
      url: "https://doi.org/10.1007/BF01099821",
      note: "The original Bayesian Knowledge Tracing paper (User Modeling and User-Adapted Interaction 4(4), 253–278)",
    },
    {
      title: "Pelánek (2016), Applications of the Elo rating system in adaptive educational systems",
      url: "https://doi.org/10.1016/j.compedu.2016.03.017",
      note: "Survey of Elo variants for estimating learner skill and item difficulty (Computers & Education 98)",
    },
    {
      title: "Item response theory (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/Item_response_theory",
      note: "Overview of 1PL, 2PL and 3PL models and item information",
    },
    {
      title: "Wozniak, SuperMemo 2 algorithm description",
      url: "https://super-memory.com/english/ol/sm2.htm",
      note: "Primary description of the SM-2 spaced repetition algorithm",
    },
    {
      title: "pyBKT (GitHub)",
      url: "https://github.com/CAHLR/pyBKT",
      note: "Open-source Python library for fitting and evaluating BKT models",
    },
    {
      title: "Clement et al. (2015), Multi-Armed Bandits for Intelligent Tutoring Systems",
      url: "https://arxiv.org/abs/1310.3174",
      note: "Bandit-based activity selection in a tutoring system (Journal of Educational Data Mining 7(2))",
    },
    {
      title: "NIST AI Risk Management Framework",
      url: "https://www.nist.gov/itl/ai-risk-management-framework",
      note: "A structured approach to mapping, measuring and managing AI risks",
    },
    {
      title: "ICO: Principle (c) Data minimisation",
      url: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/data-minimisation/",
      note: "UK regulator guidance on keeping only the data you need",
    },
  ],
  glossary: [
    {
      term: "Adaptive learning system",
      definition: "Software that changes what a learner experiences, such as the next item, hint or review time, using data collected about that learner and an explicit model or rule.",
    },
    {
      term: "Macro adaptivity",
      definition: "Adaptation across tasks and sessions: choosing the next skill or task, placement and review scheduling. Often called the outer loop.",
    },
    {
      term: "Micro adaptivity",
      definition: "Adaptation within a task: step-level feedback, hints and scaffolding. Often called the inner loop.",
    },
    {
      term: "Knowledge component (KC)",
      definition: "A unit of knowledge or skill that a learner can acquire and that items require, such as \"add fractions with unlike denominators\".",
    },
    {
      term: "Prerequisite graph",
      definition: "A directed acyclic graph whose edges say that one knowledge component should be learned before another.",
    },
    {
      term: "Q-matrix",
      definition: "A table with one row per item and one column per knowledge component, with 1 where the item requires that component.",
    },
    {
      term: "Learner model",
      definition: "The part of an adaptive system that estimates a learner's current state, such as mastery probabilities or ability, from evidence.",
    },
    {
      term: "Bayesian Knowledge Tracing (BKT)",
      definition: "A two-state hidden Markov model of skill learning with parameters for initial knowledge, learning, guessing and slipping.",
    },
    {
      term: "Guess and slip",
      definition: "In BKT, the probability of answering correctly without knowing the skill (guess) and of answering incorrectly despite knowing it (slip).",
    },
    {
      term: "Model degeneracy",
      definition: "A fitted model whose parameters contradict their meaning, for example a BKT guess or slip probability above 0.5.",
    },
    {
      term: "Elo rating",
      definition: "An online rating method that updates a learner's skill and an item's difficulty after each answer, in proportion to how surprising the result was.",
    },
    {
      term: "Item response theory (IRT)",
      definition: "A family of models giving the probability of a correct answer as a function of learner ability and item parameters such as difficulty and discrimination.",
    },
    {
      term: "Item information",
      definition: "How much an item's response reduces uncertainty about ability at a given ability level. For the 2PL model it is a squared times P times (1 − P).",
    },
    {
      term: "Spaced repetition",
      definition: "Scheduling reviews at increasing intervals so that practice is distributed over time.",
    },
    {
      term: "Interleaving",
      definition: "Mixing practice items from different skills or problem types instead of practising one type in a block.",
    },
    {
      term: "Policy",
      definition: "A rule that maps the current learner and domain state to an action, such as the next item to present.",
    },
    {
      term: "Multi-armed bandit",
      definition: "A decision problem in which you repeatedly choose among options with unknown payoffs, balancing exploration and exploitation.",
    },
    {
      term: "Cold start",
      definition: "The problem of making sensible decisions for a new learner, item or skill before there is data about it.",
    },
    {
      term: "Log loss",
      definition: "The average negative log probability a model assigned to the outcomes that actually happened. Lower is better.",
    },
    {
      term: "Seeded PRNG",
      definition: "A pseudo-random number generator started from a fixed seed, so a simulation produces the same sequence every time it runs.",
    },
    {
      term: "Open learner model",
      definition: "A learner model whose contents are shown to learners or teachers, and which they may be able to question or correct.",
    },
    {
      term: "Decision log",
      definition: "An append-only record of each automated decision, its inputs, the model version and the reason, kept for audit and debugging.",
    },
  ],
  modules: [
    {
      id: "adaptivity-foundations",
      title: "What adaptive learning is, and what it is not",
      summary: "Define adaptivity precisely, separate macro from micro adaptation, name the four components of an adaptive system and learn to tell evidence from hype.",
      lessons: [
        {
          id: "what-adaptive-means",
          title: "What \"adaptive\" actually means",
          objectives: [
            "Define an adaptive learning system in terms of evidence, a model and a decision",
            "Distinguish macro (outer-loop) adaptivity from micro (inner-loop) adaptivity",
            "Identify which of content, sequence, pace, difficulty, feedback and hints a system adapts",
          ],
          body: `"Adaptive" is one of the most stretched words in educational technology. A quiz that shows a different video after a wrong answer is sometimes called adaptive. So is a system that estimates mastery of forty skills and schedules reviews for months. To design one, you need a definition precise enough to build and test.

## A working definition

An **adaptive learning system** changes what a learner experiences, using **evidence** collected from that learner while they learn, through an **explicit model or rule** that turns the evidence into a **decision**. All three parts matter:

- **Evidence**: answers, attempts, hint requests, time on a step. Not guesses about the person, such as their age group or a "learning style".
- **Model or rule**: something you can write down and inspect, from "three correct in a row" to a Bayesian estimate of mastery.
- **Decision**: a change in what happens next, such as a different item, a hint, a review date or a decision to stop practising.

A course where learners choose their own path is *personalisable*, but it is not adaptive in this sense, because the system makes no decision. A fixed branch ("if you score under 50%, watch video B") is the simplest possible adaptive rule. It is legitimate, and often a sensible starting point.

## What can adapt

| Dimension | What changes | Example |
|---|---|---|
| Content | Which explanation or representation | A number-line explanation instead of an area model |
| Sequence | The order of skills or items | Practise equivalent fractions before adding fractions |
| Pace | When the learner moves on | Stop practising a skill once it is estimated as mastered |
| Difficulty | How hard the next item is | Pick an item the learner has a moderate chance of solving |
| Feedback | What is said about an answer, and when | Name the likely misconception, not just "incorrect" |
| Hints | Whether, when and how much help is offered | Give a strategic hint first and a worked step only later |

## Macro and micro adaptivity

It helps to separate two time scales. **Macro adaptivity** works across tasks and sessions: which skill to practise next, where a new learner starts, when to review. **Micro adaptivity** works inside a single task: reacting to each step of a solution with feedback or hints. VanLehn (2006), in *The behavior of tutoring systems* (International Journal of Artificial Intelligence in Education), described these as the **outer loop**, which iterates over tasks, and the **inner loop**, which iterates over the steps within a task. This course uses both pairs of terms.

:::example Worked example: one practice session
Amara (synthetic learner \`learner-0042\`) is practising fractions.

1. **Outer loop.** The system sees that her estimated mastery of *equivalent fractions* is 0.62 and its prerequisite is mastered, so it selects item \`eq-07\`: "Write 3/4 with denominator 12."
2. **Inner loop.** She types 3/12. The tutor recognises the error "changed the denominator only" and offers a hint: "What did you multiply 4 by? Do the same to 3."
3. **Inner loop.** She answers 9/12. The step is correct.
4. **Outer loop.** The learner model updates her mastery estimate, and the system chooses the next item.
:::

In code, the two loops are separate functions with separate responsibilities:

\`\`\`javascript
// Outer loop: choose the next task from the learner's state.
function chooseNextTask(learnerState, domain) {
  const ready = domain.skills.filter((s) =>
    s.prerequisites.every((p) => learnerState.mastery[p] >= 0.95)
  );
  const notMastered = ready.filter((s) => learnerState.mastery[s.id] < 0.95);
  if (notMastered.length === 0) return null; // nothing left to practise
  return notMastered[0].nextItemId;
}

// Inner loop: respond to one step inside the task.
function respondToStep(step, answer) {
  if (answer === step.correctAnswer) return { feedback: "correct" };
  const known = step.commonErrors.find((e) => e.answer === answer);
  return known ? { feedback: "hint", text: known.hint } : { feedback: "try-again" };
}
\`\`\`

Most of this course is about the outer loop, because that is where learner models, item selection and scheduling live. Inner-loop design, such as hint and feedback authoring, is covered in [Interactive Quiz Authoring](#/course/interactive-quiz-authoring). You will return to hints when you add LLM-generated hints with guardrails in the final module.

## Where you will meet each kind

Flashcard apps that schedule reviews are macro-adaptive: they decide *when* you see a card. Step-based maths tutors are mainly micro-adaptive: they react to each line of working. Placement tests adapt the starting point once. When you evaluate a product, first ask which loop it adapts and on what evidence. Many "adaptive" products adapt only one dimension, and that is fine if it is the right one.

:::warning Common mistake
Treating "adaptive" as a synonym for "uses AI" or "better". Adaptivity is a design choice with costs: you need a model, enough evidence per learner and a way to check that decisions help. A fixed, well-sequenced practice set can beat a poorly modelled adaptive one.
:::`,
          keyTerms: [
            {
              term: "Adaptive learning system",
              definition: "A system that changes the learner's experience using evidence from that learner and an explicit model or rule.",
            },
            {
              term: "Outer loop",
              definition: "VanLehn's term for iterating over tasks: selecting the next task. Macro adaptivity.",
            },
            {
              term: "Inner loop",
              definition: "VanLehn's term for iterating over steps within a task: feedback and hints. Micro adaptivity.",
            },
            {
              term: "Personalisable",
              definition: "Allowing the learner or teacher to choose options, without the system making decisions from evidence.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Outer loop or inner loop?",
            prompt: "Sort each adaptive behaviour into macro adaptivity (outer loop, across tasks) or micro adaptivity (inner loop, within a task).",
            categories: ["Macro (outer loop)", "Micro (inner loop)"],
            items: [
              {
                text: "Choosing which skill a learner practises next",
                category: "Macro (outer loop)",
              },
              {
                text: "Scheduling a flashcard to reappear in six days",
                category: "Macro (outer loop)",
              },
              {
                text: "Starting a new learner at a level chosen by a placement quiz",
                category: "Macro (outer loop)",
              },
              {
                text: "Stopping practice on a skill once mastery is estimated",
                category: "Macro (outer loop)",
              },
              {
                text: "Highlighting the line of working where an algebra error appeared",
                category: "Micro (inner loop)",
              },
              {
                text: "Offering a hint after a second wrong attempt at a step",
                category: "Micro (inner loop)",
              },
              {
                text: "Naming the likely misconception behind a specific wrong answer",
                category: "Micro (inner loop)",
              },
            ],
            explain: "Outer-loop decisions choose tasks, starting points, review times and stopping points. Inner-loop decisions react to the steps and answers inside one task.",
          },
          check: [
            {
              type: "single",
              prompt: "Which feature makes a system adaptive in the sense used in this course?",
              options: [
                "It acts on learner evidence through an explicit rule or model",
                "It uses a large language model to personalise each response",
                "It lets learners choose the order of topics",
                "It records every click the learner makes for later analysis",
              ],
              answer: 0,
              feedback: [
                "Correct: evidence, a model or rule, and a decision are the three defining parts.",
                "Using AI is neither necessary nor sufficient. A simple rule can be adaptive, and an LLM can be used without any model of the learner.",
                "Learner choice is personalisation by the learner. The system makes no decision from evidence.",
                "Recording data without acting on it is not adaptation, and recording every click is rarely proportionate.",
              ],
              explain: "Adaptivity needs evidence about the learner, an explicit model or rule, and a decision that changes the experience.",
            },
            {
              type: "scenario",
              scenario: "A vocabulary app shows the same 20 words to every learner in the same order, but when a learner answers a word wrongly it shows a short example sentence before moving on.",
              prompt: "How would you describe the app's adaptivity?",
              options: [
                "Not adaptive at all, because the word list is fixed",
                "Micro-adaptive feedback only; the order is fixed",
                "Adaptive in pace, because learners move at different speeds",
                "Fully macro-adaptive, because it reacts to errors",
              ],
              answer: 1,
              feedback: [
                "Feedback that depends on the answer is a genuine, if small, adaptation.",
                "Correct: it adapts feedback within an item but never changes which item comes next.",
                "Learners finishing at different speeds is not the system deciding anything about pace.",
                "Reacting to an error inside an item is inner-loop behaviour. The outer loop (word order) never changes.",
              ],
              explain: "The app adapts one dimension, feedback, inside each item. Sequence, pace and difficulty are fixed.",
            },
          ],
          takeaways: [
            "Adaptivity needs evidence from the learner, an explicit model or rule, and a decision that changes the experience.",
            "Macro adaptivity (outer loop) chooses tasks, starting points and review times; micro adaptivity (inner loop) reacts to steps within a task.",
            "Content, sequence, pace, difficulty, feedback and hints are the dimensions a system can adapt.",
            "Adaptivity has costs, and a well-designed fixed sequence can outperform a poorly modelled adaptive one.",
          ],
          resources: [
            {
              title: "Intelligent tutoring system (Wikipedia)",
              url: "https://en.wikipedia.org/wiki/Intelligent_tutoring_system",
              note: "Overview of tutoring-system architecture; the outer-loop and inner-loop framing comes from VanLehn (2006), International Journal of Artificial Intelligence in Education",
            },
          ],
        },
        {
          id: "four-component-architecture",
          title: "The four components of an adaptive system",
          objectives: [
            "Describe the responsibilities of the domain, learner, decision and interface components",
            "Trace one learner answer through all four components as data",
            "Explain why keeping the components separate makes a system testable and auditable",
          ],
          body: `Almost every adaptive learning system, from a research tutor to a commercial practice app, can be described with four components. The names vary between papers and products, but the responsibilities are stable. Designing with these boundaries from the start is the single most useful architectural decision you will make.

## The four components

1. **Domain model.** *What* is to be learned. It lists knowledge components (skills), the prerequisite relationships between them, the items that practise them and which skills each item needs. It changes rarely, and it changes when authors change it, not when learners answer.
2. **Learner model.** *What we currently believe about this learner.* For each skill it holds an estimate, such as a mastery probability or an ability score, plus whatever history the estimate needs. It changes after every piece of evidence.
3. **Decision model** (also called the pedagogical or tutor model). *What to do next.* It is a **policy**: a function from the learner model and domain model to an action, such as "present item \`frac-add-03\`", "schedule review on day 14" or "stop: skill mastered".
4. **Interface.** *How the learner and teacher experience it.* It presents items, collects answers as events and explains decisions. It should contain no adaptive logic of its own.

## One answer, traced as data

Follow a single answer from synthetic learner \`learner-0042\` through the system. The interface emits an event:

\`\`\`json
{
  "eventId": "evt-9f31",
  "learnerId": "learner-0042",
  "itemId": "frac-eq-07",
  "correct": true,
  "attempt": 1,
  "hintsUsed": 0,
  "timestamp": "2026-11-03T10:14:22Z"
}
\`\`\`

The learner model looks up which skills \`frac-eq-07\` requires in the domain model, then updates its estimate for those skills:

\`\`\`json
{
  "learnerId": "learner-0042",
  "modelVersion": "bkt-2026-11-a",
  "skills": {
    "frac-equivalent": { "pKnown": 0.89, "attempts": 4 },
    "frac-add-unlike": { "pKnown": 0.18, "attempts": 0 }
  }
}
\`\`\`

The decision model reads that state and returns an action with a reason:

\`\`\`json
{
  "action": "present-item",
  "itemId": "frac-eq-09",
  "skill": "frac-equivalent",
  "reason": "frac-equivalent below mastery threshold 0.95; prerequisites met",
  "policyVersion": "mastery-then-prereq-v3"
}
\`\`\`

Finally the interface shows item \`frac-eq-09\`, and can show the reason to a teacher who asks "why this item?".

:::key Why the boundaries matter
Each component has one reason to change. You can replace a mastery rule with Bayesian Knowledge Tracing without touching the interface. You can test the decision model with hand-written learner states and no user interface at all. You can log every decision with its inputs and versions, so you can audit what happened later.
:::

## Where real systems blur the lines

Teams under time pressure often put adaptive logic in the interface ("if the last two answers were wrong, show the easier screen"). It works until someone asks why a learner saw a particular item, or wants to change the rule. Then the logic is spread across screens, untested and invisible to teachers.

Another blur is a learner model that stores every raw event forever "in case it is useful". The learner model needs only the state its estimates require. Raw events belong in an event store with a retention policy. The event format itself is covered in [Learning Event Data Models](#/course/learning-event-data-models), and retention and minimisation in [Privacy-Aware Learning Analytics](#/course/privacy-aware-learning-analytics).

:::warning Common mistake
Letting the decision model and the learner model become one function. If "update the estimate" and "choose the next item" are tangled, you cannot evaluate the learner model's predictions separately from the policy's choices. Later in this course you will measure them in different ways: log loss for the learner model, and simulated outcomes for the policy.
:::

## Reading a product through the four components

When you read the documentation of an adaptive product or an open-source tutor, map its parts onto these four components. Missing pieces are informative. A product with no visible domain model may be adapting to engagement rather than skills. A product with no explainable decision model will be hard for teachers to trust or override.`,
          keyTerms: [
            {
              term: "Domain model",
              definition: "The skills, prerequisite relations, items and item-to-skill mapping that describe what is to be learned.",
            },
            {
              term: "Learner model",
              definition: "The current estimates of what a particular learner knows, updated from evidence.",
            },
            {
              term: "Decision model",
              definition: "The policy that chooses the next action from the learner and domain models. Also called the pedagogical or tutor model.",
            },
            {
              term: "Policy",
              definition: "A function from state to action, such as which item to present next.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match each responsibility to its component",
            prompt: "Match each piece of data or responsibility to the component that should own it.",
            pairs: [
              ["The list of skills and which skills each item requires", "Domain model"],
              [
                "A mastery probability of 0.89 for learner-0042 on equivalent fractions",
                "Learner model",
              ],
              [
                "The rule \"practise the weakest skill whose prerequisites are mastered\"",
                "Decision model",
              ],
              ["Rendering the item and capturing the learner's answer as an event", "Interface"],
              ["Showing a teacher the reason a particular item was chosen", "Interface"],
              [
                "The prerequisite edge from \"equivalent fractions\" to \"adding fractions\"",
                "Domain model",
              ],
            ],
            explain: "The domain model holds authored structure, the learner model holds per-learner estimates, the decision model holds the policy, and the interface presents, collects and explains without containing adaptive logic.",
          },
          check: [
            {
              type: "single",
              prompt: "A team wants to switch from a \"three correct in a row\" rule to Bayesian Knowledge Tracing. In a well-separated architecture, which component must change?",
              options: ["The domain model", "The interface", "The learner model", "All four components"],
              answer: 2,
              feedback: [
                "Skills, items and prerequisites do not change because the estimation method changes.",
                "The interface only presents items and collects events. It should not know which estimation method is used.",
                "Correct: the way evidence becomes an estimate is the learner model's job. The policy may need a new threshold, but the interface and domain stay the same.",
                "Separation exists precisely so that one change does not ripple through every component.",
              ],
              explain: "Estimation from evidence belongs to the learner model, so replacing the estimation method is a learner-model change.",
            },
          ],
          takeaways: [
            "The domain model says what is to be learned; the learner model says what we believe this learner knows.",
            "The decision model is a policy from state to action; the interface presents, collects events and explains.",
            "Clear boundaries let you test, replace and audit each component separately.",
          ],
        },
        {
          id: "evidence-and-hype",
          title: "Personalisation hype and what the evidence supports",
          objectives: [
            "Explain why \"adaptive learning works\" is not a testable claim",
            "Rewrite an overclaim into a claim that names a comparison, an outcome and a context",
            "Recognise circular evaluation and engagement-as-learning arguments",
          ],
          body: `Adaptive learning is marketed with large promises: every learner gets a perfect path, learning is twice as fast, teachers are freed from routine work. As a designer, you will be asked to make claims about your own prototype. This lesson is about making claims you can defend.

## What the research base looks like

There is a substantial body of research on some ingredients of adaptive systems. Two examples:

- **Practice testing and distributed practice.** Dunlosky, Rawson, Marsh, Nathan and Willingham (2013) reviewed ten learning techniques in *Psychological Science in the Public Interest* and rated practice testing and distributed practice as the two of highest utility. Spaced review schedulers build on these.
- **Step-based tutoring systems.** Intelligent tutoring systems have been studied for decades, including the knowledge tracing work you will implement in Module 4.

That research is about specific techniques and specific systems, in specific settings, compared with specific alternatives. It does not establish that "adaptive learning" as a category works, any more than research on one medicine shows that "pills work".

## Claims the evidence does not support

One popular form of "personalisation" is matching instruction to a learner's supposed **learning style**, such as visual or auditory. Pashler, McDaniel, Rohrer and Bjork (2008), in *Learning styles: Concepts and evidence*, reviewed the literature and found no adequate evidence for this matching idea. Adapting to measured performance on skills is a different thing from adapting to a self-reported style, and you should keep them separate in your designs and your marketing.

## Anatomy of a defensible claim

A defensible claim answers five questions:

1. **Compared with what?** A fixed sequence, the previous version, teacher-chosen practice, or nothing?
2. **Measured how?** On an outcome independent of the system, such as a delayed post-test, not the system's own mastery estimate.
3. **For whom?** Which learners, which subject, which level, and who was excluded or dropped out?
4. **Over what time?** An immediate quiz or retention weeks later?
5. **With what uncertainty?** How many learners, and how variable were the results?

:::example Worked example: rewriting an overclaim
**Overclaim:** "Our adaptive engine helps students master fractions 40% faster."

Problems: "master" is defined by the engine's own estimate, so the engine is grading itself. "Faster" than what is unstated. No population, no uncertainty.

**Defensible rewrite** (illustrative figures): "In an offline simulation with 500 synthetic learners generated from a BKT model, our mastery-based stopping rule used fewer practice items than a fixed 20-item sequence, while the share of learners who were truly in the learned state at stopping stayed above 90%. Simulation results depend on the simulator's assumptions and have not yet been tested with real learners."

The rewrite is less exciting and much more useful. It tells a reader exactly what was shown and what remains open.
:::

## Two traps to recognise

**Circular evaluation.** If the system decides when a learner has "mastered" a skill, then "learners reached mastery faster" may only mean the system became quicker to declare mastery. Always look for an outcome the system did not produce itself.

**Engagement as learning.** Time on platform, streaks and sessions per week are product metrics. They can rise while learning falls, for example if items get easier. Report them, but never as evidence of learning.

:::warning Common mistake
Quoting a headline effect size from a study of a different system, subject or age group as if it applied to your prototype. Effects depend on the comparison condition, the implementation and the population. Describe what the study found and why it is relevant, then test your own system.
:::

## What you can honestly say about a prototype

At the prototype stage you can usually claim that the logic is implemented and tested, that it behaves sensibly on simulated learners, and that you have identified risks. Evidence of learning benefit needs real learners, a comparison and an independent outcome measure, which is what a small, ethical pilot provides. Designing such a pilot is the subject of [Build an Educational Tool Pilot](#/course/build-an-educational-tool-pilot).`,
          keyTerms: [
            {
              term: "Circular evaluation",
              definition: "Judging a system by a measure the system itself produces, such as its own mastery estimate.",
            },
            {
              term: "Comparison condition",
              definition: "The alternative a system is compared with, such as a fixed sequence or the previous version.",
            },
            {
              term: "Independent outcome",
              definition: "A measure of learning not produced by the system under test, such as a separate delayed post-test.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Defensible claim or overclaim?",
            prompt: "Sort each statement about an adaptive prototype.",
            categories: ["Defensible as stated", "Overclaim or unsupported"],
            items: [
              {
                text: "\"On 300 seeded synthetic learners, the adaptive policy used a median of 11 items per skill versus 20 for the fixed sequence.\"",
                category: "Defensible as stated",
              },
              {
                text: "\"The BKT update is unit-tested against hand-calculated values for six answer sequences.\"",
                category: "Defensible as stated",
              },
              {
                text: "\"In a four-week pilot with two classes, delayed post-test scores were similar between groups; the sample is too small to detect modest differences.\"",
                category: "Defensible as stated",
              },
              {
                text: "\"Learners master skills 40% faster with our engine\" (mastery measured by the engine).",
                category: "Overclaim or unsupported",
              },
              {
                text: "\"Our system adapts to each learner's visual or auditory learning style.\"",
                category: "Overclaim or unsupported",
              },
              {
                text: "\"Students spent 30% more time on the platform, proving they learned more.\"",
                category: "Overclaim or unsupported",
              },
              {
                text: "\"Research shows adaptive learning doubles achievement, so ours will too.\"",
                category: "Overclaim or unsupported",
              },
            ],
            explain: "Defensible claims say exactly what was shown, how and with what limits. Overclaims grade the system by its own estimate, rely on unsupported ideas such as learning-style matching, treat engagement as learning, or borrow effects from other systems.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A dashboard reports that learners using the new adaptive policy reached \"mastered\" status on 12% more skills per week than last term. Mastery is decided by the policy's own BKT threshold, which was lowered from 0.95 to 0.90 in the same release.",
              prompt: "What is the most important problem with this evidence?",
              options: [
                "The dashboard should report per day, not per week",
                "BKT should never be used for mastery decisions",
                "12% is too small to matter",
                "The policy judges itself and the bar was lowered",
              ],
              answer: 3,
              feedback: [
                "The time unit does not fix circular measurement.",
                "BKT with a threshold is a standard method. The problem is evaluating it with its own output.",
                "Size is not the main issue. Even a large increase would be uninterpretable here.",
                "Correct: the outcome is the system's own output, and lowering the threshold alone makes \"mastered\" more frequent. An independent outcome is needed.",
              ],
              explain: "When the system defines success and the definition changes, the metric cannot show that learning improved. Use an outcome the system did not produce.",
            },
          ],
          takeaways: [
            "Research supports specific techniques and systems in specific contexts, not \"adaptive learning\" as a category.",
            "A defensible claim names the comparison, an independent outcome, the population, the time scale and the uncertainty.",
            "Watch for circular evaluation and for engagement metrics presented as learning.",
            "Prototype evidence is about correctness and simulated behaviour; learning benefit needs an ethical pilot.",
          ],
          resources: [
            {
              title: "Dunlosky et al. (2013), Improving students' learning with effective learning techniques",
              url: "https://journals.sagepub.com/doi/10.1177/1529100612453266",
              note: "Review rating ten learning techniques, including practice testing and distributed practice",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "multi",
            prompt: "Which of these are dimensions an adaptive system can change? Select all that apply.",
            options: [
              "The difficulty of the next item",
              "The learner's self-reported learning style",
              "Which hint is offered on a step",
              "The learner's prior knowledge of the skill",
              "The order in which skills are practised",
            ],
            answers: [0, 2, 4],
            feedback: [
              "Correct: difficulty is a core adaptive dimension.",
              "A learning style is not something the system changes, and adapting to one is not supported by evidence.",
              "Correct: hints are micro-adaptive support.",
              "Prior knowledge is something the system estimates and adapts to, not something it changes.",
              "Correct: sequence is adaptive when it depends on evidence.",
            ],
            explain: "Content, sequence, pace, difficulty, feedback and hints can all adapt. Prior knowledge and a self-reported style are inputs, not dimensions the system changes, and matching to a style lacks evidential support.",
          },
          {
            type: "single",
            prompt: "In VanLehn's terms, choosing the next task to present is part of which loop?",
            options: ["The outer loop", "The rendering loop", "The feedback loop", "The inner loop"],
            answer: 0,
            feedback: [
              "Correct: the outer loop iterates over tasks.",
              "Rendering is an interface concern, not a tutoring loop.",
              "Not one of VanLehn's two loops, although feedback loops matter later in the course.",
              "The inner loop iterates over steps within a task.",
            ],
            explain: "The outer loop selects tasks; the inner loop handles steps within a task.",
          },
          {
            type: "order",
            prompt: "Put the flow of one answer through a well-separated adaptive system in order.",
            items: [
              "The interface records the answer as an event",
              "The learner model looks up the item's skills in the domain model",
              "The learner model updates its skill estimates",
              "The decision model chooses the next action from the updated state",
              "The interface presents the action and can show its reason",
            ],
            explain: "Evidence flows from the interface into the learner model, which uses the domain model; the decision model acts on the new state; the interface presents the result.",
          },
          {
            type: "scenario",
            scenario: "A developer adds this to a React component: if the last two answers were wrong, render an easier item from a hard-coded list.",
            prompt: "What is the main design problem?",
            options: [
              "React cannot handle conditional rendering",
              "The rule lives in the interface, untested and unversioned",
              "Two wrong answers is too little evidence to switch difficulty",
              "Easier items should never be shown",
            ],
            answer: 1,
            feedback: [
              "Conditional rendering is fine technically; the problem is architectural.",
              "Correct: the rule is hidden from tests, versioning and teachers. It belongs in the decision model, where it can be tested, logged and explained.",
              "The threshold may be debatable, but the bigger problem is where the rule lives.",
              "Adjusting difficulty is legitimate adaptation.",
            ],
            explain: "Decision logic in the interface cannot be tested independently, versioned, logged or overridden. Keep the interface free of adaptive rules.",
          },
          {
            type: "fill",
            prompt: "Evaluating a system using the mastery estimate that the system itself produces is called ____ evaluation.",
            accept: ["circular"],
            explain: "Circular evaluation lets the system grade itself. Use an independent outcome instead.",
          },
          {
            type: "single",
            prompt: "Which statement about learning-style matching is best supported?",
            options: [
              "It is well established and should be the first adaptive feature you build",
              "It works only for visual learners",
              "A major review found no adequate evidence for the matching hypothesis",
              "It is the same thing as adapting to skill mastery",
            ],
            answer: 2,
            feedback: [
              "The evidence does not support this.",
              "There is no supported subgroup version of the claim.",
              "Correct: Pashler and colleagues (2008) found no adequate evidence for the matching hypothesis.",
              "Adapting to measured skill performance is a different and better-supported idea.",
            ],
            explain: "Adapt to evidence about what learners can do, not to self-reported styles.",
          },
          {
            type: "short",
            prompt: "Rewrite this claim so that it is defensible: \"Our adaptive app makes students learn faster.\"",
            modelAnswer: "In a simulation with N synthetic learners (or a pilot with N learners in a named context), our adaptive policy reached a stated criterion with fewer practice items than a fixed sequence, measured by an outcome the system did not produce, with stated uncertainty and limits, such as the simulator's assumptions or the small sample.",
            keyPoints: [
              "Names the comparison condition",
              "Uses an independent outcome rather than the system's own estimate",
              "States the population or simulation setup and its size",
              "Acknowledges uncertainty and limits",
            ],
          },
        ],
      },
    },
    {
      id: "domain-modelling",
      title: "Domain modelling: skills, prerequisites and the Q-matrix",
      summary: "Break a subject into knowledge components, order them with a prerequisite graph and map items to skills with a Q-matrix you can validate in code.",
      lessons: [
        {
          id: "knowledge-components",
          title: "Knowledge components and grain size",
          objectives: [
            "Define a knowledge component and write KC names that describe observable capability",
            "Choose a grain size that matches the decisions the system must make",
            "Check a domain model for under-covered and undefined skills in code",
          ],
          body: `Every adaptive decision is a decision *about something*: "Amara has not yet mastered X, so practise X." The domain model defines what X can be. If the units are wrong, no learner model or policy can repair the decisions built on them.

## Knowledge components

A **knowledge component (KC)** is a unit of knowledge or skill that a learner can acquire and that one or more items require. The term comes from learning-science research on tutoring systems. In practice, you can treat "skill", "KC" and "learning objective at practice level" as near-synonyms, as long as each one names something a learner can *do* and you can *observe*.

Good KC names describe a capability:

- \`frac-equivalent\`: "Rewrite a fraction with a given denominator"
- \`frac-add-unlike\`: "Add two fractions with unlike denominators"

Poor KC names describe a topic or a page: "Fractions chapter 3", "Week 2 content". You cannot be more or less proficient at a page.

## Grain size

**Grain size** is how finely you divide the domain. It is a design choice, and the right answer depends on the decisions your system makes.

| Grain | Example | Works for | Risk |
|---|---|---|---|
| Coarse | "Fractions" | Placement, reporting to parents | Hides specific gaps; one estimate blends many skills |
| Medium | "Add fractions with unlike denominators" | Choosing practice items, mastery decisions | Needs more items per KC |
| Fine | "Find the lowest common multiple of two denominators up to 12" | Inner-loop hints, diagnosing errors | Too few items per KC; slow to estimate |

The rule of thumb: a KC must have **enough items** to estimate it from evidence, and must be **fine enough** that "practise this" is useful advice. If you have only two items for a KC, the learner model will be guessing. If a KC covers half the curriculum, mastering it tells a teacher almost nothing.

:::example Worked example: a small fractions domain
A team building fractions practice for 10 to 11 year olds starts with six KCs:

1. \`frac-meaning\`: interpret a fraction as part of a whole
2. \`frac-equivalent\`: generate equivalent fractions
3. \`frac-simplify\`: simplify a fraction to lowest terms
4. \`frac-compare\`: compare two fractions
5. \`frac-add-like\`: add fractions with like denominators
6. \`frac-add-unlike\`: add fractions with unlike denominators

They tag each authored item with the KCs it needs. Before building anything adaptive, they run a coverage check.
:::

## Checking coverage in code

Domain models drift. Authors add items, rename skills and leave typos. The data below contains two common problems: a skill with too few items, and an item tagged with a skill that is not in the skill list. You will write the check for both in the exercise.

\`\`\`javascript
const skills = ["frac-add-like", "frac-equivalent", "frac-meaning"];
const items = [
  { id: "i1", skills: ["frac-meaning"] },
  { id: "i2", skills: ["frac-equivalent", "frac-meaning"] },
  { id: "i3", skills: ["frac-equivalent"] },
  { id: "i4", skills: ["frac-add-unlike"] },
];
// Expected findings:
// frac-add-like has 0 items (under-covered)
// "frac-add-unlike" is used by i4 but is not a defined skill (likely a missing KC or a typo)
\`\`\`

The second finding matters more than it looks. If \`i4\` is silently ignored, learners will answer it and nothing will be learned from their answers.

## Refining KCs with data

Teams usually begin from an existing curriculum or standards document and refine it by looking at data: if learners' errors on two "different" KCs always move together, perhaps they are one KC; if a "single" KC has items with very different error rates, perhaps it is two. Cognitive task analysis, such as interviewing teachers or watching learners think aloud, is another way to find the real steps.

:::warning Common mistake
Making KCs match the table of contents. Chapters are organised for reading, not for estimating skills. A chapter can contain several KCs, and one KC, such as finding common denominators, can appear in several chapters.
:::

Your KC list is a hypothesis about how the domain works. You will test it later with data, by checking whether a learner model built on it predicts answers well.`,
          keyTerms: [
            {
              term: "Knowledge component (KC)",
              definition: "A unit of knowledge or skill that learners acquire and items require, named as an observable capability.",
            },
            {
              term: "Grain size",
              definition: "How finely a domain is divided into KCs; chosen to suit the decisions the system makes.",
            },
            {
              term: "Coverage",
              definition: "How many items practise each KC; too few items makes a KC impossible to estimate well.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Domain coverage report",
            prompt: `Write \`coverageReport(skills, items, minItems)\`.

- \`skills\` is an array of KC ids. \`items\` is an array of \`{ id, skills: [...] }\`.
- Return \`{ counts, underCovered, unknownSkills }\`:
  - \`counts\`: an object with one key per defined skill, holding how many items require it. If an item lists the same skill twice, count it once.
  - \`underCovered\`: defined skills with fewer than \`minItems\` items, sorted alphabetically.
  - \`unknownSkills\`: skill ids used by items but not defined, without duplicates, sorted alphabetically.`,
            starter: `function coverageReport(skills, items, minItems) {
  const counts = {};
  for (const item of items) {
    for (const s of item.skills) {
      counts[s] = (counts[s] || 0) + 1;
    }
  }
  return { counts, underCovered: [], unknownSkills: [] };
}`,
            solution: `function coverageReport(skills, items, minItems) {
  const counts = {};
  for (const s of skills) counts[s] = 0;
  const unknown = new Set();
  for (const item of items) {
    for (const s of new Set(item.skills)) {
      if (s in counts) counts[s] += 1;
      else unknown.add(s);
    }
  }
  const underCovered = skills.filter((s) => counts[s] < minItems).sort();
  return { counts, underCovered, unknownSkills: [...unknown].sort() };
}`,
            tests: [
              {
                name: "counts each defined skill, including zero",
                check: "(() => { const r = coverageReport(['b','a'], [{id:'x',skills:['a']}], 1); return r.counts.a === 1 && r.counts.b === 0; })()",
              },
              {
                name: "a skill listed twice on one item counts once",
                check: "coverageReport(['a'], [{id:'x',skills:['a','a']}], 1).counts.a === 1",
              },
              {
                name: "underCovered is sorted and uses minItems",
                check: "JSON.stringify(coverageReport(['c','a','b'], [{id:'x',skills:['b']},{id:'y',skills:['b']}], 2).underCovered) === JSON.stringify(['a','c'])",
              },
              {
                name: "unknown skills are reported once and sorted, not counted",
                check: "(() => { const r = coverageReport(['a'], [{id:'x',skills:['z','a']},{id:'y',skills:['m','z']}], 1); return JSON.stringify(r.unknownSkills) === JSON.stringify(['m','z']) && !('z' in r.counts); })()",
              },
            ],
            hints: [
              "Initialise counts to 0 for every defined skill first, so missing skills show up as 0.",
              "Wrap item.skills in a Set to ignore duplicates within one item.",
              "Use another Set for unknown skills, then spread it into an array and sort it.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which KC name is best suited to a practice engine that decides what to practise next?",
              options: [
                "Maths",
                "Fractions: add, subtract, multiply and divide them",
                "Find the LCM of 4 and 6",
                "Add two fractions with unlike denominators",
              ],
              answer: 3,
              feedback: [
                "Far too coarse: an estimate for \"maths\" cannot guide item choice.",
                "This is a topic, not one capability: an estimate for all four operations cannot tell you which one to practise.",
                "Too fine for practice selection: this is a single fact, better handled as a hint or a step.",
                "Correct: it names an observable capability at a grain that has enough items and gives useful practice advice.",
              ],
              explain: "Practice-level KCs should describe a capability, have enough items to estimate and be specific enough to act on.",
            },
          ],
          takeaways: [
            "A knowledge component names an observable capability that items require.",
            "Choose grain size to fit the decisions the system makes: enough items per KC, specific enough to act on.",
            "Check coverage and undefined skill tags in code before building adaptive logic.",
          ],
        },
        {
          id: "prerequisite-graphs",
          title: "Prerequisite graphs and topological ordering",
          objectives: [
            "Represent prerequisite relations as a directed acyclic graph",
            "Implement Kahn's algorithm to produce a deterministic topological order",
            "Detect cycles and explain why they break sequencing",
          ],
          body: `Some skills build on others. Adding fractions with unlike denominators needs equivalent fractions. A system that ignores this will happily serve items a learner cannot yet attempt, and will read their failures as evidence about the wrong skill.

## Prerequisites as a graph

A **prerequisite graph** has one node per KC and a directed edge from A to B when A should be learned before B. Because "before" cannot loop back on itself, the graph must be a **directed acyclic graph (DAG)**. Here is the fractions domain from the previous lesson:

\`\`\`javascript
const skills = [
  "frac-add-like", "frac-add-unlike", "frac-compare",
  "frac-equivalent", "frac-meaning", "frac-simplify",
];
// [before, after]
const edges = [
  ["frac-meaning", "frac-equivalent"],
  ["frac-meaning", "frac-add-like"],
  ["frac-equivalent", "frac-simplify"],
  ["frac-equivalent", "frac-compare"],
  ["frac-equivalent", "frac-add-unlike"],
  ["frac-add-like", "frac-add-unlike"],
];
\`\`\`

Prerequisites can be **hard** (do not offer B until A is mastered) or **soft** (prefer A first, but allow B). Most systems use hard prerequisites for item selection and soft ones for recommendations, because a hard rule that is wrong can lock a learner out of material they could handle.

## Topological order

A **topological order** lists every node so that each edge points forwards: every prerequisite appears before the skill that needs it. It gives you a sensible default sequence and a quick validity check. **Kahn's algorithm** builds one:

1. Count each node's incoming edges (its **in-degree**).
2. Put every node with in-degree 0 into a "ready" list.
3. Repeatedly remove a node from the ready list, append it to the order, and decrease the in-degree of each node it points to. When a node's in-degree reaches 0, it becomes ready.
4. If the order ends up shorter than the number of nodes, some nodes never became ready, so the graph contains a **cycle**.

A graph usually has many valid topological orders. If you pick from the ready list arbitrarily, your sequence can change between runs or after a harmless refactor. Keeping the ready list **sorted** makes the result deterministic, which matters for tests and for explaining sequences to teachers.

:::example Worked example: tracing Kahn's algorithm
In-degrees: \`frac-meaning\` 0, \`frac-equivalent\` 1, \`frac-add-like\` 1, \`frac-simplify\` 1, \`frac-compare\` 1, \`frac-add-unlike\` 2.

1. Ready: [meaning]. Take **meaning**. Equivalent and add-like drop to 0. Ready (sorted): [add-like, equivalent].
2. Take **add-like**. Add-unlike drops to 1.
3. Take **equivalent**. Simplify, compare and add-unlike drop to 0. Ready: [add-unlike, compare, simplify].
4. Take **add-unlike**, then **compare**, then **simplify**.

Order: meaning, add-like, equivalent, add-unlike, compare, simplify. Every edge points forwards.
:::

## Why cycles appear and what to do

Cycles usually come from authoring mistakes: two teams each believed their topic came first, or a "review" link was entered as a prerequisite. A cycle means no learner could ever satisfy the hard prerequisites for those skills, so the engine will never offer them. Detect cycles when the domain model is saved, and reject the change with a clear message naming the skills involved, instead of discovering the problem when a learner gets stuck.

:::warning Common mistake
Adding every "related" link as a prerequisite. Dense graphs make almost every skill wait for almost every other, so learners are held back for no reason. Add an edge only when you can say: "a learner who has not mastered A will usually fail items on B *because of* A."
:::

## From curriculum maps to a checked graph

Curriculum maps and standards documents often contain implied prerequisites, such as "builds on" notes. Turning them into an explicit DAG lets you check them automatically, sequence practice, and explain to a teacher why a learner has not yet been offered a skill: "waiting for equivalent fractions". Prerequisite structure can also be estimated from learner data, but an authored graph reviewed by teachers is the usual starting point for a prototype.`,
          keyTerms: [
            {
              term: "Directed acyclic graph (DAG)",
              definition: "A graph with directed edges and no cycles; the required shape for prerequisite relations.",
            },
            {
              term: "Topological order",
              definition: "An ordering of a DAG's nodes in which every edge points from an earlier node to a later one.",
            },
            {
              term: "In-degree",
              definition: "The number of edges pointing into a node: here, how many prerequisites a skill has.",
            },
            {
              term: "Kahn's algorithm",
              definition: "A topological sort that repeatedly removes nodes with no remaining incoming edges.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Deterministic topological order",
            prompt: `Implement \`topoOrder(skills, edges)\` using Kahn's algorithm.

- \`skills\` is an array of skill ids. \`edges\` is an array of \`[before, after]\` pairs.
- Return an array containing every skill, with each prerequisite before its dependants.
- Whenever several skills are ready, take the alphabetically first one, so the result is deterministic.
- If the graph has a cycle, return \`null\`.`,
            starter: `function topoOrder(skills, edges) {
  // Not yet implemented: returns skills alphabetically, ignoring edges.
  return [...skills].sort();
}`,
            solution: `function topoOrder(skills, edges) {
  const indegree = {};
  const next = {};
  for (const s of skills) {
    indegree[s] = 0;
    next[s] = [];
  }
  for (const [before, after] of edges) {
    next[before].push(after);
    indegree[after] += 1;
  }
  const ready = skills.filter((s) => indegree[s] === 0).sort();
  const order = [];
  while (ready.length > 0) {
    const s = ready.shift();
    order.push(s);
    for (const t of next[s]) {
      indegree[t] -= 1;
      if (indegree[t] === 0) {
        ready.push(t);
        ready.sort();
      }
    }
  }
  return order.length === skills.length ? order : null;
}`,
            tests: [
              {
                name: "orders the fractions domain deterministically",
                check: "JSON.stringify(topoOrder(['frac-add-like','frac-add-unlike','frac-compare','frac-equivalent','frac-meaning','frac-simplify'], [['frac-meaning','frac-equivalent'],['frac-meaning','frac-add-like'],['frac-equivalent','frac-simplify'],['frac-equivalent','frac-compare'],['frac-equivalent','frac-add-unlike'],['frac-add-like','frac-add-unlike']])) === JSON.stringify(['frac-meaning','frac-add-like','frac-equivalent','frac-add-unlike','frac-compare','frac-simplify'])",
              },
              {
                name: "every edge points forwards",
                check: "(() => { const e = [['d','b'],['b','a'],['c','a']]; const o = topoOrder(['a','b','c','d'], e); return o.length === 4 && e.every(([x,y]) => o.indexOf(x) < o.indexOf(y)); })()",
              },
              {
                name: "returns null for a cycle",
                check: "topoOrder(['a','b','c'], [['a','b'],['b','c'],['c','a']]) === null",
              },
              {
                name: "no edges gives alphabetical order",
                check: "JSON.stringify(topoOrder(['c','b','a'], [])) === JSON.stringify(['a','b','c'])",
              },
            ],
            hints: [
              "Build two lookups first: in-degree per skill, and the list of skills each skill points to.",
              "Start the ready list with the in-degree-0 skills, sorted. Use shift() to take the first.",
              "After pushing a newly ready skill, sort the ready list again. At the end, compare the order's length with skills.length to detect a cycle.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Kahn's algorithm finishes with 5 skills in the order, but the domain has 7 skills. What does this tell you?",
              options: [
                "The prerequisite graph contains a cycle",
                "The ready list was not sorted",
                "Two skills have no prerequisites",
                "The graph has two valid topological orders",
              ],
              answer: 0,
              feedback: [
                "Correct: skills in or after a cycle never reach in-degree 0, so they are never added.",
                "Sorting changes which valid order you get, not how many skills appear.",
                "Skills with no prerequisites start in the ready list and are always added.",
                "Multiple valid orders are normal and do not drop skills.",
              ],
              explain: "If some skills never become ready, their in-degree never reached 0, which can only happen when there is a cycle.",
            },
            {
              type: "scenario",
              scenario: "An author adds an edge from \"compare fractions\" to \"equivalent fractions\" because compare items often use equivalence. The graph already has an edge from equivalent to compare.",
              prompt: "What happens, and what should the authoring tool do?",
              options: [
                "Compare will simply be offered first",
                "A cycle forms: reject the edge, naming both skills",
                "Nothing; extra edges are harmless",
                "The engine should randomly choose which edge to keep",
              ],
              answer: 1,
              feedback: [
                "Neither can be first: each would wait for the other.",
                "Correct: with hard prerequisites, neither skill could ever be offered. Catch it at authoring time.",
                "Extra edges can create cycles and lock learners out of skills.",
                "Silently guessing hides an authoring error. Ask the author to resolve it.",
              ],
              explain: "Two edges in opposite directions form a cycle. Validate the DAG when the domain model is saved.",
            },
          ],
          takeaways: [
            "Prerequisites form a directed acyclic graph; an edge means \"learn this first\".",
            "Kahn's algorithm with a sorted ready list gives a deterministic topological order.",
            "A shorter-than-expected order reveals a cycle; reject cycles when the domain is edited.",
            "Add prerequisite edges sparingly: a wrong hard prerequisite locks learners out.",
          ],
          resources: [
            {
              title: "Topological sorting (Wikipedia)",
              url: "https://en.wikipedia.org/wiki/Topological_sorting",
              note: "Kahn's algorithm and depth-first alternatives",
            },
          ],
        },
        {
          id: "q-matrix",
          title: "The Q-matrix: mapping items to skills",
          objectives: [
            "Build a Q-matrix from item skill tags",
            "Explain the credit-assignment problem for items that require several skills",
            "Identify single-skill items that give clean evidence about one KC",
          ],
          body: `The domain model needs one more piece: which skills does each item require? The standard representation is the **Q-matrix**, a table with one row per item and one column per KC. A cell is 1 when the item requires that KC and 0 otherwise. The idea is associated with Kikumi Tatsuoka's rule-space work on diagnosing misconceptions, published in the *Journal of Educational Measurement* in 1983, and it is now used throughout cognitive diagnosis and learner modelling.

## A small Q-matrix

| Item | frac-equivalent | frac-add-unlike |
|---|---|---|
| eq-01 | 1 | 0 |
| add-04 | 1 | 1 |
| add-05 | 0 | 1 |
| eq-02 | 1 | 0 |

Item \`add-04\` ("Calculate 1/4 + 1/6") requires both skills: you must find equivalent fractions with a common denominator, then add. Item \`add-05\` ("To add 1/6 + 3/8, which common denominator would you use? Give the smallest.") was written to isolate the step that is specific to unlike-denominator addition, choosing a common denominator. It asks for no equivalent fractions and no sum, so it does not require \`frac-equivalent\`.

In code, the Q-matrix is easy to build from item tags, and it is worth building explicitly, because it is what the learner model reads:

\`\`\`javascript
function buildQMatrix(items, skills) {
  return {
    itemIds: items.map((i) => i.id),
    skills: [...skills],
    rows: items.map((i) => skills.map((s) => (i.skills.includes(s) ? 1 : 0))),
  };
}
\`\`\`

## Conjunctive and compensatory items

How do several skills combine in one item? Two common assumptions:

- **Conjunctive**: the learner needs *all* required skills to answer correctly. Most procedural maths items are like this: a weak common-denominator step ruins the sum.
- **Compensatory**: strength in one skill can make up for weakness in another. Some reading or open-response items behave this way.

The Q-matrix records *which* skills are involved. The learner model has to decide *how* they combine. A simple prototype often treats every required skill as updated by the response, which is crude but transparent.

## The credit-assignment problem

When a learner gets \`add-04\` wrong, which skill should take the blame? Perhaps equivalence, perhaps the addition, perhaps both. This is the **credit-assignment problem**, and it is the main cost of multi-skill items. If you update both skills fully on every multi-skill error, a learner who is weak in one skill drags down the estimate of the other.

Practical ways to reduce the problem:

1. Include **single-skill items** for each KC, so the model gets clean evidence.
2. Use multi-skill items mainly after their component skills look mastered, as integration practice.
3. Where the interface captures steps, credit each step to its own KC instead of crediting the whole item.

:::example Worked example: finding clean evidence
From the matrix above, the single-skill items for \`frac-equivalent\` are \`eq-01\` and \`eq-02\`. For \`frac-add-unlike\`, only \`add-05\` qualifies. That tells the content team something useful: the add-unlike KC has only one clean item, so its estimate will lean heavily on multi-skill evidence. Writing two more isolating items is a better fix than tuning the model.
:::

## Validating a Q-matrix

Check, automatically:

- every item requires at least one KC (an empty row means its answers teach the model nothing);
- every KC is required by enough items (an empty column means the KC can never be estimated);
- the matrix agrees with the prerequisite graph, so items tagged with a skill are not offered before its prerequisites.

Later, data can test the matrix: if a model using it predicts an item's responses badly, the item may be tagged with the wrong skills.

:::warning Common mistake
Tagging every skill an item *touches* rather than the skills it *requires to answer correctly*. An item set in a recipe context touches "reading", but if every learner can read the recipe, tagging reading only adds noise to the reading estimate.
:::`,
          keyTerms: [
            {
              term: "Q-matrix",
              definition: "An items-by-skills table with 1 where the item requires the skill.",
            },
            {
              term: "Conjunctive item",
              definition: "An item that needs all of its required skills to be answered correctly.",
            },
            {
              term: "Credit-assignment problem",
              definition: "Deciding which of several required skills deserves credit or blame for a response.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Build a Q-matrix and find clean evidence",
            prompt: `Write two functions.

1. \`buildQMatrix(items, skills)\` returns \`{ itemIds, skills, rows }\`, where \`rows[r][c]\` is \`1\` if item \`r\` requires skill \`c\`, else \`0\`. Keep items and skills in the order given.
2. \`singleSkillItems(q, skill)\` takes that object and returns the ids of items whose row has a 1 for \`skill\` and 0 everywhere else, in row order. Return \`[]\` if the skill is not a column.`,
            starter: `function buildQMatrix(items, skills) {
  return { itemIds: items.map((i) => i.id), skills, rows: [] };
}

function singleSkillItems(q, skill) {
  return q.itemIds;
}`,
            solution: `function buildQMatrix(items, skills) {
  return {
    itemIds: items.map((i) => i.id),
    skills: [...skills],
    rows: items.map((i) => skills.map((s) => (i.skills.includes(s) ? 1 : 0))),
  };
}

function singleSkillItems(q, skill) {
  const col = q.skills.indexOf(skill);
  if (col === -1) return [];
  return q.itemIds.filter((id, r) => {
    const row = q.rows[r];
    const total = row.reduce((a, b) => a + b, 0);
    return row[col] === 1 && total === 1;
  });
}`,
            tests: [
              {
                name: "rows follow item and skill order",
                check: "JSON.stringify(buildQMatrix([{id:'eq-01',skills:['frac-equivalent']},{id:'add-04',skills:['frac-add-unlike','frac-equivalent']}], ['frac-equivalent','frac-add-unlike']).rows) === JSON.stringify([[1,0],[1,1]])",
              },
              {
                name: "finds single-skill items for one KC",
                check: "(() => { const q = buildQMatrix([{id:'eq-01',skills:['e']},{id:'add-04',skills:['e','a']},{id:'add-05',skills:['a']},{id:'eq-02',skills:['e']}], ['e','a']); return JSON.stringify(singleSkillItems(q,'e')) === JSON.stringify(['eq-01','eq-02']) && JSON.stringify(singleSkillItems(q,'a')) === JSON.stringify(['add-05']); })()",
              },
              {
                name: "unknown skill gives an empty list",
                check: "singleSkillItems(buildQMatrix([{id:'x',skills:['e']}], ['e']), 'zzz').length === 0",
              },
            ],
            hints: [
              "For each item, map over the skills array and output 1 or 0 with includes().",
              "Find the column with indexOf. A row is single-skill for that KC when its column is 1 and the row sums to 1.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A learner answers a two-skill item wrongly. Why can updating both skills fully be misleading?",
              options: [
                "Wrong answers should never update a learner model",
                "Q-matrices cannot represent two skills on one item",
                "Only one skill may have caused the error",
                "Two-skill items are always compensatory",
              ],
              answer: 2,
              feedback: [
                "Wrong answers are valuable evidence; the question is which skill they are evidence about.",
                "A Q-matrix row can have any number of 1s.",
                "Correct: this is the credit-assignment problem. If only one skill failed, the other skill's estimate is lowered unfairly.",
                "Many multi-skill items are conjunctive: weakness in either skill causes failure.",
              ],
              explain: "With multi-skill items you cannot tell from one wrong answer which skill failed. Single-skill items give cleaner evidence.",
            },
          ],
          takeaways: [
            "A Q-matrix maps items to the KCs they require, one row per item and one column per KC.",
            "Multi-skill items create a credit-assignment problem; single-skill items give clean evidence.",
            "Validate the matrix: no empty rows, enough items per column, consistent with prerequisites.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Your engine has only two items tagged with a KC. What is the most likely consequence?",
            options: [
              "The KC will be mastered faster, which is good",
              "The Q-matrix becomes invalid",
              "Kahn's algorithm will fail",
              "Unreliable KC estimates",
            ],
            answer: 3,
            feedback: [
              "Faster mastery from less evidence usually means a less reliable decision, not better learning.",
              "The matrix is still valid; the column is just thin.",
              "Topological sorting depends on prerequisite edges, not item counts.",
              "Correct: two items give the learner model too little evidence to estimate that KC reliably, and learners may see the same two items repeatedly.",
            ],
            explain: "A KC needs enough items for repeated practice and reliable estimation. Thin coverage is a content problem to fix before modelling.",
          },
          {
            type: "code",
            language: "javascript",
            prompt: "Complete Kahn's algorithm: a skill becomes ready when its remaining in-degree reaches what value?",
            code: `indegree[t] -= 1;
if (indegree[t] === ____) ready.push(t);`,
            accept: ["0"],
            explain: "A skill is ready when all its prerequisites have been placed, which means its remaining in-degree is 0.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "This cycle check is supposed to return null when some skills could not be ordered. Click the faulty line.",
            code: `function finish(order, skills) {
  if (order.length > skills.length) return null;
  return order;
}`,
            answerLine: 2,
            fix: "  if (order.length < skills.length) return null;",
            explain: "With a cycle, some skills never become ready, so the order is shorter than the skill list. The check must look for fewer, not more.",
          },
          {
            type: "multi",
            prompt: "Which checks should run automatically when a domain model is saved? Select all that apply.",
            options: [
              "The prerequisite graph has no cycles",
              "Every KC has at least a minimum number of items",
              "Every KC has exactly one item",
              "Every item requires at least one KC",
              "Every KC is a prerequisite of at least one other KC",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Correct: cycles make skills unreachable under hard prerequisites.",
              "Correct: thin columns cannot be estimated.",
              "One item per KC is far too few for practice or estimation.",
              "Correct: an empty Q-matrix row means the item's answers inform nothing.",
              "Skills that nothing depends on, such as the end goals of a unit, are normal; requiring every KC to be a prerequisite would reject a valid graph.",
            ],
            explain: "Validate structure (no cycles), mapping (no empty rows) and coverage (enough items per KC). Skills with no dependants are normal.",
          },
          {
            type: "scenario",
            scenario: "Learners who are strong at equivalent fractions keep getting low estimates for it. On inspection, most equivalent-fraction evidence comes from two-skill items that also need adding with unlike denominators, which many learners find hard.",
            prompt: "What is the best first fix?",
            options: [
              "Write single-skill equivalent-fraction items",
              "Delete the equivalent-fraction KC and merge it into adding",
              "Hide the estimates from teachers",
              "Lower the mastery threshold for equivalent fractions",
            ],
            answer: 0,
            feedback: [
              "Correct: clean single-skill evidence addresses the credit-assignment problem at its source; the two-skill items can stay as integration practice.",
              "The KC is real; the evidence about it is contaminated, and merging would hide a skill learners need.",
              "Hiding the estimates removes the signal that revealed the problem.",
              "Lowering the threshold hides contaminated evidence instead of fixing it.",
            ],
            explain: "Multi-skill items blame every required skill for an error. Clean, single-skill evidence fixes the estimate.",
          },
          {
            type: "fill",
            prompt: "The items-by-skills table with 1 where an item requires a skill is called a ____.",
            accept: ["Q-matrix", "Q matrix", "qmatrix", "q-matrix"],
            explain: "The Q-matrix maps items to the KCs they require.",
          },
        ],
      },
    },
    {
      id: "heuristic-mastery-rules",
      title: "Learner modelling 1: simple mastery rules",
      summary: "Implement streak and rolling-accuracy mastery rules, then use seeded simulation to measure how often they are fooled.",
      lessons: [
        {
          id: "streaks-and-rolling-accuracy",
          title: "N-in-a-row and rolling accuracy",
          objectives: [
            "Implement an N-correct-in-a-row mastery rule",
            "Implement a rolling-window accuracy rule with a minimum number of attempts",
            "Explain why simple rules are attractive and what they ignore",
          ],
          body: `Before reaching for probabilistic models, many real products decide mastery with a simple rule. These rules deserve respect: they are transparent, easy to explain to teachers and cheap to run. They also fail in predictable ways, and you should know exactly how before you choose one.

## Rule 1: N correct in a row

The learner is declared to have mastered a skill as soon as they answer **N consecutive items** on it correctly. Practice on that skill then stops. With N = 3:

\`\`\`javascript
// Index of the answer at which the first run of n correct answers completes,
// or -1 if there is no such run.
function firstStreakIndex(responses, n) {
  let run = 0;
  for (let i = 0; i < responses.length; i++) {
    run = responses[i] ? run + 1 : 0;
    if (run >= n) return i;
  }
  return -1;
}

firstStreakIndex([true, false, true, true, true, false], 3); // 4
firstStreakIndex([true, true, false, true], 3);              // -1
\`\`\`

Why it is popular: a teacher can check it by eye, learners understand it, and it needs no parameters except N.

## Rule 2: rolling accuracy

The learner is declared to have mastered the skill when their accuracy over the **last W attempts** is at least a threshold, such as 80%, provided they have made at least a **minimum number** of attempts. The minimum stops one lucky answer from counting as 100% accuracy.

\`\`\`javascript
function windowMastered(responses, window, threshold, minAttempts) {
  if (responses.length < minAttempts) return false;
  const recent = responses.slice(-window);
  const accuracy = recent.filter(Boolean).length / recent.length;
  return accuracy >= threshold;
}
\`\`\`

:::example Worked example: the same learner, two rules
Synthetic learner \`learner-0107\` answers eight items: wrong, wrong, right, right, right, right, wrong, right.

- **3 in a row:** the run completes at the fifth answer (index 4), so practice stops after five items.
- **Last 5 at 80%, minimum 5 attempts:** after the fifth answer the window is [wrong, wrong, right, right, right], 60%, not mastered. After the sixth, [wrong, right, right, right, right], 80%, mastered.

The rules disagree about *when* mastery happened, and neither says *how sure* it is.
:::

A smoother variant is an **exponentially weighted moving average**: after each answer, \`score = (1 - alpha) * score + alpha * (correct ? 1 : 0)\`. Recent answers count more, older ones fade gradually instead of falling off the end of a window.

## What these rules ignore

Both rules treat every answer as equally informative. They ignore:

- **Guessing.** On a four-option multiple-choice item, a learner who knows nothing is right about a quarter of the time.
- **Slips.** A learner who knows the skill still makes careless errors, and one slip resets a streak.
- **Item difficulty.** Three easy items in a row are weaker evidence than three hard ones.
- **Learning during practice.** Early errors may no longer describe a learner who has since learned. The window rule handles this crudely; the streak rule handles it by only looking at the latest run.
- **Uncertainty.** The output is yes or no, never "probably".

:::warning Common mistake
Choosing N or the window size by intuition and never checking it. "Three in a row feels right" is a hypothesis with measurable consequences. In the next lesson you will measure how often a pure guesser is declared to have mastered a skill under each rule.
:::

## Start from the rule you are replacing

Many practice platforms, and many teachers' own spreadsheets, use rules like these. If your prototype will replace one, implement the existing rule first and use it as the **baseline** in your evaluation. A more complex model has to beat the rule that people already understand, not an imaginary straw man.`,
          keyTerms: [
            {
              term: "N-in-a-row rule",
              definition: "Declare mastery after N consecutive correct answers on a skill.",
            },
            {
              term: "Rolling accuracy",
              definition: "Accuracy over the most recent W attempts, used with a threshold and a minimum attempt count.",
            },
            {
              term: "Exponentially weighted moving average",
              definition: "A running score where each new answer has weight alpha and older answers fade geometrically.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Two mastery rules",
            prompt: `Implement both rules. Responses are arrays of booleans, oldest first.

1. \`firstStreakIndex(responses, n)\` returns the index of the answer at which the first run of \`n\` consecutive correct answers completes, or \`-1\`.
2. \`windowMastered(responses, window, threshold, minAttempts)\` returns \`false\` if there are fewer than \`minAttempts\` responses; otherwise it returns whether the accuracy of the last \`window\` responses (or all of them, if there are fewer) is at least \`threshold\`.`,
            starter: `function firstStreakIndex(responses, n) {
  let count = 0;
  for (let i = 0; i < responses.length; i++) {
    if (responses[i]) count += 1; // counts all correct answers, not runs
    if (count >= n) return i;
  }
  return -1;
}

function windowMastered(responses, window, threshold, minAttempts) {
  const accuracy = responses.filter(Boolean).length / responses.length;
  return accuracy >= threshold;
}`,
            solution: `function firstStreakIndex(responses, n) {
  let run = 0;
  for (let i = 0; i < responses.length; i++) {
    run = responses[i] ? run + 1 : 0;
    if (run >= n) return i;
  }
  return -1;
}

function windowMastered(responses, window, threshold, minAttempts) {
  if (responses.length < minAttempts) return false;
  const recent = responses.slice(-window);
  const accuracy = recent.filter(Boolean).length / recent.length;
  return accuracy >= threshold;
}`,
            tests: [
              {
                name: "finds the completing index of the first run",
                check: "firstStreakIndex([true,false,true,true,true,false], 3) === 4",
              },
              {
                name: "a broken run does not count",
                check: "firstStreakIndex([true,true,false,true], 3) === -1",
              },
              {
                name: "window uses only recent answers",
                check: "windowMastered([false,false,true,true,true,true,false,true], 5, 0.8, 5) === true",
              },
              {
                name: "minimum attempts is enforced",
                check: "windowMastered([true,true,true], 5, 0.8, 5) === false",
              },
            ],
            hints: [
              "A run resets to 0 on any wrong answer.",
              "Check the minimum attempts first, then use responses.slice(-window) for the most recent answers.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why does a rolling-accuracy rule need a minimum number of attempts?",
              options: [
                "It removes the effect of guessing completely",
                "Otherwise one correct answer means 100% accuracy",
                "It accounts for how hard each item in the window is",
                "It makes the window cover more of the learner's history",
              ],
              answer: 1,
              feedback: [
                "A minimum reduces the effect of luck but cannot remove guessing.",
                "Correct: tiny samples give extreme accuracies, so one correct answer would mean immediate mastery.",
                "Neither rule knows anything about item difficulty.",
                "The window size is a separate setting; a minimum count does not change how far back the window looks.",
              ],
              explain: "Accuracy over very few attempts is extremely noisy, so a minimum sample is needed before any decision.",
            },
          ],
          takeaways: [
            "N-in-a-row and rolling accuracy are transparent, cheap and easy to explain.",
            "They ignore guessing, slips, item difficulty and uncertainty.",
            "If a simple rule is already in use, make it your baseline.",
          ],
        },
        {
          id: "heuristic-failure-modes",
          title: "Measuring failure modes with seeded simulation",
          objectives: [
            "Implement a seeded pseudo-random number generator for reproducible simulation",
            "Estimate how often a pure guesser is falsely declared to have mastered a skill",
            "Compare simulation results with an exact probability calculation",
          ],
          body: `"Three in a row might be fooled by guessing" is a worry. "A pure guesser on four-option items is declared to have mastered a skill about one time in five within 20 items" is a finding you can act on. This lesson turns worries into numbers with simulation, and introduces the seeded random number generator you will use for the rest of the course.

## Why seeded randomness

Simulations need randomness, but tests and reports need **reproducibility**: running the same experiment twice must give the same numbers, or you cannot debug it, review it or compare versions fairly. \`Math.random()\` cannot be seeded in JavaScript. Instead, use a small **pseudo-random number generator (PRNG)** that starts from a seed. Mulberry32 is a widely used 32-bit generator that fits in a few lines:

\`\`\`javascript
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rng = mulberry32(42);
rng(); // 0.6011... the same value every time you start from seed 42
\`\`\`

It returns numbers in [0, 1). It is fine for simulation but **not** for anything security-related, such as tokens or passwords.

## Simulating a pure guesser

A **pure guesser** never learns: every answer is correct with probability *g*. On four-option multiple-choice items, *g* = 0.25. To estimate the **false mastery rate** of the 3-in-a-row rule, simulate many guessers, give each up to 20 items, and count how many complete a run of three.

:::example Worked example: the numbers
With *g* = 0.25, N = 3 and 20 items, a simulation of 1,000 guessers with seed 7 declared 182 of them "mastered" (18.2%). You can check this exactly. The probability that 20 independent trials with success probability 0.25 contain a run of at least 3 successes can be computed with a small dynamic programme over the current run length, and it comes to about 0.200. The simulation is within sampling error of the exact answer.

Changing one setting at a time:

| Items | g | N | Exact probability of false mastery |
|---|---|---|---|
| 20 | 0.25 | 3 | 0.200 |
| 20 | 0.25 | 4 | 0.050 |
| 20 | 0.25 | 5 | 0.012 |
| 20 | 0.50 | 3 | 0.787 |

With true/false items (*g* = 0.5), the 3-in-a-row rule declares most pure guessers mastered within 20 items.
:::

## The other failure: penalising people who know

Raising N protects against guessers but costs learners who already know the skill. Suppose a knowing learner answers correctly with probability 0.9, so they slip 10% of the time. The expected number of attempts to complete a run of N successes with per-attempt probability *p* is (1 − *p*^N) / ((1 − *p*) *p*^N). For N = 3 that is about 3.7 attempts with *p* = 0.9, and about 4.8 with *p* = 0.8. Each extra attempt is time a learner spends on something they already know.

So a single parameter, N, trades **false mastery** (stopping too early for guessers) against **over-practice** (wasting knowing learners' time). There is no value that is right for every item format: N = 3 might be tolerable for free-response items, where guessing is rare, and clearly too low for true/false items.

:::warning Common mistake
Running a simulation once with an unseeded generator and reporting the number. Different runs give different numbers, and nobody can reproduce yours. Always record the seed and the number of simulated learners, and, where you can, check the result against an exact calculation or a second seed.
:::

## Simulate the learners you worry about

Before deploying any mastery rule, simulate the learners you are most worried about: pure guessers, slow learners, learners who slip often, and learners who already know the material. Report the false mastery rate and the expected over-practice for each. These numbers make the choice of N a visible design decision that teachers and reviewers can question, rather than a hidden constant.

These simulated learners are deliberately simple. In Module 8 you will build richer synthetic learners whose knowledge changes during practice, and you will see why even good simulations can mislead.`,
          keyTerms: [
            {
              term: "Seeded PRNG",
              definition: "A pseudo-random generator started from a fixed seed so that results are reproducible.",
            },
            {
              term: "False mastery rate",
              definition: "The share of learners who do not know a skill but are declared to have mastered it.",
            },
            {
              term: "Over-practice",
              definition: "Extra items given to learners who already know a skill, before a rule lets them move on.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "False mastery rate of the streak rule",
            prompt: `\`mulberry32\` and \`firstStreakIndex\` are provided. Implement \`falseMasteryRate(g, n, maxAttempts, learners, seed)\`:

- Create one generator: \`const rng = mulberry32(seed)\`.
- For each learner in turn, generate \`maxAttempts\` responses in order, where each response is correct when \`rng() < g\`.
- Count the learners whose responses contain a run of \`n\` correct answers (\`firstStreakIndex(...) !== -1\`).
- Return that count divided by \`learners\`.

Use the generator exactly in this order so your results match the tests.`,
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

function firstStreakIndex(responses, n) {
  let run = 0;
  for (let i = 0; i < responses.length; i++) {
    run = responses[i] ? run + 1 : 0;
    if (run >= n) return i;
  }
  return -1;
}

function falseMasteryRate(g, n, maxAttempts, learners, seed) {
  // Simulate pure guessers here.
  return 0;
}`,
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

function firstStreakIndex(responses, n) {
  let run = 0;
  for (let i = 0; i < responses.length; i++) {
    run = responses[i] ? run + 1 : 0;
    if (run >= n) return i;
  }
  return -1;
}

function falseMasteryRate(g, n, maxAttempts, learners, seed) {
  const rng = mulberry32(seed);
  let declared = 0;
  for (let l = 0; l < learners; l++) {
    const responses = [];
    for (let i = 0; i < maxAttempts; i++) responses.push(rng() < g);
    if (firstStreakIndex(responses, n) !== -1) declared += 1;
  }
  return declared / learners;
}`,
            tests: [
              {
                name: "matches the reference value for seed 2026",
                check: "Math.abs(falseMasteryRate(0.25, 3, 20, 200, 2026) - 0.185) < 1e-9",
              },
              {
                name: "is reproducible with the same seed",
                check: "falseMasteryRate(0.25, 3, 20, 300, 11) === falseMasteryRate(0.25, 3, 20, 300, 11)",
              },
              {
                name: "a longer streak is fooled less often",
                check: "falseMasteryRate(0.25, 4, 20, 200, 2026) < falseMasteryRate(0.25, 3, 20, 200, 2026)",
              },
              {
                name: "close to the exact probability (about 0.200) with 1,000 learners",
                check: "Math.abs(falseMasteryRate(0.25, 3, 20, 1000, 7) - 0.200) < 0.04",
              },
            ],
            hints: [
              "Call mulberry32(seed) once, outside the learner loop.",
              "Inside the learner loop, build an array of maxAttempts booleans with rng() < g.",
              "Divide the count of declared learners by the number of learners at the end.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why should simulations in a design report use a seeded generator rather than Math.random()?",
              options: [
                "Because seeded generators are cryptographically secure",
                "Because seeded generators produce truly random numbers",
                "So anyone can rerun it and get the same numbers",
                "Because Math.random() is always biased towards 0",
              ],
              answer: 2,
              feedback: [
                "Mulberry32 is not suitable for security; reproducibility is the point.",
                "All PRNGs are deterministic; that is exactly why seeding works.",
                "Correct: reproducibility is what lets others check and compare results.",
                "Math.random() is fine statistically for many uses; it just cannot be seeded.",
              ],
              explain: "A fixed seed makes a simulation deterministic and reproducible, which is essential for testing and review.",
            },
            {
              type: "scenario",
              scenario: "A team uses 3-in-a-row mastery on true/false items. Simulation shows that most pure guessers are declared mastered within 20 items.",
              prompt: "Which change most directly addresses the problem?",
              options: [
                "Reduce the maximum number of items to 5 so lucky runs have less time",
                "Show the mastery badge more prominently",
                "Use a different random seed for the guessers in the simulation",
                "Reduce guessing in the format or require a longer run",
              ],
              answer: 3,
              feedback: [
                "Fewer items lowers the chance of a lucky run but also stops genuine learners from showing mastery.",
                "Presentation does not change the rule's accuracy.",
                "Changing the seed changes the noise, not the underlying false-mastery rate the simulation revealed.",
                "Correct: the false mastery rate depends on the guessing probability and on N.",
              ],
              explain: "With g = 0.5 a short streak is easy to hit by luck. Reduce guessing or require more evidence for that format.",
            },
          ],
          takeaways: [
            "Seed every simulation and record the seed and sample size.",
            "Simulating pure guessers turns \"might be fooled\" into a false mastery rate.",
            "N trades false mastery against over-practice, and the right value depends on item format.",
            "Check simulation results against exact calculations where you can.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Synthetic learner responses are right, wrong, right, right, wrong, right, right, right. With a 3-in-a-row rule, at which answer (counting from 1) is mastery declared?",
            options: ["The 8th", "The 4th", "The 6th", "Never"],
            answer: 0,
            feedback: [
              "Correct: the only run of three correct answers is answers 6, 7 and 8.",
              "Answers 3 and 4 are only two in a row before the wrong 5th answer.",
              "After the 6th answer the run is only one long.",
              "The final three answers form a run of three.",
            ],
            explain: "Count the current run, resetting on each wrong answer: 1,0,1,2,0,1,2,3. The run reaches 3 at answer 8.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "This function should return the length of the current run of correct answers. Click the line with the bug.",
            code: `function currentRun(responses) {
  let run = 0;
  for (const r of responses) {
    run = r ? run + 1 : run;
  }
  return run;
}`,
            answerLine: 4,
            fix: "    run = r ? run + 1 : 0;",
            explain: "A wrong answer must reset the run to 0. As written, the function counts all correct answers.",
          },
          {
            type: "multi",
            prompt: "Which of these do N-in-a-row and rolling-accuracy rules ignore? Select all that apply.",
            options: [
              "Whether a wrong answer was a slip",
              "Whether the latest answer was correct",
              "The number of recent correct answers",
              "Item difficulty",
              "Uncertainty in the decision",
            ],
            answers: [0, 3, 4],
            feedback: [
              "Correct: a slip resets a streak and lowers accuracy just as real ignorance does, so the rules cannot tell them apart.",
              "Both rules react to the latest answer: it extends or resets a streak and enters the accuracy window.",
              "Both rules count them: the streak counts the current run and the window counts the share of the latest W answers.",
              "Correct: easy and hard items count the same.",
              "Correct: both give a yes or no with no measure of confidence.",
            ],
            explain: "The rules use recent answers, including the latest, but treat each answer as equally informative: they cannot tell slips or easy items apart, and they give no confidence.",
          },
          {
            type: "fill",
            prompt: "A pure guesser answers four-option multiple-choice items correctly with probability ____ (as a decimal).",
            accept: ["0.25", ".25"],
            explain: "With four equally likely options and no knowledge, the chance of a correct answer is 1/4.",
          },
          {
            type: "scenario",
            scenario: "You raise N from 3 to 5 for free-response items. A reviewer asks what this costs.",
            prompt: "What is the main cost?",
            options: [
              "Pure guessers are declared mastered more often",
              "Knowing learners need more attempts",
              "The PRNG needs a new seed",
              "The rule becomes much harder to explain",
            ],
            answer: 1,
            feedback: [
              "A longer run makes false mastery less likely, not more.",
              "Correct: slips reset longer runs, so learners who already know the skill over-practise.",
              "Seeds are about simulation reproducibility, not the rule.",
              "N = 5 is just as explainable as N = 3.",
            ],
            explain: "Raising N lowers false mastery but increases over-practice for knowing learners.",
          },
          {
            type: "short",
            prompt: "Explain why a simulation result reported without its seed and sample size is hard to trust.",
            modelAnswer: "Without the seed, nobody can rerun the exact simulation to check or debug it, and different runs give different numbers. Without the sample size, readers cannot judge how much of the result is sampling noise. Reporting both makes the result reproducible and lets others judge its precision.",
            keyPoints: [
              "The seed makes the result reproducible",
              "Sample size determines sampling error",
              "Others need both to check or compare results",
            ],
          },
        ],
      },
    },
    {
      id: "bayesian-knowledge-tracing",
      title: "Learner modelling 2: Bayesian Knowledge Tracing",
      summary: "Model skill learning as a hidden two-state process, implement the BKT posterior and learning updates exactly, and check parameters for plausibility.",
      lessons: [
        {
          id: "bkt-model",
          title: "The BKT model and its four parameters",
          objectives: [
            "Describe BKT as a two-state hidden Markov model for one skill",
            "Interpret P(L0), P(T), P(G) and P(S) in plain language",
            "Calculate the predicted probability of a correct answer from P(L)",
          ],
          body: `Mastery rules count answers. **Bayesian Knowledge Tracing (BKT)** instead keeps a *probability* that the learner knows the skill, and updates it with each answer using Bayes' rule. It was introduced by Albert Corbett and John Anderson in *Knowledge tracing: Modeling the acquisition of procedural knowledge* (User Modeling and User-Adapted Interaction, 1995), and it remains a standard baseline in learner modelling.

## The model

For each skill, BKT assumes the learner is in one of two **hidden** states: *knows the skill* (learned) or *does not know it yet* (unlearned). You never observe the state directly. You only see answers, which are noisy evidence about it. A model with hidden states that produce noisy observations, and that move between states over time, is a **hidden Markov model**.

Four parameters describe one skill:

| Parameter | Meaning | Plain-language question |
|---|---|---|
| P(L0) | Probability the learner already knows the skill before practice | How many learners arrive already knowing this? |
| P(T) | Probability of moving from unlearned to learned at each practice opportunity | How quickly does practice teach this? |
| P(G) | Probability of a correct answer while unlearned | How easy is it to get right by guessing or partial knowledge? |
| P(S) | Probability of a wrong answer while learned | How often do people who know it still slip? |

Standard BKT makes some strong assumptions, and you should state them whenever you use it:

- **Two states only.** There is no "half-learned" state.
- **No forgetting.** Once learned, the skill stays learned. Some variants add a forgetting parameter.
- **One skill at a time.** Each skill has its own model, and each item is credited to one skill (or treated crudely when it has several, as you saw with the Q-matrix).
- **Same parameters for every learner.** In the basic model, all learners share P(T), P(G) and P(S). Individualised variants exist.

## Predicting the next answer

Let P(L) be the current probability that the learner knows the skill. Then the probability of a correct answer on the next item is:

\`\`\`text
P(correct) = P(L) * (1 - P(S)) + (1 - P(L)) * P(G)
\`\`\`

Read it as two routes to a correct answer: know the skill and not slip, or not know it and guess.

:::example Worked example: a first prediction
For the skill \`frac-equivalent\`, suppose P(L0) = 0.3, P(T) = 0.1, P(G) = 0.2 and P(S) = 0.1. Before any practice, P(L) = P(L0) = 0.3.

P(correct) = 0.3 × 0.9 + 0.7 × 0.2 = 0.27 + 0.14 = **0.41**.

So the model expects a typical new learner to answer the first item correctly 41% of the time. If, across many learners, first-attempt accuracy on this skill is actually 75%, the parameters are wrong for this population: probably P(L0) or P(G) is too low.
:::

\`\`\`javascript
const params = { pL0: 0.3, pT: 0.1, pG: 0.2, pS: 0.1 };

function predictCorrect(pL, p) {
  return pL * (1 - p.pS) + (1 - pL) * p.pG;
}

predictCorrect(params.pL0, params); // 0.41 (to floating-point precision)
\`\`\`

## Where the parameters come from

In practice, parameters are **fitted** to historical response data, typically with expectation maximisation or a grid search that maximises the likelihood of the observed answers. Libraries such as pyBKT do this for you. For a prototype with no data, teams start from reasonable values (often P(G) near 1/number-of-options for multiple choice, and a small P(S)), and treat them as provisional until real data arrives.

:::warning Common mistake
Reading P(L) as "the learner's score" or "percentage of the skill learned". It is the model's *belief* that the learner is in the learned state, under all the assumptions above. A P(L) of 0.6 does not mean the learner knows 60% of the skill.
:::

## Real-world application

BKT's appeal for a prototype is that every number has a meaning you can explain to a teacher: "the model is 92% confident Amara has learned equivalent fractions; it allows for a 20% chance of a lucky guess". That explainability is a genuine advantage over black-box models, as long as you also explain the assumptions.`,
          keyTerms: [
            {
              term: "Hidden Markov model",
              definition: "A model in which an unobserved state changes over time and produces noisy observations.",
            },
            {
              term: "P(L0), P(T)",
              definition: "In BKT, the prior probability of already knowing the skill, and the probability of learning it at each opportunity.",
            },
            {
              term: "P(G), P(S)",
              definition: "In BKT, the probability of a correct answer without the skill (guess), and of a wrong answer with it (slip).",
            },
          ],
          exercise: {
            type: "predict",
            title: "Predict the first-answer probability",
            language: "javascript",
            code: `const p = { pL0: 0.2, pT: 0.15, pG: 0.25, pS: 0.05 };
const pCorrect = p.pL0 * (1 - p.pS) + (1 - p.pL0) * p.pG;
console.log(pCorrect.toFixed(2));`,
            prompt: "What does this code print?",
            accept: ["0.39"],
            explain: "0.2 × 0.95 = 0.19 (know and do not slip) plus 0.8 × 0.25 = 0.20 (do not know but guess), so 0.39.",
          },
          check: [
            {
              type: "single",
              prompt: "A skill's items are four-option multiple choice. Which parameter should you expect to be close to 0.25 if learners who do not know the skill guess at random?",
              options: ["P(S)", "P(T)", "P(G)", "P(L0)"],
              answer: 2,
              feedback: [
                "Slip is the chance of a wrong answer while learned.",
                "P(T) is about learning between opportunities, not guessing.",
                "Correct: the guess parameter is the chance of a correct answer while unlearned.",
                "P(L0) is about prior knowledge, not item format.",
              ],
              explain: "P(G) captures correct answers from learners who do not know the skill, so random guessing on four options suggests about 0.25.",
            },
            {
              type: "multi",
              prompt: "Which assumptions does standard BKT make? Select all that apply.",
              options: [
                "Two knowledge states per skill",
                "Answers on one skill update the other skills",
                "Item difficulty varies within a skill",
                "No forgetting once learned",
              ],
              answers: [0, 3],
              feedback: [
                "Correct: learned or unlearned.",
                "Standard BKT tracks each skill separately: an answer updates only the skill its item is tagged with.",
                "Standard BKT treats all items of a skill alike; difficulty-aware variants exist.",
                "Correct: the basic model has no forgetting.",
              ],
              explain: "Basic BKT has two states, no forgetting and items within a skill treated alike, and it models each skill separately with parameters shared across learners.",
            },
          ],
          takeaways: [
            "BKT tracks the probability that a learner knows a skill, using a two-state hidden Markov model.",
            "P(L0), P(T), P(G) and P(S) each have a plain-language meaning you can explain.",
            "P(correct) = P(L)(1 − P(S)) + (1 − P(L))P(G).",
            "State the assumptions: two states, no forgetting, one skill at a time, shared parameters.",
          ],
          resources: [
            {
              title: "Bayesian knowledge tracing (Wikipedia)",
              url: "https://en.wikipedia.org/wiki/Bayesian_knowledge_tracing",
              note: "Overview of the model and its equations",
            },
          ],
        },
        {
          id: "bkt-update",
          title: "Updating BKT after each answer",
          objectives: [
            "Apply Bayes' rule to update P(L) after a correct or an incorrect answer",
            "Apply the learning transition after the evidence update",
            "Implement and test BKT updates against hand-calculated values",
          ],
          body: `After each answer, BKT updates its belief in two steps. First it asks: *given this answer, how likely is it that the learner knew the skill when they answered?* That is a Bayesian posterior. Then it asks: *given that this was a practice opportunity, how likely is it that they know the skill now?* That is the learning transition.

## Step 1: the evidence update

By Bayes' rule, the probability the learner knew the skill given a **correct** answer is the probability of "knew it and did not slip" divided by the total probability of a correct answer:

\`\`\`text
P(L | correct)   = P(L) * (1 - S) / ( P(L) * (1 - S) + (1 - P(L)) * G )
\`\`\`

For an **incorrect** answer, the routes are "knew it and slipped" and "did not know it and did not guess":

\`\`\`text
P(L | incorrect) = P(L) * S / ( P(L) * S + (1 - P(L)) * (1 - G) )
\`\`\`

Each denominator is just the probability of the observed answer, so it is P(correct) or 1 − P(correct) from the previous lesson.

## Step 2: the learning transition

The learner may learn from this opportunity. If they did not know the skill, they move to the learned state with probability T. If they knew it, they stay there (no forgetting):

\`\`\`text
P(L next) = P(L | answer) + (1 - P(L | answer)) * T
\`\`\`

The result is the prior for the next answer.

:::example Worked example: one correct and one incorrect answer
Use P(L) = 0.3, T = 0.1, G = 0.2, S = 0.1.

**After a correct answer:**
- Numerator: 0.3 × 0.9 = 0.27. Denominator: 0.27 + 0.7 × 0.2 = 0.41.
- P(L | correct) = 0.27 / 0.41 = 0.6585.
- Transition: 0.6585 + 0.3415 × 0.1 = **0.6927**.

**After an incorrect answer (starting again from 0.3):**
- Numerator: 0.3 × 0.1 = 0.03. Denominator: 0.03 + 0.7 × 0.8 = 0.59.
- P(L | incorrect) = 0.03 / 0.59 = 0.0508.
- Transition: 0.0508 + 0.9492 × 0.1 = **0.1458**.

A single correct answer more than doubles the belief, because a correct answer is 0.9 / 0.2 = 4.5 times more likely from someone who knows the skill. A single wrong answer cuts it sharply, but the transition keeps it above zero, because the learner may have learned from the attempt.
:::

## In code

\`\`\`javascript
function bktUpdate(pL, correct, p) {
  const posterior = correct
    ? (pL * (1 - p.pS)) / (pL * (1 - p.pS) + (1 - pL) * p.pG)
    : (pL * p.pS) / (pL * p.pS + (1 - pL) * (1 - p.pG));
  return posterior + (1 - posterior) * p.pT;
}
\`\`\`

Tracing the answer sequence correct, correct, wrong, correct, correct, correct from P(L0) = 0.3 gives (to four decimal places) 0.6927, 0.9192, 0.6285, 0.8955, 0.9773, 0.9954. Notice how the wrong third answer pulls the estimate down from 0.92 to 0.63, but not back to the start: the model reads it as a likely slip by someone who had probably learned.

## Testing a probabilistic model

Probabilistic code needs **exact-value tests on small cases** you have calculated by hand, like the worked example, compared with a tolerance such as 1e-4 because of floating-point rounding. Add **property tests** too: the result is always between 0 and 1; a correct answer never lowers P(L) when 1 − S > G; and with T = 0 and an uninformative item (G = 1 − S), P(L) does not change.

:::warning Common mistake
Applying the transition *before* the evidence update, or skipping it. The order matters: the answer is evidence about the state *at the time of answering*, and learning happens *after* the opportunity. Swapping the steps produces different numbers that still look plausible, so only exact-value tests will catch it.
:::

## Real-world application

In a running system, \`bktUpdate\` is the heart of the learner model service. It is called once per event, with the parameters for the item's skill, and the new P(L) is stored with the parameter version that produced it, so that later audits can recompute the estimate exactly.`,
          keyTerms: [
            {
              term: "Posterior",
              definition: "The updated probability of a hypothesis after taking evidence into account, here P(L | answer).",
            },
            {
              term: "Learning transition",
              definition: "The BKT step P(L next) = P(L | answer) + (1 − P(L | answer)) × T.",
            },
            {
              term: "Property test",
              definition: "A test that checks a general property, such as staying within [0, 1], rather than one exact value.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Implement BKT updates",
            prompt: `Implement:

1. \`bktUpdate(pL, correct, p)\`: apply the evidence update for a correct or incorrect answer, then the learning transition. \`p\` has \`pT\`, \`pG\` and \`pS\`.
2. \`bktTrace(responses, p)\`: start from \`p.pL0\` and return an array of P(L) values after each response (each value is after the transition).`,
            starter: `function bktUpdate(pL, correct, p) {
  // Bug: ignores guess and slip, and forgets the transition.
  return correct ? Math.min(1, pL + 0.2) : Math.max(0, pL - 0.2);
}

function bktTrace(responses, p) {
  return responses.map((r) => bktUpdate(p.pL0, r, p));
}`,
            solution: `function bktUpdate(pL, correct, p) {
  const posterior = correct
    ? (pL * (1 - p.pS)) / (pL * (1 - p.pS) + (1 - pL) * p.pG)
    : (pL * p.pS) / (pL * p.pS + (1 - pL) * (1 - p.pG));
  return posterior + (1 - posterior) * p.pT;
}

function bktTrace(responses, p) {
  const trace = [];
  let pL = p.pL0;
  for (const r of responses) {
    pL = bktUpdate(pL, r, p);
    trace.push(pL);
  }
  return trace;
}`,
            tests: [
              {
                name: "correct answer from 0.3 gives about 0.6927",
                check: "Math.abs(bktUpdate(0.3, true, {pT:0.1,pG:0.2,pS:0.1}) - 0.6927) < 1e-4",
              },
              {
                name: "incorrect answer from 0.3 gives about 0.1458",
                check: "Math.abs(bktUpdate(0.3, false, {pT:0.1,pG:0.2,pS:0.1}) - 0.1458) < 1e-4",
              },
              {
                name: "trace matches hand-checked values",
                check: "(() => { const t = bktTrace([true,true,false,true,true,true], {pL0:0.3,pT:0.1,pG:0.2,pS:0.1}); const e = [0.6927,0.9192,0.6285,0.8955,0.9773,0.9954]; return t.length === 6 && t.every((v,i) => Math.abs(v - e[i]) < 1e-4); })()",
              },
              {
                name: "stays within [0, 1] for extreme inputs",
                check: "[0,0.5,1].every(L => [true,false].every(c => { const v = bktUpdate(L, c, {pT:0.05,pG:0.3,pS:0.2}); return v >= 0 && v <= 1; }))",
              },
            ],
            hints: [
              "Compute the posterior first with the formula for the observed answer, then apply posterior + (1 - posterior) * pT.",
              "In bktTrace, keep a running pL that starts at p.pL0 and is replaced by each update.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "With G = 0.2 and S = 0.1, how many times more likely is a correct answer from a learner who knows the skill than from one who does not?",
              options: ["2 times", "9 times", "0.9 times", "4.5 times"],
              answer: 3,
              feedback: [
                "That would need 1 − S = 2G, for example G = 0.45.",
                "That would need G = 0.1.",
                "0.9 is P(correct | learned), not the ratio.",
                "Correct: (1 − S) / G = 0.9 / 0.2 = 4.5.",
              ],
              explain: "The likelihood ratio for a correct answer is (1 − S) / G. The larger it is, the more a correct answer raises P(L).",
            },
          ],
          takeaways: [
            "BKT first computes P(L | answer) with Bayes' rule, then applies the learning transition.",
            "A correct answer multiplies the odds of knowing, P(L) / (1 − P(L)), by (1 − S) / G; an incorrect one multiplies them by S / (1 − G).",
            "Test probabilistic code with hand-calculated exact values and with properties, using a tolerance.",
          ],
        },
        {
          id: "bkt-mastery-and-plausibility",
          title: "Mastery thresholds, identifiability and plausible parameters",
          objectives: [
            "Use a mastery threshold on P(L) and compute attempts to mastery",
            "Explain why very different parameter sets can fit aggregate data equally well",
            "Detect degenerate or implausible BKT parameters in code",
          ],
          body: `A mastery decision with BKT is simple: stop practising a skill when P(L) reaches a **mastery threshold**. A threshold of 0.95 is widely used in the knowledge tracing literature, but it is a design choice, not a law. A higher threshold costs more practice; a lower one stops more learners too early. You will choose a threshold by simulation in Module 8.

## Attempts to mastery

A useful diagnostic is: *if a learner answers every item correctly, how many items until mastery?* With P(L0) = 0.3, T = 0.1, G = 0.2, S = 0.1, the trace of correct answers is 0.6927, 0.9192, 0.9828, so mastery at 0.95 arrives after **3** correct answers. That is the minimum practice the model will ever demand for this skill. If the number is 1, a single lucky answer can end practice. If it is 15, even a perfect learner is held back.

## Fitting parameters by grid search

The simplest fitting method is a **grid search**: fix P(L0) and P(T), try every G and S in 0.05, 0.10, …, 0.50, and keep the pair with the lowest **log loss** (Module 8): the mean of −ln *p* for correct answers and −ln(1 − *p*) for incorrect ones, where *p* is the predicted P(correct). Predict each answer *before* updating with it. Production tools use expectation maximisation, but a grid lets you run a **parameter recovery check**: simulate learners from known parameters, fit, and confirm you get them back. In the exercise, 400 synthetic learners with 12 answers each (G = 0.2, S = 0.1, seed 2026) recover both values.

## Identifiability: different stories, same data

When you fit BKT to data, you may find very different parameter sets that fit almost equally well. Beck and Chang described this in *Identifiability: A fundamental problem of student modeling* (User Modeling 2007), showing several knowledge tracing models with very different parameters that fit the same data equally well. Later work has debated how severe the problem is in practice, but the core lesson for designers stands: **a good fit does not prove the parameters mean what their names say.**

:::example Worked example: two models with identical average learning curves
The average probability of a correct answer at the *k*-th opportunity, across all learners, is:

\`\`\`text
P(correct at k) = (1 - S) - (1 - S - G) * (1 - L0) * (1 - T)^k
\`\`\`

This depends on the four parameters only through three combinations: (1 − S), (1 − S − G)(1 − L0) and T. So any two parameter sets that agree on those three produce *identical* average learning curves:

| | L0 | T | G | S | Average P(correct) at k = 0, 1, 2, 3, 4 |
|---|---|---|---|---|---|
| Model A | 0.40 | 0.1 | 0.2 | 0.1 | 0.480, 0.522, 0.560, 0.594, 0.624 |
| Model B | 0.16 | 0.1 | 0.4 | 0.1 | 0.480, 0.522, 0.560, 0.594, 0.624 |

They tell different stories. Model A says many learners arrive knowing the skill and guessing is modest. Model B says few arrive knowing it and guessing is common. And they make different decisions: after correct answers, Model A reaches 0.95 after 3, while Model B needs 5. Sequences of individual learners' answers carry more information than the average curve, which helps fitting, but the example shows why you should constrain parameters with prior knowledge about your items rather than trusting the fit alone.
:::

## Degenerate parameters

Baker, Corbett and Aleven (2008), in *More accurate student modeling through contextual estimation of slip and guess probabilities*, called a model **theoretically degenerate** when its guess or slip parameter exceeds 0.5. A guess above 0.5 says learners who do *not* know the skill usually answer correctly. A slip above 0.5 says learners who *do* know it usually answer wrongly. Either breaks the meaning of "knowing".

A related check: the model only treats correct answers as evidence *for* knowing when 1 − S > G, that is, G + S < 1. If G + S ≥ 1, the evidence step (the posterior) after a correct answer leaves P(L) the same or *lowers* it, which is absurd. The learning transition may still add a little, but none of that comes from the answer.

Practical plausibility checks for fitted parameters:

1. Every parameter is a probability in [0, 1].
2. P(G) ≤ 0.5 and P(S) ≤ 0.5 (not degenerate).
3. P(G) + P(S) < 1 (correct answers are evidence of knowledge).
4. P(G) is not far above what the item format allows, such as 1/options for multiple choice, unless you can explain why.
5. Attempts to mastery with all-correct answers is neither 1 nor implausibly large.

:::warning Common mistake
Accepting fitted parameters because the fit statistic improved. Fitting procedures happily return degenerate values when the data are noisy, the skill is mis-specified in the Q-matrix, or items vary widely in difficulty. Treat implausible parameters as a symptom: inspect the items and the skill definition before you use them for decisions.
:::

## Gate every refit

Run these checks as an automated gate whenever parameters are refitted, and refuse to deploy a parameter set that fails. Log the failure with the skill id, so content authors can look at the items. This is cheaper and safer than discovering, weeks later, that a skill was being "mastered" after one lucky answer.`,
          keyTerms: [
            {
              term: "Mastery threshold",
              definition: "The P(L) value at which practice on a skill stops; 0.95 is common but tunable.",
            },
            {
              term: "Identifiability",
              definition: "Whether a model's parameters can be uniquely recovered from data; in BKT, very different parameter sets can fit similarly.",
            },
            {
              term: "Theoretically degenerate model",
              definition: "A BKT model with guess or slip above 0.5, contradicting the meaning of knowing the skill.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Parameter gate and attempts to mastery",
            prompt: `\`bktUpdate\` is provided. Implement:

1. \`plausibilityIssues(p)\` returning an array of issue codes for parameters \`{ pL0, pT, pG, pS }\`, in this order:
   - \`"out-of-range"\` if any of the four is below 0 or above 1
   - \`"guess-degenerate"\` if \`pG > 0.5\`
   - \`"slip-degenerate"\` if \`pS > 0.5\`
   - \`"no-evidence"\` if \`pG + pS >= 1\`
   Return \`[]\` for plausible parameters.
2. \`attemptsToMastery(p, threshold, maxAttempts)\`: starting from \`p.pL0\`, apply correct answers until P(L) is at least \`threshold\`. Return the number of answers used (0 if \`pL0\` already meets it), or \`-1\` if the threshold is not reached within \`maxAttempts\`.
3. \`sequenceLogLoss(sequences, p)\`: \`sequences\` is an array of learners' answer arrays (\`true\` for correct). For each learner start at \`p.pL0\`; for each answer predict P(correct) = P(L)(1 − S) + (1 − P(L))G, add −ln(prediction) if correct or −ln(1 − prediction) if not, then update with \`bktUpdate\`. Return the mean over all answers.
4. \`fitGuessSlip(sequences, pL0, pT)\`: try every \`pG\` and \`pS\` in 0.05, 0.10, …, 0.50 (compute each as \`i / 20\`), with \`pL0\` and \`pT\` fixed, and return \`{ pG, pS }\` with the lowest \`sequenceLogLoss\`. Loop \`pG\` in the outer loop and keep the first best on ties.

\`mulberry32\` and \`simulateSequences(p, nLearners, nItems, rng)\` are also provided, so you can run a parameter recovery check.`,
            starter: `function bktUpdate(pL, correct, p) {
  const posterior = correct
    ? (pL * (1 - p.pS)) / (pL * (1 - p.pS) + (1 - pL) * p.pG)
    : (pL * p.pS) / (pL * p.pS + (1 - pL) * (1 - p.pG));
  return posterior + (1 - posterior) * p.pT;
}

function plausibilityIssues(p) {
  return [];
}

function attemptsToMastery(p, threshold, maxAttempts) {
  return 1;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function simulateSequences(p, nLearners, nItems, rng) {
  const out = [];
  for (let i = 0; i < nLearners; i++) {
    let known = rng() < p.pL0;
    const seq = [];
    for (let j = 0; j < nItems; j++) {
      seq.push(rng() < (known ? 1 - p.pS : p.pG));
      if (!known && rng() < p.pT) known = true;
    }
    out.push(seq);
  }
  return out;
}

function sequenceLogLoss(sequences, p) {
  return 0;
}

function fitGuessSlip(sequences, pL0, pT) {
  return { pG: 0.05, pS: 0.05 };
}`,
            solution: `function bktUpdate(pL, correct, p) {
  const posterior = correct
    ? (pL * (1 - p.pS)) / (pL * (1 - p.pS) + (1 - pL) * p.pG)
    : (pL * p.pS) / (pL * p.pS + (1 - pL) * (1 - p.pG));
  return posterior + (1 - posterior) * p.pT;
}

function plausibilityIssues(p) {
  const issues = [];
  const values = [p.pL0, p.pT, p.pG, p.pS];
  if (values.some((v) => v < 0 || v > 1)) issues.push("out-of-range");
  if (p.pG > 0.5) issues.push("guess-degenerate");
  if (p.pS > 0.5) issues.push("slip-degenerate");
  if (p.pG + p.pS >= 1) issues.push("no-evidence");
  return issues;
}

function attemptsToMastery(p, threshold, maxAttempts) {
  let pL = p.pL0;
  let n = 0;
  while (pL < threshold) {
    if (n >= maxAttempts) return -1;
    pL = bktUpdate(pL, true, p);
    n += 1;
  }
  return n;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function simulateSequences(p, nLearners, nItems, rng) {
  const out = [];
  for (let i = 0; i < nLearners; i++) {
    let known = rng() < p.pL0;
    const seq = [];
    for (let j = 0; j < nItems; j++) {
      seq.push(rng() < (known ? 1 - p.pS : p.pG));
      if (!known && rng() < p.pT) known = true;
    }
    out.push(seq);
  }
  return out;
}

function sequenceLogLoss(sequences, p) {
  let total = 0;
  let n = 0;
  for (const seq of sequences) {
    let pL = p.pL0;
    for (const correct of seq) {
      const pred = pL * (1 - p.pS) + (1 - pL) * p.pG;
      total += correct ? -Math.log(pred) : -Math.log(1 - pred);
      n += 1;
      pL = bktUpdate(pL, correct, p);
    }
  }
  return total / n;
}

function fitGuessSlip(sequences, pL0, pT) {
  let best = null;
  for (let i = 1; i <= 10; i++) {
    for (let j = 1; j <= 10; j++) {
      const pG = i / 20;
      const pS = j / 20;
      const loss = sequenceLogLoss(sequences, { pL0, pT, pG, pS });
      if (best === null || loss < best.loss) best = { pG, pS, loss };
    }
  }
  return { pG: best.pG, pS: best.pS };
}`,
            tests: [
              {
                name: "plausible parameters have no issues",
                check: "plausibilityIssues({pL0:0.3,pT:0.1,pG:0.2,pS:0.1}).length === 0",
              },
              {
                name: "flags degenerate guess and no-evidence together",
                check: "JSON.stringify(plausibilityIssues({pL0:0.3,pT:0.1,pG:0.6,pS:0.45})) === JSON.stringify(['guess-degenerate','no-evidence'])",
              },
              {
                name: "flags out-of-range and slip",
                check: "JSON.stringify(plausibilityIssues({pL0:1.2,pT:0.1,pG:0.2,pS:0.7})) === JSON.stringify(['out-of-range','slip-degenerate'])",
              },
              {
                name: "counts attempts to mastery",
                check: "attemptsToMastery({pL0:0.3,pT:0.1,pG:0.2,pS:0.1}, 0.95, 100) === 3 && attemptsToMastery({pL0:0.16,pT:0.1,pG:0.4,pS:0.1}, 0.95, 100) === 5",
              },
              {
                name: "returns -1 when mastery is unreachable",
                check: "attemptsToMastery({pL0:0,pT:0,pG:0.2,pS:0.1}, 0.95, 50) === -1",
              },
              {
                name: "log loss predicts before updating",
                check: "Math.abs(sequenceLogLoss([[true, false]], {pL0:0.3,pT:0.1,pG:0.2,pS:0.1}) - (-Math.log(0.41) - Math.log(1 - (0.6927 * 0.9 + 0.3073 * 0.2))) / 2) < 1e-3",
              },
              {
                name: "grid search recovers G = 0.2, S = 0.1 (seed 2026)",
                check: "(() => { const d = simulateSequences({pL0:0.3,pT:0.1,pG:0.2,pS:0.1}, 400, 12, mulberry32(2026)); const f = fitGuessSlip(d, 0.3, 0.1); return Math.abs(f.pG - 0.2) <= 0.05 + 1e-9 && Math.abs(f.pS - 0.1) <= 0.05 + 1e-9; })()",
              },
              {
                name: "grid search recovers G = 0.35, S = 0.05 (seed 7)",
                check: "(() => { const d = simulateSequences({pL0:0.3,pT:0.1,pG:0.35,pS:0.05}, 400, 12, mulberry32(7)); const f = fitGuessSlip(d, 0.3, 0.1); return Math.abs(f.pG - 0.35) <= 0.05 + 1e-9 && Math.abs(f.pS - 0.05) <= 0.05 + 1e-9; })()",
              },
            ],
            hints: [
              "Push issue codes in the stated order with separate if statements, not else-if.",
              "In attemptsToMastery, loop while pL is below the threshold, and stop with -1 once you have used maxAttempts answers.",
              "In sequenceLogLoss, compute the prediction from pL first, add its cost, and only then call bktUpdate.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A refit of a true/false skill returns P(L0) = 0.2, P(T) = 0.08, P(G) = 0.62, P(S) = 0.12. The log-likelihood improved on the old parameters.",
              prompt: "What should the deployment gate do?",
              options: [
                "Reject it: P(G) is degenerate, so check the items and skill tags",
                "Set P(G) to 0.5 and deploy",
                "Accept it: the fit improved, so the parameters must be better",
                "Accept it but raise the mastery threshold to 0.99 to offset the guessing",
              ],
              answer: 0,
              feedback: [
                "Correct: P(G) > 0.5 means unlearned learners usually answer correctly, which contradicts the model's meaning.",
                "Clamping hides the symptom; find out why the data push G so high.",
                "Fit and meaning are different things; degenerate fits are common with noisy or mis-specified skills.",
                "A threshold change does not repair a broken parameter: with G above 0.5 the model's meaning is already wrong.",
              ],
              explain: "Degenerate parameters signal a problem with the data, items or skill definition. Gate them out and investigate.",
            },
          ],
          takeaways: [
            "Mastery is declared when P(L) reaches a threshold; 0.95 is common but tunable.",
            "Very different BKT parameter sets can fit aggregate data equally well, so a good fit does not validate the parameters' meaning.",
            "Guess or slip above 0.5, or G + S of at least 1, makes a model implausible.",
            "Gate refitted parameters automatically before deployment.",
          ],
          resources: [
            {
              title: "Beck & Chang (2007), Identifiability: A fundamental problem of student modeling",
              url: "https://doi.org/10.1007/978-3-540-73078-1_17",
              note: "UM 2007 paper on equally good fits with different parameters",
            },
            {
              title: "Baker, Corbett & Aleven (2008), Contextual estimation of slip and guess probabilities",
              url: "https://doi.org/10.1007/978-3-540-69132-7_44",
              note: "Defines theoretical model degeneracy for BKT",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "code",
            language: "javascript",
            prompt: "Complete the posterior after an incorrect answer.",
            code: "const post = (pL * pS) / (pL * pS + (1 - pL) * ____);",
            accept: ["(1 - pG)", "(1-pG)"],
            explain: "An incorrect answer from an unlearned learner happens when they do not guess correctly, with probability 1 − G. The brackets are required because * binds more tightly than -.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "With P(L) = 0.3, G = 0.2, S = 0.1 and T = 0.1, this BKT update returns about 0.26 after a correct answer, lower than where it started. Click the faulty line.",
            code: `function bktUpdate(pL, correct, p) {
  const post = correct
    ? (pL * p.pS) / (pL * p.pS + (1 - pL) * p.pG)
    : (pL * p.pS) / (pL * p.pS + (1 - pL) * (1 - p.pG));
  return post + (1 - post) * p.pT;
}`,
            answerLine: 3,
            fix: "    ? (pL * (1 - p.pS)) / (pL * (1 - p.pS) + (1 - pL) * p.pG)",
            explain: "After a correct answer, the learned route is \"knew it and did not slip\", with probability 1 − S, not S. With S small the faulty line makes a correct answer look like evidence against knowing: from 0.3 it gives about 0.26 instead of 0.69.",
          },
          {
            type: "single",
            prompt: "With P(L) = 0.5, G = 0.25 and S = 0.05, what is P(correct)?",
            options: ["0.65", "0.60", "0.475", "0.50"],
            answer: 1,
            feedback: [
              "Check the guess term: 0.5 × 0.25 = 0.125.",
              "Correct: 0.5 × 0.95 + 0.5 × 0.25 = 0.475 + 0.125 = 0.60.",
              "That is only the learned route, 0.5 × 0.95.",
              "That ignores guess and slip.",
            ],
            explain: "P(correct) = P(L)(1 − S) + (1 − P(L))G.",
          },
          {
            type: "order",
            prompt: "Put the steps of one BKT update in order.",
            items: [
              "Receive the answer event for an item",
              "Look up the item's skill in the Q-matrix",
              "Read that skill's current P(L) and parameters",
              "Compute P(L | answer) with Bayes' rule",
              "Apply the learning transition with P(T)",
              "Store the new P(L) with the parameter version",
            ],
            explain: "Each step needs the previous one: the event names the item, the Q-matrix gives its skill, the skill gives the prior and parameters, Bayes' rule needs the prior, the transition is applied to the posterior, and the result is stored with its version for audit.",
          },
          {
            type: "multi",
            prompt: "Which fitted parameter sets should fail a plausibility gate? Select all that apply.",
            options: [
              "P(G) = 0.55, P(S) = 0.1",
              "P(G) = 0.45, P(S) = 0.55",
              "P(G) = 0.25, P(S) = 0.1",
              "P(G) = 0.2, P(S) = 0.6",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Correct: guess above 0.5 is degenerate.",
              "Correct: slip is degenerate, and G + S = 1 means correct answers carry no evidence.",
              "This is plausible, for example four-option multiple choice with a modest slip.",
              "Correct: slip above 0.5 is degenerate.",
            ],
            explain: "Reject G > 0.5, S > 0.5 and G + S ≥ 1.",
          },
          {
            type: "scenario",
            scenario: "Two fitted BKT models for the same skill have almost identical log-likelihood on historical data. Model A has P(L0) = 0.4, P(G) = 0.2. Model B has P(L0) = 0.16, P(G) = 0.4. Both have T = 0.1 and S = 0.1.",
            prompt: "What is the most defensible way to choose?",
            options: [
              "Pick at random, since equal fit means equivalent models",
              "Choose the model with the lower P(L0), as the safer prior",
              "Judge which is plausible from the item format",
              "Average the two parameter sets",
            ],
            answer: 2,
            feedback: [
              "They make different mastery decisions, so equal fit does not make them equivalent.",
              "A lower prior is not automatically safer: it only means more practice, and the data cannot tell you it is right.",
              "Correct: when data cannot distinguish models, knowledge of the items, such as how guessable the format is, should decide which parameters are plausible.",
              "Averaging parameters produces a third model with no particular justification.",
            ],
            explain: "This is the identifiability problem. Use what you know about the items and population to constrain the parameters.",
          },
          {
            type: "short",
            prompt: "Explain why a correct answer can lower P(L) when G + S is greater than 1.",
            modelAnswer: "A correct answer raises P(L) only if it is more likely from a learner who knows the skill (probability 1 − S) than from one who does not (probability G). If G + S > 1 then G > 1 − S, so a correct answer is more likely from someone who has not learned, and Bayes' rule moves P(L) down. Such parameters are implausible.",
            keyPoints: [
              "Compares 1 − S with G",
              "Bayes' rule follows the likelihood ratio",
              "Concludes the parameters are implausible",
            ],
          },
        ],
      },
    },
    {
      id: "elo-and-irt",
      title: "Elo ratings and item response theory",
      summary: "Estimate learner ability and item difficulty together with Elo updates, connect them to the Rasch and 2PL models, and select items by information.",
      lessons: [
        {
          id: "elo-ratings",
          title: "Elo ratings for learners and items",
          objectives: [
            "Calculate the expected score with the logistic function",
            "Apply the K-factor update to learner skill and item difficulty",
            "Explain why the size of K trades responsiveness against stability",
          ],
          body: `BKT tracks a probability per skill but treats every item in a skill as equally hard. The **Elo rating system**, devised by Arpad Elo for rating chess players, takes a different view: every learner has a **skill** rating, every item has a **difficulty** rating, and each answer is a "match" between the two. Radek Pelánek's survey *Applications of the Elo rating system in adaptive educational systems* (Computers & Education, 2016) describes how this idea is used to estimate learner skill and item difficulty on the fly.

## Maths you need: e, ln and log-odds

This module uses the exponential function e^x (e ≈ 2.718) and its inverse, the natural logarithm ln x. If P is a probability, P / (1 − P) is its **odds** and ln(P / (1 − P)) is its **log-odds**, also called the logit. The **logistic function** 1 / (1 + e^-x) turns log-odds x back into a probability: x = 0 gives 0.5, x = 1 gives about 0.73 and x = −1 gives about 0.27.

## The expected score

In chess, the expected score of player A against player B is:

\`\`\`text
E_A = 1 / (1 + 10^((R_B - R_A) / 400))
\`\`\`

A player rated 200 points below an opponent has an expected score of about 0.24. The base 10 and the 400 are conventions that set the scale of chess ratings.

Educational systems usually use the same S-shaped **logistic function** on a smaller scale with base *e*. With learner skill θ (theta) and item difficulty *d*:

\`\`\`text
P(correct) = 1 / (1 + e^-(θ - d))
\`\`\`

When θ = *d*, P = 0.5. When the learner is one unit stronger than the item, P ≈ 0.73. The scale is arbitrary; only differences matter.

## The update

After each answer, compare the outcome *y* (1 for correct, 0 for incorrect) with the expectation P. The difference *y* − P is the **surprise**. Move both ratings by the surprise times a step size *K*:

\`\`\`text
θ_new = θ + K * (y - P)
d_new = d - K * (y - P)
\`\`\`

A correct answer on a hard item (small P) is very surprising, so the learner's skill rises a lot and the item looks a little easier. A correct answer on an easy item barely changes anything.

\`\`\`javascript
function eloExpected(theta, difficulty) {
  return 1 / (1 + Math.exp(-(theta - difficulty)));
}

function eloUpdate(theta, difficulty, correct, K) {
  const surprise = (correct ? 1 : 0) - eloExpected(theta, difficulty);
  return { theta: theta + K * surprise, difficulty: difficulty - K * surprise };
}
\`\`\`

:::example Worked example: one answer
Synthetic learner \`learner-0213\` has θ = 1.0 and meets item \`frac-cmp-11\` with *d* = 0.2. Use K = 0.3.

- P = 1 / (1 + e^-(0.8)) = 0.690.
- She answers correctly, so the surprise is 1 − 0.690 = 0.310.
- θ_new = 1.0 + 0.3 × 0.310 = **1.093**. *d*_new = 0.2 − 0.3 × 0.310 = **0.107**.

Had she answered wrongly, the surprise would be −0.690, and θ would fall to 0.793 while *d* rose to 0.407. A miss on an item you were expected to get right is more informative than a hit.
:::

## Choosing K

K controls how fast ratings move. A large K reacts quickly to new evidence but bounces around with every lucky guess. A small K is stable but slow to notice that a learner has improved. Two practical refinements:

- **Different K for learners and items.** An item is answered by many learners, so its rating can settle; a learner's skill genuinely changes while they practise.
- **K that shrinks with experience.** Instead of a constant, use an uncertainty function of the number of previous answers *n*, of the form α / (1 + β*n*), as described by Nižnan, Pelánek and Řihák (EDM 2015) and in Pelánek's 2016 survey. New learners and new items move fast; established ratings move slowly. You will use this for cold start in Module 7.

:::warning Common mistake
Updating the item difficulty in the same direction as the learner's skill (\`d + K * surprise\`). A correct answer is evidence that the learner is stronger *and* that the item is easier, so the two updates must have opposite signs. The error produces plausible-looking numbers, so test it explicitly: with the same K, θ + *d* should be unchanged by an update.
:::

## Where Elo fits

Elo-style models are popular in practice systems with large item banks, such as vocabulary or geography practice, because they need no separate calibration study: item difficulties are learned from the same answers that update learners. They estimate a single skill per learner (or per topic), so they say less than BKT about *which* KC is missing, and they assume ability changes gradually, which suits practice better than high-stakes testing.`,
          keyTerms: [
            {
              term: "Expected score",
              definition: "In Elo, the predicted probability of success, from a logistic function of the rating difference.",
            },
            {
              term: "Surprise",
              definition: "The outcome minus the expected score, y − P; it drives the size and direction of an Elo update.",
            },
            {
              term: "K-factor",
              definition: "The step size of an Elo update; larger K reacts faster but is noisier.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Elo update for a learner and an item",
            prompt: "Implement `eloExpected(theta, difficulty)` using the logistic function with base *e*, and `eloUpdate(theta, difficulty, correct, K)`, which returns `{ theta, difficulty }` after one answer.",
            starter: `function eloExpected(theta, difficulty) {
  return 1 / (1 + Math.pow(10, (difficulty - theta) / 400));
}

function eloUpdate(theta, difficulty, correct, K) {
  const surprise = (correct ? 1 : 0) - eloExpected(theta, difficulty);
  return { theta: theta + K * surprise, difficulty: difficulty + K * surprise };
}`,
            solution: `function eloExpected(theta, difficulty) {
  return 1 / (1 + Math.exp(-(theta - difficulty)));
}

function eloUpdate(theta, difficulty, correct, K) {
  const surprise = (correct ? 1 : 0) - eloExpected(theta, difficulty);
  return { theta: theta + K * surprise, difficulty: difficulty - K * surprise };
}`,
            tests: [
              {
                name: "expected score is about 0.731 for a one-unit advantage",
                check: "Math.abs(eloExpected(1, 0) - 0.7311) < 1e-4",
              },
              {
                name: "equal ratings, correct, K = 0.4",
                check: "(() => { const r = eloUpdate(0, 0, true, 0.4); return Math.abs(r.theta - 0.2) < 1e-9 && Math.abs(r.difficulty + 0.2) < 1e-9; })()",
              },
              {
                name: "worked example values",
                check: "(() => { const r = eloUpdate(1.0, 0.2, true, 0.3); return Math.abs(r.theta - 1.0930) < 1e-4 && Math.abs(r.difficulty - 0.1070) < 1e-4; })()",
              },
              {
                name: "theta + difficulty is conserved",
                check: "(() => { const r = eloUpdate(0.5, -0.5, false, 0.4); return Math.abs((r.theta + r.difficulty) - 0) < 1e-9 && r.theta < 0.5; })()",
              },
            ],
            hints: [
              "Use Math.exp(-(theta - difficulty)) for the base-e logistic function.",
              "The difficulty moves in the opposite direction to theta: subtract K times the surprise.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A learner with θ = 0 answers an item with d = 2 correctly. Compared with answering an item with d = −2 correctly, the update to θ is:",
              options: [
                "Zero, because the learner was expected to fail",
                "Smaller, because harder items count less",
                "The same, because both answers were correct",
                "Larger: the success was more surprising",
              ],
              answer: 3,
              feedback: [
                "Being expected to fail makes success more informative, not uninformative.",
                "Harder items give more information when answered correctly.",
                "Elo weights by surprise, not just correctness.",
                "Correct: P was about 0.12, so the surprise is about 0.88, versus about 0.12 for the easy item.",
              ],
              explain: "The update is proportional to y − P. A correct answer on a hard item has a small P and so a large surprise.",
            },
          ],
          takeaways: [
            "Elo treats each answer as a match between learner skill and item difficulty.",
            "P(correct) = 1 / (1 + e^-(θ − d)); updates move θ up and d down by K(y − P).",
            "K trades responsiveness against stability; a shrinking, count-based K helps new learners and items.",
          ],
          resources: [
            {
              title: "Elo rating system (Wikipedia)",
              url: "https://en.wikipedia.org/wiki/Elo_rating_system",
              note: "Origin, expected-score formula and K-factor in chess",
            },
            {
              title: "Nižnan, Pelánek & Řihák (2015), Student models for prior knowledge estimation (PDF)",
              url: "https://www.educationaldatamining.org/EDM2015/proceedings/full109-116.pdf",
              note: "EDM 2015 paper using an uncertainty function for the Elo step size",
            },
          ],
        },
        {
          id: "irt-curves",
          title: "Item response theory: 1PL, 2PL and the link to Elo",
          objectives: [
            "Describe the item characteristic curves of the 1PL (Rasch) and 2PL models",
            "Interpret difficulty and discrimination parameters",
            "Explain how Elo relates to the Rasch model",
          ],
          body: `**Item response theory (IRT)** is the measurement framework behind most modern standardised tests. It models the probability of a correct answer as a function of a learner's latent **ability** θ and parameters of the item. If the Elo formula from the previous lesson looked familiar, that is because it *is* the simplest IRT model.

## The 1PL (Rasch) model

The **one-parameter logistic (1PL)** model gives each item a single parameter, its difficulty *b*:

\`\`\`text
P(correct | θ) = 1 / (1 + e^-(θ - b))
\`\`\`

The Danish mathematician Georg Rasch developed this model, and it is often called the **Rasch model**. Plotted against θ, P traces an S-shaped **item characteristic curve (ICC)** that crosses 0.5 exactly at θ = *b*. Every item's curve has the same shape and slope; items differ only by sliding left (easier) or right (harder).

## The 2PL model

The **two-parameter logistic (2PL)** model adds a **discrimination** parameter *a*:

\`\`\`text
P(correct | θ) = 1 / (1 + e^-(a * (θ - b)))
\`\`\`

The discrimination sets how steep the curve is around *b*. A high-*a* item separates learners just below *b* from those just above it sharply. A low-*a* item rises slowly, so a correct answer says little about ability. An item with *a* near zero is almost useless for measurement, and a negative *a* (stronger learners do *worse*) usually means a mis-keyed answer or a confusing question.

:::example Worked example: comparing items
Synthetic learner \`learner-0310\` has θ = 1.0.

| Item | a | b | P(correct) |
|---|---|---|---|
| \`cmp-02\` | 1.0 | 0.0 | 0.731 |
| \`cmp-07\` | 1.5 | 0.0 | 0.818 |
| \`cmp-09\` | 0.8 | 1.2 | 0.460 |

Items \`cmp-02\` and \`cmp-07\` have the same difficulty, but \`cmp-07\` discriminates more, so a learner above *b* is more likely to succeed on it. For \`cmp-09\`, the learner is below *b*, so P is under 0.5.

You can also run the 2PL formula backwards. To find the ability at which an item gives a target success probability *p*, solve for θ: θ = *b* + ln(*p* / (1 − *p*)) / *a*. For an item with *a* = 1.2 and *b* = 0.2, a 70% success chance needs θ ≈ 0.906.
:::

A **3PL** model adds a lower asymptote *c*, a floor on the probability of success, to account for guessing on multiple-choice items: P = *c* + (1 − *c*) / (1 + e^-(a(θ − b))). Notice the family resemblance to the guess parameter in BKT. Some texts also multiply the exponent by a scaling constant of about 1.7 so the logistic curve approximates the normal ogive. Check which convention a source uses before comparing parameter values.

## Elo is an online way to estimate a Rasch model

The Elo expected-score formula with base *e* is exactly the 1PL probability, with Elo's skill playing the role of θ and Elo's difficulty playing the role of *b*. The difference is in *how* the parameters are estimated:

- **Classical IRT calibration** fits item parameters in a batch, from many learners' responses, typically by maximum likelihood, and assumes ability is fixed during the test.
- **Elo** nudges both ratings after every single answer. It is online, cheap and handles ability that changes during practice, at the cost of noisier estimates that depend on the order of answers and the choice of K.

So you can think of an Elo-based practice system as maintaining a running, approximate Rasch model. That connection lets you borrow IRT tools, such as item information, which you will use next.

:::warning Common mistake
Comparing θ values from different models or systems as if they were on the same scale. The scale of θ is arbitrary: it depends on how the model was anchored, whether a scaling constant was used, and the population it was fitted on. A θ of 1.0 in one system means nothing in another without linking.
:::

## Real-world application

Item banks for adaptive tests are calibrated with IRT, and practice systems often store an IRT-like difficulty per item even when they use Elo or BKT for learners. Inspecting fitted discriminations is one of the cheapest quality checks you can run: low or negative values point you to items that need rewriting.`,
          keyTerms: [
            {
              term: "Item characteristic curve (ICC)",
              definition: "The curve of P(correct) against ability for one item.",
            },
            {
              term: "Rasch model (1PL)",
              definition: "IRT model with one difficulty parameter per item: P = 1 / (1 + e^-(θ − b)).",
            },
            {
              term: "Discrimination",
              definition: "The 2PL parameter a that sets how steeply an item's ICC rises around its difficulty.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "2PL probability and its inverse",
            prompt: `Implement:

1. \`p2pl(theta, a, b)\`: the 2PL probability of a correct answer.
2. \`abilityForTarget(p, a, b)\`: the ability θ at which the item's success probability equals \`p\` (assume 0 < p < 1 and a ≠ 0).`,
            starter: `function p2pl(theta, a, b) {
  return 1 / (1 + Math.exp(-(theta - b)));
}

function abilityForTarget(p, a, b) {
  return b;
}`,
            solution: `function p2pl(theta, a, b) {
  return 1 / (1 + Math.exp(-a * (theta - b)));
}

function abilityForTarget(p, a, b) {
  return b + Math.log(p / (1 - p)) / a;
}`,
            tests: [
              {
                name: "P is 0.5 at theta = b",
                check: "Math.abs(p2pl(0.7, 1.8, 0.7) - 0.5) < 1e-12",
              },
              {
                name: "discrimination steepens the curve",
                check: "Math.abs(p2pl(1, 1.5, 0) - 0.8176) < 1e-4 && Math.abs(p2pl(-0.5, 2, 0.5) - 0.1192) < 1e-4",
              },
              {
                name: "inverse matches the worked example",
                check: "Math.abs(abilityForTarget(0.7, 1.2, 0.2) - 0.9061) < 1e-4",
              },
              {
                name: "inverse round-trips",
                check: "Math.abs(p2pl(abilityForTarget(0.85, 0.6, -1), 0.6, -1) - 0.85) < 1e-9",
              },
            ],
            hints: [
              "Multiply (theta - b) by a inside the exponent.",
              "Take the log-odds of p, ln(p / (1 - p)), divide by a and add b.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Fitted 2PL parameters show an item with a = −0.4. What is the most likely explanation?",
              options: [
                "It is probably mis-keyed or misleading",
                "The item is very hard",
                "The item is very easy",
                "Negative discrimination is normal for multiple-choice items",
              ],
              answer: 0,
              feedback: [
                "Correct: negative discrimination means success falls as ability rises, so stronger learners tend to get it wrong. That points to a wrong key or a confusing item.",
                "Hardness is about b, not the sign of a.",
                "Easiness is about b, not the sign of a.",
                "It is not normal; it is a red flag to investigate.",
              ],
              explain: "Discrimination should be positive. A negative a usually means a wrong answer key or an item that misleads stronger learners.",
            },
          ],
          takeaways: [
            "The 1PL (Rasch) model has one difficulty per item; the 2PL adds a discrimination slope.",
            "Elo's expected score is the Rasch probability, estimated online one answer at a time.",
            "θ scales are arbitrary; do not compare across models or systems without linking.",
          ],
          resources: [
            {
              title: "Rasch model (Wikipedia)",
              url: "https://en.wikipedia.org/wiki/Rasch_model",
              note: "Background on the one-parameter logistic model",
            },
          ],
        },
        {
          id: "item-information-selection",
          title: "Item information and choosing items near ability",
          objectives: [
            "Calculate 2PL item information and find where it peaks",
            "Implement a maximum-information item selector that skips answered items",
            "Evaluate when maximum information is the wrong goal for practice",
          ],
          body: `If you know roughly where a learner's ability is, which item should you give next? IRT offers a precise answer: the item that tells you most about the learner's ability *at that point*. This idea drives computerised adaptive testing, and it is a useful starting point for practice systems too.

## Item information

**Item information** measures how much an item's response reduces uncertainty about ability at a given θ. For the 2PL model it has a simple form:

\`\`\`text
I(θ) = a^2 * P(θ) * (1 - P(θ))
\`\`\`

Intuitively, P(1 − P) is the variance of a correct-or-incorrect outcome. It is largest, 0.25, when P = 0.5, which is when the outcome is least predictable. An item the learner will certainly pass, or certainly fail, tells you almost nothing new. The *a*² factor says that steeper items are more informative near their difficulty. For the 1PL model (*a* = 1), information peaks at 0.25 exactly where θ = *b*.

## A maximum-information selector

\`\`\`javascript
function info2pl(theta, a, b) {
  const p = 1 / (1 + Math.exp(-a * (theta - b)));
  return a * a * p * (1 - p);
}

const bank = [
  { id: "i1", a: 1.0, b: -1.5 },
  { id: "i2", a: 1.2, b: 0.2 },
  { id: "i3", a: 0.6, b: 0.5 },
  { id: "i4", a: 2.0, b: 1.0 },
  { id: "i5", a: 1.0, b: 0.4 },
];
\`\`\`

:::example Worked example: information at three abilities
| Item | I at θ = −1 | I at θ = 0 | I at θ = 1 |
|---|---|---|---|
| i1 (a 1.0, b −1.5) | **0.235** | 0.149 | 0.070 |
| i2 (a 1.2, b 0.2) | 0.223 | 0.355 | 0.288 |
| i3 (a 0.6, b 0.5) | 0.074 | 0.088 | 0.088 |
| i4 (a 2.0, b 1.0) | 0.071 | **0.420** | **1.000** |
| i5 (a 1.0, b 0.4) | 0.159 | 0.240 | 0.229 |

For a weak learner (θ = −1) the easy item i1 is most informative. At θ = 0 and θ = 1, the highly discriminating item i4 wins, and at θ = 1 it reaches its maximum, *a*²/4 = 1.0. The low-discrimination item i3 never wins.

If i4 has already been answered, the selector at θ = 0 should move on to i2. A selector that forgets to exclude answered items will serve the same "best" item again and again.
:::

## Fisher information, test information and standard error

Item information is the **Fisher information** one response carries about θ. Information adds up across items, so the **test information** is the sum, and it sets the **standard error** of θ:

\`\`\`text
I_test(θ) = I_1(θ) + I_2(θ) + ... + I_n(θ)
SE(θ) ≈ 1 / sqrt(I_test(θ))
\`\`\`

From the table, items i2, i4 and i5 at θ = 0 give 0.355 + 0.420 + 0.240 = 1.015, so SE ≈ 0.99: θ is still very uncertain. Adaptive tests often stop once SE falls below a target; 0.3 needs a test information of about 11.

The **3PL** model adds a guessing floor *c*: P(θ) = c + (1 − c) / (1 + e^-a(θ − b)). Its information is:

\`\`\`text
I(θ) = a^2 * (P - c)^2 * (1 - P) / ((1 - c)^2 * P)
\`\`\`

Guessing lowers information and moves the peak above *b*: for *a* = 1.2, *b* = 0.2, *c* = 0.25, information at θ = *b* is 0.216 (0.360 without guessing), peaking at about 0.223 near θ = 0.46.

## Practical constraints

Pure maximum information has well-known side effects, and real selectors add constraints:

- **Exposure control.** High-*a* items win so often that they are overused, become familiar and leak. Limit how often any item is shown, or choose randomly among the top few.
- **Content balancing.** Information ignores *what* an item practises. Combine it with the Q-matrix, so that the next item also covers the skill the decision model wants.
- **Uncertain θ.** Early on, the θ estimate is poor. Choosing the most informative item at a wrong θ is less useful than it looks; some selectors average information over a range of plausible θ.

## Testing is not practice

Maximum information targets P ≈ 0.5 for a 1PL item: the learner fails about half the time. That is efficient for *measuring*, but practice aims at *learning*, with motivation that depends partly on success. Many practice systems therefore target a different success probability. Which target works best depends on the domain, the learners and the item format, so treat it as a parameter to evaluate.

## From a chosen skill to a chosen item

The decision model picks a *skill*, but the interface needs an *item*. Reuse the adaptive-testing machinery with a practice goal: keep the items the Q-matrix tags with that skill, drop answered items, and pick the one whose predicted success probability is closest to your target, breaking ties by id. The exercise's \`nextItem\` does this.

:::warning Common mistake
Copying an adaptive-testing selector into a practice tool unchanged. A test wants precise measurement quickly; practice wants learning, sustained effort and coverage of the curriculum. Decide which goal your selector serves and say so in the design document.
:::`,
          keyTerms: [
            {
              term: "Item information",
              definition: "For the 2PL, a²P(1 − P): how much an item reduces uncertainty about ability at a given θ.",
            },
            {
              term: "Test information and standard error",
              definition: "Test information is the sum of item information over the items answered; the standard error of θ is about 1 divided by its square root.",
            },
            {
              term: "Exposure control",
              definition: "Limiting how often individual items are selected so they are not overused.",
            },
            {
              term: "Content balancing",
              definition: "Constraining item selection so the chosen items cover the intended skills.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Maximum-information selector",
            prompt: `Implement:

1. \`info2pl(theta, a, b)\` returning 2PL item information.
2. \`selectMaxInfo(theta, items, answeredIds)\` returning the \`id\` of the unanswered item with the highest information at \`theta\`. Items are \`{ id, a, b }\`. If two items tie, keep the one that comes first in \`items\`. Return \`null\` if every item has been answered.
3. \`nextItem(skill, items, theta, target, answeredIds)\` for practice. Items are \`{ id, skill, a, b }\`. Among unanswered items whose \`skill\` matches, return the \`id\` whose 2PL success probability at \`theta\` is closest to \`target\`. If two items are equally close, return the alphabetically first id. Return \`null\` if no item qualifies.`,
            starter: `function info2pl(theta, a, b) {
  const p = 1 / (1 + Math.exp(-a * (theta - b)));
  return p;
}

function selectMaxInfo(theta, items, answeredIds) {
  return items[0].id;
}

function nextItem(skill, items, theta, target, answeredIds) {
  return null;
}`,
            solution: `function info2pl(theta, a, b) {
  const p = 1 / (1 + Math.exp(-a * (theta - b)));
  return a * a * p * (1 - p);
}

function selectMaxInfo(theta, items, answeredIds) {
  let best = null;
  let bestInfo = -Infinity;
  for (const item of items) {
    if (answeredIds.includes(item.id)) continue;
    const info = info2pl(theta, item.a, item.b);
    if (info > bestInfo) {
      bestInfo = info;
      best = item.id;
    }
  }
  return best;
}

function nextItem(skill, items, theta, target, answeredIds) {
  let best = null;
  let bestDiff = Infinity;
  for (const item of items) {
    if (item.skill !== skill || answeredIds.includes(item.id)) continue;
    const p = 1 / (1 + Math.exp(-item.a * (theta - item.b)));
    const diff = Math.abs(p - target);
    if (diff < bestDiff || (diff === bestDiff && item.id < best)) {
      bestDiff = diff;
      best = item.id;
    }
  }
  return best;
}`,
            tests: [
              {
                name: "1PL information peaks at 0.25 where theta = b",
                check: "Math.abs(info2pl(0.3, 1, 0.3) - 0.25) < 1e-12",
              },
              {
                name: "picks the most informative item",
                check: "(() => { const bank = [{id:'i1',a:1,b:-1.5},{id:'i2',a:1.2,b:0.2},{id:'i3',a:0.6,b:0.5},{id:'i4',a:2,b:1},{id:'i5',a:1,b:0.4}]; return selectMaxInfo(0, bank, []) === 'i4' && selectMaxInfo(-1, bank, []) === 'i1'; })()",
              },
              {
                name: "skips answered items",
                check: "(() => { const bank = [{id:'i1',a:1,b:-1.5},{id:'i2',a:1.2,b:0.2},{id:'i3',a:0.6,b:0.5},{id:'i4',a:2,b:1},{id:'i5',a:1,b:0.4}]; return selectMaxInfo(0, bank, ['i4']) === 'i2'; })()",
              },
              {
                name: "returns null when all items are answered",
                check: "selectMaxInfo(0, [{id:'x',a:1,b:0}], ['x']) === null",
              },
              {
                name: "nextItem keeps only the chosen skill and picks the item nearest the target",
                check: "(() => { const bank = [{id:'a1',skill:'add',a:1,b:0},{id:'a2',skill:'add',a:1,b:-1},{id:'e1',skill:'eq',a:1,b:-1.1}]; return nextItem('add', bank, 0, 0.75, []) === 'a2' && nextItem('eq', bank, 0, 0.75, []) === 'e1'; })()",
              },
              {
                name: "nextItem skips answered items",
                check: "(() => { const bank = [{id:'a1',skill:'add',a:1,b:0},{id:'a2',skill:'add',a:1,b:-1},{id:'e1',skill:'eq',a:1,b:-1.1}]; return nextItem('add', bank, 0, 0.75, ['a2']) === 'a1'; })()",
              },
              {
                name: "nextItem breaks ties by id and returns null when nothing qualifies",
                check: "(() => { const bank = [{id:'b2',skill:'s',a:1,b:0},{id:'b1',skill:'s',a:1,b:0}]; return nextItem('s', bank, 0, 0.7, []) === 'b1' && nextItem('s', bank, 0, 0.7, ['b1','b2']) === null && nextItem('t', bank, 0, 0.7, []) === null; })()",
              },
            ],
            hints: [
              "Information is a * a * p * (1 - p).",
              "Loop over items, skip those in answeredIds, and track the best id with a strict > comparison so earlier items win ties.",
              "In nextItem, compare Math.abs(p - target) and, on an exact tie, keep the smaller id.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A practice app selects the maximum-information 1PL item for each learner. Teachers report that learners seem discouraged, and logs show learners succeed on about half of all items.",
              prompt: "What is a reasonable design response?",
              options: [
                "Remove all items with P below 0.9",
                "Raise the target success rate and test it",
                "Hide correctness feedback so learners cannot tell",
                "Switch to selecting the hardest available item",
              ],
              answer: 1,
              feedback: [
                "Only very easy items would remove most of the learning challenge.",
                "Correct: maximum information targets P ≈ 0.5, which suits measurement more than practice. A higher target success probability is a design parameter to evaluate.",
                "Hiding feedback removes a key learning mechanism and is not honest.",
                "Harder items would lower success further.",
              ],
              explain: "Information-maximising selection is tuned for measurement. Practice systems often target a different success probability, which should be evaluated.",
            },
          ],
          takeaways: [
            "2PL information is a²P(1 − P); it peaks where P = 0.5, at a²/4.",
            "A selector must exclude answered items and usually needs exposure and content constraints.",
            "Measurement and practice have different goals; consider a target success probability for practice.",
          ],
          resources: [
            {
              title: "Item response theory (Wikipedia)",
              url: "https://en.wikipedia.org/wiki/Item_response_theory",
              note: "Includes the item information function",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "debug",
            language: "javascript",
            prompt: "This Elo update makes items harder whenever learners answer them correctly. Click the faulty line.",
            code: `function eloUpdate(theta, d, correct, K) {
  const p = 1 / (1 + Math.exp(-(theta - d)));
  const surprise = (correct ? 1 : 0) - p;
  return { theta: theta + K * surprise, d: d + K * surprise };
}`,
            answerLine: 4,
            fix: "  return { theta: theta + K * surprise, d: d - K * surprise };",
            explain: "A correct answer is evidence the item is easier, so the difficulty must move opposite to the learner's skill.",
          },
          {
            type: "single",
            prompt: "In the 1PL model, at what ability is an item's success probability exactly 0.5?",
            options: ["θ = b / 2", "θ = 0", "θ = b", "θ = a"],
            answer: 2,
            feedback: [
              "There is no halving in the formula.",
              "Only if b happens to be 0.",
              "Correct: the exponent is zero when θ = b.",
              "a is not a 1PL parameter, and it sets slope rather than location.",
            ],
            explain: "P = 1 / (1 + e^-(θ − b)) equals 0.5 when θ − b = 0.",
          },
          {
            type: "fill",
            prompt: "For a 2PL item with discrimination a, the maximum possible item information is a squared divided by ____.",
            accept: ["4", "four"],
            explain: "P(1 − P) peaks at 0.25 when P = 0.5, so the maximum information is a² × 0.25 = a²/4.",
          },
          {
            type: "multi",
            prompt: "Which statements about Elo and the Rasch model are true? Select all that apply.",
            options: [
              "Elo's base-e expected score has the same form as the 1PL probability",
              "Elo estimates depend on the order in which answers arrive",
              "Elo updates ratings after every answer, while classical calibration fits items in a batch",
              "Elo produces exactly the same estimates as maximum-likelihood Rasch calibration",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Correct: both are logistic in θ − b.",
              "Correct: each update depends on the current ratings, which depend on earlier answers.",
              "Correct: Elo is an online method.",
              "Elo approximates the Rasch model; its estimates are noisier and order-dependent.",
            ],
            explain: "Elo is an online, approximate way of estimating a Rasch-like model.",
          },
          {
            type: "scenario",
            scenario: "A selector always picks item q-17 (a = 2.4) for learners near the middle of the ability range. After a month, q-17's success rate has risen sharply and learners mention having seen it before.",
            prompt: "What constraint is missing?",
            options: [
              "A lower mastery threshold",
              "A larger K-factor",
              "A prerequisite graph",
              "Exposure control",
            ],
            answer: 3,
            feedback: [
              "Mastery thresholds do not control item reuse.",
              "K affects rating updates, not which item is selected.",
              "Prerequisites are about skills, not overuse of one item.",
              "Correct: high-discrimination items dominate information-based selection unless their exposure is limited.",
            ],
            explain: "Maximum information overuses highly discriminating items. Limit exposure or randomise among top candidates.",
          },
          {
            type: "single",
            prompt: "A learner with θ = 0.5 meets a Rasch item with b = 0.5 and answers incorrectly. With K = 0.4, what is the new θ?",
            options: ["0.3", "0.7", "0.5", "0.1"],
            answer: 0,
            feedback: [
              "Correct: P = 0.5, surprise = −0.5, so θ falls by 0.4 × 0.5 = 0.2.",
              "An incorrect answer cannot raise θ.",
              "An incorrect answer always moves θ down unless K is 0.",
              "That would need a surprise of −1.",
            ],
            explain: "θ_new = θ + K(y − P) = 0.5 + 0.4 × (0 − 0.5) = 0.3.",
          },
          {
            type: "single",
            prompt: "A learner has answered three items whose information at the current θ is 0.36, 0.64 and 1.00. What is the standard error of θ?",
            options: ["0.71", "0.50", "1.41", "1.22"],
            answer: 0,
            feedback: [
              "Correct: test information is 0.36 + 0.64 + 1.00 = 2.0, and SE = 1 / √2.0 ≈ 0.71.",
              "That is 1 / 2.0: the square root is missing.",
              "That is √2.0, the reciprocal of the standard error.",
              "That uses the mean item information, about 0.67, instead of the sum.",
            ],
            explain: "Test information is the sum of item information; SE(θ) ≈ 1 / √I_test(θ) = 1 / √2.0 ≈ 0.71.",
          },
        ],
      },
    },
    {
      id: "sequencing-and-scheduling",
      title: "Sequencing and scheduling",
      summary: "Schedule review with Leitner boxes and an SM-2-style update, interleave practice, and combine mastery, prerequisites and spacing in a next-item policy.",
      lessons: [
        {
          id: "spacing-and-leitner",
          title: "Spaced repetition and the Leitner system",
          objectives: [
            "Explain why distributed practice motivates review scheduling",
            "Implement a Leitner box update with a configurable interval schedule",
            "List due cards in a deterministic order",
          ],
          body: `Mastery decisions answer "has this learner learned it?" Scheduling answers a different question: "when should they see it again so they keep it?" Standard BKT assumes no forgetting, but real learners forget, and a practice engine that never revisits mastered skills will slowly lose them.

## Why space practice

**Distributed practice** means spreading study of the same material over time instead of massing it into one session. In their 2013 review of learning techniques, Dunlosky and colleagues rated distributed practice, along with practice testing, as the techniques of highest utility. **Spaced repetition** systems automate this: they schedule each item's next review, usually at increasing intervals after each successful recall.

## The Leitner system

The Leitner system, described by the German science journalist Sebastian Leitner in the 1970s, is the simplest spaced-repetition scheduler, and it was designed for paper flashcards in a box with several compartments:

1. Every new card starts in **box 1**.
2. When you answer a card correctly, it moves **up one box**.
3. When you answer it wrongly, it goes **back to box 1**.
4. Higher boxes are reviewed **less often**.

There is no canonical set of intervals. Implementations choose their own. This course uses a doubling schedule: box 1 is reviewed after 1 day, box 2 after 2, box 3 after 4, box 4 after 8 and box 5 after 16. Cards in the top box stay there while they keep being answered correctly.

\`\`\`javascript
const INTERVALS = [1, 2, 4, 8, 16]; // this course's schedule, in days

function leitnerReview(card, correct, today, intervals) {
  const box = correct ? Math.min(card.box + 1, intervals.length) : 1;
  return { ...card, box, due: today + intervals[box - 1] };
}
\`\`\`

:::example Worked example: one card over three weeks
Card \`vocab-fr-031\` ("la fenêtre") is new on day 0, in box 1.

| Day | Answer | New box | Next due |
|---|---|---|---|
| 0 | correct | 2 | day 2 |
| 2 | correct | 3 | day 6 |
| 6 | wrong | 1 | day 7 |
| 7 | correct | 2 | day 9 |
| 9 | correct | 3 | day 13 |
| 13 | correct | 4 | day 21 |

The wrong answer on day 6 costs the card its progress, which is the Leitner system's bluntest feature: one lapse sends a well-known card back to the start.
:::

## Choosing what to review today

A scheduler also has to produce today's review list. Cards are **due** when their due day is today or earlier. When there are more due cards than time, you need a rule: oldest due first is common, because those are the most overdue. Break ties by a stable key, such as card id, so the list is deterministic and testable.

## Strengths and limits

The Leitner system is transparent: a learner can see their boxes and understand the rules. It needs no parameters except the intervals. But it treats every card alike: a hard card and an easy card in box 3 wait the same time. It also uses only correct or wrong, ignoring how hard recall felt. The SM-2 algorithm in the next lesson addresses both points with a per-card ease factor.

:::warning Common mistake
Using spacing schedules for material that has not been learned yet. Spacing helps keep what has been learned; it does not replace initial instruction and practice. In a practice engine, a skill normally enters the review schedule after it has been estimated as mastered.
:::

## Real-world application

Many language and flashcard apps descend from the Leitner idea. In a skill-based practice engine you can apply the same schedule at the level of skills: once a skill is mastered, schedule a short review item on it after 1, 2, 4, 8 and 16 days, and demote it if the learner fails. Make the intervals configuration, not constants, so you can evaluate alternatives.`,
          keyTerms: [
            {
              term: "Distributed practice",
              definition: "Spreading study of the same material across several sessions over time.",
            },
            {
              term: "Leitner system",
              definition: "A spaced-repetition scheme in which correct answers move a card up a box and wrong answers send it back to box 1; higher boxes are reviewed less often.",
            },
            {
              term: "Due",
              definition: "A card or skill whose scheduled review day is today or earlier.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Leitner scheduler",
            prompt: `Implement:

1. \`leitnerReview(card, correct, today, intervals)\`: return a **new** card object (do not change the original) with the updated \`box\` and \`due\`. A correct answer moves up one box, capped at \`intervals.length\`. A wrong answer moves to box 1. The next due day is \`today + intervals[box - 1]\`.
2. \`dueCards(cards, today)\`: return the ids of cards with \`due <= today\`, ordered by \`due\` (earliest first), then by \`id\` alphabetically.`,
            starter: `function leitnerReview(card, correct, today, intervals) {
  card.box = correct ? card.box + 1 : card.box - 1;
  card.due = today + intervals[card.box];
  return card;
}

function dueCards(cards, today) {
  return cards.filter((c) => c.due < today).map((c) => c.id);
}`,
            solution: `function leitnerReview(card, correct, today, intervals) {
  const box = correct ? Math.min(card.box + 1, intervals.length) : 1;
  return { ...card, box, due: today + intervals[box - 1] };
}

function dueCards(cards, today) {
  return cards
    .filter((c) => c.due <= today)
    .sort((x, y) => x.due - y.due || (x.id < y.id ? -1 : x.id > y.id ? 1 : 0))
    .map((c) => c.id);
}`,
            tests: [
              {
                name: "correct moves up and schedules from the new box",
                check: "(() => { const r = leitnerReview({id:'c',box:2,due:2}, true, 2, [1,2,4,8,16]); return r.box === 3 && r.due === 6; })()",
              },
              {
                name: "wrong goes to box 1 and the original is unchanged",
                check: "(() => { const c = {id:'c',box:3,due:6}; const r = leitnerReview(c, false, 6, [1,2,4,8,16]); return r.box === 1 && r.due === 7 && c.box === 3; })()",
              },
              {
                name: "top box is capped",
                check: "(() => { const r = leitnerReview({id:'c',box:5,due:30}, true, 30, [1,2,4,8,16]); return r.box === 5 && r.due === 46; })()",
              },
              {
                name: "due list includes today and is ordered",
                check: "JSON.stringify(dueCards([{id:'b',due:3},{id:'a',due:3},{id:'c',due:1},{id:'d',due:9}], 3)) === JSON.stringify(['c','a','b'])",
              },
            ],
            hints: [
              "Use Math.min(card.box + 1, intervals.length) for a correct answer and 1 for a wrong one.",
              "Box numbers start at 1, but array indexes start at 0: use intervals[box - 1].",
              "Return { ...card, box, due } to avoid mutating the input. Sort with due first, then id.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A card in box 4 (8-day interval) is answered wrongly on day 20. Using this course's schedule, when is it next due?",
              options: ["Day 20", "Day 21", "Day 28", "Day 24"],
              answer: 1,
              feedback: [
                "Box 1 still waits one day.",
                "Correct: it returns to box 1, which has a 1-day interval.",
                "That keeps the old 8-day interval, ignoring the wrong answer.",
                "That would be box 3's interval; Leitner sends wrong answers to box 1.",
              ],
              explain: "Any wrong answer sends the card to box 1, due 1 day later.",
            },
          ],
          takeaways: [
            "Distributed practice is one of the best-supported learning techniques; schedulers automate it.",
            "Leitner: correct moves up a box, wrong returns to box 1, higher boxes wait longer.",
            "Intervals are a design choice; keep them configurable and the due list deterministic.",
          ],
          resources: [
            {
              title: "Leitner system (Wikipedia)",
              url: "https://en.wikipedia.org/wiki/Leitner_system",
              note: "Background on the box method",
            },
            {
              title: "Spaced repetition (Wikipedia)",
              url: "https://en.wikipedia.org/wiki/Spaced_repetition",
              note: "Overview of spaced repetition algorithms",
            },
          ],
        },
        {
          id: "sm2-scheduling",
          title: "The SM-2 interval update",
          objectives: [
            "Describe the SM-2 quality scale, ease factor and interval rules from the primary source",
            "Implement an SM-2-style review update and state where you resolved ambiguities",
            "Explain how the ease factor adapts intervals to each card",
          ],
          body: `SM-2 is the algorithm behind the SuperMemo 2 program. Piotr Wozniak described it in his 1990 master's thesis, and the description is published on the SuperMemo website. Many flashcard tools use SM-2 or a modified version of it. This lesson follows the primary description closely, and points out where implementations differ.

## The ingredients

Each item has an **E-Factor** (easiness factor, often called the ease factor) that starts at **2.5**. After each review, the learner grades their recall on a **quality** scale from 0 to 5:

| q | Meaning in the SM-2 description |
|---|---|
| 5 | Perfect response |
| 4 | Correct response after a hesitation |
| 3 | Correct response recalled with serious difficulty |
| 2 | Incorrect response, where the correct one seemed easy to recall |
| 1 | Incorrect response, but the correct one was remembered |
| 0 | Complete blackout |

The intervals between repetitions are:

\`\`\`text
I(1) = 1 day
I(2) = 6 days
I(n) = I(n - 1) * EF   for n > 2, rounded up to a whole day
\`\`\`

After each response, the E-Factor is modified:

\`\`\`text
EF' = EF + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
\`\`\`

If EF falls below **1.3**, it is set to 1.3. That gives changes of +0.10 for q = 5, 0 for q = 4, −0.14 for q = 3, −0.32 for q = 2, −0.54 for q = 1 and −0.80 for q = 0.

If the quality is **below 3**, the item's repetitions start again from the beginning (I(1), I(2) and so on) **without changing the E-Factor**. Finally, at the end of each day's session, items graded below 4 are repeated until they reach at least 4.

## Resolving the ambiguities

The description leaves a few choices to the implementer, and real tools resolve them differently:

1. **Lapses and the E-Factor.** The general rule says EF is modified after each response, but the lapse rule says repetitions restart "without changing the E-Factor". This course follows the lapse rule: for q < 3, EF is unchanged. Some implementations lower EF on lapses as well.
2. **Which EF sets the next interval.** This course computes the next interval with the item's current EF, then updates EF for the response. Other implementations update EF first.
3. **Same-day re-drilling** of items graded below 4 is a session-level rule. It is left out of the per-item update below.

State choices like these in your design document and pin them with tests, because two "SM-2" implementations can produce different schedules from the same answers.

\`\`\`javascript
function sm2Review(state, q) {
  if (q < 3) return { reps: 0, interval: 1, ef: state.ef }; // lapse: restart, keep EF
  let interval;
  if (state.reps === 0) interval = 1;
  else if (state.reps === 1) interval = 6;
  else interval = Math.ceil(state.interval * state.ef);
  const ef = Math.max(1.3, state.ef + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));
  return { reps: state.reps + 1, interval, ef };
}
\`\`\`

:::example Worked example: six reviews of one card
Start with \`{ reps: 0, interval: 0, ef: 2.5 }\` and grades 5, 5, 4, 3, 1, 4:

| Grade | reps | Interval (days) | EF |
|---|---|---|---|
| 5 | 1 | 1 | 2.6 |
| 5 | 2 | 6 | 2.7 |
| 4 | 3 | 17 (6 × 2.7 = 16.2, rounded up) | 2.7 |
| 3 | 4 | 46 (17 × 2.7 = 45.9, rounded up) | 2.56 |
| 1 | 0 | 1 (lapse) | 2.56 |
| 4 | 1 | 1 | 2.56 |

The lapse restarts the intervals, but the card keeps its lowered EF, so future intervals for this card will grow more slowly than for a card that was always easy.
:::

## What the ease factor buys you

Unlike Leitner boxes, SM-2 learns something about each item: easy items drift towards larger EF and longer gaps, difficult ones towards the 1.3 floor. The cost is that it depends on **self-graded** quality, which learners use inconsistently, and that its constants were chosen for one person's flashcard practice in the late 1980s. Newer schedulers fit memory models to review data instead.

:::warning Common mistake
Forgetting the 1.3 floor. Without it, a card graded 3 repeatedly drives EF down until intervals stop growing, or even shrink, so the card is reviewed almost every day forever.
:::

## Real-world application

For a skill-based engine, you can map automatically scored outcomes to a quality grade (for example correct first try = 5, correct after a hint = 3, wrong = 1) and run SM-2 at the skill level. Record that mapping as part of your scheduler's specification, because it changes every interval the learner sees.`,
          keyTerms: [
            {
              term: "E-Factor",
              definition: "SM-2's per-item easiness factor; it starts at 2.5, never goes below 1.3 and multiplies intervals.",
            },
            {
              term: "Quality grade",
              definition: "The 0 to 5 rating of recall used by SM-2 to update the E-Factor.",
            },
            {
              term: "Lapse",
              definition: "A failed review (q < 3 in SM-2) that restarts the item's repetition sequence.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Implement an SM-2-style review",
            prompt: `Implement \`sm2Review(state, q)\` for \`state = { reps, interval, ef }\`, following this course's reading of SM-2:

- If \`q < 3\`: return \`{ reps: 0, interval: 1, ef: state.ef }\`.
- Otherwise the next interval is 1 if \`reps\` is 0, 6 if \`reps\` is 1, else \`Math.ceil(state.interval * state.ef)\` using the **current** EF.
- Then update EF with the SM-2 formula and apply the 1.3 floor. Return \`{ reps: reps + 1, interval, ef }\`.`,
            starter: `function sm2Review(state, q) {
  const ef = state.ef + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  return { reps: state.reps + 1, interval: Math.round(state.interval * ef), ef };
}`,
            solution: `function sm2Review(state, q) {
  if (q < 3) return { reps: 0, interval: 1, ef: state.ef };
  let interval;
  if (state.reps === 0) interval = 1;
  else if (state.reps === 1) interval = 6;
  else interval = Math.ceil(state.interval * state.ef);
  const ef = Math.max(1.3, state.ef + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));
  return { reps: state.reps + 1, interval, ef };
}`,
            tests: [
              {
                name: "first two successful reviews give 1 then 6 days",
                check: "(() => { const a = sm2Review({reps:0,interval:0,ef:2.5}, 5); const b = sm2Review(a, 5); return a.interval === 1 && b.interval === 6 && Math.abs(b.ef - 2.7) < 1e-9; })()",
              },
              {
                name: "worked example sequence",
                check: "(() => { let s = {reps:0,interval:0,ef:2.5}; const iv = []; for (const q of [5,5,4,3,1,4]) { s = sm2Review(s, q); iv.push(s.interval); } return JSON.stringify(iv) === JSON.stringify([1,6,17,46,1,1]) && Math.abs(s.ef - 2.56) < 1e-9; })()",
              },
              {
                name: "lapse keeps EF and restarts",
                check: "(() => { const r = sm2Review({reps:4,interval:46,ef:2.56}, 2); return r.reps === 0 && r.interval === 1 && r.ef === 2.56; })()",
              },
              {
                name: "EF never drops below 1.3",
                check: "Math.abs(sm2Review({reps:1,interval:1,ef:1.35}, 3).ef - 1.3) < 1e-9",
              },
            ],
            hints: [
              "Handle q < 3 first and return early.",
              "Compute the interval from the old state before you compute the new EF.",
              "Wrap the EF formula in Math.max(1.3, ...).",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A card has EF 2.5. What is the change in EF after a response graded q = 3?",
              options: ["−0.32", "+0.10", "−0.14", "0"],
              answer: 2,
              feedback: [
                "That is the change for q = 2, but a q below 3 is a lapse and, in this course's reading, leaves EF unchanged.",
                "That is the change for q = 5.",
                "Correct: 0.1 − 2 × (0.08 + 2 × 0.02) = 0.1 − 0.24 = −0.14.",
                "That is the change for q = 4.",
              ],
              explain: "With 5 − q = 2: 0.1 − 2 × (0.08 + 0.04) = −0.14.",
            },
          ],
          takeaways: [
            "SM-2: EF starts at 2.5 with a floor of 1.3; intervals are 1, 6, then the previous interval times EF, rounded up.",
            "Quality below 3 restarts the repetitions; the primary text says without changing EF.",
            "Implementations resolve ambiguities differently, so document your choices and pin them with tests.",
          ],
          resources: [
            {
              title: "Wozniak, SuperMemo 2 algorithm description",
              url: "https://super-memory.com/english/ol/sm2.htm",
              note: "Primary description of SM-2",
            },
          ],
        },
        {
          id: "next-item-policies",
          title: "Interleaving and next-item policies",
          objectives: [
            "Explain the difference between blocked and interleaved practice",
            "Implement a next-skill policy that blends mastery, prerequisites and interleaving",
            "Make policy tie-breaking deterministic and explainable",
          ],
          body: `You now have the ingredients of a decision model: mastery estimates, a prerequisite graph, item selection and review schedules. A **next-item policy** combines them into one decision. This lesson builds a simple, explainable policy and adds one more ingredient: interleaving.

## Blocked and interleaved practice

In **blocked** practice, a learner does all the problems of one type, then all of another type: AAAA BBBB CCCC. In **interleaved** practice, types are mixed: ABCB CACB. Rohrer and Taylor's 2007 study in *Instructional Science*, "The shuffling of mathematics problems improves learning", compared these arrangements for maths problems and reported that mixing problem types helped learners on a later test. A likely reason is that interleaving forces learners to decide *which* procedure a problem needs, a skill that blocked practice never exercises because the answer is always "the same as the last one".

Interleaving often feels harder and can lower accuracy during practice. That matters for an adaptive engine, because a learner model that sees lower accuracy may conclude that learners are weaker. Interpret practice accuracy under interleaving with care.

## A blended policy

A useful first policy, in plain language:

1. A skill is **eligible** if it is not yet mastered (P(L) below the threshold) and all of its prerequisites are mastered.
2. Among eligible skills, practise the one with the **lowest** P(L), because it has most to gain.
3. To interleave, **avoid repeating the previous skill** if any other skill is eligible.
4. Break ties by skill id, so the policy is deterministic.
5. If no skill is eligible, return nothing: the learner has finished, or is blocked, and a teacher should know.

:::example Worked example: one decision
Synthetic learner \`learner-0042\` has these estimates, with threshold 0.95:

| Skill | P(L) | Prerequisites |
|---|---|---|
| frac-meaning | 0.98 | none |
| frac-equivalent | 0.71 | frac-meaning |
| frac-add-like | 0.55 | frac-meaning |
| frac-add-unlike | 0.12 | frac-equivalent, frac-add-like |

\`frac-meaning\` is mastered, so it is not eligible. \`frac-add-unlike\` has the lowest P(L) but its prerequisites are not mastered, so it is not eligible either. The eligible skills are \`frac-equivalent\` (0.71) and \`frac-add-like\` (0.55). The policy chooses **frac-add-like**. If the previous item was also \`frac-add-like\`, the interleaving rule picks **frac-equivalent** instead.

Reason string for the teacher view: "frac-add-like: lowest estimate (0.55) among skills whose prerequisites are mastered."
:::

\`\`\`javascript
function eligibleSkills(skills, prereqs, pL, threshold) {
  return skills.filter(
    (s) => pL[s] < threshold && (prereqs[s] || []).every((p) => pL[p] >= threshold)
  );
}
\`\`\`

## Adding review

Mastered skills that are **due** for review (from the Leitner or SM-2 schedule) need a place in the policy too. A common pattern is a simple priority rule: if any review is due, serve one review item for every few new-practice items, or serve due reviews first at the start of a session. Whatever you choose, write it down, because the interaction between new practice and review is where policies most often surprise people.

:::warning Common mistake
Encoding priorities as an opaque weighted score, such as \`0.4 * weakness + 0.3 * dueness + 0.3 * novelty\`, and tuning the weights by feel. Weighted scores can be useful, but they are hard to explain and easy to break. Start with ordered rules you can state in a sentence, and move to scores only when you can evaluate them.
:::

## Real-world application

Teachers trust policies they can predict. A short list of ordered rules, each producing a human-readable reason, lets a teacher look at a learner's dashboard and see why the system offered each item, and spot when the domain model is wrong, for example a prerequisite edge that is blocking a capable learner.`,
          keyTerms: [
            {
              term: "Blocked practice",
              definition: "Practising all problems of one type before moving to the next type.",
            },
            {
              term: "Interleaved practice",
              definition: "Mixing problems of different types within a practice session.",
            },
            {
              term: "Eligible skill",
              definition: "A skill that is not yet mastered and whose prerequisites are all mastered.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "A blended next-skill policy",
            prompt: `Implement \`nextSkill(skills, prereqs, pL, threshold, lastSkill)\`:

- \`skills\` is an array of ids, \`prereqs\` maps a skill id to an array of prerequisite ids (missing means none), \`pL\` maps every skill id to its P(L).
- Eligible skills have \`pL < threshold\` and every prerequisite with \`pL >= threshold\`.
- If an eligible skill other than \`lastSkill\` exists, do not choose \`lastSkill\`.
- Among the remaining candidates choose the lowest \`pL\`; break ties by id alphabetically.
- Return \`null\` if no skill is eligible.`,
            starter: `function nextSkill(skills, prereqs, pL, threshold, lastSkill) {
  // Picks the weakest skill, ignoring mastery, prerequisites and interleaving.
  return [...skills].sort((a, b) => pL[a] - pL[b])[0];
}`,
            solution: `function nextSkill(skills, prereqs, pL, threshold, lastSkill) {
  const eligible = skills.filter(
    (s) => pL[s] < threshold && (prereqs[s] || []).every((p) => pL[p] >= threshold)
  );
  if (eligible.length === 0) return null;
  const others = eligible.filter((s) => s !== lastSkill);
  const candidates = others.length > 0 ? others : eligible;
  candidates.sort((a, b) => pL[a] - pL[b] || (a < b ? -1 : a > b ? 1 : 0));
  return candidates[0];
}`,
            tests: [
              {
                name: "chooses the weakest eligible skill",
                check: "nextSkill(['frac-meaning','frac-equivalent','frac-add-like','frac-add-unlike'], {'frac-equivalent':['frac-meaning'],'frac-add-like':['frac-meaning'],'frac-add-unlike':['frac-equivalent','frac-add-like']}, {'frac-meaning':0.98,'frac-equivalent':0.71,'frac-add-like':0.55,'frac-add-unlike':0.12}, 0.95, null) === 'frac-add-like'",
              },
              {
                name: "interleaves away from the last skill",
                check: "nextSkill(['frac-meaning','frac-equivalent','frac-add-like','frac-add-unlike'], {'frac-equivalent':['frac-meaning'],'frac-add-like':['frac-meaning'],'frac-add-unlike':['frac-equivalent','frac-add-like']}, {'frac-meaning':0.98,'frac-equivalent':0.71,'frac-add-like':0.55,'frac-add-unlike':0.12}, 0.95, 'frac-add-like') === 'frac-equivalent'",
              },
              {
                name: "repeats the last skill when it is the only option",
                check: "nextSkill(['a','b'], {b:['a']}, {a:0.4,b:0.1}, 0.95, 'a') === 'a'",
              },
              {
                name: "ties break alphabetically",
                check: "nextSkill(['z','m','q'], {}, {z:0.3,m:0.3,q:0.5}, 0.95, null) === 'm'",
              },
              {
                name: "returns null when nothing is eligible",
                check: "nextSkill(['a','b'], {b:['a']}, {a:0.99,b:0.97}, 0.95, null) === null",
              },
            ],
            hints: [
              "Filter eligible skills first: not mastered, and every prerequisite mastered. Treat a missing prerequisite list as [].",
              "Remove lastSkill only if that leaves at least one candidate.",
              "Sort by pL, then by id with a string comparison, and take the first.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why might accuracy during practice fall when you switch from blocked to interleaved practice, even if learning improves?",
              options: [
                "Blocked practice measures accuracy incorrectly",
                "Interleaving uses harder items than blocked practice does",
                "Interleaving delays feedback until the end of each mixed set",
                "Learners must now choose the method for each problem",
              ],
              answer: 3,
              feedback: [
                "Blocked accuracy is measured correctly but can overstate what learners will do on mixed tests.",
                "The items can be identical; only their order changes.",
                "Feedback is unaffected by order; interleaved items can be marked straight away, just as blocked ones are.",
                "Correct: choosing the strategy is an extra demand, which makes practice harder and lowers in-practice accuracy.",
              ],
              explain: "Interleaving adds the demand of identifying the problem type, so practice feels harder even when later performance benefits.",
            },
          ],
          takeaways: [
            "Interleaving mixes problem types so learners practise choosing the right procedure.",
            "A blended policy: eligible = unmastered with mastered prerequisites; pick the weakest; avoid repeating the last skill.",
            "Make tie-breaking deterministic and produce a human-readable reason for every decision.",
          ],
          resources: [
            {
              title: "Rohrer & Taylor (2007), The shuffling of mathematics problems improves learning",
              url: "https://doi.org/10.1007/s11251-007-9015-8",
              note: "Instructional Science 35, 481–498",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "debug",
            language: "javascript",
            prompt: "This SM-2 update lets intervals collapse for cards graded 3 repeatedly. Click the faulty line.",
            code: `function sm2Review(s, q) {
  if (q < 3) return { reps: 0, interval: 1, ef: s.ef };
  const interval = s.reps === 0 ? 1 : s.reps === 1 ? 6 : Math.ceil(s.interval * s.ef);
  const ef = s.ef + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  return { reps: s.reps + 1, interval, ef };
}`,
            answerLine: 4,
            fix: "  const ef = Math.max(1.3, s.ef + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));",
            explain: "SM-2 never lets EF fall below 1.3. Without the floor, repeated q = 3 grades shrink EF until intervals stop growing.",
          },
          {
            type: "single",
            prompt: "An SM-2 card has reps = 2, interval = 6 and EF = 2.5. It is graded 5. Using this course's reading, what is the next interval?",
            options: ["15 days", "6 days", "16 days", "1 day"],
            answer: 0,
            feedback: [
              "Correct: 6 × 2.5 = 15, using the current EF.",
              "6 days is I(2), already used.",
              "That would use the updated EF of 2.6 (15.6, rounded up). This course uses the current EF.",
              "1 day is for the first repetition or after a lapse.",
            ],
            explain: "For n > 2 the interval is the previous interval times EF: 6 × 2.5 = 15.",
          },
          {
            type: "single",
            prompt: "A Leitner card starts in box 1 on day 0 and is answered correct, correct, correct on its due days (schedule 1, 2, 4, 8, 16). When is it next due?",
            options: ["Day 8", "Day 12", "Day 14", "Day 16"],
            answer: 2,
            feedback: [
              "8 is the length of the latest gap, not the due day. That gap starts on day 6.",
              "This adds 4 and 8 but leaves out the first gap of 2 days.",
              "Correct: day 0 + 2 = 2, then day 2 + 4 = 6, then day 6 + 8 = 14.",
              "16 is the gap for box 5, which the card has not reached, and it is not counted from day 0.",
            ],
            explain: "Day 0 + 2 = 2 (box 2); day 2 + 4 = 6 (box 3); day 6 + 8 = 14 (box 4).",
          },
          {
            type: "multi",
            prompt: "Which rules belong in the blended next-skill policy from this module? Select all that apply.",
            options: [
              "Avoid repeating the previous skill when another is eligible",
              "Only offer skills whose prerequisites are mastered",
              "Always offer the skill with the most items",
              "Prefer the eligible skill with the lowest P(L)",
              "Prefer the eligible skill with the highest P(L)",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Correct: this adds interleaving.",
              "Correct: prerequisites gate eligibility.",
              "Item count is a content property, not a learning need.",
              "Correct: the weakest eligible skill has most to gain.",
              "Highest P(L) offers the skill the learner nearly has; the module's policy is weakest-first, so the lowest P(L) wins.",
            ],
            explain: "Eligibility from mastery and prerequisites, weakest-first, interleaving and deterministic tie-breaking.",
          },
          {
            type: "scenario",
            scenario: "After introducing interleaving, the engine's BKT estimates rise more slowly, and the dashboard shows learners taking more items to reach mastery. A delayed post-test has not been run yet.",
            prompt: "What is the most defensible interpretation?",
            options: [
              "Interleaving harms learning and should be removed immediately",
              "Harder practice slows in-practice progress; run an independent delayed test",
              "Learners are guessing more",
              "The BKT parameters must be degenerate",
            ],
            answer: 1,
            feedback: [
              "That conclusion uses the system's own estimate as the outcome, which is circular.",
              "Correct: slower in-practice progress does not show that learning got worse, because in-practice accuracy and the system's own estimates are not independent measures.",
              "There is no evidence of more guessing; harder practice is a simpler explanation.",
              "Slower rises do not imply G or S above 0.5.",
            ],
            explain: "Judge interleaving by an outcome the system did not produce, such as a delayed mixed test.",
          },
          {
            type: "fill",
            prompt: "In SM-2, every item starts with an E-Factor of ____.",
            accept: ["2.5"],
            explain: "The SM-2 description sets the initial E-Factor of each item to 2.5.",
          },
        ],
      },
    },
    {
      id: "exploration-and-cold-start",
      title: "Exploration, experimentation and cold start",
      summary: "Use bandit-style exploration where it is appropriate, respect the ethical limits of experimenting on learners, and make sensible decisions for new learners and new items.",
      lessons: [
        {
          id: "explore-exploit-bandits",
          title: "Exploration versus exploitation",
          objectives: [
            "Explain the exploration-exploitation trade-off with an educational example",
            "Implement epsilon-greedy selection with a seeded generator",
            "Judge when a bandit approach is appropriate in education",
          ],
          body: `Suppose you have three versions of a hint for the same fractions step, all reviewed by teachers and all reasonable. Which one helps most? You could run a fixed experiment, or you could let the system learn as it goes: mostly show the hint that has worked best so far (**exploit**), but sometimes try the others in case the early data was misleading (**explore**). Balancing those two is the **multi-armed bandit** problem, named after a gambler choosing between slot machines ("one-armed bandits") with unknown payouts.

## Epsilon-greedy

The simplest bandit algorithm is **epsilon-greedy**:

1. Try each option (arm) once, so every arm has some data.
2. On each later round, with probability ε (epsilon) choose an arm at random (explore).
3. Otherwise choose the arm with the highest observed success rate (exploit).

\`\`\`javascript
function chooseArm(arms, epsilon, rng) {
  const untried = arms.findIndex((a) => a.trials === 0);
  if (untried !== -1) return arms[untried].id;
  if (rng() < epsilon) return arms[Math.floor(rng() * arms.length)].id;
  let best = 0;
  for (let i = 1; i < arms.length; i++) {
    if (arms[i].successes / arms[i].trials > arms[best].successes / arms[best].trials) best = i;
  }
  return arms[best].id;
}
\`\`\`

The reward here is "the learner completed the next step correctly after seeing the hint". Choosing that reward is itself a design decision, discussed below.

:::example Worked example: why pure exploitation fails
Simulate three hints whose true success rates are 0.6, 0.7 and 0.4, over 500 rounds, for 50 different seeds (all synthetic). Average number of successes:

| Policy | Mean successes (of 500) |
|---|---|
| Pure greedy after one try each (ε = 0) | 316 |
| ε = 0.1 | 332 |
| ε = 0.3 | 324 |

Pure greedy does worst on average. If the best hint happens to fail on its single first try while a weaker one succeeds, greedy commits to the weaker hint and never learns otherwise. A little exploration fixes this. Too much exploration wastes rounds on hints already known to be weaker. The best ε depends on the number of rounds and the gaps between arms, so treat it as a parameter to evaluate.
:::

Smarter algorithms explore more intelligently. **Upper confidence bound** methods prefer arms whose success rate is still uncertain. **Thompson sampling** picks each arm with the probability that it is the best, given the data so far. **Contextual bandits** let the choice depend on features of the situation, such as the learner's current skill estimate. Clement, Roy, Oudeyer and Lopes (2015), in *Multi-Armed Bandits for Intelligent Tutoring Systems*, used bandit algorithms to choose learning activities based on estimated learning progress.

## When bandits fit education

Bandits suit decisions where:

- **every option is acceptable**: all hint versions are correct and reviewed, so no learner is given something known to be worse;
- **the reward is quick and aligned with learning**: next-step success, not time on the app;
- **the stakes are low**: practice, not assessment that affects grades or progression;
- **the context is stable** enough that "best so far" stays meaningful.

They fit badly when the reward is slow (end-of-term outcomes), when the reward is a proxy that can be gamed (clicks, session length), or when one option means withholding support that is known to help.

:::warning Common mistake
Optimising engagement because it is easy to measure. A bandit rewarded for session length will learn to show whatever keeps learners clicking, which may be the easiest items or the most entertaining hints, not the ones that teach. The algorithm will optimise exactly the reward you give it, so choose the reward as carefully as you would choose a test.
:::

## A realistic first bandit

A realistic first use in a practice engine is choosing between two or three teacher-approved explanations or hint wordings for the same step, with a floor on quality, a dashboard showing allocation and results, and a teacher's ability to switch it off. The next lesson covers the ethical safeguards that should surround even this low-risk use.`,
          keyTerms: [
            {
              term: "Exploration",
              definition: "Choosing an option to learn more about it, even if it does not currently look best.",
            },
            {
              term: "Exploitation",
              definition: "Choosing the option that currently looks best.",
            },
            {
              term: "Epsilon-greedy",
              definition: "A bandit rule that explores at random with probability ε and otherwise picks the best observed option.",
            },
            {
              term: "Thompson sampling",
              definition: "A bandit rule that chooses each option with the probability that it is the best given current data.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Epsilon-greedy with a seeded generator",
            prompt: `\`mulberry32\` is provided. Implement \`chooseArm(arms, epsilon, rng)\` where \`arms\` is an array of \`{ id, successes, trials }\`:

1. If any arm has \`trials === 0\`, return the id of the first such arm (do not call \`rng\`).
2. Otherwise call \`rng()\` once. If the value is below \`epsilon\`, call \`rng()\` again and return \`arms[Math.floor(value * arms.length)].id\`.
3. Otherwise return the id of the arm with the highest \`successes / trials\`; ties go to the earliest arm.

Use \`rng\` in exactly this order so your choices match the tests.`,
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

function chooseArm(arms, epsilon, rng) {
  // Always exploits, even before every arm has been tried.
  let best = 0;
  for (let i = 1; i < arms.length; i++) {
    if (arms[i].successes > arms[best].successes) best = i;
  }
  return arms[best].id;
}`,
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

function chooseArm(arms, epsilon, rng) {
  const untried = arms.findIndex((a) => a.trials === 0);
  if (untried !== -1) return arms[untried].id;
  if (rng() < epsilon) return arms[Math.floor(rng() * arms.length)].id;
  let best = 0;
  for (let i = 1; i < arms.length; i++) {
    if (arms[i].successes / arms[i].trials > arms[best].successes / arms[best].trials) best = i;
  }
  return arms[best].id;
}`,
            tests: [
              {
                name: "tries an untried arm first",
                check: "chooseArm([{id:'a',successes:5,trials:5},{id:'b',successes:0,trials:0}], 0, mulberry32(1)) === 'b'",
              },
              {
                name: "with epsilon 0, picks the best success rate, not the most successes",
                check: "chooseArm([{id:'a',successes:30,trials:100},{id:'b',successes:9,trials:10}], 0, mulberry32(1)) === 'b'",
              },
              {
                name: "matches the reference choices for seed 5",
                check: "(() => { const arms = [{id:'hint-a',successes:30,trials:50},{id:'hint-b',successes:36,trials:50},{id:'hint-c',successes:20,trials:50}]; const rng = mulberry32(5); const picks = []; for (let i = 0; i < 8; i++) picks.push(chooseArm(arms, 0.5, rng)); return JSON.stringify(picks) === JSON.stringify(['hint-b','hint-b','hint-b','hint-b','hint-b','hint-c','hint-c','hint-b']); })()",
              },
              {
                name: "with epsilon 1, every arm is eventually explored",
                check: "(() => { const arms = [{id:'x',successes:1,trials:2},{id:'y',successes:1,trials:2},{id:'z',successes:2,trials:2}]; const rng = mulberry32(9); const seen = new Set(); for (let i = 0; i < 60; i++) seen.add(chooseArm(arms, 1, rng)); return seen.size === 3; })()",
              },
            ],
            hints: [
              "Use findIndex to look for an arm with zero trials before touching rng.",
              "Call rng() once to decide whether to explore, and a second time only to pick the random arm.",
              "Compare success rates (successes / trials), with a strict > so earlier arms win ties.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which decision is the best fit for a bandit approach in a practice engine?",
              options: [
                "Choosing whether to show any hints at all to a class before an exam",
                "Choosing pass or fail marks for a graded assessment",
                "Picking one of three approved hint wordings by next-step success",
                "Choosing items to maximise time spent in the app",
              ],
              answer: 2,
              feedback: [
                "Withholding support before an exam is high stakes and not a choice between acceptable options.",
                "Assessment decisions must not be randomised for optimisation.",
                "Correct: every option is acceptable, the reward is quick and aligned with learning, and stakes are low.",
                "Time in app is a gameable proxy, not learning.",
              ],
              explain: "Bandits suit low-stakes choices among acceptable options with a quick reward that reflects learning.",
            },
          ],
          takeaways: [
            "Bandits balance exploring uncertain options against exploiting the best so far.",
            "Pure greedy can lock onto a weaker option; some exploration usually helps.",
            "Use bandits only among acceptable options, with a quick, learning-aligned reward and low stakes.",
          ],
          resources: [
            {
              title: "Multi-armed bandit (Wikipedia)",
              url: "https://en.wikipedia.org/wiki/Multi-armed_bandit",
              note: "Epsilon-greedy, UCB and Thompson sampling",
            },
          ],
        },
        {
          id: "experimenting-on-learners",
          title: "The ethics of experimenting on learners",
          objectives: [
            "Distinguish low-risk optimisation from research that needs ethics review and consent",
            "Specify safeguards for any live experiment: quality floor, stopping rules and monitoring",
            "Recognise experiments that should not be run",
          ],
          body: `Every adaptive system experiments in a loose sense: it acts on uncertain estimates and learns from what happens. Bandits and A/B tests make that experimentation deliberate. When the subjects are learners, often children, who did not choose to be in your study and cannot easily leave the course, you need clear lines.

## Three kinds of change

It helps to sort proposed experiments into three groups.

**Low-risk optimisation.** Choosing among options that are all acceptable, for low-stakes practice, with quick and learning-aligned outcomes. Examples: two reviewed wordings of a hint, or the order of two equivalent practice sets. These still need safeguards and transparency, but they are close to ordinary product quality work.

**Research.** Studies that compare substantially different approaches, run over long periods, collect additional data, involve outcomes that matter to learners, or are intended to produce generalisable knowledge, for example for publication. These normally need review by an ethics committee (in some countries an institutional review board), informed consent from learners or, for children, from parents with the child's assent, and the agreement of the school or institution. The exact legal and institutional requirements vary by country and organisation, so involve the people responsible for them early.

**Do not run.** Experiments that knowingly give some learners something expected to be worse in a way that matters, especially near high-stakes events; that deceive learners about assessment; or that cannot be stopped when harm appears.

## Equipoise

A useful test is **equipoise**: you can only justify randomly assigning learners to options if you genuinely do not know which is better. If you already have good reason to believe one option is worse, assigning learners to it is not an experiment, it is a choice to disadvantage them.

## Safeguards for any live experiment

1. **Quality floor.** Every option must be reviewed and acceptable on its own. Exploration can never mean "too hard to attempt" or "no support at all".
2. **Stopping rules.** Decide in advance what result, or what sign of harm, ends the experiment, and who can stop it. Teachers should be able to opt a class out immediately.
3. **Subgroup monitoring.** Check outcomes for groups of learners separately, not just the average, so an option that helps most learners but harms some is noticed.
4. **Minimal data.** Collect only what the decision needs. An experiment is not a reason to start logging new personal data.
5. **Transparency.** Tell learners, parents and teachers, in plain language, that the product tests alternatives and how, and record which variant each learner saw.
6. **No high stakes.** Do not vary anything that affects grades, progression or certification.

:::example Worked example: reviewing a proposal
A product manager proposes: "For the next term, randomly assign half the classes to a version where the engine stops practice at P(L) = 0.85 instead of 0.95, to see if learners finish the unit sooner without doing worse on the end-of-unit test."

- *Is there equipoise?* Plausibly: neither threshold is known to be better for this population.
- *Stakes?* The end-of-unit test contributes to reported grades, so the outcome matters to learners.
- *Duration and purpose?* A whole term, comparing two policies, with results likely to be shared.

Verdict: this is research. It needs ethics review, information for families, school agreement, a plan for monitoring subgroups, and a stopping rule (for example, pausing if one arm's mid-unit check results fall clearly behind). It might also be redesigned so that the outcome is a separate, low-stakes delayed quiz rather than the graded test.
:::

:::warning Common mistake
Assuming that because the platform's terms of service mention "improving our services", any experiment is covered. Terms of service do not give you the ethical or, in many settings, the legal basis to run research on learners. Ask whether the people affected would reasonably expect this, and get proper review when in doubt.
:::

## Keep an experiment register

Write an **experiment register** for your prototype: each live comparison, its options, its reward, its safeguards, who approved it and when it ends. It costs little, makes audits straightforward, and is the first thing a school or ethics committee will want to see. Designing the full pilot study around an adaptive tool, including consent and outcome measures, is covered in [Build an Educational Tool Pilot](#/course/build-an-educational-tool-pilot).`,
          keyTerms: [
            {
              term: "Equipoise",
              definition: "Genuine uncertainty about which option is better, required before randomly assigning people to options.",
            },
            {
              term: "Stopping rule",
              definition: "A pre-agreed condition under which an experiment is stopped, such as evidence of harm.",
            },
            {
              term: "Experiment register",
              definition: "A record of each live comparison, its options, safeguards, approval and end date.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Optimisation, research or do not run?",
            prompt: "Classify each proposed experiment in a school fractions practice engine.",
            categories: [
              "Low-risk optimisation with safeguards",
              "Research: needs ethics review and consent",
              "Do not run",
            ],
            items: [
              {
                text: "A bandit chooses between two teacher-reviewed wordings of the same hint, rewarded by next-step success",
                category: "Low-risk optimisation with safeguards",
              },
              {
                text: "Randomising the order of two equivalent practice sets within a lesson",
                category: "Low-risk optimisation with safeguards",
              },
              {
                text: "Comparing the adaptive policy with a fixed sequence across classes for a term, with a delayed post-test and a planned publication",
                category: "Research: needs ethics review and consent",
              },
              {
                text: "Recording learners thinking aloud while they use the engine, to study misconceptions",
                category: "Research: needs ethics review and consent",
              },
              {
                text: "Turning off all hints for half the learners in the fortnight before a graded exam to measure the value of hints",
                category: "Do not run",
              },
              {
                text: "Secretly using a lower mastery threshold for some learners on a certification assessment",
                category: "Do not run",
              },
              {
                text: "Exploring difficulty by repeatedly giving some learners items far beyond their level, with no floor or stopping rule",
                category: "Do not run",
              },
            ],
            explain: "Low-risk optimisation chooses among acceptable options in low-stakes practice. Long comparisons, new data collection and generalisable aims make a study research. Withholding known support before high-stakes events, deception in assessment, and exploration with no quality floor should not be run.",
          },
          check: [
            {
              type: "single",
              prompt: "What does equipoise require before you randomly assign learners to two versions?",
              options: [
                "That both versions have the same number of items",
                "That the experiment runs for at least a term",
                "That learners do not know they are in an experiment",
                "Genuine uncertainty about which version is better",
              ],
              answer: 3,
              feedback: [
                "Item counts are unrelated to equipoise.",
                "Duration is unrelated to equipoise.",
                "Equipoise is about knowledge of the options, and transparency is a separate safeguard.",
                "Correct: if you believe one is worse, assigning learners to it is a choice to disadvantage them.",
              ],
              explain: "Equipoise means genuine uncertainty about which option is better.",
            },
          ],
          takeaways: [
            "Sort proposed experiments into low-risk optimisation, research needing review and consent, and do not run.",
            "Randomise only under equipoise, with a quality floor, stopping rules, subgroup monitoring and transparency.",
            "Never vary anything that affects grades, progression or certification.",
          ],
        },
        {
          id: "cold-start",
          title: "Cold start for new learners, items and skills",
          objectives: [
            "Choose priors for new learners without using demographic proxies",
            "Implement an Elo update whose step size shrinks with the number of answers",
            "Plan calibration of new items in low-stakes practice",
          ],
          body: `An adaptive system's first decisions about a new learner are made with almost no evidence. The same is true for a new item, or a whole new skill added to the domain. This is the **cold-start** problem, and handling it well matters, because first impressions shape what the learner sees next.

## New learners

Options, roughly from least to most informative:

1. **Population prior.** Start every learner with the population values: P(L0) from your BKT fit, or θ = 0 on your Elo scale. Simple and fair, but the first few decisions will be poor for learners far from average.
2. **Short placement.** A few items spanning the difficulty range, chosen to be informative, before practice starts. Placement should be short and low-stakes, and the learner should know what it is for.
3. **Teacher or self-report as a soft prior.** "This class has already covered equivalent fractions" is valuable information, provided it only nudges the prior and evidence can quickly override it.

What *not* to use: demographic attributes such as postcode, gender or first language as proxies for ability. They encode group averages into individual predictions, so two learners with identical answers get different estimates and different practice. That is unfair, it can become self-fulfilling (fewer advanced items means fewer chances to show ability), and it uses personal data the decision does not need.

## Shrinking step sizes

With Elo, a natural cold-start tool is a **step size that shrinks with experience**. Pelánek's 2016 survey and Nižnan, Pelánek and Řihák (EDM 2015) describe uncertainty functions of the form:

\`\`\`text
K(n) = alpha / (1 + beta * n)
\`\`\`

where *n* is how many answers the learner (or item) has had so far. New learners and new items move quickly towards their right level; established ratings become stable. The values of α and β should be chosen by evaluating predictions on your own data. The examples below use α = 1 and β = 0.5 purely for illustration.

\`\`\`javascript
function uncertaintyK(n, alpha, beta) {
  return alpha / (1 + beta * n);
}
\`\`\`

:::example Worked example: a new learner meets an established item
New learner \`learner-0420\` has θ = 0 and *n* = 0. Item \`frac-cmp-04\` has *d* = 0.5 and has been answered 40 times.

- Learner step: K(0) = 1 / (1 + 0) = 1.0. Item step: K(40) = 1 / (1 + 20) ≈ 0.048.
- P(correct) = 1 / (1 + e^0.5) ≈ 0.378. The learner answers correctly, so the surprise is ≈ 0.622.
- New θ ≈ 0 + 1.0 × 0.622 = **0.622**. New *d* ≈ 0.5 − 0.048 × 0.622 = **0.470**.

The learner's rating moves a lot, because we knew almost nothing about them; the item barely moves, because 40 earlier answers already pin it down. With a fixed K, a single new learner's lucky answer would shift a well-established item as much as it shifts the learner.
:::

## New items

A new item has no difficulty estimate. Useful steps:

- Ask the author for a **difficulty estimate** (easy, medium, hard mapped to rough *d* values) as a prior.
- Give it a **large initial step size**, so it moves quickly.
- **Calibrate in low-stakes practice**: serve it to learners whose estimates are already stable, and do not let it drive mastery decisions until it has enough answers.
- Watch for items whose estimates move wildly or whose discrimination looks negative; they may be flawed.

## New skills

A new KC needs BKT parameters before any data exists. Start from the parameters of similar skills, with P(G) set from the item format, and mark the skill as provisional in teacher dashboards until enough data allows a fit that passes the plausibility gate from Module 4.

:::warning Common mistake
Letting cold-start guesses become permanent. Priors should be overwhelmed by evidence. If your step size shrinks too fast, or a placement result is never revisited, a learner who had a bad first day can be stuck with easy items for weeks. Check how many answers it takes for evidence to dominate the prior.
:::`,
          keyTerms: [
            {
              term: "Cold start",
              definition: "Making decisions about a new learner, item or skill before there is evidence about it.",
            },
            {
              term: "Population prior",
              definition: "Starting every new learner with the average values for the population.",
            },
            {
              term: "Uncertainty function",
              definition: "A step size that decreases with the number of answers, such as alpha / (1 + beta × n).",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Elo with experience-based step sizes",
            prompt: `Implement:

1. \`uncertaintyK(n, alpha, beta)\` returning \`alpha / (1 + beta * n)\`.
2. \`eloStep(learner, item, correct, alpha, beta)\` where \`learner = { theta, n }\` and \`item = { d, n }\`. Use the base-*e* logistic expected score. Update \`theta\` with the learner's own K (from \`learner.n\`) and \`d\` with the item's own K (from \`item.n\`), in opposite directions. Return \`{ learner, item }\` as **new** objects with each \`n\` increased by 1.`,
            starter: `function uncertaintyK(n, alpha, beta) {
  return alpha;
}

function eloStep(learner, item, correct, alpha, beta) {
  const p = 1 / (1 + Math.exp(-(learner.theta - item.d)));
  const surprise = (correct ? 1 : 0) - p;
  const K = uncertaintyK(learner.n, alpha, beta);
  return {
    learner: { theta: learner.theta + K * surprise, n: learner.n },
    item: { d: item.d - K * surprise, n: item.n },
  };
}`,
            solution: `function uncertaintyK(n, alpha, beta) {
  return alpha / (1 + beta * n);
}

function eloStep(learner, item, correct, alpha, beta) {
  const p = 1 / (1 + Math.exp(-(learner.theta - item.d)));
  const surprise = (correct ? 1 : 0) - p;
  return {
    learner: { theta: learner.theta + uncertaintyK(learner.n, alpha, beta) * surprise, n: learner.n + 1 },
    item: { d: item.d - uncertaintyK(item.n, alpha, beta) * surprise, n: item.n + 1 },
  };
}`,
            tests: [
              {
                name: "step size shrinks with n",
                check: "uncertaintyK(0, 1, 0.5) === 1 && Math.abs(uncertaintyK(40, 1, 0.5) - 1/21) < 1e-12 && Math.abs(uncertaintyK(4, 0.8, 0.25) - 0.4) < 1e-12",
              },
              {
                name: "worked example values",
                check: "(() => { const r = eloStep({theta:0,n:0}, {d:0.5,n:40}, true, 1, 0.5); return Math.abs(r.learner.theta - 0.6225) < 1e-4 && Math.abs(r.item.d - 0.4704) < 1e-4; })()",
              },
              {
                name: "counts increase and inputs are not mutated",
                check: "(() => { const L = {theta:0,n:3}; const I = {d:0,n:7}; const r = eloStep(L, I, false, 1, 0.5); return r.learner.n === 4 && r.item.n === 8 && L.n === 3 && I.n === 7; })()",
              },
              {
                name: "a placement sequence matches reference values",
                check: "(() => { let L = {theta:0,n:0}; const items = [{d:-1,n:50},{d:0,n:50},{d:1,n:50},{d:0.5,n:50}]; const resp = [true,true,false,true]; for (let i = 0; i < 4; i++) L = eloStep(L, items[i], resp[i], 1, 0.5).learner; return Math.abs(L.theta - 0.5759) < 1e-4; })()",
              },
            ],
            hints: [
              "Compute the surprise once, then use two different K values: one from learner.n and one from item.n.",
              "Build and return new objects; do not assign to learner.theta or item.d.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A team proposes initialising each new learner's ability from the average ability of previous learners in the same postcode, to \"start them at the right level\".",
              prompt: "What is the strongest objection?",
              options: [
                "It gives individuals a group average and uses unneeded personal data",
                "Averages cannot be computed reliably for postcodes with few learners",
                "Learners move house, so the postcode on record may be out of date",
                "It would make the Elo step size too large for the first few answers",
              ],
              answer: 0,
              feedback: [
                "Correct: two learners with identical answers would get different practice. It also risks self-fulfilling low expectations and breaks data minimisation.",
                "Small groups are a technical detail; the approach is wrong even with large groups.",
                "Data freshness is a minor issue compared with fairness.",
                "Step size and prior are separate choices.",
              ],
              explain: "Use population priors, short placement or teacher input, not demographic proxies.",
            },
          ],
          takeaways: [
            "Start new learners with a population prior, short placement or teacher input, never demographic proxies.",
            "A step size of the form alpha / (1 + beta × n) lets new learners and items move fast and established ones settle.",
            "Calibrate new items in low-stakes practice and make sure evidence soon outweighs any prior.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "In a simulation, a pure greedy policy (try each arm once, then always exploit) earns fewer successes on average than epsilon-greedy with ε = 0.1. Why?",
            options: [
              "Epsilon-greedy always picks the best arm",
              "An unlucky first try can make the best arm look bad, and greedy never revisits it",
              "Greedy explores too much",
              "Greedy uses a different reward",
            ],
            answer: 1,
            feedback: [
              "Epsilon-greedy picks at random ε of the time, including weaker arms.",
              "Correct: without exploration, early noise becomes a permanent decision.",
              "Greedy does no exploration after the first round.",
              "Both use the same reward in the comparison.",
            ],
            explain: "Exploration protects against committing early to an arm that only looked better by chance.",
          },
          {
            type: "multi",
            prompt: "Which conditions make a bandit approach appropriate in education? Select all that apply.",
            options: [
              "The decision affects final grades",
              "Stakes are low, such as practice",
              "The reward is session length",
              "Every option is reviewed and acceptable",
              "The reward is quick and reflects learning",
            ],
            answers: [1, 3, 4],
            feedback: [
              "Graded decisions must not be randomised for optimisation.",
              "Correct: low stakes limit the cost of exploration.",
              "Session length is a gameable engagement proxy.",
              "Correct: exploration must never mean giving an unacceptable option.",
              "Correct: slow or misaligned rewards defeat the purpose.",
            ],
            explain: "Bandits fit low-stakes choices among acceptable options with quick, learning-aligned rewards.",
          },
          {
            type: "code",
            language: "javascript",
            prompt: "Complete the uncertainty function so the step size shrinks as the number of answers n grows.",
            code: "const K = alpha / (1 + beta * ____);",
            accept: ["n"],
            explain: "K(n) = alpha / (1 + beta × n): with more answers, n grows and K shrinks.",
          },
          {
            type: "scenario",
            scenario: "A product team wants to randomise two mastery thresholds across schools for a full term and publish the results. They say parental consent is unnecessary because the terms of service mention \"improving our services\".",
            prompt: "What is the best response?",
            options: [
              "Proceed, but tell teachers and parents only once the term is over, so the results are not affected",
              "Proceed, because parents accepted the terms of service and both thresholds seem reasonable",
              "Treat it as research: seek ethics review, school agreement and consent, and set stopping rules",
              "Cancel it, and rule out any future experiment that gives learners different versions",
            ],
            answer: 2,
            feedback: [
              "Concealment removes the ability to opt out or stop harm.",
              "Generic terms of service are not an ethical basis for research on learners.",
              "Correct: a term-long policy comparison aimed at publication is research.",
              "Low-risk optimisation and properly reviewed research can both be appropriate.",
            ],
            explain: "Long comparisons intended to produce generalisable knowledge need ethics review, consent and safeguards.",
          },
          {
            type: "fill",
            prompt: "Genuine uncertainty about which of two options is better, required before randomly assigning learners to them, is called ____.",
            accept: ["equipoise", "clinical equipoise"],
            explain: "Equipoise is the ethical precondition for randomisation.",
          },
          {
            type: "short",
            prompt: "Explain why an established item should move less than a new learner after one answer, and how a shrinking step size achieves this.",
            modelAnswer: "An established item's difficulty is already supported by many answers, so one more answer adds little information, while a new learner's rating is mostly prior and the answer is very informative. Using K(n) = alpha / (1 + beta × n) separately for learner and item gives the new learner a large step and the item a small one.",
            keyPoints: [
              "Information already accumulated differs",
              "Separate counts n for learner and item",
              "K decreases as n grows",
            ],
          },
        ],
      },
    },
    {
      id: "evaluation-and-simulation",
      title: "Evaluating adaptive systems offline",
      summary: "Generate synthetic learners with seeded randomness, score learner models with log loss, compare policies by simulation and recognise where simulation stops being evidence.",
      lessons: [
        {
          id: "synthetic-learner-simulation",
          title: "Simulating synthetic learners",
          objectives: [
            "Implement a generative synthetic learner with a hidden knowledge state",
            "Check a simulator against the model's analytical predictions",
            "Explain why synthetic learners, not real learner data, belong in early prototypes",
          ],
          body: `To compare policies before any real learner sees them, you need learners you can run thousands of times: **synthetic learners**, generated by a program. They let you test code paths, find bugs, tune thresholds and estimate trade-offs, with no privacy risk and no learner harmed by a bad policy. All learner data in this course, and in your capstone, is synthetic.

## A generative learner

A **generative** model produces data, rather than only scoring it. BKT can be run generatively. Each synthetic learner has a hidden state you *can* see, because you created it:

1. Start known with probability P(L0).
2. For each item: answer correctly with probability 1 − S if known, or G if not.
3. After each item, if not yet known, become known with probability T.

\`\`\`javascript
function simulateLearner(p, nItems, rng) {
  let known = rng() < p.pL0;
  const responses = [];
  const states = [];
  for (let i = 0; i < nItems; i++) {
    states.push(known); // the state at the time of answering
    responses.push(rng() < (known ? 1 - p.pS : p.pG));
    if (!known) known = rng() < p.pT;
  }
  return { responses, states };
}
\`\`\`

Keeping the hidden \`states\` is what makes simulation powerful: you can ask "was this learner *actually* in the learned state when the policy stopped?", a question you can never answer directly for real learners.

## Check the simulator before trusting it

A simulator is code, and code has bugs. Compare it with something you can calculate independently. For BKT, the average P(correct) at the *k*-th opportunity (counting from 0) is:

\`\`\`text
P(correct at k) = (1 - S) - (1 - S - G) * (1 - L0) * (1 - T)^k
\`\`\`

:::example Worked example: validating the simulator
With P(L0) = 0.3, T = 0.1, G = 0.2, S = 0.1, theory predicts 0.410 for the first item and 0.579 for the fifth (*k* = 4). Simulating 2,000 five-item learners from one generator seeded with 99 gave 0.4215 for the first item and 0.5885 for the fifth. Both are within about 0.01, which is the size of sampling error you expect with 2,000 learners. A bug, such as applying the transition before the answer, would shift the first-item accuracy noticeably above 0.41.
:::

## Making learners more varied

Real learners differ. Shared parameters make every synthetic learner a copy of the average. Useful extensions:

- **Heterogeneous learners**: draw each learner's P(L0) and T from a distribution, so some arrive knowing more and some learn slowly.
- **Item variation**: give items different difficulties, so that guess and slip depend on the item.
- **Forgetting**: let known learners return to unknown with a small probability between sessions.
- **Disengagement**: let some learners answer at random for a while, as tired or distracted learners do.

Each extension is a hypothesis about real learners. Add them because they test something your policy could get wrong, not to make the simulation look realistic.

:::warning Common mistake
Using real learners' records as "test data" for a prototype because they are easier to obtain than designing a simulator. Real records are personal data: using them needs a lawful basis, minimisation and protection, which is the subject of [Privacy-Aware Learning Analytics](#/course/privacy-aware-learning-analytics). For building and debugging a prototype, synthetic learners are safer and more useful, because you control and can see their true state.
:::

## Other uses of a simulator

Teams use simulation to choose thresholds, check that a policy never gets stuck (for example, a learner with very low T who is never allowed to move on and never flagged to a teacher), and produce test fixtures for the decision service. Keep the simulator, its seeds and its parameters in version control next to the policy, so every claim in your design document can be regenerated.`,
          keyTerms: [
            {
              term: "Synthetic learner",
              definition: "A simulated learner generated by a program, with a hidden state the designer can inspect.",
            },
            {
              term: "Generative model",
              definition: "A model that can produce data, such as answer sequences, rather than only scoring it.",
            },
            {
              term: "Sampling error",
              definition: "Random variation in a simulated or measured average that shrinks as the sample grows.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "A generative BKT learner",
            prompt: `\`mulberry32\` is provided. Implement \`simulateLearner(p, nItems, rng)\` returning \`{ responses, states }\`. Use \`rng\` in exactly this order:

1. Once at the start: the learner is known if \`rng() < p.pL0\`.
2. For each item: record the current state in \`states\`, then the response is correct if \`rng() < (known ? 1 - p.pS : p.pG)\`.
3. Then, only if not known: becomes known if \`rng() < p.pT\`.`,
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

function simulateLearner(p, nItems, rng) {
  const responses = [];
  const states = [];
  for (let i = 0; i < nItems; i++) {
    responses.push(rng() < 0.5);
    states.push(false);
  }
  return { responses, states };
}`,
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

function simulateLearner(p, nItems, rng) {
  let known = rng() < p.pL0;
  const responses = [];
  const states = [];
  for (let i = 0; i < nItems; i++) {
    states.push(known);
    responses.push(rng() < (known ? 1 - p.pS : p.pG));
    if (!known) known = rng() < p.pT;
  }
  return { responses, states };
}`,
            tests: [
              {
                name: "matches the reference learner for seed 12",
                check: "JSON.stringify(simulateLearner({pL0:0.3,pT:0.1,pG:0.2,pS:0.1}, 8, mulberry32(12)).responses) === JSON.stringify([true,true,false,true,true,true,true,true])",
              },
              {
                name: "a learner who never knows and never guesses is always wrong",
                check: "simulateLearner({pL0:0,pT:0,pG:0,pS:0.1}, 6, mulberry32(3)).responses.every(r => r === false)",
              },
              {
                name: "a known learner who never slips is always right",
                check: "(() => { const s = simulateLearner({pL0:1,pT:0,pG:0.2,pS:0}, 6, mulberry32(3)); return s.responses.every(r => r) && s.states.every(k => k); })()",
              },
              {
                name: "first-item accuracy is close to the theoretical 0.41",
                check: "(() => { const rng = mulberry32(99); let c = 0; for (let i = 0; i < 2000; i++) if (simulateLearner({pL0:0.3,pT:0.1,pG:0.2,pS:0.1}, 1, rng).responses[0]) c++; return Math.abs(c / 2000 - 0.41) < 0.03; })()",
              },
            ],
            hints: [
              "Draw the initial state once, before the loop.",
              "Push the state before drawing the response, so states[i] is the state at the time of answer i.",
              "Only draw the learning transition when the learner is not yet known.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "What can you measure with synthetic learners that you can never measure directly with real learners?",
              options: [
                "How many items the policy served",
                "How long the code takes to run",
                "The log loss of the learner model",
                "The learner's true hidden state",
              ],
              answer: 3,
              feedback: [
                "Item counts can be measured for real learners too.",
                "Run time is measurable anywhere.",
                "Log loss can be computed on real responses.",
                "Correct: the simulator knows whether each learner was really in the learned state when the policy stopped, because it created that state.",
              ],
              explain: "Synthetic learners expose their true hidden state, so you can check mastery decisions against the truth.",
            },
          ],
          takeaways: [
            "Run BKT generatively to create synthetic learners whose true state you can inspect.",
            "Validate the simulator against analytical predictions before trusting its results.",
            "Add heterogeneity, item variation or forgetting to test specific ways a policy could fail.",
          ],
        },
        {
          id: "learner-model-metrics",
          title: "Measuring learner-model predictions",
          objectives: [
            "Calculate log loss and Brier score for probabilistic predictions",
            "Generate honest next-answer predictions using only earlier answers",
            "Compare a model with a baseline on a learner-level train/test split",
          ],
          body: `A learner model makes a prediction before every answer: "P(correct) = 0.68". You can check those predictions against what learners actually did. This evaluates the **learner model** on its own, separately from the policy that uses it.

## Predict before you peek

The prediction for answer *i* must use only answers 0 to *i* − 1. With BKT, that means taking P(correct) from the current P(L) **before** updating on answer *i*:

\`\`\`javascript
function bktPredictions(responses, p) {
  const preds = [];
  let pL = p.pL0;
  for (const r of responses) {
    preds.push(pL * (1 - p.pS) + (1 - pL) * p.pG); // predict first
    pL = bktUpdate(pL, r, p);                       // then learn from the answer
  }
  return preds;
}
\`\`\`

Updating first and predicting second leaks the answer into its own prediction and makes any model look excellent.

## Metrics for probabilities

**Accuracy** (threshold predictions at 0.5 and count matches) throws away the probability. A model that says 0.51 and one that says 0.99 get the same credit. Two better metrics:

- **Log loss** (cross-entropy): the average of −ln(*p*) for correct answers and −ln(1 − *p*) for incorrect ones. It punishes confident wrong predictions heavily. A prediction of 0.5 always costs ln 2 ≈ 0.693. Lower is better. Clip predictions to [ε, 1 − ε] so a prediction of exactly 0 or 1 cannot produce infinity.
- **Brier score**: the mean squared difference between the prediction and the outcome (1 or 0). Also lower is better, bounded between 0 and 1, and less harsh on confident mistakes.

**AUC** (area under the ROC curve) is also common in learner-modelling papers. It measures how well predictions *rank* correct answers above incorrect ones, but it ignores whether the probabilities are well calibrated, which matters when you use P(L) for decisions.

:::example Worked example: scoring three predictions
Predictions 0.9, 0.2, 0.7 for outcomes correct, incorrect, incorrect.

- Log loss: (−ln 0.9 − ln 0.8 − ln 0.3) / 3 = (0.105 + 0.223 + 1.204) / 3 = **0.511**. The confident wrong prediction (0.7 for an incorrect answer) contributes most.
- Brier: ((0.1)² + (0.2)² + (0.7)²) / 3 = (0.01 + 0.04 + 0.49) / 3 = **0.180**.
:::

## Always compare with a baseline

A log loss of 0.54 means nothing on its own. Compare with simple baselines:

- **Constant**: predict the overall training accuracy for every answer.
- **Per-item**: predict each item's training accuracy.
- **Previous rule**: if you are replacing a mastery rule, turn its state into a probability (for example, recent accuracy) and score it the same way.

## Split by learner

Split data into training and test sets **by learner**, not by row. If the same learner's answers appear in both, the model can effectively memorise that learner, and test scores will be optimistic for new learners, which is exactly who the deployed model will meet.

On 300 synthetic learners with 10 items each (seed 2024), a split of 200 training and 100 test learners gave:

| Model | Log loss | Brier |
|---|---|---|
| Constant (training accuracy 0.597) | 0.668 | 0.237 |
| BKT with the generating parameters | 0.538 | 0.181 |

BKT beats the baseline, but notice the caveat in the table: it used the *true* parameters that generated the data. A BKT model fitted on the training learners would do somewhat worse, and on real learners, whose behaviour is not generated by BKT, the gap could be smaller still.

:::warning Common mistake
Reporting only accuracy at 0.5. In practice, many skills have high base rates of correct answers, so a model that always predicts "correct" can score well on accuracy while being useless for decisions. Use log loss or Brier, and a baseline.
:::

## Real-world application

Before you switch learner models in production, run both on the same held-out learners, compare log loss against the baseline, and check per-skill results: a model that is better on average can be much worse on a few skills, often the ones with thin item coverage or degenerate parameters.`,
          keyTerms: [
            {
              term: "Log loss",
              definition: "Average negative log probability assigned to observed outcomes; lower is better and confident errors are penalised heavily.",
            },
            {
              term: "Brier score",
              definition: "Mean squared difference between predicted probability and the 0/1 outcome.",
            },
            {
              term: "Learner-level split",
              definition: "Putting all of a learner's data in either the training or the test set, never both.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Score a learner model",
            prompt: `\`bktUpdate\` is provided. Implement:

1. \`logLoss(preds, outcomes)\`: mean log loss with predictions clipped to [1e-15, 1 − 1e-15]. \`outcomes\` are booleans.
2. \`brierScore(preds, outcomes)\`: mean squared error between prediction and outcome (1 or 0).
3. \`bktPredictions(responses, p)\`: P(correct) before each response, updating with \`bktUpdate\` after each one.`,
            starter: `function bktUpdate(pL, correct, p) {
  const posterior = correct
    ? (pL * (1 - p.pS)) / (pL * (1 - p.pS) + (1 - pL) * p.pG)
    : (pL * p.pS) / (pL * p.pS + (1 - pL) * (1 - p.pG));
  return posterior + (1 - posterior) * p.pT;
}

function logLoss(preds, outcomes) {
  return 0;
}

function brierScore(preds, outcomes) {
  return 0;
}

function bktPredictions(responses, p) {
  let pL = p.pL0;
  return responses.map((r) => {
    pL = bktUpdate(pL, r, p);
    return pL * (1 - p.pS) + (1 - pL) * p.pG;
  });
}`,
            solution: `function bktUpdate(pL, correct, p) {
  const posterior = correct
    ? (pL * (1 - p.pS)) / (pL * (1 - p.pS) + (1 - pL) * p.pG)
    : (pL * p.pS) / (pL * p.pS + (1 - pL) * (1 - p.pG));
  return posterior + (1 - posterior) * p.pT;
}

function logLoss(preds, outcomes) {
  const eps = 1e-15;
  let total = 0;
  for (let i = 0; i < preds.length; i++) {
    const q = Math.min(1 - eps, Math.max(eps, preds[i]));
    total += outcomes[i] ? -Math.log(q) : -Math.log(1 - q);
  }
  return total / preds.length;
}

function brierScore(preds, outcomes) {
  let total = 0;
  for (let i = 0; i < preds.length; i++) {
    const y = outcomes[i] ? 1 : 0;
    total += (preds[i] - y) * (preds[i] - y);
  }
  return total / preds.length;
}

function bktPredictions(responses, p) {
  const preds = [];
  let pL = p.pL0;
  for (const r of responses) {
    preds.push(pL * (1 - p.pS) + (1 - pL) * p.pG);
    pL = bktUpdate(pL, r, p);
  }
  return preds;
}`,
            tests: [
              {
                name: "a 0.5 prediction costs ln 2",
                check: "Math.abs(logLoss([0.5], [true]) - Math.LN2) < 1e-12",
              },
              {
                name: "worked example log loss and Brier",
                check: "Math.abs(logLoss([0.9,0.2,0.7], [true,false,false]) - 0.5108) < 1e-4 && Math.abs(brierScore([0.9,0.2,0.7], [true,false,false]) - 0.18) < 1e-9",
              },
              {
                name: "clipping keeps confident mistakes finite",
                check: "(() => { const v = logLoss([1, 0], [false, true]); return isFinite(v) && v > 30; })()",
              },
              {
                name: "predictions are made before each update",
                check: "(() => { const e = [0.41, 0.6849, 0.8435, 0.64]; const pr = bktPredictions([true,true,false,true], {pL0:0.3,pT:0.1,pG:0.2,pS:0.1}); return pr.length === 4 && pr.every((v,i) => Math.abs(v - e[i]) < 1e-4); })()",
              },
            ],
            hints: [
              "Clip each prediction with Math.min(1 - eps, Math.max(eps, p)) before taking logs.",
              "For Brier, convert each boolean outcome to 1 or 0.",
              "In bktPredictions, push the prediction from the current pL first, then update pL.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A colleague's notebook updates BKT on each answer and then computes P(correct) for that same answer. The resulting log loss is far better than any published model.",
              prompt: "What is wrong?",
              options: [
                "Leakage: it has seen the answer",
                "BKT cannot be evaluated with log loss",
                "Nothing; BKT is simply very good",
                "Log loss should be replaced by accuracy",
              ],
              answer: 0,
              feedback: [
                "Correct: the prediction has seen the answer it is predicting. Predict from the state before the update, then update.",
                "Log loss is a standard metric for BKT predictions.",
                "Results that look too good usually signal leakage.",
                "Accuracy would hide the problem, not fix it.",
              ],
              explain: "Each prediction must use only earlier answers. Updating first leaks the outcome into its own prediction.",
            },
          ],
          takeaways: [
            "Predict each answer from the state before updating on it.",
            "Use log loss or Brier score, with clipping, and always compare with a baseline.",
            "Split training and test data by learner, not by row.",
          ],
          resources: [
            {
              title: "Cross-entropy (Wikipedia)",
              url: "https://en.wikipedia.org/wiki/Cross-entropy",
              note: "Background on log loss",
            },
            {
              title: "Brier score (Wikipedia)",
              url: "https://en.wikipedia.org/wiki/Brier_score",
              note: "Definition and properties",
            },
          ],
        },
        {
          id: "offline-policy-comparison",
          title: "Comparing policies by simulation, and its limits",
          objectives: [
            "Compare an adaptive stopping policy with a fixed sequence on synthetic learners",
            "Report results with seeds, sample sizes and variation across runs",
            "Explain why simulating with the policy's own model is partly circular, and plan an ethical pilot",
          ],
          body: `The learner model predicts answers. The **policy** makes decisions. A policy is judged by what its decisions lead to: how many items learners needed, and whether they had really learned when practice stopped. Synthetic learners let you measure both.

## The experiment

Compare two policies for one skill:

- **Fixed:** every learner gets 20 items.
- **Adaptive:** run BKT on the learner's answers and stop when P(L) ≥ 0.95, with a cap of 30 items.

For each synthetic learner, record how many items they received and whether they were *truly* in the learned state when practice ended. To make both policies face the same starting states, give each learner its own generator, for example \`mulberry32(seed * 100003 + i)\` for learner \`i\`, and create it afresh for each policy. Reusing one seeded stream for a whole run is not enough: the two policies draw different numbers of random values per learner, so their streams drift apart after the first learner. In one check (seed 1, 500 learners, adaptive policy against 20 fixed items), a shared stream gave the same starting state for only 58% of learners; per-learner generators gave 100%.

:::example Worked example: matched simulation
Learners generated from P(L0) = 0.3, T = 0.1, G = 0.2, S = 0.1, and the adaptive policy using those same parameters. Seeds 1 to 5, 500 learners each, one generator per learner as above:

| Policy | Mean items per learner | Share truly learned at stop |
|---|---|---|
| Fixed, 20 items | 20 | 0.88 to 0.94 |
| Adaptive, stop at 0.95 | 8.9 to 9.9 | 0.93 to 0.95 |

The adaptive policy used about half the items and stopped with at least as many learners truly in the learned state: on each seed its share was higher than the fixed policy's on the same learners. Reporting a range across seeds, rather than one run, shows how much of the difference is noise.
:::

## The circularity problem

That result has a built-in advantage. The synthetic learners were *generated* by BKT with exactly the parameters the adaptive policy *assumes*. The policy is being tested in a world that behaves precisely as it believes. Real learners will not.

The honest response is to test the policy against learners generated by a **different or misspecified model**, keeping the policy unchanged:

| Simulated world (true parameters) | Adaptive mean items | Adaptive share truly learned | Fixed share truly learned |
|---|---|---|---|
| Matches the policy | 8.9 to 9.9 | 0.93 to 0.95 | 0.88 to 0.94 |
| Guessing is easier than assumed (true G = 0.35) | 7.7 to 8.6 | 0.84 to 0.86 | 0.88 to 0.94 |
| Learning is slower than assumed (true T = 0.03) | 14.1 to 15.5 | 0.68 to 0.71 | 0.61 to 0.66 |

When guessing is underestimated, lucky answers push P(L) over the threshold too early, and the adaptive policy now stops learners *less* reliably than the fixed sequence. When learning is slower than assumed, both policies leave many learners unlearned; the adaptive policy keeps going longer for struggling learners, but about three in ten still have not learned when it stops or hits the cap. That group should be flagged to a teacher, not silently passed or silently stuck.

## What simulation can and cannot show

Simulation **can** show that code works as specified, expose failure modes, compare thresholds under stated assumptions, and reveal sensitivity to wrong parameters. Simulation **cannot** show that real learners learn more, because learning in the simulator is whatever you programmed. Nor can it show how learners feel about the experience, or how teachers will use the dashboard.

Report simulation results with: the generating model and its parameters, the policy's parameters, the seeds and sample sizes, variation across seeds, and at least one misspecified scenario.

## From simulation to a pilot

The next step is a small, ethical **pilot** with real learners: a limited group, informed participants, a low-stakes setting, a comparison condition, an outcome the system does not produce (such as a short delayed quiz), monitoring for harm, and the ability to stop. Designing that pilot is covered in [Build an Educational Tool Pilot](#/course/build-an-educational-tool-pilot). Your simulation results shape the pilot: they tell you which failure modes to watch, such as learners stopped too early on highly guessable items.

:::warning Common mistake
Presenting a matched simulation, where the learners are generated by the same model the policy uses, as evidence that the policy "works". It mainly shows that the code is consistent with its own assumptions. Always add misspecified worlds, and say plainly that simulated benefits are hypotheses for a pilot to test.
:::`,
          keyTerms: [
            {
              term: "Offline policy comparison",
              definition: "Comparing decision policies on simulated or historical data before deploying them to learners.",
            },
            {
              term: "Misspecification",
              definition: "When the model a policy assumes differs from how the learners actually behave.",
            },
            {
              term: "Pilot",
              definition: "A small, controlled, ethical trial with real learners that tests a design before wider use.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Adaptive stopping in a simulated world",
            prompt: `\`mulberry32\`, \`bktUpdate\`, \`makeLearner\` and \`answer\` are provided. \`makeLearner\` draws one random number; \`answer\` draws one or two and may change the learner's hidden state.

1. Implement \`runAdaptive(trueP, modelP, threshold, maxItems, rng)\`: create a learner with \`makeLearner(trueP, rng)\`, start \`pL\` at \`modelP.pL0\`, and while \`pL < threshold\` and fewer than \`maxItems\` items have been given, get an answer with \`answer(learner, trueP, rng)\` and update \`pL\` with \`bktUpdate(pL, correct, modelP)\`. Return \`{ items, trulyKnown: learner.known }\`.
2. Implement \`summarise(results)\` returning \`{ meanItems, trulyKnown }\`, where \`trulyKnown\` is the share of results with \`trulyKnown === true\`.`,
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

function bktUpdate(pL, correct, p) {
  const posterior = correct
    ? (pL * (1 - p.pS)) / (pL * (1 - p.pS) + (1 - pL) * p.pG)
    : (pL * p.pS) / (pL * p.pS + (1 - pL) * (1 - p.pG));
  return posterior + (1 - posterior) * p.pT;
}

function makeLearner(p, rng) {
  return { known: rng() < p.pL0 };
}

function answer(learner, p, rng) {
  const correct = rng() < (learner.known ? 1 - p.pS : p.pG);
  if (!learner.known && rng() < p.pT) learner.known = true;
  return correct;
}

function runAdaptive(trueP, modelP, threshold, maxItems, rng) {
  const learner = makeLearner(trueP, rng);
  return { items: maxItems, trulyKnown: learner.known };
}

function summarise(results) {
  return { meanItems: 0, trulyKnown: 0 };
}`,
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

function bktUpdate(pL, correct, p) {
  const posterior = correct
    ? (pL * (1 - p.pS)) / (pL * (1 - p.pS) + (1 - pL) * p.pG)
    : (pL * p.pS) / (pL * p.pS + (1 - pL) * (1 - p.pG));
  return posterior + (1 - posterior) * p.pT;
}

function makeLearner(p, rng) {
  return { known: rng() < p.pL0 };
}

function answer(learner, p, rng) {
  const correct = rng() < (learner.known ? 1 - p.pS : p.pG);
  if (!learner.known && rng() < p.pT) learner.known = true;
  return correct;
}

function runAdaptive(trueP, modelP, threshold, maxItems, rng) {
  const learner = makeLearner(trueP, rng);
  let pL = modelP.pL0;
  let items = 0;
  while (pL < threshold && items < maxItems) {
    const correct = answer(learner, trueP, rng);
    pL = bktUpdate(pL, correct, modelP);
    items += 1;
  }
  return { items, trulyKnown: learner.known };
}

function summarise(results) {
  const n = results.length;
  const meanItems = results.reduce((s, r) => s + r.items, 0) / n;
  const trulyKnown = results.filter((r) => r.trulyKnown).length / n;
  return { meanItems, trulyKnown };
}`,
            tests: [
              {
                name: "reference runs for seed 77",
                check: "(() => { const P = {pL0:0.3,pT:0.1,pG:0.2,pS:0.1}; const rng = mulberry32(77); const r = [runAdaptive(P,P,0.95,30,rng), runAdaptive(P,P,0.95,30,rng), runAdaptive(P,P,0.95,30,rng)]; return JSON.stringify(r.map(x => x.items)) === JSON.stringify([9,21,20]) && r.every(x => x.trulyKnown === true); })()",
              },
              {
                name: "summary for 200 learners from the matching world, seed 3",
                check: "(() => { const P = {pL0:0.3,pT:0.1,pG:0.2,pS:0.1}; const rng = mulberry32(3); const res = []; for (let i = 0; i < 200; i++) res.push(runAdaptive(P,P,0.95,30,rng)); const s = summarise(res); return Math.abs(s.meanItems - 9.865) < 1e-9 && Math.abs(s.trulyKnown - 0.91) < 1e-9; })()",
              },
              {
                name: "respects the item cap",
                check: "(() => { const P = {pL0:0,pT:0,pG:0.2,pS:0.1}; return runAdaptive(P, P, 0.95, 12, mulberry32(4)).items === 12; })()",
              },
              {
                name: "underestimated guessing lowers the share truly learned",
                check: "(() => { const M = {pL0:0.3,pT:0.1,pG:0.2,pS:0.1}; const T = {pL0:0.3,pT:0.1,pG:0.35,pS:0.1}; const run = (tp) => { const r = []; for (let i = 0; i < 500; i++) r.push(runAdaptive(tp,M,0.95,30,mulberry32(1 * 100003 + i))); return summarise(r); }; return run(T).trulyKnown < run(M).trulyKnown; })()",
              },
            ],
            hints: [
              "Loop with while (pL < threshold && items < maxItems).",
              "Generate the answer with the TRUE parameters, but update pL with the MODEL parameters.",
              "summarise is a mean of items and a share of trulyKnown values.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why is a simulation where learners are generated by the same BKT parameters the policy uses weak evidence that the policy works?",
              options: [
                "Simulated samples are usually too small to show a difference",
                "The world behaves exactly as the policy assumes",
                "BKT cannot generate data",
                "Seeds make the results random",
              ],
              answer: 1,
              feedback: [
                "Sample size can be made large in simulation; that is not the issue.",
                "Correct: a matched simulation mainly checks internal consistency, so it cannot reveal what happens when the assumptions are wrong.",
                "BKT can be run generatively, as in this module.",
                "Seeds make results reproducible, not random.",
              ],
              explain: "Test against misspecified worlds and treat simulated benefits as hypotheses for a pilot.",
            },
            {
              type: "multi",
              prompt: "What should a simulation report include? Select all that apply.",
              options: [
                "A claim that real learners will learn faster",
                "The generating model and its parameters",
                "Seeds and number of simulated learners",
                "Variation across seeds",
                "At least one misspecified scenario",
              ],
              answers: [1, 2, 3, 4],
              feedback: [
                "Simulation cannot show that; it needs a pilot with an independent outcome.",
                "Correct: readers must know what world was simulated.",
                "Correct: these make the result reproducible and show its precision.",
                "Correct: a range shows how much is noise.",
                "Correct: this tests robustness to wrong assumptions.",
              ],
              explain: "Report everything needed to reproduce and judge the result, and do not claim real-world learning gains from simulation.",
            },
          ],
          takeaways: [
            "Compare policies on synthetic learners by items used and share truly learned at stop.",
            "Matched simulations are partly circular; test misspecified worlds too.",
            "Report seeds, sample sizes and ranges, and treat simulated benefits as hypotheses for an ethical pilot.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "What is the log loss of a single prediction of 0.8 for an answer that turned out incorrect?",
            options: ["0.8² = 0.64", "0.2", "−ln 0.2 ≈ 1.609", "−ln 0.8 ≈ 0.223"],
            answer: 2,
            feedback: [
              "That is the Brier score for this prediction.",
              "That is 1 − p, not its negative log.",
              "Correct: for an incorrect outcome the cost is −ln(1 − p).",
              "That is the cost if the answer had been correct.",
            ],
            explain: "Log loss uses −ln(p) for correct outcomes and −ln(1 − p) for incorrect ones.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "This function should produce honest next-answer predictions, but the evaluation looks suspiciously good. Click the faulty line.",
            code: `function predictions(responses, p) {
  const out = [];
  let pL = p.pL0;
  for (const r of responses) {
    const next = bktUpdate(pL, r, p);
    out.push(next * (1 - p.pS) + (1 - next) * p.pG);
    pL = next;
  }
  return out;
}`,
            answerLine: 6,
            fix: "    out.push(pL * (1 - p.pS) + (1 - pL) * p.pG);",
            explain: "The prediction is computed from the state after updating on the very answer it predicts, leaking the outcome. Predict from pL, the state before the update.",
          },
          {
            type: "scenario",
            scenario: "You have 400 synthetic learners with 12 answers each. A teammate randomly assigns 80% of all individual answers to training and 20% to testing.",
            prompt: "What is the problem?",
            options: [
              "80/20 is the wrong ratio for 400 learners",
              "The test set is too large to be useful",
              "Synthetic data cannot be split",
              "The same learners are in both sets",
            ],
            answer: 3,
            feedback: [
              "The ratio is reasonable; the unit of splitting is the issue.",
              "Size is not the problem.",
              "Synthetic data can and should be split like real data.",
              "Correct: the same learners appear in training and test, so results will be optimistic for new learners. Split by learner.",
            ],
            explain: "Split by learner, because the deployed model will meet learners it has never seen.",
          },
          {
            type: "order",
            prompt: "Order the steps of an honest offline policy comparison.",
            items: [
              "Validate the simulator against analytical predictions",
              "Run both policies on the same seeded synthetic population",
              "Repeat the comparison across several seeds and record the range",
              "Re-run that multi-seed comparison in misspecified learner worlds",
              "Report assumptions and limits, and plan a pilot",
            ],
            explain: "Check the simulator, compare fairly, measure variation, test robustness, then report honestly and move to a pilot.",
          },
          {
            type: "multi",
            prompt: "Which claims can a simulation with synthetic learners support? Select all that apply.",
            options: [
              "The policy stops too early when guessing is underestimated",
              "Under the stated assumptions, the adaptive policy uses fewer items",
              "The adaptive version raises end-of-year grades",
              "Real learners will enjoy the adaptive version more",
              "The policy's code behaves as specified",
            ],
            answers: [0, 1, 4],
            feedback: [
              "Correct: misspecified simulations reveal this failure mode.",
              "Correct, with the assumptions stated.",
              "Real outcomes need real learners and an independent measure.",
              "Experience can only be studied with real people.",
              "Correct: simulation is a strong test harness.",
            ],
            explain: "Simulation supports claims about code behaviour and about outcomes under stated assumptions, not real-world learning or experience.",
          },
          {
            type: "fill",
            prompt: "When the model a policy assumes differs from how learners actually behave, the model is said to be ____.",
            accept: ["misspecified", "mis-specified"],
            explain: "Misspecification is the gap between the assumed model and the true behaviour of learners.",
          },
        ],
      },
    },
    {
      id: "responsible-design-and-architecture",
      title: "Responsible AI and prototype architecture",
      summary: "Audit models for subgroup fairness and feedback loops, design for transparency, teacher override and learner agency, guard LLM hints, and assemble an auditable prototype architecture.",
      lessons: [
        {
          id: "fairness-and-feedback-loops",
          title: "Fairness across groups and feedback loops",
          objectives: [
            "Compute per-group calibration of a learner model on synthetic data",
            "Explain how an adaptive policy can create self-reinforcing feedback loops",
            "Plan proportionate subgroup monitoring",
          ],
          body: `A learner model that is accurate *on average* can still be systematically wrong for some groups of learners. In an adaptive system that matters more than in a static report, because the estimate drives what each learner sees next.

## How group differences enter a model

Some common routes:

- **Items that work differently for different groups.** An item in a context more familiar to one group, or wording that is harder for learners still developing their reading in the language of instruction, can be harder for them *at the same skill level*. Psychometricians call this **differential item functioning (DIF)**.
- **Unrepresentative fitting data.** Parameters fitted mostly on one population can describe another badly, for example a P(L0) that is too low for a group that typically arrives with more prior knowledge.
- **Different interaction patterns.** Learners who use the system on a phone in short bursts, or who share a device, produce data that looks different for reasons unrelated to skill.

## Measuring it: per-group calibration

A model is **calibrated** for a group if, across that group's answers, the mean predicted P(correct) matches the observed rate of correct answers. Compute both per group and look at the **gap** (mean prediction minus observed rate):

\`\`\`javascript
// rows: { group, pred, correct } for each answered item (synthetic data)
function groupReport(rows) {
  const acc = {};
  for (const r of rows) {
    acc[r.group] = acc[r.group] || { n: 0, sumPred: 0, correct: 0 };
    acc[r.group].n += 1;
    acc[r.group].sumPred += r.pred;
    if (r.correct) acc[r.group].correct += 1;
  }
  // ...compute meanPred, observed and gap per group
}
\`\`\`

:::example Worked example: an under-predicted group
In a small synthetic audit, group A has 4 answers with mean prediction 0.75 and an observed rate of 0.75: a gap of 0. Group B has 4 answers with mean prediction 0.55 and an observed rate of 0.75: a gap of −0.20. The model **under-predicts** group B: its learners do better than the model expects. A third group has a single answer, too few to say anything, so the report should set a minimum sample size before flagging a gap.

Real audits need far more data per group than this, plus uncertainty estimates, but the shape of the check is the same.
:::

## Matching means is not enough

Equal mean prediction and observed rate is only the weakest form of calibration, called **calibration-in-the-large**, because errors can cancel. Suppose a model says 0.9 for two answers, one right and one wrong, and 0.1 for two more, also one right and one wrong. The mean prediction is 0.5 and the observed rate is 0.5, a gap of 0, yet each prediction is off by 0.4. So also **bin** the predictions, for example 0–0.2, 0.2–0.4 and so on, and compare the mean prediction with the observed rate inside each bin, separately for each group. Plotting one against the other gives a **reliability diagram**; a well-calibrated model lies close to the diagonal. Each bin needs enough answers, so this check needs more data than the group-level one.

Calibration is one fairness lens among several. You can also compare log loss per group, how many items each group needs to reach mastery, and how often each group is blocked by prerequisites. Different fairness criteria can conflict, so decide which ones matter for your decisions and say why.

## Feedback loops

Adaptive systems act on their estimates, and their actions shape the next data. That creates **feedback loops**:

1. The model under-predicts a group, as in the example.
2. The policy gives those learners easier items or holds them behind prerequisite gates.
3. They get fewer chances to answer hard items, so there is less evidence that could correct the estimate.
4. The low estimate persists, and the group's progress through the curriculum slows.

Nothing in that loop requires bad intent. It is a property of systems that choose their own evidence. Countermeasures include occasionally offering items above the estimated level (a deliberate, bounded form of exploration), letting teachers and learners request harder material, monitoring progress rates per group, and reviewing prerequisite gates that block many learners.

## Group data and minimisation

Auditing by group needs group labels, which are often sensitive personal data. Collect them only if you will actually audit with them, keep them separate from the decision model so they can never become model inputs, restrict access, and prefer aggregate reporting. The trade-offs are discussed in [Privacy-Aware Learning Analytics](#/course/privacy-aware-learning-analytics).

:::warning Common mistake
"We do not use group attributes, so the model is fair." Leaving attributes out of the model does not stop items, fitting data or usage patterns from treating groups differently, and without measurement you will not know. Fairness is checked by auditing outcomes, not assumed from inputs.
:::`,
          keyTerms: [
            {
              term: "Calibration",
              definition: "Agreement between predicted probabilities and observed outcome rates, overall or within a group.",
            },
            {
              term: "Calibration-in-the-large",
              definition: "Only the mean prediction matching the observed rate; the weakest form of calibration, because errors in different ranges can cancel.",
            },
            {
              term: "Differential item functioning (DIF)",
              definition: "When an item is harder or easier for one group than another at the same underlying skill level.",
            },
            {
              term: "Feedback loop",
              definition: "When a system's decisions shape the data it later learns from, which can reinforce its own errors.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Per-group calibration audit",
            prompt: `Implement:

1. \`groupReport(rows)\` for rows \`{ group, pred, correct }\`. Return an object with one key per group containing \`{ n, meanPred, observed, gap }\`, where \`observed\` is the share of correct answers and \`gap = meanPred - observed\`.
2. \`largestGapGroup(report, minN)\` returning the group name with the largest absolute gap among groups with \`n >= minN\` (ties go to the alphabetically first group), or \`null\` if no group qualifies.
3. \`binReport(rows, bins)\` for a binned check. Split [0, 1] into \`bins\` equal-width bins; a row goes in bin \`Math.min(bins - 1, Math.floor(pred * bins))\`. Return an array of length \`bins\` whose entries are \`{ n, meanPred, observed, gap }\`, or \`null\` for an empty bin.`,
            starter: `function groupReport(rows) {
  const report = {};
  for (const r of rows) {
    report[r.group] = { n: 1, meanPred: r.pred, observed: r.correct ? 1 : 0, gap: 0 };
  }
  return report;
}

function largestGapGroup(report, minN) {
  return Object.keys(report)[0] || null;
}

function binReport(rows, bins) {
  return [];
}`,
            solution: `function groupReport(rows) {
  const acc = {};
  for (const r of rows) {
    acc[r.group] = acc[r.group] || { n: 0, sumPred: 0, correct: 0 };
    acc[r.group].n += 1;
    acc[r.group].sumPred += r.pred;
    if (r.correct) acc[r.group].correct += 1;
  }
  const report = {};
  for (const g of Object.keys(acc)) {
    const a = acc[g];
    const meanPred = a.sumPred / a.n;
    const observed = a.correct / a.n;
    report[g] = { n: a.n, meanPred, observed, gap: meanPred - observed };
  }
  return report;
}

function largestGapGroup(report, minN) {
  let best = null;
  for (const g of Object.keys(report).sort()) {
    if (report[g].n < minN) continue;
    if (best === null || Math.abs(report[g].gap) > Math.abs(report[best].gap)) best = g;
  }
  return best;
}

function binReport(rows, bins) {
  const acc = Array.from({ length: bins }, () => ({ n: 0, sumPred: 0, correct: 0 }));
  for (const r of rows) {
    const k = Math.min(bins - 1, Math.floor(r.pred * bins));
    acc[k].n += 1;
    acc[k].sumPred += r.pred;
    if (r.correct) acc[k].correct += 1;
  }
  return acc.map((a) => {
    if (a.n === 0) return null;
    const meanPred = a.sumPred / a.n;
    const observed = a.correct / a.n;
    return { n: a.n, meanPred, observed, gap: meanPred - observed };
  });
}`,
            tests: [
              {
                name: "computes per-group statistics",
                check: "(() => { const r = groupReport([{group:'A',pred:0.8,correct:true},{group:'A',pred:0.6,correct:true},{group:'A',pred:0.7,correct:false},{group:'A',pred:0.9,correct:true},{group:'B',pred:0.7,correct:true},{group:'B',pred:0.5,correct:true},{group:'B',pred:0.4,correct:true},{group:'B',pred:0.6,correct:false}]); return r.A.n === 4 && Math.abs(r.A.gap) < 1e-9 && Math.abs(r.B.meanPred - 0.55) < 1e-9 && Math.abs(r.B.observed - 0.75) < 1e-9 && Math.abs(r.B.gap + 0.2) < 1e-9; })()",
              },
              {
                name: "respects the minimum sample size",
                check: "(() => { const r = groupReport([{group:'A',pred:0.75,correct:true},{group:'A',pred:0.75,correct:false},{group:'B',pred:0.5,correct:true},{group:'B',pred:0.6,correct:true},{group:'C',pred:0.2,correct:true}]); return largestGapGroup(r, 2) === 'B' && largestGapGroup(r, 1) === 'C'; })()",
              },
              {
                name: "returns null when no group is large enough",
                check: "largestGapGroup(groupReport([{group:'A',pred:0.5,correct:true}]), 5) === null",
              },
              {
                name: "bins reveal miscalibration that a zero overall gap hides",
                check: "(() => { const rows = [{group:'A',pred:0.9,correct:true},{group:'A',pred:0.9,correct:false},{group:'A',pred:0.1,correct:true},{group:'A',pred:0.1,correct:false}]; const g = groupReport(rows); const b = binReport(rows, 5); return Math.abs(g.A.gap) < 1e-9 && b.length === 5 && Math.abs(b[0].gap + 0.4) < 1e-9 && Math.abs(b[4].gap - 0.4) < 1e-9 && b[1] === null && b[2] === null && b[3] === null; })()",
              },
              {
                name: "a prediction of exactly 1 goes in the last bin",
                check: "(() => { const b = binReport([{group:'A',pred:1,correct:true},{group:'A',pred:0.85,correct:false}], 5); return b[4].n === 2 && Math.abs(b[4].observed - 0.5) < 1e-9; })()",
              },
            ],
            hints: [
              "Accumulate n, the sum of predictions and the count of correct answers per group, then divide.",
              "Iterate over sorted group names and use a strict > on absolute gaps so ties keep the alphabetically first group.",
              "In binReport, build one accumulator per bin with Array.from, then map empty bins to null.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "An audit on synthetic data shows the learner model under-predicts group B by 0.2. The policy gives learners with low estimates easier items.",
              prompt: "What risk should you flag?",
              options: [
                "A self-reinforcing feedback loop",
                "There is no risk because the average gap across groups is small",
                "The model is over-confident about group B",
                "Group B will master skills too quickly",
              ],
              answer: 0,
              feedback: [
                "Correct: group B gets fewer hard items, so the evidence that would correct the estimate is never collected and the under-prediction persists.",
                "Averages can hide large gaps for particular groups.",
                "Under-prediction means predictions are too low, not too confident.",
                "Under-prediction slows progress; it does not speed it up.",
              ],
              explain: "When estimates drive item choice, an under-predicted group can be locked into easier material. Monitor per group and add bounded opportunities to show more.",
            },
          ],
          takeaways: [
            "Audit models per group: calibration gap, log loss, items to mastery and prerequisite blocks.",
            "Adaptive policies choose their own evidence, which can lock in errors through feedback loops.",
            "Keep group labels separate from the decision model and collect them only for auditing.",
          ],
        },
        {
          id: "transparency-override-agency",
          title: "Transparency, teacher override, learner agency and data minimisation",
          objectives: [
            "Design explanations of adaptive decisions for learners and teachers",
            "Specify teacher overrides and learner challenges that the system records and respects",
            "Decide which data an adaptive prototype needs, and which it must not collect",
          ],
          body: `An adaptive system makes many small decisions about learners. Responsible design means people can understand those decisions, change them when they are wrong, and trust that the system collects no more than it needs.

## Explaining decisions

Different people need different explanations:

- **Learners** need to know what to do next and why, in plain language: "Next: adding fractions with different denominators. You are getting there with equivalent fractions, so this builds on it."
- **Teachers** need the reasoning and the evidence: which skill, which estimate, which rule, which prerequisite blocked which skill, and what the learner's recent answers were.
- **Auditors** need everything, with versions: the inputs, the model and policy versions, and the decision log.

Avoid false precision with learners. "Mastery: 0.8734" invites misreading. Bands such as *still learning*, *getting there* and *secure* communicate the same information more honestly. Every band boundary is a design choice: write it down.

\`\`\`javascript
function masteryBand(pL, threshold) {
  if (pL >= threshold) return "secure";
  if (pL >= 0.6) return "getting there";
  return "still learning";
}
\`\`\`

## Open learner models

An **open learner model** shows learners (and often teachers) what the system believes about them. Making the model inspectable encourages reflection ("I thought I knew this") and exposes model errors to the people best placed to notice them. It also changes the relationship: the learner is a participant, not a subject.

## Teacher override

Teachers know things the model cannot: a learner was ill, a class covered a topic offline, a prerequisite edge is wrong for this group. Design overrides as first-class features:

1. A teacher can **assign** a skill, **unlock** a skill despite a prerequisite gate, **pause** adaptivity for a learner, or **reset** an estimate.
2. Every override is recorded as an **event** with who, what, when and an optional reason, and it appears in the decision log as the reason for the next decisions.
3. Overrides have a **scope and an end**: "for this learner, for this week", not silently forever.
4. Frequent overrides of the same rule are a **signal** to review the domain model or policy.

## Learner agency

Learners should be able to make meaningful choices, not just consume a sequence. Practical options include choosing among two or three recommended activities, asking for harder material, and **contesting** an estimate: "I know this" triggers a short challenge set, and passing it updates the model. That last option both respects the learner and gives the model fresh evidence, which counteracts the feedback loops from the previous lesson.

## Data minimisation

Data minimisation means collecting data that is adequate, relevant and limited to what the purpose needs. The UK Information Commissioner's Office guidance on principle (c) of the UK GDPR is a clear statement of it. For an adaptive practice engine the purpose is to estimate skills and choose practice. That needs item responses, attempts, hint use, timestamps and pseudonymous learner ids. It does not need keystroke logging, webcam or microphone capture, location, browsing history or demographic attributes as model inputs.

:::example Worked example: a minimal learner-model record
\`\`\`json
{
  "learnerId": "learner-0042",
  "skill": "frac-equivalent",
  "pKnown": 0.89,
  "attempts": 4,
  "lastPracticed": "2026-11-03",
  "paramsVersion": "bkt-2026-11-a"
}
\`\`\`
No name, no email, no free-text answers, no device fingerprint. The mapping from \`learner-0042\` to a real identity lives in the school's own system, not in the adaptive engine. Raw events are kept for a defined period for audit and refitting, then deleted or aggregated.
:::

:::warning Common mistake
Collecting extra signals "in case they improve the model later", such as fine-grained mouse movements or time spent per keystroke. Beyond the privacy cost, these signals are easily confounded by device, disability and environment, and they shift the system towards surveillance. Start with the minimum, and add a data item only when you can state the decision it improves and you have checked that adding it is justified.
:::

The full treatment of lawful bases, retention and analytics privacy is in [Privacy-Aware Learning Analytics](#/course/privacy-aware-learning-analytics).

**Check the law that applies to you.** In the EU, [the AI Act](https://eur-lex.europa.eu/eli/reg/2024/1689/oj) (Annex III point 3(b)) classes as high-risk AI systems intended to evaluate learning outcomes, including when those outcomes steer the learning process, in educational and vocational training institutions at all levels. Article 6(3) has narrow exceptions, but none covers a system that profiles people, which a learner model may well do. Whether a simple rule-based engine counts as an AI system at all is a legal question. The high-risk obligations for Annex III systems apply from 2 December 2027, a date set by the amending [Regulation (EU) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj). In the UK, check services likely to be used by children against the ICO Age appropriate design code. Get compliance advice before a pilot.`,
          keyTerms: [
            {
              term: "Open learner model",
              definition: "A learner model whose contents are shown to learners or teachers, who may question or correct it.",
            },
            {
              term: "Teacher override",
              definition: "A recorded teacher action that changes what the system does for a learner, with scope and an end date.",
            },
            {
              term: "Data minimisation",
              definition: "Collecting only data that is adequate, relevant and limited to what the purpose needs.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Collect it or leave it out?",
            prompt: "For an adaptive fractions practice engine whose purpose is to estimate skills and choose practice, classify each data item.",
            categories: ["Needed for the purpose", "Do not collect"],
            items: [
              {
                text: "Whether each answer was correct, with item id and timestamp",
                category: "Needed for the purpose",
              },
              {
                text: "Number of hints used on each item",
                category: "Needed for the purpose",
              },
              {
                text: "A pseudonymous learner id",
                category: "Needed for the purpose",
              },
              {
                text: "Teacher override events with who, what and when",
                category: "Needed for the purpose",
              },
              {
                text: "Continuous webcam images to check attention",
                category: "Do not collect",
              },
              {
                text: "Every keystroke with millisecond timing",
                category: "Do not collect",
              },
              {
                text: "The learner's home address",
                category: "Do not collect",
              },
              {
                text: "Browsing history from other tabs",
                category: "Do not collect",
              },
            ],
            explain: "Skill estimation and practice choice need responses, hint use, timing at item level, a pseudonymous id and teacher actions. Webcam, keystroke, address and browsing data are not needed, are invasive and should not be collected.",
          },
          check: [
            {
              type: "single",
              prompt: "A teacher unlocks \"adding unlike fractions\" for a learner despite an unmastered prerequisite. How should the system handle it?",
              options: [
                "Ignore it, because the model knows best",
                "Record it as a scoped override, respect it and show it in the log",
                "Apply it silently and permanently",
                "Delete the prerequisite edge for every learner",
              ],
              answer: 1,
              feedback: [
                "Teachers often know things the model cannot; ignoring them erodes trust and harms learners.",
                "Correct: overrides are first-class events: recorded with scope, respected by the policy and shown as the reason in the decision log.",
                "Silent, permanent changes are impossible to audit or review.",
                "One override is evidence to review the edge, not a reason to change it for everyone.",
              ],
              explain: "Treat overrides as recorded events with scope, respected by the policy and visible in the decision log.",
            },
          ],
          takeaways: [
            "Explain decisions at the right level: plain bands for learners, reasons and evidence for teachers, full logs for audit.",
            "Teacher overrides and learner challenges should be recorded events that the policy respects.",
            "Collect only what skill estimation and practice choice need; never invasive monitoring.",
          ],
          resources: [
            {
              title: "ICO: Principle (c) Data minimisation",
              url: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/data-minimisation/",
              note: "UK regulator guidance on adequate, relevant and limited data",
            },
          ],
        },
        {
          id: "llm-hints-with-guardrails",
          title: "LLM-generated hints with guardrails",
          objectives: [
            "Design a grounded hint pipeline that uses authored solutions and a hint ladder",
            "Implement an automated check that blocks hints revealing the final answer",
            "Specify human review, logging and fallbacks for generated feedback",
          ],
          body: `Large language models (LLMs) can produce fluent, specific hints and feedback on demand, which is attractive for inner-loop support. They can also state wrong mathematics confidently, give away answers, drift in tone, and receive data they should not. Treat an LLM as an untrusted component inside a pipeline you control.

## What can go wrong

- **Incorrect content.** A fluent hint that contains a mathematical error is worse than no hint.
- **Answer-giving.** A "hint" that states the final answer removes the learning opportunity. In assessment, it is a breach of integrity.
- **Ungrounded advice.** The model may suggest a method the course has not taught, or one that contradicts the teacher.
- **Data leakage.** Sending names, free text with personal details or identifiers to an external model may break your data protection commitments.
- **Inconsistency.** The same situation can produce different hints, which makes the system harder to evaluate and explain.

## A grounded pipeline

1. **Mode check.** In assessment mode, no generated hints at all. Generated hints are for practice only.
2. **Grounding.** Build the request from authored material: the item text, the authored worked solution, the step the learner is on, the misconception detected, and the hint level. Ask the model to rephrase or elaborate *that* material, not to solve the problem from scratch.
3. **Hint ladder.** Request a specific level: a strategic prompt ("What do the denominators need to have in common?") before a procedural one ("Rewrite both fractions with denominator 12") and never the bottom rung, the answer.
4. **Minimal data.** Send no learner identity, no name and no free text beyond the current answer. The model does not need to know who the learner is.
5. **Automated checks** on the output: it must not contain the final answer in any accepted form, it must be short enough, and it must reference only the current step.
6. **Fallback.** If any check fails, or the model is unavailable, show the authored hint for that rung instead.
7. **Logging and review.** Log the prompt template version, the inputs (without identity), the output, which checks ran and which passed. Have teachers or subject experts review samples regularly, and review all hint templates before they go live.

## Checking for answer leakage

A simple, useful check: normalise the hint, split it into tokens and test whether any accepted form of the answer appears as a whole token.

\`\`\`javascript
function hintLeaksAnswer(hint, answers) {
  const norm = (s) => s.toLowerCase().replace(/ *[/] */g, "/");
  const tokens = norm(hint)
    .split(/[^a-z0-9/.]+/)
    .map((t) => {
      while (t.endsWith(".")) t = t.slice(0, -1);
      return t;
    })
    .filter((t) => t.length > 0);
  return answers.some((a) => tokens.includes(norm(a).trim()));
}
\`\`\`

:::example Worked example: three candidate hints
Item: "Calculate 1/4 + 1/6." Accepted answers: \`5/12\`.

- "Try finding a common denominator for 4 and 6 first." Passes.
- "Rewrite 1/4 as 3/12. What is 1/6 in twelfths?" Passes: it uses intermediate values, not the answer.
- "Add 3/12 and 2/12 to get 5 / 12." **Blocked**: after normalising "5 / 12" to "5/12", the answer appears as a token.

Matching whole tokens matters. A naive substring check would flag "12" inside "120", and miss "5 / 12" written with spaces.
:::

Token matching is a floor, not a guarantee. It will not catch "five twelfths" or a hint that walks through every step up to the answer. Combine it with level-specific prompting, length limits, human review of samples, and clear reporting of how often hints are blocked.

:::warning Common mistake
Asking the model to "not give away the answer" and treating that instruction as a guardrail. Instructions in a prompt are not reliable controls. Enforce rules in code outside the model, and design the system so a failed check falls back safely.
:::

## Real-world application

Start with LLM hints in a narrow, low-stakes setting: one skill, practice mode, a small set of reviewed prompt templates, full logging and an easy off switch for teachers. Measure how often hints are blocked and what reviewers find, and widen use only when those numbers are acceptable. For background on how LLMs produce text and why they can be confidently wrong, see [LLMs Explained](#/course/llms-explained); for structuring the prompts themselves, see [Prompt Engineering Fundamentals](#/course/prompt-engineering-fundamentals).`,
          keyTerms: [
            {
              term: "Grounding",
              definition: "Building a model request from trusted, authored material so the output elaborates that material rather than inventing new content.",
            },
            {
              term: "Hint ladder",
              definition: "An ordered set of hint levels from strategic prompts to specific steps, stopping before the answer.",
            },
            {
              term: "Fallback",
              definition: "A safe default, such as an authored hint, used when a generated output fails checks or is unavailable.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Hint guardrail checks",
            prompt: `Implement:

1. \`hintLeaksAnswer(hint, answers)\`: lowercase the hint and each answer, remove spaces around \`/\`, split the hint into tokens on any character that is not a letter, digit, \`/\` or \`.\`, strip trailing full stops from each token, drop empty tokens, and return \`true\` if any normalised answer equals a token.
2. \`reviewHint(hint, answers, mode)\` returning \`{ allowed, reasons }\`. Add reasons in this order: \`"assessment-mode"\` if \`mode === "assessment"\`; \`"empty"\` if the trimmed hint is empty; \`"leaks-answer"\` if \`hintLeaksAnswer\` is true; \`"too-long"\` if the hint has more than 40 words (split the trimmed hint on spaces). \`allowed\` is true only when there are no reasons.`,
            starter: `function hintLeaksAnswer(hint, answers) {
  return answers.some((a) => hint.includes(a));
}

function reviewHint(hint, answers, mode) {
  const reasons = [];
  if (hintLeaksAnswer(hint, answers)) reasons.push("leaks-answer");
  return { allowed: true, reasons };
}`,
            solution: `function hintLeaksAnswer(hint, answers) {
  const norm = (s) => s.toLowerCase().replace(/ *[/] */g, "/");
  const tokens = norm(hint)
    .split(/[^a-z0-9/.]+/)
    .map((t) => {
      while (t.endsWith(".")) t = t.slice(0, -1);
      return t;
    })
    .filter((t) => t.length > 0);
  return answers.some((a) => tokens.includes(norm(a).trim()));
}

function reviewHint(hint, answers, mode) {
  const reasons = [];
  const text = hint.trim();
  if (mode === "assessment") reasons.push("assessment-mode");
  if (text.length === 0) reasons.push("empty");
  if (hintLeaksAnswer(text, answers)) reasons.push("leaks-answer");
  if (text.length > 0 && text.split(" ").filter((w) => w.length > 0).length > 40) reasons.push("too-long");
  return { allowed: reasons.length === 0, reasons };
}`,
            tests: [
              {
                name: "catches the answer written with spaces",
                check: "hintLeaksAnswer('Add 3/12 and 2/12 to get 5 / 12.', ['5/12']) === true",
              },
              {
                name: "does not flag intermediate values or partial numbers",
                check: "hintLeaksAnswer('Rewrite 1/4 as 3/12. What is 1/6 in twelfths?', ['5/12']) === false && hintLeaksAnswer('Count up to 120.', ['12']) === false",
              },
              {
                name: "matches any accepted form",
                check: "hintLeaksAnswer('It equals 0.5.', ['1/2', '0.5']) === true",
              },
              {
                name: "practice hint without the answer is allowed",
                check: "(() => { const r = reviewHint('Try finding a common denominator for 4 and 6 first.', ['5/12'], 'practice'); return r.allowed === true && r.reasons.length === 0; })()",
              },
              {
                name: "reasons are reported in order",
                check: "JSON.stringify(reviewHint('The answer is 5/12.', ['5/12'], 'assessment').reasons) === JSON.stringify(['assessment-mode','leaks-answer'])",
              },
            ],
            hints: [
              "Normalise with toLowerCase() and replace(/ *[/] */g, '/') so '5 / 12' becomes '5/12'.",
              "Split on /[^a-z0-9/.]+/ and strip trailing dots with a while loop and slice.",
              "In reviewHint, push reasons with separate if statements in the stated order.",
            ],
          },
          check: [
            {
              type: "multi",
              prompt: "Which are genuine guardrails for LLM-generated hints? Select all that apply.",
              options: [
                "Grounding requests in the authored worked solution",
                "No generated hints in assessment mode",
                "A code check that blocks hints containing the answer, with an authored fallback",
                "A prompt instruction saying \"never reveal the answer\" as the only control",
                "Sending the learner's name so the hint feels personal",
              ],
              answers: [0, 1, 2],
              feedback: [
                "Correct: grounding reduces invented or contradictory content.",
                "Correct: a mode rule enforced by the system.",
                "Correct: enforced in code, with a safe fallback.",
                "Prompt instructions help but are not reliable controls on their own.",
                "Unnecessary personal data should not be sent to the model.",
              ],
              explain: "Guardrails are enforced outside the model: mode rules, grounding, output checks, fallbacks, logging and review.",
            },
          ],
          takeaways: [
            "Treat an LLM as an untrusted component inside a pipeline you control.",
            "Ground requests in authored solutions, ask for a specific hint level, and send no identity.",
            "Enforce answer-leak, length and mode checks in code, fall back to authored hints, and log and review.",
          ],
        },
        {
          id: "prototype-architecture",
          title: "Prototype architecture: events, state, decisions and audit",
          objectives: [
            "Design idempotent event ingestion and versioned model state",
            "Specify a decision service API whose responses carry reasons and versions",
            "Implement an append-only decision log that records teacher overrides",
          ],
          body: `You now have every algorithm a small adaptive practice engine needs. This lesson assembles them into an architecture you could build in a few weeks: simple enough for a prototype, but with the seams that make it testable, explainable and auditable.

## The components

1. **Event ingestion.** The interface sends learning events (answers, hint requests, teacher overrides). How to model those events, for example as xAPI statements, is covered in [Learning Event Data Models](#/course/learning-event-data-models). Here, the key property is that ingestion is **idempotent**: each event carries a unique id, and receiving the same event twice (after a network retry, say) must not update the model twice.
2. **Learner-model service.** Applies BKT or Elo updates and stores the resulting state.
3. **Model state store.** One record per learner per skill, each tagged with the **parameter version** that produced it, so estimates can be recomputed or migrated when parameters change.
4. **Decision service.** Given a learner, returns the next action, a reason and the versions used. It reads state; it never writes learner estimates itself.
5. **Decision log.** An **append-only** record of every decision with its inputs, reason, versions and any override.
6. **Teacher dashboard.** Reads state and the log to show bands per skill, blocked learners, recent decisions with reasons, and override controls.

## The decision API

\`\`\`json
{
  "request": { "learnerId": "learner-0042", "sessionId": "s-311", "mode": "practice" },
  "response": {
    "decisionId": "dec-000913",
    "action": "present-item",
    "skill": "frac-add-like",
    "itemId": "frac-addl-06",
    "reason": "policy: lowest estimate (0.55) among skills with mastered prerequisites",
    "policyVersion": "blend-v3",
    "paramsVersion": "bkt-2026-11-a"
  }
}
\`\`\`

Returning the reason and versions with every decision costs almost nothing and makes the system explainable by construction.

## Overrides belong in the same flow

A teacher override is an event. The decision service checks for an active override before running the policy, and if one applies, the decision's reason says so:

\`\`\`json
{
  "decisionId": "dec-000914",
  "action": "present-item",
  "skill": "frac-add-unlike",
  "reason": "teacher-override",
  "overrideBy": "teacher-007",
  "policyVersion": "blend-v3",
  "paramsVersion": "bkt-2026-11-a"
}
\`\`\`

:::example Worked example: one request, end to end
1. The interface posts answer event \`evt-9f31\`. Ingestion has not seen it, so the learner-model service updates \`frac-equivalent\` from 0.62 to 0.89 and stores it with \`bkt-2026-11-a\`.
2. The network retries and \`evt-9f31\` arrives again. Ingestion recognises the id and ignores it. Without this check, the estimate would jump again on the same answer.
3. The interface requests a decision. No override is active for \`learner-0042\`, so the policy runs and chooses \`frac-add-like\` with its reason.
4. The decision service appends entry 913 to the log, then returns the decision to the interface. Entries are never edited; a correction is a new entry that refers to the old one.
5. The teacher dashboard shows the new decision and its reason.
:::

## Why append-only

An append-only log means you can always answer "what did the system decide for this learner on 3 November, and why?" using the same versions and inputs it used then. Editing entries in place destroys that history. Store the log with access controls and a retention period, because it contains learner data too.

## Keep it small

A prototype does not need a message queue, a microservice per component or a machine-learning platform. A single service with clear modules, a small database and good tests is enough, as long as the boundaries are real: no adaptive logic in the interface, no learner-model writes in the decision service, and no decision without a log entry.

:::warning Common mistake
Logging decisions without versions. When parameters are refitted next month, a log that says only "chose frac-add-like" cannot be reproduced or explained. Record the policy and parameter versions with every decision and every stored estimate.
:::`,
          keyTerms: [
            {
              term: "Idempotent ingestion",
              definition: "Processing events so that receiving the same event more than once has the same effect as receiving it once.",
            },
            {
              term: "Append-only log",
              definition: "A record that is only ever added to, never edited, so past decisions can be reconstructed.",
            },
            {
              term: "Decision service",
              definition: "The component that returns the next action, with a reason and versions, from the current learner state.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Idempotent ingestion and an auditable decision",
            prompt: `A store looks like \`{ seenEventIds: [], mastery: {}, estimateVersions: {}, overrides: {}, log: [], policyVersion, paramsVersion }\`. Implement:

1. \`ingestEvent(store, event, update)\`: if \`event.eventId\` is already in \`store.seenEventIds\`, return \`false\` and change nothing. Otherwise record the id, set \`store.mastery[event.learnerId][event.skill]\` to \`update(current, event.correct)\` (current defaults to \`0.3\`, creating the learner's object if needed), record \`store.paramsVersion\` in \`store.estimateVersions[event.learnerId + "/" + event.skill]\` and return \`true\`.
2. \`decide(store, learnerId, policy)\`: if \`store.overrides[learnerId]\` exists, the decision is \`{ skill: override.skill, reason: "teacher-override", by: override.teacherId }\`. Otherwise it is \`{ skill: policy(store.mastery[learnerId] || {}), reason: "policy" }\`. Append \`{ seq, learnerId, skill, reason, by, inputs, policyVersion, paramsVersion }\` to \`store.log\` and return the decision. \`seq\` is the new length of the log, \`by\` is the teacher id for an override (otherwise \`undefined\`), and \`inputs\` is a copy of the learner's mastery object, so later updates cannot change the entry.`,
            starter: `function ingestEvent(store, event, update) {
  const m = store.mastery[event.learnerId] || {};
  m[event.skill] = update(m[event.skill] ?? 0.3, event.correct);
  store.mastery[event.learnerId] = m;
  return true;
}

function decide(store, learnerId, policy) {
  return { skill: policy(store.mastery[learnerId] || {}), reason: "policy" };
}`,
            solution: `function ingestEvent(store, event, update) {
  if (store.seenEventIds.includes(event.eventId)) return false;
  store.seenEventIds.push(event.eventId);
  const m = store.mastery[event.learnerId] || {};
  const current = m[event.skill] ?? 0.3;
  m[event.skill] = update(current, event.correct);
  store.mastery[event.learnerId] = m;
  store.estimateVersions[event.learnerId + "/" + event.skill] = store.paramsVersion;
  return true;
}

function decide(store, learnerId, policy) {
  const override = store.overrides[learnerId];
  const decision = override
    ? { skill: override.skill, reason: "teacher-override", by: override.teacherId }
    : { skill: policy(store.mastery[learnerId] || {}), reason: "policy" };
  store.log.push({
    seq: store.log.length + 1,
    learnerId,
    skill: decision.skill,
    reason: decision.reason,
    by: decision.by,
    inputs: { ...(store.mastery[learnerId] || {}) },
    policyVersion: store.policyVersion,
    paramsVersion: store.paramsVersion,
  });
  return decision;
}`,
            tests: [
              {
                name: "duplicate events are ignored",
                check: "(() => { const s = {seenEventIds:[],mastery:{},estimateVersions:{},overrides:{},log:[],policyVersion:'v1',paramsVersion:'p1'}; const up = (p, c) => c ? p + 0.1 : p - 0.1; const e = {eventId:'e1',learnerId:'l1',skill:'k',correct:true}; const a = ingestEvent(s, e, up); const b = ingestEvent(s, e, up); return a === true && b === false && Math.abs(s.mastery.l1.k - 0.4) < 1e-9 && s.estimateVersions['l1/k'] === 'p1'; })()",
              },
              {
                name: "policy decision is logged with inputs, versions and sequence",
                check: "(() => { const s = {seenEventIds:[],mastery:{l1:{k:0.5}},estimateVersions:{},overrides:{},log:[],policyVersion:'blend-v3',paramsVersion:'bkt-2026-11-a'}; const d = decide(s, 'l1', () => 'frac-add-like'); s.mastery.l1.k = 0.9; return d.reason === 'policy' && d.skill === 'frac-add-like' && s.log.length === 1 && s.log[0].seq === 1 && s.log[0].policyVersion === 'blend-v3' && s.log[0].paramsVersion === 'bkt-2026-11-a' && s.log[0].inputs.k === 0.5; })()",
              },
              {
                name: "teacher override takes precedence and is logged",
                check: "(() => { const s = {seenEventIds:[],mastery:{},overrides:{l2:{skill:'frac-add-unlike',teacherId:'teacher-007'}},log:[{seq:1,learnerId:'l1',skill:'x',reason:'policy',policyVersion:'v'}],policyVersion:'v',paramsVersion:'p',estimateVersions:{}}; const d = decide(s, 'l2', () => 'other'); return d.skill === 'frac-add-unlike' && d.reason === 'teacher-override' && d.by === 'teacher-007' && s.log.length === 2 && s.log[1].seq === 2 && s.log[1].by === 'teacher-007' && s.log[1].paramsVersion === 'p' && s.log[0].skill === 'x'; })()",
              },
            ],
            hints: [
              "Check seenEventIds with includes() before doing anything else, and push the id only for new events.",
              "In decide, look up store.overrides[learnerId] first; only call the policy when there is no override.",
              "Push the log entry after building the decision, with seq equal to store.log.length + 1.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why should the decision log be append-only?",
              options: [
                "So teachers cannot see past decisions",
                "Because databases cannot update rows",
                "To keep an exact audit trail",
                "To make the log smaller",
              ],
              answer: 2,
              feedback: [
                "Teachers should be able to see decisions and reasons.",
                "Databases can update rows; append-only is a deliberate design choice.",
                "Correct: with no edits, any past decision can be reconstructed exactly as it was made, with its inputs and versions.",
                "Append-only logs grow; size is managed with retention, not edits.",
              ],
              explain: "Append-only logs preserve history for audit and debugging; corrections are new entries.",
            },
          ],
          takeaways: [
            "Separate ingestion, learner-model updates, state storage, decisions, logging and dashboards.",
            "Make ingestion idempotent and tag every estimate and decision with versions.",
            "Treat teacher overrides as events that take precedence and appear in an append-only log.",
          ],
        },
        {
          id: "course-summary-and-revision",
          title: "Course summary and revision",
          objectives: [
            "Recall the key ideas and algorithms from each module",
            "Use a revision checklist and self-test prompts to find gaps",
            "Choose a next course that fits your goals",
          ],
          body: `This lesson pulls the course together. Use the recap to check your understanding, the checklist to find gaps before the capstone, and the self-test prompts to practise explaining ideas in your own words.

## Module recap

**1. What adaptive learning is.** An adaptive system changes the learner's experience using evidence, an explicit model and a decision. Macro adaptivity (the outer loop) chooses tasks; micro adaptivity (the inner loop) responds within a task. Systems have four components: domain model, learner model, decision model and interface. Defensible claims name a comparison, an independent outcome, a population and uncertainty.

**2. Domain modelling.** Knowledge components name observable capabilities at a grain that suits your decisions. Prerequisites form a DAG, ordered deterministically with Kahn's algorithm and checked for cycles. The Q-matrix maps items to skills; multi-skill items create a credit-assignment problem.

**3. Simple mastery rules.** N-in-a-row and rolling accuracy are transparent baselines that ignore guessing, slips, difficulty and uncertainty. Seeded simulation turns their failure modes into numbers, such as a false mastery rate.

**4. Bayesian Knowledge Tracing.** Four parameters: P(L0), P(T), P(G), P(S). Update with Bayes' rule, then the learning transition. Use a tunable mastery threshold; reject degenerate parameters (guess or slip above 0.5, or G + S of at least 1), and remember that very different parameters can fit equally well.

**5. Elo and IRT.** Elo updates learner skill and item difficulty by K times the surprise. Its expected score is the Rasch (1PL) model; the 2PL adds discrimination. Item information a²P(1 − P) guides item selection, with exposure control and a practice-appropriate target.

**6. Sequencing and scheduling.** Leitner boxes and SM-2 schedule review; SM-2 uses an ease factor with a 1.3 floor. Interleaving mixes problem types. A blended policy chooses the weakest eligible skill, respects prerequisites and avoids repeating the last skill.

**7. Exploration and cold start.** Bandits balance exploring and exploiting, and fit only low-stakes choices among acceptable options. Experiments on learners need equipoise, safeguards and, for research, ethics review and consent. Cold start uses population priors, placement and shrinking step sizes, never demographic proxies.

**8. Offline evaluation.** Synthetic learners expose their true state. Score learner models with log loss or Brier against a baseline, predicting before updating and splitting by learner. Compare policies across seeds and misspecified worlds, then move to an ethical pilot.

**9. Responsible AI and architecture.** Audit per-group calibration and watch for feedback loops. Explain decisions, support teacher override and learner challenges, and minimise data. Guard LLM hints with grounding, code-enforced checks and fallbacks. Build idempotent ingestion, versioned state, a decision API with reasons, and an append-only log.

## Revision checklist

- I can draw the four-component architecture and trace one answer through it.
- I can write Kahn's algorithm and explain how it detects cycles.
- I can compute a BKT update by hand for a correct and an incorrect answer.
- I can state two plausibility checks for BKT parameters and why they matter.
- I can apply an Elo update and explain why item difficulty moves the opposite way.
- I can compute 2PL information and explain when maximum information is the wrong target.
- I can run an SM-2 update and name the ambiguities I resolved.
- I can explain why a matched simulation is partly circular.
- I can name three data items an adaptive engine should not collect, and why.

## Self-test prompts

1. A colleague says "our engine is adaptive because it uses AI". What questions would you ask to find out whether, and how, it adapts?
2. Explain to a teacher, without formulas, why one correct answer raises the BKT estimate more when the guess parameter is low.
3. Your BKT refit returns P(G) = 0.58. What do you do next?
4. Why can an Elo-based selector lock a group of learners into easy items, and how would you detect it?
5. Design a stopping rule for a bandit that chooses between two hint wordings.
6. What would convince you that an adaptive policy improves learning, beyond simulation?

## Where to go next

- [Privacy-Aware Learning Analytics](#/course/privacy-aware-learning-analytics): lawful bases, minimisation, retention and privacy-preserving analysis of the data your engine produces.
- [Build an Educational Tool Pilot](#/course/build-an-educational-tool-pilot): plan and run a small, ethical pilot of a tool like your capstone engine with real learners.
- [Educational App Usability Testing](#/course/educational-app-usability-testing): test whether learners and teachers can understand and use explanations, dashboards and overrides.
- [Algorithms and Data Structures](#/course/algorithms-data-structures): strengthen the graph, search and complexity foundations behind domain models and simulators.
- [LLMs Explained](#/course/llms-explained) and [Prompt Engineering Fundamentals](#/course/prompt-engineering-fundamentals): understand the models behind generated hints before you rely on them.`,
          keyTerms: [
            {
              term: "Revision checklist",
              definition: "A list of concrete capabilities to confirm before moving on.",
            },
            {
              term: "Self-test prompt",
              definition: "An open question you answer in your own words to check understanding.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Plan your capstone",
            prompt: "Choose a small skill domain for your capstone (for example, fractions, unit conversion or reading timetables). Write a short plan: the 5 to 8 knowledge components and their prerequisites, whether you will use BKT or Elo and why, your next-item policy in plain language, the fixed sequence you will compare it with, and the two failure modes you most want your simulation to test.",
            guidance: "A strong plan names specific, observable KCs and at least one prerequisite chain; justifies the learner model choice by the domain (for example, BKT for clear skill mastery, Elo for a large item bank with varied difficulty); states the policy as ordered rules with a stopping condition; names a fair fixed-sequence baseline; and picks failure modes linked to course material, such as guessable item formats, misspecified learning rates or under-predicted groups.",
          },
          check: [
            {
              type: "single",
              prompt: "Which combination best describes a responsible adaptive prototype at the end of this course?",
              options: [
                "Maximum data collection so the model can improve later",
                "A large language model choosing every item",
                "A matched simulation presented as proof that learners will learn faster",
                "Tested algorithms, simulation with misspecified worlds, teacher override, minimal data and an auditable log",
              ],
              answer: 3,
              feedback: [
                "Collect only what the purpose needs.",
                "LLMs are not needed for item choice, and unguarded use creates risks.",
                "A matched simulation is partly circular and cannot show real learning gains.",
                "Correct: this brings together correctness, honest evaluation, human control, minimisation and auditability.",
              ],
              explain: "The course's core message: correct, tested algorithms, evaluated honestly, under human control, with minimal data and full auditability.",
            },
          ],
          takeaways: [
            "Adaptive systems combine a domain model, a learner model, a decision policy and an interface.",
            "Every algorithm in the course can be implemented, tested with exact values and evaluated by seeded simulation.",
            "Responsible design means honest claims, human control, fairness auditing and data minimisation.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A per-group audit on synthetic data shows the model's mean prediction for group B is 0.55, while group B's observed rate of correct answers is 0.75.",
            prompt: "How should this be described?",
            options: [
              "The model under-predicts group B by 0.20",
              "The model over-predicts group B by 0.20",
              "Group B is guessing more",
              "The model is calibrated for group B",
            ],
            answer: 0,
            feedback: [
              "Correct: predictions are lower than outcomes, so the gap (prediction minus observed) is −0.20.",
              "Over-prediction would mean predictions above the observed rate.",
              "The data show a model error, not learner behaviour.",
              "A 0.20 gap is far from calibrated.",
            ],
            explain: "Gap = mean prediction − observed rate = 0.55 − 0.75 = −0.20, an under-prediction.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "This ingestion function should ignore duplicate events, but retried events update the model twice. Click the faulty line.",
            code: `function ingestEvent(store, event, update) {
  if (store.seenEventIds.includes(event.learnerId)) return false;
  store.seenEventIds.push(event.eventId);
  const m = store.mastery[event.learnerId] || {};
  m[event.skill] = update(m[event.skill] ?? 0.3, event.correct);
  store.mastery[event.learnerId] = m;
  return true;
}`,
            answerLine: 2,
            fix: "  if (store.seenEventIds.includes(event.eventId)) return false;",
            explain: "The duplicate check looks up the learner id instead of the event id, so a repeated event is never recognised.",
          },
          {
            type: "multi",
            prompt: "Which design choices support learner agency and transparency? Select all that apply.",
            options: [
              "Letting learners choose among recommended activities",
              "Recording teacher overrides with a reason and end date",
              "Hiding the learner model so learners are not distracted",
              "Showing learners their raw P(L) to three decimals",
              "Letting learners contest an estimate with a short challenge set",
            ],
            answers: [0, 1, 4],
            feedback: [
              "Correct: meaningful choice supports agency.",
              "Correct: transparent, scoped overrides support accountability.",
              "Hiding the model removes the chance to notice and correct errors.",
              "Raw probabilities to three decimals suggest false precision; bands are more honest and easier to act on.",
              "Correct: it respects the learner and gives the model new evidence.",
            ],
            explain: "Open models, meaningful choices, challenges and recorded overrides support agency and transparency.",
          },
          {
            type: "single",
            prompt: "Which LLM hint safeguard is enforced outside the model?",
            options: [
              "Using a larger model",
              "A code check that blocks hints containing the answer",
              "Asking the model to rate its own confidence before replying",
              "Instructing the model in its system prompt to withhold answers",
            ],
            answer: 1,
            feedback: [
              "Model size does not guarantee rule-following.",
              "Correct: the check runs in your code regardless of what the model does, with an authored fallback.",
              "Self-rated confidence is not a reliable control.",
              "Instructions influence but do not enforce behaviour; they run inside the model.",
            ],
            explain: "Guardrails must be enforced in the surrounding system, with safe fallbacks.",
          },
          {
            type: "order",
            prompt: "Order the handling of a decision request in the prototype architecture.",
            items: [
              "Receive the request for learner-0042",
              "Check for an active teacher override",
              "Run the policy on the stored learner state if no override applies",
              "Append the decision, reason and versions to the log",
              "Return the decision to the interface",
            ],
            explain: "Overrides take precedence over the policy, and every decision is logged before it is returned.",
          },
          {
            type: "short",
            prompt: "Describe one feedback loop an adaptive practice engine could create, and one countermeasure.",
            modelAnswer: "If the model under-estimates some learners, the policy gives them easier items or keeps them behind prerequisite gates, so they rarely attempt harder items and the evidence that would raise the estimate is never collected. Countermeasures include occasionally offering bounded harder items, letting learners request a challenge, letting teachers unlock skills, and monitoring progress per group.",
            keyPoints: [
              "Estimates drive which evidence is collected",
              "Low estimates can persist because corrective evidence is not gathered",
              "Names a concrete countermeasure such as challenges, teacher unlocks or monitoring",
            ],
          },
        ],
      },
    },
  ],
  project: {
    title: "Adaptive practice engine for a small skill domain",
    brief: `Design, build and honestly evaluate a prototype adaptive practice engine for a small skill domain of your choice, such as fractions, unit conversion, reading timetables or basic probability. Your audience is a teaching team considering whether to pilot the engine next term. They want working, tested code, clear evidence of how it behaves, and confidence that it treats learners fairly and keeps teachers in control.

Work in JavaScript (Node or the browser). Use **synthetic learners only**: no real learner data at any stage. Every simulation must use a seeded pseudo-random number generator, and every result in your report must be reproducible from your repository.

You will deliver:

1. A **domain model**: 5 to 8 knowledge components, a prerequisite graph and a Q-matrix for an item bank of at least 30 authored items, with automated validation.
2. A **learner model**: Bayesian Knowledge Tracing or Elo (or both), with unit tests on exact hand-calculated values and a parameter plausibility gate.
3. A **next-item policy** that blends mastery, prerequisites and at least one of interleaving, spacing or information-based selection, and returns a human-readable reason for every decision.
4. An **offline simulation** comparing your adaptive policy with a fixed sequence on synthetic learners, across several seeds, including at least two misspecified learner worlds.
5. A **teacher-facing explanation view specification**: what a teacher sees for a class and for one learner, including bands, reasons, blocked skills and override controls (wireframes or a written spec; a working page is a stretch goal).
6. A **responsible-AI and fairness review**: subgroup calibration audit on synthetic groups, feedback-loop analysis, data inventory with minimisation decisions, experiment and override policy, and (if you use an LLM for hints) your guardrails.
7. A **design document** (about 1,500 to 2,500 words) explaining your choices, results, limits and what a pilot would need to test.`,
    requirements: [
      "The domain model has 5 to 8 KCs, an acyclic prerequisite graph and a Q-matrix for at least 30 items; a validation script reports cycles, empty Q-matrix rows, undefined skill tags and KCs with fewer than 3 items or with no single-skill item, and the final model passes it with every KC having at least one single-skill item.",
      "The learner model (BKT or Elo) has unit tests that check at least six hand-calculated values with a stated tolerance, plus at least two property tests",
      "A plausibility gate rejects BKT parameters with guess or slip above 0.5 or guess plus slip of at least 1 (or, for Elo, documents and tests its step-size rule), and is run on every parameter set used",
      "The next-item policy respects prerequisites, uses mastery estimates, is deterministic for a given state, and returns a reason string and policy version with every decision",
      "The simulation uses a seeded PRNG, compares the adaptive policy with a fixed sequence on the same synthetic populations (one generator per learner, so both policies see identical starting states), reports mean items and share truly learned across at least 5 seeds, and includes at least two misspecified worlds",
      "Every decision is appended to a decision log with learner id, skill or item, the inputs used, reason, and policy and parameter versions; teacher overrides take precedence and are logged",
      "The responsible-AI review includes a per-group calibration audit on synthetic groups with a minimum group size, a data inventory marking each item as needed or not collected, and a statement of what the simulation cannot show",
    ],
    milestones: [
      {
        id: "domain-model",
        title: "Domain model and validation",
        description: "Choose the domain, define KCs, prerequisites and items, and build the Q-matrix with automated checks.",
        checks: [
          "The validation script runs and reports zero cycles and zero undefined skill tags",
          "Every KC has at least 3 items, including at least 1 single-skill item",
          "A deterministic topological order is printed and every prerequisite comes before its dependants",
        ],
      },
      {
        id: "learner-model",
        title: "Learner model with tests",
        description: "Implement BKT or Elo with exact-value tests, property tests and a plausibility gate.",
        checks: [
          "All exact-value tests pass with a stated tolerance",
          "The plausibility gate rejects at least two deliberately degenerate parameter sets in tests",
          "Attempts to mastery (BKT) or the step-size schedule (Elo) is reported for each skill",
        ],
      },
      {
        id: "policy-and-log",
        title: "Next-item policy, reasons and decision log",
        description: "Implement the policy and decision service with reasons, versions, overrides and an append-only log.",
        checks: [
          "Unit tests cover prerequisite gating, tie-breaking and the no-eligible-skill case",
          "A teacher override test shows the override taking precedence and being logged",
          "Replaying the same event twice does not change the learner state twice",
        ],
      },
      {
        id: "simulation",
        title: "Offline simulation and comparison",
        description: "Build seeded synthetic learners, validate the simulator, and compare adaptive and fixed policies across seeds and misspecified worlds.",
        checks: [
          "Simulated first-item accuracy matches the analytical prediction within sampling error",
          "A results table reports ranges across at least 5 seeds for each world",
          "At least one misspecified world shows a weakness of the adaptive policy, and it is discussed",
        ],
      },
      {
        id: "review-and-report",
        title: "Teacher view, responsible-AI review and design document",
        description: "Specify the teacher explanation view, complete the fairness and data review, and write the design document.",
        checks: [
          "The teacher view specification shows class and learner views, reasons, blocked skills and override controls",
          "The fairness audit reports calibration gaps per synthetic group with a minimum group size",
          "The design document states limits and what a pilot must test, without claiming real learning gains",
        ],
      },
    ],
    testCases: [
      {
        name: "Cycle detection",
        steps: "Add an edge that creates a cycle between two KCs and run the domain validation script.",
        expected: "Validation fails and names the skills involved; removing the edge makes it pass again.",
      },
      {
        name: "BKT exact update",
        steps: "Run bktUpdate with P(L) = 0.3, T = 0.1, G = 0.2, S = 0.1 for a correct and an incorrect answer (or your own hand-calculated case).",
        expected: "Results match 0.6927 and 0.1458 to within 1e-4 (or your hand-calculated values).",
      },
      {
        name: "Degenerate parameters rejected",
        steps: "Pass a parameter set with P(G) = 0.6 to the plausibility gate.",
        expected: "The gate rejects it with a guess-degenerate reason and the engine refuses to use it.",
      },
      {
        name: "Prerequisite gating",
        steps: "Create a synthetic learner state with a high-priority skill whose prerequisite is not mastered, and request a decision.",
        expected: "The policy never selects the gated skill; the reason names the chosen eligible skill.",
      },
      {
        name: "Teacher override precedence",
        steps: "Add an active override for a learner assigning a specific skill, then request a decision.",
        expected: "The decision is the overridden skill with reason teacher-override, and a new log entry records it with the teacher id.",
      },
      {
        name: "Reproducible simulation",
        steps: "Run the policy comparison twice with the same seeds.",
        expected: "Both runs produce identical tables; a different seed produces slightly different numbers, close to the reported range.",
      },
    ],
    rubric: [
      {
        criterion: "Domain model quality",
        levels: {
          excellent: "KCs are observable and well grained; prerequisites are justified; the Q-matrix includes single-skill items for every KC; validation is automated and thorough.",
          proficient: "KCs and prerequisites are sensible and validated; some KCs rely mostly on multi-skill items.",
          developing: "KCs are topic labels or too coarse; prerequisites or the Q-matrix are unvalidated or contain errors.",
        },
      },
      {
        criterion: "Learner model correctness and testing",
        levels: {
          excellent: "Implementation matches the mathematics exactly; exact-value and property tests cover correct, incorrect and edge cases; a plausibility gate is enforced.",
          proficient: "Implementation is correct with exact-value tests; property tests or the gate are limited.",
          developing: "Implementation has formula or ordering errors, or tests do not check exact values.",
        },
      },
      {
        criterion: "Policy design and explainability",
        levels: {
          excellent: "The policy is stated as clear ordered rules, is deterministic, handles edge cases, and every decision carries a useful reason and versions.",
          proficient: "The policy works and gives reasons, with minor gaps in edge cases or versioning.",
          developing: "The policy is opaque, non-deterministic or ignores prerequisites; reasons are missing.",
        },
      },
      {
        criterion: "Evaluation honesty and rigour",
        levels: {
          excellent: "Seeded simulation is validated against theory, compares policies fairly across seeds and misspecified worlds, reports ranges and states clearly what simulation cannot show.",
          proficient: "Seeded comparison with several seeds and one misspecified world; limits are mentioned.",
          developing: "Single unseeded run, matched simulation only, or claims of real learning gains.",
        },
      },
      {
        criterion: "Responsible-AI review",
        levels: {
          excellent: "Fairness audit with minimum group sizes, feedback-loop analysis, data inventory with justified minimisation, override and experiment policies, and LLM guardrails if used.",
          proficient: "Covers fairness, data minimisation and overrides, with some analysis left shallow.",
          developing: "Generic statements without an audit, data inventory or concrete safeguards.",
        },
      },
      {
        criterion: "Teacher view and design document",
        levels: {
          excellent: "The teacher view is specific and usable; the design document is clear, justifies trade-offs and sets out what a pilot must test.",
          proficient: "Both are complete and clear, with some decisions under-justified.",
          developing: "The view is vague or missing key elements; the document describes code without explaining choices or limits.",
        },
      },
    ],
    estimatedMinutes: 780,
    stretch: [
      "Implement both BKT and Elo and compare their log loss against a baseline on a learner-level split of synthetic data",
      "Add forgetting to the synthetic learners and evaluate an SM-2 or Leitner review schedule at skill level",
      "Build the teacher explanation view as a working page that reads the decision log",
      "Add an epsilon-greedy choice between two authored hint wordings, with a stopping rule and an experiment register entry",
      "Add LLM-generated hints behind the guardrails from Module 9, with a report on how often hints are blocked",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "single",
        prompt: "Which description fits macro adaptivity?",
        options: [
          "Rendering a correct-answer animation",
          "Giving a hint after a wrong step",
          "Choosing which skill or task a learner works on next",
          "Highlighting the step where an algebra error occurred",
        ],
        answer: 2,
        feedback: [
          "Presentation is an interface concern.",
          "Step-level hints are micro adaptivity.",
          "Correct: macro adaptivity is the outer loop over tasks.",
          "That is inner-loop, step-level support.",
        ],
        explain: "Macro adaptivity (outer loop) chooses tasks, starting points and review times; micro adaptivity works within a task.",
      },
      {
        type: "scenario",
        scenario: "A vendor reports that learners on its adaptive platform \"reached mastery 35% faster\". Mastery is defined by the platform's own model, and no comparison group is described.",
        prompt: "What is the most important weakness of this claim?",
        options: [
          "The claim should be in hours, not percentages",
          "Mastery cannot be measured",
          "35% is too precise",
          "The system defines the outcome and there is no comparison",
        ],
        answer: 3,
        feedback: [
          "Units do not fix circular evaluation.",
          "Mastery can be measured, but independently of the system under test.",
          "Precision is not the core problem.",
          "Correct: circular measurement and a missing comparison make the claim uninterpretable.",
        ],
        explain: "Defensible claims use an independent outcome and name the comparison condition.",
      },
      {
        type: "code",
        language: "javascript",
        prompt: "In Kahn's algorithm, if the final order is shorter than the skill list, the graph contains a ____. Complete the check.",
        code: "if (order.length < skills.length) throw new Error(\"prerequisite graph has a ____\");",
        accept: ["cycle", "loop"],
        explain: "Skills on a cycle never reach in-degree 0, so they are never added to the order.",
      },
      {
        type: "single",
        prompt: "Why are single-skill items valuable in a Q-matrix?",
        options: [
          "They give clean evidence about one KC",
          "They are always easier",
          "They make the prerequisite graph acyclic",
          "They remove the need for a learner model",
        ],
        answer: 0,
        feedback: [
          "Correct: a response to a single-skill item is evidence about that skill alone, so there is no credit-assignment problem.",
          "Difficulty is unrelated to the number of skills.",
          "Cycles concern prerequisite edges, not items.",
          "You still need a model to turn evidence into estimates.",
        ],
        explain: "Multi-skill items make it unclear which skill caused an error; single-skill items do not.",
      },
      {
        type: "fill",
        prompt: "A pure guesser answers true/false items under a 3-in-a-row mastery rule. The probability that they are declared mastered after exactly three items is ____ (as a decimal).",
        accept: ["0.125", ".125"],
        explain: "Each guess is right with probability 0.5, so three in a row has probability 0.5 × 0.5 × 0.5 = 0.125. Over 20 items there are many chances for such a run, so the false mastery rate climbs to about 0.79.",
      },
      {
        type: "single",
        prompt: "With P(L) = 0.3, G = 0.2, S = 0.1 and T = 0.1, what is P(L) after one correct answer (including the learning transition), to two decimal places?",
        options: ["0.41", "0.69", "0.92", "0.66"],
        answer: 1,
        feedback: [
          "That is P(correct) before the answer.",
          "Correct: posterior 0.27 / 0.41 = 0.659, then 0.659 + 0.341 × 0.1 = 0.693.",
          "That is the value after a second correct answer.",
          "That is the posterior before the learning transition.",
        ],
        explain: "Apply Bayes' rule for a correct answer, then P(L next) = posterior + (1 − posterior) × T.",
      },
      {
        type: "multi",
        prompt: "Which fitted BKT parameter sets are implausible? Select all that apply.",
        options: ["G = 0.25, S = 0.08", "G = 0.55, S = 0.05", "G = 0.4, S = 0.65", "G = 0.3, S = 0.2"],
        answers: [1, 2],
        feedback: [
          "Plausible, for example four-option multiple choice.",
          "Correct: guess above 0.5 is degenerate.",
          "Correct: slip above 0.5 is degenerate, and G + S is above 1.",
          "Plausible: both are below 0.5 and G + S is well below 1.",
        ],
        explain: "Reject guess or slip above 0.5 and G + S of at least 1.",
      },
      {
        type: "debug",
        language: "javascript",
        prompt: "This 2PL information function returns values that ignore discrimination. Click the faulty line.",
        code: `function info2pl(theta, a, b) {
  const p = 1 / (1 + Math.exp(-a * (theta - b)));
  return p * (1 - p);
}`,
        answerLine: 3,
        fix: "  return a * a * p * (1 - p);",
        explain: "2PL item information is a²P(1 − P). Without a², the function returns P(1 − P), which ignores how much steeper items sharpen measurement: every item's peak information becomes 0.25.",
      },
      {
        type: "single",
        prompt: "A learner with θ = 0 answers an item with d = 0 correctly. With K = 0.4, what are the new θ and d?",
        options: ["θ = 0, d = 0", "θ = 0.4, d = −0.4", "θ = 0.2, d = −0.2", "θ = 0.2, d = 0.2"],
        answer: 2,
        feedback: [
          "A surprising result always moves the ratings when K > 0.",
          "That uses the full K without multiplying by the surprise.",
          "Correct: P = 0.5, surprise = 0.5, so each moves by 0.2 in opposite directions.",
          "The difficulty must move in the opposite direction.",
        ],
        explain: "θ + K(y − P) and d − K(y − P), with y − P = 0.5.",
      },
      {
        type: "single",
        prompt: "An SM-2 card with EF = 2.5 is graded q = 4. How does EF change?",
        options: ["It resets to 1.3", "It rises to 2.6", "It falls to 2.36", "It stays at 2.5"],
        answer: 3,
        feedback: [
          "1.3 is the floor, not a reset value.",
          "That is the change for q = 5.",
          "That is the change for q = 3.",
          "Correct: for q = 4 the change is 0.1 − 1 × (0.08 + 0.02) = 0.",
        ],
        explain: "EF' = EF + (0.1 − (5 − q)(0.08 + (5 − q)0.02)); for q = 4 the change is 0.",
      },
      {
        type: "scenario",
        scenario: "A team wants to use a bandit to choose between showing learners a worked example or no support at all, rewarded by session length, in the weeks before a graded exam.",
        prompt: "What is wrong with this plan?",
        options: [
          "Withheld support, an engagement reward and high stakes",
          "Nothing, as long as the PRNG is seeded",
          "Bandits cannot handle two options",
          "Session length is too slow a reward to learn from in time",
        ],
        answer: 0,
        feedback: [
          "Correct: one option withholds support, session length is an engagement proxy and the stakes are high, so it fails the quality floor, reward alignment and low-stakes conditions.",
          "Seeding makes simulations reproducible; it does not make an experiment ethical.",
          "Two-armed bandits are standard.",
          "Speed is not the main issue; alignment with learning is.",
        ],
        explain: "Bandits fit low-stakes choices among acceptable options with a learning-aligned reward.",
      },
      {
        type: "order",
        prompt: "Order these steps for honestly evaluating a new adaptive policy.",
        items: [
          "Unit-test the algorithms against hand-calculated values",
          "Validate the synthetic learner simulator against analytical predictions",
          "Compare adaptive and fixed policies across seeds and misspecified worlds",
          "Using the comparison's simulated decisions, audit per-group outcomes and feedback-loop risks",
          "Run a small, ethical pilot with an independent outcome",
        ],
        explain: "Check correctness, then the simulator, then policies under varied assumptions, then fairness, and only then real learners in a pilot.",
      },
      {
        type: "single",
        prompt: "Why should training and test data for a learner model be split by learner?",
        options: [
          "Because log loss requires it mathematically",
          "So the test set holds only unseen learners",
          "Because it makes the test set larger",
          "Because synthetic learners cannot be split by row",
        ],
        answer: 1,
        feedback: [
          "Log loss can be computed on any split; the issue is leakage.",
          "Correct: the deployed model will meet learners it has never seen, and row-level splits leak learner-specific information.",
          "Split size is independent of the unit of splitting.",
          "Synthetic data can be split either way; learner-level is the honest choice.",
        ],
        explain: "Row-level splits let the model see parts of the same learner in training and test, inflating results.",
      },
      {
        type: "multi",
        prompt: "Which belong in a responsible adaptive prototype? Select all that apply.",
        options: [
          "An append-only decision log with policy and parameter versions",
          "Code-enforced checks that block LLM hints containing the answer",
          "Learners' birth dates, stored in case a later model needs them",
          "Per-group calibration auditing with a minimum group size",
          "Recorded, scoped teacher overrides that take precedence over the policy",
          "Automatic promotion past a skill once its estimate is high, with teachers told afterwards",
        ],
        answers: [0, 1, 3, 4],
        feedback: [
          "Correct: auditability depends on versioned, append-only records.",
          "Correct: guardrails belong in code with fallbacks.",
          "\"In case\" is not a purpose. Data minimisation means collecting only what the current model needs.",
          "Correct: fairness must be measured.",
          "Correct: human control is essential.",
          "Telling teachers afterwards gives them no control. A high estimate can be wrong, so teachers must be able to hold or reverse the move.",
        ],
        explain: "Human control, fairness auditing, guardrails, data minimisation and auditability belong in the design. Speculative data collection and decisions that teachers can't change do not.",
      },
    ],
  },
};
